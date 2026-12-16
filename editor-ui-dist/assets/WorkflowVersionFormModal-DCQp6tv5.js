import { $f as ref, Cf as openBlock, Ff as useTemplateRef, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Lf as watch, Wd as withModifiers, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, hf as nextTick, mf as mergeProps, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { SF as Dialog_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
import { t as generateVersionLabelFromId } from "./useWorkflowVersionLabel-D2nTI8Tf.js";
import { t as WorkflowVersionForm_default } from "./WorkflowVersionForm-B9_0wuS6.js";
import "./utils-BfIzVgWB.js";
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
