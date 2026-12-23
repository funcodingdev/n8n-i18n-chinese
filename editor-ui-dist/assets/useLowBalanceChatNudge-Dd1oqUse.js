import { _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
import { MD as useSettingsStore, ND as useRootStore, i_ as useAiGatewayStore, lC as getWorkflow } from "./app-B14ub3uy.js";
import { n as estimateRunsLeft, r as useRunsOnGatewayCredits, t as useWorkflowRunCosts } from "./useWorkflowRunCosts-CeVeY5n3.js";
import { n as getBalanceLevel, r as useGatewayCreditsTopUpNudgesStore } from "./balance-OoyrNWpE.js";
// src/experiments/gatewayCreditsTopUpNudges/composables/useLowBalanceChatNudge.ts
init_runtime_core_esm_bundler();
/**
* Shows a low-balance card in a chat after a reply. The card shows once per
* chat and stays until the user dismisses it or opens another chat.
*/
function useLowBalanceChatNudge(placement, options = {}) {
	const { includeEmpty = true, currentChatKey } = options;
	const settingsStore = useSettingsStore();
	const rootStore = useRootStore();
	const aiGatewayStore = useAiGatewayStore();
	const experimentStore = useGatewayCreditsTopUpNudgesStore();
	const { fetchRunCosts } = useWorkflowRunCosts();
	const { runsOnGatewayCredits } = useRunsOnGatewayCredits();
	const nudge = computed(() => {
		const stored = experimentStore.chatNudges[placement];
		if (!stored || currentChatKey && stored.chatKey !== currentChatKey()) return void 0;
		return {
			level: stored.level,
			balance: stored.balance,
			runsLeft: stored.runsLeft
		};
	});
	const usesCreditsByWorkflow = /* @__PURE__ */ new Map();
	async function workflowUsesGatewayCredits(workflowId) {
		const known = usesCreditsByWorkflow.get(workflowId);
		if (known !== void 0) return known;
		try {
			const workflow = await getWorkflow(rootStore.restApiContext, workflowId);
			const usesCredits = runsOnGatewayCredits(workflow.nodes);
			usesCreditsByWorkflow.set(workflowId, usesCredits);
			return usesCredits;
		} catch {
			return false;
		}
	}
	/**
	* Call when a reply ends. Set `refreshWallet` to false when the caller already did.
	* Returns true when the card shows.
	*/
	async function checkAfterReply(reply, { refreshWallet = true } = {}) {
		if (!settingsStore.isAiGatewayEnabled || !experimentStore.isInExperiment) return false;
		if (reply.usesGatewayCredits === false) return false;
		if (experimentStore.isChatNudgeClaimed(placement, reply.chatKey)) return false;
		if (reply.usesGatewayCredits === void 0) {
			if (!reply.workflowId || !await workflowUsesGatewayCredits(reply.workflowId)) return false;
		}
		if (refreshWallet) await aiGatewayStore.fetchWallet({ force: true });
		const { balance } = aiGatewayStore;
		const level = getBalanceLevel(balance);
		if (balance === void 0 || level === void 0 || level === "ok") return false;
		if (level === "empty" && !includeEmpty) return false;
		if (!experimentStore.claimChatNudge(placement, reply.chatKey)) return false;
		experimentStore.trackExposure(placement);
		if (!experimentStore.shouldShowNudges) return false;
		const averageRunCost = reply.workflowId && level === "low" ? (await fetchRunCosts({ workflowId: reply.workflowId })).averageRunCost : void 0;
		if (currentChatKey && currentChatKey() !== reply.chatKey) return false;
		experimentStore.setChatNudge(placement, {
			chatKey: reply.chatKey,
			level,
			balance,
			runsLeft: estimateRunsLeft(balance, averageRunCost)
		});
		return true;
	}
	function dismiss() {
		experimentStore.setChatNudge(placement, void 0);
	}
	return {
		nudge,
		checkAfterReply,
		dismiss
	};
}
export { useLowBalanceChatNudge as t };
