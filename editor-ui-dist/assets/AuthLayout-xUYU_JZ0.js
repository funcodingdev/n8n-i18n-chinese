import { Af as openBlock, Kf as withCtx, Pf as resolveComponent, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { uI as BaseLayout_default } from "./app-B14ub3uy.js";
// src/app/layouts/AuthLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/layouts/AuthLayout.vue
var AuthLayout_default = /* @__PURE__ */ defineComponent({
	__name: "AuthLayout",
	setup(__props) {
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, {
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 1
			});
		};
	}
});
export { AuthLayout_default as default };
