import { Af as openBlock, Df as onMounted, Kf as withCtx, Pf as resolveComponent, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { Rd as usePushConnectionStore, uI as BaseLayout_default } from "./app-f9PnIkQ4.js";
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
