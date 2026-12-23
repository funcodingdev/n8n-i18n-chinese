import { Af as openBlock, Kf as withCtx, Pf as resolveComponent, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { uI as BaseLayout_default } from "./app-B14ub3uy.js";
import { t as AppSidebar_default } from "./AppSidebar-Csq5ohE0.js";
// src/app/layouts/DefaultLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/layouts/DefaultLayout.vue
var DefaultLayout_default = /* @__PURE__ */ defineComponent({
	__name: "DefaultLayout",
	setup(__props) {
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, {
				sidebar: withCtx(() => [createVNode(AppSidebar_default)]),
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 1
			});
		};
	}
});
export { DefaultLayout_default as default };
