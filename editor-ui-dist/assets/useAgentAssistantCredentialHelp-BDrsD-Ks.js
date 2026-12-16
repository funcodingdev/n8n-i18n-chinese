import { Lo as useRoute, Yd as computed, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { jp as useInstanceAiReady } from "./app-CZfoQdN6.js";
import { t as agentsEventBus } from "./agents.eventBus-BzeSoknp.js";
// src/features/agents/composables/useAgentAssistantCredentialHelp.ts
init_runtime_core_esm_bundler();
function useAgentAssistantCredentialHelp() {
	const route = useRoute();
	const ready = useInstanceAiReady();
	const isAgentUi = computed(() => route?.name === "AgentBuilderView" || route?.name === "AgentPreviewView");
	function getCredentialHelp() {
		if (!ready.value || !isAgentUi.value) return void 0;
		const { projectId, agentId } = route.params;
		if (typeof projectId !== "string" || typeof agentId !== "string") return void 0;
		return async (credential) => {
			const request = {
				projectId,
				agentId,
				credential
			};
			agentsEventBus.emit("credentialHelpRequested", request);
			return await request.handle?.() ?? false;
		};
	}
	return {
		isAgentUi,
		getCredentialHelp
	};
}
export { useAgentAssistantCredentialHelp as t };
