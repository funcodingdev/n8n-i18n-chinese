import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode, vo as defineStore } from "./vendor-DVQduz7e.js";
import { ND as useRootStore, OI as isRecord, XO as makeRestApiRequest, fz as _plugin_vue_export_helper_default, nz as N8nTooltip_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as useAgentThreadTitleUpdates } from "./useAgentThreadTitleUpdates-DhhJ2d_P.js";
import { i as resolveToolNameForDisplay, n as getToolNameTranslationKey, t as formatToolNameForDisplay } from "./toolDisplayName-CWePeLQD.js";
import { N as isDelegateSubAgentTool, n as backgroundJobResultLabel, s as parseGuardrailStopOutput, u as convertDbMessages, w as resolveToolCatalogCall } from "./background-job-labels-36zwpXnw.js";
// src/features/agents/composables/useAgentThreadsApi.ts
function defaultAgentSessionFilters() {
	return {
		status: "all",
		origin: "all",
		startDate: "",
		endDate: ""
	};
}
/** `/projects/:projectId/agents/v2/:agentId`, with both segments percent-encoded. */
var agentBasePath = (projectId, agentId) => `/projects/${encodeURIComponent(projectId)}/agents/v2/${encodeURIComponent(agentId)}`;
var listThreads = async (context, projectId, agentId, options) => {
	const params = new URLSearchParams({ limit: String(options.limit) });
	if (options.cursor) params.set("cursor", options.cursor);
	if (options.previewOnly) params.set("previewOnly", "true");
	const { filters } = options;
	const sessionIds = options.sessionIds ?? filters?.sessionIds;
	if (sessionIds) params.set("sessionIds", sessionIds.join(","));
	if (filters?.status && filters.status !== "all") params.set("status", filters.status);
	if (filters?.origin && filters.origin !== "all") params.set("origin", filters.origin);
	if (filters?.startDate) params.set("updatedAfter", new Date(filters.startDate).toISOString());
	if (filters?.endDate) params.set("updatedBefore", new Date(filters.endDate).toISOString());
	return await makeRestApiRequest(context, "GET", `${agentBasePath(projectId, agentId)}/threads?${params.toString()}`);
};
/**
* A system agent thread loads through the system agent routes, which find its
* project from the thread. The project route loads project agents only.
*/
var listAttentionFlags = async (context, projectId, agentId, type) => {
	const query = type ? `?${new URLSearchParams({ type }).toString()}` : "";
	return await makeRestApiRequest(context, "GET", `${agentBasePath(projectId, agentId)}/attention-flags${query}`);
};
/** Send only flag IDs from a list response. A new error on the same session gets a new ID. */
var dismissAttentionFlags = async (context, projectId, agentId, body) => {
	return await makeRestApiRequest(context, "POST", `${agentBasePath(projectId, agentId)}/attention-flags/dismiss`, body);
};
var getThreadDetail = async (context, projectId, agentId, threadId, channel = "chat") => {
	const path = channel === "system" ? `/agents/system/${encodeURIComponent(agentId)}/threads/${encodeURIComponent(threadId)}/detail` : `${agentBasePath(projectId, agentId)}/threads/${encodeURIComponent(threadId)}`;
	return await makeRestApiRequest(context, "GET", path);
};
var deleteThread = async (context, projectId, agentId, threadId) => {
	return await makeRestApiRequest(context, "DELETE", `${agentBasePath(projectId, agentId)}/threads/${encodeURIComponent(threadId)}`);
};
var resumeTaskApproval = async (context, projectId, agentId, threadId, body) => {
	return await makeRestApiRequest(context, "POST", `${agentBasePath(projectId, agentId)}/threads/${encodeURIComponent(threadId)}/approval`, body);
};
var stopSession = async (context, projectId, agentId, threadId) => {
	return await makeRestApiRequest(context, "POST", `${agentBasePath(projectId, agentId)}/threads/${encodeURIComponent(threadId)}/stop`);
};
var exportThreadToLangSmith = async (context, projectId, agentId, threadId) => {
	return await makeRestApiRequest(context, "POST", `${agentBasePath(projectId, agentId)}/threads/${encodeURIComponent(threadId)}/langsmith-export`);
};
// src/features/agents/agentSessions.store.ts
init_reactivity_esm_bundler();
var ITEMS_PER_PAGE = 20;
var AUTO_REFRESH_INTERVAL_MS = 5e3;
var useAgentSessionsStore = defineStore("agentSessions", () => {
	const threads = ref([]);
	const attentionFlags = ref([]);
	let latestAttentionFlagsRequestId = 0;
	let attentionFlagsTarget = null;
	const previewThreads = ref([]);
	const previewLoading = ref(false);
	const nextCursor = ref(null);
	const loading = ref(false);
	const autoRefresh = ref(true);
	const filters = ref(defaultAgentSessionFilters());
	let refreshTimer = null;
	let currentProjectId = null;
	let currentAgentId = null;
	let autoRefreshActive = false;
	let latestRefreshId = 0;
	let latestPreviewRequestId = 0;
	let previewTarget = null;
	function keyFor(projectId, agentId, value) {
		return `${projectId}:${agentId}:${JSON.stringify(value)}`;
	}
	let latestKey = null;
	async function fetchThreads(projectId, agentId, options = {}) {
		await Promise.all([
			fetchHistoryThreads(projectId, agentId, options),
			fetchAttentionFlags(projectId, agentId),
			fetchPreviewThreads(projectId, agentId)
		]);
	}
	/** Fetches unreviewed session errors. A failure here must not block the session list. */
	async function fetchAttentionFlags(projectId, agentId) {
		const target = `${projectId}:${agentId}`;
		if (attentionFlagsTarget !== target) attentionFlags.value = [];
		attentionFlagsTarget = target;
		const requestId = ++latestAttentionFlagsRequestId;
		try {
			const flags = await listAttentionFlags(useRootStore().restApiContext, projectId, agentId, "session-error");
			if (requestId !== latestAttentionFlagsRequestId) return;
			attentionFlags.value = flags;
		} catch {}
	}
	async function dismissAttentionFlags$1(projectId, agentId, flags) {
		if (flags.length === 0) return;
		await dismissAttentionFlags(useRootStore().restApiContext, projectId, agentId, {
			type: "session-error",
			flagIds: flags.map(({ id }) => id)
		});
		if (attentionFlagsTarget !== `${projectId}:${agentId}`) return;
		const dismissedIds = new Set(flags.map(({ id }) => id));
		/** Discard an in-flight list response that could still hold the dismissed flags. */
		latestAttentionFlagsRequestId++;
		attentionFlags.value = attentionFlags.value.filter(({ id }) => !dismissedIds.has(id));
	}
	async function fetchPreviewThreads(projectId, agentId) {
		const target = `${projectId}:${agentId}`;
		if (previewTarget !== target) previewThreads.value = [];
		previewTarget = target;
		const requestId = ++latestPreviewRequestId;
		previewLoading.value = true;
		try {
			const page = await listThreads(useRootStore().restApiContext, projectId, agentId, {
				limit: ITEMS_PER_PAGE,
				previewOnly: true
			});
			if (requestId !== latestPreviewRequestId) return;
			previewThreads.value = page.threads;
		} finally {
			if (requestId === latestPreviewRequestId) previewLoading.value = false;
		}
	}
	async function fetchHistoryThreads(projectId, agentId, options) {
		currentProjectId = projectId;
		currentAgentId = agentId;
		const requestedFilters = options.filters ?? filters.value;
		const key = keyFor(projectId, agentId, requestedFilters);
		latestKey = key;
		loading.value = true;
		try {
			const page = await listThreads(useRootStore().restApiContext, projectId, agentId, {
				limit: ITEMS_PER_PAGE,
				filters: requestedFilters
			});
			if (latestKey !== key) return;
			threads.value = page.threads;
			nextCursor.value = page.nextCursor;
		} finally {
			if (latestKey === key) loading.value = false;
		}
	}
	/**
	* Background refresh used by the polling timer and visibility-change
	* handler. Unlike `fetchThreads` it:
	*   - Does not flip `loading` (avoids flashing the "Load more" button's
	*     spinner on every tick).
	*   - Re-fetches the currently loaded range so filters are re-evaluated
	*     without collapsing the list back to its first page.
	*/
	async function refreshThreads(projectId, agentId) {
		if (currentProjectId !== projectId || currentAgentId !== agentId) return;
		await Promise.all([
			refreshHistoryThreads(projectId, agentId),
			fetchAttentionFlags(projectId, agentId),
			fetchPreviewThreads(projectId, agentId).catch(() => {})
		]);
	}
	async function refreshHistoryThreads(projectId, agentId) {
		const requestedFilters = filters.value;
		const key = keyFor(projectId, agentId, requestedFilters);
		if (latestKey !== null && latestKey !== key) return;
		const refreshId = ++latestRefreshId;
		const threadCount = threads.value.length;
		const cursor = nextCursor.value;
		try {
			const rootStore = useRootStore();
			const limit = Math.max(threads.value.length, ITEMS_PER_PAGE);
			let page = await listThreads(rootStore.restApiContext, projectId, agentId, {
				limit,
				filters: requestedFilters
			});
			if (latestKey !== key || refreshId !== latestRefreshId) return;
			const refreshed = [...page.threads];
			const seen = new Set(refreshed.map(({ id }) => id));
			while (refreshed.length < limit && page.nextCursor) {
				page = await listThreads(rootStore.restApiContext, projectId, agentId, {
					limit: limit - refreshed.length,
					cursor: page.nextCursor,
					filters: requestedFilters
				});
				if (latestKey !== key || refreshId !== latestRefreshId) return;
				refreshed.push(...page.threads.filter(({ id }) => !seen.has(id)));
				for (const { id } of page.threads) seen.add(id);
			}
			if (loading.value || threads.value.length !== threadCount || nextCursor.value !== cursor) return;
			threads.value = refreshed;
			nextCursor.value = page.nextCursor;
		} catch {}
	}
	async function loadMore(projectId, agentId) {
		if (!nextCursor.value || loading.value) return;
		const key = keyFor(projectId, agentId, filters.value);
		if (latestKey !== null && latestKey !== key) return;
		loading.value = true;
		try {
			const page = await listThreads(useRootStore().restApiContext, projectId, agentId, {
				limit: ITEMS_PER_PAGE,
				cursor: nextCursor.value,
				filters: filters.value
			});
			if (latestKey !== key) return;
			const seen = new Set(threads.value.map((t) => t.id));
			const fresh = page.threads.filter((t) => !seen.has(t.id));
			threads.value.push(...fresh);
			nextCursor.value = page.nextCursor;
		} finally {
			if (latestKey === key) loading.value = false;
		}
	}
	async function resumeTaskApproval$1(projectId, agentId, threadId, body) {
		await resumeTaskApproval(useRootStore().restApiContext, projectId, agentId, threadId, body);
	}
	async function getThreadDetail$1(projectId, agentId, threadId, channel) {
		return await getThreadDetail(useRootStore().restApiContext, projectId, agentId, threadId, channel);
	}
	function upsertThread(thread) {
		const index = threads.value.findIndex(({ id }) => id === thread.id);
		if (index === -1) threads.value.push(thread);
		else threads.value.splice(index, 1, thread);
		previewThreads.value = previewThreads.value.filter(({ id }) => id !== thread.id);
		if (thread.canContinueInPreview) {
			previewThreads.value.push(thread);
			previewThreads.value.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
		}
	}
	/** Shows a generated title as soon as the server stores it, before the turn ends. */
	function applyGeneratedTitle({ projectId, agentId, threadId, title, emoji }) {
		const matches = (thread) => thread.id === threadId && thread.projectId === projectId && thread.agentId === agentId;
		const retitle = (list) => list.map((thread) => matches(thread) ? {
			...thread,
			title,
			emoji: emoji ?? thread.emoji
		} : thread);
		threads.value = retitle(threads.value);
		const knownInPreview = previewThreads.value.some(matches);
		previewThreads.value = retitle(previewThreads.value);
		if (!knownInPreview && previewTarget === `${projectId}:${agentId}`) fetchPreviewThreads(projectId, agentId).catch(() => {});
	}
	useAgentThreadTitleUpdates(applyGeneratedTitle);
	async function deleteThread$1(projectId, agentId, threadId) {
		await deleteThread(useRootStore().restApiContext, projectId, agentId, threadId);
		if (currentProjectId !== projectId || currentAgentId !== agentId) return;
		threads.value = threads.value.filter((t) => t.id !== threadId);
		previewThreads.value = previewThreads.value.filter((t) => t.id !== threadId);
	}
	async function exportThreadToLangSmith$1(projectId, agentId, threadId) {
		return await exportThreadToLangSmith(useRootStore().restApiContext, projectId, agentId, threadId);
	}
	async function setFilters(projectId, agentId, value) {
		if (JSON.stringify(filters.value) === JSON.stringify(value)) return;
		filters.value = { ...value };
		threads.value = [];
		nextCursor.value = null;
		await fetchThreads(projectId, agentId);
	}
	function scheduleAutoRefresh() {
		if (!autoRefreshActive || !autoRefresh.value || !currentProjectId || !currentAgentId) return;
		refreshTimer = setTimeout(async () => {
			refreshTimer = null;
			if (currentProjectId && currentAgentId && !document.hidden) await refreshThreads(currentProjectId, currentAgentId);
			if (autoRefreshActive) scheduleAutoRefresh();
		}, AUTO_REFRESH_INTERVAL_MS);
	}
	function startAutoRefresh() {
		stopAutoRefresh();
		if (!autoRefresh.value || !currentProjectId || !currentAgentId) return;
		autoRefreshActive = true;
		scheduleAutoRefresh();
	}
	function stopAutoRefresh() {
		autoRefreshActive = false;
		if (refreshTimer) {
			clearTimeout(refreshTimer);
			refreshTimer = null;
		}
	}
	function reset() {
		stopAutoRefresh();
		threads.value = [];
		previewThreads.value = [];
		previewLoading.value = false;
		previewTarget = null;
		attentionFlags.value = [];
		attentionFlagsTarget = null;
		latestAttentionFlagsRequestId++;
		latestPreviewRequestId++;
		nextCursor.value = null;
		loading.value = false;
		currentProjectId = null;
		currentAgentId = null;
		latestKey = null;
		filters.value = defaultAgentSessionFilters();
	}
	return {
		threads,
		attentionFlags,
		dismissAttentionFlags: dismissAttentionFlags$1,
		previewThreads,
		previewLoading,
		nextCursor,
		loading,
		autoRefresh,
		filters,
		fetchThreads,
		refreshThreads,
		loadMore,
		getThreadDetail: getThreadDetail$1,
		resumeTaskApproval: resumeTaskApproval$1,
		upsertThread,
		applyGeneratedTitle,
		deleteThread: deleteThread$1,
		exportThreadToLangSmith: exportThreadToLangSmith$1,
		setFilters,
		startAutoRefresh,
		stopAutoRefresh,
		reset
	};
});
// src/features/agents/components/AgentGoldMedalIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["data-filled"];
var _hoisted_2 = ["fill"];
var AgentGoldMedalIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentGoldMedalIcon",
	props: { filled: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		/**
		* The medal of a gold case: a disc with two ribbon tails. A filled disc is a gold case. An outlined
		* disc is any other session. It takes the color of the text that surrounds it.
		*/
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("svg", {
				class: normalizeClass(_ctx.$style.medal),
				viewBox: "0 0 16 16",
				fill: "none",
				"aria-hidden": "true",
				"data-test-id": "agent-gold-medal-icon",
				"data-filled": props.filled
			}, [_cache[0] || (_cache[0] = createBaseVNode("path", {
				d: "M5.5 1.75 6.9 5.2M10.5 1.75 9.1 5.2",
				stroke: "currentColor",
				"stroke-width": "1.5",
				"stroke-linecap": "round"
			}, null, -1)), createBaseVNode("circle", {
				cx: "8",
				cy: "10.25",
				r: "3.5",
				fill: props.filled ? "currentColor" : "none",
				stroke: "currentColor",
				"stroke-width": "1.5"
			}, null, 8, _hoisted_2)], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": { medal: "_medal_1orou_1" } }]]);
// src/features/agents/utils/token-count.ts
/**
* Locale is fixed to `en` so the suffixes stay K / M / B in every UI language.
*/
var compactTokenFormatter = new Intl.NumberFormat("en", {
	notation: "compact",
	compactDisplay: "short",
	maximumFractionDigits: 1
});
/**
* Formats a token count in a short form, for example 100, 1.3K, 2.4M, 1.9B.
*/
function formatTokenCount(tokens) {
	if (!Number.isFinite(tokens)) return String(tokens);
	return compactTokenFormatter.format(tokens);
}
// src/features/agents/utils/background-task-timeline.ts
var backgroundTaskPresentation = {
	running: {
		icon: void 0,
		labelKey: "agentSessions.timeline.taskRunning",
		activity: "running"
	},
	suspended: {
		icon: "hourglass",
		labelKey: "agentSessions.timeline.taskSuspended",
		activity: "waiting"
	},
	paused: {
		icon: "circle-pause",
		labelKey: "agentSessions.timeline.taskPaused",
		activity: "waiting"
	},
	completed: {
		icon: "circle-check",
		labelKey: "agentSessions.timeline.taskCompleted",
		activity: "completed"
	},
	failed: {
		icon: "circle-x",
		labelKey: "agentSessions.timeline.taskFailed",
		activity: "failed"
	},
	cancelled: {
		icon: "circle-x",
		labelKey: "agentSessions.timeline.taskCancelled",
		activity: "interrupted"
	}
};
/**
* Preserve execution order. Insert tasks before the first later execution timestamp.
* Keep equal task timestamps stable. Append tasks without a finite timestamp.
*/
function insertBackgroundTaskTimelineItems(executionItems, taskItems) {
	const sortedTasks = [...taskItems].sort((a, b) => {
		const aTime = Number.isFinite(a.timestamp) ? a.timestamp : Infinity;
		const bTime = Number.isFinite(b.timestamp) ? b.timestamp : Infinity;
		return aTime === bTime ? 0 : aTime - bTime;
	});
	const items = [];
	let taskIndex = 0;
	for (const item of executionItems) {
		while (Number.isFinite(item.timestamp) && taskIndex < sortedTasks.length && Number.isFinite(sortedTasks[taskIndex].timestamp) && sortedTasks[taskIndex].timestamp < item.timestamp) items.push(sortedTasks[taskIndex++]);
		items.push(item);
	}
	items.push(...sortedTasks.slice(taskIndex));
	return items;
}
/** Keep one item per task in the current group. */
function backgroundTasksToTimelineItems(tasks) {
	return tasks.map((task) => ({
		kind: "background-task",
		executionId: `background-task:${task.id}`,
		timestamp: Date.parse(task.startedAt),
		endTimestamp: task.settledAt ? Date.parse(task.settledAt) : void 0,
		activityStatus: backgroundTaskPresentation[task.status].activity,
		content: task.title,
		backgroundTask: task
	}));
}
// src/features/agents/session-timeline.utils.ts
var LOAD_SKILL_TOOL_NAME = "load_skill";
var MEMORY_ACTIONS = {
	recall_memory: "recall",
	flag_memory: "flag"
};
var GUARDRAIL_STOP_MESSAGE_KEYS = {
	"budget.session": "agentSessions.timeline.guardrailStop.session",
	"budget.monthly": "agentSessions.timeline.guardrailStop.monthly",
	"budget.credits": "agentSessions.timeline.guardrailStop.credits",
	"budget.freeCredits": "agentSessions.timeline.guardrailStop.freeCredits"
};
function endTimestampOf(item) {
	return item.endTimestamp ?? item.timestamp;
}
/** A `delegate_subagent` tool call — rendered as a sub-agent (bot icon) rather than a plain tool. */
function isSubAgentTimelineItem(item) {
	return item.kind === "tool" && isDelegateSubAgentTool(item.toolName);
}
function errorTextFromValue(value) {
	if (typeof value === "string" && value.length > 0) return value;
	if (isRecord(value) && typeof value.message === "string" && value.message.length > 0) return value.message;
	return "";
}
/** MCP CallToolResult stores the message in structuredContent.error or text content. */
function mcpErrorMessage(output) {
	if (isRecord(output.structuredContent)) {
		const fromStructured = errorTextFromValue(output.structuredContent.error);
		if (fromStructured) return fromStructured;
	}
	if (!Array.isArray(output.content)) return "";
	for (const block of output.content) {
		if (!isRecord(block) || block.type !== "text" || typeof block.text !== "string") continue;
		const text = block.text.trim();
		if (!text) continue;
		try {
			const parsed = JSON.parse(text);
			if (typeof parsed === "string" && parsed.length > 0) return parsed;
			if (isRecord(parsed)) {
				const fromJson = errorTextFromValue(parsed.error);
				if (fromJson) return fromJson;
			}
		} catch {
			return text;
		}
	}
	return "";
}
function isToolCallKind(item) {
	return item.kind === "tool" || item.kind === "skill" || item.kind === "workflow" || item.kind === "node";
}
/** The tool guardrail that stopped a failed tool call, if one did. */
function timelineItemGuardrailStop(item) {
	if (!isToolCallKind(item)) return void 0;
	if (!(item.toolOutcome === "error" || item.toolOutcome === void 0 && item.toolSuccess === false)) return void 0;
	const output = item.toolOutput;
	if (typeof output === "string") return parseGuardrailStopOutput(output);
	if (!isRecord(output)) return void 0;
	return parseGuardrailStopOutput(errorTextFromValue(output.error) || errorTextFromValue(output));
}
/**
* A tool/workflow/node call is failed when the runtime recorded an error
* outcome, or when a built-in tool returned a soft-failure payload instead
* of throwing. In-flight calls without output are not failed.
*/
function isErroredToolCallTimelineItem(item) {
	if (!isToolCallKind(item)) return false;
	if (timelineItemGuardrailStop(item)) return false;
	if (item.toolOutcome === "error") return true;
	if (item.toolOutcome === void 0 && item.toolSuccess === false) return true;
	if (!isRecord(item.toolOutput)) return false;
	const { error, status, success, ok, isError } = item.toolOutput;
	return typeof error === "string" && error.length > 0 || isRecord(error) && typeof error.message === "string" && error.message.length > 0 || status === "error" || status === "failed" || success === false || ok === false || isError === true;
}
function isErroredTimelineItem(item) {
	return item.kind === "execution-error" || item.backgroundTask?.status === "failed" || isErroredToolCallTimelineItem(item);
}
/** Extracts a human-readable error message from a failed item's tool output. */
function timelineItemErrorMessage(item) {
	if (!isErroredToolCallTimelineItem(item)) return "";
	const output = item.toolOutput;
	if (!isRecord(output)) return "";
	return errorTextFromValue(output.error) || mcpErrorMessage(output);
}
var HITL_REQUEST_LABEL_KEYS = {
	approval: "agentSessions.timeline.approvalRequested",
	interaction: "agentSessions.timeline.hitlRequested",
	wait: "agentSessions.timeline.waitRequested"
};
/** Search/filter keys resolved by the label maps in the timeline panel and table. */
var HITL_REQUEST_FILTER_KEYS = {
	approval: "approval-requested",
	interaction: "hitl-requested",
	wait: "wait-requested"
};
/** Label for a suspension row. Legacy items with no request type read as an interaction. */
function hitlRequestLabelKey(requestType) {
	return HITL_REQUEST_LABEL_KEYS[requestType ?? "interaction"];
}
function hitlTimelineNameKey(item) {
	if (item.hitlRequestType !== "approval") return void 0;
	if (item.kind === "suspension") return "agentSessions.timeline.approvalRequestForTool";
	if (item.kind === "hitl-response") return "agentSessions.timeline.approvalResponseForTool";
}
function backgroundJobSignalSummary(item, i18n) {
	const labels = (item.backgroundJobSignal?.tasks ?? []).map((job) => backgroundJobResultLabel(job, i18n));
	return new Intl.ListFormat(i18n.locale, {
		style: "long",
		type: "conjunction"
	}).format(labels);
}
/** Row name of a memory item: what the run recalled or flagged. */
function memoryTimelineName(item, i18n) {
	return i18n.baseText(item.memoryAction === "flag" ? "agentSessions.timeline.memory.flagged" : "agentSessions.timeline.memory.recalled");
}
function executionErrorLabel(item, i18n) {
	if (item.guardrailCode) return i18n.baseText("agentSessions.timeline.guardrailStop.label");
	return i18n.baseText(item.executionStatus === "interrupted" ? "agentSessions.timeline.executionInterrupted" : "agentSessions.timeline.executionFailed");
}
function executionErrorMessage(item, i18n) {
	if (item.guardrailCode) return i18n.baseText(GUARDRAIL_STOP_MESSAGE_KEYS[item.guardrailCode] ?? "agentSessions.timeline.guardrailStop.fallback");
	if (item.content) return item.content;
	return i18n.baseText(item.executionStatus === "interrupted" ? "agentSessions.timeline.executionInterruptedFallback" : "agentSessions.timeline.executionFailedFallback");
}
function linkedToolDisplayName(item, i18n) {
	return item.hitlToolDisplayName ?? item.workflowName ?? item.nodeDisplayName ?? resolveToolNameForDisplay(item.toolName, i18n, item.toolOutput);
}
function hitlTimelineName(item, i18n) {
	const toolName = linkedToolDisplayName(item, i18n);
	const nameKey = hitlTimelineNameKey(item);
	return nameKey ? i18n.baseText(nameKey, { interpolate: { toolName } }) : toolName;
}
function timelineItemStatus(item) {
	if (item.backgroundTask) return {
		kind: "background-task",
		labelKey: backgroundTaskPresentation[item.backgroundTask.status].labelKey,
		theme: item.backgroundTask.status === "failed" ? "danger" : item.backgroundTask.status === "completed" ? "success" : "outline"
	};
	if (item.kind === "hitl-response") {
		if (item.hitlResponseStatus === "approved") return {
			kind: "hitl-response",
			labelKey: "agentSessions.timeline.approved",
			theme: "success"
		};
		return {
			kind: "hitl-response",
			labelKey: item.hitlResponseStatus === "declined" ? "agentSessions.timeline.declined" : "agentSessions.timeline.responseReceived",
			theme: "outline"
		};
	}
	if (isErroredTimelineItem(item)) return {
		kind: "tool-error",
		labelKey: "agentSessions.timeline.error",
		theme: "danger"
	};
	if (timelineItemGuardrailStop(item)) return {
		kind: "tool-guardrail",
		labelKey: "agentSessions.timeline.guardrail",
		theme: "info"
	};
}
function itemFilterKey(item) {
	return item.kind;
}
function itemStatusFilterKey(item) {
	if (isErroredTimelineItem(item)) return "error";
	if (timelineItemGuardrailStop(item)) return "guardrail";
	if (item.kind === "hitl-response" && (item.hitlResponseStatus === "approved" || item.hitlResponseStatus === "declined")) return item.hitlResponseStatus;
}
function matchesTimelineFilters(item, selectedFilters) {
	if (selectedFilters.size === 0 || selectedFilters.has(itemFilterKey(item))) return true;
	const statusKey = itemStatusFilterKey(item);
	return statusKey !== void 0 && selectedFilters.has(statusKey);
}
function searchableValueText(value) {
	if (value === void 0) return void 0;
	if (value === null) return "null";
	if (typeof value === "string") return value;
	if (typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") return String(value);
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function timelineItemSearchText(item, labelForKey) {
	const parts = [];
	parts.push(labelForKey(itemFilterKey(item)));
	if (item.kind === "execution-error" && item.executionStatus === "interrupted") parts.push(labelForKey("execution-interrupted"));
	if (item.kind === "suspension") parts.push(labelForKey(HITL_REQUEST_FILTER_KEYS[item.hitlRequestType ?? "interaction"]));
	if (item.kind === "hitl-response") parts.push(labelForKey("hitl-response"));
	if (item.hitlResponseStatus) parts.push(labelForKey(item.hitlResponseStatus));
	if (isErroredTimelineItem(item)) parts.push(labelForKey("error"));
	if (timelineItemGuardrailStop(item)) parts.push(labelForKey("guardrail"));
	if (item.backgroundTask) parts.push(item.backgroundTask.title, labelForKey(`background-task-current-${item.backgroundTask.status}`));
	for (const job of item.backgroundJobSignal?.tasks ?? []) parts.push(job.title, labelForKey(`background-task-${job.status}`));
	parts.push(item.content, item.toolName, item.workflowName, item.nodeDisplayName, item.skillName, item.subAgentName, searchableValueText(item.toolInput), searchableValueText(item.toolOutput), searchableValueText(item.hitlRequest), searchableValueText(item.hitlResponse));
	if (item.toolName) parts.push(formatToolNameForDisplay(item.toolName));
	const toolKey = builtinToolLabelKey(item.toolName, item.toolOutput);
	if (toolKey) parts.push(labelForKey(toolKey));
	return parts.filter((part) => typeof part === "string").join(" ").toLowerCase();
}
function matchesSearch(item, query, labelForKey) {
	if (!query) return true;
	return timelineItemSearchText(item, labelForKey).includes(query.toLowerCase());
}
function filteredTimelineItemIndexes(items, visibleKinds, searchQuery, labelForKey) {
	return items.map((item, index) => ({
		item,
		index
	})).filter(({ item }) => matchesTimelineFilters(item, visibleKinds) && matchesSearch(item, searchQuery.trim(), labelForKey)).map(({ index }) => index);
}
function sessionBounds(items) {
	if (items.length === 0) return {
		start: 0,
		end: 1
	};
	let start = Infinity;
	let end = -Infinity;
	for (const item of items) {
		if (item.timestamp < start) start = item.timestamp;
		const e = endTimestampOf(item);
		if (e > end) end = e;
	}
	if (end <= start) end = start + 1;
	return {
		start,
		end
	};
}
function builtinToolLabelKey(toolName, output) {
	return getToolNameTranslationKey(toolName, output) ?? null;
}
function formatDuration(ms) {
	if (!Number.isFinite(ms) || ms <= 0) return "";
	if (ms < 1e3) return `${ms}ms`;
	if (ms < 6e4) return `${(ms / 1e3).toFixed(1)}s`;
	const minutes = Math.floor(ms / 6e4);
	const seconds = Math.floor(ms % 6e4 / 1e3);
	if (minutes < 60) return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`;
	const hours = Math.floor(minutes / 60);
	const remMinutes = minutes % 60;
	return remMinutes > 0 ? `${hours}h ${remMinutes}m` : `${hours}h`;
}
/**
* Cast the loose API timeline shape (`Record<string, unknown> & { type }`)
* into the discriminated union used by the renderer. The backend writes
* the same producer schema both layers expect; the API type is loose so
* `useAgentThreadsApi.ts` doesn't have to import the renderer's types.
*/
function timelineEvents(exec) {
	return exec.timeline ?? [];
}
function isDeclinedToolOutput(output) {
	return isRecord(output) && output.declined === true;
}
function isApprovalRequest(value) {
	return isRecord(value) && (value.type === "approval" || value.type === "workflow_wait" && value.approval === true);
}
function isIntegrationActionRequest(value) {
	return isRecord(value) && value.type === "integration_action";
}
function isWaitRequest(value) {
	return isRecord(value) && value.type === "workflow_wait";
}
function toolCallOutcome(event) {
	if (event.endTime === 0) return void 0;
	return event.success ? "success" : "error";
}
function toolActivityStatus(event, exec) {
	if (event.endTime !== 0) return event.success ? "completed" : "failed";
	return exec.status === "running" ? "running" : "interrupted";
}
function isSkillToolCall(event) {
	return event.kind === "skill" || event.name === LOAD_SKILL_TOOL_NAME;
}
/** Only a completed, successful memory call becomes a memory row; others stay tool rows. */
function memoryActionOf(event) {
	if (toolCallOutcome(event) !== "success") return void 0;
	return MEMORY_ACTIONS[event.name];
}
function toolCallKind(event) {
	if (event.kind === "workflow") return "workflow";
	if (event.kind === "node") return "node";
	if (isSkillToolCall(event)) return "skill";
	if (memoryActionOf(event)) return "memory";
	return "tool";
}
function skillNameFromText(value) {
	const name = /^\[Skill: ([^\]]+)\]/m.exec(value)?.[1];
	if (!name) return void 0;
	if (!name.startsWith("\"")) return name;
	if (!name.endsWith("\"")) return name.slice(1);
	try {
		const parsed = JSON.parse(name);
		return typeof parsed === "string" ? parsed : name;
	} catch {
		return name.slice(1, -1);
	}
}
function skillNameFromOutput(output) {
	if (!isRecord(output)) return void 0;
	if (typeof output.name === "string" && output.name.length > 0) return output.name;
	if (!Array.isArray(output.value)) return void 0;
	for (const part of output.value) {
		if (!isRecord(part) || typeof part.text !== "string") continue;
		const name = skillNameFromText(part.text);
		if (name) return name;
	}
}
function skillNameFromEvent(event) {
	const outputName = skillNameFromOutput(event.output);
	if (outputName) return outputName;
	if (!isRecord(event.input)) return void 0;
	if (typeof event.input.name === "string" && event.input.name.length > 0) return event.input.name;
	return typeof event.input.skillId === "string" && event.input.skillId.length > 0 ? event.input.skillId : void 0;
}
function inferHitlRequestType(event, toolCall, legacyApprovalToolCallIds) {
	if (isApprovalRequest(event.suspendPayload)) return "approval";
	if (legacyApprovalToolCallIds.has(event.toolCallId)) return "approval";
	if (isWaitRequest(event.suspendPayload)) return "wait";
	if (event.suspendPayload !== void 0) return "interaction";
	return toolCall?.kind === "node" || toolCall?.kind === "workflow" ? "approval" : "interaction";
}
function collectLegacyApprovalToolCallIds(executions) {
	const toolCallIds = /* @__PURE__ */ new Set();
	for (const exec of executions) for (const event of timelineEvents(exec)) if (event.type === "tool-call" && isDeclinedToolOutput(event.output)) toolCallIds.add(event.toolCallId);
	return toolCallIds;
}
function hitlRequestPayload(event, toolCall, requestType) {
	if (requestType === "approval") return event.suspendPayload ?? {
		type: "approval",
		toolName: event.toolName,
		args: event.input ?? toolCall?.input
	};
	if (event.suspendPayload !== void 0 && !isIntegrationActionRequest(event.suspendPayload)) return event.suspendPayload;
	return event.input ?? toolCall?.input ?? event.suspendPayload;
}
function approvalDisplayName(payload) {
	if (!isRecord(payload) || typeof payload.displayName !== "string") return void 0;
	return payload.displayName;
}
function hitlResponseStatus(requestType, response, isLegacyResponse = false) {
	if (requestType === "approval" && isRecord(response) && typeof response.approved === "boolean") return response.approved ? "approved" : "declined";
	if (isDeclinedToolOutput(response)) return "declined";
	if (isLegacyResponse && requestType === "approval") return "approved";
	return "responded";
}
function mergeResumedToolResult(item, event, exec) {
	if (!item) return;
	item.activityStatus = toolActivityStatus(event, exec);
	item.endTimestamp = event.endTime || void 0;
	if (isDeclinedToolOutput(event.output)) return;
	item.toolOutput = event.output;
	item.toolOutcome = toolCallOutcome(event);
	item.toolSuccess = event.endTime === 0 ? void 0 : event.success;
	if (item.kind === "workflow") item.workflowExecutionId = event.workflowExecutionId;
}
function hitlResponseItem(context, executionId, response, timestamp, isLegacyResponse = false) {
	return {
		kind: "hitl-response",
		executionId,
		toolName: context.toolName,
		toolCallId: context.toolCallId,
		hitlRequestType: context.requestType,
		hitlResponse: response,
		hitlResponseStatus: hitlResponseStatus(context.requestType, response, isLegacyResponse),
		hitlToolDisplayName: context.toolDisplayName,
		approvalWorkflowId: context.approvalWorkflowId,
		approvalWorkflowExecutionId: context.approvalWorkflowExecutionId,
		timestamp,
		endTimestamp: timestamp,
		workflowName: context.toolCall?.workflowName,
		nodeDisplayName: context.toolCall?.nodeDisplayName
	};
}
function inputTimelineItem(input, executionId, timestamp) {
	const [message] = convertDbMessages([input]);
	if (!message) return void 0;
	return {
		kind: "user",
		executionId,
		id: `${executionId}:user:${input.id}`,
		content: message.content,
		timestamp,
		...input.author && { authorName: input.author.name },
		attachments: message.attachments?.flatMap(({ fileId, fileName, mimeType, sizeBytes }) => fileId ? [{
			id: fileId,
			fileName,
			mimeType,
			sizeBytes: sizeBytes ?? 0
		}] : [])
	};
}
function toEpoch(date) {
	return date ? new Date(date).getTime() : null;
}
/** The usage of a turn, or `undefined` when the turn recorded no tokens. */
function turnUsageOf(exec) {
	const inputTokens = exec.promptTokens ?? 0;
	const outputTokens = exec.completionTokens ?? 0;
	const totalTokens = exec.totalTokens ?? inputTokens + outputTokens;
	if (totalTokens <= 0) return void 0;
	return {
		inputTokens,
		cacheReadTokens: exec.cacheReadTokens ?? null,
		cacheWriteTokens: exec.cacheWriteTokens ?? null,
		outputTokens,
		totalTokens,
		cost: exec.cost,
		startedAt: toEpoch(exec.startedAt),
		stoppedAt: toEpoch(exec.stoppedAt)
	};
}
/**
* The token breakdown of a whole thread: the sum of its turns. The cache counts
* are `null` unless every turn reported cache data: the input of a turn without
* it would otherwise show as uncached.
*/
function threadTokenBreakdownOf(executions) {
	const sum = {
		inputTokens: 0,
		cacheReadTokens: null,
		cacheWriteTokens: null,
		outputTokens: 0,
		totalTokens: 0,
		turns: 0
	};
	let cacheRead = 0;
	let cacheWrite = 0;
	let everyTurnHasCacheData = true;
	for (const exec of executions) {
		const usage = turnUsageOf(exec);
		if (!usage) continue;
		sum.turns++;
		sum.inputTokens += usage.inputTokens;
		sum.outputTokens += usage.outputTokens;
		sum.totalTokens += usage.totalTokens;
		if (usage.cacheReadTokens === null && usage.cacheWriteTokens === null) everyTurnHasCacheData = false;
		cacheRead += usage.cacheReadTokens ?? 0;
		cacheWrite += usage.cacheWriteTokens ?? 0;
	}
	if (sum.turns > 0 && everyTurnHasCacheData) {
		sum.cacheReadTokens = cacheRead;
		sum.cacheWriteTokens = cacheWrite;
	}
	return sum;
}
/**
* Puts the usage of a turn on its last agent message, the reply that closes the
* turn. A turn without an agent message, such as one that waits for an approval,
* shows no usage row. The header total still counts it.
*/
function attachTurnUsage(items, execStart, exec) {
	const usage = turnUsageOf(exec);
	if (!usage) return;
	for (let index = items.length - 1; index >= execStart; index--) {
		const item = items[index];
		if (item.kind === "agent" && item.executionId === exec.id) {
			item.turnUsage = usage;
			return;
		}
	}
}
function flattenExecutionsToTimelineItems(executions) {
	const items = [];
	const initialToolCalls = /* @__PURE__ */ new Map();
	const initialToolItems = /* @__PURE__ */ new Map();
	const hitlContexts = /* @__PURE__ */ new Map();
	const legacyApprovalToolCallIds = collectLegacyApprovalToolCallIds(executions);
	for (const exec of executions) {
		const execStart = items.length;
		const isResumed = exec.hitlStatus === "resumed";
		let resumedTagUsed = false;
		const events = timelineEvents(exec);
		const timestamp = exec.startedAt ? new Date(exec.startedAt).getTime() : 0;
		let thinkingSegments = [];
		let thinkingItemIndex = items.length;
		const appendAgentItem = (event, insertAt = items.length) => {
			const showResumed = isResumed && !resumedTagUsed;
			if (showResumed) resumedTagUsed = true;
			const startTs = event.timestamp ?? 0;
			items.splice(insertAt, 0, {
				kind: "agent",
				executionId: exec.id,
				content: event.content,
				timestamp: startTs,
				endTimestamp: event.endTime && event.endTime > startTs ? event.endTime : void 0,
				resumed: showResumed,
				...thinkingSegments.length > 0 && { thinkingSegments }
			});
			thinkingSegments = [];
		};
		const flushThinking = () => {
			if (!thinkingSegments.length) return;
			appendAgentItem({
				type: "text",
				content: "",
				timestamp: thinkingSegments[0].startTime ?? timestamp,
				endTime: thinkingSegments.at(-1)?.endTime
			}, thinkingItemIndex);
		};
		if (exec.inputMessages !== void 0) {
			const steeredIds = new Set(events.filter((event) => event.type === "input").map((event) => event.messageId));
			for (const input of exec.inputMessages) {
				if (steeredIds.has(input.id)) continue;
				const item = inputTimelineItem(input, exec.id, timestamp);
				if (item) items.push(item);
			}
		} else if (exec.userMessage || exec.attachments?.length) items.push({
			kind: "user",
			executionId: exec.id,
			content: exec.userMessage ?? "",
			timestamp,
			...exec.author && { authorName: exec.author.name },
			...exec.attachments?.length && { attachments: exec.attachments }
		});
		for (const [eventIndex, event] of events.entries()) if (event.type === "background-task-signal") items.push({
			kind: "background-task-signal",
			executionId: exec.id,
			timestamp: event.timestamp,
			backgroundJobSignal: event.signal
		});
		else if (event.type === "input") {
			flushThinking();
			const input = exec.inputMessages?.find(({ id }) => id === event.messageId);
			if (!input) continue;
			const item = inputTimelineItem(input, exec.id, event.timestamp);
			if (item) items.push(item);
		} else if (event.type === "reasoning") {
			if (!event.content.trim()) continue;
			if (!thinkingSegments.length) thinkingItemIndex = items.length;
			thinkingSegments.push({
				id: `${exec.id}:reasoning:${eventIndex}`,
				content: event.content,
				startTime: event.timestamp,
				endTime: event.endTime
			});
		} else if (event.type === "text") appendAgentItem(event);
		else if (event.type === "tool-call") {
			const hitlContext = hitlContexts.get(event.toolCallId);
			if (hitlContext) {
				mergeResumedToolResult(hitlContext.toolItem, event, exec);
				if (!hitlContext.hasExplicitResponse) items.push(hitlResponseItem(hitlContext, exec.id, event.output, event.startTime, true));
				hitlContexts.delete(event.toolCallId);
				continue;
			}
			const isWorkflow = event.kind === "workflow";
			const isNode = event.kind === "node";
			const kind = toolCallKind(event);
			const call = resolveToolCatalogCall(event.name, event.input);
			if (event.toolCallId) initialToolCalls.set(event.toolCallId, {
				...event,
				name: call.tool,
				input: call.input
			});
			const item = {
				kind,
				executionId: exec.id,
				toolName: call.tool,
				skillName: kind === "skill" ? skillNameFromEvent(event) : void 0,
				memoryAction: kind === "memory" ? memoryActionOf(event) : void 0,
				toolCallId: event.toolCallId,
				toolInput: call.input,
				toolOutput: event.output,
				toolOutcome: toolCallOutcome(event),
				toolSuccess: event.endTime === 0 ? void 0 : event.success,
				activityStatus: toolActivityStatus(event, exec),
				timestamp: event.startTime,
				endTimestamp: event.endTime || void 0,
				workflowId: isWorkflow ? event.workflowId : void 0,
				workflowName: isWorkflow ? event.workflowName : void 0,
				workflowExecutionId: isWorkflow ? event.workflowExecutionId : void 0,
				workflowTriggerType: isWorkflow ? event.triggerType : void 0,
				nodeType: isNode ? event.nodeType : void 0,
				nodeTypeVersion: isNode ? event.nodeTypeVersion : void 0,
				nodeDisplayName: isNode ? event.nodeDisplayName : void 0,
				nodeParameters: isNode ? event.nodeParameters : void 0
			};
			items.push(item);
			if (event.toolCallId) initialToolItems.set(event.toolCallId, item);
		} else if (event.type === "suspension") {
			const toolCall = initialToolCalls.get(event.toolCallId);
			const suspendedCall = resolveToolCatalogCall(event.toolName, event.input);
			const suspension = {
				...event,
				toolName: suspendedCall.tool,
				...event.input !== void 0 && { input: suspendedCall.input }
			};
			const requestType = inferHitlRequestType(suspension, toolCall, legacyApprovalToolCallIds);
			const request = hitlRequestPayload(suspension, toolCall, requestType);
			const toolDisplayName = approvalDisplayName(request);
			const approvalWorkflowId = requestType === "approval" && isRecord(request) && typeof request.workflowId === "string" ? request.workflowId : void 0;
			const approvalWorkflowExecutionId = requestType === "approval" && isRecord(request) && typeof request.workflowExecutionId === "string" ? request.workflowExecutionId : void 0;
			if (event.toolCallId) {
				const toolItem = initialToolItems.get(event.toolCallId);
				if (toolItem && !toolCall?.endTime) toolItem.activityStatus = exec.status === "error" || exec.status === "cancelled" || exec.status === "interrupted" ? "interrupted" : "waiting";
				hitlContexts.set(event.toolCallId, {
					requestType,
					toolName: suspension.toolName || toolCall?.name || "",
					toolCallId: event.toolCallId,
					toolCall,
					toolItem: initialToolItems.get(event.toolCallId),
					toolDisplayName,
					approvalWorkflowId,
					approvalWorkflowExecutionId,
					hasExplicitResponse: false
				});
			}
			items.push({
				kind: "suspension",
				executionId: exec.id,
				toolName: suspension.toolName,
				toolCallId: event.toolCallId,
				timestamp: event.timestamp ?? 0,
				hitlRequestType: requestType,
				hitlRequest: request,
				hitlToolDisplayName: toolDisplayName,
				approvalWorkflowId,
				approvalWorkflowExecutionId,
				workflowName: toolCall?.workflowName,
				nodeDisplayName: toolCall?.nodeDisplayName
			});
		} else if (event.type === "hitl-response") {
			const hitlContext = hitlContexts.get(event.toolCallId);
			if (!hitlContext) continue;
			hitlContext.hasExplicitResponse = true;
			if (hitlContext.toolItem && !hitlContext.toolCall?.endTime) {
				if (hitlResponseStatus(hitlContext.requestType, event.response) === "declined") hitlContext.toolItem.activityStatus = "completed";
				else hitlContext.toolItem.activityStatus = exec.status === "running" ? "running" : "interrupted";
			}
			items.push(hitlResponseItem(hitlContext, exec.id, event.response, event.timestamp ?? 0));
		} else if (event.type === "guardrail") items.push({
			kind: "execution-error",
			executionId: exec.id,
			guardrailCode: event.code,
			timestamp: event.timestamp ?? 0
		});
		flushThinking();
		if (exec.status === "error" || exec.status === "interrupted") {
			const terminalTimestamp = exec.stoppedAt ?? exec.startedAt ?? exec.createdAt;
			items.push({
				kind: "execution-error",
				executionId: exec.id,
				executionStatus: exec.status,
				content: exec.error ?? void 0,
				timestamp: terminalTimestamp ? new Date(terminalTimestamp).getTime() : 0
			});
		}
		attachTurnUsage(items, execStart, exec);
	}
	/** Count equal identities before task merging and sorting. Content can change during streaming. */
	const occurrences = /* @__PURE__ */ new Map();
	for (const item of items) {
		const key = `${item.executionId}:${item.kind}:${item.toolCallId ?? item.timestamp}`;
		const occurrence = occurrences.get(key) ?? 0;
		occurrences.set(key, occurrence + 1);
		item.id ??= `${key}:${occurrence}`;
	}
	return items;
}
/** Use the same identity for selection, row state, and size measurements. */
function timelineItemKey(item) {
	if (item.backgroundTask) return `background-task-${item.backgroundTask.id}`;
	return item.id ?? `${item.executionId}:${item.kind}:${item.toolCallId ?? item.timestamp}`;
}
// src/features/agents/components/AgentGoldCaseToggle.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = [
	"disabled",
	"aria-label",
	"aria-pressed",
	"data-state"
];
var AgentGoldCaseToggle_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentGoldCaseToggle",
	props: {
		state: {},
		variant: {},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	emits: ["toggle"],
	setup(__props, { emit: __emit }) {
		/**
		* The toggle that marks a session as a gold case: a bare medal for a row of the Sessions list
		* (`icon`) and a gold pill with a label for the header of a session (`pill`). A click on a gold case
		* removes it. A click on any other state makes the session a gold case. The parent owns the state
		* and the request.
		*/
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const PILL_KEYS = {
			gold: "agentSessions.goldCase.pill.gold",
			rejected: "agentSessions.goldCase.pill.rejected",
			empty: "agentSessions.goldCase.pill.empty"
		};
		const ARIA_KEYS = {
			gold: "agentSessions.goldCase.aria.gold",
			rejected: "agentSessions.goldCase.aria.rejected",
			empty: "agentSessions.goldCase.aria.empty"
		};
		const TOOLTIP_TITLE_KEYS = {
			gold: "agentSessions.goldCase.tooltip.gold.title",
			rejected: "agentSessions.goldCase.tooltip.rejected.title",
			empty: "agentSessions.goldCase.tooltip.empty.title"
		};
		const TOOLTIP_BODY_KEYS = {
			gold: "agentSessions.goldCase.tooltip.gold.body",
			rejected: "agentSessions.goldCase.tooltip.rejected.body",
			empty: "agentSessions.goldCase.tooltip.empty.body"
		};
		const isGold = computed(() => props.state === "gold");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), { placement: "bottom" }, {
				content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tooltip) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.tooltipTitle) }, toDisplayString(unref(i18n).baseText(TOOLTIP_TITLE_KEYS[props.state])), 3), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText(TOOLTIP_BODY_KEYS[props.state])), 1)], 2)]),
				default: withCtx(() => [createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						_ctx.$style.toggle,
						props.variant === "pill" ? _ctx.$style.pill : _ctx.$style.icon,
						{ [_ctx.$style.gold]: isGold.value }
					]),
					disabled: props.disabled,
					"aria-label": unref(i18n).baseText(ARIA_KEYS[props.state]),
					"aria-pressed": isGold.value,
					"data-state": props.state,
					"data-test-id": "agent-gold-case-toggle",
					onClick: _cache[0] || (_cache[0] = withModifiers(($event) => emit("toggle"), ["stop"]))
				}, [createVNode(AgentGoldMedalIcon_default, { filled: isGold.value }, null, 8, ["filled"]), props.variant === "pill" ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					bold: "",
					color: isGold.value ? "warning" : "text-base"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(PILL_KEYS[props.state])), 1)]),
					_: 1
				}, 8, ["color"])) : createCommentVNode("", true)], 10, _hoisted_1)]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	toggle: "_toggle_lcmed_7",
	gold: "_gold_lcmed_31",
	icon: "_icon_lcmed_35",
	pill: "_pill_lcmed_42",
	tooltip: "_tooltip_lcmed_56",
	tooltipTitle: "_tooltipTitle_lcmed_63"
} }]]);
export { stopSession as A, backgroundTasksToTimelineItems as C, AgentGoldMedalIcon_default as D, formatTokenCount as E, useAgentSessionsStore as O, backgroundTaskPresentation as S, compactTokenFormatter as T, threadTokenBreakdownOf as _, filteredTimelineItemIndexes as a, timelineItemKey as b, hitlRequestLabelKey as c, isErroredToolCallTimelineItem as d, isSubAgentTimelineItem as f, sessionBounds as g, memoryTimelineName as h, executionErrorMessage as i, defaultAgentSessionFilters as k, hitlTimelineName as l, matchesTimelineFilters as m, backgroundJobSignalSummary as n, flattenExecutionsToTimelineItems as o, itemStatusFilterKey as p, executionErrorLabel as r, formatDuration as s, AgentGoldCaseToggle_default as t, isErroredTimelineItem as u, timelineItemErrorMessage as v, insertBackgroundTaskTimelineItems as w, timelineItemStatus as x, timelineItemGuardrailStop as y };
