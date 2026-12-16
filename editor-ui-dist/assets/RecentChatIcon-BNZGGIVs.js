import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Qd as createCommentVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { la as useCanExecuteAnyAgent, oR as N8nIcon_default, oa as useAgentsInChat, td as useAgentsN8nChatFlag } from "./app-CZfoQdN6.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-B7M9pVBv.js";
// src/features/agents/composables/useAgentsN8nChatAvailable.ts
init_runtime_core_esm_bundler();
/**
* True when the n8n Chat flag is on and this user can execute an agent.
* Variant C stays on here: its entry still reads "New chat".
*/
function useAgentsN8nChatEntry() {
	const isAgentsN8nChatFlag = useAgentsN8nChatFlag();
	const canExecuteAnyAgent = useCanExecuteAnyAgent();
	return computed(() => isAgentsN8nChatFlag.value && canExecuteAnyAgent.value);
}
/**
* True when this user can see agent threads inside Chat.
* Variant C keeps those threads on their own page.
*/
function useAgentsN8nChatAvailable() {
	const agentsInChat = useAgentsInChat();
	const canExecuteAnyAgent = useCanExecuteAnyAgent();
	return computed(() => agentsInChat.value && canExecuteAnyAgent.value);
}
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
export { useAgentsN8nChatAvailable as n, useAgentsN8nChatEntry as r, RecentChatIcon_default as t };
