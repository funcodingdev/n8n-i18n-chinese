import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Lf as ref, Nd as computed, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, if as onMounted, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, DD as PROVIDER_CREDENTIAL_TYPE_MAP, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, JN as DialogTitle_default, Qd as providerDisplayNames, Vd as CHAT_MODEL_BY_ID_SELECTOR_MODAL_KEY, WN as DialogFooter_default, YN as DialogHeader_default, Yv as useUIStore, dF as N8nFormInput_default, qN as Dialog_default, vu as CredentialIcon_default, xI as N8nText_default } from "./app-l3tm443v.js";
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
