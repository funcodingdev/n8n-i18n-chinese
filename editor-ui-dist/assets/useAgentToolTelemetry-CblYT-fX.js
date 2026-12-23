import { Qf as init_reactivity_esm_bundler, Wo as useRouter, _f as init_runtime_core_esm_bundler, nf as computed, op as ref, pp as toValue } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, CD as useToast, Cr as SAMPLE_SUBWORKFLOW_TRIGGER_ID, OC as TELEMETRY_EVENT, OD as useTelemetry, UM as getResourcePermissions, Y_ as useProjectsStore, nv as useSourceControlStore, wD as VIEWS, xz as useI18n } from "./app-B14ub3uy.js";
import { t as createSampleSubworkflowInProject } from "./sampleSubworkflow-NTp6yBw2.js";
// src/features/agents/composables/useCanCreateAgentWorkflow.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** Whether the user can create a workflow in the project from an agent form. */
function useCanCreateAgentWorkflow(projectId) {
	const projectsStore = useProjectsStore();
	const usersStore = useUsersStore();
	const sourceControlStore = useSourceControlStore();
	return computed(() => {
		const id = toValue(projectId);
		if (!id || sourceControlStore.preferences.branchReadOnly) return false;
		const projectScopes = projectsStore.myProjects.find((project) => project.id === id)?.scopes;
		const projectPermission = getResourcePermissions(projectScopes).workflow.create;
		const globalPermission = getResourcePermissions(usersStore.currentUser?.globalScopes).workflow.create;
		return Boolean(globalPermission ?? projectPermission);
	});
}
// src/features/agents/composables/useCreateAgentSampleWorkflow.ts
init_reactivity_esm_bundler();
/**
* Creates the sample sub-workflow in a project and opens it in a new tab at the
* trigger node. The agent forms share this flow, so a workflow created from the
* tool picker or from a guardrail check dropdown behaves the same.
*/
function useCreateAgentSampleWorkflow() {
	const router = useRouter();
	const i18n = useI18n();
	const toast = useToast();
	const isCreating = ref(false);
	/**
	* Runs `onCreated` after the workflow exists and before its tab opens. Returns
	* the workflow, or `undefined` after showing an error toast.
	*/
	async function createAndOpenWorkflow(projectId, onCreated) {
		isCreating.value = true;
		const tab = window.open("", "_blank");
		try {
			const workflow = await createSampleSubworkflowInProject(projectId);
			onCreated?.(workflow);
			const { href } = router.resolve({
				name: VIEWS.WORKFLOW,
				params: {
					workflowId: workflow.id,
					nodeId: SAMPLE_SUBWORKFLOW_TRIGGER_ID
				}
			});
			if (tab) {
				tab.opener = null;
				tab.location.href = href;
			} else window.open(href, "_blank");
			return workflow;
		} catch (error) {
			tab?.close();
			toast.showError(error, i18n.baseText("agents.tools.workflow.createFailed.title"), { message: i18n.baseText("agents.tools.workflow.createFailed.message") });
			return;
		} finally {
			isCreating.value = false;
		}
	}
	return {
		isCreating,
		createAndOpenWorkflow
	};
}
// src/features/agents/composables/useAgentToolTelemetry.ts
init_reactivity_esm_bundler();
/** Send stable node and custom-tool identifiers. */
function identityProps(ref) {
	if (ref.type === "node") return { node_type: ref.node?.nodeType };
	if (ref.type === "workflow") return {};
	return { custom_id: ref.id };
}
function useAgentToolTelemetry(agentId) {
	const telemetry = useTelemetry();
	function agentProps() {
		const resolvedAgentId = toValue(agentId);
		return resolvedAgentId ? { agent_id: resolvedAgentId } : {};
	}
	/** Fired when the user clicks Connect on an Available row — a new-ref flow begins. */
	function trackAddStarted(toolType) {
		telemetry.track(TELEMETRY_EVENT.AGENTS.USER_STARTED_ADDING_AGENT_TOOL, {
			tool_type: toolType,
			source: "manual",
			...agentProps()
		});
	}
	/** Fired when an existing tool's config is saved. */
	function trackEdited(ref) {
		telemetry.track(TELEMETRY_EVENT.AGENTS.USER_EDITED_AGENT_TOOL, {
			tool_type: ref.type,
			...identityProps(ref),
			...agentProps()
		});
	}
	/** Fired when the user creates a workflow from a workflow guardrail's Check workflow dropdown. */
	function trackGuardrailCheckWorkflowCreated(workflowId) {
		telemetry.track(TELEMETRY_EVENT.AGENTS.USER_CREATED_GUARDRAIL_CHECK_WORKFLOW, {
			workflow_id: workflowId,
			...agentProps()
		});
	}
	return {
		trackAddStarted,
		trackEdited,
		trackGuardrailCheckWorkflowCreated
	};
}
export { useCreateAgentSampleWorkflow as n, useCanCreateAgentWorkflow as r, useAgentToolTelemetry as t };
