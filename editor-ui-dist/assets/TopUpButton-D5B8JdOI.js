import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, lf as createTextVNode, of as createElementBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { fz as _plugin_vue_export_helper_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
// src/experiments/gatewayCreditsTopUpNudges/components/TopUpButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var TopUpButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TopUpButton",
	props: { size: { default: "small" } },
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("button", {
				type: "button",
				class: normalizeClass(_ctx.$style.topUp)
			}, [createVNode(unref(N8nText_default), { size: __props.size }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("aiGateway.topUpNudge.topUp")), 1)]),
				_: 1
			}, 8, ["size"])], 2);
		};
	}
}), [["__cssModules", { "$style": { topUp: "_topUp_1pm0y_1" } }]]);
export { TopUpButton_default as t };
