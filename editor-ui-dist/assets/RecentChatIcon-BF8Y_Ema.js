import { Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ud as defineComponent, kf as init_reactivity_esm_bundler, sf as openBlock } from "./vendor-BmMVt6si.js";
import { TI as N8nIcon_default } from "./app-l3tm443v.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-DQeNDI42.js";
// src/features/agents/n8nChatPage/components/RecentChatIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/n8nChatPage/components/RecentChatIcon.vue
var RecentChatIcon_default = /* @__PURE__ */ defineComponent({
	__name: "RecentChatIcon",
	props: {
		item: { default: void 0 },
		size: { default: 16 }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.item?.kind === "assistant" || __props.item?.kind === "assistant-agent" ? (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 0,
				icon: "n8n-assistant",
				size: __props.size
			}, null, 8, ["size"])) : __props.item?.kind === "agent" ? (openBlock(), createBlock(AgentPersonalisationIcon_default, {
				key: 1,
				personalisation: __props.item.thread.agent.personalisation,
				size: __props.size
			}, null, 8, ["personalisation", "size"])) : createCommentVNode("", true);
		};
	}
});
export { RecentChatIcon_default as t };
