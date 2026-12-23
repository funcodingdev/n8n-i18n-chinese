import { Qf as init_reactivity_esm_bundler, Wf as watch, _f as init_runtime_core_esm_bundler, dr as parse, hf as h, nf as computed, op as ref, vo as defineStore } from "./vendor-DVQduz7e.js";
import { $r as useAiGatewayTopUp, Am as clearPopupWindowState, CD as useToast, Ct as WORKFLOW_ERROR_NUDGE_TOAST_CUSTOM_CLASS, Ei as useAssistantStore, Et as useWorkflowErrorNudge, Gp as useWorkflowSaving, Hm as useWorkflowExecutionStateStore, Hp as globalLinkActionsEventBus, Ib as isEngineV2ExecutionId, Jd as useCanvasOperations, Kp as usePolicyViolationToast, LP as generateNodesGraph, Lp as useBuilderStore, MD as useSettingsStore, Md as useRunWorkflow, ND as useRootStore, NF as EVALUATION_TRIGGER_NODE_TYPE, Nh as SampleTemplates, Nm as getExecutionErrorMessage, OD as useTelemetry, Om as useWorkflowsStore, Ov as getTriggerNodeServiceName, Pm as getExecutionErrorToastConfiguration, Pr as useSchemaPreviewStore, Rd as usePushConnectionStore, Rm as openFormPopupWindow, SD as isDroppedNotification, Tt as releaseWorkflowErrorNudge, VF as TRIMMED_TASK_DATA_CONNECTIONS_KEY, Wp as codeNodeEditorEventBus, Xh as getPolicyViolations, Zm as createWorkflowDocumentId, _w as CHAT_TRIGGER_NODE_TYPE, aD as EXECUTION_PUSH_SILENCE_REPAIR_DELAY, aO as sendGetWorkerStatus, aP as isTerminalExecutionStatus, b_ as useWorkflowsListStore, d_ as useWorkflowHelpers, dh as useNodeTypesStore, eh as injectWorkflowDocumentStore, fF as NodeConnectionTypes, gP as createRunExecutionData, gT as WORKFLOW_ACTIVE_MODAL_KEY, i_ as useAiGatewayStore, ib as createExecutionDataId, jP as getParentNodes, jn as useChatHubPanelStore, kD as useBannersStore, kn as createEventQueue, oD as EXECUTION_PUSH_SILENCE_REPAIR_MAX_DELAY, ob as hasExecutionDataStore, pf as useLogsStore, qO as ResponseError, qm as useDocumentTitle, rh as useWorkflowDocumentStore, s_ as useCredentialsStore, sb as useExecutionDataStore, vF as isCommunityPackageName, vm as useExternalHooks, wT as WORKFLOW_SETTINGS_MODAL_KEY, wb as isValidNodeConnectionType, wt as dismissWorkflowErrorNudge, wx as has, xm as useEditorContext, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { n as getBalanceLevel, r as useGatewayCreditsTopUpNudgesStore, t as formatUsd } from "./balance-OoyrNWpE.js";
import { t as useReadyToRunStore } from "./readyToRun.store-BxI16vtK.js";
import { n as estimateRunsLeft, r as useRunsOnGatewayCredits, t as useWorkflowRunCosts } from "./useWorkflowRunCosts-CeVeY5n3.js";
import { t as useLowBalanceChatNudge } from "./useLowBalanceChatNudge-Dd1oqUse.js";
import { t as useAITemplatesStarterCollectionStore } from "./aiTemplatesStarterCollection.store-fSWH8D7f.js";
import { t as TopUpButton_default } from "./TopUpButton-BQkAu_kI.js";
import { n as clearPendingActivationModal, r as consumePendingActivationModal, t as useActivationError } from "./useActivationError-D2_vv4dg.js";
// src/app/composables/usePushConnection/handlers/agentNodeProgress.ts
async function agentNodeProgress(event, { documentId }) {
	useWorkflowExecutionStateStore(documentId).handleAgentNodeProgress(event);
}
// src/app/composables/usePushConnection/handlers/builderCreditsUpdated.ts
async function builderCreditsUpdated(event) {
	useBuilderStore().updateBuilderCredits(event.data.creditsQuota, event.data.creditsClaimed);
}
// src/experiments/gatewayCreditsTopUpNudges/composables/useLowBalanceRunToast.ts
init_runtime_core_esm_bundler();
var activeToast = null;
function useLowBalanceRunToast() {
	const aiGatewayStore = useAiGatewayStore();
	const experimentStore = useGatewayCreditsTopUpNudgesStore();
	const { fetchRunCosts } = useWorkflowRunCosts();
	const toast = useToast();
	const i18n = useI18n();
	const { openTopUp } = useAiGatewayTopUp();
	function closeToast() {
		activeToast?.close();
		activeToast = null;
	}
	function getMessage(balance, runCost, averageRunCost) {
		const runsLeft = estimateRunsLeft(balance, averageRunCost);
		const interpolate = {
			balance: formatUsd(balance),
			cost: runCost === void 0 ? "" : formatUsd(runCost),
			count: String(runsLeft)
		};
		if (runCost !== void 0 && runsLeft > 0) return i18n.baseText("aiGateway.lowBalanceToast.message.withRunCostAndRunsLeft", {
			adjustToNumber: runsLeft,
			interpolate
		});
		if (runCost !== void 0) return i18n.baseText("aiGateway.lowBalanceToast.message.withRunCost", { interpolate });
		if (runsLeft > 0) return i18n.baseText("aiGateway.lowBalanceToast.message.withRunsLeft", {
			adjustToNumber: runsLeft,
			interpolate
		});
		return i18n.baseText("aiGateway.lowBalanceToast.message", { interpolate });
	}
	/**
	* Shows the top-up toast after a run when the wallet balance is below the
	* threshold. Adds the cost of the run and an estimate of the runs left when
	* the Gateway usage has them. Set `emptyOnly` after a failed run: a low balance
	* did not cause the failure, but an empty one can.
	*/
	async function showIfLowBalance(run, { emptyOnly = false } = {}) {
		const { balance } = aiGatewayStore;
		const level = getBalanceLevel(balance);
		if (balance === void 0 || level === void 0 || level === "ok") {
			closeToast();
			return false;
		}
		if (emptyOnly && level !== "empty") return false;
		experimentStore.trackExposure("canvas_run_toast");
		if (!experimentStore.shouldShowNudges) return false;
		const { runCost, averageRunCost } = await fetchRunCosts(run);
		const latestLevel = getBalanceLevel(aiGatewayStore.balance);
		if (latestLevel !== level) {
			if (latestLevel === "ok") closeToast();
			return false;
		}
		closeToast();
		const handle = toast.showMessage({
			type: "warning",
			duration: 0,
			title: i18n.baseText(level === "empty" ? "aiGateway.lowBalanceToast.title.empty" : "aiGateway.lowBalanceToast.title"),
			message: h("div", [h("p", getMessage(balance, runCost, averageRunCost)), h(TopUpButton_default, {
				size: "medium",
				"data-test-id": "ai-gateway-low-balance-toast-top-up",
				"data-attr": "ai-gateway-low-balance-toast-top-up",
				onClick: () => {
					closeToast();
					openTopUp({ source: "canvas_run_toast" });
				}
			})]),
			onClose: () => {
				if (activeToast === handle) activeToast = null;
			}
		});
		if (isDroppedNotification(handle)) return false;
		activeToast = handle;
		return true;
	}
	return { showIfLowBalance };
}
// src/app/composables/usePushConnection/handlers/executionFinished.ts
init_runtime_core_esm_bundler();
function isFailedOrCanceledStatus(status) {
	return isTerminalExecutionStatus(status) && status !== "success";
}
/**
* Handles the 'executionFinished' event, which happens when a workflow execution is finished.
*/
async function executionFinished({ data }, options) {
	const { documentId, suppressExecutionSuccessToasts, suppressExecutionErrorToasts } = options;
	const workflowsListStore = useWorkflowsListStore();
	const uiStore = useUIStore();
	const aiTemplatesStarterCollectionStore = useAITemplatesStarterCollectionStore();
	const readyToRunStore = useReadyToRunStore();
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	const { activeExecutionId, stoppedExecutionId } = workflowExecutionStateStore;
	const isFinishOfStoppedExecution = activeExecutionId === void 0 && stoppedExecutionId === data.executionId;
	const belongsToThisDocument = activeExecutionId === data.executionId || activeExecutionId === null && data.workflowId === workflowExecutionStateStore.workflowId || isFinishOfStoppedExecution;
	if (isFinishOfStoppedExecution) workflowExecutionStateStore.clearStoppedExecutionId();
	if (belongsToThisDocument || activeExecutionId === void 0) workflowExecutionStateStore.executingNode.clearNodeExecutionQueue();
	if (!belongsToThisDocument) return;
	if (activeExecutionId === null && workflowExecutionStateStore.pendingExecution !== null) workflowExecutionStateStore.promotePendingExecution(data.executionId);
	dismissWorkflowErrorNudge();
	const walletRefresh = refreshWalletAfterBilledRun(documentId);
	const telemetry = useTelemetry();
	clearPopupWindowState();
	const templateId = workflowsListStore.getWorkflowById(data.workflowId)?.meta?.templateId;
	if (templateId) {
		if (templateId === SampleTemplates.EasyAiTemplate) telemetry.track("User executed test AI workflow", { status: data.status });
		else if (templateId.startsWith("035_template_onboarding")) aiTemplatesStarterCollectionStore.trackUserExecutedWorkflow(templateId.split("-").pop() ?? "", data.status);
		else if (templateId === "ready-to-run-ai-workflow" || templateId === "ready-to-run-ai-workflow-v5" || templateId === "ready-to-run-ai-workflow-v6") {
			if (data.status === "success") readyToRunStore.trackExecuteAiWorkflowSuccess();
			else readyToRunStore.trackExecuteAiWorkflow(data.status);
		}
	}
	uiStore.setProcessingExecutionResults(true);
	let successToastAlreadyShown = false;
	if (data.status === "success") {
		handleExecutionFinishedWithSuccessOrOther(documentId, data.status, successToastAlreadyShown, suppressExecutionSuccessToasts);
		successToastAlreadyShown = true;
	}
	if (walletRefresh) {
		const canvasChatKey = isCanvasChatOpen() && isChatTriggerRun(documentId) ? useLogsStore().chatSessionId : void 0;
		const run = {
			executionId: data.executionId,
			workflowId: data.workflowId
		};
		const isSuccess = data.status === "success";
		const showToast = isSuccess ? !suppressExecutionSuccessToasts : !suppressExecutionErrorToasts;
		walletRefresh.then(async () => await showLowBalanceNudge(run, {
			canvasChatKey,
			isSuccess,
			showToast
		}));
	}
	const execution = await fetchExecutionData(data.executionId, documentId);
	/**
	* This accounts for the case where the execution is not stored.
	* We clear the active execution id and set processing to false and return early.
	* Returning early presists existing run data up to this point.
	*/
	if (!execution) {
		workflowExecutionStateStore.setActiveExecutionId(void 0);
		uiStore.setProcessingExecutionResults(false);
		return;
	}
	const runExecutionData = getRunExecutionData(execution);
	uiStore.setProcessingExecutionResults(false);
	if (execution.data?.waitTill !== void 0) handleExecutionFinishedWithWaitTill(data.workflowId, options);
	else if (isFailedOrCanceledStatus(execution.status)) handleExecutionFinishedWithErrorOrCanceled(execution, runExecutionData, documentId, suppressExecutionErrorToasts);
	else handleExecutionFinishedWithSuccessOrOther(documentId, execution.status, successToastAlreadyShown, suppressExecutionSuccessToasts);
	setRunExecutionData(execution, runExecutionData, documentId);
	continueEvaluationLoop(execution, options);
}
/**
* A run from the canvas chat shows the low-balance card in the chat, once for each chat.
* The card also covers failed runs, because an empty balance stops the run. Other runs,
* and chat runs after the card, show the low-balance toast next to the result toast:
* after a successful run when the balance is low, and after a failed run when it is empty.
*/
async function showLowBalanceNudge(run, { canvasChatKey, isSuccess, showToast }) {
	if (canvasChatKey !== void 0) {
		const reply = {
			chatKey: canvasChatKey,
			usesGatewayCredits: true,
			workflowId: run.workflowId
		};
		const { checkAfterReply } = useLowBalanceChatNudge("canvas_chat", { currentChatKey: () => useLogsStore().chatSessionId });
		if (await checkAfterReply(reply, { refreshWallet: false })) return;
	}
	if (showToast) await useLowBalanceRunToast().showIfLowBalance(run, { emptyOnly: !isSuccess });
}
/** Whether the chat of the logs panel is open. The floating chat window replaces it when open. */
function isCanvasChatOpen() {
	return useLogsStore().isOpen && !useChatHubPanelStore().isOpen;
}
/** Whether the chat trigger started the run. */
function isChatTriggerRun(documentId) {
	const runData = useWorkflowExecutionStateStore(documentId).activeExecution?.data?.resultData?.runData ?? {};
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	return Object.keys(runData).some((nodeName) => workflowDocumentStore.getNodeByName(nodeName)?.type === CHAT_TRIGGER_NODE_TYPE);
}
/**
* Force-refreshes the AI gateway wallet when an enabled node of the workflow uses an
* n8n-managed credential. Returns the refresh, or `undefined` when the gateway is
* disabled or no such node exists.
*/
function refreshWalletAfterBilledRun(documentId) {
	if (!useSettingsStore().isAiGatewayEnabled) return;
	const { nodes } = useWorkflowDocumentStore(documentId).getSnapshot();
	if (!useRunsOnGatewayCredits().runsOnGatewayCredits(nodes)) return;
	return useAiGatewayStore().fetchWallet({ force: true });
}
/**
* Implicit looping: This will re-trigger the evaluation trigger if it exists on a successful execution of the workflow.
* @param execution
* @param opts
*/
function continueEvaluationLoop(execution, opts) {
	if (execution.status !== "success" || execution.data?.startData?.destinationNode !== void 0) return;
	const evaluationTrigger = execution.workflowData.nodes.find((node) => node.type === EVALUATION_TRIGGER_NODE_TYPE);
	const triggerRunData = evaluationTrigger ? execution?.data?.resultData?.runData[evaluationTrigger.name] : void 0;
	if (!evaluationTrigger || triggerRunData === void 0) return;
	const mainData = triggerRunData[0]?.data?.main[0];
	const rowsLeft = mainData ? mainData[0]?.json?._rowsLeft : 0;
	if (rowsLeft && rowsLeft > 0) {
		const { runWorkflow } = useRunWorkflow({
			router: opts.router,
			workflowDocumentStore: computed(() => useWorkflowDocumentStore(opts.documentId))
		});
		runWorkflow({
			triggerNode: evaluationTrigger.name,
			nodeData: triggerRunData[0],
			rerunTriggerNode: true
		});
	}
}
/**
* Fetches the execution data from the server and returns a simplified execution object
*/
async function fetchExecutionData(executionId, documentId) {
	const workflowsStore = useWorkflowsStore();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	try {
		const executionResponse = await workflowsStore.fetchExecutionDataById(executionId);
		if (!executionResponse?.data) return;
		return {
			id: executionId,
			workflowId: executionResponse.workflowId,
			workflowData: workflowDocumentStore.getSnapshot(),
			data: executionResponse.data,
			status: executionResponse.status,
			startedAt: useWorkflowExecutionStateStore(documentId).activeExecution?.startedAt,
			stoppedAt: /* @__PURE__ */ new Date()
		};
	} catch {
		return;
	}
}
/**
* Returns the run execution data from the execution object in a normalized format
*/
function getRunExecutionData(execution) {
	return createRunExecutionData({
		...execution.data,
		startData: execution.data?.startData,
		resultData: execution.data?.resultData ?? { runData: {} },
		executionData: execution.data?.executionData
	});
}
/**
* Returns the error message for the execution run data if the execution status is crashed or canceled,
* or a fallback error message otherwise
*/
function getRunDataExecutedErrorMessage(execution, documentId) {
	const i18n = useI18n();
	if (execution.status === "crashed") return i18n.baseText("pushConnection.executionFailed.message");
	else if (execution.status === "canceled") {
		const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
		return i18n.baseText("executionsList.showMessage.stopExecution.message", { interpolate: { activeExecutionId: workflowExecutionStateStore.activeExecutionId ?? "" } });
	}
	return getExecutionErrorMessage({
		error: execution.data?.resultData.error,
		lastNodeExecuted: execution.data?.resultData.lastNodeExecuted
	});
}
/**
* Handle the case when the workflow execution finished with `waitTill`,
* meaning that it's in a waiting state.
*/
function handleExecutionFinishedWithWaitTill(workflowId, options) {
	const workflowsStore = useWorkflowsStore();
	const settingsStore = useSettingsStore();
	const workflowSaving = useWorkflowSaving({ router: options.router });
	const workflowDocumentStore = useWorkflowDocumentStore(createWorkflowDocumentId(workflowId));
	if (!(workflowDocumentStore.settings.saveManualExecutions ?? settingsStore.saveManualExecutions)) {
		const uiStore = useUIStore();
		globalLinkActionsEventBus.emit("registerGlobalLinkAction", {
			key: "open-settings",
			action: async () => {
				if (!workflowsStore.isWorkflowSaved[useWorkflowDocumentStore(options.documentId).workflowId]) await workflowSaving.saveAsNewWorkflow();
				uiStore.openModal(WORKFLOW_SETTINGS_MODAL_KEY);
			}
		});
	}
	useDocumentTitle().setDocumentTitle(workflowDocumentStore.name, "IDLE");
}
/**
* Handle the case when the workflow execution finished with an `error` or `canceled` status.
*/
function handleExecutionFinishedWithErrorOrCanceled(execution, runExecutionData, documentId, suppressToasts = false) {
	const toast = useToast();
	const i18n = useI18n();
	const telemetry = useTelemetry();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const documentTitle = useDocumentTitle();
	const workflowHelpers = useWorkflowHelpers();
	documentTitle.setDocumentTitle(workflowDocumentStore.name, "ERROR");
	if (runExecutionData.resultData.error?.name === "ExpressionError" && runExecutionData.resultData.error.functionality === "pairedItem") {
		const error = runExecutionData.resultData.error;
		const workflowData = workflowDocumentStore.serialize();
		const eventData = {
			caused_by_credential: false,
			error_message: error.description,
			error_title: error.message,
			error_type: error.context.type,
			node_graph_string: JSON.stringify(generateNodesGraph(workflowData, workflowHelpers.getNodeTypes()).nodeGraph),
			workflow_id: workflowDocumentStore.workflowId
		};
		if (error.context.nodeCause && ["paired_item_no_info", "paired_item_invalid_info"].includes(error.context.type)) {
			const node = workflowDocumentStore.getNodeByName(error.context.nodeCause);
			if (node) {
				eventData.is_pinned = !!workflowDocumentStore.pinnedDataByNodeName?.[node.name];
				eventData.mode = node.parameters.mode;
				eventData.node_type = node.type;
				eventData.operation = node.parameters.operation;
				eventData.resource = node.parameters.resource;
			}
		}
		telemetry.track("Instance FE emitted paired item error", eventData);
	}
	if (execution.status === "canceled") {
		if (!suppressToasts) toast.showMessage({
			title: i18n.baseText("nodeView.showMessage.stopExecutionTry.title"),
			type: "success"
		});
	} else if (execution.data?.resultData.error) {
		if (!suppressToasts) {
			const { message, title } = getExecutionErrorToastConfiguration({
				error: execution.data.resultData.error,
				lastNodeExecuted: execution.data?.resultData.lastNodeExecuted
			});
			const { showPolicyViolationToast } = usePolicyViolationToast();
			const policyTitle = i18n.baseText("typeAvailabilityPolicies.violations.executeTitle");
			const violations = getPolicyViolations(execution.data.resultData.error);
			if (violations) showPolicyViolationToast(violations, policyTitle, "execute", documentId);
			else {
				toast.showMessage({
					title,
					message,
					type: "error",
					duration: 0,
					customClass: WORKFLOW_ERROR_NUDGE_TOAST_CUSTOM_CLASS,
					onClose: () => releaseWorkflowErrorNudge(execution.id)
				});
				useWorkflowErrorNudge().triggerOnWorkflowError(execution.id, execution.workflowId ?? execution.workflowData.id);
			}
		}
		useBuilderStore().incrementManualExecutionStats("error");
	}
}
/**
* Handle the case when the workflow execution finished successfully.
*
* On successful completion without data, we show a success toast
* immediately, even though we still need to fetch and deserialize the
* full execution data, to minimize perceived latency.
*/
function handleExecutionFinishedSuccessfully(workflowName, message, documentId, suppressToasts = false) {
	const toast = useToast();
	useDocumentTitle().setDocumentTitle(workflowName, "IDLE");
	useWorkflowExecutionStateStore(documentId).setActiveExecutionId(void 0);
	if (!suppressToasts) toast.showMessage({
		title: message,
		type: "success"
	});
}
/**
* Handle the case when the workflow execution finished successfully.
*/
function handleExecutionFinishedWithSuccessOrOther(documentId, executionStatus, successToastAlreadyShown, suppressToasts = false) {
	const toast = useToast();
	const i18n = useI18n();
	const nodeTypesStore = useNodeTypesStore();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const workflowName = workflowDocumentStore.name;
	useDocumentTitle().setDocumentTitle(workflowName, "IDLE");
	const workflowExecution = useWorkflowExecutionStateStore(documentId).activeExecution;
	if (workflowExecution?.executedNode) {
		const node = workflowDocumentStore.getNodeByName(workflowExecution.executedNode) ?? null;
		const nodeType = node && nodeTypesStore.getNodeType(node.type, node.typeVersion);
		const nodeOutput = workflowExecution.data?.resultData?.runData?.[workflowExecution.executedNode];
		if (nodeType?.polling && !nodeOutput) {
			if (!suppressToasts) toast.showMessage({
				title: i18n.baseText("pushConnection.pollingNode.dataNotFound", { interpolate: { service: getTriggerNodeServiceName(nodeType) } }),
				message: i18n.baseText("pushConnection.pollingNode.dataNotFound.message", { interpolate: { service: getTriggerNodeServiceName(nodeType) } }),
				type: "success"
			});
		} else if (!nodeOutput && !successToastAlreadyShown) {
			if (!suppressToasts) toast.showMessage({
				title: i18n.baseText("pushConnection.nodeNotExecuted"),
				message: i18n.baseText("pushConnection.nodeNotExecuted.message"),
				type: "warning"
			});
		} else if (!successToastAlreadyShown) handleExecutionFinishedSuccessfully(workflowName, i18n.baseText("pushConnection.nodeExecutedSuccessfully"), documentId, suppressToasts);
	} else if (!successToastAlreadyShown) handleExecutionFinishedSuccessfully(workflowName, i18n.baseText("pushConnection.workflowExecutedSuccessfully"), documentId, suppressToasts);
	if (executionStatus === "success" && !successToastAlreadyShown) useBuilderStore().incrementManualExecutionStats("success");
}
function setRunExecutionData(execution, runExecutionData, documentId) {
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	const runDataExecutedErrorMessage = getRunDataExecutedErrorMessage(execution, documentId);
	workflowExecutionStateStore.executingNode.clearNodeExecutionQueue();
	const executionDataStore = useExecutionDataStore(createExecutionDataId(execution.id));
	const workflowExecution = executionDataStore.getExecutionSnapshot();
	if (workflowExecution === null) return;
	executionDataStore.setExecution({
		...workflowExecution,
		status: execution.status,
		id: execution.id,
		stoppedAt: execution.stoppedAt
	});
	executionDataStore.setExecutionRunData(runExecutionData);
	workflowExecutionStateStore.setDisplayedExecutionId(execution.id);
	const lastNodeExecuted = runExecutionData.resultData.lastNodeExecuted;
	let itemsCount = 0;
	if (lastNodeExecuted && runExecutionData.resultData.runData[lastNodeExecuted] && !runDataExecutedErrorMessage) itemsCount = runExecutionData.resultData.runData[lastNodeExecuted][0].data?.main[0]?.length ?? 0;
	workflowExecutionStateStore.setActiveExecutionId(void 0);
	useExternalHooks().run("pushConnection.executionFinished", {
		itemsCount,
		nodeName: runExecutionData.resultData.lastNodeExecuted,
		errorMessage: runDataExecutedErrorMessage,
		runDataExecutedStartData: runExecutionData.startData,
		resultDataError: runExecutionData.resultData.error
	});
	const lineNumber = runExecutionData.resultData?.error?.lineNumber;
	codeNodeEditorEventBus.emit("highlightLine", lineNumber ?? "last");
}
// src/app/composables/usePushConnection/handlers/executionRecovered.ts
async function executionRecovered({ data }, options) {
	const { documentId, suppressExecutionSuccessToasts, suppressExecutionErrorToasts } = options;
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	const uiStore = useUIStore();
	if (workflowExecutionStateStore.activeExecutionId !== data.executionId) return;
	uiStore.setProcessingExecutionResults(true);
	const execution = await fetchExecutionData(data.executionId, documentId);
	if (!execution) {
		uiStore.setProcessingExecutionResults(false);
		return;
	}
	const runExecutionData = getRunExecutionData(execution);
	uiStore.setProcessingExecutionResults(false);
	if (execution.data?.waitTill !== void 0) handleExecutionFinishedWithWaitTill(execution.workflowId ?? "", options);
	else if (isFailedOrCanceledStatus(execution.status)) handleExecutionFinishedWithErrorOrCanceled(execution, runExecutionData, documentId, suppressExecutionErrorToasts);
	else handleExecutionFinishedWithSuccessOrOther(documentId, execution.status, false, suppressExecutionSuccessToasts);
	setRunExecutionData(execution, runExecutionData, documentId);
}
// src/app/composables/usePushConnection/handlers/executionStarted.ts
/**
* Handles the 'executionStarted' event, which happens when a workflow is executed.
*/
async function executionStarted({ data }, { documentId }) {
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	const isIframe = window !== window.parent;
	if (!isIframe && data.workflowId !== workflowExecutionStateStore.workflowId) return;
	if (typeof workflowExecutionStateStore.activeExecutionId === "undefined" && !isIframe) return;
	const needsInit = workflowExecutionStateStore.activeExecutionId === null || typeof workflowExecutionStateStore.activeExecutionId === "undefined" || isIframe && workflowExecutionStateStore.activeExecutionId !== data.executionId;
	if (needsInit) workflowExecutionStateStore.promotePendingExecution(data.executionId);
	const executionDataStore = useExecutionDataStore(createExecutionDataId(data.executionId));
	if (!executionDataStore.execution?.data || needsInit) executionDataStore.setExecution({
		id: data.executionId,
		finished: false,
		mode: "manual",
		status: "running",
		createdAt: /* @__PURE__ */ new Date(),
		startedAt: /* @__PURE__ */ new Date(),
		workflowData: workflowDocumentStore.getSnapshot(),
		data: createRunExecutionData()
	});
	if (executionDataStore.execution?.data && data.flattedRunData) executionDataStore.setExecutionRunData({
		...executionDataStore.execution.data,
		resultData: {
			...executionDataStore.execution.data.resultData,
			runData: parse(data.flattedRunData)
		}
	});
}
// src/app/composables/usePushConnection/handlers/nodeDescriptionUpdated.ts
/**
* Handles the 'nodeDescriptionUpdated' event from the push connection, which indicates
* that a node description has been updated.
*/
async function nodeDescriptionUpdated(_event) {
	const nodeTypesStore = useNodeTypesStore();
	const credentialsStore = useCredentialsStore();
	await nodeTypesStore.getNodeTypes();
	await credentialsStore.fetchCredentialTypes(true);
}
// src/app/composables/usePushConnection/handlers/trackNodeExecution.ts
async function trackNodeExecution(pushData, workflowId) {
	const nodeName = pushData.nodeName;
	if (pushData.data.error) {
		const telemetry = useTelemetry();
		const workflowHelpers = useWorkflowHelpers();
		const settingsStore = useSettingsStore();
		const workflowDocumentStore = useWorkflowDocumentStore(createWorkflowDocumentId(workflowId));
		const node = workflowDocumentStore.getNodeByName(nodeName);
		telemetry.track("Manual exec errored", {
			error_title: pushData.data.error.message,
			node_type: node?.type,
			node_type_version: node?.typeVersion,
			node_id: node?.id,
			node_graph_string: JSON.stringify(generateNodesGraph(workflowDocumentStore.serialize(), workflowHelpers.getNodeTypes(), { isCloudDeployment: settingsStore.isCloudDeployment }).nodeGraph)
		});
	}
}
// src/app/composables/usePushConnection/handlers/nodeExecuteAfter.ts
/**
* Handles the 'nodeExecuteAfter' event, which happens after a node is executed.
*/
async function nodeExecuteAfter({ data: pushData }, { documentId }) {
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	const assistantStore = useAssistantStore();
	if (workflowExecutionStateStore.activeExecutionId !== pushData.executionId) return;
	/**
	* We trim the actual data returned from the node execution to avoid performance issues
	* when dealing with large datasets. Instead of storing the actual data, we initially store
	* a placeholder object indicating that the data has been trimmed until the
	* `nodeExecuteAfterData` event comes in.
	*/
	const placeholderOutputData = { main: [] };
	if (pushData.itemCountByConnectionType && typeof pushData.itemCountByConnectionType === "object") {
		const fillObject = { json: { [TRIMMED_TASK_DATA_CONNECTIONS_KEY]: true } };
		for (const [connectionType, outputs] of Object.entries(pushData.itemCountByConnectionType)) if (isValidNodeConnectionType(connectionType)) placeholderOutputData[connectionType] = outputs.map((count) => Array.from({ length: count }, () => fillObject));
	}
	const pushDataWithPlaceholderOutputData = {
		...pushData,
		data: {
			...pushData.data,
			data: placeholderOutputData
		}
	};
	useExecutionDataStore(createExecutionDataId(pushData.executionId)).updateNodeExecutionStatus(pushDataWithPlaceholderOutputData);
	workflowExecutionStateStore.executingNode.removeExecutingNode(pushData.nodeName, pushData.data.executionIndex);
	workflowExecutionStateStore.clearAgentNodeProgress(pushData.nodeName);
	if (pushData.data.executionStatus === "waiting" && pushData.data.metadata?.resumeFormUrl) openFormPopupWindow(pushData.data.metadata.resumeFormUrl);
	else if (pushData.data.executionStatus !== "waiting") trackNodeExecution(pushData, workflowExecutionStateStore.workflowId);
	assistantStore.onNodeExecution(pushData);
}
// src/app/composables/usePushConnection/handlers/nodeExecuteAfterData.ts
/**
* Handles the 'nodeExecuteAfterData' event, which is sent after a node has executed and contains the resulting data.
*/
async function nodeExecuteAfterData({ data: pushData }, { documentId }) {
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	const schemaPreviewStore = useSchemaPreviewStore();
	if (workflowExecutionStateStore.activeExecutionId !== pushData.executionId) return;
	useExecutionDataStore(createExecutionDataId(pushData.executionId)).updateNodeExecutionRunData(pushData);
	const node = workflowDocumentStore.getNodeByName(pushData.nodeName);
	if (!node) return;
	schemaPreviewStore.trackSchemaPreviewExecution(workflowDocumentStore.workflowId, node, pushData);
}
// src/app/composables/usePushConnection/handlers/nodeExecuteBefore.ts
/**
* Handles the 'nodeExecuteBefore' event, which happens before a node is executed.
*/
async function nodeExecuteBefore({ data }, { documentId }) {
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	if (workflowExecutionStateStore.activeExecutionId !== data.executionId) return;
	workflowExecutionStateStore.executingNode.addExecutingNode(data.nodeName, data.executionId, data.sequenceNumber, data.data.executionIndex);
	useExecutionDataStore(createExecutionDataId(data.executionId)).addNodeExecutionStartedData(data);
}
// src/app/composables/usePushConnection/handlers/reloadNodeType.ts
/**
* Handles the 'reloadNodeType' event from the push connection, which indicates
* that a node type needs to be reloaded.
*/
async function reloadNodeType({ data }) {
	const nodeTypesStore = useNodeTypesStore();
	await nodeTypesStore.getNodeTypes();
	const isCommunityNode = isCommunityPackageName(data.name);
	await nodeTypesStore.getFullNodesProperties([data], !isCommunityNode);
}
// src/app/composables/usePushConnection/handlers/removeNodeType.ts
/**
* Handles the 'removeNodeType' event from the push connection, which indicates
* that a node type needs to be removed
*/
async function removeNodeType({ data }) {
	const nodeTypesStore = useNodeTypesStore();
	const credentialsStore = useCredentialsStore();
	const nodesToBeRemoved = [data];
	await credentialsStore.fetchCredentialTypes(false).then(() => {
		nodeTypesStore.removeNodeTypes(nodesToBeRemoved);
	});
}
// src/app/composables/usePushConnection/handlers/sendConsoleMessage.ts
/**
* Handles the 'sendConsoleMessage' event from the push connection, which indicates
* that a console message should be sent.
*/
async function sendConsoleMessage({ data }) {
	console.log(data.source, ...data.messages);
}
var STALE_SECONDS = 12e4;
var useOrchestrationStore = defineStore("orchestrationManager", {
	state: () => ({
		initialStatusReceived: false,
		workers: {},
		workersHistory: {},
		workersLastUpdated: {},
		statusInterval: null
	}),
	actions: {
		updateWorkerStatus(data) {
			this.workers[data.senderId] = data;
			if (!this.workersHistory[data.senderId]) this.workersHistory[data.senderId] = [];
			this.workersHistory[data.senderId].push({
				data,
				timestamp: Date.now()
			});
			if (this.workersHistory[data.senderId].length > 100) this.workersHistory[data.senderId].shift();
			this.workersLastUpdated[data.senderId] = Date.now();
			this.initialStatusReceived = true;
		},
		removeStaleWorkers() {
			for (const id in this.workersLastUpdated) if (this.workersLastUpdated[id] + STALE_SECONDS < Date.now()) {
				delete this.workers[id];
				delete this.workersHistory[id];
				delete this.workersLastUpdated[id];
			}
		},
		startWorkerStatusPolling() {
			const rootStore = useRootStore();
			if (!this.statusInterval) this.statusInterval = setInterval(async () => {
				await sendGetWorkerStatus(rootStore.restApiContext);
				this.removeStaleWorkers();
			}, 1e3);
		},
		stopWorkerStatusPolling() {
			if (this.statusInterval) {
				clearInterval(this.statusInterval);
				this.statusInterval = null;
			}
		},
		getWorkerLastUpdated(workerId) {
			return this.workersLastUpdated[workerId] ?? 0;
		},
		getWorkerStatus(workerId) {
			return this.workers[workerId];
		},
		getWorkerStatusHistory(workerId) {
			return this.workersHistory[workerId] ?? [];
		}
	}
});
// src/app/composables/usePushConnection/handlers/sendWorkerStatusMessage.ts
/**
* Handles the 'sendWorkerStatusMessage' event from the push connection, which indicates
* that a worker status message should be sent.
*/
async function sendWorkerStatusMessage({ data }) {
	useOrchestrationStore().updateWorkerStatus(data.status);
}
// src/app/composables/usePushConnection/handlers/testWebhookDeleted.ts
/**
* Handles the 'testWebhookDeleted' push message, which is sent when a test webhook is deleted.
*/
async function testWebhookDeleted({ data }, { documentId }) {
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	if (data.workflowId === workflowExecutionStateStore.workflowId) {
		workflowExecutionStateStore.setExecutionWaitingForWebhook(false);
		workflowExecutionStateStore.setActiveExecutionId(void 0);
	}
}
// src/app/composables/usePushConnection/handlers/testWebhookReceived.ts
/**
* Handles the 'testWebhookReceived' push message, which is sent when a test webhook is received.
*/
async function testWebhookReceived({ data }, { documentId }) {
	const workflowExecutionStateStore = useWorkflowExecutionStateStore(documentId);
	if (data.workflowId === workflowExecutionStateStore.workflowId) {
		workflowExecutionStateStore.setExecutionWaitingForWebhook(false);
		workflowExecutionStateStore.setActiveExecutionId(data.executionId ?? null);
	}
}
// src/app/composables/usePushConnection/handlers/workflowActivated.ts
async function workflowActivated({ data }, { documentId }) {
	const { initializeWorkspace } = useCanvasOperations();
	const workflowsListStore = useWorkflowsListStore();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const bannersStore = useBannersStore();
	const uiStore = useUIStore();
	const { workflowId, activeVersionId } = data;
	const showActivationModal = consumePendingActivationModal(workflowId, activeVersionId);
	const workflowIsBeingViewed = workflowDocumentStore.workflowId === workflowId;
	if (workflowIsBeingViewed && showActivationModal) uiStore.openModal(WORKFLOW_ACTIVE_MODAL_KEY);
	const activeVersionChanged = workflowDocumentStore.activeVersionId !== activeVersionId;
	if (workflowIsBeingViewed && activeVersionChanged) {
		const updatedWorkflow = await workflowsListStore.fetchWorkflow(workflowId);
		if (!updatedWorkflow.checksum) throw new Error("Failed to fetch workflow");
		if (uiStore.stateIsDirty) workflowDocumentStore.setChecksum(updatedWorkflow.checksum);
		else await initializeWorkspace(updatedWorkflow);
	}
	if (workflowIsBeingViewed) {
		if (useSettingsStore().isWorkflowPublicationServiceEnabled) workflowDocumentStore.setPublicationStatus({
			status: "published",
			failures: []
		});
		bannersStore.removeBannerFromStack("WORKFLOW_AUTO_DEACTIVATED");
	}
}
// src/app/composables/usePushConnection/handlers/workflowAutoDeactivated.ts
async function workflowAutoDeactivated({ data }, { documentId }) {
	const workflowsStore = useWorkflowsStore();
	const workflowsListStore = useWorkflowsListStore();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const { initializeWorkspace } = useCanvasOperations();
	const bannersStore = useBannersStore();
	const uiStore = useUIStore();
	workflowsStore.setWorkflowInactive(data.workflowId);
	if (workflowDocumentStore.workflowId === data.workflowId) {
		const updatedWorkflow = await workflowsListStore.fetchWorkflow(data.workflowId);
		if (!updatedWorkflow.checksum) throw new Error("Failed to fetch workflow");
		if (uiStore.stateIsDirty) {
			workflowDocumentStore.setActiveState({
				activeVersionId: null,
				activeVersion: null
			});
			workflowDocumentStore.setChecksum(updatedWorkflow.checksum);
		} else await initializeWorkspace(updatedWorkflow);
		bannersStore.pushBannerToStack("WORKFLOW_AUTO_DEACTIVATED");
	}
}
// src/app/composables/usePushConnection/handlers/workflowDeactivated.ts
async function workflowDeactivated({ data }, { documentId }) {
	const { initializeWorkspace } = useCanvasOperations();
	const workflowsListStore = useWorkflowsListStore();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const uiStore = useUIStore();
	clearPendingActivationModal(data.workflowId);
	if (workflowDocumentStore.workflowId === data.workflowId) {
		if (useSettingsStore().isWorkflowPublicationServiceEnabled) workflowDocumentStore.setPublicationStatus({ status: "idle" });
		const updatedWorkflow = await workflowsListStore.fetchWorkflow(data.workflowId);
		if (!updatedWorkflow.checksum) throw new Error("Failed to fetch workflow");
		if (uiStore.stateIsDirty) {
			workflowDocumentStore.setActiveState({
				activeVersionId: null,
				activeVersion: null
			});
			workflowDocumentStore.setChecksum(updatedWorkflow.checksum);
		} else await initializeWorkspace(updatedWorkflow);
	}
}
// src/app/composables/usePushConnection/handlers/workflowFailedToActivate.ts
async function workflowFailedToActivate({ data }, { documentId }) {
	clearPendingActivationModal(data.workflowId);
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	if (workflowDocumentStore.workflowId !== data.workflowId) return;
	if (useSettingsStore().isWorkflowPublicationServiceEnabled) workflowDocumentStore.setPublicationStatus({
		status: "failed",
		failures: data.nodeId ? [{
			nodeId: data.nodeId,
			nodeName: workflowDocumentStore.getNodeById(data.nodeId)?.name ?? data.nodeId,
			errorMessage: data.errorMessage
		}] : []
	});
	else {
		useWorkflowsStore().setWorkflowInactive(data.workflowId);
		workflowDocumentStore.setActiveState({
			activeVersionId: null,
			activeVersion: null
		});
	}
	const toast = useToast();
	const i18n = useI18n();
	const { errorMessage } = useActivationError(() => data.nodeId);
	const title = i18n.baseText("workflowActivator.showError.title", { interpolate: { newStateName: "published" } });
	toast.showError(new Error(data.errorMessage), title, {
		message: errorMessage.value,
		description: data.errorDescription
	});
}
// src/app/composables/usePushConnection/handlers/workflowPartiallyActivated.ts
async function workflowPartiallyActivated({ data }, { documentId }) {
	const { initializeWorkspace } = useCanvasOperations();
	const workflowsListStore = useWorkflowsListStore();
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	const bannersStore = useBannersStore();
	const uiStore = useUIStore();
	const { workflowId, activeVersionId } = data;
	clearPendingActivationModal(workflowId);
	if (workflowDocumentStore.workflowId !== workflowId) return;
	const toast = useToast();
	const i18n = useI18n();
	toast.showError(new Error(data.errorMessage), i18n.baseText("workflowActivator.showError.partialTitle"));
	if (workflowDocumentStore.activeVersionId !== activeVersionId) {
		const updatedWorkflow = await workflowsListStore.fetchWorkflow(workflowId);
		if (!updatedWorkflow.checksum) throw new Error("Failed to fetch workflow");
		if (uiStore.stateIsDirty) workflowDocumentStore.setChecksum(updatedWorkflow.checksum);
		else await initializeWorkspace(updatedWorkflow);
	}
	if (useSettingsStore().isWorkflowPublicationServiceEnabled) workflowDocumentStore.setPublicationStatus({
		status: "partial",
		failures: data.failedNodes.map((n) => ({
			nodeId: n.nodeId,
			nodeName: n.nodeName,
			errorMessage: n.errorMessage
		}))
	});
	bannersStore.removeBannerFromStack("WORKFLOW_AUTO_DEACTIVATED");
}
// src/app/composables/usePushConnection/handlers/workflowSettingsUpdated.ts
async function workflowSettingsUpdated({ data: { workflowId, settings, checksum } }, { documentId }) {
	const listEntry = useWorkflowsListStore().workflowsById[workflowId];
	if (listEntry) {
		if (listEntry.settings) Object.assign(listEntry.settings, settings);
		else listEntry.settings = { ...settings };
		if (checksum) listEntry.checksum = checksum;
	}
	const workflowDocumentStore = useWorkflowDocumentStore(documentId);
	if (workflowId !== workflowDocumentStore.workflowId) return;
	workflowDocumentStore.mergeSettings(settings);
	if (checksum) workflowDocumentStore.setChecksum(checksum);
}
// src/app/composables/usePushConnection/executionPushRepair/useExecutionPushSilenceTimer.ts
init_runtime_core_esm_bundler();
/**
* Calls `onSilence` when the watched run sends no push message for some time.
* The caller arms the timer again on each message of the run, and backs off
* after each fetch that changes nothing. A hidden tab waits until it is visible.
*/
function useExecutionPushSilenceTimer({ getExecutionId, onSilence }) {
	let timer;
	let delay = EXECUTION_PUSH_SILENCE_REPAIR_DELAY;
	let isSilentWhileHidden = false;
	let isStarted = false;
	let stopWatch;
	function clear() {
		clearTimeout(timer);
		timer = void 0;
		isSilentWhileHidden = false;
	}
	function schedule() {
		clear();
		if (!isStarted || getExecutionId() === void 0) return;
		timer = setTimeout(() => {
			timer = void 0;
			if (document.hidden) {
				isSilentWhileHidden = true;
				return;
			}
			onSilence();
		}, delay);
	}
	/** Waits the shortest delay. Call it when the run shows progress. */
	function arm() {
		delay = EXECUTION_PUSH_SILENCE_REPAIR_DELAY;
		schedule();
	}
	/** Doubles the delay up to the maximum. Call it when a fetch changes nothing. */
	function backOff() {
		delay = Math.min(delay * 2, EXECUTION_PUSH_SILENCE_REPAIR_MAX_DELAY);
		schedule();
	}
	/** Waits the longest delay. Call it when silence is normal for a while. */
	function waitLongest() {
		delay = EXECUTION_PUSH_SILENCE_REPAIR_MAX_DELAY;
		schedule();
	}
	function isAtLongestDelay() {
		return delay === EXECUTION_PUSH_SILENCE_REPAIR_MAX_DELAY;
	}
	function onVisibilityChange() {
		if (document.hidden || !isSilentWhileHidden) return;
		isSilentWhileHidden = false;
		if (getExecutionId() !== void 0) onSilence();
	}
	function start() {
		isStarted = true;
		document.addEventListener("visibilitychange", onVisibilityChange);
		stopWatch = watch(getExecutionId, arm, { immediate: true });
	}
	function stop() {
		isStarted = false;
		document.removeEventListener("visibilitychange", onVisibilityChange);
		stopWatch?.();
		stopWatch = void 0;
		clear();
	}
	return {
		arm,
		backOff,
		waitLongest,
		isAtLongestDelay,
		clear,
		start,
		stop
	};
}
// src/app/composables/usePushConnection/executionPushRepair/utils.ts
function isSettled(task) {
	return task.executionStatus === "success" || task.executionStatus === "error";
}
function isParked(task) {
	return task.executionStatus === "waiting" && task.metadata?.subExecution === void 0;
}
function isStillRunning(task) {
	return task.executionStatus === "running" || task.executionStatus === "waiting" && task.metadata?.subExecution !== void 0;
}
function countFetchedSettled(fetchedTasks, liveTasks) {
	const newParked = fetchedTasks.filter(isParked).length - liveTasks.filter(isParked).length;
	return fetchedTasks.filter(isSettled).length + Math.max(0, newParked);
}
function isLastFetchedTheStoppedRun(fetchedTasks, liveTasks, stoppedRun) {
	const lastFetched = fetchedTasks.at(-1);
	if (lastFetched === void 0) return false;
	if (fetchedTasks.length === liveTasks.length + 1) return isSettled(lastFetched) || isParked(lastFetched);
	const lastLive = liveTasks.at(-1);
	return fetchedTasks.length === liveTasks.length && lastLive?.executionStatus === "waiting" && lastLive.executionIndex === stoppedRun.executionIndex && isSettled(lastFetched);
}
function isSameRun(a, b) {
	return a.nodeName === b.nodeName && a.executionIndex === b.executionIndex;
}
/**
* Decides which spinners the fetched execution proves finished.
*
* The REST `executionIndex` comes from another counter than the push one, so
* it matches runs by node name and counts only. A node stops only when the
* server has no running entry for it and has at least as many settled runs as
* the editor knows (settled plus in flight). This keeps a loop iteration that
* still runs.
*/
function planExecutionPushRepair(input) {
	const plan = {
		runsToStop: [],
		tasksToWrite: []
	};
	const rememberedRunsInFlight = input.rememberedRuns.filter((run) => input.runsInFlight.some((current) => isSameRun(run, current)));
	const nodeNames = new Set(rememberedRunsInFlight.map((run) => run.nodeName));
	for (const nodeName of nodeNames) {
		const fetchedTasks = input.fetchedRunData[nodeName] ?? [];
		if (fetchedTasks.some(isStillRunning)) continue;
		const liveTasks = input.liveRunData[nodeName] ?? [];
		if (countFetchedSettled(fetchedTasks, liveTasks) < liveTasks.filter(isSettled).length + input.runsInFlight.filter((run) => run.nodeName === nodeName).length) continue;
		const runsToStop = rememberedRunsInFlight.filter((run) => run.nodeName === nodeName);
		plan.runsToStop.push(...runsToStop);
		const lastFetched = fetchedTasks.at(-1);
		if (runsToStop.length !== 1 || lastFetched === void 0 || !isLastFetchedTheStoppedRun(fetchedTasks, liveTasks, runsToStop[0])) continue;
		const startedRun = input.startedRuns[nodeName]?.at(-1);
		if (!startedRun || startedRun.executionIndex !== runsToStop[0].executionIndex) continue;
		plan.tasksToWrite.push({
			nodeName,
			task: {
				...lastFetched,
				executionIndex: startedRun.executionIndex,
				startTime: startedRun.startTime
			}
		});
	}
	return plan;
}
/**
* Keys the runs of the progress read by node name, as the canvas does. A run of
* a node that the workflow no longer has is left out.
*/
function toRunDataByNodeName(runsByNodeId, getNodeName) {
	const runData = /* @__PURE__ */ new Map();
	for (const [nodeId, runs] of Object.entries(runsByNodeId)) {
		const nodeName = getNodeName(nodeId);
		if (nodeName !== void 0) runData.set(nodeName, runs);
	}
	return Object.fromEntries(runData);
}
/** The execution that a push message belongs to, when it is an execution message. */
function getPushExecutionId(event) {
	switch (event.type) {
		case "executionStarted":
		case "executionWaiting":
		case "executionFinished":
		case "executionRecovered":
		case "agentNodeProgress":
		case "nodeExecuteBefore":
		case "nodeExecuteAfter":
		case "nodeExecuteAfterData": return event.data.executionId;
		default: return;
	}
}
/** True when the next number of the same run skips at least one number. */
function isSequenceGap(last, next) {
	return last?.executionId === next.executionId && next.sequenceNumber > last.sequenceNumber + 1;
}
function startsUnderRunningParent({ connectionsByDestination, nodeName, isNodeExecuting }) {
	return getParentNodes(connectionsByDestination, nodeName, NodeConnectionTypes.Main, 1).some((parent) => isNodeExecuting(parent) && !getParentNodes(connectionsByDestination, parent, NodeConnectionTypes.Main).includes(nodeName));
}
// src/app/composables/usePushConnection/executionPushRepair/useExecutionPushRepair.ts
/**
* Repairs the canvas when an execution push message is lost. The server sends
* each message once, so the editor fetches the tracked run and settles it, or
* stops the spinners that the answer proves finished. Only an engine v2 run
* gets the spinner repair and the gap, child and silence checks.
*/
function useExecutionPushRepair({ workflowDocumentStore, settle }) {
	let repairInFlight = false;
	let pendingTrigger;
	let lastSequence;
	let sawPushDuringFetch = false;
	const silenceTimer = useExecutionPushSilenceTimer({
		getExecutionId: getActiveV2ExecutionId,
		onSilence: () => {
			if (getExecutionState().executingNode.getRunsInFlight().length > 0 && !silenceTimer.isAtLongestDelay()) {
				silenceTimer.waitLongest();
				return;
			}
			repair("silence");
		}
	});
	function getExecutionState() {
		return useWorkflowExecutionStateStore(workflowDocumentStore.value.documentId);
	}
	function getActiveV2ExecutionId() {
		const executionId = getExecutionState().activeExecutionId;
		return executionId && isEngineV2ExecutionId(executionId) ? executionId : void 0;
	}
	function applyRepairPlan({ executionId, executionState, rememberedRuns, fetchedRunData }) {
		const executionDataStore = useExecutionDataStore(createExecutionDataId(executionId));
		const startedData = executionDataStore.executionStartedData;
		const plan = planExecutionPushRepair({
			rememberedRuns,
			runsInFlight: executionState.executingNode.getRunsInFlight(),
			liveRunData: executionDataStore.execution?.data?.resultData.runData ?? {},
			fetchedRunData,
			startedRuns: startedData?.[0] === executionId ? startedData[1] : {}
		});
		for (const { nodeName, task } of plan.tasksToWrite) executionDataStore.updateNodeExecutionStatus({
			executionId,
			nodeName,
			data: task,
			itemCountByConnectionType: {}
		});
		for (const run of plan.runsToStop) {
			executionState.executingNode.removeExecutingNode(run.nodeName, run.executionIndex);
			executionState.clearAgentNodeProgress(run.nodeName);
		}
		return plan.tasksToWrite.length > 0 || plan.runsToStop.length > 0;
	}
	function isStale(documentId, executionId) {
		return workflowDocumentStore.value.documentId !== documentId || useWorkflowExecutionStateStore(documentId).activeExecutionId !== executionId;
	}
	async function fetchAndApply() {
		const documentId = workflowDocumentStore.value.documentId;
		const executionState = useWorkflowExecutionStateStore(documentId);
		const executionId = getActiveV2ExecutionId();
		if (executionId === void 0) return;
		const rememberedRuns = executionState.executingNode.getRunsInFlight();
		const workflowsStore = useWorkflowsStore();
		const backOffUnlessStale = () => {
			if (!isStale(documentId, executionId) && !sawPushDuringFetch) silenceTimer.backOff();
		};
		let progress;
		sawPushDuringFetch = false;
		try {
			progress = await workflowsStore.getExecutionProgress(executionId);
		} catch (error) {
			if (!(error instanceof ResponseError && error.httpStatusCode === 404)) {
				backOffUnlessStale();
				return;
			}
		}
		if (isStale(documentId, executionId)) return;
		if (!progress || isTerminalExecutionStatus(progress.status)) {
			let execution;
			try {
				execution = await workflowsStore.getExecution(executionId);
			} catch {
				backOffUnlessStale();
				return;
			}
			if (!isStale(documentId, executionId)) settle(executionState, execution);
			return;
		}
		if (!hasExecutionDataStore(createExecutionDataId(executionId))) return;
		const changed = applyRepairPlan({
			executionId,
			executionState,
			rememberedRuns,
			fetchedRunData: toRunDataByNodeName(progress.runsByNodeId, (nodeId) => workflowDocumentStore.value.getNodeById(nodeId)?.name)
		});
		const hasRunsInFlight = executionState.executingNode.getRunsInFlight().length > 0;
		if (progress.status === "waiting" && !hasRunsInFlight) return;
		if (changed) silenceTimer.arm();
		else if (!sawPushDuringFetch) silenceTimer.backOff();
	}
	/** Fetches the tracked run and repairs the canvas. Runs one request at a time. */
	async function repair(trigger) {
		if (repairInFlight) {
			pendingTrigger = trigger;
			return;
		}
		repairInFlight = true;
		try {
			await fetchAndApply();
		} finally {
			repairInFlight = false;
		}
		const nextTrigger = pendingTrigger;
		pendingTrigger = void 0;
		if (nextTrigger) await repair(nextTrigger);
	}
	/** Checks each push message for a sign of a lost message. Call it before the handler. */
	function onPushMessage(event) {
		const executionId = getActiveV2ExecutionId();
		if (executionId === void 0 || getPushExecutionId(event) !== executionId) return;
		if (event.type === "executionFinished") {
			silenceTimer.clear();
			return;
		}
		silenceTimer.arm();
		sawPushDuringFetch = true;
		if (event.type !== "nodeExecuteBefore" && event.type !== "nodeExecuteAfter") return;
		const sequence = {
			executionId,
			sequenceNumber: event.data.sequenceNumber
		};
		const isGap = isSequenceGap(lastSequence, sequence);
		lastSequence = sequence;
		if (isGap) repair("sequence_gap");
		else if (event.type === "nodeExecuteBefore" && startsUnderRunningParent({
			connectionsByDestination: workflowDocumentStore.value.connectionsByDestinationNode,
			nodeName: event.data.nodeName,
			isNodeExecuting: getExecutionState().executingNode.isNodeExecuting
		})) repair("child_started");
	}
	return {
		repair,
		onPushMessage,
		start: silenceTimer.start,
		stop: silenceTimer.stop
	};
}
// src/app/composables/usePushConnection/usePushConnection.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
function usePushConnection({ router }) {
	const pushStore = usePushConnectionStore();
	const workflowDocumentStore = injectWorkflowDocumentStore();
	const { executionSuccessToasts, executionErrorToasts } = useEditorContext();
	const toast = useToast();
	const i18n = useI18n();
	const { enqueue } = createEventQueue(processEvent);
	const executionPushRepair = useExecutionPushRepair({
		workflowDocumentStore,
		settle: settleTrackedExecution
	});
	const removeEventListener = ref(null);
	const stopReconnectResync = ref(null);
	function initialize() {
		removeEventListener.value = pushStore.addEventListener((message) => {
			enqueue(message);
		});
		stopReconnectResync.value = watch(() => pushStore.isConnected, (isConnected) => {
			if (!isConnected) return;
			const { activeExecutionId } = useWorkflowExecutionStateStore(workflowDocumentStore.value.documentId);
			if (activeExecutionId && isEngineV2ExecutionId(activeExecutionId)) executionPushRepair.repair("reconnect");
			else resyncTrackedExecution();
		});
		executionPushRepair.start();
	}
	function terminate() {
		if (typeof removeEventListener.value === "function") removeEventListener.value();
		if (typeof stopReconnectResync.value === "function") stopReconnectResync.value();
		executionPushRepair.stop();
	}
	async function resyncTrackedExecution() {
		const executionState = useWorkflowExecutionStateStore(workflowDocumentStore.value.documentId);
		const executionId = executionState.activeExecutionId;
		if (typeof executionId === "string") {
			let execution;
			try {
				execution = await useWorkflowsStore().getExecution(executionId);
			} catch {
				return;
			}
			if (executionState.activeExecutionId === executionId) settleTrackedExecution(executionState, execution);
		}
	}
	function settleTrackedExecution(executionState, execution) {
		if (!execution) {
			executionState.setActiveExecutionId(void 0);
			executionState.executingNode.clearNodeExecutionQueue();
			if (executionErrorToasts.value) toast.showMessage({
				title: i18n.baseText("pushConnection.executionNotSaved"),
				message: i18n.baseText("pushConnection.executionNotSaved.message"),
				type: "warning"
			});
		} else if (isTerminalExecutionStatus(execution.status)) {
			if (execution.data) useExecutionDataStore(createExecutionDataId(execution.id)).setExecutionRunData(execution.data);
			enqueue({
				type: "executionFinished",
				data: {
					executionId: execution.id,
					workflowId: execution.workflowId ?? execution.workflowData.id,
					status: execution.status
				}
			});
		}
	}
	/**
	* Process received push message event by calling the correct handler
	*/
	async function processEvent(event) {
		executionPushRepair.onPushMessage(event);
		const options = {
			router,
			documentId: workflowDocumentStore.value.documentId,
			suppressExecutionSuccessToasts: !executionSuccessToasts.value,
			suppressExecutionErrorToasts: !executionErrorToasts.value
		};
		if (has(event.type)) return;
		switch (event.type) {
			case "agentNodeProgress": return await agentNodeProgress(event, options);
			case "testWebhookDeleted": return await testWebhookDeleted(event, options);
			case "testWebhookReceived": return await testWebhookReceived(event, options);
			case "reloadNodeType": return await reloadNodeType(event);
			case "removeNodeType": return await removeNodeType(event);
			case "nodeDescriptionUpdated": return await nodeDescriptionUpdated(event);
			case "nodeExecuteBefore": return await nodeExecuteBefore(event, options);
			case "nodeExecuteAfter": return await nodeExecuteAfter(event, options);
			case "nodeExecuteAfterData": return await nodeExecuteAfterData(event, options);
			case "executionStarted": return await executionStarted(event, options);
			case "sendWorkerStatusMessage": return await sendWorkerStatusMessage(event);
			case "sendConsoleMessage": return await sendConsoleMessage(event);
			case "workflowFailedToActivate": return await workflowFailedToActivate(event, options);
			case "workflowPartiallyActivated": return await workflowPartiallyActivated(event, options);
			case "executionFinished": return await executionFinished(event, options);
			case "executionRecovered": return await executionRecovered(event, options);
			case "workflowActivated": return await workflowActivated(event, options);
			case "workflowDeactivated": return await workflowDeactivated(event, options);
			case "workflowAutoDeactivated": return await workflowAutoDeactivated(event, options);
			case "workflowSettingsUpdated": return await workflowSettingsUpdated(event, options);
			case "updateBuilderCredits": return await builderCreditsUpdated(event);
		}
	}
	return {
		initialize,
		terminate
	};
}
export { useOrchestrationStore as n, usePushConnection as t };
