import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $d as createElementBlock, $f as ref, Ca as require_unset, Cf as openBlock, Ff as useTemplateRef, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Mr as require_set, Pa as require_get, Pp as toDisplayString, Qd as createCommentVNode, Ta as require_isEqual, Tf as renderList, Uu as useElementSize, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kf as resolveDynamicComponent, kp as normalizeClass, nf as createTextVNode, rf as createVNode, rp as toRaw, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { BE as useTelemetry, CF as DialogTitle_default, Cb as get$1, GE as useRootStore, GI as N8nSelect_default, JI as N8nInputLabel_default, KI as N8nOption_default, O_ as useRBACStore, PE as useToast, SF as Dialog_default, Sb as use, TI as N8nMenuItem_default, UM as getNodeParametersIssues, YI as Checkbox_default, ZL as N8nTooltip_default, _M as defaultMessageEventBusDestinationWebhookOptions, aR as N8nSpinner_default, at as LOG_STREAM_MODAL_KEY, bF as DialogBody_default, dM as MessageEventBusDestinationSyslogOptionsSchema, fM as MessageEventBusDestinationTypeNames, gM as defaultMessageEventBusDestinationSyslogOptions, gN as deepCopy, gR as useI18n, hM as defaultMessageEventBusDestinationSentryOptions, iR as N8nButton_default, kF as N8nInlineTextEdit_default, kh as useMessage, lb as modalCloser, mM as defaultMessageEventBusDestinationOptions, nR as N8nText_default, oR as N8nIcon_default, pM as MessageEventBusDestinationWebhookOptionsSchema, rR as N8nIconButton_default, sR as _plugin_vue_export_helper_default, tb as workflowDocument, uM as MessageEventBusDestinationSentryOptionsSchema, vM as messageEventBusDestinationTypeNames, wF as DialogHeader_default } from "./app-CZfoQdN6.js";
import { a as useLogStreamingStore, i as webhookModalDescription, n as sentryModalDescription, r as syslogModalDescription } from "./logStreaming.constants-B-pbrtrk.js";
// ../../modules/log-streaming.ee/frontend/src/logStreaming.utils.ts
var import_get = /* @__PURE__ */ __toESM(require_get(), 1);
var import_isEqual = /* @__PURE__ */ __toESM(require_isEqual(), 1);
var import_unset = /* @__PURE__ */ __toESM(require_unset(), 1);
var import_set = /* @__PURE__ */ __toESM(require_set(), 1);
function destinationToFakeINodeUi(destination, fakeType = "n8n-nodes-base.stickyNote") {
	return {
		id: destination.id,
		name: destination.id,
		typeVersion: 1,
		type: fakeType,
		position: [0, 0],
		credentials: { ...destination.credentials },
		parameters: { ...destination }
	};
}
/** Whether a log streaming destination has all required fields filled in (telemetry only). */
function isDestinationComplete(options) {
	const webhook = MessageEventBusDestinationWebhookOptionsSchema.safeParse(options);
	if (webhook.success) return webhook.data.url !== "";
	const sentry = MessageEventBusDestinationSentryOptionsSchema.safeParse(options);
	if (sentry.success) return sentry.data.dsn !== "";
	const syslog = MessageEventBusDestinationSyslogOptionsSchema.safeParse(options);
	if (syslog.success) return syslog.data.host !== "" && syslog.data.port !== void 0 && syslog.data.protocol !== void 0 && syslog.data.facility !== void 0 && syslog.data.app_name !== "";
	return false;
}
// ../../modules/log-streaming.ee/frontend/src/components/EventSelection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var EventSelection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "EventSelection",
	props: {
		destinationId: { default: "defaultDestinationId" },
		readonly: {
			type: Boolean,
			default: false
		}
	},
	emits: ["input", "change"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const logStreamingStore = useLogStreamingStore();
		const anonymizeAuditMessages = computed(() => logStreamingStore.items[props.destinationId]?.destination.anonymizeAuditMessages);
		function onInput() {
			emit("input");
		}
		function onCheckboxChecked(eventName, checked) {
			logStreamingStore.setSelectedInGroup(props.destinationId, eventName, checked);
		}
		function anonymizeAuditMessagesChanged(value) {
			logStreamingStore.items[props.destinationId].destination.anonymizeAuditMessages = value;
			emit("change", {
				name: "anonymizeAuditMessages",
				node: props.destinationId,
				value
			});
		}
		function groupLabelName(t) {
			return i18n.baseText(`settings.log-streaming.eventGroup.${t}`) ?? t;
		}
		function groupLabelInfo(t) {
			const labelInfo = `settings.log-streaming.eventGroup.${t}.info`;
			const infoText = i18n.baseText(labelInfo);
			if (infoText === labelInfo || infoText === "") return;
			return infoText;
		}
		function eventLabelName(event) {
			const key = `settings.log-streaming.eventName.${event.name}`;
			return i18n.exists(key) ? i18n.baseText(key) : event.label;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(logStreamingStore).items[__props.destinationId]?.eventGroups, (group) => {
				return openBlock(), createElementBlock("div", {
					key: group.name,
					shadow: "never"
				}, [
					createVNode(unref(Checkbox_default), {
						"model-value": group.selected,
						indeterminate: group.indeterminate,
						disabled: __props.readonly,
						"onUpdate:modelValue": (value) => {
							onInput();
							onCheckboxChecked(group.name, value);
						}
					}, {
						label: withCtx(() => [createBaseVNode("strong", null, toDisplayString(groupLabelName(group.name)), 1), groupLabelInfo(group.name) !== void 0 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
							key: 0,
							placement: "top",
							"content-class": _ctx.$style.tooltipPopper,
							class: "ml-xs"
						}, {
							content: withCtx(() => [createTextVNode(toDisplayString(groupLabelInfo(group.name)), 1)]),
							default: withCtx(() => [createVNode(unref(N8nIcon_default), {
								icon: "circle-help",
								size: "small",
								class: "ml-4xs"
							})]),
							_: 2
						}, 1032, ["content-class"])) : createCommentVNode("", true)]),
						_: 2
					}, 1032, [
						"model-value",
						"indeterminate",
						"disabled",
						"onUpdate:modelValue"
					]),
					group.name === "n8n.audit" ? (openBlock(), createBlock(unref(Checkbox_default), {
						key: 0,
						"model-value": anonymizeAuditMessages.value,
						disabled: __props.readonly,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = (value) => {
							onInput();
							anonymizeAuditMessagesChanged(value);
						})
					}, {
						label: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.log-streaming.tab.events.anonymize")) + " ", 1), createVNode(unref(N8nTooltip_default), {
							placement: "top",
							"content-class": _ctx.$style.tooltipPopper
						}, {
							content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.log-streaming.tab.events.anonymize.info")), 1)]),
							default: withCtx(() => [createVNode(unref(N8nIcon_default), {
								icon: "circle-help",
								size: "small",
								class: "ml-4xs"
							})]),
							_: 1
						}, 8, ["content-class"])]),
						_: 1
					}, 8, ["model-value", "disabled"])) : createCommentVNode("", true),
					createBaseVNode("ul", { class: normalizeClass(_ctx.$style.eventList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.children, (event) => {
						return openBlock(), createElementBlock("li", {
							key: event.name,
							class: normalizeClass(`${_ctx.$style.eventListItem}`)
						}, [createVNode(unref(Checkbox_default), {
							"model-value": event.selected || group.selected,
							indeterminate: event.indeterminate,
							disabled: __props.readonly,
							"onUpdate:modelValue": (value) => {
								onInput();
								onCheckboxChecked(event.name, value);
							}
						}, {
							label: withCtx(() => [createTextVNode(toDisplayString(eventLabelName(event)) + " ", 1), createVNode(unref(N8nTooltip_default), {
								placement: "top",
								"content-class": _ctx.$style.tooltipPopper
							}, {
								content: withCtx(() => [createTextVNode(toDisplayString(event.name), 1)]),
								_: 2
							}, 1032, ["content-class"])]),
							_: 2
						}, 1032, [
							"model-value",
							"indeterminate",
							"disabled",
							"onUpdate:modelValue"
						])], 2);
					}), 128))], 2)
				]);
			}), 128))]);
		};
	}
}), [["__cssModules", { "$style": {
	eventListCard: "_eventListCard_o3525_1",
	eventList: "_eventList_o3525_1",
	eventListItem: "_eventListItem_o3525_13",
	eventListItemDisabled: "_eventListItemDisabled_o3525_21",
	listItem: "_listItem_o3525_28"
} }]]);
// ../../modules/log-streaming.ee/frontend/src/components/EventDestinationSettingsModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = {
	key: 0,
	"data-test-id": "destination-modal"
};
var _hoisted_2 = {
	key: 0,
	ref: "content"
};
var _hoisted_3 = { class: "" };
var EventDestinationSettingsModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	name: "EventDestinationSettingsModal",
	inheritAttrs: false,
	__name: "EventDestinationSettingsModal",
	props: {
		modalName: {},
		open: { type: Boolean },
		destination: { default: () => deepCopy(defaultMessageEventBusDestinationOptions) },
		isNew: {
			type: Boolean,
			default: false
		},
		eventBus: {}
	},
	setup(__props) {
		const props = __props;
		const { modalName, destination, isNew, eventBus } = props;
		const i18n = useI18n();
		const { confirm } = useMessage();
		const { showError } = useToast();
		const telemetry = useTelemetry();
		const logStreamingStore = useLogStreamingStore();
		const rbacStore = useRBACStore();
		const workflowDocument$1 = use(workflowDocument)({ provide: true });
		const modalCloser$1 = use(modalCloser);
		const ParameterInputList = computed(() => get$1("parameter-input-list"));
		const SaveButton = computed(() => get$1("save-button"));
		const unchanged = ref(!isNew);
		const activeTab = ref("settings");
		const hasOnceBeenSaved = ref(!isNew);
		const isSaving = ref(false);
		let modalClosed = false;
		onBeforeUnmount(() => {
			modalClosed = true;
		});
		const isDeleting = ref(false);
		const loading = ref(false);
		const typeSelectValue = ref("");
		const typeSelectPlaceholder = ref("Destination Type");
		const nodeParameters = ref(deepCopy(defaultMessageEventBusDestinationOptions));
		const webhookDescription = ref(webhookModalDescription);
		const sentryDescription = ref(sentryModalDescription);
		const syslogDescription = ref(syslogModalDescription);
		const headerLabel = ref(destination.label);
		const testMessageSent = ref(false);
		const testMessageResult = ref(false);
		const typeSelectOptions = computed(() => {
			const options = [];
			for (const t of messageEventBusDestinationTypeNames) {
				if (t === MessageEventBusDestinationTypeNames.abstract) continue;
				options.push({
					value: t,
					label: `settings.log-streaming.${t}`
				});
			}
			return options;
		});
		const isTypeAbstract = computed(() => nodeParameters.value.__type === MessageEventBusDestinationTypeNames.abstract);
		const isTypeWebhook = computed(() => nodeParameters.value.__type === MessageEventBusDestinationTypeNames.webhook);
		const isTypeSyslog = computed(() => nodeParameters.value.__type === MessageEventBusDestinationTypeNames.syslog);
		const isTypeSentry = computed(() => nodeParameters.value.__type === MessageEventBusDestinationTypeNames.sentry);
		const node = computed(() => destinationToFakeINodeUi(nodeParameters.value));
		const typeLabelName = computed(() => `settings.log-streaming.${nodeParameters.value.__type}`);
		const sidebarItems = computed(() => {
			const items = [{
				id: "settings",
				label: i18n.baseText("settings.log-streaming.tab.settings"),
				position: "top"
			}];
			if (!isTypeAbstract.value) items.push({
				id: "events",
				label: i18n.baseText("settings.log-streaming.tab.events"),
				position: "top"
			});
			return items;
		});
		const canManageLogStreaming = computed(() => rbacStore.hasScope("logStreaming:manage"));
		const isFormValid = computed(() => {
			if (isTypeAbstract.value) return false;
			let parameterDescription;
			if (isTypeWebhook.value) parameterDescription = webhookDescription.value;
			else if (isTypeSentry.value) parameterDescription = sentryDescription.value;
			else if (isTypeSyslog.value) parameterDescription = syslogDescription.value;
			else return false;
			return getNodeParametersIssues(parameterDescription, node.value, null) === null;
		});
		const destinationCredentials = computed(() => workflowDocument$1.nodeCredentials(destination.id ?? ""));
		watch(() => Object.keys(destinationCredentials.value ?? {}).length === 0 ? null : destinationCredentials.value, (newCredentials) => {
			unchanged.value = false;
			if (newCredentials) nodeParameters.value.credentials = newCredentials;
			else nodeParameters.value.credentials = {};
		});
		onMounted(() => {
			setupNode(Object.assign(deepCopy(defaultMessageEventBusDestinationOptions), destination));
		});
		function onInput() {
			unchanged.value = false;
			testMessageSent.value = false;
		}
		function onTabSelect(tab) {
			activeTab.value = tab;
		}
		function onLabelChange(value) {
			onInput();
			headerLabel.value = value;
			nodeParameters.value.label = value;
		}
		function setupNode(options) {
			workflowDocument$1.setActiveNode(destinationToFakeINodeUi(options));
			nodeParameters.value = options;
			logStreamingStore.items[destination.id].destination = options;
		}
		function onTypeSelectInput(destinationType) {
			typeSelectValue.value = destinationType;
		}
		async function onContinueAddClicked() {
			let newDestination;
			switch (typeSelectValue.value) {
				case MessageEventBusDestinationTypeNames.syslog:
					newDestination = Object.assign(deepCopy(defaultMessageEventBusDestinationSyslogOptions), { id: destination.id });
					break;
				case MessageEventBusDestinationTypeNames.sentry:
					newDestination = Object.assign(deepCopy(defaultMessageEventBusDestinationSentryOptions), { id: destination.id });
					break;
				case MessageEventBusDestinationTypeNames.webhook: newDestination = Object.assign(deepCopy(defaultMessageEventBusDestinationWebhookOptions), { id: destination.id });
			}
			if (newDestination) {
				headerLabel.value = newDestination?.label ?? headerLabel.value;
				setupNode(newDestination);
			}
		}
		function valueChanged(parameterData) {
			unchanged.value = false;
			testMessageSent.value = false;
			const newValue = parameterData.value;
			const parameterPath = parameterData.name?.startsWith("parameters.") ? parameterData.name.split(".").slice(1).join(".") : parameterData.name || "";
			const nodeParametersCopy = deepCopy(nodeParameters.value);
			if (parameterData.value === void 0 && parameterPath.match(/(.*)\[(\d+)\]$/)) {
				const path = parameterPath.match(/(.*)\[(\d+)\]$/)?.[1];
				const index = parseInt(parameterPath.match(/(.*)\[(\d+)\]$/)?.[2] ?? "0", 10);
				const data = (0, import_get.default)(nodeParametersCopy, path);
				if (Array.isArray(data)) {
					data.splice(index, 1);
					nodeParametersCopy[path] = data;
				}
			} else if (newValue === void 0) (0, import_unset.default)(nodeParametersCopy, parameterPath);
			else (0, import_set.default)(nodeParametersCopy, parameterPath, newValue);
			nodeParameters.value = deepCopy(nodeParametersCopy);
			workflowDocument$1.updateNodeParameters(node.value.name, nodeParameters.value);
			if (hasOnceBeenSaved.value) logStreamingStore.updateDestination(nodeParameters.value);
		}
		async function sendTestEvent() {
			testMessageResult.value = await logStreamingStore.sendTestMessage(nodeParameters.value);
			testMessageSent.value = true;
		}
		async function removeThis() {
			if (await confirm(i18n.baseText("settings.log-streaming.destinationDelete.message", { interpolate: { destinationName: destination.label } }), i18n.baseText("settings.log-streaming.destinationDelete.headline"), {
				type: "warning",
				confirmButtonText: i18n.baseText("settings.log-streaming.destinationDelete.confirmButtonText"),
				cancelButtonText: i18n.baseText("settings.log-streaming.destinationDelete.cancelButtonText")
			}) !== "confirm") return;
			else {
				callEventBus("remove", destination.id);
				modalCloser$1.closeModal(LOG_STREAM_MODAL_KEY);
				workflowDocument$1.markStateClean();
			}
		}
		function onModalClose() {
			modalClosed = true;
			if (!hasOnceBeenSaved.value) {
				workflowDocument$1.removeNode(node.value.name);
				if (!isSaving.value && nodeParameters.value.id && typeof nodeParameters.value.id !== "object") logStreamingStore.removeDestination(nodeParameters.value.id.toString());
			}
			workflowDocument$1.clearActiveNode();
			callEventBus("closing", destination.id);
			workflowDocument$1.markStateClean();
		}
		const modalOpen = computed(() => props.open === true);
		function closeDialog() {
			onModalClose();
			modalCloser$1.closeModal(modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		async function saveDestination() {
			if (modalClosed || isSaving.value || unchanged.value || !destination.id || !isFormValid.value) return;
			const submittedParameters = deepCopy(nodeParameters.value);
			const submittedEvents = logStreamingStore.getSelectedEvents(destination.id);
			isSaving.value = true;
			try {
				if (!await logStreamingStore.saveDestination(submittedParameters)) return;
				callEventBus("destinationWasSaved", destination.id);
				if (!modalClosed) {
					hasOnceBeenSaved.value = true;
					testMessageSent.value = false;
					unchanged.value = (0, import_isEqual.default)(nodeParameters.value, submittedParameters) && (0, import_isEqual.default)(logStreamingStore.getSelectedEvents(destination.id), submittedEvents);
					if (unchanged.value) workflowDocument$1.markStateClean();
				}
				const destinationType = (submittedParameters.__type && typeof submittedParameters.__type !== "object" ? `${submittedParameters.__type}` : "unknown").replace("$MessageEventBusDestination", "").toLowerCase();
				telemetry.track("User updated log streaming destination", {
					instance_id: useRootStore().instanceId,
					destination_type: destinationType,
					is_complete: isDestinationComplete(submittedParameters),
					is_active: submittedParameters.enabled
				});
			} catch (error) {
				const ownsStoreItem = toRaw(logStreamingStore.items[destination.id]?.destination) === toRaw(nodeParameters.value);
				if (modalClosed && !hasOnceBeenSaved.value && ownsStoreItem) logStreamingStore.removeDestination(destination.id);
				showError(error, i18n.baseText("settings.log-streaming.destinationSave.error"));
			} finally {
				isSaving.value = false;
			}
		}
		function callEventBus(event, data) {
			if (eventBus) eventBus.emit(event, data);
		}
		const defNameRef = useTemplateRef("defNameRef");
		const { width } = useElementSize(defNameRef);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: isTypeAbstract.value ? "medium" : "2xlarge",
				"container-class": isTypeAbstract.value ? void 0 : _ctx.$style.settingsDialog,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [loading.value ? (openBlock(), createBlock(unref(DialogBody_default), { key: 0 }, {
					default: withCtx(() => [createVNode(unref(N8nSpinner_default))]),
					_: 1
				})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(DialogHeader_default), { class: normalizeClass(isTypeAbstract.value ? void 0 : _ctx.$style.dialogHeader) }, {
					default: withCtx(() => [isTypeAbstract.value ? (openBlock(), createBlock(unref(DialogTitle_default), { key: 0 }, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Add new destination", -1)])]),
						_: 1
					})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("div", {
						ref_key: "defNameRef",
						ref: defNameRef,
						class: normalizeClass(_ctx.$style.destinationInfo)
					}, [createVNode(unref(DialogTitle_default), { "as-child": "" }, {
						default: withCtx(() => [createVNode(unref(N8nInlineTextEdit_default), {
							"max-width": unref(width) - 10,
							"data-test-id": "subtitle-showing-type",
							"model-value": headerLabel.value,
							"onUpdate:modelValue": onLabelChange
						}, null, 8, ["max-width", "model-value"])]),
						_: 1
					}), createVNode(unref(N8nText_default), {
						size: "small",
						tag: "p",
						color: "text-light",
						class: normalizeClass(_ctx.$style.typeName)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(typeLabelName.value)), 1)]),
						_: 1
					}, 8, ["class"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.destinationActions) }, [nodeParameters.value && hasOnceBeenSaved.value && unchanged.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "outline",
						icon: testMessageSent.value ? testMessageResult.value ? "check" : "triangle-alert" : void 0,
						title: testMessageSent.value && testMessageResult.value ? "Event sent and returned OK" : "Event returned with error",
						label: "Send Test-Event",
						disabled: !hasOnceBeenSaved.value || !unchanged.value,
						"data-test-id": "destination-test-button",
						onClick: sendTestEvent
					}, null, 8, [
						"icon",
						"title",
						"disabled"
					])) : createCommentVNode("", true), canManageLogStreaming.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [nodeParameters.value && hasOnceBeenSaved.value ? (openBlock(), createBlock(unref(N8nIconButton_default), {
						key: 0,
						variant: "outline",
						title: unref(i18n).baseText("settings.log-streaming.delete"),
						icon: "trash-2",
						disabled: isSaving.value,
						loading: isDeleting.value,
						"data-test-id": "destination-delete-button",
						onClick: removeThis
					}, null, 8, [
						"title",
						"disabled",
						"loading"
					])) : createCommentVNode("", true), SaveButton.value ? (openBlock(), createBlock(resolveDynamicComponent(SaveButton.value), {
						key: 1,
						saved: unchanged.value && hasOnceBeenSaved.value,
						"is-saving": isSaving.value,
						disabled: unchanged.value || !isFormValid.value,
						"saving-label": unref(i18n).baseText("settings.log-streaming.saving"),
						"data-test-id": "destination-save-button",
						onClick: saveDestination
					}, null, 8, [
						"saved",
						"is-saving",
						"disabled",
						"saving-label"
					])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)], 2)], 64))]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogBody_default), { class: normalizeClass(isTypeAbstract.value ? void 0 : _ctx.$style.body) }, {
					default: withCtx(() => [isTypeAbstract.value ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nInputLabel_default), {
						class: normalizeClass(_ctx.$style.typeSelector),
						label: unref(i18n).baseText("settings.log-streaming.selecttype"),
						"tooltip-text": unref(i18n).baseText("settings.log-streaming.selecttypehint"),
						bold: false,
						size: "medium",
						underline: false
					}, {
						default: withCtx(() => [createVNode(unref(N8nSelect_default), {
							ref: "typeSelectRef",
							"model-value": typeSelectValue.value,
							placeholder: typeSelectPlaceholder.value,
							"data-test-id": "select-destination-type",
							name: "name",
							"onUpdate:modelValue": onTypeSelectInput
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(typeSelectOptions.value || [], (option) => {
								return openBlock(), createBlock(unref(N8nOption_default), {
									key: option.value,
									value: option.value,
									label: unref(i18n).baseText(option.label)
								}, null, 8, ["value", "label"]);
							}), 128))]),
							_: 1
						}, 8, ["model-value", "placeholder"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.continueRow) }, [createVNode(unref(N8nButton_default), {
							size: "large",
							"data-test-id": "select-destination-button",
							disabled: !typeSelectValue.value,
							onClick: onContinueAddClicked
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.log-streaming.continue`)), 1)]),
							_: 1
						}, 8, ["disabled"])], 2)]),
						_: 1
					}, 8, [
						"class",
						"label",
						"tooltip-text"
					])])) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.modalLayout),
						"data-test-id": "destination-modal"
					}, [createBaseVNode("nav", { class: normalizeClass(_ctx.$style.sidebar) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(sidebarItems.value, (item) => {
						return openBlock(), createBlock(unref(N8nMenuItem_default), {
							key: item.id,
							item,
							active: activeTab.value === item.id,
							onClick: () => onTabSelect(item.id)
						}, null, 8, [
							"item",
							"active",
							"onClick"
						]);
					}), 128))], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.contentArea) }, [activeTab.value === "settings" ? (openBlock(), createElementBlock("div", _hoisted_2, [isTypeWebhook.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [ParameterInputList.value ? (openBlock(), createBlock(resolveDynamicComponent(ParameterInputList.value), {
						key: 0,
						parameters: webhookDescription.value,
						"hide-delete": true,
						"node-values": nodeParameters.value,
						"is-read-only": !canManageLogStreaming.value,
						path: "",
						onValueChanged: valueChanged
					}, null, 40, [
						"parameters",
						"node-values",
						"is-read-only"
					])) : createCommentVNode("", true)], 64)) : isTypeSyslog.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [ParameterInputList.value ? (openBlock(), createBlock(resolveDynamicComponent(ParameterInputList.value), {
						key: 0,
						parameters: syslogDescription.value,
						"hide-delete": true,
						"node-values": nodeParameters.value,
						"is-read-only": !canManageLogStreaming.value,
						path: "",
						onValueChanged: valueChanged
					}, null, 40, [
						"parameters",
						"node-values",
						"is-read-only"
					])) : createCommentVNode("", true)], 64)) : isTypeSentry.value ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [ParameterInputList.value ? (openBlock(), createBlock(resolveDynamicComponent(ParameterInputList.value), {
						key: 0,
						parameters: sentryDescription.value,
						"hide-delete": true,
						"node-values": nodeParameters.value,
						"is-read-only": !canManageLogStreaming.value,
						path: "",
						onValueChanged: valueChanged
					}, null, 40, [
						"parameters",
						"node-values",
						"is-read-only"
					])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)], 512)) : createCommentVNode("", true), activeTab.value === "events" ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.mainContent)
					}, [createBaseVNode("div", _hoisted_3, [createVNode(unref(N8nInputLabel_default), {
						class: "mb-m mt-m",
						label: unref(i18n).baseText("settings.log-streaming.tab.events.title"),
						bold: true,
						size: "medium",
						underline: false
					}, null, 8, ["label"]), createVNode(EventSelection_default, {
						"destination-id": unref(destination).id,
						readonly: !canManageLogStreaming.value,
						onInput,
						onChange: valueChanged
					}, null, 8, ["destination-id", "readonly"])])], 2)) : createCommentVNode("", true)], 2)], 2))]),
					_: 1
				}, 8, ["class"])], 64))]),
				_: 1
			}, 8, [
				"open",
				"size",
				"container-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	continueRow: "_continueRow_xl8ik_1",
	settingsDialog: "_settingsDialog_xl8ik_7",
	typeSelector: "_typeSelector_xl8ik_20",
	sidebarSwitches: "_sidebarSwitches_xl8ik_24",
	tabbar: "_tabbar_xl8ik_32",
	dialogHeader: "_dialogHeader_xl8ik_36",
	body: "_body_xl8ik_42",
	modalLayout: "_modalLayout_xl8ik_49",
	sidebar: "_sidebar_xl8ik_24",
	contentArea: "_contentArea_xl8ik_68",
	cardTitle: "_cardTitle_xl8ik_74",
	destinationInfo: "_destinationInfo_xl8ik_79",
	typeName: "_typeName_xl8ik_88",
	destinationActions: "_destinationActions_xl8ik_95"
} }]]);
// ../../modules/log-streaming.ee/frontend/src/components/EventDestinationSettingsModalAdapter.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// ../../modules/log-streaming.ee/frontend/src/components/EventDestinationSettingsModalAdapter.vue
var EventDestinationSettingsModalAdapter_default = /* @__PURE__ */ defineComponent({
	__name: "EventDestinationSettingsModalAdapter",
	props: {
		modalName: {},
		open: { type: Boolean },
		data: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(EventDestinationSettingsModal_default, {
				"modal-name": __props.modalName,
				open: __props.open,
				destination: __props.data?.destination,
				"is-new": __props.data?.isNew,
				"event-bus": __props.data?.eventBus
			}, null, 8, [
				"modal-name",
				"open",
				"destination",
				"is-new",
				"event-bus"
			]);
		};
	}
});
export { EventDestinationSettingsModalAdapter_default as default };
