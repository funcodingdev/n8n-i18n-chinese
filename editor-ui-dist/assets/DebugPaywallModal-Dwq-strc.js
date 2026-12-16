import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, mf as mergeProps, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { SF as Dialog_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, nR as N8nText_default, qI as N8nLink_default, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
// src/features/execution/executions/components/DebugPaywallModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var DebugPaywallModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "DebugPaywallModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), mergeProps(_ctx.$attrs, {
				open: modalOpen.value,
				size: "medium",
				header: props.data.title,
				"onUpdate:open": onDialogOpenUpdate
			}), {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [
							createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.debug.paywall.content")) + " ", 1),
							_cache[0] || (_cache[0] = createBaseVNode("br", null, null, -1)),
							_cache[1] || (_cache[1] = createBaseVNode("br", null, null, -1)),
							createTextVNode(" " + toDisplayString(unref(i18n).baseText("executionsList.debug.paywall.subContent")) + " ", 1),
							createVNode(unref(N8nLink_default), {
								to: unref(i18n).baseText("executionsList.debug.paywall.link.url"),
								"new-window": ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.debug.paywall.link.text")), 1)]),
								_: 1
							}, 8, ["to"])
						]),
						_: 1
					})]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), { onClick: props.data.footerButtonAction }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.seePlans")), 1)]),
						_: 1
					}, 8, ["onClick"])], 2)]),
					_: 1
				})]),
				_: 1
			}, 16, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { footer: "_footer_dpaca_1" } }]]);
export { DebugPaywallModal_default as default };
