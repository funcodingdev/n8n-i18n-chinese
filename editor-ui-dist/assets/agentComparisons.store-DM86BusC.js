import { ND as useRootStore, XO as makeRestApiRequest } from "./app-f9PnIkQ4.js";
import { Qf as init_reactivity_esm_bundler, op as ref, vo as defineStore } from "./vendor-DVQduz7e.js";
// src/features/agents/agentComparisons.api.ts
var comparisonsPath = (projectId, agentId) => `/projects/${projectId}/agents/v2/${agentId}/model-comparisons`;
var estimateComparison = async (context, projectId, agentId, input) => {
	return await makeRestApiRequest(context, "POST", `${comparisonsPath(projectId, agentId)}/estimate`, input);
};
var startComparison = async (context, projectId, agentId, input) => {
	return await makeRestApiRequest(context, "POST", comparisonsPath(projectId, agentId), input);
};
var listComparisons = async (context, projectId, agentId) => {
	return await makeRestApiRequest(context, "GET", comparisonsPath(projectId, agentId));
};
var getComparison = async (context, projectId, agentId, comparisonId) => {
	return await makeRestApiRequest(context, "GET", `${comparisonsPath(projectId, agentId)}/${comparisonId}`);
};
var cancelComparison = async (context, projectId, agentId, comparisonId) => {
	return await makeRestApiRequest(context, "POST", `${comparisonsPath(projectId, agentId)}/${comparisonId}/cancel`);
};
var deleteComparison = async (context, projectId, agentId, comparisonId) => {
	return await makeRestApiRequest(context, "DELETE", `${comparisonsPath(projectId, agentId)}/${comparisonId}`);
};
// src/features/agents/agentComparisons.store.ts
init_reactivity_esm_bundler();
/** The model comparisons of the agent that is open: the list, and the reports that were opened. */
var useAgentComparisonsStore = defineStore("agentComparisons", () => {
	const rootStore = useRootStore();
	const summaries = ref([]);
	const reports = ref({});
	async function list(projectId, agentId) {
		summaries.value = await listComparisons(rootStore.restApiContext, projectId, agentId);
	}
	async function load(projectId, agentId, comparisonId) {
		const report = await getComparison(rootStore.restApiContext, projectId, agentId, comparisonId);
		reports.value = {
			...reports.value,
			[comparisonId]: report
		};
		return report;
	}
	async function estimate(projectId, agentId, input) {
		return await estimateComparison(rootStore.restApiContext, projectId, agentId, input);
	}
	async function start(projectId, agentId, input) {
		return await startComparison(rootStore.restApiContext, projectId, agentId, input);
	}
	/** `true` when the server stopped a running job. */
	async function cancel(projectId, agentId, comparisonId) {
		const { cancelled } = await cancelComparison(rootStore.restApiContext, projectId, agentId, comparisonId);
		return cancelled;
	}
	async function remove(projectId, agentId, comparisonId) {
		await deleteComparison(rootStore.restApiContext, projectId, agentId, comparisonId);
		summaries.value = summaries.value.filter((summary) => summary.id !== comparisonId);
		reports.value = Object.fromEntries(Object.entries(reports.value).filter(([id]) => id !== comparisonId));
	}
	return {
		summaries,
		reports,
		list,
		load,
		estimate,
		start,
		cancel,
		remove
	};
});
export { useAgentComparisonsStore as t };
