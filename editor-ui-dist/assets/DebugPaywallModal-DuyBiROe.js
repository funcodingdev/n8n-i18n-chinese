import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, rf as createBaseVNode, uf as createVNode, xf as mergeProps } from "./vendor-DVQduz7e.js";
import { CI as Dialog_default, ZL as N8nLink_default, bI as DialogFooter_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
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
