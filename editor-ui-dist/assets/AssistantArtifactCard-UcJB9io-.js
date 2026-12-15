import { Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Nd as computed, Ud as defineComponent, Yd as inject, sf as openBlock } from "./vendor-BmMVt6si.js";
import { n as formatArtifactMetadata, r as ASSISTANT_ARTIFACT_CARDS, t as ArtifactCard_default, v as useArtifactThread } from "./ArtifactCard-D1Y6_iQK.js";
// src/features/ai/instanceAi/assistantAgent/AssistantArtifactCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/ai/instanceAi/assistantAgent/AssistantArtifactCard.vue
var AssistantArtifactCard_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantArtifactCard",
	props: { toolCall: {} },
	setup(__props) {
		const props = __props;
		const thread = useArtifactThread();
		const cards = inject(ASSISTANT_ARTIFACT_CARDS, void 0);
		const artifact = computed(() => cards?.value.get(props.toolCall.toolCallId));
		const entry = computed(() => artifact.value ? thread.producedArtifacts.get(artifact.value.resourceId) : void 0);
		const metadata = computed(() => formatArtifactMetadata(props.toolCall.endTime === void 0 ? void 0 : new Date(props.toolCall.endTime).toISOString()));
		return (_ctx, _cache) => {
			return artifact.value ? (openBlock(), createBlock(ArtifactCard_default, {
				key: 0,
				type: artifact.value.type,
				name: entry.value?.name ?? artifact.value.name,
				"resource-id": artifact.value.resourceId,
				"project-id": artifact.value.projectId,
				archived: entry.value?.archived,
				metadata: metadata.value
			}, null, 8, [
				"type",
				"name",
				"resource-id",
				"project-id",
				"archived",
				"metadata"
			])) : createCommentVNode("", true);
		};
	}
});
export { AssistantArtifactCard_default as default };
