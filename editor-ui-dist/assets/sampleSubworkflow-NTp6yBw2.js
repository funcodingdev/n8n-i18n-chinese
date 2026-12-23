import { AC as DEFAULT_NEW_WORKFLOW_NAME, ND as useRootStore, Om as useWorkflowsStore, cC as getNewWorkflowData, wr as SAMPLE_SUBWORKFLOW_WORKFLOW } from "./app-B14ub3uy.js";
// src/app/utils/sampleSubworkflow.ts
/**
* Creates an unpublished workflow from the sample sub-workflow in the project. The server picks
* the next free default name, the same way as for a new workflow in the editor.
*/
async function createSampleSubworkflowInProject(projectId) {
	const { name } = await getNewWorkflowData(useRootStore().restApiContext, DEFAULT_NEW_WORKFLOW_NAME, projectId);
	return await useWorkflowsStore().createNewWorkflow({
		...SAMPLE_SUBWORKFLOW_WORKFLOW,
		name,
		projectId
	});
}
export { createSampleSubworkflowInProject as t };
