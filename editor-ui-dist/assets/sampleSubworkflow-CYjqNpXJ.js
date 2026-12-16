import { $p as useWorkflowsStore, GE as useRootStore, GS as DEFAULT_NEW_WORKFLOW_NAME, SS as getNewWorkflowData, ni as SAMPLE_SUBWORKFLOW_WORKFLOW } from "./app-CZfoQdN6.js";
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
