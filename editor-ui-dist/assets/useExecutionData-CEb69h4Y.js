import { Vm as injectWorkflowExecutionStateStore } from "./app-B14ub3uy.js";
import { _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
// src/features/execution/executions/composables/useExecutionData.ts
init_runtime_core_esm_bundler();
function useExecutionData({ node }) {
	const workflowExecutionStateStore = injectWorkflowExecutionStateStore();
	const workflowExecution = computed(() => workflowExecutionStateStore.value.activeExecution);
	const workflowRunData = computed(() => workflowExecutionStateStore.value.activeExecutionRunData);
	const nodeRunData = computed(() => node.value ? workflowRunData.value?.[node.value.name] ?? null : null);
	return {
		workflowExecution,
		workflowRunData,
		nodeRunData,
		hasNodeRun: computed(() => nodeRunData.value !== null)
	};
}
export { useExecutionData as t };
