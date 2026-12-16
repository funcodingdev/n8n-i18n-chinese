import { $f as ref, Gf as init_reactivity_esm_bundler, op as toValue } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, PE as useToast, ca as useAgentPermissions, gR as useI18n } from "./app-CZfoQdN6.js";
import { O as stopSession } from "./session-timeline.utils-inV9Q87L.js";
// src/features/agents/composables/useAgentSessionStop.ts
init_reactivity_esm_bundler();
function useAgentSessionStop(projectId, agentId) {
	const rootStore = useRootStore();
	const toast = useToast();
	const i18n = useI18n();
	const { canExecute } = useAgentPermissions(projectId);
	const stoppingSessionIds = ref(/* @__PURE__ */ new Set());
	async function stop(threadId, targetAgentId = toValue(agentId)) {
		if (!canExecute.value || stoppingSessionIds.value.has(threadId)) return false;
		stoppingSessionIds.value.add(threadId);
		try {
			await stopSession(rootStore.restApiContext, toValue(projectId), targetAgentId, threadId);
			return true;
		} catch (error) {
			toast.showError(error, i18n.baseText("agentSessions.showError.stop"));
			return false;
		} finally {
			stoppingSessionIds.value.delete(threadId);
		}
	}
	return {
		canStop: canExecute,
		stoppingSessionIds,
		stop
	};
}
export { useAgentSessionStop as t };
