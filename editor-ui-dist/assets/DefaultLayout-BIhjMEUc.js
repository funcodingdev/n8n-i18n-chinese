import { Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Ud as defineComponent, Vd as createVNode, df as resolveComponent, sf as openBlock } from "./vendor-BmMVt6si.js";
import { ON as BaseLayout_default } from "./app-l3tm443v.js";
import { t as AppSidebar_default } from "./AppSidebar-Bwtneu1Z.js";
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
