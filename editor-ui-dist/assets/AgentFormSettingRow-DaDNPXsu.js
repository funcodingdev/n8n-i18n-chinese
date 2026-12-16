import { $d as createElementBlock, Cf as openBlock, Ef as renderSlot, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, jp as normalizeStyle, kf as resolveDynamicComponent, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { nR as N8nText_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// src/features/agents/components/AgentFormSettingRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["data-layout"];
var AgentFormSettingRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentFormSettingRow",
	props: {
		controlId: {},
		layout: {},
		actionMaxWidth: {},
		title: {},
		description: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass([_ctx.$style.row, { [_ctx.$style.vertical]: __props.layout === "vertical" }]),
				"data-layout": __props.layout
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.info) }, [(openBlock(), createBlock(resolveDynamicComponent(__props.controlId ? "label" : "span"), { for: __props.controlId }, {
				default: withCtx(() => [createVNode(unref(N8nText_default), {
					size: "medium",
					color: "text-dark",
					bold: "",
					class: normalizeClass(_ctx.$style.label)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["for"])), __props.description ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				size: "small",
				class: normalizeClass(_ctx.$style.description)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true)], 2), createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.action),
				style: normalizeStyle({ maxWidth: __props.layout === "vertical" ? void 0 : __props.actionMaxWidth })
			}, [renderSlot(_ctx.$slots, "default")], 6)], 10, _hoisted_1);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_cq2n0_1",
	vertical: "_vertical_cq2n0_8",
	action: "_action_cq2n0_13",
	info: "_info_cq2n0_17",
	label: "_label_cq2n0_24",
	description: "_description_cq2n0_28"
} }]]);
export { AgentFormSettingRow_default as t };
