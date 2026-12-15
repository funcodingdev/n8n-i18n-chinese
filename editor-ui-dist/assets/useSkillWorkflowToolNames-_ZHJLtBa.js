import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { t as require_chunk } from "./chunk-BIkFJ-84.js";
import { Jd as init_runtime_core_esm_bundler, Lf as ref, kf as init_reactivity_esm_bundler, xf as watch } from "./vendor-BmMVt6si.js";
import { Bh as useWorkflowsListStore, kx as usePostHog, tT as WORKFLOWS_IN_SKILLS_EXPERIMENT } from "./app-l3tm443v.js";
// src/features/agents/composables/useSkillWorkflowToolNames.ts
var import_chunk = /* @__PURE__ */ __toESM(require_chunk(), 1);
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
var SKILL_WORKFLOW_TOOL_NAME = /^workflow_([A-Za-z0-9_-]+)$/;
var WORKFLOW_IDS_PER_REQUEST = 50;
var chatWorkflowNames = {
	names: ref(/* @__PURE__ */ new Map()),
	requested: /* @__PURE__ */ new Set()
};
function skillWorkflowIdOfTool(toolName) {
	return SKILL_WORKFLOW_TOOL_NAME.exec(toolName)?.[1];
}
function useWorkflowNameLookup(workflowIds, cache) {
	const posthogStore = usePostHog();
	const workflowsListStore = useWorkflowsListStore();
	async function fetchBatch(ids) {
		try {
			return await workflowsListStore.searchWorkflows({
				ids,
				select: ["id", "name"],
				options: {
					take: ids.length,
					includeScopes: false
				}
			});
		} catch {
			for (const id of ids) cache.requested.delete(id);
			return [];
		}
	}
	async function fetchNames(ids) {
		for (const id of ids) cache.requested.add(id);
		const batches = await Promise.all((0, import_chunk.default)(ids, WORKFLOW_IDS_PER_REQUEST).map(fetchBatch));
		cache.names.value = new Map([...cache.names.value, ...batches.flat().map(({ id, name }) => [id, name])]);
	}
	watch(() => posthogStore.isVariantEnabled(WORKFLOWS_IN_SKILLS_EXPERIMENT.name, WORKFLOWS_IN_SKILLS_EXPERIMENT.variant) ? [...new Set(workflowIds())].filter((id) => !cache.requested.has(id)) : [], (ids) => {
		if (ids.length > 0) fetchNames(ids);
	}, { immediate: true });
	return (workflowId) => cache.names.value.get(workflowId);
}
function useSkillWorkflowNames(workflowIds) {
	return { workflowName: useWorkflowNameLookup(workflowIds, {
		names: ref(/* @__PURE__ */ new Map()),
		requested: /* @__PURE__ */ new Set()
	}) };
}
function useSkillWorkflowToolNames(toolNames) {
	const workflowName = useWorkflowNameLookup(() => toolNames().map(skillWorkflowIdOfTool).filter((id) => id !== void 0), chatWorkflowNames);
	function skillWorkflowName(toolName) {
		const workflowId = skillWorkflowIdOfTool(toolName);
		return workflowId ? workflowName(workflowId) : void 0;
	}
	return { skillWorkflowName };
}
export { useSkillWorkflowToolNames as n, useSkillWorkflowNames as t };
