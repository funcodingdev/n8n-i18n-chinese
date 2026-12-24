import { $u as EXECUTION_FAILED_HANDOFF_MESSAGE, ND as useRootStore, OC as TELEMETRY_EVENT, OD as useTelemetry, Qm as deriveHomeProject, Yt as resolveWorkflowThreadProjectId, b_ as useWorkflowsListStore, lC as getWorkflow, tn as useInstanceAiHandoff } from "./app-f9PnIkQ4.js";
// src/features/execution/executions/composables/useFixExecutionWithAssistant.ts
/** Opens the Assistant on a new conversation that asks it to fix a failed execution. */
function useFixExecutionWithAssistant(source) {
	const telemetry = useTelemetry();
	const rootStore = useRootStore();
	const workflowsListStore = useWorkflowsListStore();
	const { startThread, showOpenFailed } = useInstanceAiHandoff();
	async function fixWithAssistant(execution) {
		const { workflowId, workflowName, id: executionId } = execution;
		telemetry.track(TELEMETRY_EVENT.INSTANCE_AI.USER_CLICKED_FIX_WITH_ASSISTANT, {
			source,
			workflow_id: workflowId,
			execution_id: executionId
		});
		const workflow = workflowsListStore.getWorkflowById(workflowId) ?? await getWorkflow(rootStore.restApiContext, workflowId).catch(() => void 0);
		const projectId = workflow && resolveWorkflowThreadProjectId({
			homeProject: deriveHomeProject(workflow),
			sharedWithProjects: workflow.sharedWithProjects
		});
		if (!projectId) {
			showOpenFailed();
			return;
		}
		await startThread(projectId, EXECUTION_FAILED_HANDOFF_MESSAGE, {
			kind: "prefill",
			prefillType: "handoff_execution_error"
		}, {
			source,
			origin: "internal",
			sourceContext: {
				workflowId,
				executionId
			}
		}, [{
			type: "workflow",
			id: workflowId,
			name: workflowName,
			executionId
		}]);
	}
	return { fixWithAssistant };
}
export { useFixExecutionWithAssistant as t };
