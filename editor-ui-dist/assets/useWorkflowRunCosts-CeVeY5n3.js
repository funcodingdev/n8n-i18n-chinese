import { ND as useRootStore, c_ as getGatewayUsage, i_ as useAiGatewayStore } from "./app-B14ub3uy.js";
// src/experiments/gatewayCreditsTopUpNudges/composables/useRunsOnGatewayCredits.ts
/** Tells whether a workflow spends Gateway credits when it runs. */
function useRunsOnGatewayCredits() {
	const aiGatewayStore = useAiGatewayStore();
	/** A disabled node does not run, so its Gateway credential does not count. */
	function runsOnGatewayCredits(nodes) {
		return nodes.some((node) => node.disabled !== true && aiGatewayStore.hasGatewayManagedCredential(node));
	}
	return { runsOnGatewayCredits };
}
// src/experiments/gatewayCreditsTopUpNudges/utils/runCosts.ts
/** Sums Gateway usage per execution of one workflow. */
function summarizeRunCosts(entries, { executionId, workflowId }) {
	const costByExecution = /* @__PURE__ */ new Map();
	for (const { cost, metadata } of entries) {
		if (metadata?.workflowId !== workflowId || !metadata.executionId) continue;
		costByExecution.set(metadata.executionId, (costByExecution.get(metadata.executionId) ?? 0) + cost);
	}
	const costs = [...costByExecution.values()];
	const total = costs.reduce((sum, cost) => sum + cost, 0);
	return {
		runCost: executionId === void 0 ? void 0 : costByExecution.get(executionId),
		averageRunCost: costs.length > 0 && total > 0 ? total / costs.length : void 0
	};
}
/** Whole runs that the balance still pays for. 0 when there is no average. */
function estimateRunsLeft(balance, averageRunCost) {
	if (!averageRunCost || balance === void 0 || balance <= 0) return 0;
	return Math.floor(balance / averageRunCost + 1e-9);
}
/** Total Gateway cost of the given executions. Undefined when none has usage. */
function sumExecutionCosts(entries, executionIds) {
	const ids = new Set(executionIds);
	const costs = entries.filter(({ metadata }) => metadata?.executionId && ids.has(metadata.executionId)).map(({ cost }) => cost);
	return costs.length > 0 ? costs.reduce((sum, cost) => sum + cost, 0) : void 0;
}
// src/experiments/gatewayCreditsTopUpNudges/composables/useWorkflowRunCosts.ts
var USAGE_SAMPLE_SIZE = 100;
var EVALUATION_USAGE_PAGE_SIZE = 250;
var EVALUATION_USAGE_MAX_PAGES = 4;
/**
* Reads the recent Gateway usage for the nudges. Each function returns no costs
* when the request fails, because each nudge also works without them.
*/
function useWorkflowRunCosts() {
	const rootStore = useRootStore();
	async function fetchUsageEntries(limit) {
		try {
			return (await getGatewayUsage(rootStore.restApiContext, 0, limit)).entries;
		} catch {
			return [];
		}
	}
	/** Sums the usage per run of the workflow. */
	async function fetchRunCosts(run) {
		return summarizeRunCosts(await fetchUsageEntries(USAGE_SAMPLE_SIZE), run);
	}
	/**
	* Total cost of the executions of one evaluation run. The usage is newest
	* first. Other workflows can use credits during the run, so the next page can
	* hold more of the run while the current page holds any of it. Undefined when
	* the cost is not complete or not known.
	*/
	async function fetchEvaluationRunCost(executionIds) {
		const ids = new Set(executionIds);
		const entries = [];
		let offset = 0;
		try {
			for (let page = 0; page < EVALUATION_USAGE_MAX_PAGES; page++) {
				const { entries: pageEntries, total } = await getGatewayUsage(rootStore.restApiContext, offset, EVALUATION_USAGE_PAGE_SIZE);
				offset += pageEntries.length;
				const oldestRead = entries.at(-1)?.timestamp ?? Number.POSITIVE_INFINITY;
				entries.push(...pageEntries.filter(({ timestamp }) => timestamp < oldestRead));
				if (!pageEntries.some(({ metadata }) => metadata?.executionId !== void 0 && ids.has(metadata.executionId)) || pageEntries.length === 0 || offset >= total) return sumExecutionCosts(entries, executionIds);
			}
		} catch {
			return;
		}
	}
	return {
		fetchRunCosts,
		fetchEvaluationRunCost
	};
}
export { estimateRunsLeft as n, useRunsOnGatewayCredits as r, useWorkflowRunCosts as t };
