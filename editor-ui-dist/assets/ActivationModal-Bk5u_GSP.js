import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Ro as useRouter, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { Aw as WORKFLOW_ACTIVE_MODAL_KEY, Fm as useNodeTypesStore, H_ as getActivatableTriggerNodes, IE as VIEWS, LE as useStorage, Rw as WORKFLOW_SETTINGS_MODAL_KEY, SF as Dialog_default, Vw as LOCAL_STORAGE_ACTIVATION_FLAG, X_ as getTriggerNodeServiceName, YI as Checkbox_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, nR as N8nText_default, pf as useExecutionsStore, sR as _plugin_vue_export_helper_default, wm as injectWorkflowDocumentStore, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
// src/features/workflows/components/ActivationModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ActivationModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ActivationModal",
	setup(__props) {
		const checked = ref(false);
		const executionsStore = useExecutionsStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const nodeTypesStore = useNodeTypesStore();
		const uiStore = useUIStore();
		const router = useRouter();
		const i18n = useI18n();
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_ACTIVE_MODAL_KEY]?.open === true);
		function closeDialog() {
			if (uiStore.modalsById["activation"]?.open !== true) return;
			uiStore.closeModal(WORKFLOW_ACTIVE_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const modalTitle = computed(() => i18n.baseText("activationModal.workflowPublished"));
		const triggerContent = computed(() => {
			const foundTriggers = getActivatableTriggerNodes(workflowDocumentStore.value.workflowTriggerNodes);
			if (!foundTriggers.length) return "";
			if (foundTriggers.length > 1) return i18n.baseText("activationModal.yourTriggersWillNowFire");
			const trigger = foundTriggers[0];
			const triggerNodeType = nodeTypesStore.getNodeType(trigger.type, trigger.typeVersion);
			if (triggerNodeType) {
				if (triggerNodeType.activationMessage) return triggerNodeType.activationMessage;
				const serviceName = getTriggerNodeServiceName(triggerNodeType);
				if (trigger.webhookId) return i18n.baseText("activationModal.yourWorkflowWillNowListenForEvents", { interpolate: { serviceName } });
				else if (triggerNodeType.polling) return i18n.baseText("activationModal.yourWorkflowWillNowRegularlyCheck", { interpolate: { serviceName } });
			}
			return i18n.baseText("activationModal.yourTriggerWillNowFire");
		});
		const showExecutionsList = async () => {
			const activeExecution = executionsStore.activeExecution;
			const currentWorkflow = workflowDocumentStore.value.workflowId;
			if (activeExecution) router.push({
				name: VIEWS.EXECUTION_PREVIEW,
				params: {
					workflowId: currentWorkflow,
					executionId: activeExecution.id
				}
			}).catch(() => {});
			else router.push({
				name: VIEWS.EXECUTION_HOME,
				params: { workflowId: currentWorkflow }
			}).catch(() => {});
			uiStore.closeModal(WORKFLOW_ACTIVE_MODAL_KEY);
		};
		const showSettings = async () => {
			uiStore.openModal(WORKFLOW_SETTINGS_MODAL_KEY);
		};
		const handleCheckboxChange = (checkboxValue) => {
			const boolValue = typeof checkboxValue === "boolean" ? checkboxValue : Boolean(checkboxValue);
			checked.value = boolValue;
			useStorage(LOCAL_STORAGE_ACTIVATION_FLAG).value = boolValue.toString();
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: modalTitle.value,
				"data-test-id": "activation-modal",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(triggerContent.value), 1)]),
						_: 1
					}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.spaced) }, [createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [
							createVNode(unref(N8nText_default), { bold: true }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("activationModal.theseExecutionsWillNotShowUp")), 1)]),
								_: 1
							}),
							createTextVNode(" " + toDisplayString(unref(i18n).baseText("activationModal.butYouCanSeeThem")) + " ", 1),
							createBaseVNode("a", { onClick: showExecutionsList }, toDisplayString(unref(i18n).baseText("activationModal.executionList")), 1),
							createTextVNode(" " + toDisplayString(unref(i18n).baseText("activationModal.ifYouChooseTo")) + " ", 1),
							createBaseVNode("a", { onClick: showSettings }, toDisplayString(unref(i18n).baseText("activationModal.saveExecutions")), 1)
						]),
						_: 1
					})], 2)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), { class: normalizeClass(_ctx.$style.footer) }, {
					default: withCtx(() => [createVNode(unref(Checkbox_default), {
						"model-value": checked.value,
						"onUpdate:modelValue": handleCheckboxChange
					}, {
						label: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.dontShowAgain")), 1)]),
						_: 1
					}, 8, ["model-value"]), createVNode(unref(N8nButton_default), {
						label: unref(i18n).baseText("activationModal.gotIt"),
						onClick: closeDialog
					}, null, 8, ["label"])]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	spaced: "_spaced_oob8r_1",
	footer: "_footer_oob8r_5"
} }]]);
export { ActivationModal_default as default };
