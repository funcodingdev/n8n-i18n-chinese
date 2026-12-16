import { Cf as openBlock, Df as resolveComponent, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { lF as BaseLayout_default, pd as usePushConnectionStore } from "./app-CZfoQdN6.js";
// src/app/layouts/AgentChatLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/layouts/AgentChatLayout.vue
var AgentChatLayout_default = /* @__PURE__ */ defineComponent({
	__name: "AgentChatLayout",
	setup(__props) {
		const pushConnectionStore = usePushConnectionStore();
		onMounted(() => {
			pushConnectionStore.pushConnect();
		});
		onBeforeUnmount(() => {
			pushConnectionStore.pushDisconnect();
		});
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, { "data-test-id": "agent-chat-layout" }, {
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 1
			});
		};
	}
});
export { AgentChatLayout_default as default };
