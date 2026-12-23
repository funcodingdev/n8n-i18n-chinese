import { Ud as useEngineV2FindingsDialog, wD as VIEWS } from "./app-B14ub3uy.js";
import { Uo as useRoute, Wo as useRouter } from "./vendor-DVQduz7e.js";
// src/app/composables/useOpenEngineV2Findings.ts
/**
* Opens the engine v2 findings of a workflow. The dialog lives on the canvas, because "Go to
* node" needs it, so another tab of the workflow (for example Executions) goes to the editor
* first.
*/
function useOpenEngineV2Findings() {
	const route = useRoute();
	const router = useRouter();
	const findingsDialog = useEngineV2FindingsDialog();
	return async function openEngineV2Findings(workflowId) {
		if (route.meta?.nodeView !== true) {
			const failure = await router.push({
				name: VIEWS.WORKFLOW,
				params: { workflowId }
			});
			const { meta, params } = router.currentRoute.value;
			if (failure || meta.nodeView !== true || params.workflowId !== workflowId) return;
		}
		findingsDialog.open();
	};
}
export { useOpenEngineV2Findings as t };
