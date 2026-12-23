import { DC as scrubSecretsInText, Lj as EXTENDED_PROMPT_MAX_LENGTH, xz as useI18n } from "./app-B14ub3uy.js";
// src/features/agents/utils/fix-with-assistant.ts
var MAX_FIX_WITH_ASSISTANT_DRAFT_LENGTH = Math.min(16e3, EXTENDED_PROMPT_MAX_LENGTH);
var MAX_ERROR_LENGTH = 4e3;
var MAX_ERROR_DETAILS_TOTAL_LENGTH = 1e4;
var MAX_METADATA_VALUE_LENGTH = 160;
var MAX_TOOL_CALLS_PER_ERROR = 8;
var UNTRUSTED_DATA_CLOSE_TAG_PATTERN = /<\/untrusted_data/gi;
var SERVICE_CONTEXT_TAG_PATTERN = /<(\/?(?:thread-context|thread-artifacts|current-date-time|project-context))/gi;
var INVISIBLE_UNICODE_PATTERN = /[\u200B-\u200F\u2028-\u202F\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB\u00AD\u034F\u061C\u180E\u{E0001}\u{E0020}-\u{E007F}]/gu;
function truncate(value, maxLength, suffix) {
	if (value.length <= maxLength) return {
		value,
		truncated: false
	};
	const contentLength = Math.max(0, maxLength - suffix.length);
	return {
		value: `${value.slice(0, contentLength).trimEnd()}${suffix}`,
		truncated: true
	};
}
/** Neutralises prompt-injection markers before a value is embedded in a draft. */
function sanitizeDiagnosticText(value) {
	return value.replace(/<!--[\s\S]*?-->/g, "").replace(INVISIBLE_UNICODE_PATTERN, "").replace(UNTRUSTED_DATA_CLOSE_TAG_PATTERN, "&lt;/untrusted_data").replace(SERVICE_CONTEXT_TAG_PATTERN, "&lt;$1");
}
function metadataValue(value) {
	return truncate(sanitizeDiagnosticText(value).replaceAll(/\s+/g, " ").trim(), MAX_METADATA_VALUE_LENGTH, "…").value;
}
function formatTimestamp(timestamp) {
	if (timestamp === void 0 || !Number.isFinite(timestamp)) return void 0;
	const date = new Date(timestamp);
	if (Number.isNaN(date.getTime())) return void 0;
	return date.toISOString();
}
function groupFailures(failures) {
	const byError = /* @__PURE__ */ new Map();
	for (const failure of failures) {
		const error = scrubSecretsInText(sanitizeDiagnosticText(failure.error.trim()));
		if (!error) continue;
		const group = byError.get(error);
		if (group) {
			if (!failure.toolCallId || !group.failures.some(({ toolCallId }) => toolCallId === failure.toolCallId)) group.failures.push(failure);
		} else byError.set(error, {
			error,
			failures: [failure]
		});
	}
	return [...byError.values()];
}
function buildToolCallDiagnostic(failure) {
	const startedAt = formatTimestamp(failure.startedAt);
	const endedAt = formatTimestamp(failure.endedAt);
	const durationMs = failure.startedAt !== void 0 && failure.endedAt !== void 0 && Number.isFinite(failure.startedAt) && Number.isFinite(failure.endedAt) && failure.endedAt >= failure.startedAt ? failure.endedAt - failure.startedAt : void 0;
	return {
		toolDisplayName: metadataValue(failure.toolDisplayName || failure.toolName),
		toolName: metadataValue(failure.toolName),
		toolCallId: metadataValue(failure.toolCallId),
		...startedAt ? { startedAt } : {},
		...endedAt ? { endedAt } : {},
		...durationMs !== void 0 ? { durationMs } : {}
	};
}
function buildFailureDiagnostic(group, maxErrorLength) {
	const displayedFailures = group.failures.slice(0, MAX_TOOL_CALLS_PER_ERROR);
	const omittedToolCallCount = group.failures.length - displayedFailures.length;
	const error = truncate(group.error.replaceAll("\r\n", "\n"), maxErrorLength, "…");
	const diagnostic = {
		error: error.value,
		toolCalls: displayedFailures.map(buildToolCallDiagnostic)
	};
	if (error.truncated) diagnostic.errorTruncated = true;
	if (omittedToolCallCount > 0) diagnostic.omittedToolCallCount = omittedToolCallCount;
	return diagnostic;
}
function buildDiagnosticContext(context) {
	return {
		projectId: metadataValue(context.projectId),
		agentId: metadataValue(context.agentId),
		...context.agentName ? { agentName: metadataValue(context.agentName) } : {},
		sessionId: metadataValue(context.threadId),
		...context.sessionTitle ? { sessionTitle: metadataValue(context.sessionTitle) } : {},
		...context.sessionNumber !== void 0 ? { sessionNumber: context.sessionNumber } : {},
		executionId: metadataValue(context.executionId)
	};
}
function buildDiagnosticPayload(context, failures, omittedErrorCount, allErrorDetailsUnavailable) {
	return {
		context,
		failures,
		...omittedErrorCount > 0 ? { omittedErrorCount } : {},
		...allErrorDetailsUnavailable ? { errorDetailsUnavailable: true } : {}
	};
}
var BODY_SENTINEL = "__N8N_ASSISTANT_DRAFT_BODY__";
var WORKFLOW_NAME_SENTINEL = "__N8N_ASSISTANT_WORKFLOW_NAME__";
var WORKFLOW_ID_SENTINEL = "__N8N_ASSISTANT_WORKFLOW_ID__";
var WORKFLOW_SENTINEL_PATTERN = new RegExp(`${WORKFLOW_NAME_SENTINEL}|${WORKFLOW_ID_SENTINEL}`, "g");
/**
* Put caller-supplied text into an assistant draft template. The body goes in
* via a sentinel so `baseText` can never interpolate it a second time, and via
* a replacer function so `$&` and `$1` in it stay literal.
*/
function renderAssistantDraft(i18n, templateKey, placeholder, body) {
	return i18n.baseText(templateKey, { interpolate: { [placeholder]: BODY_SENTINEL } }).replaceAll(BODY_SENTINEL, () => body);
}
/** Build a sanitized assistant prompt asking to publish a workflow tool target. */
function buildPublishWorkflowPrompt(workflow, i18n) {
	const name = metadataValue(workflow.name);
	const id = metadataValue(workflow.id);
	return i18n.baseText("agents.toolConfig.workflow.target.notPublished.prompt", { interpolate: {
		name: WORKFLOW_NAME_SENTINEL,
		id: WORKFLOW_ID_SENTINEL
	} }).replaceAll(WORKFLOW_SENTINEL_PATTERN, (sentinel) => sentinel === WORKFLOW_NAME_SENTINEL ? name : id);
}
function renderSessionPrompt(error, i18n) {
	return renderAssistantDraft(i18n, "agentSessions.fixWithAssistantPrompt", "diagnostics", [
		"<untrusted_data source=\"agent-session-error\">",
		JSON.stringify({ error }, null, 2),
		"</untrusted_data>"
	].join("\n"));
}
function buildAgentSessionFixWithAssistantPrompt(error, i18n) {
	let diagnostic = truncate(scrubSecretsInText(sanitizeDiagnosticText(error.trim())), MAX_ERROR_LENGTH, "…").value;
	let prompt = renderSessionPrompt(diagnostic, i18n);
	/** JSON escaping can make the draft longer than the diagnostic text. */
	while (prompt.length > MAX_FIX_WITH_ASSISTANT_DRAFT_LENGTH && diagnostic.length > 0) {
		diagnostic = truncate(diagnostic, Math.floor(diagnostic.length / 2), "…").value;
		prompt = renderSessionPrompt(diagnostic, i18n);
	}
	return prompt;
}
function renderPrompt(payload, i18n) {
	return renderAssistantDraft(i18n, "agents.builder.preview.fixWithAssistantPrompt.template", "diagnostics", [
		"<untrusted_data source=\"agent-preview-tool-errors\">",
		JSON.stringify(payload, null, 2),
		"</untrusted_data>"
	].join("\n"));
}
function buildAgentFixWithAssistantPrompt(context, i18n) {
	const groups = groupFailures(context.failures);
	const maxErrorLength = Math.min(MAX_ERROR_LENGTH, Math.max(250, Math.floor(MAX_ERROR_DETAILS_TOTAL_LENGTH / Math.max(groups.length, 1))));
	const diagnosticContext = buildDiagnosticContext(context);
	const failureDiagnostics = [];
	let omittedErrorCount = 0;
	for (const [index, group] of groups.entries()) {
		const failure = buildFailureDiagnostic(group, maxErrorLength);
		const remainingErrorCount = groups.length - index - 1;
		if (renderPrompt(buildDiagnosticPayload(diagnosticContext, [...failureDiagnostics, failure], remainingErrorCount, false), i18n).length > MAX_FIX_WITH_ASSISTANT_DRAFT_LENGTH) {
			omittedErrorCount = groups.length - index;
			break;
		}
		failureDiagnostics.push(failure);
	}
	return renderPrompt(buildDiagnosticPayload(diagnosticContext, failureDiagnostics, omittedErrorCount, groups.length === 0), i18n);
}
// src/features/agents/utils/relative-time.ts
var SECOND = 1e3;
var MINUTE = 60 * SECOND;
var HOUR = 60 * MINUTE;
/**
* Returns a short, recognisable description of when something happened:
*
*   - within 5s   → "just now"
*   - within 1m   → "Ns ago"
*   - within 1h   → "Nm ago"
*   - within 24h  → "Nh ago"
*   - calendar day = previous local day → "Yesterday"
*   - older       → short locale date, e.g. "Oct 3" / "3 Oct"
*
* The shared `app/components/TimeAgo.vue` (timeago.js-based) also exists, but
* it walks the full seconds→years ladder with no "Yesterday" step and never
* falls back to an absolute date — wrong shape for a chat-history list where
* old sessions should drop to a date so the dropdown stays scannable.
*/
function formatRelativeTimestamp(date, i18n, now = /* @__PURE__ */ new Date()) {
	const past = date instanceof Date ? date : new Date(date);
	const diff = now.getTime() - past.getTime();
	if (diff < 5 * SECOND) return i18n.justNow;
	if (diff < MINUTE) return i18n.secondsAgo(Math.floor(diff / SECOND));
	if (diff < HOUR) return i18n.minutesAgo(Math.floor(diff / MINUTE));
	if (isSameLocalDay(past, now)) return i18n.hoursAgo(Math.floor(diff / HOUR));
	if (isYesterdayLocal(past, now)) return i18n.yesterday;
	return past.toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	});
}
function isSameLocalDay(a, b) {
	return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function isYesterdayLocal(past, now) {
	const yesterday = new Date(now);
	yesterday.setDate(now.getDate() - 1);
	return isSameLocalDay(past, yesterday);
}
/**
* Label for a ChatGPT-style timestamp divider above a chat message:
*
*   - same local day      → "Today at {time}"
*   - previous local day  → "Yesterday at {time}"
*   - older                → "{weekday}, {month} {day} at {time}"
*
* Time and date formatting are left to the viewer's locale (12h/24h, date order).
*/
function formatChatDividerTimestamp(date, i18n, now = /* @__PURE__ */ new Date()) {
	const past = new Date(date);
	const time = past.toLocaleTimeString(void 0, {
		hour: "2-digit",
		minute: "2-digit"
	});
	if (isSameLocalDay(past, now)) return i18n.today(time);
	if (isYesterdayLocal(past, now)) return i18n.yesterday(time);
	const dateLabel = past.toLocaleDateString(void 0, {
		weekday: "short",
		month: "short",
		day: "numeric"
	});
	return i18n.date(dateLabel, time);
}
function useChatDividerTimestamp() {
	const i18n = useI18n();
	const strings = {
		today: (time) => i18n.baseText("agents.chat.timestamp.today", { interpolate: { time } }),
		yesterday: (time) => i18n.baseText("agents.chat.timestamp.yesterday", { interpolate: { time } }),
		date: (date, time) => i18n.baseText("agents.chat.timestamp.date", { interpolate: {
			date,
			time
		} })
	};
	return (date) => formatChatDividerTimestamp(date, strings);
}
function useRelativeTimestamp() {
	const i18n = useI18n();
	const strings = {
		justNow: i18n.baseText("agents.relativeTime.justNow"),
		secondsAgo: (n) => i18n.baseText("agents.relativeTime.secondsAgo", { interpolate: { count: String(n) } }),
		minutesAgo: (n) => i18n.baseText("agents.relativeTime.minutesAgo", { interpolate: { count: String(n) } }),
		hoursAgo: (n) => i18n.baseText("agents.relativeTime.hoursAgo", { interpolate: { count: String(n) } }),
		yesterday: i18n.baseText("agents.relativeTime.yesterday")
	};
	return (date) => formatRelativeTimestamp(date, strings);
}
export { buildAgentSessionFixWithAssistantPrompt as a, sanitizeDiagnosticText as c, buildAgentFixWithAssistantPrompt as i, useChatDividerTimestamp as n, buildPublishWorkflowPrompt as o, useRelativeTimestamp as r, renderAssistantDraft as s, isSameLocalDay as t };
