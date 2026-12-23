import { AD as useUsersStore, Co as ASSISTANT_AGENT_ID, Ht as ensurePersonalProjectId, ND as useRootStore, OI as isRecord, Ya as useInstanceAiSettingsStore, cn as UNPUBLISHED_WORKFLOWS_REMINDER_ROUTE_ACTION, ia as useInstanceAiStore, in as UNPUBLISHED_WORKFLOWS_REMINDER_PROMPT_KEYS, ln as UNPUBLISHED_WORKFLOWS_REMINDER_THREADS_STORAGE_KEY, nn as useUnpublishedWorkflowsReminderStore, pd as INSTANCE_AI_THREAD_VIEW, rm as useInstanceAiReady, tn as useInstanceAiHandoff, vc as getSystemAgentThread, wD as VIEWS, xz as useI18n, zp as nodeViewEventBus } from "./app-B14ub3uy.js";
import { Wo as useRouter } from "./vendor-DVQduz7e.js";
// src/experiments/unpublishedWorkflowsReminder/composables/useUnpublishedWorkflowsReminderHandoff.ts
/**
* Opens a ready workflow on the canvas with the publish modal open. Other statuses open
* n8n Assistant on the workflow, or the editor when the Assistant is off.
*/
function useUnpublishedWorkflowsReminderHandoff() {
	const i18n = useI18n();
	const router = useRouter();
	const store = useUnpublishedWorkflowsReminderStore();
	const usersStore = useUsersStore();
	const instanceAiStore = useInstanceAiStore();
	const instanceAiSettingsStore = useInstanceAiSettingsStore();
	const rootStore = useRootStore();
	const assistantReady = useInstanceAiReady();
	const { startThread } = useInstanceAiHandoff();
	/**
	* `{ userId, threads: { <workflowId>: <threadId> } }`, read and written directly. A card button
	* unmounts when the hand-off leaves the workflows list, and a component-bound storage ref
	* stops writing then, before the new thread is known.
	*/
	function readThreads() {
		try {
			const parsed = JSON.parse(localStorage.getItem("N8N_UNPUBLISHED_WORKFLOWS_REMINDER_THREADS") ?? "");
			if (!isRecord(parsed) || parsed.userId !== usersStore.currentUser?.id) return {};
			if (!isRecord(parsed.threads)) return {};
			return Object.fromEntries(Object.entries(parsed.threads).filter((entry) => typeof entry[1] === "string"));
		} catch {
			return {};
		}
	}
	function saveThread(workflowId, threadId) {
		try {
			localStorage.setItem(UNPUBLISHED_WORKFLOWS_REMINDER_THREADS_STORAGE_KEY, JSON.stringify({
				userId: usersStore.currentUser?.id,
				threads: {
					...readThreads(),
					[workflowId]: threadId
				}
			}));
		} catch {}
	}
	/**
	* The thread of an earlier click, if the user did not delete it. A thread can live on
	* either Assistant runtime. The thread route finds the runtime by itself.
	*/
	async function findEarlierThread(workflowId) {
		const threadId = readThreads()[workflowId];
		if (!threadId) return null;
		try {
			await instanceAiStore.loadThread(threadId);
			return threadId;
		} catch {}
		if (!instanceAiSettingsStore.isAssistantAgentEnabled) return null;
		try {
			await getSystemAgentThread(rootStore.restApiContext, ASSISTANT_AGENT_ID, threadId);
			return threadId;
		} catch {
			return null;
		}
	}
	async function openInEditor(workflowId) {
		await router.push({
			name: VIEWS.WORKFLOW,
			params: { workflowId }
		});
	}
	/** Opens the canvas with the publish modal. The canvas reads the route action once it mounts. */
	async function openPublishModal(workflowId) {
		const { name, params } = router.currentRoute.value;
		if (name === VIEWS.WORKFLOW && params.workflowId === workflowId) {
			nodeViewEventBus.emit("publishWorkflow");
			return;
		}
		await router.push({
			name: VIEWS.WORKFLOW,
			params: { workflowId },
			query: { action: UNPUBLISHED_WORKFLOWS_REMINDER_ROUTE_ACTION }
		});
	}
	async function continueWorkflow(workflow, source) {
		if (workflow.status === "ready") {
			store.trackWorkflowClicked(workflow, source, "publish");
			await openPublishModal(workflow.id);
			return;
		}
		const useAssistant = assistantReady.value;
		const earlierThreadId = useAssistant ? await findEarlierThread(workflow.id) : null;
		if (earlierThreadId) {
			store.trackWorkflowClicked(workflow, source, "assistant", true);
			await router.push({
				name: INSTANCE_AI_THREAD_VIEW,
				params: { threadId: earlierThreadId }
			});
			return;
		}
		const projectId = useAssistant ? await ensurePersonalProjectId() : null;
		store.trackWorkflowClicked(workflow, source, projectId ? "assistant" : "editor", false);
		if (!projectId) {
			await openInEditor(workflow.id);
			return;
		}
		const message = i18n.baseText(UNPUBLISHED_WORKFLOWS_REMINDER_PROMPT_KEYS[workflow.status], { interpolate: { name: workflow.name } });
		const outcome = await startThread(projectId, message, {
			kind: "prefill",
			prefillType: "handoff_unpublished_workflows_reminder"
		}, {
			source: "unpublished_workflows_reminder",
			origin: "internal",
			sourceContext: {
				workflowId: workflow.id,
				entry: source
			}
		}, [{
			type: "workflow",
			id: workflow.id,
			name: workflow.name
		}], void 0, { context: {
			source: "unpublished-workflows-reminder",
			workflowId: workflow.id
		} });
		const { name, params } = router.currentRoute.value;
		if (outcome === "started" && name === "InstanceAiThread" && typeof params.threadId === "string") saveThread(workflow.id, params.threadId);
	}
	return { continueWorkflow };
}
export { useUnpublishedWorkflowsReminderHandoff as t };
