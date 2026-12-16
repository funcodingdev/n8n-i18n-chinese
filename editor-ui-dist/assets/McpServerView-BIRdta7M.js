import { $d as createElementBlock, $f as ref, Ap as normalizeProps, Bf as withDirectives, Cf as openBlock, Ef as renderSlot, Ff as useTemplateRef, Gd as Fragment, Gf as init_reactivity_esm_bundler, Hd as vShow, Id as init_runtime_dom_esm_bundler, Lf as watch, Lo as useRoute, Mf as useId, Nf as useModel, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Ud as withKeys, Wd as withModifiers, Xd as createBaseVNode, Xf as onScopeDispose, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cf as h, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, hf as nextTick, jd as I18nT, kf as resolveDynamicComponent, kp as normalizeClass, nf as createTextVNode, np as shallowRef, op as toValue, pf as mergeModels, rf as createVNode, sf as guardReactiveProps, uf as init_runtime_core_esm_bundler, zd as useCssModule, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { $ as MCP_SERVERS_LIST_VIEW, $I as N8nEmptyState_default, $N as isMcpServerNodeToolUrlExpression, A as getMcpServer, AF as N8nBreadcrumbs_default, B as listToolCandidates, BE as useTelemetry, C as blockMcpServerUser, CF as DialogTitle_default, Cb as get, D as draftAgentTool, E as deleteMcpServer, EF as VisuallyHidden_default, F as listAgentToolCandidates, G as updateMcpServer, GE as useRootStore, GF as N8nTimeAgo_default, H as removeTool, HS as TELEMETRY_EVENT, I as listMcpServerConnections, IE as VIEWS, J as updateTool, JF as Tabs_default, JI as N8nInputLabel_default, L as listMcpServerToolCalls, ML as N8nBadge_default, O as draftTool, OI as N8nMarkdown_default, P as getToolDetail, PE as useToast, Pv as AGENT_BUILDER_VIEW, QN as MCP_SERVER_TOOL_INPUT_DESCRIPTION_MAX_LENGTH, S as addWorkflowTools, SF as Dialog_default, Sb as use, TL as N8nActionToggle_default, U as restoreMcpServerUser, V as removeMcpServerUser, WE as useSettingsStore, WI as N8nSwitch_default, XN as MCP_SERVER_HTTP_REQUEST_NODE_TYPES, YI as Checkbox_default, YN as MCP_SERVER_DESCRIPTION_MAX_LENGTH, Z as getMcpServerPermissions, ZL as N8nTooltip_default, ZN as MCP_SERVER_TOOL_DESCRIPTION_MAX_LENGTH, _b as createMcpServerAssistantHandoff, aI as N8nSegmentControl_default, aR as N8nSpinner_default, b as addNodeTool, bF as DialogBody_default, cP as mcpServerToolNameFromTitle, eP as isMcpServerNodeToolVariableRoute, et as MCP_SERVER_CONNECTIONS_VIEW, gF as Loading_default, gR as useI18n, gb as createSampleSubworkflow, hR as i18n, iO as ResponseError, iP as mcpServerSlugFromName, iR as N8nButton_default, ik as isAgentToolNodeType, jL as N8nLoading_default, jh as N8nDataTableServer_default, k as draftWorkflowTool, kF as N8nInlineTextEdit_default, lP as mcpServerToolNameSchema, nP as isValidFixedInputValue, nR as N8nText_default, nb as typeDescriptions, oR as N8nIcon_default, pL as N8nCallout_default, q as updateNodeTool, qI as N8nLink_default, qL as Input_default, rL as Select_default, rR as N8nIconButton_default, rd as generateNanoId, rt as MCP_SERVER_VIEW, sP as mcpServerToolCallStatusSchema, sR as _plugin_vue_export_helper_default, tP as isReservedMcpServerToolName, tt as MCP_SERVER_LOGS_VIEW, uI as N8nPopover_default, uP as uniqueMcpServerToolName, vF as AlertDialog_default, vL as N8nAvatar_default, w as checkMcpServerSlug, wF as DialogHeader_default, x as addSkills, xF as DialogDescription_default, xb as tryUse, y as addAgentTool, yF as DialogFooter_default, z as listSkillCandidates } from "./app-CZfoQdN6.js";
import { t as McpServerClientSetup_default } from "./McpServerClientSetup-DnrhYmPc.js";
import { n as useMcpServerSlugField, r as useMcpServerUrl, t as McpServerSlugField_default } from "./McpServerSlugField-BLJsbdyQ.js";
// ../../modules/mcp-servers/frontend/src/components/McpServerConnectModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerConnectModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerConnectModal",
	props: /*@__PURE__*/ mergeModels({ server: {} }, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const props = __props;
		const open = useModel(__props, "open");
		const i18n = useI18n();
		const { serverUrl } = useMcpServerUrl();
		const setupServer = computed(() => ({
			id: props.server.id,
			name: props.server.name,
			slug: props.server.slug,
			serverUrl: serverUrl(props.server.slug)
		}));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				size: "large",
				"data-test-id": "mcp-server-connect-modal"
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerText) }, [createVNode(unref(DialogTitle_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.connect.title", { interpolate: { name: __props.server.name } })), 1)]),
						_: 1
					}), createVNode(unref(DialogDescription_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.connect.description")), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}), createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light",
						tag: "p",
						"data-test-id": "mcp-server-connect-who"
					}, {
						default: withCtx(() => [__props.server.project.type === "team" ? (openBlock(), createBlock(unref(I18nT), {
							key: 0,
							keypath: "mcpServers.share.who.team",
							scope: "global"
						}, {
							project: withCtx(() => [createBaseVNode("strong", { class: normalizeClass(_ctx.$style.emphasis) }, toDisplayString(__props.server.project.name), 3)]),
							_: 1
						})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.who.personalUnnamed")), 1)], 64))]),
						_: 1
					}), createVNode(McpServerClientSetup_default, {
						server: setupServer.value,
						surface: "connect_modal"
					}, null, 8, ["server"])]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), [["__cssModules", { "$style": {
	headerText: "_headerText_12ses_1",
	body: "_body_12ses_8",
	emphasis: "_emphasis_12ses_14"
} }]]);
// ../../modules/mcp-servers/frontend/src/composables/useMcpServerConnections.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The blocked people who have no client on the server, for example after a block through the
* Assistant. The tab shows each of them as one row.
*/
function blocksWithoutClient(data) {
	const connected = new Set(data.connections.map((connection) => connection.userId));
	return data.blocks.filter((block) => !connected.has(block.userId));
}
/**
* The connections of a server. The server page loads them for the count in the tab label, and
* the Connections tab shows them.
*/
function useMcpServerConnections(projectId, serverId) {
	const rootStore = useRootStore();
	const toast = useToast();
	const i18n = useI18n();
	const latestFetch = useLatestFetch();
	const data = ref(null);
	const loading = ref(false);
	/** The last load failed and no data is there to show. */
	const loadFailed = ref(false);
	/** One row for each person and client, and one for a blocked person with no client. */
	const rowCount = computed(() => {
		if (!data.value) return null;
		return data.value.connections.length + blocksWithoutClient(data.value).length;
	});
	async function load() {
		const isLatest = latestFetch.next();
		loading.value = true;
		loadFailed.value = false;
		try {
			const response = await listMcpServerConnections(rootStore.restApiContext, toValue(projectId), toValue(serverId));
			if (isLatest()) data.value = response;
		} catch (error) {
			if (isLatest()) {
				loadFailed.value = true;
				toast.showError(error, i18n.baseText("mcpServers.connections.load.error"));
			}
		} finally {
			if (isLatest()) loading.value = false;
		}
	}
	return {
		data,
		loading,
		loadFailed,
		rowCount,
		load
	};
}
// ../../modules/mcp-servers/frontend/src/components/McpServerConnectionsTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerConnectionsTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerConnectionsTab",
	props: {
		server: {},
		connections: {},
		loading: { type: Boolean },
		loadFailed: { type: Boolean },
		canShare: { type: Boolean }
	},
	emits: ["changed", "connect"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const { copyShareLink } = useMcpServerUrl();
		const shareDisabledReasonId = useId();
		const permissions = computed(() => getMcpServerPermissions(props.server.projectId));
		function displayName(person) {
			return [person.firstName, person.lastName].filter(Boolean).join(" ") || person.email || i18n.baseText("mcpServers.connections.unknownPerson");
		}
		const rows = computed(() => {
			if (!props.connections) return [];
			const blocked = new Set(props.connections.blocks.map((block) => block.userId));
			const connectionRows = props.connections.connections.map((connection) => ({
				...connection,
				id: `${connection.userId}:${connection.oauthClientId}`,
				name: displayName(connection),
				blocked: blocked.has(connection.userId)
			}));
			const blockedOnlyRows = blocksWithoutClient(props.connections).map((block) => ({
				...block,
				id: block.userId,
				name: displayName(block),
				clientName: null,
				firstUsedAt: null,
				lastUsedAt: null,
				blocked: true
			}));
			return [...connectionRows, ...blockedOnlyRows];
		});
		const headers = computed(() => {
			const columns = [
				{
					title: i18n.baseText("mcpServers.connections.column.person"),
					key: "name",
					disableSort: true
				},
				{
					title: i18n.baseText("mcpServers.connections.column.client"),
					key: "clientName",
					disableSort: true,
					width: 160
				},
				{
					title: i18n.baseText("mcpServers.connections.column.firstUse"),
					key: "firstUsedAt",
					disableSort: true,
					width: 140
				},
				{
					title: i18n.baseText("mcpServers.connections.column.lastUse"),
					key: "lastUsedAt",
					disableSort: true,
					width: 140
				},
				{
					title: i18n.baseText("mcpServers.connections.column.access"),
					key: "blocked",
					disableSort: true,
					width: 110
				}
			];
			if (permissions.value.canUpdate) columns.push({
				title: "",
				key: "id",
				disableSort: true,
				width: 240
			});
			return columns;
		});
		const dateFormat = new Intl.DateTimeFormat(void 0, {
			day: "numeric",
			month: "long"
		});
		const dateWithYearFormat = new Intl.DateTimeFormat(void 0, {
			day: "numeric",
			month: "long",
			year: "numeric"
		});
		function formatDate(value) {
			const date = new Date(value);
			return (date.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? dateFormat : dateWithYearFormat).format(date);
		}
		const busyUserId = ref(null);
		const blockDialog = ref({
			open: false,
			userId: "",
			name: ""
		});
		const removeDialog = ref({
			open: false,
			userId: "",
			name: "",
			count: 0
		});
		function askBlock(row) {
			blockDialog.value = {
				open: true,
				userId: row.userId,
				name: row.name
			};
		}
		function askRemove(row) {
			const count = rows.value.filter((item) => item.userId === row.userId && item.clientName).length;
			removeDialog.value = {
				open: true,
				userId: row.userId,
				name: row.name,
				count
			};
		}
		async function runAction(userId, action, success, error) {
			busyUserId.value = userId;
			try {
				await action();
				toast.showMessage({
					type: "success",
					title: success
				});
				emit("changed");
				return true;
			} catch (failure) {
				toast.showError(failure, error);
				return false;
			} finally {
				busyUserId.value = null;
			}
		}
		async function onBlock() {
			const { userId, name } = blockDialog.value;
			if (await runAction(userId, async () => await blockMcpServerUser(rootStore.restApiContext, props.server.projectId, props.server.id, userId), i18n.baseText("mcpServers.connections.block.success", { interpolate: { name } }), i18n.baseText("mcpServers.connections.block.error", { interpolate: { name } }))) blockDialog.value.open = false;
		}
		async function onRestore(row) {
			const name = row.name;
			await runAction(row.userId, async () => await restoreMcpServerUser(rootStore.restApiContext, props.server.projectId, props.server.id, row.userId), i18n.baseText("mcpServers.connections.restore.success", { interpolate: { name } }), i18n.baseText("mcpServers.connections.restore.error", { interpolate: { name } }));
		}
		async function onRemove() {
			const { userId, name } = removeDialog.value;
			if (await runAction(userId, async () => await removeMcpServerUser(rootStore.restApiContext, props.server.projectId, props.server.id, userId), i18n.baseText("mcpServers.connections.remove.success", { interpolate: { name } }), i18n.baseText("mcpServers.connections.remove.error", { interpolate: { name } }))) removeDialog.value.open = false;
		}
		const removeDescription = computed(() => {
			const { name, count } = removeDialog.value;
			const key = props.server.project.type === "personal" ? "mcpServers.connections.remove.description.personalProject" : "mcpServers.connections.remove.description.teamProject";
			return i18n.baseText(key, {
				adjustToNumber: count,
				interpolate: {
					name,
					count: String(count),
					project: props.server.project.name
				}
			});
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.tab),
				"data-test-id": "mcp-server-connections"
			}, [
				!__props.connections && __props.loading ? (openBlock(), createBlock(unref(N8nLoading_default), {
					key: 0,
					rows: 3
				})) : !__props.connections && __props.loadFailed ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 1,
					icon: {
						type: "icon",
						value: "triangle-alert"
					},
					heading: unref(i18n).baseText("mcpServers.connections.load.error"),
					"button-text": unref(i18n).baseText("mcpServers.connections.load.retry"),
					"data-test-id": "mcp-server-connections-load-error",
					"onClick:button": _cache[0] || (_cache[0] = ($event) => emit("changed"))
				}, null, 8, ["heading", "button-text"])) : __props.connections && rows.value.length === 0 ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 2,
					icon: {
						type: "icon",
						value: "plug"
					},
					heading: unref(i18n).baseText("mcpServers.connections.empty.heading"),
					description: unref(i18n).baseText("mcpServers.connections.empty.description"),
					"data-test-id": "mcp-server-connections-empty"
				}, {
					additionalContent: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.emptyShare) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.emptyButtons) }, [createVNode(unref(N8nTooltip_default), {
						"as-child": "",
						disabled: __props.canShare,
						content: unref(i18n).baseText("mcpServers.actions.share.noTools")
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							icon: "plug",
							label: unref(i18n).baseText("mcpServers.actions.connect"),
							disabled: !__props.canShare,
							"focusable-when-disabled": "",
							"aria-describedby": !__props.canShare ? unref(shareDisabledReasonId) : void 0,
							"data-test-id": "mcp-server-connections-connect",
							"data-attr": "mcp-server-connections-connect",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("connect"))
						}, null, 8, [
							"label",
							"disabled",
							"aria-describedby"
						])]),
						_: 1
					}, 8, ["disabled", "content"]), createVNode(unref(N8nTooltip_default), {
						"as-child": "",
						disabled: __props.canShare,
						content: unref(i18n).baseText("mcpServers.actions.share.noTools")
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "solid",
							icon: "share",
							label: unref(i18n).baseText("mcpServers.actions.share"),
							disabled: !__props.canShare,
							"focusable-when-disabled": "",
							"aria-describedby": !__props.canShare ? unref(shareDisabledReasonId) : void 0,
							"data-test-id": "mcp-server-connections-share",
							"data-attr": "mcp-server-connections-share",
							onClick: _cache[2] || (_cache[2] = ($event) => unref(copyShareLink)(__props.server, "connections_tab"))
						}, null, 8, [
							"label",
							"disabled",
							"aria-describedby"
						])]),
						_: 1
					}, 8, ["disabled", "content"])], 2), !__props.canShare ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						id: unref(shareDisabledReasonId),
						size: "small",
						color: "text-light",
						"data-test-id": "mcp-server-connections-share-reason"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.actions.share.noTools")), 1)]),
						_: 1
					}, 8, ["id"])) : createCommentVNode("", true)], 2)]),
					_: 1
				}, 8, ["heading", "description"])) : __props.connections ? (openBlock(), createBlock(unref(N8nDataTableServer_default), {
					key: 3,
					headers: headers.value,
					items: rows.value,
					"items-length": rows.value.length,
					pagination: false,
					"data-test-id": "mcp-server-connections-table"
				}, {
					[`item.name`]: withCtx(({ item }) => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.person),
						"data-test-id": "mcp-server-connection-person"
					}, [createVNode(unref(N8nAvatar_default), {
						"first-name": item.firstName ?? void 0,
						"last-name": item.lastName ?? void 0,
						size: "small"
					}, null, 8, ["first-name", "last-name"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.personText) }, [createVNode(unref(N8nText_default), {
						bold: "",
						size: "small"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
						_: 2
					}, 1024), item.email && item.email !== item.name ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.email), 1)]),
						_: 2
					}, 1024)) : createCommentVNode("", true)], 2)], 2)]),
					[`item.clientName`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
						size: "small",
						"data-test-id": "mcp-server-connection-client"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.clientName ?? "–"), 1)]),
						_: 2
					}, 1024)]),
					[`item.firstUsedAt`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.firstUsedAt ? formatDate(item.firstUsedAt) : "–"), 1)]),
						_: 2
					}, 1024)]),
					[`item.lastUsedAt`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [item.lastUsedAt ? (openBlock(), createBlock(unref(N8nTimeAgo_default), {
							key: 0,
							date: item.lastUsedAt,
							capitalize: ""
						}, null, 8, ["date"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode("–")], 64))]),
						_: 2
					}, 1024)]),
					[`item.blocked`]: withCtx(({ item }) => [createVNode(unref(N8nBadge_default), {
						variant: item.blocked ? "danger" : "success",
						size: "small",
						"data-test-id": "mcp-server-connection-access"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.blocked ? unref(i18n).baseText("mcpServers.connections.access.blocked") : unref(i18n).baseText("mcpServers.connections.access.active")), 1)]),
						_: 2
					}, 1032, ["variant"])]),
					[`item.id`]: withCtx(({ item }) => [item.blocked ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.rowActions)
					}, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						label: unref(i18n).baseText("mcpServers.connections.restore"),
						disabled: busyUserId.value === item.userId,
						"data-test-id": "mcp-server-connection-restore",
						onClick: ($event) => onRestore(item)
					}, null, 8, [
						"label",
						"disabled",
						"onClick"
					]), createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "small",
						label: unref(i18n).baseText("mcpServers.connections.remove"),
						disabled: busyUserId.value === item.userId,
						"data-test-id": "mcp-server-connection-remove",
						onClick: ($event) => askRemove(item)
					}, null, 8, [
						"label",
						"disabled",
						"onClick"
					])], 2)) : (openBlock(), createBlock(unref(N8nButton_default), {
						key: 1,
						variant: "ghost",
						size: "small",
						label: unref(i18n).baseText("mcpServers.connections.block"),
						disabled: busyUserId.value === item.userId,
						"data-test-id": "mcp-server-connection-block",
						onClick: ($event) => askBlock(item)
					}, null, 8, [
						"label",
						"disabled",
						"onClick"
					]))]),
					_: 2
				}, 1032, [
					"headers",
					"items",
					"items-length"
				])) : createCommentVNode("", true),
				createVNode(unref(AlertDialog_default), {
					open: blockDialog.value.open,
					title: unref(i18n).baseText("mcpServers.connections.block.title", { interpolate: { name: blockDialog.value.name } }),
					description: unref(i18n).baseText("mcpServers.connections.block.description", { interpolate: {
						name: blockDialog.value.name,
						server: __props.server.name
					} }),
					"action-label": unref(i18n).baseText("mcpServers.connections.block"),
					"cancel-label": unref(i18n).baseText("generic.cancel"),
					"action-variant": "destructive",
					loading: busyUserId.value === blockDialog.value.userId,
					"data-test-id": "mcp-server-block-dialog",
					"onUpdate:open": _cache[3] || (_cache[3] = ($event) => blockDialog.value.open = $event),
					onAction: onBlock,
					onCancel: _cache[4] || (_cache[4] = ($event) => blockDialog.value.open = false)
				}, null, 8, [
					"open",
					"title",
					"description",
					"action-label",
					"cancel-label",
					"loading"
				]),
				createVNode(unref(AlertDialog_default), {
					open: removeDialog.value.open,
					title: unref(i18n).baseText("mcpServers.connections.remove.title", { interpolate: { name: removeDialog.value.name } }),
					description: removeDescription.value,
					"action-label": unref(i18n).baseText("mcpServers.connections.remove"),
					"cancel-label": unref(i18n).baseText("generic.cancel"),
					"action-variant": "destructive",
					loading: busyUserId.value === removeDialog.value.userId,
					"data-test-id": "mcp-server-remove-dialog",
					"onUpdate:open": _cache[5] || (_cache[5] = ($event) => removeDialog.value.open = $event),
					onAction: onRemove,
					onCancel: _cache[6] || (_cache[6] = ($event) => removeDialog.value.open = false)
				}, null, 8, [
					"open",
					"title",
					"description",
					"action-label",
					"cancel-label",
					"loading"
				])
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	tab: "_tab_16zea_1",
	emptyShare: "_emptyShare_16zea_8",
	emptyButtons: "_emptyButtons_16zea_15",
	person: "_person_16zea_20",
	personText: "_personText_16zea_27",
	rowActions: "_rowActions_16zea_33"
} }]]);
// ../../modules/mcp-servers/frontend/src/utils/tool-broken-reason.ts
function brokenReasonText({ kind, brokenReason }) {
	if (!brokenReason) return null;
	if (kind === "agent" && (brokenReason === "not_published" || brokenReason === "deleted" || brokenReason === "moved")) return i18n.baseText(`mcpServers.tools.broken.callout.agent.${brokenReason}`);
	return i18n.baseText(`mcpServers.tools.broken.callout.${brokenReason}`);
}
// ../../modules/mcp-servers/frontend/src/components/capabilities.ts
var CAPABILITY_ROW_ORDER = [
	"tools",
	"workflows",
	"agents"
];
/** Puts rows with items first and keeps the base order within each group. */
function orderCapabilityRows(rows, counts) {
	const populated = [];
	const empty = [];
	for (const row of rows) if ((counts[row] ?? 0) > 0) populated.push(row);
	else empty.push(row);
	return [...populated, ...empty];
}
// ../../modules/mcp-servers/frontend/src/components/McpServerAddModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler(), init_reactivity_esm_bundler();
var FOCUSABLE_FIELD = "input:not([type=\"hidden\"]):not([disabled]), textarea:not([disabled]), button:not([disabled])";
var McpServerAddModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerAddModal",
	props: /*@__PURE__*/ mergeModels({
		step: {},
		title: {},
		items: {},
		categories: {},
		searchPlaceholder: { default: void 0 },
		emptyMessage: { default: void 0 },
		noResultsMessage: { default: void 0 },
		createAction: { default: void 0 },
		createActionLoading: {
			type: Boolean,
			default: false
		},
		loading: {
			type: Boolean,
			default: false
		},
		busy: {
			type: Boolean,
			default: false
		},
		showBack: {
			type: Boolean,
			default: false
		},
		showFooter: {
			type: Boolean,
			default: false
		},
		iconlessRows: {
			type: Boolean,
			default: false
		},
		keepItemOrder: {
			type: Boolean,
			default: false
		},
		connectLabel: {
			type: Function,
			default: void 0
		},
		connectAriaLabel: {
			type: Function,
			default: void 0
		},
		connectedLabel: {
			type: Function,
			default: void 0
		},
		editableTitle: {
			type: Boolean,
			default: false
		},
		trapFocus: {
			type: Boolean,
			default: true
		},
		stableHeight: {
			type: Boolean,
			default: true
		}
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"select",
		"create",
		"back",
		"search",
		"update:title"
	], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const open = useModel(__props, "open");
		const emit = __emit;
		const AgentModalMultiStep = computed(() => get("agent-modal-multi-step"));
		const ToolsConnectionModal = computed(() => get("tools-connection-modal"));
		/** Reset the picker's search and scroll each time the modal opens, while keeping them on Back. */
		const pickerSession = ref(0);
		watch(open, (isOpen) => {
			if (isOpen) pickerSession.value++;
		});
		const picker = useTemplateRef("picker");
		const configureBody = useTemplateRef("configureBody");
		watch(() => props.step, async (step) => {
			await nextTick();
			const pickerElement = picker.value?.$el;
			const root = step === "configure" ? configureBody.value : pickerElement instanceof HTMLElement ? pickerElement : null;
			if (!root || root.contains(document.activeElement)) return;
			(root.querySelector(FOCUSABLE_FIELD) ?? configureBody.value)?.focus();
		});
		function onActivate(item) {
			if (item.disabled || item.status === "connecting") return;
			emit("select", item);
		}
		return (_ctx, _cache) => {
			return AgentModalMultiStep.value && ToolsConnectionModal.value ? (openBlock(), createBlock(resolveDynamicComponent(AgentModalMultiStep.value), {
				key: 0,
				open: open.value,
				step: __props.step,
				title: __props.title,
				"show-back": __props.showBack,
				"show-footer": __props.showFooter,
				busy: __props.busy,
				"editable-title": __props.editableTitle,
				"trap-focus": __props.trapFocus,
				"disable-outside-pointer-events": __props.trapFocus,
				"stable-height": __props.stableHeight,
				"data-test-id": "mcp-add-modal",
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
				"onUpdate:title": _cache[3] || (_cache[3] = ($event) => emit("update:title", $event)),
				onBack: _cache[4] || (_cache[4] = ($event) => emit("back"))
			}, createSlots({
				default: withCtx(() => [withDirectives((openBlock(), createBlock(resolveDynamicComponent(ToolsConnectionModal.value), {
					ref_key: "picker",
					ref: picker,
					key: pickerSession.value,
					open: open.value,
					items: __props.items,
					categories: __props.categories,
					"search-placeholder": __props.searchPlaceholder,
					"empty-message": __props.emptyMessage,
					"no-results-message": __props.noResultsMessage,
					"create-action": __props.createAction,
					"create-action-loading": __props.createActionLoading,
					loading: __props.loading,
					"iconless-rows": __props.iconlessRows,
					"keep-item-order": __props.keepItemOrder,
					"connect-label": __props.connectLabel,
					"connect-aria-label": __props.connectAriaLabel,
					"connected-label": __props.connectedLabel,
					embedded: "",
					"show-connect-actions": "",
					"persistent-scrollbar": "",
					onConnect: onActivate,
					onOpenDetail: onActivate,
					onCreate: _cache[0] || (_cache[0] = ($event) => emit("create", $event)),
					"onUpdate:searchQuery": _cache[1] || (_cache[1] = ($event) => emit("search", $event))
				}, createSlots({ _: 2 }, [_ctx.$slots["row-footer"] ? {
					name: "row-footer",
					fn: withCtx((slotProps) => [renderSlot(_ctx.$slots, "row-footer", normalizeProps(guardReactiveProps(slotProps)))]),
					key: "0"
				} : void 0]), 1064, [
					"open",
					"items",
					"categories",
					"search-placeholder",
					"empty-message",
					"no-results-message",
					"create-action",
					"create-action-loading",
					"loading",
					"iconless-rows",
					"keep-item-order",
					"connect-label",
					"connect-aria-label",
					"connected-label"
				])), [[vShow, __props.step === "select"]]), __props.step === "configure" ? (openBlock(), createElementBlock("div", {
					key: 0,
					ref_key: "configureBody",
					ref: configureBody,
					tabindex: "-1",
					class: normalizeClass(_ctx.$style.configureBody),
					"data-test-id": "mcp-add-modal-configure"
				}, [renderSlot(_ctx.$slots, "configure")], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [
				_ctx.$slots.titlePrefix ? {
					name: "titlePrefix",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "titlePrefix")]),
					key: "0"
				} : void 0,
				_ctx.$slots.headerActions ? {
					name: "headerActions",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "headerActions")]),
					key: "1"
				} : void 0,
				_ctx.$slots.footerLeft ? {
					name: "footerLeft",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "footerLeft")]),
					key: "2"
				} : void 0,
				_ctx.$slots.footerActions ? {
					name: "footerActions",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "footerActions")]),
					key: "3"
				} : void 0
			]), 1064, [
				"open",
				"step",
				"title",
				"show-back",
				"show-footer",
				"busy",
				"editable-title",
				"trap-focus",
				"disable-outside-pointer-events",
				"stable-height"
			])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { configureBody: "_configureBody_117y4_1" } }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerToolGenerateButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerToolGenerateButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerToolGenerateButton",
	props: {
		disabled: { type: Boolean },
		testId: {}
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nButton_default), {
				variant: "ghost",
				size: "xsmall",
				label: unref(i18n).baseText("mcpServers.tools.row.generate"),
				disabled: __props.disabled,
				class: normalizeClass(_ctx.$style.generate),
				"data-test-id": __props.testId,
				"data-attr": __props.testId,
				onClick: _cache[0] || (_cache[0] = ($event) => emit("click"))
			}, null, 8, [
				"label",
				"disabled",
				"class",
				"data-test-id",
				"data-attr"
			]);
		};
	}
}), [["__cssModules", { "$style": { generate: "_generate_pl2d2_1" } }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerToolDescriptionField.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerToolDescriptionField_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerToolDescriptionField",
	props: /*@__PURE__*/ mergeModels({
		disabled: {
			type: Boolean,
			default: false
		},
		generating: {
			type: Boolean,
			default: false
		},
		canGenerate: {
			type: Boolean,
			default: false
		},
		warnWhenEmpty: {
			type: Boolean,
			default: false
		},
		label: { default: void 0 },
		hideHint: {
			type: Boolean,
			default: false
		},
		testIdPrefix: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["generate"], ["update:modelValue"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const description = useModel(__props, "modelValue");
		const emit = __emit;
		const i18n = useI18n();
		const showMissingWarning = computed(() => props.warnWhenEmpty && description.value.trim().length === 0);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.field) }, [createVNode(unref(N8nInputLabel_default), {
				label: __props.label ?? unref(i18n).baseText("mcpServers.tools.row.description"),
				bold: false,
				size: "small"
			}, {
				default: withCtx(() => [createVNode(unref(Input_default), {
					modelValue: description.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => description.value = $event),
					type: "textarea",
					rows: 3,
					disabled: __props.generating || __props.disabled,
					maxlength: unref(MCP_SERVER_TOOL_DESCRIPTION_MAX_LENGTH),
					class: normalizeClass(_ctx.$style.resizable),
					"data-test-id": `${__props.testIdPrefix}-description-input`
				}, createSlots({ _: 2 }, [__props.generating ? {
					name: "suffix",
					fn: withCtx(() => [createVNode(unref(N8nSpinner_default), {
						size: "small",
						class: normalizeClass(_ctx.$style.textareaSpinner),
						"data-test-id": `${__props.testIdPrefix}-generating-description`
					}, null, 8, ["class", "data-test-id"])]),
					key: "0"
				} : void 0]), 1032, [
					"modelValue",
					"disabled",
					"maxlength",
					"class",
					"data-test-id"
				])]),
				_: 1
			}, 8, ["label"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.fieldFooter) }, [showMissingWarning.value ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				tag: "p",
				size: "small",
				color: "warning"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.missingDescription")), 1)]),
				_: 1
			})) : !__props.hideHint ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 1,
				tag: "p",
				size: "small",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.descriptionHint")), 1)]),
				_: 1
			})) : createCommentVNode("", true), __props.canGenerate ? (openBlock(), createBlock(McpServerToolGenerateButton_default, {
				key: 2,
				class: normalizeClass(_ctx.$style.generate),
				disabled: __props.generating || __props.disabled,
				"test-id": `${__props.testIdPrefix}-generate-description`,
				onClick: _cache[1] || (_cache[1] = ($event) => emit("generate"))
			}, null, 8, [
				"class",
				"disabled",
				"test-id"
			])) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	field: "_field_1uiqs_1",
	fieldFooter: "_fieldFooter_1uiqs_7",
	generate: "_generate_1uiqs_14",
	textareaSpinner: "_textareaSpinner_1uiqs_18",
	resizable: "_resizable_1uiqs_23"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpAgentAddModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpAgentAddModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpAgentAddModal",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		serverId: {},
		candidates: {},
		loading: { type: Boolean },
		canCreateAgent: { type: Boolean },
		canGenerate: { type: Boolean },
		existingToolNames: {},
		agentHref: { type: Function }
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"added",
		"edit",
		"createAgent"
	], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const telemetry = useTelemetry();
		const rootStore = useRootStore();
		const nameErrorId = useId();
		const selectedCandidate = ref(null);
		const nameInputRef = ref(null);
		const toolName = ref("");
		const description = ref("");
		const draftSource = ref("defaults");
		const drafting = ref(false);
		const generating = ref(/* @__PURE__ */ new Set());
		const adding = ref(false);
		let setupSession = 0;
		function resetSetup() {
			setupSession++;
			selectedCandidate.value = null;
			drafting.value = false;
			generating.value = /* @__PURE__ */ new Set();
		}
		watch(open, (isOpen) => {
			if (isOpen) return;
			resetSetup();
			adding.value = false;
		});
		function candidateRank(reason) {
			if (reason === null) return 0;
			if (reason === "already_added") return 2;
			return 1;
		}
		const candidateById = computed(() => new Map(props.candidates.map((candidate) => [candidate.agentId, candidate])));
		const pickerItems = computed(() => [...props.candidates].sort((a, b) => candidateRank(a.reason) - candidateRank(b.reason)).map((candidate) => ({
			id: `agent:${candidate.agentId}`,
			kind: "agent",
			category: "agents",
			agentId: candidate.agentId,
			title: candidate.name,
			description: reasonText(candidate.reason),
			iconSource: candidate.personalisation ? {
				type: "avatar",
				personalisation: candidate.personalisation
			} : void 0,
			status: candidate.reason === "already_added" ? "connected" : "none"
		})));
		const createAction = computed(() => props.canCreateAgent ? {
			category: "agents",
			label: i18n.baseText("projects.header.create.agent"),
			testId: "mcp-agent-picker-create"
		} : void 0);
		const selectedAgentHref = computed(() => selectedCandidate.value ? props.agentHref(selectedCandidate.value.agentId) : null);
		const setupWarning = computed(() => {
			const reason = selectedCandidate.value?.reason;
			return reason === "not_published" || reason === "needs_approval" ? brokenReasonText({
				kind: "agent",
				brokenReason: reason
			}) : null;
		});
		const step = computed(() => selectedCandidate.value ? "configure" : "select");
		const modalTitle = computed(() => selectedCandidate.value?.name ?? i18n.baseText("mcpServers.tools.addAgent"));
		const nameInvalid = computed(() => !mcpServerToolNameSchema.safeParse(toolName.value).success);
		const nameTaken = computed(() => !nameInvalid.value && props.existingToolNames.has(toolName.value));
		const nameErrorText = computed(() => {
			if (!nameInvalid.value) return i18n.baseText("mcpServers.tools.row.toolNameTaken");
			return i18n.baseText(isReservedMcpServerToolName(toolName.value) ? "mcpServers.tools.row.toolNameReserved" : "mcpServers.tools.row.toolNameInvalid");
		});
		const addDisabled = computed(() => drafting.value || generating.value.size > 0 || adding.value);
		function candidateForItem(item) {
			if (item.kind !== "agent") return void 0;
			return candidateById.value.get(item.agentId);
		}
		function reasonText(reason) {
			if (reason === "not_published" || reason === "needs_approval") return i18n.baseText(`mcpServers.picker.reason.${reason}`);
		}
		function connectLabel() {
			return i18n.baseText("tools.connection.action.setup");
		}
		function connectAriaLabel(item) {
			return i18n.baseText("mcpServers.picker.setupAriaLabel", { interpolate: { name: item.title } });
		}
		function connectedLabel() {
			return i18n.baseText("mcpServers.picker.reason.already_added");
		}
		function onNameInput(value) {
			toolName.value = value;
			draftSource.value = "edited";
		}
		function onDescriptionInput(value) {
			description.value = value;
			draftSource.value = "edited";
		}
		async function openSetup(candidate) {
			const session = ++setupSession;
			selectedCandidate.value = candidate;
			toolName.value = uniqueMcpServerToolName(mcpServerToolNameFromTitle(candidate.name), props.existingToolNames);
			description.value = (candidate.description ?? "").trim().slice(0, MCP_SERVER_TOOL_DESCRIPTION_MAX_LENGTH);
			draftSource.value = "defaults";
			generating.value = /* @__PURE__ */ new Set();
			if (!props.canGenerate) {
				drafting.value = false;
				return;
			}
			drafting.value = true;
			try {
				const drafted = await draftAgentTool(rootStore.restApiContext, props.projectId, props.serverId, { agentId: candidate.agentId });
				if (session !== setupSession) return;
				if (drafted.status === "drafted") {
					if (drafted.toolName !== void 0) toolName.value = drafted.toolName;
					if (drafted.description !== void 0) description.value = drafted.description;
					draftSource.value = "ai";
				}
			} catch (error) {
				if (session !== setupSession) return;
				toast.showError(error, i18n.baseText("mcpServers.tools.draftError"));
			} finally {
				if (session === setupSession) drafting.value = false;
			}
		}
		function onSelect(item) {
			const candidate = candidateForItem(item);
			if (!candidate) return;
			if (candidate.reason === "already_added") {
				emit("edit", candidate.agentId);
				return;
			}
			telemetry.track(TELEMETRY_EVENT.CUSTOM_MCP_SERVERS.USER_STARTED_ADDING_TOOL_TO_CUSTOM_MCP_SERVER, {
				server_id: props.serverId,
				tool_kind: "agent",
				method: "setup"
			});
			openSetup(candidate);
		}
		async function onGenerate(field) {
			const candidate = selectedCandidate.value;
			if (!candidate || drafting.value || generating.value.has(field)) return;
			const session = setupSession;
			generating.value = new Set(generating.value).add(field);
			try {
				const drafted = await draftAgentTool(rootStore.restApiContext, props.projectId, props.serverId, {
					agentId: candidate.agentId,
					field,
					current: {
						toolName: toolName.value,
						description: description.value
					}
				});
				if (session !== setupSession) return;
				if (drafted.status === "drafted") {
					if (field === "toolName" && drafted.toolName !== void 0) toolName.value = drafted.toolName;
					if (field === "description" && drafted.description !== void 0) description.value = drafted.description;
					if (draftSource.value === "defaults") draftSource.value = "ai";
				}
			} catch (error) {
				if (session !== setupSession) return;
				toast.showError(error, i18n.baseText("mcpServers.tools.draftError"));
			} finally {
				if (session === setupSession) {
					const after = new Set(generating.value);
					after.delete(field);
					generating.value = after;
				}
			}
		}
		async function onAdd() {
			const candidate = selectedCandidate.value;
			if (!candidate || addDisabled.value) return;
			if (nameInvalid.value || nameTaken.value) {
				nameInputRef.value?.focus();
				return;
			}
			adding.value = true;
			const session = setupSession;
			try {
				const added = await addAgentTool(rootStore.restApiContext, props.projectId, props.serverId, {
					agentId: candidate.agentId,
					toolName: toolName.value,
					description: description.value.trim(),
					draftSource: draftSource.value
				});
				emit("added", added);
				if (session === setupSession) open.value = false;
			} catch (error) {
				if (session === setupSession) toast.showError(error, i18n.baseText("mcpServers.tools.addError"));
			} finally {
				if (session === setupSession) adding.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(McpServerAddModal_default, {
				open: open.value,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
				step: step.value,
				title: modalTitle.value,
				items: pickerItems.value,
				categories: ["agents"],
				"search-placeholder": unref(i18n).baseText("agents.builder.subAgents.modal.search.placeholder"),
				"empty-message": unref(i18n).baseText("mcpServers.picker.agentsEmpty"),
				"no-results-message": unref(i18n).baseText("agents.builder.subAgents.modal.noResults.title"),
				"create-action": createAction.value,
				loading: __props.loading,
				busy: adding.value,
				"show-back": Boolean(selectedCandidate.value),
				"show-footer": Boolean(selectedCandidate.value),
				"connect-label": connectLabel,
				"connect-aria-label": connectAriaLabel,
				"connected-label": connectedLabel,
				"data-test-id": "mcp-agent-picker",
				onSelect,
				onCreate: _cache[3] || (_cache[3] = ($event) => emit("createAgent")),
				onBack: resetSetup
			}, createSlots({
				configure: withCtx(() => [selectedCandidate.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.setupBody),
					"data-test-id": "mcp-agent-add-step"
				}, [setupWarning.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 0,
					theme: "warning",
					"data-test-id": "mcp-agent-add-warning-callout"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(setupWarning.value), 1)]),
					_: 1
				})) : createCommentVNode("", true), drafting.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					role: "status",
					class: normalizeClass(_ctx.$style.drafting),
					"data-test-id": "mcp-agent-add-drafting"
				}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.drafting")), 1)]),
					_: 1
				})], 2)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createBaseVNode("div", null, [createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("mcpServers.tools.row.toolName"),
					bold: false,
					size: "small"
				}, {
					default: withCtx(() => [createVNode(unref(Input_default), {
						ref_key: "nameInputRef",
						ref: nameInputRef,
						"model-value": toolName.value,
						class: normalizeClass(_ctx.$style.mono),
						maxlength: unref(64),
						disabled: generating.value.has("toolName") || adding.value,
						"aria-invalid": nameInvalid.value || nameTaken.value ? "true" : void 0,
						"aria-describedby": nameInvalid.value || nameTaken.value ? unref(nameErrorId) : void 0,
						"data-test-id": "mcp-agent-add-name-input",
						"onUpdate:modelValue": onNameInput
					}, createSlots({ _: 2 }, [generating.value.has("toolName") ? {
						name: "suffix",
						fn: withCtx(() => [createVNode(unref(N8nSpinner_default), { size: "small" })]),
						key: "0"
					} : void 0]), 1032, [
						"model-value",
						"class",
						"maxlength",
						"disabled",
						"aria-invalid",
						"aria-describedby"
					])]),
					_: 1
				}, 8, ["label"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.fieldFooter) }, [nameInvalid.value || nameTaken.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					id: unref(nameErrorId),
					tag: "p",
					size: "small",
					color: "danger",
					"data-test-id": "mcp-agent-add-name-error"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(nameErrorText.value), 1)]),
					_: 1
				}, 8, ["id"])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					tag: "p",
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.toolNameHint")), 1)]),
					_: 1
				})), __props.canGenerate ? (openBlock(), createBlock(McpServerToolGenerateButton_default, {
					key: 2,
					disabled: generating.value.has("toolName") || adding.value,
					"test-id": "mcp-agent-add-generate-name",
					onClick: _cache[0] || (_cache[0] = ($event) => onGenerate("toolName"))
				}, null, 8, ["disabled"])) : createCommentVNode("", true)], 2)]), createVNode(McpServerToolDescriptionField_default, {
					"model-value": description.value,
					label: unref(i18n).baseText("agents.builder.subAgents.useWhen.label"),
					"hide-hint": "",
					disabled: adding.value,
					generating: generating.value.has("description"),
					"can-generate": __props.canGenerate,
					"test-id-prefix": "mcp-agent-add",
					"onUpdate:modelValue": onDescriptionInput,
					onGenerate: _cache[1] || (_cache[1] = ($event) => onGenerate("description"))
				}, null, 8, [
					"model-value",
					"label",
					"disabled",
					"generating",
					"can-generate"
				])], 64))], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [selectedAgentHref.value ? {
				name: "headerActions",
				fn: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					icon: "external-link",
					variant: "ghost",
					size: "small",
					href: selectedAgentHref.value,
					target: "_blank",
					rel: "noopener noreferrer",
					title: unref(i18n).baseText("mcpServers.tools.modal.openAgent"),
					"aria-label": unref(i18n).baseText("mcpServers.tools.modal.openAgent"),
					"data-test-id": "mcp-agent-add-open-agent"
				}, null, 8, [
					"href",
					"title",
					"aria-label"
				])]),
				key: "0"
			} : void 0, selectedCandidate.value ? {
				name: "footerActions",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					label: unref(i18n).baseText("mcpServers.picker.add"),
					loading: adding.value,
					disabled: addDisabled.value,
					"data-test-id": "mcp-agent-add-confirm",
					"data-attr": "mcp-agent-add-confirm",
					onClick: onAdd
				}, null, 8, [
					"label",
					"loading",
					"disabled"
				])]),
				key: "1"
			} : void 0]), 1032, [
				"open",
				"step",
				"title",
				"items",
				"search-placeholder",
				"empty-message",
				"no-results-message",
				"create-action",
				"loading",
				"busy",
				"show-back",
				"show-footer"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	setupBody: "_setupBody_1mppi_1",
	drafting: "_drafting_1mppi_7",
	fieldFooter: "_fieldFooter_1mppi_13",
	mono: "_mono_1mppi_21"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpNodeToolModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpNodeToolModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpNodeToolModal",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		serverId: {},
		tool: {},
		node: {},
		existingNodeNames: {},
		canUpdate: { type: Boolean },
		removing: { type: Boolean }
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["saved", "remove"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const telemetry = useTelemetry();
		const rootStore = useRootStore();
		const typeDescriptions$1 = () => use(typeDescriptions);
		const NodeToolSettings = computed(() => get("node-tool-settings"));
		const NodeTypeIcon = computed(() => get("node-type-icon"));
		const settings = ref(null);
		const nodeTypes = ref([]);
		const loading = ref(false);
		const initialNode = ref(null);
		const draftNode = ref(null);
		const nodeName = ref("");
		const valid = ref(false);
		const restricted = ref(false);
		const nestedDialogOpen = ref(false);
		const submitCount = ref(0);
		const saving = ref(false);
		const latestNodeTypesFetch = useLatestFetch();
		const isEdit = computed(() => props.tool !== null);
		const busy = computed(() => saving.value || props.removing === true);
		const title = computed(() => {
			if (initialNode.value) return nodeName.value;
			return props.tool?.toolName ?? i18n.baseText("mcpServers.tools.addTool");
		});
		const brokenText = computed(() => props.tool ? brokenReasonText(props.tool) : null);
		const titleNodeType = computed(() => {
			const node = initialNode.value;
			if (!node) return null;
			return typeDescriptions$1().nodeTypes().find(({ name, version }) => name === node.type && (Array.isArray(version) ? version.includes(node.typeVersion) : version === node.typeVersion)) ?? null;
		});
		const showSettings = computed(() => initialNode.value !== null && (props.tool?.brokenReason !== "node_unavailable" || titleNodeType.value !== null));
		const items = computed(() => nodeTypes.value.map((nodeType) => ({
			id: `nodeType:${nodeType.name}`,
			kind: "node",
			nodeTypeName: nodeType.name,
			title: nodeType.displayName.replace(/ Tool$/, ""),
			description: nodeType.description,
			status: "none",
			category: "app-action"
		})));
		const isHttpRequest = computed(() => MCP_SERVER_HTTP_REQUEST_NODE_TYPES.includes(initialNode.value?.type ?? ""));
		const fromAiDisabledParameters = computed(() => isHttpRequest.value ? ["url"] : []);
		const hasUrlIssue = computed(() => isMcpServerNodeToolUrlExpression(draftNode.value?.type ?? "", draftNode.value?.parameters.url));
		const hasRouteIssue = computed(() => isMcpServerNodeToolVariableRoute(draftNode.value?.type ?? "", draftNode.value?.parameters.options));
		const parameterIssues = computed(() => {
			const issues = {};
			if (submitCount.value === 0) return issues;
			if (hasUrlIssue.value) issues.url = [i18n.baseText("mcpServers.tools.node.urlExpression")];
			if (hasRouteIssue.value) issues.options = [i18n.baseText("mcpServers.tools.node.variableRoute")];
			return issues;
		});
		const canSave = computed(() => valid.value && !hasUrlIssue.value && !hasRouteIssue.value);
		function isListedToolNode({ name }, installed) {
			return installed.has(name) && isAgentToolNodeType(name);
		}
		function latestVersion(version) {
			return Array.isArray(version) ? Math.max(...version) : version;
		}
		function resetConfigure() {
			initialNode.value = null;
			draftNode.value = null;
			nodeName.value = "";
			valid.value = false;
			restricted.value = false;
			nestedDialogOpen.value = false;
			submitCount.value = 0;
		}
		function isNodeParameters(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		function toNode(node) {
			return {
				id: props.tool?.id ?? node.name,
				name: node.name,
				type: node.nodeType,
				typeVersion: node.nodeTypeVersion,
				position: [0, 0],
				parameters: isNodeParameters(node.nodeParameters) ? node.nodeParameters : {},
				credentials: node.credentials
			};
		}
		function toToolCredentials(credentials) {
			const entries = Object.entries(credentials ?? {}).flatMap(([type, credential]) => {
				if (credential.__aiGatewayManaged) return [[type, {
					id: null,
					name: credential.name,
					__aiGatewayManaged: true
				}]];
				return credential.id ? [[type, {
					id: credential.id,
					name: credential.name
				}]] : [];
			});
			return entries.length > 0 ? Object.fromEntries(entries) : void 0;
		}
		async function loadNodeTypes() {
			const isLatest = latestNodeTypesFetch.next();
			loading.value = true;
			try {
				const types = typeDescriptions$1();
				await types.load();
				const installed = new Set(types.nodeTypes().map(({ name }) => name));
				const listed = (await types.toolNodeTypes()).filter((nodeType) => isListedToolNode(nodeType, installed));
				if (isLatest()) nodeTypes.value = listed;
			} catch (error) {
				if (!isLatest()) return;
				open.value = false;
				toast.showError(error, i18n.baseText("mcpServers.picker.nodesLoadError"));
			} finally {
				if (isLatest()) loading.value = false;
			}
		}
		watch(open, (isOpen) => {
			resetConfigure();
			latestNodeTypesFetch.invalidate();
			if (!isOpen) return;
			if (props.node) {
				initialNode.value = toNode(props.node);
				nodeName.value = props.node.name;
				return;
			}
			if (!isEdit.value) loadNodeTypes();
		}, { immediate: true });
		function onSelect(item) {
			if (item.kind !== "node") return;
			const nodeType = nodeTypes.value.find(({ name }) => name === item.nodeTypeName);
			if (!nodeType) return;
			telemetry.track(TELEMETRY_EVENT.CUSTOM_MCP_SERVERS.USER_STARTED_ADDING_TOOL_TO_CUSTOM_MCP_SERVER, {
				server_id: props.serverId,
				tool_kind: "node",
				method: "setup"
			});
			initialNode.value = {
				id: nodeType.name,
				name: item.title,
				type: nodeType.name,
				typeVersion: latestVersion(nodeType.version),
				position: [0, 0],
				parameters: {}
			};
			nodeName.value = item.title;
		}
		function onTitle(name) {
			nodeName.value = name;
			settings.value?.handleChangeName(name);
		}
		async function onSave() {
			submitCount.value++;
			const node = settings.value?.getNode();
			if (!canSave.value || !node || saving.value) return;
			const body = { node: {
				name: node.name,
				nodeType: node.type,
				nodeTypeVersion: node.typeVersion,
				nodeParameters: node.parameters,
				credentials: toToolCredentials(node.credentials)
			} };
			saving.value = true;
			try {
				const saved = props.tool ? await updateNodeTool(rootStore.restApiContext, props.projectId, props.serverId, props.tool.id, body) : await addNodeTool(rootStore.restApiContext, props.projectId, props.serverId, body);
				emit("saved", saved);
				open.value = false;
			} catch (error) {
				toast.showError(error, i18n.baseText(props.tool ? "mcpServers.tools.saveError" : "mcpServers.tools.addError"));
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(McpServerAddModal_default, {
				open: open.value,
				"onUpdate:open": _cache[6] || (_cache[6] = ($event) => open.value = $event),
				step: initialNode.value || isEdit.value ? "configure" : "select",
				title: title.value,
				items: items.value,
				categories: ["app-action"],
				loading: loading.value,
				busy: busy.value,
				"show-back": !isEdit.value && Boolean(initialNode.value),
				"show-footer": Boolean(initialNode.value) || isEdit.value,
				"editable-title": showSettings.value && __props.canUpdate && !restricted.value,
				"trap-focus": !nestedDialogOpen.value,
				"stable-height": false,
				"connect-label": () => unref(i18n).baseText("tools.connection.action.setup"),
				"data-test-id": "mcp-node-tool-modal",
				onSelect,
				onBack: resetConfigure,
				"onUpdate:title": onTitle
			}, createSlots({
				configure: withCtx(() => [showSettings.value || brokenText.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "mcp-node-tool-content"
				}, [
					brokenText.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "warning",
						"data-test-id": "mcp-node-tool-broken"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(brokenText.value), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					showSettings.value && submitCount.value > 0 && !canSave.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "small",
						color: "danger",
						"data-test-id": "mcp-node-tool-validation-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.node.fixFields")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					showSettings.value && NodeToolSettings.value ? (openBlock(), createBlock(resolveDynamicComponent(NodeToolSettings.value), {
						key: 2,
						ref_key: "settings",
						ref: settings,
						"initial-node": initialNode.value,
						"existing-tool-names": __props.existingNodeNames,
						"project-id": __props.projectId,
						"from-ai-disabled-parameters": fromAiDisabledParameters.value,
						"parameter-issues": parameterIssues.value,
						"read-only": !__props.canUpdate,
						"onUpdate:valid": _cache[0] || (_cache[0] = ($event) => valid.value = $event),
						"onUpdate:nodeName": _cache[1] || (_cache[1] = ($event) => nodeName.value = $event),
						"onUpdate:node": _cache[2] || (_cache[2] = ($event) => draftNode.value = $event),
						"onUpdate:nestedDialogOpen": _cache[3] || (_cache[3] = ($event) => nestedDialogOpen.value = $event),
						"onUpdate:restricted": _cache[4] || (_cache[4] = ($event) => restricted.value = $event)
					}, null, 40, [
						"initial-node",
						"existing-tool-names",
						"project-id",
						"from-ai-disabled-parameters",
						"parameter-issues",
						"read-only"
					])) : createCommentVNode("", true)
				], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [
				initialNode.value ? {
					name: "titlePrefix",
					fn: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.icon),
						"aria-hidden": "true"
					}, [NodeTypeIcon.value && titleNodeType.value ? (openBlock(), createBlock(resolveDynamicComponent(NodeTypeIcon.value), {
						key: 0,
						"node-type": titleNodeType.value,
						size: 24,
						circle: ""
					}, null, 8, ["node-type"])) : createCommentVNode("", true)], 2)]),
					key: "0"
				} : void 0,
				isEdit.value && __props.canUpdate ? {
					name: "footerLeft",
					fn: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						disabled: busy.value,
						"data-test-id": "mcp-node-tool-remove",
						onClick: _cache[5] || (_cache[5] = ($event) => emit("remove"))
					}, {
						icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "trash-2",
							size: 16
						})]),
						default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("mcpServers.tools.row.remove")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					key: "1"
				} : void 0,
				showSettings.value && __props.canUpdate ? {
					name: "footerActions",
					fn: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						disabled: nestedDialogOpen.value || restricted.value || busy.value,
						"data-test-id": "mcp-node-tool-save",
						onClick: onSave
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.save")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					key: "2"
				} : void 0
			]), 1032, [
				"open",
				"step",
				"title",
				"items",
				"loading",
				"busy",
				"show-back",
				"show-footer",
				"editable-title",
				"trap-focus",
				"connect-label"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	icon: "_icon_1r7xp_1",
	content: "_content_1r7xp_9"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerChipRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$4 = ["inert"];
var McpServerChipRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerChipRow",
	props: {
		label: {},
		itemCount: {},
		addLabel: {},
		addButtonTestId: { default: void 0 },
		addButtonAttr: { default: void 0 },
		disabled: {
			type: Boolean,
			default: false
		},
		showLabel: {
			type: Boolean,
			default: true
		},
		hideAdd: {
			type: Boolean,
			default: false
		}
	},
	emits: ["add"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.row) }, [props.showLabel && props.itemCount > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				bold: "",
				class: normalizeClass(_ctx.$style.label)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(props.label), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.chips) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.existingChips),
				inert: props.disabled || void 0
			}, [renderSlot(_ctx.$slots, "default")], 10, _hoisted_1$4), props.hideAdd ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [], 64)) : props.itemCount > 0 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 1,
				"as-child": "",
				content: props.addLabel,
				placement: "top"
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "medium",
					"icon-only": "",
					"aria-label": props.addLabel,
					disabled: props.disabled,
					"focusable-when-disabled": "",
					"data-test-id": props.addButtonTestId,
					"data-attr": props.addButtonAttr,
					onClick: _cache[0] || (_cache[0] = ($event) => emit("add"))
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "plus",
						size: 16,
						color: "text-light"
					})]),
					_: 1
				}, 8, [
					"aria-label",
					"disabled",
					"data-test-id",
					"data-attr"
				])]),
				_: 1
			}, 8, ["content"])) : (openBlock(), createBlock(unref(N8nButton_default), {
				key: 2,
				class: normalizeClass(_ctx.$style.emptyAddButton),
				variant: "ghost",
				size: "medium",
				disabled: props.disabled,
				"data-test-id": props.addButtonTestId,
				"data-attr": props.addButtonAttr,
				onClick: _cache[1] || (_cache[1] = ($event) => emit("add"))
			}, {
				icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "plus",
					size: 16
				})]),
				default: withCtx(() => [createTextVNode(" " + toDisplayString(props.addLabel), 1)]),
				_: 1
			}, 8, [
				"class",
				"disabled",
				"data-test-id",
				"data-attr"
			]))], 2)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_j80qn_1",
	label: "_label_j80qn_7",
	content: "_content_j80qn_14",
	chips: "_chips_j80qn_22",
	existingChips: "_existingChips_j80qn_30",
	emptyAddButton: "_emptyAddButton_j80qn_34"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerPanel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$3 = ["aria-labelledby"];
var McpServerPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerPanel",
	props: {
		header: {},
		description: {}
	},
	setup(__props) {
		const headerId = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass(_ctx.$style.panel),
				"aria-labelledby": unref(headerId)
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerRow) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.copy) }, [createVNode(unref(N8nText_default), {
				id: unref(headerId),
				tag: "h3",
				step: "sm",
				bold: ""
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.header), 1)]),
				_: 1
			}, 8, ["id"]), __props.description ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
				_: 1
			})) : createCommentVNode("", true)], 2), _ctx.$slots["header-actions"] ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.actions)
			}, [renderSlot(_ctx.$slots, "header-actions")], 2)) : createCommentVNode("", true)], 2), renderSlot(_ctx.$slots, "default")], 10, _hoisted_1$3);
		};
	}
}), [["__cssModules", { "$style": {
	panel: "_panel_1nygx_1",
	headerRow: "_headerRow_1nygx_14",
	copy: "_copy_1nygx_20",
	actions: "_actions_1nygx_28"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerDescriptionPanel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var McpServerDescriptionPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerDescriptionPanel",
	props: {
		modelValue: {},
		canUpdate: { type: Boolean },
		revision: { default: 0 },
		saving: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const input = useTemplateRef("input");
		const draft = ref(props.modelValue);
		/** True only after user input until the edit is saved or cancelled; focus alone stays synced. */
		const editing = ref(false);
		/** The latest value submitted to the parent; reset when the parent updates or reports a failure. */
		let lastSubmitted = props.modelValue;
		/** Latest external `modelValue` that arrived while the builder had unsaved edits. */
		let pendingExternalValue = null;
		watch([() => props.modelValue, () => props.saving], ([value, saving], [previousValue]) => {
			if (editing.value) {
				if (value !== previousValue) pendingExternalValue = value;
				return;
			}
			if (saving) return;
			draft.value = value;
			lastSubmitted = value;
			pendingExternalValue = null;
		});
		watch(() => props.revision, () => {
			lastSubmitted = props.modelValue;
			pendingExternalValue = null;
			if (!editing.value) draft.value = props.modelValue;
		});
		function onInput(value) {
			draft.value = String(value);
			editing.value = true;
		}
		function save() {
			editing.value = false;
			const value = draft.value.trim();
			draft.value = value;
			if (value === lastSubmitted) {
				if (pendingExternalValue !== null) {
					draft.value = pendingExternalValue;
					lastSubmitted = pendingExternalValue;
					pendingExternalValue = null;
				}
				return;
			}
			if (pendingExternalValue !== null && value === pendingExternalValue) {
				lastSubmitted = pendingExternalValue;
				pendingExternalValue = null;
				return;
			}
			pendingExternalValue = null;
			lastSubmitted = value;
			emit("update:modelValue", value);
		}
		function onBlur() {
			if (!editing.value) return;
			save();
		}
		function cancel() {
			editing.value = false;
			pendingExternalValue = null;
			draft.value = props.modelValue;
			lastSubmitted = props.modelValue;
			input.value?.blur?.();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(McpServerPanel_default, {
				header: unref(i18n).baseText("mcpServers.server.description.title"),
				description: unref(i18n).baseText("mcpServers.server.description.hint"),
				"data-test-id": "mcp-server-description-panel"
			}, {
				default: withCtx(() => [__props.canUpdate ? (openBlock(), createBlock(unref(Input_default), {
					key: 0,
					ref_key: "input",
					ref: input,
					"model-value": draft.value,
					type: "textarea",
					autosize: {
						minRows: 3,
						maxRows: 10
					},
					maxlength: unref(MCP_SERVER_DESCRIPTION_MAX_LENGTH),
					placeholder: unref(i18n).baseText("mcpServers.server.description.placeholder"),
					"aria-label": unref(i18n).baseText("mcpServers.server.description.title"),
					"data-test-id": "mcp-server-description-input",
					"onUpdate:modelValue": onInput,
					onBlur,
					onKeydown: [
						withKeys(withModifiers(cancel, ["stop"]), ["esc"]),
						withKeys(withModifiers(save, ["meta", "prevent"]), ["enter"]),
						withKeys(withModifiers(save, ["ctrl", "prevent"]), ["enter"])
					]
				}, null, 8, [
					"model-value",
					"maxlength",
					"placeholder",
					"aria-label",
					"onKeydown"
				])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: __props.modelValue ? "text-dark" : "text-light",
					class: normalizeClass(_ctx.$style.readonly),
					"data-test-id": "mcp-server-description-readonly"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.modelValue || unref(i18n).baseText("mcpServers.card.noDescription")), 1)]),
					_: 1
				}, 8, ["color", "class"]))]),
				_: 1
			}, 8, ["header", "description"]);
		};
	}
}), [["__cssModules", { "$style": { readonly: "_readonly_9xvor_1" } }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerSkillDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerSkillDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerSkillDialog",
	props: {
		skill: {},
		detail: {},
		detailLoading: { type: Boolean },
		detailError: { type: Boolean },
		canUpdate: { type: Boolean },
		removing: { type: Boolean },
		skillHref: {}
	},
	emits: [
		"close",
		"remove",
		"retry-detail"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const content = computed(() => props.detail && props.detail.id === props.skill?.id ? props.detail.skill ?? null : null);
		function onOpenChange(open) {
			if (!open && !props.removing) emit("close");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.skill !== null,
				size: "xlarge",
				"aria-description": unref(i18n).baseText("mcpServers.skills.dialog.ariaDescription"),
				"data-test-id": "mcp-skill-dialog",
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [__props.skill ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nIcon_default), {
							icon: "book-open",
							size: 18,
							class: normalizeClass(_ctx.$style.icon)
						}, null, 8, ["class"]), createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.skill.toolName), 1)]),
							_: 1
						})], 2)]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
						default: withCtx(() => [__props.skill.brokenReason ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							theme: "warning",
							"data-test-id": "mcp-skill-dialog-broken"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`mcpServers.skills.broken.${__props.skill.brokenReason === "moved" ? "moved" : "deleted"}`)), 1)]),
							_: 1
						})) : __props.detailLoading ? (openBlock(), createBlock(unref(Loading_default), {
							key: 1,
							rows: 4
						})) : __props.detailError ? (openBlock(), createElementBlock("div", {
							key: 2,
							class: normalizeClass(_ctx.$style.error)
						}, [createVNode(unref(N8nText_default), { color: "text-light" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.skills.dialog.loadError")), 1)]),
							_: 1
						}), createVNode(unref(N8nButton_default), {
							variant: "outline",
							size: "small",
							label: unref(i18n).baseText("generic.retry"),
							"data-test-id": "mcp-skill-dialog-retry",
							onClick: _cache[0] || (_cache[0] = ($event) => emit("retry-detail"))
						}, null, 8, ["label"])], 2)) : content.value ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.block) }, [createVNode(unref(N8nText_default), {
								size: "small",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.skills.dialog.whenToUse")), 1)]),
								_: 1
							}), createVNode(unref(N8nText_default), {
								size: "small",
								"data-test-id": "mcp-skill-dialog-description"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(content.value.description), 1)]),
								_: 1
							})], 2),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.block) }, [createVNode(unref(N8nText_default), {
								size: "small",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.skills.dialog.whatItDoes")), 1)]),
								_: 1
							}), createBaseVNode("div", {
								class: normalizeClass(_ctx.$style.markdown),
								"data-test-id": "mcp-skill-dialog-instructions"
							}, [createVNode(unref(N8nMarkdown_default), { content: content.value.instructions }, null, 8, ["content"])], 2)], 2),
							content.value.files.length > 0 ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: normalizeClass(_ctx.$style.block)
							}, [createVNode(unref(N8nText_default), {
								size: "small",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.skills.dialog.files")), 1)]),
								_: 1
							}), createBaseVNode("ul", {
								class: normalizeClass(_ctx.$style.files),
								"data-test-id": "mcp-skill-dialog-files"
							}, [(openBlock(true), createElementBlock(Fragment, null, renderList(content.value.files, (file) => {
								return openBlock(), createElementBlock("li", {
									key: file,
									class: normalizeClass(_ctx.$style.file)
								}, [createVNode(unref(N8nIcon_default), {
									icon: "file-text",
									size: "small"
								}), createVNode(unref(N8nText_default), { size: "small" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(file), 1)]),
									_: 2
								}, 1024)], 2);
							}), 128))], 2)], 2)) : createCommentVNode("", true)
						], 64)) : createCommentVNode("", true)]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createBaseVNode("div", null, [__props.canUpdate ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "ghost",
							icon: "trash-2",
							label: unref(i18n).baseText("mcpServers.skills.remove"),
							loading: __props.removing,
							"data-test-id": "mcp-skill-dialog-remove",
							"data-attr": "mcp-skill-dialog-remove",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("remove"))
						}, null, 8, ["label", "loading"])) : createCommentVNode("", true)]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
							variant: "outline",
							label: unref(i18n).baseText("generic.close"),
							disabled: __props.removing,
							"data-test-id": "mcp-skill-dialog-close",
							onClick: _cache[2] || (_cache[2] = ($event) => emit("close"))
						}, null, 8, ["label", "disabled"]), __props.skillHref ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "solid",
							icon: "external-link",
							label: unref(i18n).baseText("mcpServers.skills.dialog.open"),
							href: __props.skillHref,
							target: "_blank",
							"data-test-id": "mcp-skill-dialog-open"
						}, null, 8, ["label", "href"])) : createCommentVNode("", true)], 2)], 2)]),
						_: 1
					})
				], 64)) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["open", "aria-description"]);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_11o64_1",
	icon: "_icon_11o64_7",
	body: "_body_11o64_11",
	block: "_block_11o64_17",
	markdown: "_markdown_11o64_23",
	files: "_files_11o64_37",
	file: "_file_11o64_37",
	error: "_error_11o64_52",
	footer: "_footer_11o64_58",
	actions: "_actions_11o64_65"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerToolChip.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = [
	"data-tool-name",
	"data-drafting",
	"data-warning",
	"data-highlighted"
];
var McpServerToolChip_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerToolChip",
	props: {
		tool: {},
		drafting: {
			type: Boolean,
			default: false
		},
		highlighted: {
			type: Boolean,
			default: false
		},
		warningReasons: { default: () => [] }
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const KIND_ICONS = {
			workflow: "workflow",
			node: "wrench",
			agent: "bot",
			skill: "book-open"
		};
		const icon = computed(() => KIND_ICONS[props.tool.kind]);
		const NodeTypeIcon = computed(() => get("node-type-icon"));
		const nodeTypeDescription = computed(() => {
			const name = props.tool.nodeType;
			if (!name) return null;
			return tryUse(typeDescriptions)?.nodeTypes().find((nodeType) => nodeType.name === name) ?? null;
		});
		onMounted(() => {
			if (!props.tool.nodeType) return;
			tryUse(typeDescriptions)?.load().catch(() => void 0);
		});
		const hasWarning = computed(() => !props.drafting && props.warningReasons.length > 0);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.chipGroup) }, [createVNode(unref(N8nTooltip_default), {
				disabled: !hasWarning.value,
				placement: "top",
				"as-child": ""
			}, {
				content: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.warningReasons, (reason) => {
					return openBlock(), createElementBlock("div", { key: reason }, toDisplayString(reason), 1);
				}), 128))]),
				default: withCtx(() => [createBaseVNode("button", {
					type: "button",
					class: normalizeClass([_ctx.$style.chip, {
						[_ctx.$style.warning]: hasWarning.value,
						[_ctx.$style.highlighted]: __props.highlighted
					}]),
					"data-test-id": "mcp-tool-chip",
					"data-tool-name": __props.tool.toolName,
					"data-drafting": String(__props.drafting),
					"data-warning": String(hasWarning.value),
					"data-highlighted": String(__props.highlighted),
					onClick: _cache[0] || (_cache[0] = ($event) => emit("click"))
				}, [
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.iconWrapper) }, [__props.drafting ? (openBlock(), createBlock(unref(N8nSpinner_default), {
						key: 0,
						size: "small",
						"data-test-id": "mcp-tool-chip-drafting"
					})) : NodeTypeIcon.value && nodeTypeDescription.value ? (openBlock(), createBlock(resolveDynamicComponent(NodeTypeIcon.value), {
						key: 1,
						"node-type": nodeTypeDescription.value,
						size: 16
					}, null, 8, ["node-type"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 2,
						icon: icon.value,
						size: 16,
						class: normalizeClass(_ctx.$style.icon)
					}, null, 8, ["icon", "class"]))], 2),
					createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-dark",
						class: normalizeClass(_ctx.$style.text)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.tool.toolName), 1)]),
						_: 1
					}, 8, ["class"]),
					hasWarning.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 0,
						icon: "triangle-alert",
						size: 14,
						class: normalizeClass(_ctx.$style.warningIcon),
						"data-test-id": "mcp-tool-chip-warning"
					}, null, 8, ["class"])) : createCommentVNode("", true)
				], 10, _hoisted_1$2)]),
				_: 1
			}, 8, ["disabled"])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	chipGroup: "_chipGroup_51yyz_3",
	chip: "_chip_51yyz_3",
	warning: "_warning_51yyz_32",
	highlighted: "_highlighted_51yyz_36",
	highlight: "_highlight_51yyz_36",
	iconWrapper: "_iconWrapper_51yyz_45",
	icon: "_icon_51yyz_45",
	text: "_text_51yyz_55",
	warningIcon: "_warningIcon_51yyz_65"
} }]]);
// ../../modules/mcp-servers/frontend/src/utils/tool-input-settings.ts
var DEFAULT_AI_INPUT_SETTINGS = {
	mode: "ai",
	description: "",
	required: false
};
/** Initial fixed value when a builder switches an input from AI to Fixed. */
function defaultFixedInputValue(type) {
	if (type === "string") return "";
	if (type === "boolean") return false;
	return null;
}
/** Formats a stored fixed value for an editable text or JSON input. */
function formatFixedInputValue(value, type) {
	if (value === null) return "";
	if (type === "string" && typeof value === "string") return value;
	if (type === "any") return JSON.stringify(value);
	if (typeof value === "string") return value;
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	return JSON.stringify(value);
}
/** Formats a stored fixed value for a read-only viewer. Returns `null` when the value is empty. */
function formatReadonlyFixedValue(value, type) {
	if (value === null) return "null";
	if (type === "string" && typeof value === "string") return value === "" ? null : value;
	if (typeof value === "string") return JSON.stringify(value);
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	return JSON.stringify(value);
}
/** Parses text entered by a builder into a fixed value matching the trigger input type. */
function parseFixedInputValue(raw, type) {
	if (type === "string") return {
		ok: true,
		value: raw
	};
	const trimmed = raw.trim();
	if (trimmed === "") return type === "boolean" ? {
		ok: true,
		value: null
	} : { ok: false };
	switch (type) {
		case "number": {
			const parsed = Number(trimmed);
			return Number.isFinite(parsed) ? {
				ok: true,
				value: parsed
			} : { ok: false };
		}
		case "boolean": {
			const lower = trimmed.toLowerCase();
			if (lower === "true") return {
				ok: true,
				value: true
			};
			if (lower === "false") return {
				ok: true,
				value: false
			};
			return { ok: false };
		}
		case "array":
		case "object":
		case "any": {
			let parsed;
			try {
				parsed = JSON.parse(trimmed);
			} catch {
				return { ok: false };
			}
			if (parsed === null && type !== "any") return { ok: false };
			return isValidFixedInputValue(parsed, type) ? {
				ok: true,
				value: parsed
			} : { ok: false };
		}
	}
}
function toInputSettings(field) {
	if (field.mode === "fixed") return {
		mode: "fixed",
		value: field.value
	};
	return {
		mode: "ai",
		description: field.description,
		required: field.required
	};
}
function areJsonValuesEqual(a, b) {
	if (a === b) return true;
	if (typeof a !== typeof b || a === null || b === null) return false;
	if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => areJsonValuesEqual(item, b[index]));
	if (typeof a === "object" && typeof b === "object") {
		const aKeys = Object.keys(a);
		const bKeys = Object.keys(b);
		return aKeys.length === bKeys.length && aKeys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && areJsonValuesEqual(a[key], b[key]));
	}
	return false;
}
function areInputSettingsEqual(a, b) {
	if (a.mode !== b.mode) return false;
	if (a.mode === "ai" && b.mode === "ai") return a.description === b.description && a.required === b.required;
	if (a.mode === "fixed" && b.mode === "fixed") return areJsonValuesEqual(a.value, b.value);
	return false;
}
// ../../modules/mcp-servers/frontend/src/components/McpServerAgentToolContent.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var McpServerAgentToolContent_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerAgentToolContent",
	props: /*@__PURE__*/ mergeModels({
		tool: {},
		canUpdate: { type: Boolean },
		showGenerate: { type: Boolean },
		drafting: { type: Boolean },
		generatingDescription: { type: Boolean },
		busy: { type: Boolean }
	}, {
		"description": { required: true },
		"descriptionModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["generate-description"], ["update:description"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const description = useModel(__props, "description");
		const emit = __emit;
		const i18n = useI18n();
		const brokenText = computed(() => brokenReasonText(props.tool));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [brokenText.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
				key: 0,
				theme: "warning",
				"data-test-id": "mcp-tool-dialog-broken-callout"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(brokenText.value), 1)]),
				_: 1
			})) : createCommentVNode("", true), __props.drafting ? (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.drafting),
				"data-test-id": "mcp-tool-dialog-drafting"
			}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.drafting")), 1)]),
				_: 1
			})], 2)) : __props.canUpdate ? (openBlock(), createBlock(McpServerToolDescriptionField_default, {
				key: 2,
				modelValue: description.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => description.value = $event),
				label: unref(i18n).baseText("agents.builder.subAgents.useWhen.label"),
				"hide-hint": "",
				disabled: __props.busy,
				generating: __props.generatingDescription,
				"can-generate": __props.showGenerate,
				"warn-when-empty": "",
				"test-id-prefix": "mcp-tool-dialog",
				onGenerate: _cache[1] || (_cache[1] = ($event) => emit("generate-description"))
			}, null, 8, [
				"modelValue",
				"label",
				"disabled",
				"generating",
				"can-generate"
			])) : (openBlock(), createElementBlock("div", {
				key: 3,
				class: normalizeClass(_ctx.$style.section)
			}, [createVNode(unref(N8nText_default), {
				tag: "p",
				size: "small",
				bold: ""
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.subAgents.useWhen.label")), 1)]),
				_: 1
			}), createVNode(unref(N8nText_default), {
				tag: "p",
				size: "small",
				color: __props.tool.description ? "text-dark" : "text-light",
				class: normalizeClass(_ctx.$style.preWrap),
				"data-test-id": "mcp-tool-dialog-description-readonly"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.tool.description || unref(i18n).baseText("mcpServers.tools.row.noDescription")), 1)]),
				_: 1
			}, 8, ["color", "class"])], 2))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_11gza_1",
	section: "_section_11gza_7",
	drafting: "_drafting_11gza_13",
	preWrap: "_preWrap_11gza_19"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerToolModalShell.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerToolModalShell_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerToolModalShell",
	props: {
		open: { type: Boolean },
		title: {},
		editableTitle: {
			type: Boolean,
			default: false
		},
		titleMaxLength: { default: 64 },
		titleError: { default: "" },
		titleHint: { default: "" },
		titleLoading: {
			type: Boolean,
			default: false
		},
		ariaDescription: { default: void 0 },
		canUpdate: {
			type: Boolean,
			default: false
		},
		saving: {
			type: Boolean,
			default: false
		},
		saveDisabled: {
			type: Boolean,
			default: false
		},
		busy: {
			type: Boolean,
			default: false
		},
		showBack: {
			type: Boolean,
			default: false
		},
		size: { default: "xlarge" }
	},
	emits: [
		"update:open",
		"update:title",
		"save",
		"back"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const titleMessageId = useId();
		function onOpenChange(value) {
			if (!value && props.busy) return;
			emit("update:open", value);
		}
		function requestClose() {
			if (!props.busy) emit("update:open", false);
		}
		function requestBack() {
			if (!props.busy) emit("back");
		}
		function onEscapeKeyDown(event) {
			if (props.busy) event.preventDefault();
		}
		function focusDialogInsteadOfTitle(event) {
			event.preventDefault();
			if (event.target instanceof HTMLElement) event.target.focus();
		}
		function onInteractOutside(event) {
			if (props.busy) event.preventDefault();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: props.open,
				size: props.size,
				"aria-description": props.ariaDescription,
				"show-close-button": !props.busy,
				"container-class": _ctx.$style.dialog,
				"data-test-id": "mcp-tool-dialog",
				onOpenAutoFocus: focusDialogInsteadOfTitle,
				onEscapeKeyDown,
				onInteractOutside,
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), { class: normalizeClass(_ctx.$style.header) }, {
						default: withCtx(() => [
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerContent) }, [
								props.showBack ? (openBlock(), createBlock(unref(N8nIconButton_default), {
									key: 0,
									icon: "arrow-left",
									variant: "ghost",
									size: "small",
									disabled: props.busy,
									class: normalizeClass(_ctx.$style.backButton),
									"aria-label": unref(i18n).baseText("generic.back"),
									"data-test-id": "mcp-tool-dialog-back",
									onClick: requestBack
								}, null, 8, [
									"disabled",
									"class",
									"aria-label"
								])) : createCommentVNode("", true),
								_ctx.$slots.titlePrefix ? (openBlock(), createElementBlock("div", {
									key: 1,
									class: normalizeClass(_ctx.$style.titlePrefix)
								}, [renderSlot(_ctx.$slots, "titlePrefix")], 2)) : createCommentVNode("", true),
								createVNode(unref(DialogTitle_default), { "as-child": "" }, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.titleGroup) }, [props.editableTitle && !props.titleLoading ? (openBlock(), createBlock(unref(N8nInlineTextEdit_default), {
										key: 0,
										"model-value": props.title,
										"max-length": props.titleMaxLength,
										"max-width": "100%",
										disabled: props.busy,
										"aria-invalid": props.titleError ? "true" : void 0,
										"aria-describedby": props.titleError || props.titleHint ? unref(titleMessageId) : void 0,
										class: normalizeClass([_ctx.$style.editableTitle, _ctx.$style.mono]),
										"data-test-id": "mcp-tool-dialog-title-edit",
										"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:title", $event))
									}, null, 8, [
										"model-value",
										"max-length",
										"disabled",
										"aria-invalid",
										"aria-describedby",
										"class"
									])) : (openBlock(), createElementBlock("span", {
										key: 1,
										class: normalizeClass([_ctx.$style.title, _ctx.$style.mono]),
										"data-test-id": "mcp-tool-dialog-title-readonly"
									}, toDisplayString(props.title), 3)), props.titleLoading ? (openBlock(), createBlock(unref(N8nSpinner_default), {
										key: 2,
										size: "small",
										"data-test-id": "mcp-tool-dialog-generating-name"
									})) : props.editableTitle ? (openBlock(), createBlock(unref(N8nIcon_default), {
										key: 3,
										icon: "pencil",
										size: "small",
										class: normalizeClass(_ctx.$style.editIcon),
										"aria-hidden": "true"
									}, null, 8, ["class"])) : createCommentVNode("", true)], 2)]),
									_: 1
								}),
								_ctx.$slots.headerActions ? (openBlock(), createElementBlock("div", {
									key: 2,
									class: normalizeClass(_ctx.$style.headerActions)
								}, [renderSlot(_ctx.$slots, "headerActions")], 2)) : createCommentVNode("", true)
							], 2),
							props.titleError || props.titleHint || _ctx.$slots.titleFooterAction ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: normalizeClass(_ctx.$style.titleFooter)
							}, [props.titleError ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								id: unref(titleMessageId),
								tag: "p",
								size: "small",
								color: "danger",
								class: normalizeClass(_ctx.$style.titleMessage),
								"data-test-id": "mcp-tool-dialog-name-error"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(props.titleError), 1)]),
								_: 1
							}, 8, ["id", "class"])) : props.titleHint ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 1,
								id: unref(titleMessageId),
								tag: "p",
								size: "small",
								color: "text-light",
								class: normalizeClass(_ctx.$style.titleMessage)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(props.titleHint), 1)]),
								_: 1
							}, 8, ["id", "class"])) : createCommentVNode("", true), _ctx.$slots.titleFooterAction ? (openBlock(), createElementBlock("div", {
								key: 2,
								class: normalizeClass(_ctx.$style.titleFooterAction)
							}, [renderSlot(_ctx.$slots, "titleFooterAction")], 2)) : createCommentVNode("", true)], 2)) : createCommentVNode("", true),
							_ctx.$slots.tabs ? (openBlock(), createElementBlock("div", {
								key: 1,
								class: normalizeClass(_ctx.$style.tabs),
								"data-test-id": "mcp-tool-dialog-tabs"
							}, [renderSlot(_ctx.$slots, "tabs")], 2)) : createCommentVNode("", true)
						]),
						_: 3
					}, 8, ["class"]),
					createVNode(unref(DialogBody_default), {
						class: normalizeClass(_ctx.$style.body),
						"data-test-id": "mcp-tool-dialog-body"
					}, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), { class: normalizeClass(_ctx.$style.footer) }, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerLayout) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerLeft) }, [renderSlot(_ctx.$slots, "footerLeft")], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerActions) }, [props.canUpdate ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nButton_default), {
							variant: "outline",
							disabled: props.busy,
							label: unref(i18n).baseText("generic.cancel"),
							"data-test-id": "mcp-tool-dialog-cancel",
							onClick: requestClose
						}, null, 8, ["disabled", "label"]), renderSlot(_ctx.$slots, "footerActions", {}, () => [createVNode(unref(N8nButton_default), {
							variant: "solid",
							loading: props.saving,
							disabled: props.saveDisabled || props.busy,
							label: unref(i18n).baseText("generic.save"),
							"data-test-id": "mcp-tool-dialog-save",
							"data-attr": "mcp-tool-dialog-save",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("save"))
						}, null, 8, [
							"loading",
							"disabled",
							"label"
						])])], 64)) : (openBlock(), createBlock(unref(N8nButton_default), {
							key: 1,
							variant: "outline",
							label: unref(i18n).baseText("generic.close"),
							"data-test-id": "mcp-tool-dialog-close",
							onClick: requestClose
						}, null, 8, ["label"]))], 2)], 2)]),
						_: 3
					}, 8, ["class"])
				]),
				_: 3
			}, 8, [
				"open",
				"size",
				"aria-description",
				"show-close-button",
				"container-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	dialog: "_dialog_ey9z6_122",
	header: "_header_ey9z6_130",
	headerContent: "_headerContent_ey9z6_138",
	backButton: "_backButton_ey9z6_146",
	titlePrefix: "_titlePrefix_ey9z6_150",
	titleGroup: "_titleGroup_ey9z6_157",
	editIcon: "_editIcon_ey9z6_164",
	title: "_title_ey9z6_150",
	editableTitle: "_editableTitle_ey9z6_174",
	mono: "_mono_ey9z6_181",
	headerActions: "_headerActions_ey9z6_192",
	titleFooter: "_titleFooter_ey9z6_199",
	titleMessage: "_titleMessage_ey9z6_206",
	titleFooterAction: "_titleFooterAction_ey9z6_210",
	tabs: "_tabs_ey9z6_215",
	body: "_body_ey9z6_219",
	footer: "_footer_ey9z6_252",
	footerLayout: "_footerLayout_ey9z6_257",
	footerLeft: "_footerLeft_ey9z6_265",
	footerActions: "_footerActions_ey9z6_266"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerToolInputsSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["aria-label"];
var _hoisted_2$1 = ["for"];
var _hoisted_3 = ["for"];
var _hoisted_4 = ["for"];
var McpServerToolInputsSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerToolInputsSection",
	props: {
		inputs: {},
		settings: {},
		fixedRawValues: {},
		inputErrors: {},
		loading: { type: Boolean },
		error: { type: Boolean },
		canUpdate: { type: Boolean },
		showGenerate: { type: Boolean },
		generating: {},
		drafting: { type: Boolean },
		busy: { type: Boolean }
	},
	emits: [
		"change-mode",
		"update-ai",
		"update-fixed-raw",
		"update-fixed-boolean",
		"generate",
		"retry-detail"
	],
	setup(__props, { emit: __emit }) {
		function fixedPlaceholderKey(type) {
			switch (type) {
				case "string": return "mcpServers.tools.modal.inputs.fixedPlaceholder.string";
				case "number": return "mcpServers.tools.modal.inputs.fixedPlaceholder.number";
				case "array": return "mcpServers.tools.modal.inputs.fixedPlaceholder.array";
				case "object": return "mcpServers.tools.modal.inputs.fixedPlaceholder.object";
				case "any": return "mcpServers.tools.modal.inputs.fixedPlaceholder.any";
			}
		}
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const idPrefix = useId();
		const modeOptions = computed(() => [{
			value: "ai",
			label: i18n.baseText("mcpServers.tools.modal.inputs.mode.ai")
		}, {
			value: "fixed",
			label: i18n.baseText("mcpServers.tools.modal.inputs.mode.fixed")
		}]);
		function setting(name) {
			return props.settings[name] ?? DEFAULT_AI_INPUT_SETTINGS;
		}
		function aiSetting(name) {
			const current = setting(name);
			return current.mode === "ai" ? current : DEFAULT_AI_INPUT_SETTINGS;
		}
		function fixedDisplayValue(field) {
			if (Object.prototype.hasOwnProperty.call(props.fixedRawValues, field.name)) return props.fixedRawValues[field.name];
			const current = setting(field.name);
			return current.mode === "fixed" ? formatFixedInputValue(current.value, field.type) : "";
		}
		function fixedBooleanValue(name) {
			const current = setting(name);
			return current.mode === "fixed" && current.value === true;
		}
		function fixedBooleanLabel(field) {
			const current = setting(field.name);
			if (current.mode !== "fixed") return "false";
			if (typeof current.value === "boolean") return current.value ? "true" : "false";
			return formatReadonlyFixedValue(current.value, field.type) ?? "null";
		}
		function readonlyFixedText(field) {
			const current = setting(field.name);
			if (current.mode !== "fixed") return null;
			return formatReadonlyFixedValue(current.value, field.type);
		}
		function isJsonType(type) {
			return type === "array" || type === "object" || type === "any";
		}
		function isGenerating(name) {
			return props.generating.includes(name);
		}
		/** Input names can hold any character, so the element IDs use the position. */
		function descriptionId(index) {
			return `${idPrefix}-input-${index}-description`;
		}
		function requiredId(index) {
			return `${idPrefix}-input-${index}-required`;
		}
		function fixedValueId(index) {
			return `${idPrefix}-input-${index}-fixed`;
		}
		function fixedErrorId(index) {
			return `${idPrefix}-input-${index}-fixed-error`;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass(_ctx.$style.section),
				"data-test-id": "mcp-tool-dialog-inputs-section"
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.title) }, [createVNode(unref(N8nText_default), {
					tag: "h4",
					size: "small",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.title")), 1)]),
					_: 1
				}), !__props.loading && !__props.error ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.inputs.length), 1)]),
					_: 1
				})) : createCommentVNode("", true)], 2),
				createVNode(unref(N8nText_default), {
					tag: "p",
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.intro")), 1)]),
					_: 1
				}),
				__props.loading ? (openBlock(), createBlock(unref(N8nLoading_default), {
					key: 0,
					rows: 2,
					"data-test-id": "mcp-tool-dialog-inputs-loading"
				})) : __props.error ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.errorRow),
					"data-test-id": "mcp-tool-dialog-detail-error"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "danger",
					role: "alert"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.detailLoadError")), 1)]),
					_: 1
				}), createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "xsmall",
					label: unref(i18n).baseText("mcpServers.tools.modal.retry"),
					"data-test-id": "mcp-tool-dialog-detail-retry",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("retry-detail"))
				}, null, 8, ["label"])], 2)) : __props.inputs.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					size: "small",
					color: "text-light",
					"data-test-id": "mcp-tool-dialog-inputs-empty"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.empty")), 1)]),
					_: 1
				})) : (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(_ctx.$style.list),
					role: "list",
					"data-test-id": "mcp-tool-dialog-inputs"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.inputs, (field, index) => {
					return openBlock(), createElementBlock("div", {
						key: field.name,
						role: "listitem",
						"aria-label": field.name,
						class: normalizeClass(_ctx.$style.input),
						"data-test-id": "mcp-tool-dialog-input-row"
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.inputHeader) }, [
						createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass(_ctx.$style.fieldName),
							"data-test-id": "mcp-tool-dialog-input-name"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(field.name), 1)]),
							_: 2
						}, 1032, ["class"]),
						field.label ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.fieldLabel),
							"data-test-id": "mcp-tool-dialog-input-label"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(field.label), 1)]),
							_: 2
						}, 1032, ["class"])) : createCommentVNode("", true),
						createVNode(unref(N8nBadge_default), {
							theme: "tertiary",
							size: "small",
							"data-test-id": "mcp-tool-dialog-input-type"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(field.type), 1)]),
							_: 2
						}, 1024),
						__props.canUpdate ? (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(_ctx.$style.headerControls)
						}, [setting(field.name).mode === "ai" ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.required)
						}, [createBaseVNode("label", {
							for: requiredId(index),
							class: normalizeClass(_ctx.$style.requiredLabel)
						}, [createVNode(unref(N8nText_default), { size: "small" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.required")), 1)]),
							_: 1
						})], 10, _hoisted_2$1), createVNode(unref(N8nSwitch_default), {
							id: requiredId(index),
							"model-value": aiSetting(field.name).required,
							size: "small",
							disabled: __props.drafting || __props.busy,
							"aria-label": unref(i18n).baseText("mcpServers.tools.modal.inputs.requiredAriaLabel", { interpolate: { name: field.name } }),
							"data-test-id": "mcp-tool-dialog-input-required",
							"onUpdate:modelValue": ($event) => emit("update-ai", field.name, { required: $event })
						}, null, 8, [
							"id",
							"model-value",
							"disabled",
							"aria-label",
							"onUpdate:modelValue"
						])], 2)) : createCommentVNode("", true), createVNode(unref(N8nSegmentControl_default), {
							"model-value": setting(field.name).mode,
							options: modeOptions.value,
							size: "small",
							disabled: __props.drafting || __props.busy || isGenerating(field.name),
							"aria-label": unref(i18n).baseText("mcpServers.tools.modal.inputs.modeAriaLabel", { interpolate: { name: field.name } }),
							"data-test-id": "mcp-tool-dialog-input-mode",
							"onUpdate:modelValue": ($event) => emit("change-mode", field, $event)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label",
							"onUpdate:modelValue"
						])], 2)) : setting(field.name).mode === "fixed" ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.headerControls),
							"data-test-id": "mcp-tool-dialog-input-mode-readonly"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.mode.fixed")), 1)]),
							_: 1
						}, 8, ["class"])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 3,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.headerControls),
							"data-test-id": "mcp-tool-dialog-input-required-readonly"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(aiSetting(field.name).required ? unref(i18n).baseText("mcpServers.tools.modal.inputs.required") : unref(i18n).baseText("mcpServers.tools.modal.inputs.optional")), 1)]),
							_: 2
						}, 1032, ["class"]))
					], 2), setting(field.name).mode === "ai" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [__props.canUpdate ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						createBaseVNode("label", {
							for: descriptionId(index),
							class: normalizeClass(_ctx.$style.subLabel)
						}, toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.descriptionLabel")), 11, _hoisted_3),
						createVNode(unref(Input_default), {
							id: descriptionId(index),
							"model-value": aiSetting(field.name).description,
							type: "textarea",
							rows: 2,
							maxlength: unref(MCP_SERVER_TOOL_INPUT_DESCRIPTION_MAX_LENGTH),
							placeholder: unref(i18n).baseText("mcpServers.tools.modal.inputs.descriptionPlaceholder"),
							disabled: __props.drafting || isGenerating(field.name) || __props.busy,
							class: normalizeClass(_ctx.$style.resizable),
							"data-test-id": "mcp-tool-dialog-input-description",
							"onUpdate:modelValue": ($event) => emit("update-ai", field.name, { description: String($event) })
						}, createSlots({ _: 2 }, [isGenerating(field.name) ? {
							name: "suffix",
							fn: withCtx(() => [createVNode(unref(N8nSpinner_default), {
								size: "small",
								class: normalizeClass(_ctx.$style.textareaSpinner),
								"data-test-id": "mcp-tool-dialog-input-generating"
							}, null, 8, ["class"])]),
							key: "0"
						} : void 0]), 1032, [
							"id",
							"model-value",
							"maxlength",
							"placeholder",
							"disabled",
							"class",
							"onUpdate:modelValue"
						]),
						__props.showGenerate ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.inputFooter)
						}, [createVNode(McpServerToolGenerateButton_default, {
							disabled: isGenerating(field.name) || __props.busy,
							"test-id": "mcp-tool-dialog-input-generate",
							onClick: ($event) => emit("generate", field.name)
						}, null, 8, ["disabled", "onClick"])], 2)) : createCommentVNode("", true)
					], 64)) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						tag: "p",
						size: "small",
						color: aiSetting(field.name).description ? "text-dark" : "text-light",
						class: normalizeClass(_ctx.$style.readonlyValue),
						"data-test-id": "mcp-tool-dialog-input-description-readonly"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(aiSetting(field.name).description || unref(i18n).baseText("mcpServers.tools.row.noDescription")), 1)]),
						_: 2
					}, 1032, ["color", "class"]))], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [__props.canUpdate ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						createBaseVNode("label", {
							for: fixedValueId(index),
							class: normalizeClass(_ctx.$style.subLabel)
						}, toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.inputs.fixedValueLabel")), 11, _hoisted_4),
						field.type === "boolean" ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.booleanRow)
						}, [createVNode(unref(N8nSwitch_default), {
							id: fixedValueId(index),
							"model-value": fixedBooleanValue(field.name),
							size: "small",
							disabled: __props.drafting || __props.busy,
							"aria-invalid": __props.inputErrors[field.name] ? "true" : void 0,
							"aria-describedby": __props.inputErrors[field.name] ? fixedErrorId(index) : void 0,
							"aria-label": unref(i18n).baseText("mcpServers.tools.modal.inputs.fixedValueAriaLabel", { interpolate: { name: field.name } }),
							"data-test-id": "mcp-tool-dialog-input-fixed-boolean",
							"onUpdate:modelValue": ($event) => emit("update-fixed-boolean", field.name, $event)
						}, null, 8, [
							"id",
							"model-value",
							"disabled",
							"aria-invalid",
							"aria-describedby",
							"aria-label",
							"onUpdate:modelValue"
						]), createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass(_ctx.$style.monoValue),
							"data-test-id": "mcp-tool-dialog-input-fixed-boolean-value"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(fixedBooleanLabel(field)), 1)]),
							_: 2
						}, 1032, ["class"])], 2)) : isJsonType(field.type) ? (openBlock(), createBlock(unref(Input_default), {
							key: 1,
							id: fixedValueId(index),
							"model-value": fixedDisplayValue(field),
							type: "textarea",
							rows: 2,
							placeholder: unref(i18n).baseText(fixedPlaceholderKey(field.type)),
							disabled: __props.drafting || __props.busy,
							"aria-invalid": __props.inputErrors[field.name] ? "true" : void 0,
							"aria-describedby": __props.inputErrors[field.name] ? fixedErrorId(index) : void 0,
							class: normalizeClass([_ctx.$style.resizable, _ctx.$style.monoInput]),
							"data-test-id": "mcp-tool-dialog-input-fixed-value",
							"onUpdate:modelValue": ($event) => emit("update-fixed-raw", field, String($event))
						}, null, 8, [
							"id",
							"model-value",
							"placeholder",
							"disabled",
							"aria-invalid",
							"aria-describedby",
							"class",
							"onUpdate:modelValue"
						])) : (openBlock(), createBlock(unref(Input_default), {
							key: 2,
							id: fixedValueId(index),
							"model-value": fixedDisplayValue(field),
							type: "text",
							inputmode: field.type === "number" ? "decimal" : void 0,
							placeholder: unref(i18n).baseText(fixedPlaceholderKey(field.type)),
							disabled: __props.drafting || __props.busy,
							"aria-invalid": __props.inputErrors[field.name] ? "true" : void 0,
							"aria-describedby": __props.inputErrors[field.name] ? fixedErrorId(index) : void 0,
							"data-test-id": "mcp-tool-dialog-input-fixed-value",
							"onUpdate:modelValue": ($event) => emit("update-fixed-raw", field, String($event))
						}, null, 8, [
							"id",
							"model-value",
							"inputmode",
							"placeholder",
							"disabled",
							"aria-invalid",
							"aria-describedby",
							"onUpdate:modelValue"
						])),
						__props.inputErrors[field.name] ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 3,
							id: fixedErrorId(index),
							tag: "p",
							size: "small",
							color: "danger",
							"data-test-id": "mcp-tool-dialog-input-fixed-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.inputErrors[field.name]), 1)]),
							_: 2
						}, 1032, ["id"])) : createCommentVNode("", true)
					], 64)) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						tag: "p",
						size: "small",
						color: readonlyFixedText(field) !== null ? "text-dark" : "text-light",
						class: normalizeClass([_ctx.$style.readonlyValue, readonlyFixedText(field) !== null && _ctx.$style.monoValue]),
						"data-test-id": "mcp-tool-dialog-input-fixed-readonly"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(readonlyFixedText(field) ?? unref(i18n).baseText("mcpServers.tools.modal.inputs.fixedValueEmpty")), 1)]),
						_: 2
					}, 1032, ["color", "class"]))], 64))], 10, _hoisted_1$1);
				}), 128))], 2))
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	section: "_section_14ndo_1",
	title: "_title_14ndo_7",
	errorRow: "_errorRow_14ndo_13",
	list: "_list_14ndo_19",
	input: "_input_14ndo_26",
	inputHeader: "_inputHeader_14ndo_36",
	fieldName: "_fieldName_14ndo_43",
	fieldLabel: "_fieldLabel_14ndo_51",
	headerControls: "_headerControls_14ndo_58",
	required: "_required_14ndo_66",
	requiredLabel: "_requiredLabel_14ndo_72",
	subLabel: "_subLabel_14ndo_76",
	booleanRow: "_booleanRow_14ndo_83",
	monoValue: "_monoValue_14ndo_89",
	monoInput: "_monoInput_14ndo_93",
	textareaSpinner: "_textareaSpinner_14ndo_97",
	resizable: "_resizable_14ndo_102",
	readonlyValue: "_readonlyValue_14ndo_106",
	inputFooter: "_inputFooter_14ndo_111"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerWorkflowToolContent.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerWorkflowToolContent_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerWorkflowToolContent",
	props: /*@__PURE__*/ mergeModels({
		tab: {},
		tool: {},
		detail: {},
		detailLoading: { type: Boolean },
		detailError: { type: Boolean },
		inputSettings: {},
		fixedRawValues: {},
		inputErrors: {},
		canUpdate: { type: Boolean },
		showGenerate: { type: Boolean },
		drafting: { type: Boolean },
		generatingDescription: { type: Boolean },
		generatingInputs: {},
		busy: { type: Boolean },
		workflowHref: {}
	}, {
		"description": { required: true },
		"descriptionModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"generate-description",
		"generate-input",
		"change-input-mode",
		"update-ai-input",
		"update-fixed-raw",
		"update-fixed-boolean",
		"retry-detail"
	], ["update:description"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const description = useModel(__props, "description");
		const emit = __emit;
		const i18n = useI18n();
		const canOpenWorkflow = computed(() => Boolean(props.workflowHref) && props.tool.brokenReason !== "deleted" && props.tool.brokenReason !== "moved");
		const sourceText = computed(() => props.detail?.sourceName ? i18n.baseText("mcpServers.tools.modal.fromWorkflow", { interpolate: { name: props.detail.sourceName } }) : i18n.baseText("mcpServers.tools.row.fromWorkflow"));
		const inputs = computed(() => props.detail?.inputs ?? []);
		const outputs = computed(() => props.detail?.outputs ?? null);
		const containerRef = ref(null);
		function focusFirstInvalidInput() {
			containerRef.value?.querySelector("[aria-invalid=\"true\"]")?.focus();
		}
		__expose({ focusFirstInvalidInput });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "containerRef",
				ref: containerRef,
				class: normalizeClass(_ctx.$style.container)
			}, [__props.tab === "general" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
				__props.tool.brokenReason ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 0,
					theme: "warning",
					"data-test-id": "mcp-tool-dialog-broken-callout"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`mcpServers.tools.broken.callout.${__props.tool.brokenReason}`)), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				__props.drafting ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.drafting),
					"data-test-id": "mcp-tool-dialog-drafting"
				}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.drafting")), 1)]),
					_: 1
				})], 2)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [__props.canUpdate ? (openBlock(), createBlock(McpServerToolDescriptionField_default, {
					key: 0,
					modelValue: description.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => description.value = $event),
					disabled: __props.busy,
					generating: __props.generatingDescription,
					"can-generate": __props.showGenerate,
					"warn-when-empty": "",
					"test-id-prefix": "mcp-tool-dialog",
					onGenerate: _cache[1] || (_cache[1] = ($event) => emit("generate-description"))
				}, null, 8, [
					"modelValue",
					"disabled",
					"generating",
					"can-generate"
				])) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.section)
				}, [createVNode(unref(N8nText_default), {
					tag: "p",
					size: "small",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.description")), 1)]),
					_: 1
				}), createVNode(unref(N8nText_default), {
					tag: "p",
					size: "small",
					color: __props.tool.description ? "text-dark" : "text-light",
					class: normalizeClass(_ctx.$style.readonlyDescription),
					"data-test-id": "mcp-tool-dialog-description-readonly"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.tool.description || unref(i18n).baseText("mcpServers.tools.row.noDescription")), 1)]),
					_: 1
				}, 8, ["color", "class"])], 2))], 64)),
				canOpenWorkflow.value ? (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(_ctx.$style.sourceLine),
					"data-test-id": "mcp-tool-dialog-source"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.sourceLabel)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(sourceText.value), 1)]),
					_: 1
				}, 8, ["class"]), createVNode(unref(N8nLink_default), {
					to: __props.workflowHref,
					"new-window": "",
					size: "small",
					class: normalizeClass(_ctx.$style.openWorkflow),
					"data-test-id": "mcp-tool-dialog-source-link",
					"data-attr": "mcp-tool-dialog-open-workflow"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.openWorkflow")) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "external-link",
						size: "xsmall"
					})]),
					_: 1
				}, 8, ["to", "class"])], 2)) : createCommentVNode("", true)
			], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(McpServerToolInputsSection_default, {
				inputs: inputs.value,
				settings: __props.inputSettings,
				"fixed-raw-values": __props.fixedRawValues,
				"input-errors": __props.inputErrors,
				loading: __props.detailLoading,
				error: __props.detailError,
				"can-update": __props.canUpdate,
				"show-generate": __props.showGenerate,
				generating: __props.generatingInputs,
				drafting: __props.drafting,
				busy: __props.busy,
				onChangeMode: _cache[2] || (_cache[2] = (field, mode) => emit("change-input-mode", field, mode)),
				onUpdateAi: _cache[3] || (_cache[3] = (name, change) => emit("update-ai-input", name, change)),
				onUpdateFixedRaw: _cache[4] || (_cache[4] = (field, raw) => emit("update-fixed-raw", field, raw)),
				onUpdateFixedBoolean: _cache[5] || (_cache[5] = (name, value) => emit("update-fixed-boolean", name, value)),
				onGenerate: _cache[6] || (_cache[6] = ($event) => emit("generate-input", $event)),
				onRetryDetail: _cache[7] || (_cache[7] = ($event) => emit("retry-detail"))
			}, null, 8, [
				"inputs",
				"settings",
				"fixed-raw-values",
				"input-errors",
				"loading",
				"error",
				"can-update",
				"show-generate",
				"generating",
				"drafting",
				"busy"
			]), !__props.detailError ? (openBlock(), createElementBlock("section", {
				key: 0,
				class: normalizeClass(_ctx.$style.section),
				"data-test-id": "mcp-tool-dialog-outputs-section"
			}, [
				createVNode(unref(N8nText_default), {
					tag: "h4",
					size: "small",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.outputs.title")), 1)]),
					_: 1
				}),
				createVNode(unref(N8nText_default), {
					tag: "p",
					size: "small",
					color: "text-light",
					"data-test-id": "mcp-tool-dialog-outputs-format"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.outputs.format")), 1)]),
					_: 1
				}),
				__props.detailLoading ? (openBlock(), createBlock(unref(N8nLoading_default), {
					key: 0,
					rows: 2,
					"data-test-id": "mcp-tool-dialog-outputs-loading"
				})) : outputs.value === null ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: "text-light",
					"data-test-id": "mcp-tool-dialog-outputs-no-execution"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.outputs.noExecution")), 1)]),
					_: 1
				})) : outputs.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					size: "small",
					color: "text-light",
					"data-test-id": "mcp-tool-dialog-outputs-empty"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.modal.outputs.empty")), 1)]),
					_: 1
				})) : (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(_ctx.$style.fieldList),
					role: "list",
					"data-test-id": "mcp-tool-dialog-outputs"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(outputs.value, (field) => {
					return openBlock(), createElementBlock("div", {
						key: field.name,
						role: "listitem",
						class: normalizeClass(_ctx.$style.fieldRow),
						"data-test-id": "mcp-tool-dialog-output-row"
					}, [createVNode(unref(N8nText_default), {
						size: "small",
						class: normalizeClass(_ctx.$style.fieldName),
						"data-test-id": "mcp-tool-dialog-output-name"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(field.name), 1)]),
						_: 2
					}, 1032, ["class"]), createVNode(unref(N8nBadge_default), {
						theme: "tertiary",
						size: "small",
						"data-test-id": "mcp-tool-dialog-output-type"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(field.type), 1)]),
						_: 2
					}, 1024)], 2);
				}), 128))], 2))
			], 2)) : createCommentVNode("", true)], 64))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_524h9_1",
	section: "_section_524h9_7",
	drafting: "_drafting_524h9_13",
	sourceLine: "_sourceLine_524h9_19",
	sourceLabel: "_sourceLabel_524h9_30",
	openWorkflow: "_openWorkflow_524h9_37",
	readonlyDescription: "_readonlyDescription_524h9_44",
	fieldList: "_fieldList_524h9_49",
	fieldRow: "_fieldRow_524h9_56",
	fieldName: "_fieldName_524h9_67"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerToolDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/mcp-servers/frontend/src/components/McpServerToolDialog.vue
var McpServerToolDialog_default = /* @__PURE__ */ defineComponent({
	__name: "McpServerToolDialog",
	props: {
		tool: {},
		detail: { default: null },
		detailLoading: {
			type: Boolean,
			default: false
		},
		detailError: {
			type: Boolean,
			default: false
		},
		canUpdate: { type: Boolean },
		canGenerate: {
			type: Boolean,
			default: false
		},
		drafting: {
			type: Boolean,
			default: false
		},
		saving: {
			type: Boolean,
			default: false
		},
		removing: {
			type: Boolean,
			default: false
		},
		generating: { default: () => [] },
		draftedName: { default: null },
		draftedDescription: { default: null },
		generatingInputs: { default: () => [] },
		draftedInputDescriptions: { default: () => ({}) },
		sourceHref: {},
		showBack: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"close",
		"save",
		"remove",
		"generate",
		"generateInput",
		"retryDetail",
		"back"
	],
	setup(__props, { emit: __emit }) {
		const KIND_ICONS = {
			workflow: "workflow",
			node: "wrench",
			agent: "bot",
			skill: "book-open"
		};
		function fixedErrorKey(type) {
			switch (type) {
				case "string": return "mcpServers.tools.modal.inputs.fixedError.string";
				case "number": return "mcpServers.tools.modal.inputs.fixedError.number";
				case "boolean": return "mcpServers.tools.modal.inputs.fixedError.boolean";
				case "array": return "mcpServers.tools.modal.inputs.fixedError.array";
				case "object": return "mcpServers.tools.modal.inputs.fixedError.object";
				case "any": return "mcpServers.tools.modal.inputs.fixedError.any";
			}
		}
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		/** Kept across close so the dialog header and body do not clear during the fade-out animation. */
		const displayedTool = ref(props.tool);
		const displayedDetail = shallowRef(props.detail);
		const displayedSourceHref = ref(props.sourceHref);
		const toolName = ref("");
		const description = ref("");
		/** The edited settings of each trigger input, by input name. */
		const inputSettings = shallowRef({});
		/** In-progress raw text for fixed inputs so incomplete JSON or decimals stay editable. */
		const fixedRawValues = ref({});
		/** Per-session mode caches so toggling AI <-> Fixed preserves edits until Save or Cancel. */
		let cachedAiSettings = {};
		let cachedFixedValues = {};
		/** The last loaded detail of the open tool, to see which input settings changed on the server. */
		let loadedDetail = null;
		/** The revision of the last "Generate" draft applied to each input. */
		let appliedInputRevisions = {};
		const tab = ref("general");
		const workflowContentRef = ref(null);
		watch(() => props.tool, (tool, previous) => {
			if (!tool) return;
			displayedTool.value = tool;
			displayedSourceHref.value = props.sourceHref;
			if (!previous || tool.id !== previous.id) {
				toolName.value = tool.toolName;
				description.value = tool.description;
				inputSettings.value = {};
				fixedRawValues.value = {};
				cachedAiSettings = {};
				cachedFixedValues = {};
				loadedDetail = null;
				appliedInputRevisions = {};
				tab.value = "general";
				return;
			}
			if (tool.toolName !== previous.toolName) toolName.value = tool.toolName;
			if (tool.description !== previous.description) description.value = tool.description;
		}, { immediate: true });
		watch(() => props.detail, (detail) => {
			if (!props.tool) return;
			displayedDetail.value = detail;
			if (!detail || detail.id !== props.tool.id) return;
			const previous = loadedDetail?.id === detail.id ? loadedDetail : null;
			const next = { ...inputSettings.value };
			const nextRaw = { ...fixedRawValues.value };
			for (const input of detail.inputs) {
				const before = previous?.inputs.find(({ name }) => name === input.name);
				const nextSetting = toInputSettings(input);
				const changedOnServer = !before || !areInputSettingsEqual(toInputSettings(before), nextSetting);
				if (!(input.name in next) || changedOnServer) {
					next[input.name] = nextSetting;
					delete nextRaw[input.name];
				}
			}
			inputSettings.value = next;
			fixedRawValues.value = nextRaw;
			loadedDetail = detail;
		}, { immediate: true });
		watch(() => props.draftedInputDescriptions, (drafts) => {
			if (!props.tool) return;
			for (const [name, draft] of Object.entries(drafts)) {
				if ((appliedInputRevisions[name] ?? 0) >= draft.revision) continue;
				appliedInputRevisions[name] = draft.revision;
				const current = inputSettings.value[name] ?? DEFAULT_AI_INPUT_SETTINGS;
				if (current.mode !== "ai") continue;
				inputSettings.value = {
					...inputSettings.value,
					[name]: {
						...current,
						description: draft.value
					}
				};
			}
		}, { deep: true });
		watch(() => props.sourceHref, (href) => {
			if (props.tool) displayedSourceHref.value = href;
		});
		watch(() => props.draftedName, (draft) => {
			if (props.tool && draft) toolName.value = draft.value;
		});
		watch(() => props.draftedDescription, (draft) => {
			if (props.tool && draft) description.value = draft.value;
		});
		function onChangeInputMode(field, mode) {
			const current = inputSettings.value[field.name] ?? DEFAULT_AI_INPUT_SETTINGS;
			if (current.mode === mode) return;
			if (mode === "fixed") {
				if (current.mode === "ai") cachedAiSettings[field.name] = current;
				const restored = cachedFixedValues[field.name] ?? { value: defaultFixedInputValue(field.type) };
				inputSettings.value = {
					...inputSettings.value,
					[field.name]: {
						mode: "fixed",
						value: restored.value
					}
				};
				const nextRaw = { ...fixedRawValues.value };
				if (restored.raw !== void 0) nextRaw[field.name] = restored.raw;
				else delete nextRaw[field.name];
				fixedRawValues.value = nextRaw;
				return;
			}
			if (current.mode === "fixed") cachedFixedValues[field.name] = {
				value: current.value,
				...Object.prototype.hasOwnProperty.call(fixedRawValues.value, field.name) ? { raw: fixedRawValues.value[field.name] } : {}
			};
			const restored = cachedAiSettings[field.name] ?? DEFAULT_AI_INPUT_SETTINGS;
			inputSettings.value = {
				...inputSettings.value,
				[field.name]: restored
			};
			if (Object.prototype.hasOwnProperty.call(fixedRawValues.value, field.name)) {
				const nextRaw = { ...fixedRawValues.value };
				delete nextRaw[field.name];
				fixedRawValues.value = nextRaw;
			}
		}
		function onUpdateAiInput(name, change) {
			const current = inputSettings.value[name];
			const base = current?.mode === "ai" ? current : DEFAULT_AI_INPUT_SETTINGS;
			inputSettings.value = {
				...inputSettings.value,
				[name]: {
					...base,
					...change
				}
			};
		}
		function onUpdateFixedRaw(field, raw) {
			fixedRawValues.value = {
				...fixedRawValues.value,
				[field.name]: raw
			};
			const parsed = parseFixedInputValue(raw, field.type);
			if (parsed.ok) inputSettings.value = {
				...inputSettings.value,
				[field.name]: {
					mode: "fixed",
					value: parsed.value
				}
			};
		}
		function onUpdateFixedBoolean(name, value) {
			inputSettings.value = {
				...inputSettings.value,
				[name]: {
					mode: "fixed",
					value
				}
			};
		}
		const open = computed({
			get: () => props.tool !== null,
			set: (value) => {
				if (!value) emit("close");
			}
		});
		const kindIcon = computed(() => displayedTool.value ? KIND_ICONS[displayedTool.value.kind] : "workflow");
		const isGeneratingName = computed(() => props.generating.includes("toolName"));
		const isGeneratingDescription = computed(() => props.generating.includes("description"));
		const showGenerate = computed(() => props.canGenerate && !props.drafting && !displayedTool.value?.brokenReason);
		const nameInvalid = computed(() => !mcpServerToolNameSchema.safeParse(toolName.value).success);
		const titleError = computed(() => props.canUpdate && !props.drafting && nameInvalid.value ? i18n.baseText(isReservedMcpServerToolName(toolName.value) ? "mcpServers.tools.row.toolNameReserved" : "mcpServers.tools.row.toolNameInvalid") : "");
		const titleHint = computed(() => props.canUpdate && !props.drafting && !nameInvalid.value ? i18n.baseText("mcpServers.tools.row.toolNameHint") : "");
		const inputErrors = computed(() => {
			if (!props.canUpdate || props.drafting) return {};
			const errors = {};
			for (const field of displayedDetail.value?.inputs ?? []) {
				const current = inputSettings.value[field.name];
				if (!current || current.mode !== "fixed") continue;
				if (field.type === "boolean") {
					if (current.value !== null && typeof current.value !== "boolean") errors[field.name] = i18n.baseText(fixedErrorKey("boolean"));
					continue;
				}
				if (field.type === "string") {
					if (current.value !== null && typeof current.value !== "string") errors[field.name] = i18n.baseText(fixedErrorKey("string"));
					continue;
				}
				const raw = Object.prototype.hasOwnProperty.call(fixedRawValues.value, field.name) ? fixedRawValues.value[field.name] : formatFixedInputValue(current.value, field.type);
				if (!parseFixedInputValue(raw, field.type).ok) errors[field.name] = raw.trim() === "" ? i18n.baseText("mcpServers.tools.modal.inputs.fixedError.empty") : i18n.baseText(fixedErrorKey(field.type));
			}
			return errors;
		});
		const hasInvalidInput = computed(() => Object.keys(inputErrors.value).length > 0);
		const busy = computed(() => props.saving || props.removing);
		const saveDisabled = computed(() => props.drafting || isGeneratingName.value || isGeneratingDescription.value || props.generatingInputs.length > 0);
		const isWorkflowTool = computed(() => displayedTool.value?.kind === "workflow");
		const openAgentHref = computed(() => displayedTool.value?.kind === "agent" && displayedTool.value.brokenReason !== "deleted" && displayedTool.value.brokenReason !== "moved" ? displayedSourceHref.value : null);
		/** An AI input without a description makes AI clients guess its value, so "Advanced" shows a dot. */
		const inputMissesDescription = computed(() => !props.drafting && (displayedDetail.value?.inputs ?? []).some(({ name }) => {
			const current = inputSettings.value[name];
			if (!current) return true;
			return current.mode === "ai" && current.description.trim() === "";
		}));
		const tabOptions = computed(() => [{
			value: "general",
			label: i18n.baseText("mcpServers.tools.modal.tabs.general")
		}, {
			value: "advanced",
			label: i18n.baseText("mcpServers.tools.modal.tabs.advanced"),
			notification: inputMissesDescription.value || hasInvalidInput.value
		}]);
		/** The input settings that differ from the loaded detail, with trimmed AI descriptions. */
		function changedInputs() {
			const detail = displayedDetail.value;
			if (!detail || !props.tool || detail.id !== props.tool.id) return {};
			const entries = [];
			for (const input of detail.inputs) {
				const edited = inputSettings.value[input.name];
				if (!edited) continue;
				const next = edited.mode === "ai" ? {
					mode: "ai",
					description: edited.description.trim(),
					required: edited.required
				} : edited;
				if (!areInputSettingsEqual(next, toInputSettings(input))) entries.push([input.name, next]);
			}
			return Object.fromEntries(entries);
		}
		async function handleSave() {
			if (!props.tool || !props.canUpdate || props.drafting || busy.value || nameInvalid.value) return;
			if (hasInvalidInput.value) {
				tab.value = "advanced";
				await nextTick();
				workflowContentRef.value?.focusFirstInvalidInput();
				return;
			}
			const changes = {};
			if (toolName.value !== props.tool.toolName) changes.toolName = toolName.value;
			const trimmedDescription = description.value.trim();
			if (trimmedDescription !== props.tool.description) changes.description = trimmedDescription;
			const inputs = changedInputs();
			if (Object.keys(inputs).length > 0) changes.inputs = inputs;
			if (Object.keys(changes).length === 0) {
				emit("close");
				return;
			}
			emit("save", changes);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(McpServerToolModalShell_default, {
				open: open.value,
				"onUpdate:open": _cache[9] || (_cache[9] = ($event) => open.value = $event),
				title: toolName.value,
				"editable-title": __props.canUpdate && !__props.drafting,
				"title-max-length": unref(64),
				"title-error": titleError.value,
				"title-hint": titleHint.value,
				"title-loading": isGeneratingName.value,
				"aria-description": unref(i18n).baseText(displayedTool.value?.kind === "agent" ? "mcpServers.tools.dialog.ariaDescription.agent" : "mcpServers.tools.dialog.ariaDescription"),
				"can-update": __props.canUpdate,
				saving: __props.saving,
				"save-disabled": saveDisabled.value,
				busy: busy.value,
				"show-back": __props.showBack,
				"onUpdate:title": _cache[10] || (_cache[10] = ($event) => toolName.value = $event),
				onSave: handleSave,
				onBack: _cache[11] || (_cache[11] = ($event) => emit("back"))
			}, createSlots({
				titlePrefix: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: kindIcon.value,
					size: 18
				}, null, 8, ["icon"])]),
				default: withCtx(() => [displayedTool.value && displayedTool.value.kind === "workflow" ? (openBlock(), createBlock(McpServerWorkflowToolContent_default, {
					key: 0,
					ref_key: "workflowContentRef",
					ref: workflowContentRef,
					description: description.value,
					"onUpdate:description": _cache[2] || (_cache[2] = ($event) => description.value = $event),
					tab: tab.value,
					tool: displayedTool.value,
					detail: displayedDetail.value,
					"detail-loading": __props.detailLoading,
					"detail-error": __props.detailError,
					"input-settings": inputSettings.value,
					"fixed-raw-values": fixedRawValues.value,
					"input-errors": inputErrors.value,
					"can-update": __props.canUpdate,
					"show-generate": showGenerate.value,
					drafting: __props.drafting,
					"generating-description": isGeneratingDescription.value,
					"generating-inputs": __props.generatingInputs,
					busy: busy.value,
					"workflow-href": displayedSourceHref.value,
					onGenerateDescription: _cache[3] || (_cache[3] = ($event) => emit("generate", "description")),
					onGenerateInput: _cache[4] || (_cache[4] = ($event) => emit("generateInput", $event)),
					onChangeInputMode,
					onUpdateAiInput,
					onUpdateFixedRaw,
					onUpdateFixedBoolean,
					onRetryDetail: _cache[5] || (_cache[5] = ($event) => emit("retryDetail"))
				}, null, 8, [
					"description",
					"tab",
					"tool",
					"detail",
					"detail-loading",
					"detail-error",
					"input-settings",
					"fixed-raw-values",
					"input-errors",
					"can-update",
					"show-generate",
					"drafting",
					"generating-description",
					"generating-inputs",
					"busy",
					"workflow-href"
				])) : displayedTool.value && displayedTool.value.kind === "agent" ? (openBlock(), createBlock(McpServerAgentToolContent_default, {
					key: 1,
					description: description.value,
					"onUpdate:description": _cache[6] || (_cache[6] = ($event) => description.value = $event),
					tool: displayedTool.value,
					"can-update": __props.canUpdate,
					"show-generate": showGenerate.value,
					drafting: __props.drafting,
					"generating-description": isGeneratingDescription.value,
					busy: busy.value,
					onGenerateDescription: _cache[7] || (_cache[7] = ($event) => emit("generate", "description"))
				}, null, 8, [
					"description",
					"tool",
					"can-update",
					"show-generate",
					"drafting",
					"generating-description",
					"busy"
				])) : createCommentVNode("", true)]),
				_: 2
			}, [
				openAgentHref.value ? {
					name: "headerActions",
					fn: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						icon: "external-link",
						variant: "ghost",
						size: "small",
						href: openAgentHref.value,
						target: "_blank",
						rel: "noopener noreferrer",
						title: unref(i18n).baseText("mcpServers.tools.modal.openAgent"),
						"aria-label": unref(i18n).baseText("mcpServers.tools.modal.openAgent"),
						"data-test-id": "mcp-tool-dialog-open-agent",
						"data-attr": "mcp-tool-dialog-open-agent"
					}, null, 8, [
						"href",
						"title",
						"aria-label"
					])]),
					key: "0"
				} : void 0,
				showGenerate.value ? {
					name: "titleFooterAction",
					fn: withCtx(() => [createVNode(McpServerToolGenerateButton_default, {
						disabled: isGeneratingName.value || busy.value,
						"test-id": "mcp-tool-dialog-generate-name",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("generate", "toolName"))
					}, null, 8, ["disabled"])]),
					key: "1"
				} : void 0,
				isWorkflowTool.value ? {
					name: "tabs",
					fn: withCtx(() => [createVNode(unref(Tabs_default), {
						modelValue: tab.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => tab.value = $event),
						options: tabOptions.value,
						size: "small",
						"data-test-id": "mcp-tool-dialog-tab-list"
					}, null, 8, ["modelValue", "options"])]),
					key: "2"
				} : void 0,
				__props.canUpdate ? {
					name: "footerLeft",
					fn: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						icon: "trash-2",
						label: unref(i18n).baseText("mcpServers.tools.row.remove"),
						loading: __props.removing,
						disabled: busy.value,
						"data-test-id": "mcp-tool-dialog-remove",
						"data-attr": "mcp-tool-dialog-remove",
						onClick: _cache[8] || (_cache[8] = ($event) => emit("remove"))
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])]),
					key: "3"
				} : void 0
			]), 1032, [
				"open",
				"title",
				"editable-title",
				"title-max-length",
				"title-error",
				"title-hint",
				"title-loading",
				"aria-description",
				"can-update",
				"saving",
				"save-disabled",
				"busy",
				"show-back"
			]);
		};
	}
});
// ../../modules/mcp-servers/frontend/src/components/McpSkillAddModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/mcp-servers/frontend/src/components/McpSkillAddModal.vue
var McpSkillAddModal_default = /* @__PURE__ */ defineComponent({
	__name: "McpSkillAddModal",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		serverId: {},
		candidates: {},
		loading: { type: Boolean }
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"added",
		"search",
		"open"
	], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const open = useModel(__props, "open");
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		/** Skills that this modal added, so their rows say "Already added" before the next load. */
		const addedIds = ref(/* @__PURE__ */ new Set());
		const addingIds = ref(/* @__PURE__ */ new Set());
		watch(open, (isOpen) => {
			if (isOpen) addedIds.value = /* @__PURE__ */ new Set();
		});
		const items = computed(() => props.candidates.map((candidate) => {
			const added = candidate.reason === "already_added" || addedIds.value.has(candidate.skillId);
			const adding = addingIds.value.has(candidate.skillId);
			return {
				id: `skill:${candidate.skillId}`,
				kind: "skill",
				skillId: candidate.skillId,
				title: candidate.name,
				description: candidate.description,
				category: candidate.scope === "instance" ? "global" : "project",
				status: added ? "connected" : adding ? "connecting" : "none",
				attached: added || adding,
				attaching: adding
			};
		}));
		async function onSelect(item) {
			if (item.kind !== "skill" || addingIds.value.has(item.skillId)) return;
			if (item.attached) {
				emit("open", item.skillId);
				return;
			}
			const { skillId } = item;
			addingIds.value = new Set(addingIds.value).add(skillId);
			try {
				const [added] = await addSkills(rootStore.restApiContext, props.projectId, props.serverId, [skillId]);
				addedIds.value = new Set(addedIds.value).add(skillId);
				if (added) emit("added", added);
			} catch (error) {
				toast.showError(error, i18n.baseText("mcpServers.skills.addError"));
			} finally {
				const next = new Set(addingIds.value);
				next.delete(skillId);
				addingIds.value = next;
			}
		}
		function connectLabel() {
			return i18n.baseText("mcpServers.skills.picker.add");
		}
		function connectAriaLabel(item) {
			return i18n.baseText("mcpServers.skills.picker.addAriaLabel", { interpolate: { name: item.title } });
		}
		function connectedLabel() {
			return i18n.baseText("mcpServers.picker.reason.already_added");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(McpServerAddModal_default, {
				open: open.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				step: "select",
				title: unref(i18n).baseText("mcpServers.skills.add"),
				items: items.value,
				categories: [
					"all",
					"project",
					"global"
				],
				"search-placeholder": unref(i18n).baseText("mcpServers.skills.picker.search"),
				"empty-message": unref(i18n).baseText("mcpServers.skills.picker.empty"),
				"no-results-message": unref(i18n).baseText("mcpServers.skills.picker.noResults"),
				loading: __props.loading,
				"keep-item-order": "",
				"connect-label": connectLabel,
				"connect-aria-label": connectAriaLabel,
				"connected-label": connectedLabel,
				"data-test-id": "mcp-skill-picker",
				onSelect,
				onSearch: _cache[1] || (_cache[1] = ($event) => emit("search", $event))
			}, null, 8, [
				"open",
				"title",
				"items",
				"search-placeholder",
				"empty-message",
				"no-results-message",
				"loading"
			]);
		};
	}
});
// ../../modules/mcp-servers/frontend/src/components/McpWorkflowAddModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var McpWorkflowAddModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpWorkflowAddModal",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		serverId: {},
		candidates: {},
		loading: { type: Boolean },
		canCreateWorkflow: { type: Boolean },
		canGenerate: { type: Boolean },
		existingToolNames: {},
		workflowHref: { type: Function }
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"added",
		"workflow-created",
		"edit"
	], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const telemetry = useTelemetry();
		const rootStore = useRootStore();
		const nameErrorId = useId();
		const selectedCandidate = ref(null);
		const nameInputRef = ref(null);
		const toolName = ref("");
		const description = ref("");
		const draftSource = ref("defaults");
		/** The input descriptions of the first draft. Step 2 does not show them; Add saves them. */
		const inputDescriptions = ref({});
		const drafting = ref(false);
		const generating = ref(/* @__PURE__ */ new Set());
		const creatingWorkflow = ref(false);
		const adding = ref(false);
		/** Monotonic token for step 2 async calls so Back or Close ignores stale responses. */
		let setupSession = 0;
		watch(open, (isOpen) => {
			if (isOpen) return;
			setupSession++;
			selectedCandidate.value = null;
			drafting.value = false;
			generating.value = /* @__PURE__ */ new Set();
			adding.value = false;
		});
		function isBlockingReason(reason) {
			return reason !== null && reason !== "not_published" && reason !== "already_added";
		}
		function candidateRank(reason) {
			if (reason === null) return 0;
			if (reason === "not_published") return 1;
			if (reason === "already_added") return 2;
			return 3;
		}
		const candidateById = computed(() => new Map(props.candidates.map((candidate) => [candidate.workflowId, candidate])));
		const pickerItems = computed(() => [...props.candidates].sort((a, b) => candidateRank(a.reason) - candidateRank(b.reason)).map((candidate) => {
			let blocked = false;
			let disabledReason;
			if (isBlockingReason(candidate.reason)) {
				blocked = true;
				disabledReason = candidate.reason === "missing_trigger" ? i18n.baseText("mcpServers.picker.reason.missing_trigger.tooltip") : i18n.baseText(`mcpServers.picker.reason.${candidate.reason}`);
			}
			return {
				id: `workflow:${candidate.workflowId}`,
				kind: "workflow",
				category: "workflows",
				workflowId: candidate.workflowId,
				title: candidate.name,
				description: candidate.description ?? void 0,
				status: candidate.reason === "already_added" ? "connected" : "none",
				warning: candidate.reason === "not_published" ? i18n.baseText("mcpServers.picker.reason.not_published") : void 0,
				disabled: blocked,
				disabledReason
			};
		}));
		const createAction = computed(() => props.canCreateWorkflow ? {
			category: "workflows",
			label: i18n.baseText("generic.create.workflow"),
			testId: "mcp-workflow-picker-create"
		} : void 0);
		const step = computed(() => selectedCandidate.value ? "configure" : "select");
		const modalTitle = computed(() => selectedCandidate.value ? selectedCandidate.value.name : i18n.baseText("mcpServers.tools.addWorkflow"));
		const nameInvalid = computed(() => !mcpServerToolNameSchema.safeParse(toolName.value).success);
		const nameTaken = computed(() => !nameInvalid.value && props.existingToolNames.has(toolName.value));
		const nameInvalidText = computed(() => i18n.baseText(isReservedMcpServerToolName(toolName.value) ? "mcpServers.tools.row.toolNameReserved" : "mcpServers.tools.row.toolNameInvalid"));
		const addDisabled = computed(() => drafting.value || generating.value.size > 0 || adding.value);
		function isGenerating(field) {
			return generating.value.has(field);
		}
		function candidateForItem(item) {
			if (item.kind !== "workflow") return void 0;
			return candidateById.value.get(item.workflowId);
		}
		function blockingReasonText(item) {
			const candidate = candidateForItem(item);
			if (!candidate || !isBlockingReason(candidate.reason)) return null;
			return i18n.baseText(`mcpServers.picker.reason.${candidate.reason}`);
		}
		function connectLabel() {
			return i18n.baseText("tools.connection.action.setup");
		}
		function connectAriaLabel(item) {
			return i18n.baseText("mcpServers.picker.setupAriaLabel", { interpolate: { name: item.title } });
		}
		function connectedLabel() {
			return i18n.baseText("mcpServers.picker.reason.already_added");
		}
		function onNameInput(value) {
			toolName.value = value;
			draftSource.value = "edited";
		}
		function onDescriptionInput(value) {
			description.value = value;
			draftSource.value = "edited";
		}
		async function openSetup(candidate) {
			const session = ++setupSession;
			selectedCandidate.value = candidate;
			toolName.value = uniqueMcpServerToolName(mcpServerToolNameFromTitle(candidate.name), props.existingToolNames);
			description.value = (candidate.description ?? "").trim().slice(0, MCP_SERVER_TOOL_DESCRIPTION_MAX_LENGTH);
			draftSource.value = "defaults";
			inputDescriptions.value = {};
			generating.value = /* @__PURE__ */ new Set();
			if (!props.canGenerate) {
				drafting.value = false;
				return;
			}
			drafting.value = true;
			try {
				const drafted = await draftWorkflowTool(rootStore.restApiContext, props.projectId, props.serverId, { workflowId: candidate.workflowId });
				if (session !== setupSession) return;
				if (drafted.status === "drafted") {
					if (drafted.toolName !== void 0) toolName.value = drafted.toolName;
					if (drafted.description !== void 0) description.value = drafted.description;
					if (drafted.inputDescriptions) inputDescriptions.value = drafted.inputDescriptions;
					draftSource.value = "ai";
				}
			} catch (error) {
				if (session !== setupSession) return;
				toast.showError(error, i18n.baseText("mcpServers.tools.draftError"));
			} finally {
				if (session === setupSession) drafting.value = false;
			}
		}
		/** Sent from the entry points, not from `openSetup`, so Create workflow counts once. */
		function trackAddStarted(method) {
			telemetry.track(TELEMETRY_EVENT.CUSTOM_MCP_SERVERS.USER_STARTED_ADDING_TOOL_TO_CUSTOM_MCP_SERVER, {
				server_id: props.serverId,
				tool_kind: "workflow",
				method
			});
		}
		function onSelect(item) {
			const candidate = candidateForItem(item);
			if (!candidate || isBlockingReason(candidate.reason)) return;
			if (candidate.reason === "already_added") {
				emit("edit", candidate.workflowId);
				return;
			}
			trackAddStarted("setup");
			openSetup(candidate);
		}
		async function onCreateWorkflow() {
			if (!props.canCreateWorkflow || creatingWorkflow.value) return;
			const createSubworkflow = tryUse(createSampleSubworkflow);
			if (!createSubworkflow) return;
			creatingWorkflow.value = true;
			trackAddStarted("create_workflow");
			const session = setupSession;
			try {
				const created = await createSubworkflow({ projectId: props.projectId });
				const candidate = {
					workflowId: created.id,
					name: created.name,
					description: null,
					reason: "not_published"
				};
				emit("workflow-created", candidate);
				window.open(props.workflowHref(created.id, created.triggerNodeId), "_blank", "noopener,noreferrer");
				if (open.value && session === setupSession) openSetup(candidate);
			} catch (error) {
				toast.showError(error, i18n.baseText("agents.tools.workflow.createFailed.title"), { message: i18n.baseText("agents.tools.workflow.createFailed.message") });
			} finally {
				creatingWorkflow.value = false;
			}
		}
		async function onGenerate(field) {
			const candidate = selectedCandidate.value;
			if (!candidate || drafting.value || generating.value.has(field)) return;
			const session = setupSession;
			const next = new Set(generating.value);
			next.add(field);
			generating.value = next;
			try {
				const drafted = await draftWorkflowTool(rootStore.restApiContext, props.projectId, props.serverId, {
					workflowId: candidate.workflowId,
					field,
					current: {
						toolName: toolName.value,
						description: description.value
					}
				});
				if (session !== setupSession) return;
				if (drafted.status === "drafted") {
					if (field === "toolName" && drafted.toolName !== void 0) toolName.value = drafted.toolName;
					if (field === "description" && drafted.description !== void 0) description.value = drafted.description;
					if (draftSource.value === "defaults") draftSource.value = "ai";
				}
			} catch (error) {
				if (session !== setupSession) return;
				toast.showError(error, i18n.baseText("mcpServers.tools.draftError"));
			} finally {
				if (session === setupSession) {
					const after = new Set(generating.value);
					after.delete(field);
					generating.value = after;
				}
			}
		}
		function onBack() {
			setupSession++;
			selectedCandidate.value = null;
			drafting.value = false;
			generating.value = /* @__PURE__ */ new Set();
		}
		async function onAdd() {
			const candidate = selectedCandidate.value;
			if (!candidate || addDisabled.value) return;
			if (nameInvalid.value || nameTaken.value) {
				nameInputRef.value?.focus();
				return;
			}
			adding.value = true;
			const session = setupSession;
			try {
				const [added] = await addWorkflowTools(rootStore.restApiContext, props.projectId, props.serverId, [candidate.workflowId], {
					toolName: toolName.value,
					description: description.value.trim(),
					draftSource: draftSource.value,
					...Object.keys(inputDescriptions.value).length > 0 ? { inputDescriptions: inputDescriptions.value } : {}
				});
				if (added) emit("added", added);
				if (session === setupSession) open.value = false;
			} catch (error) {
				if (session === setupSession) toast.showError(error, i18n.baseText("mcpServers.tools.addError"));
			} finally {
				if (session === setupSession) adding.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(McpServerAddModal_default, {
				open: open.value,
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => open.value = $event),
				step: step.value,
				title: modalTitle.value,
				items: pickerItems.value,
				categories: ["workflows"],
				"search-placeholder": unref(i18n).baseText("agents.tools.workflow.search.placeholder"),
				"empty-message": unref(i18n).baseText("agents.tools.workflow.empty.title"),
				"no-results-message": unref(i18n).baseText("agents.tools.workflow.empty.noResults"),
				"create-action": createAction.value,
				"create-action-loading": creatingWorkflow.value,
				loading: __props.loading,
				busy: creatingWorkflow.value || adding.value,
				"show-back": Boolean(selectedCandidate.value),
				"show-footer": Boolean(selectedCandidate.value),
				"connect-label": connectLabel,
				"connect-aria-label": connectAriaLabel,
				"connected-label": connectedLabel,
				"data-test-id": "mcp-workflow-picker",
				onSelect,
				onCreate: onCreateWorkflow,
				onBack
			}, createSlots({
				"row-footer": withCtx(({ item }) => [item.kind === "workflow" && blockingReasonText(item) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.reasonFooter)
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.reason),
					"data-test-id": "mcp-workflow-picker-reason"
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "circle-alert",
						size: "xsmall"
					}), createTextVNode(" " + toDisplayString(blockingReasonText(item)), 1)]),
					_: 2
				}, 1032, ["class"]), createVNode(unref(N8nLink_default), {
					to: __props.workflowHref(item.workflowId),
					"new-window": "",
					size: "small",
					"data-test-id": "mcp-workflow-picker-open",
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.picker.openWorkflow")) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "external-link",
						size: "xsmall"
					})]),
					_: 1
				}, 8, ["to"])], 2)) : createCommentVNode("", true)]),
				configure: withCtx(() => [selectedCandidate.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.setupBody),
					"data-test-id": "mcp-workflow-add-step"
				}, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.sourceLine) }, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.fromWorkflowNamed", { interpolate: { name: selectedCandidate.value.name } })), 1)]),
						_: 1
					}), createVNode(unref(N8nLink_default), {
						to: __props.workflowHref(selectedCandidate.value.workflowId),
						"new-window": "",
						size: "small",
						"data-test-id": "mcp-workflow-add-open-workflow"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.picker.openWorkflow")) + " ", 1), createVNode(unref(N8nIcon_default), {
							icon: "external-link",
							size: "xsmall"
						})]),
						_: 1
					}, 8, ["to"])], 2),
					selectedCandidate.value.reason === "not_published" ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "warning",
						"data-test-id": "mcp-workflow-add-unpublished-callout"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.broken.callout.not_published")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					drafting.value ? (openBlock(), createElementBlock("div", {
						key: 1,
						role: "status",
						class: normalizeClass(_ctx.$style.drafting),
						"data-test-id": "mcp-workflow-add-drafting"
					}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.drafting")), 1)]),
						_: 1
					})], 2)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createBaseVNode("div", null, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("mcpServers.tools.row.toolName"),
						bold: false,
						size: "small"
					}, {
						default: withCtx(() => [createVNode(unref(Input_default), {
							ref_key: "nameInputRef",
							ref: nameInputRef,
							"model-value": toolName.value,
							class: normalizeClass(_ctx.$style.mono),
							maxlength: unref(64),
							disabled: isGenerating("toolName") || adding.value,
							"aria-invalid": nameInvalid.value || nameTaken.value ? "true" : void 0,
							"aria-describedby": nameInvalid.value || nameTaken.value ? unref(nameErrorId) : void 0,
							"data-test-id": "mcp-workflow-add-name-input",
							"onUpdate:modelValue": onNameInput
						}, createSlots({ _: 2 }, [isGenerating("toolName") ? {
							name: "suffix",
							fn: withCtx(() => [createVNode(unref(N8nSpinner_default), {
								size: "small",
								"data-test-id": "mcp-workflow-add-generating-name"
							})]),
							key: "0"
						} : void 0]), 1032, [
							"model-value",
							"class",
							"maxlength",
							"disabled",
							"aria-invalid",
							"aria-describedby"
						])]),
						_: 1
					}, 8, ["label"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.fieldFooter) }, [nameInvalid.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						id: unref(nameErrorId),
						tag: "p",
						size: "small",
						color: "danger",
						"data-test-id": "mcp-workflow-add-name-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(nameInvalidText.value), 1)]),
						_: 1
					}, 8, ["id"])) : nameTaken.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						id: unref(nameErrorId),
						tag: "p",
						size: "small",
						color: "danger",
						"data-test-id": "mcp-workflow-add-name-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.toolNameTaken")), 1)]),
						_: 1
					}, 8, ["id"])) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 2,
						tag: "p",
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.row.toolNameHint")), 1)]),
						_: 1
					})), __props.canGenerate ? (openBlock(), createBlock(McpServerToolGenerateButton_default, {
						key: 3,
						disabled: isGenerating("toolName") || adding.value,
						"test-id": "mcp-workflow-add-generate-name",
						onClick: _cache[1] || (_cache[1] = ($event) => onGenerate("toolName"))
					}, null, 8, ["disabled"])) : createCommentVNode("", true)], 2)]), createVNode(McpServerToolDescriptionField_default, {
						"model-value": description.value,
						disabled: adding.value,
						generating: isGenerating("description"),
						"can-generate": __props.canGenerate,
						"test-id-prefix": "mcp-workflow-add",
						"onUpdate:modelValue": onDescriptionInput,
						onGenerate: _cache[2] || (_cache[2] = ($event) => onGenerate("description"))
					}, null, 8, [
						"model-value",
						"disabled",
						"generating",
						"can-generate"
					])], 64))
				], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [selectedCandidate.value ? {
				name: "footerActions",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					label: unref(i18n).baseText("mcpServers.picker.add"),
					loading: adding.value,
					disabled: addDisabled.value,
					"data-test-id": "mcp-workflow-add-confirm",
					"data-attr": "mcp-workflow-add-confirm",
					onClick: onAdd
				}, null, 8, [
					"label",
					"loading",
					"disabled"
				])]),
				key: "0"
			} : void 0]), 1032, [
				"open",
				"step",
				"title",
				"items",
				"search-placeholder",
				"empty-message",
				"no-results-message",
				"create-action",
				"create-action-loading",
				"loading",
				"busy",
				"show-back",
				"show-footer"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	reasonFooter: "_reasonFooter_vxc74_1",
	reason: "_reason_vxc74_1",
	setupBody: "_setupBody_vxc74_16",
	sourceLine: "_sourceLine_vxc74_22",
	drafting: "_drafting_vxc74_30",
	fieldFooter: "_fieldFooter_vxc74_36",
	mono: "_mono_vxc74_44"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerContentsTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var PENDING_AGENT_ID_STATE = "instanceAiPendingAgentId";
var McpServerContentsTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerContentsTab",
	props: {
		projectId: {},
		serverId: {},
		assistantAvailable: { type: Boolean },
		refreshKey: {}
	},
	emits: [
		"build-with-assistant",
		"server-updated",
		"tools-changed"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const route = useRoute();
		const router = useRouter();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		/** The first load and each reload: only the newest response sets the server. */
		const latestFetch = useLatestFetch();
		/** Tool modal detail fetches: only the newest response populates the open modal. */
		const latestDetailFetch = useLatestFetch();
		/** Skill dialog detail fetches: only the newest response populates the open dialog. */
		const latestSkillFetch = useLatestFetch();
		/** Monotonic sequence for description PATCHes. */
		let descriptionSaveSeq = 0;
		/** Sequence of the newest description PATCH already applied to `server`. */
		let appliedDescriptionSeq = 0;
		/** Monotonic session counter for the open tool modal so canceled Generate drafts do not leak. */
		let modalSession = 0;
		/** Monotonic revision counter for non-persisted Generate drafts pushed into the modal. */
		let draftedRevision = 0;
		const style = useCssModule();
		const server = ref(null);
		const loading = ref(true);
		const descriptionRevision = ref(0);
		const savingDescription = ref(false);
		const pickerOpen = ref(false);
		const candidates = ref([]);
		const candidatesLoading = ref(false);
		const nodePickerOpen = ref(false);
		const agentPickerOpen = ref(false);
		const agentCandidates = ref([]);
		const agentCandidatesLoading = ref(false);
		const latestAgentCandidatesFetch = useLatestFetch();
		const selectedToolId = ref(null);
		const pickerToReturnTo = ref(null);
		/** Tracks the last `?expand=` value already opened so closing the modal does not reopen it. */
		const handledExpand = ref("");
		/** The tools that the latest reload added. Their chips show a short highlight. */
		const highlightedIds = ref(/* @__PURE__ */ new Set());
		/** The fields of the open tool modal for which a "Generate" call runs in the current session. */
		const generatingFields = ref(/* @__PURE__ */ new Set());
		/** The tool whose save request is currently in flight. */
		const savingToolId = ref(null);
		/** The tool whose remove request is currently in flight. */
		const removingToolId = ref(null);
		/** Latest non-persisted "Generate" draft for the open tool modal, applied only on Save. */
		const draftedName = ref(null);
		const draftedDescription = ref(null);
		/** The inputs of the open tool modal for which a "Generate" call runs in the current session. */
		const generatingInputs = ref(/* @__PURE__ */ new Set());
		/** Latest non-persisted "Generate" draft of each input description, applied only on Save. */
		const draftedInputDescriptions = ref({});
		/** Loaded inputs, outputs, and source name for the open tool modal. */
		const selectedToolDetail = ref(null);
		const selectedToolDetailLoading = ref(false);
		const selectedToolDetailError = ref(false);
		const skillPickerOpen = ref(false);
		const skillCandidates = ref([]);
		const skillCandidatesLoading = ref(false);
		/** The first page of skill candidates is not complete, so each search asks the backend. */
		const skillCandidatesPaged = ref(false);
		/** Skill picker fetches: only the newest response fills or closes the picker. */
		const latestSkillCandidatesFetch = useLatestFetch();
		const selectedSkillId = ref(null);
		const selectedSkillDetail = ref(null);
		const selectedSkillDetailLoading = ref(false);
		const selectedSkillDetailError = ref(false);
		/** Tracks the last `?skill=` value already opened so closing the dialog does not reopen it. */
		const handledSkill = ref("");
		const permissions = computed(() => getMcpServerPermissions(props.projectId));
		const canUpdate = computed(() => permissions.value.canUpdate);
		const canCreateWorkflow = computed(() => permissions.value.canCreateWorkflow);
		const canCreateAgent = computed(() => permissions.value.canCreateAgent);
		const canAddAgents = computed(() => permissions.value.canAddAgents && settingsStore.isAgentsEnabled);
		const canBuildWithAssistant = computed(() => canUpdate.value && !!props.assistantAvailable);
		const canGenerate = computed(() => canUpdate.value && !!server.value?.toolDraftsAvailable);
		const workflowTools = computed(() => server.value?.tools.filter((tool) => tool.kind === "workflow") ?? []);
		const agentTools = computed(() => server.value?.tools.filter((tool) => tool.kind === "agent") ?? []);
		const nodeTools = computed(() => server.value?.tools.filter((tool) => tool.kind === "node") ?? []);
		const visibleTools = computed(() => [
			...nodeTools.value,
			...workflowTools.value,
			...agentTools.value
		]);
		const skillTools = computed(() => server.value?.tools.filter((tool) => tool.kind === "skill") ?? []);
		const selectedSkill = computed(() => skillTools.value.find(({ id }) => id === selectedSkillId.value) ?? null);
		/** A skill row stores `skill:<id>` as its tool name, so a skill name never blocks a tool name. */
		const existingToolNames = computed(() => new Set(visibleTools.value.map((tool) => tool.toolName)));
		/** The backend serves no skill while skills are off, so the panel is hidden. */
		const skillsEnabled = computed(() => settingsStore.isSkillsEnabled);
		const orderedCapabilityRows = computed(() => orderCapabilityRows(CAPABILITY_ROW_ORDER, {
			tools: nodeTools.value.length,
			workflows: workflowTools.value.length,
			agents: agentTools.value.length
		}));
		const selectedTool = computed(() => visibleTools.value.find(({ id }) => id === selectedToolId.value) ?? null);
		const selectedNodeTool = computed(() => selectedTool.value?.kind === "node" ? selectedTool.value : null);
		const openedNodeDetail = ref(null);
		watch(selectedToolDetail, (detail) => {
			if (detail && detail.id === selectedNodeTool.value?.id) openedNodeDetail.value = detail;
		});
		watch(selectedNodeTool, (tool) => {
			if (tool?.id !== openedNodeDetail.value?.id) openedNodeDetail.value = null;
		});
		const nodeEditOpen = computed({
			get: () => openedNodeDetail.value !== null,
			set: (isOpen) => {
				if (!isOpen) selectedToolId.value = null;
			}
		});
		function otherNodeNames(toolId) {
			return nodeTools.value.flatMap((tool) => tool.id !== toolId && tool.nodeName ? [tool.nodeName] : []);
		}
		/**
		* `?tool=<name>` or `?expand=<name>` opens that tool in its modal, for a deep link. The first
		* non-empty parameter wins. `?expand` keeps old links working.
		*/
		const expandName = computed(() => {
			for (const param of [route?.query.tool, route?.query.expand]) if (typeof param === "string" && param) return param;
			return "";
		});
		/** `?skill=<skill name>` opens the read-only dialog of that skill, for the pill on the card. */
		const skillParam = computed(() => {
			const param = route?.query.skill;
			return typeof param === "string" ? param : "";
		});
		async function loadToolDetail(toolId) {
			const isLatest = latestDetailFetch.next();
			selectedToolDetail.value = null;
			selectedToolDetailLoading.value = true;
			selectedToolDetailError.value = false;
			try {
				const detail = await getToolDetail(rootStore.restApiContext, props.projectId, props.serverId, toolId);
				if (!isLatest()) return;
				selectedToolDetail.value = detail;
				const current = server.value?.tools.find(({ id }) => id === detail.id);
				if (current && current.brokenReason !== detail.brokenReason) replaceTool({
					...current,
					brokenReason: detail.brokenReason
				});
			} catch (error) {
				if (!isLatest()) return;
				selectedToolDetailError.value = true;
				if (selectedNodeTool.value?.id === toolId && openedNodeDetail.value?.id !== toolId) {
					toast.showError(error, i18n.baseText("mcpServers.tools.loadError"));
					selectedToolId.value = null;
				}
			} finally {
				if (isLatest()) selectedToolDetailLoading.value = false;
			}
		}
		function resetModalDraftState() {
			modalSession++;
			draftedName.value = null;
			draftedDescription.value = null;
			generatingFields.value = /* @__PURE__ */ new Set();
			generatingInputs.value = /* @__PURE__ */ new Set();
			draftedInputDescriptions.value = {};
		}
		watch(selectedToolId, (toolId) => {
			resetModalDraftState();
			if (!toolId) {
				pickerToReturnTo.value = null;
				latestDetailFetch.next();
				selectedToolDetailLoading.value = false;
				selectedToolDetailError.value = false;
				return;
			}
			loadToolDetail(toolId);
		});
		watch([visibleTools, expandName], ([tools, target]) => {
			if (!target) {
				handledExpand.value = "";
				return;
			}
			if (handledExpand.value === target) return;
			const match = tools.find(({ toolName }) => toolName === target);
			if (!match) return;
			handledExpand.value = target;
			selectedToolId.value = match.id;
		}, { immediate: true });
		watch([skillTools, skillParam], ([skills, target]) => {
			if (!target) {
				handledSkill.value = "";
				return;
			}
			if (handledSkill.value === target) return;
			const match = skills.find(({ toolName }) => toolName === target);
			if (!match) return;
			handledSkill.value = target;
			selectedSkillId.value = match.id;
		}, { immediate: true });
		watch(selectedSkillId, (skillId) => {
			if (!skillId) {
				latestSkillFetch.next();
				selectedSkillDetail.value = null;
				selectedSkillDetailLoading.value = false;
				selectedSkillDetailError.value = false;
				return;
			}
			loadSkillDetail(skillId);
		});
		async function loadSkillDetail(toolId) {
			const isLatest = latestSkillFetch.next();
			selectedSkillDetail.value = null;
			selectedSkillDetailLoading.value = true;
			selectedSkillDetailError.value = false;
			try {
				const detail = await getToolDetail(rootStore.restApiContext, props.projectId, props.serverId, toolId);
				if (!isLatest()) return;
				selectedSkillDetail.value = detail;
				const current = server.value?.tools.find(({ id }) => id === detail.id);
				if (current && current.brokenReason !== detail.brokenReason) replaceTool({
					...current,
					brokenReason: detail.brokenReason
				});
			} catch {
				if (!isLatest()) return;
				selectedSkillDetailError.value = true;
			} finally {
				if (isLatest()) selectedSkillDetailLoading.value = false;
			}
		}
		function skillHref(skill) {
			if (!skill?.targetId || skill.brokenReason) return null;
			return router.resolve({
				name: VIEWS.SETTINGS_CONTEXT_SKILLS,
				query: { skillId: skill.targetId }
			}).href;
		}
		function skillWarningReasons(skill) {
			if (!skill.brokenReason) return [];
			return [i18n.baseText(`mcpServers.skills.broken.${skill.brokenReason === "moved" ? "moved" : "deleted"}`)];
		}
		async function openSkillPicker() {
			const isLatest = latestSkillCandidatesFetch.next();
			skillPickerOpen.value = true;
			skillCandidatesLoading.value = true;
			try {
				const page = await listSkillCandidates(rootStore.restApiContext, props.projectId, props.serverId);
				if (!isLatest()) return;
				skillCandidates.value = page.candidates;
				skillCandidatesPaged.value = page.more;
			} catch (error) {
				if (!isLatest()) return;
				skillPickerOpen.value = false;
				toast.showError(error, i18n.baseText("mcpServers.skills.picker.loadError"));
			} finally {
				if (isLatest()) skillCandidatesLoading.value = false;
			}
		}
		/**
		* The picker filters the loaded skills in the browser. When the first page is not complete, a
		* skill that sorts late is not loaded, so the backend searches instead. The search does not set
		* `loading`, because the picker hides its search field while it loads.
		*/
		async function onSkillSearch(query) {
			if (!skillCandidatesPaged.value) return;
			const isLatest = latestSkillCandidatesFetch.next();
			try {
				const page = await listSkillCandidates(rootStore.restApiContext, props.projectId, props.serverId, query.trim() || void 0);
				if (isLatest()) skillCandidates.value = page.candidates;
			} catch (error) {
				if (isLatest()) toast.showError(error, i18n.baseText("mcpServers.skills.picker.loadError"));
			}
		}
		function workflowHref(workflowId, nodeId) {
			return router.resolve({
				name: VIEWS.WORKFLOW,
				params: nodeId ? {
					workflowId,
					nodeId
				} : { workflowId }
			}).href;
		}
		function agentHref(agentId) {
			if (!router.hasRoute("AgentBuilderView")) return null;
			return router.resolve({
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: props.projectId,
					agentId
				}
			}).href;
		}
		function createAgent() {
			const agentId = generateNanoId();
			agentPickerOpen.value = false;
			router.push({
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: props.projectId,
					agentId
				},
				state: { [PENDING_AGENT_ID_STATE]: agentId }
			});
		}
		function sourceHref(tool) {
			if (!tool?.targetId) return null;
			return tool.kind === "agent" ? agentHref(tool.targetId) : workflowHref(tool.targetId);
		}
		function toolWarningReasons(tool) {
			const reasons = [];
			const broken = brokenReasonText(tool);
			if (broken) reasons.push(broken);
			if (tool.description.trim() === "") reasons.push(i18n.baseText("mcpServers.tools.row.missingDescription"));
			return reasons;
		}
		function replaceTool(updated) {
			if (!server.value) return;
			server.value.tools = server.value.tools.map((tool) => tool.id === updated.id ? updated : tool);
		}
		async function load() {
			const isLatest = latestFetch.next();
			loading.value = true;
			try {
				const response = await getMcpServer(rootStore.restApiContext, props.projectId, props.serverId);
				if (!isLatest()) return;
				server.value = response;
			} catch (error) {
				if (!isLatest()) return;
				toast.showError(error, i18n.baseText("mcpServers.tools.loadError"));
			} finally {
				if (isLatest()) loading.value = false;
			}
		}
		/** Loads the server again with no loading state, so the panels stay in place. */
		async function reload() {
			const isLatest = latestFetch.next();
			try {
				const next = await getMcpServer(rootStore.restApiContext, props.projectId, props.serverId);
				if (!isLatest()) return;
				const known = server.value ? new Set(server.value.tools.map(({ id }) => id)) : void 0;
				highlightedIds.value = new Set(known ? next.tools.filter(({ id }) => !known.has(id)).map(({ id }) => id) : []);
				const previous = new Map(server.value?.tools.map((tool) => [tool.id, tool]));
				next.tools = next.tools.map((tool) => {
					const old = previous.get(tool.id);
					return old && old.updatedAt === tool.updatedAt && old.brokenReason === tool.brokenReason && old.toolName === tool.toolName && old.description === tool.description ? old : tool;
				});
				server.value = next;
				if (selectedSkillId.value && !selectedSkill.value) selectedSkillId.value = null;
				if (selectedToolId.value) {
					if (selectedTool.value) loadToolDetail(selectedToolId.value);
					else {
						resetModalDraftState();
						latestDetailFetch.next();
						selectedToolId.value = null;
						selectedToolDetail.value = null;
						selectedToolDetailLoading.value = false;
						selectedToolDetailError.value = false;
					}
				}
			} catch (error) {
				if (!isLatest()) return;
				toast.showError(error, i18n.baseText("mcpServers.tools.loadError"));
			} finally {
				if (isLatest()) loading.value = false;
			}
		}
		const shareableToolCount = computed(() => server.value ? server.value.tools.filter((tool) => tool.brokenReason === null).length : void 0);
		watch(shareableToolCount, (count) => {
			if (count !== void 0) emit("tools-changed", count);
		});
		watch(() => props.refreshKey, async () => await reload());
		async function onDescription(description) {
			if (!server.value) return;
			const seq = ++descriptionSaveSeq;
			savingDescription.value = true;
			try {
				const updated = await updateMcpServer(rootStore.restApiContext, props.projectId, props.serverId, { description });
				if (seq <= appliedDescriptionSeq) return;
				appliedDescriptionSeq = seq;
				if (server.value && updated.id === server.value.id) server.value = {
					...server.value,
					description: updated.description,
					updatedAt: updated.updatedAt
				};
				emit("server-updated", updated);
			} catch (error) {
				if (seq !== descriptionSaveSeq) return;
				descriptionRevision.value++;
				toast.showError(error, i18n.baseText("mcpServers.server.description.error"));
			} finally {
				if (seq === descriptionSaveSeq) savingDescription.value = false;
			}
		}
		async function openPicker() {
			pickerOpen.value = true;
			candidatesLoading.value = true;
			try {
				candidates.value = await listToolCandidates(rootStore.restApiContext, props.projectId, props.serverId);
			} catch (error) {
				pickerOpen.value = false;
				toast.showError(error, i18n.baseText("mcpServers.picker.loadError"));
			} finally {
				candidatesLoading.value = false;
			}
		}
		async function loadAgentCandidates(onError) {
			const isLatest = latestAgentCandidatesFetch.next();
			try {
				const candidates = await listAgentToolCandidates(rootStore.restApiContext, props.projectId, props.serverId);
				if (isLatest()) agentCandidates.value = candidates;
			} catch (error) {
				if (isLatest()) onError(error);
			} finally {
				if (isLatest()) agentCandidatesLoading.value = false;
			}
		}
		async function openAgentPicker() {
			agentPickerOpen.value = true;
			agentCandidatesLoading.value = true;
			await loadAgentCandidates((error) => {
				agentPickerOpen.value = false;
				toast.showError(error, i18n.baseText("mcpServers.picker.agentsLoadError"));
			});
		}
		function onVisibilityChange() {
			if (document.visibilityState === "visible" && agentPickerOpen.value) loadAgentCandidates(() => {});
		}
		function openAddedTool(kind, targetId) {
			const existing = visibleTools.value.find((tool) => tool.kind === kind && tool.targetId === targetId);
			if (!existing) return;
			pickerOpen.value = false;
			agentPickerOpen.value = false;
			pickerToReturnTo.value = kind;
			selectedToolId.value = existing.id;
		}
		function backToPicker() {
			const kind = pickerToReturnTo.value;
			selectedToolId.value = null;
			kind === "agent" ? openAgentPicker() : openPicker();
		}
		/** Closes the picker and shows the skill, for a click on a skill that the server has. */
		function onOpenAddedSkill(skillId) {
			const skill = skillTools.value.find(({ targetId }) => targetId === skillId);
			if (!skill) return;
			skillPickerOpen.value = false;
			selectedSkillId.value = skill.id;
		}
		function onToolAdded(added) {
			if (server.value) server.value.tools = [...server.value.tools, added];
		}
		function onWorkflowCreated(candidate) {
			if (candidates.value.some((existing) => existing.workflowId === candidate.workflowId)) return;
			candidates.value = [candidate, ...candidates.value];
		}
		/** Preview-only draft for one modal field; the builder applies it on Save or discards it on Cancel. */
		async function onGenerate(tool, field) {
			if (generatingFields.value.has(field)) return;
			const session = modalSession;
			generatingFields.value = new Set(generatingFields.value).add(field);
			try {
				const { status, tool: drafted } = await draftTool(rootStore.restApiContext, props.projectId, props.serverId, tool.id, field, { persist: false });
				if (status === "drafted" && session === modalSession && selectedToolId.value === tool.id) {
					if (field === "toolName") draftedName.value = {
						value: drafted.toolName,
						revision: ++draftedRevision
					};
					else draftedDescription.value = {
						value: drafted.description,
						revision: ++draftedRevision
					};
				}
			} catch (error) {
				if (session === modalSession) toast.showError(error, i18n.baseText("mcpServers.tools.draftError"));
			} finally {
				if (session === modalSession) {
					const after = new Set(generatingFields.value);
					after.delete(field);
					generatingFields.value = after;
				}
			}
		}
		/** Preview-only draft of one input description; applied on Save, discarded on Cancel. */
		async function onGenerateInput(tool, inputName) {
			if (generatingInputs.value.has(inputName)) return;
			const session = modalSession;
			generatingInputs.value = new Set(generatingInputs.value).add(inputName);
			try {
				const { status, inputDescriptions } = await draftTool(rootStore.restApiContext, props.projectId, props.serverId, tool.id, "inputDescription", {
					persist: false,
					inputName
				});
				const value = inputDescriptions?.[inputName];
				if (status === "drafted" && value !== void 0 && session === modalSession && selectedToolId.value === tool.id) draftedInputDescriptions.value = {
					...draftedInputDescriptions.value,
					[inputName]: {
						value,
						revision: ++draftedRevision
					}
				};
			} catch (error) {
				if (session === modalSession) toast.showError(error, i18n.baseText("mcpServers.tools.draftError"));
			} finally {
				if (session === modalSession) {
					const after = new Set(generatingInputs.value);
					after.delete(inputName);
					generatingInputs.value = after;
				}
			}
		}
		async function onSave(tool, changes) {
			if (savingToolId.value === tool.id) return;
			savingToolId.value = tool.id;
			try {
				replaceTool(await updateTool(rootStore.restApiContext, props.projectId, props.serverId, tool.id, changes));
				if (selectedToolId.value === tool.id) selectedToolId.value = null;
			} catch (error) {
				toast.showError(error, i18n.baseText("mcpServers.tools.saveError"));
			} finally {
				if (savingToolId.value === tool.id) savingToolId.value = null;
			}
		}
		async function onRemove(tool) {
			if (removingToolId.value === tool.id) return;
			removingToolId.value = tool.id;
			try {
				await removeTool(rootStore.restApiContext, props.projectId, props.serverId, tool.id);
				if (server.value) server.value.tools = server.value.tools.filter(({ id }) => id !== tool.id);
				if (selectedToolId.value === tool.id) selectedToolId.value = null;
				if (selectedSkillId.value === tool.id) selectedSkillId.value = null;
				toast.showMessage({
					type: "success",
					title: i18n.baseText(tool.kind === "skill" ? "mcpServers.skills.removed" : "mcpServers.tools.removed"),
					message: h("span", { class: style.toastToolName }, tool.toolName)
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("mcpServers.tools.removeError"));
			} finally {
				if (removingToolId.value === tool.id) removingToolId.value = null;
			}
		}
		onMounted(() => {
			load();
			document.addEventListener("visibilitychange", onVisibilityChange);
		});
		onBeforeUnmount(() => document.removeEventListener("visibilitychange", onVisibilityChange));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.contents),
				"data-test-id": "mcp-server-contents"
			}, [loading.value ? (openBlock(), createBlock(unref(N8nLoading_default), {
				key: 0,
				rows: 3
			})) : server.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				server.value.tools.length === 0 && canBuildWithAssistant.value ? (openBlock(), createBlock(McpServerPanel_default, {
					key: 0,
					header: unref(i18n).baseText("mcpServers.assistant.build.title"),
					description: unref(i18n).baseText("mcpServers.assistant.build.description"),
					"data-test-id": "mcp-server-build-with-assistant"
				}, {
					"header-actions": withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "brand",
						size: "small",
						icon: "n8n-assistant",
						label: unref(i18n).baseText("mcpServers.assistant.build.button"),
						"data-test-id": "mcp-server-build-with-assistant-button",
						"data-attr": "mcp-server-build-with-assistant",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("build-with-assistant"))
					}, null, 8, ["label"])]),
					_: 1
				}, 8, ["header", "description"])) : createCommentVNode("", true),
				createVNode(McpServerDescriptionPanel_default, {
					"model-value": server.value.description,
					"can-update": canUpdate.value,
					revision: descriptionRevision.value,
					saving: savingDescription.value,
					"onUpdate:modelValue": onDescription
				}, null, 8, [
					"model-value",
					"can-update",
					"revision",
					"saving"
				]),
				createVNode(McpServerPanel_default, {
					header: unref(i18n).baseText("mcpServers.server.capabilities.title"),
					description: unref(i18n).baseText("mcpServers.server.capabilities.hint"),
					"data-test-id": "mcp-server-capabilities-panel"
				}, {
					default: withCtx(() => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.rows),
						"data-test-id": "mcp-server-capabilities-rows"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(orderedCapabilityRows.value, (row) => {
						return openBlock(), createElementBlock(Fragment, { key: row }, [row === "tools" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [nodeTools.value.length > 0 || canUpdate.value ? (openBlock(), createBlock(McpServerChipRow_default, {
							key: 0,
							label: unref(i18n).baseText("mcpServers.tools.section.tools"),
							"item-count": nodeTools.value.length,
							"add-label": unref(i18n).baseText("mcpServers.tools.addTool"),
							"add-button-test-id": "mcp-server-add-tool",
							"add-button-attr": "mcp-server-add-tool",
							"hide-add": !canUpdate.value,
							"data-test-id": "mcp-server-row-tools",
							onAdd: _cache[1] || (_cache[1] = ($event) => nodePickerOpen.value = true)
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(nodeTools.value, (tool) => {
								return openBlock(), createBlock(McpServerToolChip_default, {
									key: tool.id,
									tool,
									highlighted: highlightedIds.value.has(tool.id),
									"warning-reasons": toolWarningReasons(tool),
									onClick: ($event) => selectedToolId.value = tool.id
								}, null, 8, [
									"tool",
									"highlighted",
									"warning-reasons",
									"onClick"
								]);
							}), 128))]),
							_: 1
						}, 8, [
							"label",
							"item-count",
							"add-label",
							"hide-add"
						])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							"data-test-id": "mcp-server-empty-tools"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.empty.tools")), 1)]),
							_: 1
						}))], 64)) : row === "workflows" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [workflowTools.value.length > 0 || canUpdate.value ? (openBlock(), createBlock(McpServerChipRow_default, {
							key: 0,
							label: unref(i18n).baseText("mcpServers.tools.section.workflows"),
							"item-count": workflowTools.value.length,
							"add-label": unref(i18n).baseText("mcpServers.tools.addWorkflow"),
							"add-button-test-id": "mcp-server-add-workflow",
							"add-button-attr": "mcp-server-add-workflow",
							"hide-add": !canUpdate.value,
							"data-test-id": "mcp-server-row-workflows",
							onAdd: openPicker
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(workflowTools.value, (tool) => {
								return openBlock(), createBlock(McpServerToolChip_default, {
									key: tool.id,
									tool,
									highlighted: highlightedIds.value.has(tool.id),
									"warning-reasons": toolWarningReasons(tool),
									onClick: ($event) => selectedToolId.value = tool.id
								}, null, 8, [
									"tool",
									"highlighted",
									"warning-reasons",
									"onClick"
								]);
							}), 128))]),
							_: 1
						}, 8, [
							"label",
							"item-count",
							"add-label",
							"hide-add"
						])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							"data-test-id": "mcp-server-empty-workflows"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.empty.workflows")), 1)]),
							_: 1
						}))], 64)) : row === "agents" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [agentTools.value.length > 0 || canAddAgents.value ? (openBlock(), createBlock(McpServerChipRow_default, {
							key: 0,
							label: unref(i18n).baseText("mcpServers.tools.section.agents"),
							"item-count": agentTools.value.length,
							"add-label": unref(i18n).baseText("mcpServers.tools.addAgent"),
							"add-button-test-id": "mcp-server-add-agent",
							"add-button-attr": "mcp-server-add-agent",
							"hide-add": !canAddAgents.value,
							"data-test-id": "mcp-server-row-agents",
							onAdd: openAgentPicker
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(agentTools.value, (tool) => {
								return openBlock(), createBlock(McpServerToolChip_default, {
									key: tool.id,
									tool,
									highlighted: highlightedIds.value.has(tool.id),
									"warning-reasons": toolWarningReasons(tool),
									onClick: ($event) => selectedToolId.value = tool.id
								}, null, 8, [
									"tool",
									"highlighted",
									"warning-reasons",
									"onClick"
								]);
							}), 128))]),
							_: 1
						}, 8, [
							"label",
							"item-count",
							"add-label",
							"hide-add"
						])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							"data-test-id": "mcp-server-empty-agents"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.tools.empty.agents")), 1)]),
							_: 1
						}))], 64)) : createCommentVNode("", true)], 64);
					}), 128))], 2)]),
					_: 1
				}, 8, ["header", "description"]),
				skillsEnabled.value ? (openBlock(), createBlock(McpServerPanel_default, {
					key: 1,
					header: unref(i18n).baseText("mcpServers.skills.title"),
					description: unref(i18n).baseText("mcpServers.skills.hint"),
					"data-test-id": "mcp-server-skills-panel"
				}, {
					default: withCtx(() => [skillTools.value.length > 0 || canUpdate.value ? (openBlock(), createBlock(McpServerChipRow_default, {
						key: 0,
						label: unref(i18n).baseText("mcpServers.skills.title"),
						"item-count": skillTools.value.length,
						"add-label": unref(i18n).baseText("mcpServers.skills.add"),
						"add-button-test-id": "mcp-server-add-skill",
						"add-button-attr": "mcp-server-add-skill",
						"hide-add": !canUpdate.value,
						"data-test-id": "mcp-server-row-skills",
						onAdd: openSkillPicker
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(skillTools.value, (skill) => {
							return openBlock(), createBlock(McpServerToolChip_default, {
								key: skill.id,
								tool: skill,
								highlighted: highlightedIds.value.has(skill.id),
								"warning-reasons": skillWarningReasons(skill),
								onClick: ($event) => selectedSkillId.value = skill.id
							}, null, 8, [
								"tool",
								"highlighted",
								"warning-reasons",
								"onClick"
							]);
						}), 128))]),
						_: 1
					}, 8, [
						"label",
						"item-count",
						"add-label",
						"hide-add"
					])) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "small",
						color: "text-light",
						"data-test-id": "mcp-server-empty-skills"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.skills.empty")), 1)]),
						_: 1
					}))]),
					_: 1
				}, 8, ["header", "description"])) : createCommentVNode("", true),
				createVNode(McpServerSkillDialog_default, {
					skill: selectedSkill.value,
					detail: selectedSkillDetail.value,
					"detail-loading": selectedSkillDetailLoading.value,
					"detail-error": selectedSkillDetailError.value,
					"can-update": canUpdate.value,
					removing: selectedSkill.value ? removingToolId.value === selectedSkill.value.id : false,
					"skill-href": skillHref(selectedSkill.value),
					onClose: _cache[2] || (_cache[2] = ($event) => selectedSkillId.value = null),
					onRemove: _cache[3] || (_cache[3] = ($event) => selectedSkill.value && onRemove(selectedSkill.value)),
					onRetryDetail: _cache[4] || (_cache[4] = ($event) => selectedSkill.value && loadSkillDetail(selectedSkill.value.id))
				}, null, 8, [
					"skill",
					"detail",
					"detail-loading",
					"detail-error",
					"can-update",
					"removing",
					"skill-href"
				]),
				createVNode(McpSkillAddModal_default, {
					open: skillPickerOpen.value,
					"onUpdate:open": _cache[5] || (_cache[5] = ($event) => skillPickerOpen.value = $event),
					"project-id": __props.projectId,
					"server-id": __props.serverId,
					candidates: skillCandidates.value,
					loading: skillCandidatesLoading.value,
					onAdded: onToolAdded,
					onSearch: onSkillSearch,
					onOpen: onOpenAddedSkill
				}, null, 8, [
					"open",
					"project-id",
					"server-id",
					"candidates",
					"loading"
				]),
				createVNode(McpServerToolDialog_default, {
					tool: selectedNodeTool.value ? null : selectedTool.value,
					detail: selectedToolDetail.value,
					"detail-loading": selectedToolDetailLoading.value,
					"detail-error": selectedToolDetailError.value,
					"can-update": canUpdate.value,
					"can-generate": canGenerate.value && (selectedTool.value?.kind !== "agent" || canAddAgents.value),
					saving: selectedTool.value ? savingToolId.value === selectedTool.value.id : false,
					removing: selectedTool.value ? removingToolId.value === selectedTool.value.id : false,
					generating: [...generatingFields.value],
					"drafted-name": draftedName.value,
					"drafted-description": draftedDescription.value,
					"generating-inputs": [...generatingInputs.value],
					"drafted-input-descriptions": draftedInputDescriptions.value,
					"source-href": sourceHref(selectedTool.value),
					"show-back": pickerToReturnTo.value !== null,
					onClose: _cache[6] || (_cache[6] = ($event) => selectedToolId.value = null),
					onBack: backToPicker,
					onSave: _cache[7] || (_cache[7] = ($event) => selectedTool.value && onSave(selectedTool.value, $event)),
					onRemove: _cache[8] || (_cache[8] = ($event) => selectedTool.value && onRemove(selectedTool.value)),
					onGenerate: _cache[9] || (_cache[9] = ($event) => selectedTool.value && onGenerate(selectedTool.value, $event)),
					onGenerateInput: _cache[10] || (_cache[10] = ($event) => selectedTool.value && onGenerateInput(selectedTool.value, $event)),
					onRetryDetail: _cache[11] || (_cache[11] = ($event) => selectedTool.value && loadToolDetail(selectedTool.value.id))
				}, null, 8, [
					"tool",
					"detail",
					"detail-loading",
					"detail-error",
					"can-update",
					"can-generate",
					"saving",
					"removing",
					"generating",
					"drafted-name",
					"drafted-description",
					"generating-inputs",
					"drafted-input-descriptions",
					"source-href",
					"show-back"
				]),
				createVNode(McpNodeToolModal_default, {
					open: nodePickerOpen.value,
					"onUpdate:open": _cache[12] || (_cache[12] = ($event) => nodePickerOpen.value = $event),
					"project-id": __props.projectId,
					"server-id": __props.serverId,
					tool: null,
					node: null,
					"existing-node-names": otherNodeNames(),
					"can-update": canUpdate.value,
					onSaved: onToolAdded
				}, null, 8, [
					"open",
					"project-id",
					"server-id",
					"existing-node-names",
					"can-update"
				]),
				createVNode(McpNodeToolModal_default, {
					open: nodeEditOpen.value,
					"onUpdate:open": _cache[13] || (_cache[13] = ($event) => nodeEditOpen.value = $event),
					"project-id": __props.projectId,
					"server-id": __props.serverId,
					tool: selectedNodeTool.value,
					node: openedNodeDetail.value?.node ?? null,
					"existing-node-names": otherNodeNames(selectedNodeTool.value?.id),
					"can-update": canUpdate.value,
					removing: selectedNodeTool.value ? removingToolId.value === selectedNodeTool.value.id : false,
					onSaved: replaceTool,
					onRemove: _cache[14] || (_cache[14] = ($event) => selectedNodeTool.value && onRemove(selectedNodeTool.value))
				}, null, 8, [
					"open",
					"project-id",
					"server-id",
					"tool",
					"node",
					"existing-node-names",
					"can-update",
					"removing"
				]),
				createVNode(McpWorkflowAddModal_default, {
					open: pickerOpen.value,
					"onUpdate:open": _cache[15] || (_cache[15] = ($event) => pickerOpen.value = $event),
					"project-id": __props.projectId,
					"server-id": __props.serverId,
					candidates: candidates.value,
					loading: candidatesLoading.value,
					"can-create-workflow": canCreateWorkflow.value,
					"can-generate": canGenerate.value,
					"existing-tool-names": existingToolNames.value,
					"workflow-href": workflowHref,
					onAdded: onToolAdded,
					onWorkflowCreated,
					onEdit: _cache[16] || (_cache[16] = ($event) => openAddedTool("workflow", $event))
				}, null, 8, [
					"open",
					"project-id",
					"server-id",
					"candidates",
					"loading",
					"can-create-workflow",
					"can-generate",
					"existing-tool-names"
				]),
				createVNode(McpAgentAddModal_default, {
					open: agentPickerOpen.value,
					"onUpdate:open": _cache[17] || (_cache[17] = ($event) => agentPickerOpen.value = $event),
					"project-id": __props.projectId,
					"server-id": __props.serverId,
					candidates: agentCandidates.value,
					loading: agentCandidatesLoading.value,
					"can-create-agent": canCreateAgent.value && unref(router).hasRoute(unref("AgentBuilderView")),
					"can-generate": canGenerate.value,
					"existing-tool-names": existingToolNames.value,
					"agent-href": agentHref,
					onAdded: onToolAdded,
					onEdit: _cache[18] || (_cache[18] = ($event) => openAddedTool("agent", $event)),
					onCreateAgent: createAgent
				}, null, 8, [
					"open",
					"project-id",
					"server-id",
					"candidates",
					"loading",
					"can-create-agent",
					"can-generate",
					"existing-tool-names"
				])
			], 64)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	contents: "_contents_h74em_1",
	rows: "_rows_h74em_10",
	toastToolName: "_toastToolName_h74em_17"
} }]]);
// ../../modules/mcp-servers/frontend/src/composables/useMcpServerToolCalls.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** Refresh cadence when auto-refresh is enabled, matching the Executions list. */
var AUTO_REFRESH_INTERVAL_MS = 4e3;
function defaultToolCallFilters() {
	return {
		toolName: "all",
		userId: "all",
		status: "all",
		startDate: "",
		endDate: ""
	};
}
function toIsoDate(localValue, { endOfMinute = false } = {}) {
	if (!localValue) return void 0;
	const parsed = new Date(localValue);
	if (Number.isNaN(parsed.getTime())) return void 0;
	if (endOfMinute && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(localValue)) parsed.setSeconds(59, 999);
	return parsed.toISOString();
}
function useMcpServerToolCalls(projectId, serverId) {
	const rootStore = useRootStore();
	const toast = useToast();
	const i18n = useI18n();
	const latestFetch = useLatestFetch();
	const data = ref(null);
	const loading = ref(false);
	const loadFailed = ref(false);
	const filters = ref(defaultToolCallFilters());
	const sortBy = ref("startedAt");
	const sortDirection = ref("desc");
	const page = ref(0);
	const itemsPerPage = ref(25);
	const autoRefresh = ref(false);
	let refreshTimer = null;
	/** Counts in-flight loads, including silent polls, so auto-refresh ticks do not overlap. */
	let activeRequests = 0;
	const activeFilterCount = computed(() => {
		const f = filters.value;
		return [
			f.toolName !== "all",
			f.userId !== "all",
			f.status !== "all",
			Boolean(f.startDate),
			Boolean(f.endDate)
		].filter(Boolean).length;
	});
	async function load({ silent = false } = {}) {
		const isLatest = latestFetch.next();
		activeRequests++;
		if (!silent) loading.value = true;
		loadFailed.value = false;
		try {
			const f = filters.value;
			const response = await listMcpServerToolCalls(rootStore.restApiContext, toValue(projectId), toValue(serverId), {
				toolName: f.toolName === "all" ? void 0 : f.toolName,
				userId: f.userId === "all" ? void 0 : f.userId,
				status: f.status === "all" ? void 0 : f.status,
				startedAfter: toIsoDate(f.startDate),
				startedBefore: toIsoDate(f.endDate, { endOfMinute: true }),
				sortBy: sortBy.value,
				sortDirection: sortDirection.value,
				limit: itemsPerPage.value,
				offset: page.value * itemsPerPage.value
			});
			if (isLatest()) data.value = response;
		} catch (error) {
			if (isLatest()) {
				loadFailed.value = true;
				if (!silent) toast.showError(error, i18n.baseText("mcpServers.logs.load.error"));
			}
		} finally {
			activeRequests = Math.max(0, activeRequests - 1);
			if (isLatest()) loading.value = false;
		}
	}
	function setFilters(next) {
		filters.value = { ...next };
		page.value = 0;
		load();
	}
	function resetFilters() {
		setFilters(defaultToolCallFilters());
	}
	function setSort(field, direction) {
		sortBy.value = field;
		sortDirection.value = direction;
		page.value = 0;
		load();
	}
	function setPage(nextPage, nextItemsPerPage) {
		const sizeChanged = nextItemsPerPage !== itemsPerPage.value;
		itemsPerPage.value = nextItemsPerPage;
		page.value = sizeChanged ? 0 : nextPage;
		load();
	}
	function stopAutoRefresh() {
		if (refreshTimer !== null) {
			clearInterval(refreshTimer);
			refreshTimer = null;
		}
	}
	watch(autoRefresh, (enabled) => {
		stopAutoRefresh();
		if (enabled) refreshTimer = setInterval(() => {
			if (activeRequests === 0) load({ silent: true });
		}, AUTO_REFRESH_INTERVAL_MS);
	});
	watch([() => toValue(projectId), () => toValue(serverId)], () => {
		data.value = null;
		filters.value = defaultToolCallFilters();
		sortBy.value = "startedAt";
		sortDirection.value = "desc";
		page.value = 0;
		load();
	}, { immediate: true });
	onScopeDispose(stopAutoRefresh);
	return {
		data,
		loading,
		loadFailed,
		filters,
		activeFilterCount,
		sortBy,
		sortDirection,
		page,
		itemsPerPage,
		autoRefresh,
		load,
		setFilters,
		resetFilters,
		setSort,
		setPage
	};
}
// ../../modules/mcp-servers/frontend/src/components/McpServerLogsFilter.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = [
	"id",
	"value",
	"aria-label"
];
var _hoisted_2 = [
	"id",
	"value",
	"aria-label"
];
var McpServerLogsFilter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerLogsFilter",
	props: {
		modelValue: {},
		activeCount: {},
		tools: {},
		callers: {}
	},
	emits: ["update:modelValue", "reset"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toolSelectId = useId();
		const personSelectId = useId();
		const statusSelectId = useId();
		const startDateId = useId();
		const endDateId = useId();
		const hasFilters = computed(() => props.activeCount > 0);
		function callerLabel(person) {
			const name = [person.firstName, person.lastName].filter(Boolean).join(" ");
			if (name && person.email && person.email !== name) return `${name} (${person.email})`;
			return name || person.email || i18n.baseText("mcpServers.connections.unknownPerson");
		}
		const toolOptions = computed(() => [{
			value: "all",
			label: i18n.baseText("mcpServers.logs.filter.allTools")
		}, ...props.tools.map((name) => ({
			value: name,
			label: name
		}))]);
		const personOptions = computed(() => [{
			value: "all",
			label: i18n.baseText("mcpServers.logs.filter.allPeople")
		}, ...props.callers.map((person) => ({
			value: person.userId,
			label: callerLabel(person)
		}))]);
		const statusOptions = computed(() => [
			{
				value: "all",
				label: i18n.baseText("mcpServers.logs.filter.anyStatus")
			},
			{
				value: "success",
				label: i18n.baseText("mcpServers.logs.status.success")
			},
			{
				value: "error",
				label: i18n.baseText("mcpServers.logs.status.error")
			},
			{
				value: "unfinished",
				label: i18n.baseText("mcpServers.logs.status.unfinished")
			}
		]);
		function updateField(key, value) {
			emit("update:modelValue", {
				...props.modelValue,
				[key]: value
			});
		}
		function onToolChange(value) {
			if (typeof value === "string") updateField("toolName", value);
		}
		function onPersonChange(value) {
			if (typeof value === "string") updateField("userId", value);
		}
		function isStatusOption(value) {
			return value === "all" || mcpServerToolCallStatusSchema.safeParse(value).success;
		}
		function onStatusChange(value) {
			if (isStatusOption(value)) updateField("status", value);
		}
		function onDateInput(key, event) {
			if (event.target instanceof HTMLInputElement) updateField(key, event.target.value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				width: "360px",
				align: "end",
				side: "bottom",
				"content-class": _ctx.$style.popoverContent
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "small",
					icon: "funnel",
					active: hasFilters.value,
					"aria-label": unref(i18n).baseText("mcpServers.logs.filter.button"),
					"data-test-id": "mcp-server-logs-filter-trigger"
				}, {
					default: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("mcpServers.logs.filter.button")), 1), hasFilters.value ? (openBlock(), createBlock(unref(N8nBadge_default), {
						key: 0,
						variant: "primary",
						size: "xsmall",
						"data-test-id": "mcp-server-logs-filter-badge"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.activeCount), 1)]),
						_: 1
					})) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["active", "aria-label"])]),
				content: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.form),
					"data-test-id": "mcp-server-logs-filter-form"
				}, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("mcpServers.logs.filter.tool"),
						"input-name": unref(toolSelectId),
						bold: false,
						size: "small",
						color: "text-base"
					}, null, 8, ["label", "input-name"]), createVNode(unref(Select_default), {
						id: unref(toolSelectId),
						"model-value": __props.modelValue.toolName,
						items: toolOptions.value,
						size: "small",
						"data-test-id": "mcp-server-logs-filter-tool",
						"onUpdate:modelValue": onToolChange
					}, null, 8, [
						"id",
						"model-value",
						"items"
					])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("mcpServers.logs.filter.person"),
						"input-name": unref(personSelectId),
						bold: false,
						size: "small",
						color: "text-base"
					}, null, 8, ["label", "input-name"]), createVNode(unref(Select_default), {
						id: unref(personSelectId),
						"model-value": __props.modelValue.userId,
						items: personOptions.value,
						size: "small",
						"data-test-id": "mcp-server-logs-filter-person",
						"onUpdate:modelValue": onPersonChange
					}, null, 8, [
						"id",
						"model-value",
						"items"
					])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("mcpServers.logs.filter.status"),
						"input-name": unref(statusSelectId),
						bold: false,
						size: "small",
						color: "text-base"
					}, null, 8, ["label", "input-name"]), createVNode(unref(Select_default), {
						id: unref(statusSelectId),
						"model-value": __props.modelValue.status,
						items: statusOptions.value,
						size: "small",
						"data-test-id": "mcp-server-logs-filter-status",
						"onUpdate:modelValue": onStatusChange
					}, null, 8, [
						"id",
						"model-value",
						"items"
					])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("mcpServers.logs.filter.dateRange"),
						"input-name": unref(startDateId),
						bold: false,
						size: "small",
						color: "text-base"
					}, null, 8, ["label", "input-name"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.dates) }, [
						createBaseVNode("input", {
							id: unref(startDateId),
							type: "datetime-local",
							value: __props.modelValue.startDate,
							"aria-label": unref(i18n).baseText("mcpServers.logs.filter.startDate"),
							class: normalizeClass(_ctx.$style.dateInput),
							"data-test-id": "mcp-server-logs-filter-start-date",
							onInput: _cache[0] || (_cache[0] = ($event) => onDateInput("startDate", $event))
						}, null, 42, _hoisted_1),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.dateDivider)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.logs.filter.to")), 1)]),
							_: 1
						}, 8, ["class"]),
						createBaseVNode("input", {
							id: unref(endDateId),
							type: "datetime-local",
							value: __props.modelValue.endDate,
							"aria-label": unref(i18n).baseText("mcpServers.logs.filter.endDate"),
							class: normalizeClass(_ctx.$style.dateInput),
							"data-test-id": "mcp-server-logs-filter-end-date",
							onInput: _cache[1] || (_cache[1] = ($event) => onDateInput("endDate", $event))
						}, null, 42, _hoisted_2)
					], 2)], 2),
					hasFilters.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.footer)
					}, [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "small",
						label: unref(i18n).baseText("mcpServers.logs.filter.reset"),
						"data-test-id": "mcp-server-logs-filter-reset",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("reset"))
					}, null, 8, ["label"])], 2)) : createCommentVNode("", true)
				], 2)]),
				_: 1
			}, 8, ["content-class"]);
		};
	}
}), [["__cssModules", { "$style": {
	popoverContent: "_popoverContent_273iq_3",
	form: "_form_273iq_7",
	group: "_group_273iq_13",
	dates: "_dates_273iq_19",
	dateDivider: "_dateDivider_273iq_25",
	dateInput: "_dateInput_273iq_29",
	footer: "_footer_273iq_45"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerLogsTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerLogsTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerLogsTab",
	props: { server: {} },
	setup(__props, { expose: __expose }) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const logs = useMcpServerToolCalls(() => props.server.projectId, () => props.server.id);
		const SORT_OPTION_MAP = {
			"startedAt:desc": {
				field: "startedAt",
				direction: "desc"
			},
			"startedAt:asc": {
				field: "startedAt",
				direction: "asc"
			},
			"durationMs:desc": {
				field: "durationMs",
				direction: "desc"
			},
			"durationMs:asc": {
				field: "durationMs",
				direction: "asc"
			},
			"toolName:asc": {
				field: "toolName",
				direction: "asc"
			},
			"toolName:desc": {
				field: "toolName",
				direction: "desc"
			},
			"status:asc": {
				field: "status",
				direction: "asc"
			},
			"status:desc": {
				field: "status",
				direction: "desc"
			}
		};
		const sortOptions = computed(() => [
			{
				value: "startedAt:desc",
				label: i18n.baseText("mcpServers.logs.sort.newest")
			},
			{
				value: "startedAt:asc",
				label: i18n.baseText("mcpServers.logs.sort.oldest")
			},
			{
				value: "durationMs:desc",
				label: i18n.baseText("mcpServers.logs.sort.longest")
			},
			{
				value: "durationMs:asc",
				label: i18n.baseText("mcpServers.logs.sort.shortest")
			},
			{
				value: "toolName:asc",
				label: i18n.baseText("mcpServers.logs.sort.toolAsc")
			},
			{
				value: "toolName:desc",
				label: i18n.baseText("mcpServers.logs.sort.toolDesc")
			},
			{
				value: "status:asc",
				label: i18n.baseText("mcpServers.logs.sort.statusAsc")
			},
			{
				value: "status:desc",
				label: i18n.baseText("mcpServers.logs.sort.statusDesc")
			}
		]);
		const selectedSortKey = computed(() => `${logs.sortBy.value}:${logs.sortDirection.value}`);
		const tableSortBy = computed(() => [{
			id: logs.sortBy.value,
			desc: logs.sortDirection.value === "desc"
		}]);
		const STATUS_BADGES = {
			success: {
				variant: "success",
				label: "mcpServers.logs.status.success"
			},
			error: {
				variant: "danger",
				label: "mcpServers.logs.status.error"
			},
			unfinished: {
				variant: "warning",
				label: "mcpServers.logs.status.unfinished"
			}
		};
		const rows = computed(() => logs.data.value?.items ?? []);
		const total = computed(() => logs.data.value?.total ?? 0);
		const filterTools = computed(() => logs.data.value?.filters.tools ?? []);
		const filterCallers = computed(() => logs.data.value?.filters.callers ?? []);
		const headers = computed(() => [
			{
				title: i18n.baseText("mcpServers.logs.column.tool"),
				key: "toolName",
				width: 130
			},
			{
				title: i18n.baseText("mcpServers.logs.column.person"),
				key: "caller",
				disableSort: true,
				width: 150
			},
			{
				title: i18n.baseText("mcpServers.logs.column.client"),
				key: "clientName",
				disableSort: true,
				width: 100
			},
			{
				title: i18n.baseText("mcpServers.logs.column.status"),
				key: "status",
				width: 108
			},
			{
				title: i18n.baseText("mcpServers.logs.column.startedAt"),
				key: "startedAt",
				width: 102
			},
			{
				title: i18n.baseText("mcpServers.logs.column.duration"),
				key: "durationMs",
				width: 80
			},
			{
				title: i18n.baseText("mcpServers.logs.column.execution"),
				key: "executionId",
				disableSort: true,
				width: 120
			}
		]);
		const dateTimeFormat = new Intl.DateTimeFormat(void 0, {
			dateStyle: "medium",
			timeStyle: "medium"
		});
		function formatTimestamp(iso) {
			const parsed = new Date(iso);
			return Number.isNaN(parsed.getTime()) ? iso : dateTimeFormat.format(parsed);
		}
		function formatDuration(durationMs) {
			return i18n.displayTimer(durationMs, true);
		}
		function displayName(person) {
			if (!person) return i18n.baseText("mcpServers.connections.unknownPerson");
			return [person.firstName, person.lastName].filter(Boolean).join(" ") || person.email || i18n.baseText("mcpServers.connections.unknownPerson");
		}
		function executionHref(item) {
			if (item.toolKind !== "workflow" || !item.targetId || !item.executionId) return null;
			return router.resolve({
				name: VIEWS.EXECUTION_PREVIEW,
				params: {
					workflowId: item.targetId,
					executionId: item.executionId
				}
			}).href;
		}
		function onSortSelect(value) {
			if (typeof value !== "string" || !(value in SORT_OPTION_MAP)) return;
			const { field, direction } = SORT_OPTION_MAP[value];
			logs.setSort(field, direction);
		}
		function isSortableField(id) {
			return id === "startedAt" || id === "durationMs" || id === "toolName" || id === "status";
		}
		function onTableOptionsUpdate(options) {
			if (options.page !== logs.page.value || options.itemsPerPage !== logs.itemsPerPage.value) {
				logs.setPage(options.page, options.itemsPerPage);
				return;
			}
			const nextSort = options.sortBy[0];
			if (!nextSort) {
				logs.setSort(logs.sortBy.value, logs.sortDirection.value === "desc" ? "asc" : "desc");
				return;
			}
			if (isSortableField(nextSort.id)) {
				const nextDirection = nextSort.desc ? "desc" : "asc";
				if (nextSort.id !== logs.sortBy.value || nextDirection !== logs.sortDirection.value) logs.setSort(nextSort.id, nextDirection);
			}
		}
		__expose({ reload: () => logs.load() });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.tab),
				"data-test-id": "mcp-server-logs"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.controls) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.controlsLeft) }, [createVNode(unref(Checkbox_default), {
				modelValue: unref(logs).autoRefresh.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(logs).autoRefresh.value = $event),
				label: unref(i18n).baseText("mcpServers.logs.autoRefresh"),
				"data-test-id": "mcp-server-logs-auto-refresh"
			}, null, 8, ["modelValue", "label"]), createVNode(unref(N8nButton_default), {
				variant: "ghost",
				size: "small",
				icon: "refresh-cw",
				label: unref(i18n).baseText("mcpServers.logs.refresh"),
				disabled: unref(logs).loading.value,
				"data-test-id": "mcp-server-logs-refresh",
				onClick: _cache[1] || (_cache[1] = ($event) => unref(logs).load())
			}, null, 8, ["label", "disabled"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.controlsRight) }, [createVNode(unref(Select_default), {
				"model-value": selectedSortKey.value,
				items: sortOptions.value,
				size: "small",
				"menu-width": "content",
				align: "end",
				"aria-label": unref(i18n).baseText("mcpServers.logs.sort.label"),
				class: normalizeClass(_ctx.$style.sortSelect),
				"data-test-id": "mcp-server-logs-sort",
				"onUpdate:modelValue": onSortSelect
			}, null, 8, [
				"model-value",
				"items",
				"aria-label",
				"class"
			]), createVNode(McpServerLogsFilter_default, {
				"model-value": unref(logs).filters.value,
				"active-count": unref(logs).activeFilterCount.value,
				tools: filterTools.value,
				callers: filterCallers.value,
				"onUpdate:modelValue": unref(logs).setFilters,
				onReset: unref(logs).resetFilters
			}, null, 8, [
				"model-value",
				"active-count",
				"tools",
				"callers",
				"onUpdate:modelValue",
				"onReset"
			])], 2)], 2), !unref(logs).data.value && unref(logs).loading.value ? (openBlock(), createBlock(unref(Loading_default), {
				key: 0,
				rows: 4
			})) : !unref(logs).data.value && unref(logs).loadFailed.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 1,
				icon: {
					type: "icon",
					value: "triangle-alert"
				},
				heading: unref(i18n).baseText("mcpServers.logs.load.error"),
				"button-text": unref(i18n).baseText("mcpServers.logs.load.retry"),
				"data-test-id": "mcp-server-logs-load-error",
				"onClick:button": _cache[2] || (_cache[2] = ($event) => unref(logs).load())
			}, null, 8, ["heading", "button-text"])) : unref(logs).data.value && total.value === 0 && unref(logs).activeFilterCount.value === 0 ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 2,
				icon: {
					type: "icon",
					value: "scroll-text"
				},
				heading: unref(i18n).baseText("mcpServers.logs.empty.heading"),
				description: unref(i18n).baseText("mcpServers.logs.empty.description"),
				"data-test-id": "mcp-server-logs-empty"
			}, null, 8, ["heading", "description"])) : unref(logs).data.value && total.value === 0 ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 3,
				icon: {
					type: "icon",
					value: "scroll-text"
				},
				heading: unref(i18n).baseText("mcpServers.logs.empty.filtered.heading"),
				description: unref(i18n).baseText("mcpServers.logs.empty.filtered.description"),
				"button-text": unref(i18n).baseText("mcpServers.logs.filter.reset"),
				"data-test-id": "mcp-server-logs-empty-filtered",
				"onClick:button": _cache[3] || (_cache[3] = ($event) => unref(logs).resetFilters())
			}, null, 8, [
				"heading",
				"description",
				"button-text"
			])) : unref(logs).data.value ? (openBlock(), createBlock(unref(N8nDataTableServer_default), {
				key: 4,
				headers: headers.value,
				items: rows.value,
				"items-length": total.value,
				loading: unref(logs).loading.value,
				page: unref(logs).page.value,
				"items-per-page": unref(logs).itemsPerPage.value,
				"sort-by": tableSortBy.value,
				"item-value": "id",
				"data-test-id": "mcp-server-logs-table",
				"onUpdate:options": onTableOptionsUpdate
			}, {
				[`item.toolName`]: withCtx(({ item }) => [createVNode(unref(N8nTooltip_default), {
					"as-child": "",
					content: item.toolName
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "small",
						class: normalizeClass(_ctx.$style.toolName),
						"data-test-id": "mcp-server-log-tool"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.toolName), 1)]),
						_: 2
					}, 1032, ["class"])]),
					_: 2
				}, 1032, ["content"])]),
				[`item.caller`]: withCtx(({ item }) => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.person),
					"data-test-id": "mcp-server-log-person"
				}, [createVNode(unref(N8nAvatar_default), {
					"first-name": item.caller?.firstName ?? void 0,
					"last-name": item.caller?.lastName ?? void 0,
					size: "small"
				}, null, 8, ["first-name", "last-name"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.personText) }, [createVNode(unref(N8nText_default), {
					bold: "",
					size: "small",
					class: normalizeClass(_ctx.$style.truncate)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(displayName(item.caller)), 1)]),
					_: 2
				}, 1032, ["class"]), item.caller?.email && item.caller.email !== displayName(item.caller) ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.truncate)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.caller.email), 1)]),
					_: 2
				}, 1032, ["class"])) : createCommentVNode("", true)], 2)], 2)]),
				[`item.clientName`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					"data-test-id": "mcp-server-log-client"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.clientName), 1)]),
					_: 2
				}, 1024)]),
				[`item.status`]: withCtx(({ item }) => [item.errorMessage ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					"content-class": _ctx.$style.errorTooltip
				}, {
					content: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.errorText),
						"data-test-id": "mcp-server-log-error-message"
					}, toDisplayString(item.errorMessage), 3)]),
					default: withCtx(() => [createVNode(unref(N8nBadge_default), {
						variant: STATUS_BADGES[item.status].variant,
						size: "small",
						"data-test-id": "mcp-server-log-status"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(STATUS_BADGES[item.status].label)), 1)]),
						_: 2
					}, 1032, ["variant"])]),
					_: 2
				}, 1032, ["content-class"])) : (openBlock(), createBlock(unref(N8nBadge_default), {
					key: 1,
					variant: STATUS_BADGES[item.status].variant,
					size: "small",
					"data-test-id": "mcp-server-log-status"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(STATUS_BADGES[item.status].label)), 1)]),
					_: 2
				}, 1032, ["variant"]))]),
				[`item.startedAt`]: withCtx(({ item }) => [createVNode(unref(N8nTooltip_default), { content: formatTimestamp(item.startedAt) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "small",
						"data-test-id": "mcp-server-log-started"
					}, {
						default: withCtx(() => [createVNode(unref(N8nTimeAgo_default), {
							date: item.startedAt,
							capitalize: ""
						}, null, 8, ["date"])]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1032, ["content"])]),
				[`item.durationMs`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					"data-test-id": "mcp-server-log-duration"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(formatDuration(item.durationMs)), 1)]),
					_: 2
				}, 1024)]),
				[`item.executionId`]: withCtx(({ item }) => [executionHref(item) ? (openBlock(), createBlock(unref(N8nLink_default), {
					key: 0,
					to: executionHref(item),
					"new-window": "",
					size: "small",
					class: normalizeClass(_ctx.$style.executionLink),
					"data-test-id": "mcp-server-log-view-execution",
					"data-attr": "mcp-server-log-view-execution"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.logs.viewExecution")) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "external-link",
						size: "xsmall"
					})]),
					_: 1
				}, 8, ["to", "class"])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("–", -1)])]),
					_: 1
				}))]),
				_: 2
			}, 1032, [
				"headers",
				"items",
				"items-length",
				"loading",
				"page",
				"items-per-page",
				"sort-by"
			])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	tab: "_tab_3w2l9_1",
	controls: "_controls_3w2l9_8",
	controlsLeft: "_controlsLeft_3w2l9_16",
	controlsRight: "_controlsRight_3w2l9_17",
	sortSelect: "_sortSelect_3w2l9_23",
	toolName: "_toolName_3w2l9_27",
	truncate: "_truncate_3w2l9_35",
	person: "_person_3w2l9_42",
	personText: "_personText_3w2l9_50",
	errorTooltip: "_errorTooltip_3w2l9_59",
	errorText: "_errorText_3w2l9_67",
	executionLink: "_executionLink_3w2l9_71"
} }]]);
// ../../modules/mcp-servers/frontend/src/components/RenameMcpServerDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var RenameMcpServerDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RenameMcpServerDialog",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		serverId: {},
		name: {},
		slug: {},
		activePeopleCount: {},
		connectionsLoading: { type: Boolean },
		saving: { type: Boolean }
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {},
		"slugConflict": { default: null },
		"slugConflictModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["rename"], ["update:open", "update:slugConflict"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const open = useModel(__props, "open");
		const slugConflict = useModel(__props, "slugConflict");
		const i18n = useI18n();
		const { serverUrl } = useMcpServerUrl();
		const nameErrorId = useId();
		const confirmErrorId = useId();
		const nameValue = ref("");
		const openedSlug = ref("");
		const changeUrl = ref(false);
		const confirmUnknownConnections = ref(false);
		const nameValidationFailed = ref(false);
		const confirmUnknownError = ref(false);
		const connectionsLoadingError = ref(false);
		const validating = ref(false);
		const nameInput = useTemplateRef("nameInput");
		const slugField = useTemplateRef("slugField");
		const confirmCheckboxWrapper = useTemplateRef("confirmCheckboxWrapper");
		const { slug, slugEdited, finalSlug, availability, slugCheckFailed, slugError, onSlugInput, checkNow: checkSlugNow, setConflict, reset: resetSlug } = useMcpServerSlugField({
			projectId: () => props.projectId,
			serverId: () => props.serverId,
			enabled: () => open.value && changeUrl.value,
			currentSlug: () => openedSlug.value,
			showEmptyError: () => changeUrl.value
		});
		const trimmedName = computed(() => nameValue.value.trim());
		const nameChanged = computed(() => trimmedName.value !== props.name);
		const slugChanged = computed(() => changeUrl.value && finalSlug.value !== openedSlug.value);
		const connectionsCountUnknown = computed(() => props.activePeopleCount === null && !props.connectionsLoading);
		const busy = computed(() => Boolean(props.saving) || validating.value);
		const nameError = computed(() => nameValidationFailed.value && trimmedName.value === "" ? i18n.baseText("mcpServers.rename.name.empty") : null);
		watch(open, (isOpen) => {
			if (!isOpen) return;
			nameValue.value = props.name;
			openedSlug.value = props.slug;
			changeUrl.value = false;
			confirmUnknownConnections.value = false;
			nameValidationFailed.value = false;
			confirmUnknownError.value = false;
			connectionsLoadingError.value = false;
			validating.value = false;
			slugConflict.value = null;
			resetSlug(props.slug);
		}, { immediate: true });
		watch(changeUrl, (enabled) => {
			slugConflict.value = null;
			confirmUnknownConnections.value = false;
			confirmUnknownError.value = false;
			connectionsLoadingError.value = false;
			if (enabled) {
				const initial = trimmedName.value !== props.name ? mcpServerSlugFromName(nameValue.value) : openedSlug.value;
				resetSlug(initial);
			} else resetSlug(openedSlug.value);
		});
		watch(() => props.activePeopleCount, (count) => {
			if (count !== null) {
				confirmUnknownConnections.value = false;
				confirmUnknownError.value = false;
			}
		});
		watch(() => props.connectionsLoading, (loading) => {
			if (!loading) connectionsLoadingError.value = false;
		});
		watch(trimmedName, (value) => {
			if (value !== "") nameValidationFailed.value = false;
		});
		watch(confirmUnknownConnections, (checked) => {
			if (checked) confirmUnknownError.value = false;
		});
		watch(slugChanged, (changed) => {
			if (!changed) {
				confirmUnknownError.value = false;
				connectionsLoadingError.value = false;
			}
		});
		watch(nameValue, (value) => {
			if (changeUrl.value && !slugEdited.value) slug.value = mcpServerSlugFromName(value);
		});
		watch(slugConflict, async (conflict) => {
			if (conflict && conflict.slug === finalSlug.value) {
				setConflict(conflict.reason);
				await nextTick();
				if (open.value && changeUrl.value) slugField.value?.focus();
			}
		});
		watch(finalSlug, (value) => {
			if (slugConflict.value && slugConflict.value.slug !== value) slugConflict.value = null;
		});
		function isSlugUnavailable() {
			return slugConflict.value?.slug === finalSlug.value || availability.value?.available === false;
		}
		function focusConfirmCheckbox() {
			confirmCheckboxWrapper.value?.querySelector("[role=\"checkbox\"]")?.focus();
		}
		function onOpenAutoFocus(event) {
			event.preventDefault();
			nameInput.value?.focus();
			nameInput.value?.select();
		}
		async function onSubmit() {
			if (busy.value) return;
			if (trimmedName.value === "") {
				nameValidationFailed.value = true;
				nameInput.value?.focus();
				return;
			}
			if (changeUrl.value && finalSlug.value === "") {
				slugField.value?.focus();
				return;
			}
			if (!nameChanged.value && !slugChanged.value) {
				open.value = false;
				return;
			}
			if (slugChanged.value) {
				if (isSlugUnavailable()) {
					slugField.value?.focus();
					return;
				}
				if (props.connectionsLoading) {
					connectionsLoadingError.value = true;
					slugField.value?.focus();
					return;
				}
				if (availability.value === null && !slugCheckFailed.value) {
					const submittedSlug = finalSlug.value;
					validating.value = true;
					try {
						await checkSlugNow();
					} finally {
						validating.value = false;
					}
					if (!open.value || !changeUrl.value || finalSlug.value !== submittedSlug) return;
					if (isSlugUnavailable()) {
						await nextTick();
						slugField.value?.focus();
						return;
					}
					if (props.connectionsLoading) {
						connectionsLoadingError.value = true;
						await nextTick();
						slugField.value?.focus();
						return;
					}
				}
				if (connectionsCountUnknown.value && !confirmUnknownConnections.value) {
					confirmUnknownError.value = true;
					await nextTick();
					focusConfirmCheckbox();
					return;
				}
			}
			const changes = {};
			if (nameChanged.value) changes.name = trimmedName.value;
			if (slugChanged.value) {
				changes.slug = finalSlug.value;
				changes.expectedSlug = openedSlug.value;
			}
			emit("rename", changes);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				header: unref(i18n).baseText("mcpServers.rename.title"),
				"aria-description": unref(i18n).baseText("mcpServers.rename.ariaDescription"),
				size: "medium",
				"data-test-id": "rename-mcp-server-dialog",
				"onUpdate:open": _cache[4] || (_cache[4] = (value) => !busy.value && (open.value = value)),
				onOpenAutoFocus
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.form) }, {
					default: withCtx(() => [
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("mcpServers.rename.name"),
							bold: false,
							size: "small",
							"input-name": "rename-mcp-server-name"
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								id: "rename-mcp-server-name",
								ref_key: "nameInput",
								ref: nameInput,
								modelValue: nameValue.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => nameValue.value = $event),
								maxlength: unref(128),
								disabled: busy.value,
								"aria-invalid": nameError.value ? "true" : void 0,
								"aria-describedby": nameError.value ? unref(nameErrorId) : void 0,
								"data-test-id": "rename-mcp-server-name",
								onKeydown: withKeys(onSubmit, ["enter"])
							}, null, 8, [
								"modelValue",
								"maxlength",
								"disabled",
								"aria-invalid",
								"aria-describedby"
							])]),
							_: 1
						}, 8, ["label"]),
						nameError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							id: unref(nameErrorId),
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.helper),
							"data-test-id": "rename-mcp-server-name-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(nameError.value), 1)]),
							_: 1
						}, 8, ["id", "class"])) : createCommentVNode("", true),
						createVNode(unref(Checkbox_default), {
							id: "rename-mcp-server-change-url",
							modelValue: changeUrl.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => changeUrl.value = $event),
							label: unref(i18n).baseText("mcpServers.rename.changeUrl"),
							disabled: busy.value,
							class: normalizeClass(_ctx.$style.checkbox),
							"data-test-id": "rename-mcp-server-change-url"
						}, null, 8, [
							"modelValue",
							"label",
							"disabled",
							"class"
						]),
						changeUrl.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(McpServerSlugField_default, {
							ref_key: "slugField",
							ref: slugField,
							class: normalizeClass(_ctx.$style.field),
							slug: unref(slug),
							"final-slug": unref(finalSlug),
							"slug-error": unref(slugError),
							"slug-check-failed": unref(slugCheckFailed),
							"hint-text": unref(i18n).baseText("mcpServers.rename.url.hint"),
							"check-failed-text": unref(i18n).baseText("mcpServers.rename.url.checkFailed"),
							"input-id": "rename-mcp-server-slug",
							"test-id-prefix": "rename-mcp-server",
							disabled: busy.value,
							"onUpdate:slug": unref(onSlugInput),
							onSubmit
						}, null, 8, [
							"class",
							"slug",
							"final-slug",
							"slug-error",
							"slug-check-failed",
							"hint-text",
							"check-failed-text",
							"disabled",
							"onUpdate:slug"
						]), slugChanged.value && __props.connectionsLoading && connectionsLoadingError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							role: "alert",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.helper),
							"data-test-id": "rename-mcp-server-connections-loading-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.rename.url.connectionsLoadingError")), 1)]),
							_: 1
						}, 8, ["class"])) : slugChanged.value && __props.connectionsLoading ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							role: "status",
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.helper),
							"data-test-id": "rename-mcp-server-connections-loading"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.rename.url.connectionsLoading")), 1)]),
							_: 1
						}, 8, ["class"])) : slugChanged.value && __props.activePeopleCount !== null && __props.activePeopleCount > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 2,
							theme: "warning",
							class: normalizeClass(_ctx.$style.warning),
							"data-test-id": "rename-mcp-server-connections-warning"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.rename.url.warning", {
								adjustToNumber: __props.activePeopleCount,
								interpolate: { count: String(__props.activePeopleCount) }
							})), 1)]),
							_: 1
						}, 8, ["class"])) : slugChanged.value && connectionsCountUnknown.value ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
							createVNode(unref(N8nCallout_default), {
								theme: "warning",
								class: normalizeClass(_ctx.$style.warning),
								"data-test-id": "rename-mcp-server-connections-unknown-warning"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.rename.url.warningUnknown")), 1)]),
								_: 1
							}, 8, ["class"]),
							createBaseVNode("div", {
								ref_key: "confirmCheckboxWrapper",
								ref: confirmCheckboxWrapper
							}, [createVNode(unref(Checkbox_default), {
								id: "rename-mcp-server-confirm-unknown-connections",
								modelValue: confirmUnknownConnections.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => confirmUnknownConnections.value = $event),
								label: unref(i18n).baseText("mcpServers.rename.url.confirmUnknown"),
								disabled: busy.value,
								"aria-invalid": confirmUnknownError.value ? "true" : void 0,
								"aria-describedby": confirmUnknownError.value ? unref(confirmErrorId) : void 0,
								class: normalizeClass(_ctx.$style.checkbox),
								"data-test-id": "rename-mcp-server-confirm-unknown-connections"
							}, null, 8, [
								"modelValue",
								"label",
								"disabled",
								"aria-invalid",
								"aria-describedby",
								"class"
							])], 512),
							confirmUnknownError.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								id: unref(confirmErrorId),
								size: "small",
								color: "danger",
								class: normalizeClass(_ctx.$style.helper),
								"data-test-id": "rename-mcp-server-confirm-unknown-error"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.rename.url.confirmUnknownError")), 1)]),
								_: 1
							}, 8, ["id", "class"])) : createCommentVNode("", true)
						], 64)) : createCommentVNode("", true)], 64)) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							size: "small",
							color: "text-light",
							tag: "p",
							class: normalizeClass(_ctx.$style.helper)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.rename.urlHint", { interpolate: { url: unref(serverUrl)(openedSlug.value) } })), 1)]),
							_: 1
						}, 8, ["class"]))
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						label: unref(i18n).baseText("generic.cancel"),
						disabled: busy.value,
						onClick: _cache[3] || (_cache[3] = ($event) => open.value = false)
					}, null, 8, ["label", "disabled"]), createVNode(unref(N8nButton_default), {
						variant: "solid",
						label: unref(i18n).baseText("mcpServers.rename.submit"),
						disabled: busy.value,
						loading: busy.value,
						"data-test-id": "rename-mcp-server-submit",
						onClick: onSubmit
					}, null, 8, [
						"label",
						"disabled",
						"loading"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"aria-description"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_wwnci_1",
	checkbox: "_checkbox_wwnci_7",
	field: "_field_wwnci_11",
	helper: "_helper_wwnci_15",
	warning: "_warning_wwnci_20"
} }]]);
// ../../modules/mcp-servers/frontend/src/views/McpServerView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerView",
	props: {
		artifactMode: {
			type: Boolean,
			default: false
		},
		artifactProjectId: { default: void 0 },
		artifactServerId: { default: void 0 }
	},
	emits: ["deleted", "nameChange"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const rootStore = useRootStore();
		const telemetry = useTelemetry();
		const toast = useToast();
		const { serverUrl, copyServerUrl, copyShareLink } = useMcpServerUrl();
		const latestFetch = useLatestFetch();
		const assistant = use(createMcpServerAssistantHandoff)();
		const projectId = computed(() => props.artifactMode && props.artifactProjectId !== void 0 ? props.artifactProjectId : String(route.params.projectId));
		const serverId = computed(() => props.artifactMode && props.artifactServerId !== void 0 ? props.artifactServerId : String(route.params.serverId));
		const permissions = computed(() => getMcpServerPermissions(projectId.value));
		const connections = useMcpServerConnections(projectId, serverId);
		/** The Assistant changes the server, so a project viewer does not get it. Artifact mode is already in the Assistant. */
		const canUseAssistant = computed(() => !props.artifactMode && assistant.available.value && permissions.value.canUpdate);
		const server = ref(null);
		/** The share page omits broken tools, so Share waits for at least one working tool. */
		const shareableToolCount = ref(null);
		const canShare = computed(() => (shareableToolCount.value ?? 0) > 0);
		const shareDisabledReasonId = useId();
		const loading = ref(true);
		const notFound = ref(false);
		const renameOpen = ref(false);
		const connectOpen = ref(false);
		const renaming = ref(false);
		const renameSlugConflict = ref(null);
		const deleteOpen = ref(false);
		const deleting = ref(false);
		/**
		* Distinct non-blocked people who have at least one connection on this server.
		* `null` before connections load or when the latest load failed.
		*/
		const activePeopleCount = computed(() => {
			if (connections.loadFailed.value) return null;
			const data = connections.data.value;
			if (!data) return null;
			const blocked = new Set(data.blocks.map((block) => block.userId));
			return new Set(data.connections.filter((connection) => !blocked.has(connection.userId)).map((connection) => connection.userId)).size;
		});
		const localTab = ref(MCP_SERVER_VIEW);
		/** A new value makes the Build tab load the server again. */
		const contentsRefreshKey = ref(0);
		const tabs = computed(() => [
			{
				value: MCP_SERVER_VIEW,
				label: i18n.baseText("mcpServers.server.tabs.contents")
			},
			{
				value: MCP_SERVER_CONNECTIONS_VIEW,
				label: connections.rowCount.value === null ? i18n.baseText("mcpServers.server.tabs.connections") : i18n.baseText("mcpServers.server.tabs.connectionsWithCount", { interpolate: { count: String(connections.rowCount.value) } })
			},
			{
				value: MCP_SERVER_LOGS_VIEW,
				label: i18n.baseText("mcpServers.server.tabs.logs")
			}
		]);
		const selectedTab = computed(() => {
			if (props.artifactMode) return localTab.value;
			if (route.name === "McpServerConnectionsView") return MCP_SERVER_CONNECTIONS_VIEW;
			if (route.name === "McpServerLogsView") return MCP_SERVER_LOGS_VIEW;
			return MCP_SERVER_VIEW;
		});
		const breadcrumbs = computed(() => [
			{
				id: VIEWS.WORKFLOWS,
				label: i18n.baseText("projects.menu.overview"),
				href: router.resolve({ name: VIEWS.WORKFLOWS }).href
			},
			{
				id: MCP_SERVERS_LIST_VIEW,
				label: i18n.baseText("mcpServers.tab"),
				href: router.resolve({ name: MCP_SERVERS_LIST_VIEW }).href
			},
			...server.value ? [{
				id: MCP_SERVER_VIEW,
				label: server.value.name
			}] : []
		]);
		const menuActions = computed(() => {
			const actions = [];
			if (permissions.value.canUpdate) actions.push({
				value: "rename",
				label: i18n.baseText("mcpServers.actions.rename")
			});
			actions.push({
				value: "copy-share-link",
				label: i18n.baseText("mcpServers.actions.copyShareLink"),
				disabled: !canShare.value
			}, {
				value: "copy-url",
				label: i18n.baseText("mcpServers.actions.copyUrl")
			});
			if (permissions.value.canDelete) actions.push({
				value: "delete",
				label: i18n.baseText("mcpServers.actions.delete"),
				divided: true,
				destructive: true
			});
			return actions;
		});
		/** Keeps a response only while the route still shows the server that it is for. */
		function applyResponse(response) {
			if (response.id !== serverId.value) return;
			latestFetch.invalidate();
			server.value = response;
		}
		/** `silent` keeps the page in place while it loads, for a change from the Assistant. */
		async function load({ silent = false } = {}) {
			const isLatest = latestFetch.next();
			if (server.value?.id !== serverId.value) {
				server.value = null;
				shareableToolCount.value = null;
				renameOpen.value = false;
				renameSlugConflict.value = null;
				deleteOpen.value = false;
				connectOpen.value = false;
			}
			if (!silent) loading.value = true;
			notFound.value = false;
			try {
				const response = await getMcpServer(rootStore.restApiContext, projectId.value, serverId.value);
				if (!isLatest()) return;
				server.value = response;
				shareableToolCount.value = response.tools.filter((tool) => tool.brokenReason === null).length;
			} catch (error) {
				if (!isLatest()) return;
				const missing = error instanceof ResponseError && error.httpStatusCode === 404;
				if (!silent || missing) server.value = null;
				if (missing) notFound.value = true;
				else toast.showError(error, i18n.baseText("mcpServers.server.load.error"));
			}
			loading.value = false;
		}
		watch([projectId, serverId], async () => {
			connections.data.value = null;
			await load();
			if (server.value) await connections.load();
		}, { immediate: true });
		watch(serverId, () => {
			localTab.value = MCP_SERVER_VIEW;
		});
		watch(() => server.value?.name, (name) => {
			if (name) emit("nameChange", name);
		});
		async function openAssistant(prefill) {
			if (!server.value) return;
			telemetry.track(TELEMETRY_EVENT.CUSTOM_MCP_SERVERS.USER_OPENED_ASSISTANT_ON_CUSTOM_MCP_SERVER_PAGE, { server_id: server.value.id });
			await assistant.openServer({
				serverId: server.value.id,
				projectId: server.value.projectId,
				serverName: server.value.name,
				...prefill ? { prefill } : {}
			});
		}
		function onCopyServerUrl() {
			if (!server.value) return;
			copyServerUrl(server.value, "server_page");
		}
		async function onBuildWithAssistant() {
			if (!server.value) return;
			await openAssistant({
				text: i18n.baseText("mcpServers.assistant.build.prompt", { interpolate: { name: server.value.name } }),
				prefillType: "mcp_server_build_prompt"
			});
		}
		/** Reloads the server, its tools, and its connections in place after an Assistant change. */
		async function refresh() {
			const name = server.value?.name ?? "";
			await load({ silent: true });
			if (notFound.value) {
				toast.showMessage({
					type: "success",
					title: i18n.baseText("mcpServers.delete.success", { interpolate: { name } })
				});
				if (props.artifactMode) emit("deleted", serverId.value);
				else await router.push({ name: MCP_SERVERS_LIST_VIEW });
				return;
			}
			contentsRefreshKey.value++;
			await connections.load();
		}
		async function onSelectTab(tab) {
			if (tab === "McpServerConnectionsView") connections.load();
			if (props.artifactMode) {
				localTab.value = tab;
				return;
			}
			await router.push({
				name: tab,
				params: route.params
			});
		}
		function openRename() {
			renameSlugConflict.value = null;
			renameOpen.value = true;
			connections.load();
		}
		function onMenu(action) {
			if (action === "rename") openRename();
			if (action === "copy-share-link" && server.value && canShare.value) copyShareLink(server.value, "server_menu");
			if (action === "copy-url" && server.value) copyServerUrl(server.value, "server_menu");
			if (action === "delete") deleteOpen.value = true;
		}
		/** A double-click on the title opens the rename dialog. The title has no inline edit. */
		function onTitleDoubleClick() {
			if (!permissions.value.canUpdate) return;
			window.getSelection()?.removeAllRanges();
			openRename();
		}
		async function onRename(changes) {
			const current = server.value;
			if (!current) return;
			renaming.value = true;
			renameSlugConflict.value = null;
			try {
				applyResponse(await updateMcpServer(rootStore.restApiContext, current.projectId, current.id, changes));
				renameOpen.value = false;
				toast.showMessage({
					type: "success",
					title: i18n.baseText(changes.slug ? "mcpServers.rename.urlSuccess" : "mcpServers.rename.success")
				});
				if (changes.slug) await connections.load();
			} catch (error) {
				if (changes.slug && error instanceof ResponseError && error.httpStatusCode === 409) {
					const result = await checkMcpServerSlug(rootStore.restApiContext, current.projectId, changes.slug, current.id).catch(() => null);
					if (result && !result.available) {
						if (server.value?.id === current.id && renameOpen.value) renameSlugConflict.value = {
							slug: changes.slug,
							reason: result.reason ?? "taken"
						};
					} else toast.showError(error, i18n.baseText("mcpServers.rename.error"));
				} else toast.showError(error, i18n.baseText("mcpServers.rename.error"));
			} finally {
				renaming.value = false;
			}
		}
		async function onDelete() {
			const current = server.value;
			if (!current) return;
			deleting.value = true;
			const { name } = current;
			try {
				await deleteMcpServer(rootStore.restApiContext, current.projectId, current.id);
				deleteOpen.value = false;
				toast.showMessage({
					type: "success",
					title: i18n.baseText("mcpServers.delete.success", { interpolate: { name } })
				});
				if (props.artifactMode) emit("deleted", current.id);
				else await router.push({ name: MCP_SERVERS_LIST_VIEW });
			} catch (error) {
				toast.showError(error, i18n.baseText("mcpServers.delete.error"));
			} finally {
				deleting.value = false;
			}
		}
		async function onBreadcrumbSelected(item) {
			if (item.id !== "McpServerView") await router.push({ name: item.id });
		}
		__expose({ refresh });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass(_ctx.$style.editorColumn),
				"data-test-id": "mcp-server-page"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.panelArea) }, [loading.value && !server.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.panelAreaContainer)
			}, [createVNode(unref(N8nLoading_default), { rows: 3 })], 2)) : notFound.value ? (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.panelAreaContainer)
			}, [createVNode(unref(N8nEmptyState_default), {
				icon: {
					type: "icon",
					value: "mcp"
				},
				heading: unref(i18n).baseText("mcpServers.server.notFound.heading"),
				description: unref(i18n).baseText("mcpServers.server.notFound.description"),
				"button-text": props.artifactMode ? void 0 : unref(i18n).baseText("mcpServers.server.notFound.button"),
				"data-test-id": "mcp-server-not-found",
				"onClick:button": _cache[0] || (_cache[0] = ($event) => unref(router).push({ name: unref("McpServersListView") }))
			}, null, 8, [
				"heading",
				"description",
				"button-text"
			])], 2)) : server.value ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
				createBaseVNode("header", {
					class: normalizeClass(_ctx.$style.headerRow),
					"data-test-id": "mcp-server-header"
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerContent) }, [!props.artifactMode ? (openBlock(), createBlock(unref(N8nBreadcrumbs_default), {
					key: 0,
					items: breadcrumbs.value,
					"data-test-id": "mcp-server-breadcrumbs",
					onItemSelected: onBreadcrumbSelected
				}, null, 8, ["items"])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.titleRow) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.title) }, [createVNode(unref(N8nText_default), {
					bold: "",
					tag: "h1",
					step: "xl",
					class: normalizeClass(_ctx.$style.name),
					"data-test-id": "mcp-server-name",
					onDblclick: onTitleDoubleClick
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(server.value.name), 1)]),
					_: 1
				}, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.url) }, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.urlText),
					"data-test-id": "mcp-server-url"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(serverUrl)(server.value.slug)), 1)]),
					_: 1
				}, 8, ["class"]), createVNode(unref(N8nTooltip_default), { content: unref(i18n).baseText("mcpServers.copyUrl.tooltip") }, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "xsmall",
						icon: "copy",
						label: unref(i18n).baseText("mcpServers.actions.copyUrlShort"),
						"data-test-id": "mcp-server-copy-url",
						"data-attr": "mcp-server-copy-url",
						onClick: onCopyServerUrl
					}, null, 8, ["label"])]),
					_: 1
				}, 8, ["content"])], 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [
					canUseAssistant.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "outline",
						size: "small",
						icon: "n8n-assistant",
						label: unref(i18n).baseText("mcpServers.assistant.open"),
						"data-test-id": "mcp-server-assistant-button",
						"data-attr": "mcp-server-assistant-button",
						onClick: _cache[1] || (_cache[1] = ($event) => openAssistant())
					}, null, 8, ["label"])) : createCommentVNode("", true),
					createVNode(unref(N8nTooltip_default), {
						"as-child": "",
						disabled: canShare.value,
						content: unref(i18n).baseText("mcpServers.actions.share.noTools")
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							size: "small",
							icon: "plug",
							label: unref(i18n).baseText("mcpServers.actions.connect"),
							disabled: !canShare.value,
							"focusable-when-disabled": "",
							"aria-describedby": !canShare.value ? unref(shareDisabledReasonId) : void 0,
							"data-test-id": "mcp-server-connect-button",
							"data-attr": "mcp-server-connect-button",
							onClick: _cache[2] || (_cache[2] = ($event) => connectOpen.value = true)
						}, null, 8, [
							"label",
							"disabled",
							"aria-describedby"
						])]),
						_: 1
					}, 8, ["disabled", "content"]),
					createVNode(unref(N8nTooltip_default), {
						"as-child": "",
						disabled: canShare.value,
						content: unref(i18n).baseText("mcpServers.actions.share.noTools")
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							size: "small",
							icon: "share",
							label: unref(i18n).baseText("mcpServers.actions.share"),
							disabled: !canShare.value,
							"focusable-when-disabled": "",
							"aria-describedby": !canShare.value ? unref(shareDisabledReasonId) : void 0,
							"data-test-id": "mcp-server-share-button",
							"data-attr": "mcp-server-share-button",
							onClick: _cache[3] || (_cache[3] = ($event) => unref(copyShareLink)(server.value, "server_page"))
						}, null, 8, [
							"label",
							"disabled",
							"aria-describedby"
						])]),
						_: 1
					}, 8, ["disabled", "content"]),
					!canShare.value ? (openBlock(), createBlock(unref(VisuallyHidden_default), {
						key: 1,
						id: unref(shareDisabledReasonId)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.actions.share.noTools")), 1)]),
						_: 1
					}, 8, ["id"])) : createCommentVNode("", true),
					createVNode(unref(N8nActionToggle_default), {
						actions: menuActions.value,
						"aria-label": unref(i18n).baseText("mcpServers.server.menu"),
						placement: "bottom-end",
						"data-test-id": "mcp-server-menu",
						onAction: onMenu
					}, null, 8, ["actions", "aria-label"])
				], 2)], 2)], 2)], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.tabsRow) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tabsRule) }, [createVNode(unref(Tabs_default), {
					"model-value": selectedTab.value,
					options: tabs.value,
					class: normalizeClass(_ctx.$style.tabs),
					"show-border": "",
					"data-test-id": "mcp-server-tabs",
					"onUpdate:modelValue": onSelectTab
				}, null, 8, [
					"model-value",
					"options",
					"class"
				])], 2)], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.panelAreaContainer) }, [selectedTab.value === unref("McpServerView") ? (openBlock(), createBlock(McpServerContentsTab_default, {
					key: serverId.value,
					"project-id": projectId.value,
					"server-id": serverId.value,
					"assistant-available": canUseAssistant.value,
					"refresh-key": contentsRefreshKey.value,
					onBuildWithAssistant,
					onServerUpdated: applyResponse,
					onToolsChanged: _cache[4] || (_cache[4] = ($event) => shareableToolCount.value = $event)
				}, null, 8, [
					"project-id",
					"server-id",
					"assistant-available",
					"refresh-key"
				])) : selectedTab.value === unref("McpServerConnectionsView") ? (openBlock(), createBlock(McpServerConnectionsTab_default, {
					key: 1,
					server: server.value,
					connections: unref(connections).data.value,
					loading: unref(connections).loading.value,
					"load-failed": unref(connections).loadFailed.value,
					"can-share": canShare.value,
					onChanged: unref(connections).load,
					onConnect: _cache[5] || (_cache[5] = ($event) => connectOpen.value = true)
				}, null, 8, [
					"server",
					"connections",
					"loading",
					"load-failed",
					"can-share",
					"onChanged"
				])) : (openBlock(), createBlock(McpServerLogsTab_default, {
					key: 2,
					server: server.value
				}, null, 8, ["server"]))], 2),
				createVNode(McpServerConnectModal_default, {
					open: connectOpen.value,
					"onUpdate:open": _cache[6] || (_cache[6] = ($event) => connectOpen.value = $event),
					server: server.value
				}, null, 8, ["open", "server"]),
				createVNode(RenameMcpServerDialog_default, {
					open: renameOpen.value,
					"onUpdate:open": _cache[7] || (_cache[7] = ($event) => renameOpen.value = $event),
					"slug-conflict": renameSlugConflict.value,
					"onUpdate:slugConflict": _cache[8] || (_cache[8] = ($event) => renameSlugConflict.value = $event),
					"project-id": server.value.projectId,
					"server-id": server.value.id,
					name: server.value.name,
					slug: server.value.slug,
					"active-people-count": activePeopleCount.value,
					"connections-loading": unref(connections).loading.value,
					saving: renaming.value,
					onRename
				}, null, 8, [
					"open",
					"slug-conflict",
					"project-id",
					"server-id",
					"name",
					"slug",
					"active-people-count",
					"connections-loading",
					"saving"
				]),
				createVNode(unref(AlertDialog_default), {
					open: deleteOpen.value,
					title: unref(i18n).baseText("mcpServers.delete.title", { interpolate: { name: server.value.name } }),
					description: unref(i18n).baseText("mcpServers.delete.description", { interpolate: { url: unref(serverUrl)(server.value.slug) } }),
					"action-label": unref(i18n).baseText("mcpServers.delete.confirm"),
					"cancel-label": unref(i18n).baseText("generic.cancel"),
					"action-variant": "destructive",
					loading: deleting.value,
					"onUpdate:open": _cache[9] || (_cache[9] = ($event) => !deleting.value && (deleteOpen.value = $event)),
					onAction: onDelete,
					onCancel: _cache[10] || (_cache[10] = ($event) => !deleting.value && (deleteOpen.value = false))
				}, null, 8, [
					"open",
					"title",
					"description",
					"action-label",
					"cancel-label",
					"loading"
				])
			], 64)) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	editorColumn: "_editorColumn_iplaw_122",
	panelArea: "_panelArea_iplaw_134",
	headerRow: "_headerRow_iplaw_177",
	headerContent: "_headerContent_iplaw_183",
	titleRow: "_titleRow_iplaw_194",
	title: "_title_iplaw_194",
	name: "_name_iplaw_210",
	actions: "_actions_iplaw_214",
	url: "_url_iplaw_221",
	urlText: "_urlText_iplaw_228",
	tabsRow: "_tabsRow_iplaw_236",
	tabsRule: "_tabsRule_iplaw_243",
	tabs: "_tabs_iplaw_236",
	panelAreaContainer: "_panelAreaContainer_iplaw_255"
} }]]);
export { McpServerView_default as default };
