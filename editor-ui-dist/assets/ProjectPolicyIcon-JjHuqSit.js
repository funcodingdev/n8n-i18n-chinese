import { $d as createElementBlock, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { oR as N8nIcon_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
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
