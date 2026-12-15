import { Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Nd as computed, Pd as createBaseVNode, Qd as mergeProps, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, TI as N8nIcon_default, gI as N8nTooltip_default } from "./app-l3tm443v.js";
// src/features/resolvers/components/PrivateCredentialIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { key: 0 };
var PrivateCredentialIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "PrivateCredentialIcon",
	props: {
		tooltip: {
			type: Boolean,
			default: true
		},
		tooltipTitle: { default: void 0 },
		tooltipText: { default: void 0 }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const body = computed(() => props.tooltipText ?? i18n.baseText("credentials.private.tooltip"));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), {
				"as-child": "",
				disabled: !__props.tooltip,
				placement: "top"
			}, {
				content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [__props.tooltipTitle ? (openBlock(), createElementBlock("strong", _hoisted_1, toDisplayString(__props.tooltipTitle), 1)) : createCommentVNode("", true), createBaseVNode("span", null, toDisplayString(body.value), 1)], 2)]),
				default: withCtx(() => [createVNode(unref(N8nIcon_default), mergeProps(_ctx.$attrs, {
					"data-test-id": "private-credential-icon",
					icon: "user-round-key"
				}), null, 16)]),
				_: 1
			}, 8, ["disabled"]);
		};
	}
}), [["__cssModules", { "$style": { content: "_content_1jsio_1" } }]]);
export { PrivateCredentialIcon_default as t };
