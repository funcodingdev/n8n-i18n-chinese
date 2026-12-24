import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, of as createElementBlock } from "./vendor-DVQduz7e.js";
import { dz as N8nIcon_default, fz as _plugin_vue_export_helper_default } from "./app-f9PnIkQ4.js";
// ../../modules/type-availability-policies/frontend/src/components/ProjectPolicyIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ProjectPolicyIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPolicyIcon",
	props: {
		icon: { default: null },
		size: { default: "medium" }
	},
	setup(__props) {
		const iconSizes = {
			small: "medium",
			medium: "large"
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				class: normalizeClass([_ctx.$style.icon, _ctx.$style[__props.size]]),
				"aria-hidden": "true",
				"data-test-id": "project-policy-icon"
			}, [__props.icon?.type === "emoji" ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.emoji)
			}, toDisplayString(__props.icon.value), 3)) : (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 1,
				icon: __props.icon?.value ?? "layers",
				color: __props.icon?.color ?? "text-base",
				size: iconSizes[__props.size]
			}, null, 8, [
				"icon",
				"color",
				"size"
			]))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	icon: "_icon_g63my_1",
	small: "_small_g63my_8",
	emoji: "_emoji_g63my_12",
	medium: "_medium_g63my_16"
} }]]);
export { ProjectPolicyIcon_default as t };
