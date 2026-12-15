import { Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Ud as defineComponent, Vd as createVNode, df as resolveComponent, sf as openBlock } from "./vendor-BmMVt6si.js";
import { ON as BaseLayout_default } from "./app-l3tm443v.js";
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
