import { $d as createElementBlock, Cf as openBlock, Ef as renderSlot, Xd as createBaseVNode, af as defineComponent, gp as init_shared_esm_bundler, kp as normalizeClass, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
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
