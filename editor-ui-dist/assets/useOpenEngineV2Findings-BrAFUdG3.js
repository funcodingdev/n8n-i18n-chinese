import { IE as VIEWS, vd as useEngineV2FindingsDialog } from "./app-CZfoQdN6.js";
import { Lo as useRoute, Ro as useRouter } from "./vendor-CJkLxfgM.js";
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
