import { ND as useRootStore, XO as makeRestApiRequest } from "./app-B14ub3uy.js";
import { Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, nf as computed, op as ref, vo as defineStore } from "./vendor-DVQduz7e.js";
// src/features/agents/agentGoldCases.api.ts
var agentPath = (projectId, agentId) => `/projects/${projectId}/agents/v2/${agentId}`;
var listGoldCases = async (context, projectId, agentId) => {
	return await makeRestApiRequest(context, "GET", `${agentPath(projectId, agentId)}/gold-cases`);
};
/** `empty` removes the gold case of the session. `rejected` is the state after the user removed it. */
var setGoldCaseState = async (context, projectId, agentId, threadId, state) => {
	return await makeRestApiRequest(context, "PUT", `${agentPath(projectId, agentId)}/threads/${threadId}/gold-case`, { state });
};
// src/features/agents/agentGoldCases.store.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The gold cases of the agent that is open. A session without a record is `empty`. The Sessions list
* and the session header read the state of a session here.
*/
var useAgentGoldCasesStore = defineStore("agentGoldCases", () => {
	const rootStore = useRootStore();
	const records = ref([]);
	const loading = ref(false);
	let latestKey = null;
	const stateByThread = computed(() => new Map(records.value.map((record) => [record.threadId, record.state])));
	const goldCases = computed(() => records.value.filter((record) => record.state === "gold"));
	function stateFor(threadId) {
		return stateByThread.value.get(threadId) ?? "empty";
	}
	async function load(projectId, agentId) {
		const key = `${projectId}:${agentId}`;
		latestKey = key;
		loading.value = true;
		try {
			const loaded = await listGoldCases(rootStore.restApiContext, projectId, agentId);
			if (latestKey === key) records.value = loaded;
		} finally {
			if (latestKey === key) loading.value = false;
		}
	}
	function withState(current, threadId, state) {
		const others = current.filter((record) => record.threadId !== threadId);
		if (state === "empty") return others;
		const known = current.find((record) => record.threadId === threadId);
		return [...others, {
			id: "",
			firstUserMessage: "",
			...known,
			threadId,
			state
		}];
	}
	/** Shows the new state at once. The state goes back and the error is thrown when the server refuses. */
	async function setState(projectId, agentId, threadId, state) {
		const before = records.value;
		records.value = withState(before, threadId, state);
		try {
			await setGoldCaseState(rootStore.restApiContext, projectId, agentId, threadId, state);
		} catch (error) {
			records.value = before;
			throw error;
		}
		try {
			await load(projectId, agentId);
		} catch {}
	}
	return {
		records,
		loading,
		goldCases,
		stateFor,
		load,
		setState
	};
});
export { useAgentGoldCasesStore as t };
