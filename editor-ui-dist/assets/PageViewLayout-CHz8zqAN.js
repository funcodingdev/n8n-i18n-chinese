import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Nf as renderSlot, _f as init_runtime_core_esm_bundler, ff as defineComponent, of as createElementBlock, rf as createBaseVNode } from "./vendor-DVQduz7e.js";
import { fz as _plugin_vue_export_helper_default } from "./app-B14ub3uy.js";
// src/app/components/layouts/PageViewLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var PageViewLayout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PageViewLayout",
	props: { fullWidth: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.wrapper, __props.fullWidth ? _ctx.$style.fullWidth : ""]) }, [renderSlot(_ctx.$slots, "header"), createBaseVNode("main", { class: normalizeClass(_ctx.$style.content) }, [renderSlot(_ctx.$slots, "default")], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_172vb_113",
	fullWidth: "_fullWidth_172vb_129",
	content: "_content_172vb_134"
} }]]);
export { PageViewLayout_default as t };
