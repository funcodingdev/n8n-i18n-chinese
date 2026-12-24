import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, op as ref, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CI as Dialog_default, Dk as PROVIDER_CREDENTIAL_TYPE_MAP, Qf as CHAT_MODEL_BY_ID_SELECTOR_MODAL_KEY, TI as DialogHeader_default, bI as DialogFooter_default, fz as _plugin_vue_export_helper_default, kd as CredentialIcon_default, lp as providerDisplayNames, lz as N8nButton_default, qL as N8nFormInput_default, sz as N8nText_default, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
// src/features/ai/chatHub/components/ModelByIdSelectorModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ModelByIdSelectorModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ModelByIdSelectorModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const modelId = ref(props.data.initialValue);
		const inputRef = ref(null);
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[CHAT_MODEL_BY_ID_SELECTOR_MODAL_KEY]?.open === true);
		onMounted(() => {
			setTimeout(() => {
				inputRef.value?.inputRef?.select();
				inputRef.value?.inputRef?.focus();
			});
		});
		async function closeDialog() {
			uiStore.closeModal(CHAT_MODEL_BY_ID_SELECTOR_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		function onConfirm() {
			if (modelId.value) {
				props.data.onSelect(props.data.provider, modelId.value);
				closeDialog();
			}
		}
		function onCancel() {
			closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				stacked: __props.data.stacked,
				"container-class": _ctx.$style.dialog,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(CredentialIcon_default, {
							"credential-type-name": unref(PROVIDER_CREDENTIAL_TYPE_MAP)[__props.data.provider],
							size: 24,
							class: normalizeClass(_ctx.$style.icon)
						}, null, 8, ["credential-type-name", "class"]), createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatHub.models.byIdSelector.title", { interpolate: { provider: unref(providerDisplayNames)[__props.data.provider] } })), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.content) }, {
						default: withCtx(() => [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatHub.models.byIdSelector.choose")), 1)]),
							_: 1
						}), createVNode(unref(N8nFormInput_default), {
							ref_key: "inputRef",
							ref: inputRef,
							modelValue: modelId.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelId.value = $event),
							name: "model",
							label: "",
							"max-length": "64",
							"focus-initially": "",
							onEnter: onConfirm
						}, null, 8, ["modelValue"])]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							onClick: onCancel
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatHub.models.byIdSelector.cancel")), 1)]),
							_: 1
						}), createVNode(unref(N8nButton_default), {
							variant: "solid",
							disabled: !modelId.value,
							onClick: onConfirm
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatHub.models.byIdSelector.confirm")), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, [
				"open",
				"stacked",
				"container-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_19sp2_1",
	icon: "_icon_19sp2_5"
} }]]);
export { ModelByIdSelectorModal_default as default };
