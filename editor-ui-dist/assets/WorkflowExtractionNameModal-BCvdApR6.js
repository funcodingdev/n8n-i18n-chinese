import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { Mw as WORKFLOW_EXTRACTION_NAME_MODAL_KEY, PE as useToast, SF as Dialog_default, UI as N8nFormInput_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
import { t as useWorkflowExtraction } from "./useWorkflowExtraction-D2Zm5Z6E.js";
// src/features/workflows/components/WorkflowExtractionNameModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { "data-test-id": "workflowExtractionName-modal" };
var DEFAULT_WORKFLOW_NAME = "My Sub-workflow";
var WorkflowExtractionNameModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WorkflowExtractionNameModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const toast = useToast();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_EXTRACTION_NAME_MODAL_KEY]?.open === true);
		function closeDialog() {
			if (uiStore.modalsById["workflowExtractionName"]?.open !== true) return;
			uiStore.closeModal(WORKFLOW_EXTRACTION_NAME_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const workflowExtraction = useWorkflowExtraction();
		const workflowName = ref(DEFAULT_WORKFLOW_NAME);
		const initiatedExtraction = ref(false);
		const workflowNameOrDefault = computed(() => {
			if (workflowName.value) return workflowName.value;
			return DEFAULT_WORKFLOW_NAME;
		});
		const onSubmit = async () => {
			if (initiatedExtraction.value) return;
			initiatedExtraction.value = true;
			const { selection: extractionBoundary, subGraph } = props.data;
			try {
				await workflowExtraction.extractNodesIntoSubworkflow(extractionBoundary, subGraph, workflowNameOrDefault.value);
			} catch (e) {
				toast.showError(e, i18n.baseText("workflowExtraction.error.failure"));
			} finally {
				closeDialog();
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: unref(i18n).baseText("workflowExtraction.modal.description", { adjustToNumber: props.data.subGraph.length }),
				"close-on-overlay-click": false,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(N8nFormInput_default), {
						modelValue: workflowName.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => workflowName.value = $event),
						name: "key",
						label: "",
						"max-length": "128",
						onEnter: onSubmit
					}, null, 8, ["modelValue"])])]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						label: unref(i18n).baseText("generic.cancel"),
						float: "right",
						"data-test-id": "cancel-button",
						onClick: closeDialog
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						label: unref(i18n).baseText("generic.confirm"),
						float: "right",
						disabled: !workflowName.value,
						"data-test-id": "submit-button",
						onClick: onSubmit
					}, null, 8, ["label", "disabled"])], 2)]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_57pni_1",
	footer: "_footer_57pni_5"
} }]]);
export { WorkflowExtractionNameModal_default as default };
