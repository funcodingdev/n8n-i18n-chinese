import { $d as createElementBlock, Cf as openBlock, Gf as init_reactivity_esm_bundler, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { jL as N8nLoading_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// src/app/components/layouts/ResourcesListSkeleton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/app/components/layouts/ResourcesListSkeleton.vue
var ResourcesListSkeleton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ResourcesListSkeleton",
	props: {
		rows: { default: 25 },
		immediate: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(["resource-list-loading", { "resource-list-loading-instant": __props.immediate }]) }, [createVNode(unref(N8nLoading_default), {
				rows: __props.rows,
				"shrink-last": false
			}, null, 8, ["rows"])], 2);
		};
	}
}), [["__scopeId", "data-v-3de8f587"]]);
export { ResourcesListSkeleton_default as t };
