import { Af as openBlock, Df as onMounted, Hf as useTemplateRef, Kf as withCtx, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Wf as watch, Zd as withModifiers, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, nf as computed, op as ref, rf as createBaseVNode, uf as createVNode, xf as mergeProps } from "./vendor-DVQduz7e.js";
import { CI as Dialog_default, bI as DialogFooter_default, lz as N8nButton_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as generateVersionLabelFromId } from "./useWorkflowVersionLabel-C4bWY0Ov.js";
import { t as WorkflowVersionForm_default } from "./WorkflowVersionForm-DZ4g_MXt.js";
import "./utils-E2OJ9Y2A.js";
// src/features/workflows/workflowHistory/components/WorkflowVersionFormModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_runtime_dom_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["id", "data-test-id"];
// src/features/workflows/workflowHistory/components/WorkflowVersionFormModal.vue
var WorkflowVersionFormModal_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WorkflowVersionFormModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const versionForm = useTemplateRef("versionForm");
		const versionName = ref("");
		const description = ref("");
		const submitting = computed(() => props.data.submitting ?? false);
		function onModalOpened() {
			versionForm.value?.focusInput();
		}
		onMounted(() => {
			if (props.data.versionName) versionName.value = props.data.versionName;
			else if (props.data.versionId) versionName.value = generateVersionLabelFromId(props.data.versionId);
			if (props.data.description) description.value = props.data.description;
		});
		watch(modalOpen, (open) => {
			if (!open) return;
			nextTick(() => {
				nextTick(() => {
					onModalOpened();
				});
			});
		}, { immediate: true });
		const onCancel = () => {
			props.data.eventBus.emit("cancel");
		};
		function closeDialog() {
			if (uiStore.modalsById[props.modalName]?.open !== true) return;
			onCancel();
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const handleSubmit = () => {
			if (versionName.value.trim().length === 0) return;
			props.data.eventBus.emit("submit", {
				versionId: props.data.versionId,
				name: versionName.value,
				description: description.value
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), mergeProps(_ctx.$attrs, {
				open: modalOpen.value,
				size: "medium",
				header: __props.data.modalTitle,
				"onUpdate:open": onDialogOpenUpdate
			}), {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("form", {
						id: `${__props.modalName}-form`,
						"data-test-id": `${__props.modalName}-modal`,
						onSubmit: withModifiers(handleSubmit, ["prevent"])
					}, [createVNode(WorkflowVersionForm_default, {
						ref_key: "versionForm",
						ref: versionForm,
						"version-name": versionName.value,
						"onUpdate:versionName": _cache[0] || (_cache[0] = ($event) => versionName.value = $event),
						description: description.value,
						"onUpdate:description": _cache[1] || (_cache[1] = ($event) => description.value = $event),
						"version-name-test-id": `${__props.modalName}-version-name-input`,
						"description-test-id": `${__props.modalName}-description-input`,
						onSubmit: handleSubmit
					}, null, 8, [
						"version-name",
						"description",
						"version-name-test-id",
						"description-test-id"
					])], 40, _hoisted_1)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						disabled: submitting.value,
						label: unref(i18n).baseText("generic.cancel"),
						"data-test-id": `${__props.modalName}-cancel-button`,
						onClick: closeDialog
					}, null, 8, [
						"disabled",
						"label",
						"data-test-id"
					]), createVNode(unref(N8nButton_default), {
						type: "submit",
						form: `${__props.modalName}-form`,
						loading: submitting.value,
						disabled: versionName.value.trim().length === 0,
						label: __props.data.submitButtonLabel,
						"data-test-id": `${__props.modalName}-submit-button`
					}, null, 8, [
						"form",
						"loading",
						"disabled",
						"label",
						"data-test-id"
					])]),
					_: 1
				})]),
				_: 1
			}, 16, ["open", "header"]);
		};
	}
});
export { WorkflowVersionFormModal_default as default };
