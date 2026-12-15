import { Lf as ref, Wf as toValue, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
import { FI as useI18n, IT as useRootStore, Ki as useAgentPermissions, TT as useToast } from "./app-l3tm443v.js";
import { r as stopSession } from "./agentSessions.store-CzvIPU-G.js";
// src/features/agents/composables/useAgentSessionStop.ts
init_reactivity_esm_bundler();
function useAgentSessionStop(projectId, agentId) {
	const rootStore = useRootStore();
	const toast = useToast();
	const i18n = useI18n();
	const { canExecute } = useAgentPermissions(projectId);
	const stoppingSessionIds = ref(/* @__PURE__ */ new Set());
	async function stop(threadId) {
		if (!canExecute.value || stoppingSessionIds.value.has(threadId)) return false;
		stoppingSessionIds.value.add(threadId);
		try {
			await stopSession(rootStore.restApiContext, toValue(projectId), toValue(agentId), threadId);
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
