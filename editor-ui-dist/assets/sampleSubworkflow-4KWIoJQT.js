import { IT as useRootStore, Rx as DEFAULT_NEW_WORKFLOW_NAME, Yr as SAMPLE_SUBWORKFLOW_WORKFLOW, hx as getNewWorkflowData, pp as useWorkflowsStore } from "./app-l3tm443v.js";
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
