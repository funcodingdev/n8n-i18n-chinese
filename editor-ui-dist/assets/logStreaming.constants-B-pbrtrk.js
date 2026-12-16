import { $f as ref, Gf as init_reactivity_esm_bundler, fo as defineStore } from "./vendor-CJkLxfgM.js";
import { FD as saveDestinationToDb, GE as useRootStore, ID as sendTestMessageToDestination, MD as getDestinationsFromBackend, ND as getEventNamesFromBackend, NM as LOGSTREAMING_CB_DEFAULT_FAILURE_WINDOW_MS, PD as hasDestinationId, jD as deleteDestinationFromDb } from "./app-CZfoQdN6.js";
// ../../modules/log-streaming.ee/frontend/src/logStreaming.store.ts
init_reactivity_esm_bundler();
var eventGroupFromEventName = (eventName) => {
	const matches = eventName.match(/^[\w\s]+\.[\w\s]+/);
	if (matches && matches?.length > 0) return matches[0];
};
var prettifyEventName = (label, group = "") => {
	label = label.replace(group + ".", "");
	if (label.length > 0) {
		label = label[0].toUpperCase() + label.substring(1);
		label = label.replaceAll(".", " ");
	}
	return label;
};
var eventGroupsFromStringList = (dottedList, selectionList = /* @__PURE__ */ new Set()) => {
	const result = [];
	const eventNameArray = Array.from(dottedList.values());
	const groups = /* @__PURE__ */ new Set();
	groups.add("n8n.workflow");
	groups.add("n8n.node");
	for (const eventName of eventNameArray) {
		const matches = eventName.match(/^[\w\s]+\.[\w\s]+/);
		if (matches && matches?.length > 0) groups.add(matches[0]);
	}
	for (const group of groups) {
		const collection = {
			children: [],
			label: group,
			name: group,
			selected: selectionList.has(group),
			indeterminate: false
		};
		const eventsOfGroup = eventNameArray.filter((e) => e === group || e.startsWith(`${group}.`));
		for (const event of eventsOfGroup) {
			if (!collection.selected && selectionList.has(event)) collection.indeterminate = true;
			const subCollection = {
				label: prettifyEventName(event, group),
				name: event,
				selected: selectionList.has(event),
				indeterminate: false
			};
			collection.children.push(subCollection);
		}
		result.push(collection);
	}
	return result;
};
var useLogStreamingStore = defineStore("logStreaming", () => {
	const items = ref({});
	const eventNames = ref(/* @__PURE__ */ new Set());
	const rootStore = useRootStore();
	const setSelectionAndBuildItems = (destination) => {
		if (destination.id) {
			if (!items.value[destination.id]) items.value[destination.id] = {
				destination,
				selectedEvents: /* @__PURE__ */ new Set(),
				eventGroups: [],
				isNew: false
			};
			items.value[destination.id]?.selectedEvents?.clear();
			if (destination.subscribedEvents) for (const eventName of destination.subscribedEvents) items.value[destination.id]?.selectedEvents?.add(eventName);
			items.value[destination.id].eventGroups = eventGroupsFromStringList(eventNames.value, items.value[destination.id]?.selectedEvents);
		}
	};
	const addDestination = (destination) => {
		if (destination.id && items.value[destination.id]) items.value[destination.id].destination = destination;
		else setSelectionAndBuildItems(destination);
	};
	const getDestination = (destinationId) => {
		if (items.value[destinationId]) return items.value[destinationId].destination;
		else return;
	};
	const getAllDestinations = () => {
		return Object.values(items.value).map((item) => item.destination);
	};
	const clearDestinations = () => {
		items.value = {};
	};
	const addEventName = (name) => {
		eventNames.value.add(name);
	};
	const removeEventName = (name) => {
		eventNames.value.delete(name);
	};
	const clearEventNames = () => {
		eventNames.value.clear();
	};
	const setSelectedInGroup = (destinationId, name, isSelected) => {
		if (!items.value[destinationId]) return;
		const groupName = eventGroupFromEventName(name);
		const group = items.value[destinationId].eventGroups.find((e) => e.name === groupName);
		if (!group) return;
		const children = group.children;
		if (groupName === name) {
			group.selected = isSelected;
			group.indeterminate = false;
			children.forEach((e) => e.selected = false);
			return;
		}
		const event = children.find((e) => e.name === name);
		if (!event) return;
		event.selected = isSelected;
		if (!isSelected && group.selected) {
			group.selected = false;
			group.children.filter((e) => e !== event).forEach((e) => e.selected = true);
		}
		const selectedChildren = children.filter((e) => e.selected);
		if (isSelected && selectedChildren.length === children.length) {
			group.selected = true;
			group.children.forEach((e) => e.selected = false);
		}
		group.indeterminate = selectedChildren.length > 0 && selectedChildren.length < children.length;
	};
	const addSelectedEvent = (id, name) => {
		items.value[id]?.selectedEvents?.add(name);
		setSelectedInGroup(id, name, true);
	};
	const removeSelectedEvent = (id, name) => {
		items.value[id]?.selectedEvents?.delete(name);
		setSelectedInGroup(id, name, false);
	};
	const removeDestinationItemTree = (id) => {
		delete items.value[id];
	};
	const updateDestination = (destination) => {
		if (destination.id && items.value[destination.id]) items.value[destination.id].destination = destination;
	};
	const removeDestination = (destinationId) => {
		if (!destinationId) return;
		delete items.value[destinationId];
	};
	const getSelectedEvents = (destinationId) => {
		const selectedEvents = [];
		if (items.value[destinationId]) for (const group of items.value[destinationId].eventGroups) {
			if (group.selected) selectedEvents.push(group.name);
			for (const event of group.children) if (event.selected) selectedEvents.push(event.name);
		}
		return selectedEvents;
	};
	const saveDestination = async (destination) => {
		if (!hasDestinationId(destination)) return false;
		const selectedEvents = getSelectedEvents(destination.id);
		await saveDestinationToDb(rootStore.restApiContext, destination, selectedEvents);
		updateDestination(destination);
		return true;
	};
	const sendTestMessage = async (destination) => {
		if (!hasDestinationId(destination)) return false;
		return await sendTestMessageToDestination(rootStore.restApiContext, destination);
	};
	const fetchEventNames = async () => {
		return await getEventNamesFromBackend(rootStore.restApiContext);
	};
	const fetchDestinations = async () => {
		return await getDestinationsFromBackend(rootStore.restApiContext);
	};
	const deleteDestination = async (destinationId) => {
		await deleteDestinationFromDb(rootStore.restApiContext, destinationId);
		removeDestination(destinationId);
	};
	return {
		addDestination,
		setSelectionAndBuildItems,
		getDestination,
		getAllDestinations,
		clearDestinations,
		addEventName,
		removeEventName,
		clearEventNames,
		addSelectedEvent,
		removeSelectedEvent,
		setSelectedInGroup,
		removeDestinationItemTree,
		updateDestination,
		removeDestination,
		getSelectedEvents,
		saveDestination,
		sendTestMessage,
		fetchEventNames,
		fetchDestinations,
		deleteDestination,
		items
	};
});
// ../../modules/log-streaming.ee/frontend/src/logStreaming.constants.ts
/** The result of `useMessage().confirm()` when the user confirms. */
var MODAL_CONFIRM = "confirm";
var circuitBreakerOptions = {
	displayName: "Circuit Breaker Options",
	name: "circuitBreaker",
	type: "collection",
	placeholder: "Add Circuit Breaker Option",
	description: "A circuit breaker protects services from cascading failures by monitoring request failures and temporarily blocking requests when failure rates are high. This gives failing services time to recover without being overwhelmed by traffic.",
	default: {},
	options: [{
		displayName: "Max Failures",
		name: "maxFailures",
		type: "number",
		typeOptions: { minValue: 1 },
		default: 5,
		description: "After this many errors within the failure window n8n stops sending requests to prevent overloading the external service that’s not working properly."
	}, {
		displayName: "Failure Window",
		name: "failureWindow",
		type: "number",
		typeOptions: { minValue: 100 },
		default: LOGSTREAMING_CB_DEFAULT_FAILURE_WINDOW_MS,
		description: "Time window in milliseconds for counting failures (sliding window). Only failures within this window are counted toward the threshold. Older failures expire naturally."
	}]
};
var webhookModalDescription = [
	{
		displayName: "Method",
		name: "method",
		noDataExpression: true,
		type: "options",
		options: [
			{
				name: "GET",
				value: "GET"
			},
			{
				name: "POST",
				value: "POST"
			},
			{
				name: "PUT",
				value: "PUT"
			}
		],
		default: "POST",
		description: "The request method to use"
	},
	{
		displayName: "URL",
		name: "url",
		type: "string",
		noDataExpression: true,
		default: "",
		placeholder: "http://example.com/index.html",
		description: "The URL to make the request to"
	},
	{
		displayName: "Generic Auth Type (OAuth not supported yet)",
		name: "genericAuthType",
		type: "credentialsSelect",
		default: "",
		credentialTypes: ["has:genericAuth"],
		displayOptions: { show: { authentication: ["genericCredentialType"] } }
	},
	{
		displayName: "Add Query Parameters",
		name: "sendQuery",
		type: "boolean",
		default: false,
		noDataExpression: true,
		description: "Whether the request has query params or not"
	},
	{
		displayName: "Specify Query Parameters",
		name: "specifyQuery",
		type: "options",
		displayOptions: { show: { sendQuery: [true] } },
		options: [{
			name: "Using Fields Below",
			value: "keypair"
		}, {
			name: "Using JSON",
			value: "json"
		}],
		default: "keypair"
	},
	{
		displayName: "Add Query Parameters",
		name: "queryParameters",
		type: "fixedCollection",
		displayOptions: { show: {
			sendQuery: [true],
			specifyQuery: ["keypair"]
		} },
		typeOptions: { multipleValues: true },
		placeholder: "Add Parameter",
		default: { parameters: [{
			name: "",
			value: ""
		}] },
		options: [{
			name: "parameters",
			displayName: "Parameter",
			values: [{
				displayName: "Name",
				name: "name",
				type: "string",
				default: ""
			}, {
				displayName: "Value",
				name: "value",
				type: "string",
				default: ""
			}]
		}]
	},
	{
		displayName: "JSON",
		name: "jsonQuery",
		type: "json",
		displayOptions: { show: {
			sendQuery: [true],
			specifyQuery: ["json"]
		} },
		default: ""
	},
	{
		displayName: "Add Headers",
		name: "sendHeaders",
		type: "boolean",
		default: false,
		noDataExpression: true,
		description: "Whether the request has headers or not"
	},
	{
		displayName: "Specify Headers",
		name: "specifyHeaders",
		type: "options",
		displayOptions: { show: { sendHeaders: [true] } },
		options: [{
			name: "Using Fields Below",
			value: "keypair"
		}, {
			name: "Using JSON",
			value: "json"
		}],
		default: "keypair"
	},
	{
		displayName: "Header Parameters",
		name: "headerParameters",
		type: "fixedCollection",
		displayOptions: { show: {
			sendHeaders: [true],
			specifyHeaders: ["keypair"]
		} },
		typeOptions: { multipleValues: true },
		placeholder: "Add Parameter",
		default: { parameters: [{
			name: "",
			value: ""
		}] },
		options: [{
			name: "parameters",
			displayName: "Parameter",
			values: [{
				displayName: "Name",
				name: "name",
				type: "string",
				default: ""
			}, {
				displayName: "Value",
				name: "value",
				type: "string",
				default: ""
			}]
		}]
	},
	{
		displayName: "JSON",
		name: "jsonHeaders",
		type: "json",
		displayOptions: { show: {
			sendHeaders: [true],
			specifyHeaders: ["json"]
		} },
		default: ""
	},
	{
		displayName: "Options",
		name: "options",
		type: "collection",
		placeholder: "Add Option",
		default: {},
		options: [
			{
				displayName: "Ignore SSL Issues (Insecure)",
				name: "allowUnauthorizedCerts",
				type: "boolean",
				noDataExpression: true,
				default: false,
				description: "Whether to ignore SSL certificate validation"
			},
			{
				displayName: "Array Format in Query Parameters",
				name: "queryParameterArrays",
				type: "options",
				displayOptions: { show: { "/sendQuery": [true] } },
				options: [
					{
						name: "No Brackets",
						value: "repeat",
						description: "e.g. foo=bar&foo=qux"
					},
					{
						name: "Brackets Only",
						value: "brackets",
						description: "e.g. foo[]=bar&foo[]=qux"
					},
					{
						name: "Brackets with Indices",
						value: "indices",
						description: "e.g. foo[0]=bar&foo[1]=qux"
					}
				],
				default: "brackets"
			},
			{
				displayName: "Redirects",
				name: "redirect",
				placeholder: "Add Redirect",
				type: "fixedCollection",
				typeOptions: { multipleValues: false },
				default: { redirect: {} },
				options: [{
					displayName: "Redirect",
					name: "redirect",
					values: [{
						displayName: "Follow Redirects",
						name: "followRedirects",
						type: "boolean",
						default: false,
						noDataExpression: true,
						description: "Whether to follow all redirects"
					}, {
						displayName: "Max Redirects",
						name: "maxRedirects",
						type: "number",
						displayOptions: { show: { followRedirects: [true] } },
						default: 21,
						description: "Max number of redirects to follow"
					}]
				}]
			},
			{
				displayName: "Proxy",
				name: "proxy",
				description: "Add Proxy",
				type: "fixedCollection",
				typeOptions: { multipleValues: false },
				default: { proxy: {} },
				options: [{
					displayName: "Proxy",
					name: "proxy",
					values: [
						{
							displayName: "Protocol",
							name: "protocol",
							type: "options",
							default: "https",
							options: [{
								name: "HTTPS",
								value: "https"
							}, {
								name: "HTTP",
								value: "http"
							}]
						},
						{
							displayName: "Host",
							name: "host",
							type: "string",
							default: "127.0.0.1",
							description: "Proxy Host (without protocol or port)"
						},
						{
							displayName: "Port",
							name: "port",
							type: "number",
							default: 9e3,
							description: "Proxy Port"
						}
					]
				}]
			},
			{
				displayName: "Timeout",
				name: "timeout",
				type: "number",
				typeOptions: { minValue: 1 },
				default: 5e3,
				description: "Time in ms to wait for the server to send response headers (and start the response body) before aborting the request"
			},
			{
				displayName: "Socket",
				name: "socket",
				description: "Socket options",
				type: "collection",
				typeOptions: { multipleValues: false },
				default: {
					keepAlive: true,
					maxSockets: 50,
					maxFreeSockets: 5
				},
				options: [
					{
						displayName: "Keep Alive",
						name: "keepAlive",
						type: "boolean",
						default: true,
						noDataExpression: true,
						description: "Whether to keep the sockets available."
					},
					{
						displayName: "Max Sockets",
						name: "maxSockets",
						type: "number",
						typeOptions: { minValue: 1 },
						default: 50,
						description: "Maximum number of sockets per host to keep open at any given time."
					},
					{
						displayName: "Max Free Sockets",
						name: "maxFreeSockets",
						type: "number",
						typeOptions: { minValue: 1 },
						default: 5,
						description: "Maximum number of sockets per host to leave open in a free state."
					}
				]
			}
		]
	},
	circuitBreakerOptions
];
var syslogModalDescription = [
	{
		displayName: "Host",
		name: "host",
		type: "string",
		default: "127.0.0.1",
		placeholder: "127.0.0.1",
		description: "The IP or host name to make the request to",
		noDataExpression: true
	},
	{
		displayName: "Port",
		name: "port",
		type: "number",
		default: "514",
		placeholder: "514",
		description: "The port number to make the request to",
		noDataExpression: true
	},
	{
		displayName: "Protocol",
		name: "protocol",
		type: "options",
		options: [
			{
				name: "TCP",
				value: "tcp"
			},
			{
				name: "UDP",
				value: "udp"
			},
			{
				name: "TLS",
				value: "tls"
			}
		],
		default: "udp",
		description: "The protocol to use for the connection"
	},
	{
		displayName: "TLS CA",
		name: "tlsCa",
		type: "string",
		typeOptions: { rows: 4 },
		displayOptions: { show: { protocol: ["tls"] } },
		required: true,
		default: "",
		description: "The CA certificate to use for TLS connections"
	},
	{
		displayName: "Facility",
		name: "facility",
		type: "options",
		options: [
			{
				name: "Kernel",
				value: 0
			},
			{
				name: "User",
				value: 1
			},
			{
				name: "System",
				value: 3
			},
			{
				name: "Audit",
				value: 13
			},
			{
				name: "Alert",
				value: 14
			},
			{
				name: "Local0",
				value: 16
			},
			{
				name: "Local1",
				value: 17
			},
			{
				name: "Local2",
				value: 18
			},
			{
				name: "Local3",
				value: 19
			},
			{
				name: "Local4",
				value: 20
			},
			{
				name: "Local5",
				value: 21
			},
			{
				name: "Local6",
				value: 22
			},
			{
				name: "Local7",
				value: 23
			}
		],
		default: "16",
		description: "Syslog facility parameter"
	},
	{
		displayName: "App Name",
		name: "app_name",
		type: "string",
		default: "n8n",
		placeholder: "n8n",
		noDataExpression: true,
		description: "Syslog app name parameter"
	},
	circuitBreakerOptions
];
var sentryModalDescription = [{
	displayName: "DSN",
	name: "dsn",
	type: "string",
	default: "https://",
	noDataExpression: true,
	description: "Your Sentry DSN Client Key"
}, circuitBreakerOptions];
export { useLogStreamingStore as a, webhookModalDescription as i, sentryModalDescription as n, syslogModalDescription as r, MODAL_CONFIRM as t };
