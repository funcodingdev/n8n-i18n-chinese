import { Af as openBlock, Kf as withCtx, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Wf as watch, Zd as withModifiers, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, nf as computed, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CI as Dialog_default, bI as DialogFooter_default, lz as N8nButton_default, qL as N8nFormInput_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { t as useFolders } from "./useFolders-BD8HRLML.js";
// src/features/core/folders/components/CreateFolderModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var FORM_ID = "create-folder-form";
// src/features/core/folders/components/CreateFolderModal.vue
var CreateFolderModal_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "CreateFolderModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const { validateFolderName } = useFolders();
		const folderName = ref("");
		const isNameValid = ref(false);
		const isSubmitting = ref(false);
		const showNameError = ref(false);
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const title = computed(() => i18n.baseText("folders.add.to.parent.message", { interpolate: { parent: props.data.parentName ?? "" } }));
		const folderNameValidator = { validate: (value) => {
			if (typeof value !== "string") return false;
			const result = validateFolderName(value);
			return result === true ? false : { message: result };
		} };
		watch(folderName, () => {
			showNameError.value = true;
		});
		function onNameBlur() {
			if (folderName.value) showNameError.value = true;
		}
		async function onCreate() {
			showNameError.value = true;
			if (!isNameValid.value || isSubmitting.value) return;
			isSubmitting.value = true;
			try {
				await props.data.onConfirm?.(folderName.value);
				uiStore.closeModal(props.modalName);
			} finally {
				isSubmitting.value = false;
			}
		}
		function onCancel() {
			if (isSubmitting.value) return;
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) onCancel();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: title.value,
				"close-on-escape": !isSubmitting.value,
				"close-on-overlay-click": !isSubmitting.value,
				"show-close-button": !isSubmitting.value,
				"data-test-id": "create-folder-modal",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("form", {
						id: FORM_ID,
						onSubmit: withModifiers(onCreate, ["prevent"])
					}, [createVNode(unref(N8nFormInput_default), {
						modelValue: folderName.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => folderName.value = $event),
						name: "folderName",
						label: unref(i18n).baseText("generic.name"),
						"validate-on-blur": false,
						"show-validation-warnings": showNameError.value,
						validators: { VALID_FOLDER_NAME: folderNameValidator },
						"validation-rules": [{ name: "VALID_FOLDER_NAME" }],
						"data-test-id": "create-folder-name-input",
						onBlur: onNameBlur,
						onEnter: onCreate,
						onValidate: _cache[1] || (_cache[1] = ($event) => isNameValid.value = $event)
					}, null, 8, [
						"modelValue",
						"label",
						"show-validation-warnings",
						"validators"
					])], 32)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						type: "button",
						variant: "outline",
						label: unref(i18n).baseText("generic.cancel"),
						disabled: isSubmitting.value,
						"data-test-id": "create-folder-cancel",
						onClick: onCancel
					}, null, 8, ["label", "disabled"]), createVNode(unref(N8nButton_default), {
						type: "submit",
						form: FORM_ID,
						label: unref(i18n).baseText("generic.create"),
						disabled: !isNameValid.value,
						loading: isSubmitting.value,
						"data-test-id": "create-folder-confirm"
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
				"close-on-escape",
				"close-on-overlay-click",
				"show-close-button"
			]);
		};
	}
});
export { CreateFolderModal_default as default };
