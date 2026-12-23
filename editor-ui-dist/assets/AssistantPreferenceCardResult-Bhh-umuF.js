import { Af as openBlock, Df as onMounted, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, jf as provide, nf as computed, vf as inject } from "./vendor-DVQduz7e.js";
import { a as toPreferenceCardToolCall, n as PREFERENCE_CARD_HOST, r as ASSISTANT_PREFERENCE_CARDS, t as PreferenceCard_default } from "./PreferenceCard-CioJM8q6.js";
import { wo as ASSISTANT_AGENT_PROJECT_ID } from "./app-B14ub3uy.js";
// src/features/ai/instanceAi/assistantAgent/AssistantPreferenceCardResult.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/ai/instanceAi/assistantAgent/AssistantPreferenceCardResult.vue
var AssistantPreferenceCardResult_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantPreferenceCardResult",
	props: { toolCall: {} },
	setup(__props) {
		const props = __props;
		const cards = inject(ASSISTANT_PREFERENCE_CARDS, null);
		const threadProjectId = inject(ASSISTANT_AGENT_PROJECT_ID, void 0);
		provide(PREFERENCE_CARD_HOST, cards?.host ?? {
			projectId: () => threadProjectId,
			undo: async () => false,
			edit: async () => null
		});
		onMounted(() => {
			cards?.load();
		});
		const toolCall = computed(() => toPreferenceCardToolCall(props.toolCall, cards?.get(props.toolCall.toolCallId)));
		const readOnly = computed(() => !cards?.isLatest(props.toolCall.toolCallId));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(PreferenceCard_default, {
				"tool-call": toolCall.value,
				"run-id": "",
				"read-only": readOnly.value
			}, null, 8, ["tool-call", "read-only"]);
		};
	}
});
export { AssistantPreferenceCardResult_default as default };
