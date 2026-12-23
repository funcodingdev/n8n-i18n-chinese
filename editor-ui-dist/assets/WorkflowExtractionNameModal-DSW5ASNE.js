import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, nf as computed, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, CI as Dialog_default, bI as DialogFooter_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, qL as N8nFormInput_default, vT as WORKFLOW_EXTRACTION_NAME_MODAL_KEY, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as useWorkflowExtraction } from "./useWorkflowExtraction-CJG30anL.js";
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
