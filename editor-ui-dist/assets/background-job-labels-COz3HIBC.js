import { Ua as array, _a as objectType, eo as literal, io as object, lo as string, ma as enumType, ya as stringType, za as _enum } from "./vendor-DVQduz7e.js";
import { $k as richCardComponentSchema, OI as isRecord, Qk as WORKFLOW_WAIT_SUSPEND_TYPE, Vj as N8N_CHAT_ACTION_TOOL_NAME, Xh as getPolicyViolations, Zk as WAIT_TOOL_NAME, aN as SUB_AGENT_TASK_DIFFICULTIES, dy as CHAT_MESSAGE_ROLE, eA as richMessageSchema, fy as CHAT_MESSAGE_STATUS, gF as hasPolicyRefusalMarker, gM as unwrapToolCatalogCall, hy as TOOL_CALL_STATE, my as INTERACTION_EXTENSION_TOOL_NAME, pA as cloudBrowserApprovalSchema, qj as toolCallSimulationSchema, qk as APPROVAL_TOOL_NAME, wM as instanceAiApprovalAskReasonSchema } from "./app-B14ub3uy.js";
import { d as guardrailKindLabelKey, n as TOOL_GUARDRAIL_KINDS } from "./guardrails-DtfmyVID.js";
import { r as newReplyAttachments, t as addReplyAttachments } from "./replyFiles-BgnjsTsJ.js";
// src/features/ai/shared/agentsChat/n8nChatInteraction.ts
/**
* Single-operation integration action tool input — any `<platform>_action`
* tool's `{ action, input: { message: { text?, card? } } }` shape, with the
* message validated against the SAME `richMessageSchema` the backend tool
* boundary uses (`@n8n/api-types/agents/rich-card.schema.ts`). Batch inputs
* (`actions: [...]`) never suspend and don't match this schema; they fall
* back to raw JSON rendering.
*/
var actionToolInputSchema = object({
	action: string(),
	input: object({ message: richMessageSchema }).loose()
}).loose();
/** Resume payload shape shared with the platform card path (component-mapper / bridge). */
var n8nChatResumeValueSchema = object({
	type: _enum(["button", "select"]),
	value: string(),
	id: string().optional()
}).loose();
var INTERACTIVE_COMPONENT_TYPES = /* @__PURE__ */ new Set([
	"button",
	"select",
	"radio_select"
]);
/**
* Mirrors the backend's shouldAwaitResponse: explicit flag or interactive components.
*
* @see shouldAwaitResponse in packages/cli/src/modules/agents/integrations/integration-tool-execution.ts
*/
function isAwaitingCard(card) {
	if (card.awaitResponse === true) return true;
	return card.components.some((component) => INTERACTIVE_COMPONENT_TYPES.has(component.type) || component.type === "section" && component.button !== void 0);
}
/**
* Parse any integration action tool input (slack_action, chat_action, …)
* into its renderable card, or undefined when it carries none. Used for the
* live n8n chat cards and for session-log card previews of every integration.
*/
function parseIntegrationActionCard(input) {
	const parsed = actionToolInputSchema.safeParse(input);
	if (!parsed.success) return void 0;
	const { message } = parsed.data.input;
	if (!message.card) return void 0;
	return {
		text: message.text,
		card: message.card
	};
}
/** Parse a persisted/live chat_action tool input into a renderable card, or undefined. */
function parseN8nChatActionInput(input) {
	return parseIntegrationActionCard(input);
}
/**
* Suspend payload of a workflow tool parked on a Wait node — the same card the
* chat platforms render, so it goes through the same card renderer here.
*
* @see buildWaitCard in packages/cli/src/modules/agents/tools/workflow-tool-factory.ts
*/
var waitSuspendPayloadSchema = object({
	type: literal(WORKFLOW_WAIT_SUSPEND_TYPE),
	title: string(),
	components: array(richCardComponentSchema).min(1)
});
/** Parse a Wait-node suspend payload into a renderable card, or undefined. */
function parseWaitSuspendPayload(payload) {
	const parsed = waitSuspendPayloadSchema.safeParse(payload);
	if (!parsed.success) return void 0;
	return { card: {
		title: parsed.data.title,
		components: parsed.data.components
	} };
}
/**
* Human-readable label for a card's resume value: the clicked button's label
* or the chosen option's label, falling back to the raw value. Used for the
* tool-step summary once an answered card clears from the chat.
*/
function cardChoiceLabel(card, resume) {
	if (resume.type === "button") {
		for (const component of card.components) {
			const candidates = component.type === "button" ? [component] : component.type === "section" && component.button ? [component.button] : [];
			for (const button of candidates) if (button.value === resume.value) return button.label ?? button.text ?? resume.value;
		}
		return resume.value;
	}
	for (const component of card.components) {
		if (component.type !== "select" && component.type !== "radio_select") continue;
		if (resume.id !== void 0 && component.id !== void 0 && component.id !== resume.id) continue;
		const option = component.options.find((candidate) => candidate.value === resume.value);
		if (option) return option.label;
	}
	return resume.value;
}
// src/features/ai/shared/agentsChat/delegateTool.ts
/**
* Name of the SDK tool a parent agent calls to hand a task to a sub-agent.
* Mirrors `DELEGATE_SUB_AGENT_TOOL_NAME` in `@n8n/agents` (not FE-importable),
* so the chat can special-case the tool call and render it as an expandable
* tool step.
*/
var DELEGATE_SUB_AGENT_TOOL_NAME = "delegate_subagent";
/** Mirrors `DELEGATED_CHILD_SUSPEND_UNSUPPORTED_MESSAGE` in `@n8n/agents`. */
var DELEGATED_CHILD_SUSPEND_UNSUPPORTED_MESSAGE = "agents.chat.delegate.childSuspendUnsupported";
var delegateInputSchema = objectType({
	subAgentId: stringType().min(1),
	taskName: stringType().optional(),
	difficulty: enumType(SUB_AGENT_TASK_DIFFICULTIES).optional()
});
var delegateOutputSchema = objectType({
	status: enumType([
		"completed",
		"failed",
		"suspended"
	]).optional(),
	answer: stringType().optional(),
	error: stringType().optional(),
	model: stringType().optional()
});
var SUB_AGENT_DIFFICULTY_I18N_KEY = {
	low: "agents.chat.difficulty.low",
	medium: "agents.chat.difficulty.medium",
	high: "agents.chat.difficulty.high"
};
function isDelegateSubAgentTool(toolName) {
	return toolName === DELEGATE_SUB_AGENT_TOOL_NAME;
}
/** Parse a delegate tool-call input; returns `undefined` when it isn't an object. */
function parseDelegateInput(input) {
	const result = delegateInputSchema.safeParse(input);
	return result.success ? result.data : void 0;
}
/**
* Parse a delegate tool-call output; returns `undefined` when it isn't an object
* (e.g. a rejected tool call whose output is the raw error string).
*/
function parseDelegateOutput(output) {
	const result = delegateOutputSchema.safeParse(output);
	return result.success ? result.data : void 0;
}
function getDelegateDifficulty(input) {
	return parseDelegateInput(input)?.difficulty;
}
/** One-line localized difficulty label for a delegate tool call. */
function getDelegateDifficultySummary(input, i18n) {
	const difficulty = getDelegateDifficulty(input);
	return difficulty ? i18n.baseText(SUB_AGENT_DIFFICULTY_I18N_KEY[difficulty]) : void 0;
}
/** Localize a delegate tool error when it is a known i18n key. */
function formatDelegateError(error, i18n) {
	if (i18n && error === "agents.chat.delegate.childSuspendUnsupported") return i18n.baseText(DELEGATED_CHILD_SUSPEND_UNSUPPORTED_MESSAGE);
	return error;
}
/**
* True when a `delegate_subagent` call resolved with a failed result. Such a
* call settles successfully at the tool layer, so its step must be flipped to an
* error state explicitly (both live and on reload).
*/
function isFailedDelegateOutput(toolName, output) {
	if (!isDelegateSubAgentTool(toolName)) return false;
	return parseDelegateOutput(output)?.status === "failed";
}
/** Humanize a snake/kebab task name, e.g. `research_api` → `Research api`. */
function humanizeTaskName(taskName) {
	const normalized = taskName?.trim().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
	if (!normalized) return "";
	return normalized.charAt(0).toLocaleUpperCase() + normalized.slice(1);
}
/** Friendly label for a raw sub-agent id (delegate hints, todo delegateHint, etc.). */
function resolveSubAgentIdForDisplay(subAgentId, nameById) {
	if (subAgentId === "inline") return humanizeTaskName("inline");
	const resolved = nameById.get(subAgentId)?.trim();
	if (resolved) return resolved;
	return humanizeTaskName(subAgentId) || subAgentId;
}
function resolveSubAgentName(input, nameById) {
	const parsed = parseDelegateInput(input);
	const resolved = parsed?.subAgentId && parsed.subAgentId !== "inline" ? nameById.get(parsed.subAgentId)?.trim() : void 0;
	if (resolved) return resolved;
	return humanizeTaskName(parsed?.taskName);
}
// src/features/ai/shared/agentsChat/interactiveSummary.ts
/**
* Build a one-line human-readable label for a resolved interactive tool call.
* Used by `AgentChatActivity` to show the user's answer beside the tool name
* (e.g. "→ n8n_chat_action · Approve & Send") so resolved cards leave a compact
* trace in scrollback instead of vanishing.
*
* Returns `undefined` for non-interactive tools or when the output isn't
* shaped as expected — callers fall back to rendering just the tool name.
*/
function summariseToolCall(toolName, output, input) {
	if (!isRecord(output)) return void 0;
	if (toolName === "chat_action") {
		const resume = n8nChatResumeValueSchema.safeParse(output);
		if (!resume.success) return void 0;
		const parsed = parseN8nChatActionInput(input);
		if (!parsed) return resume.data.value;
		return cardChoiceLabel(parsed.card, resume.data);
	}
}
// src/features/ai/shared/agentsChat/toolInputValidation.ts
var INVALID_TOOL_INPUT_ERROR = /^(?:Error: )?(?:AI_InvalidToolInputError: )?Invalid input for tool (\S+):/;
/**
* Whether a tool error says that the call input did not match the tool schema.
* The model gets this error as a tool result and can correct the call, so the
* chat shows the call as a failed attempt and not as a tool failure.
*/
function isToolInputValidationError(toolName, output) {
	if (isRecord(output)) {
		if (output.name === "AI_InvalidToolInputError") return output.toolName === toolName;
		return isToolInputValidationError(toolName, output.error);
	}
	return typeof output === "string" && INVALID_TOOL_INPUT_ERROR.exec(output)?.[1] === toolName;
}
function isOpen(message) {
	return message.status === CHAT_MESSAGE_STATUS.STREAMING || message.status === CHAT_MESSAGE_STATUS.AWAITING_USER || (message.toolCalls ?? []).some((call) => call.state === TOOL_CALL_STATE.SUSPENDED);
}
/**
* Settles the calls whose input failed the tool schema. This is a display
* hint: a call is a quiet failed attempt when a later call to the same tool
* succeeded, or while the last turn is still open (it streams or waits for the
* user). Otherwise it is an error, so that a broken tool schema stays visible.
*
* The rule reads only the calls in the transcript. It does not group them by
* execution, because steering and a resume after an approval split one run
* into several executions and messages. Call it after the open cards were
* corrected against the backend, and after the state of a stream changed.
*/
function settleRejectedToolInputs(chat) {
	const calls = chat.flatMap((message) => message.toolCalls ?? []);
	const lastUser = chat.findLastIndex((message) => message.role === "user" && !message.continuesRun);
	const lastTurn = chat.slice(lastUser + 1);
	const lastTurnCalls = new Set(lastTurn.flatMap((message) => message.toolCalls ?? []));
	const lastTurnOpen = lastTurn.some(isOpen);
	calls.forEach((call, index) => {
		if (!call.inputRejected) return;
		const retried = calls.slice(index + 1).some((later) => later.tool === call.tool && later.state === TOOL_CALL_STATE.DONE && !later.inputRejected);
		const goesOn = lastTurnOpen && lastTurnCalls.has(call);
		call.state = retried || goesOn ? TOOL_CALL_STATE.DONE : TOOL_CALL_STATE.ERROR;
	});
}
// src/features/ai/shared/agentsChat/toolPolicyRefusal.ts
/** A tool output in the serialized policy-refusal shape, the one executions also store. */
function parseToolPolicyRefusal(output) {
	if (!hasPolicyRefusalMarker(output)) return void 0;
	const [first, ...rest] = getPolicyViolations(output) ?? [];
	return first ? { violations: [first, ...rest] } : void 0;
}
function isPolicyRefusedToolOutput(output) {
	return parseToolPolicyRefusal(output) !== void 0;
}
// src/features/ai/shared/agentsChat/toolCatalogCall.ts
/**
* Returns the tool and input that a tool catalog `call_tool` call runs, so the
* chat shows the real tool. Returns other calls unchanged. The current
* Assistant runtime unwraps these calls in its event reducer in the same way.
*/
function resolveToolCatalogCall(toolName, input) {
	if (!isRecord(input)) return {
		tool: toolName,
		input
	};
	const call = unwrapToolCatalogCall(toolName, input);
	return call.toolName === toolName ? {
		tool: toolName,
		input
	} : {
		tool: call.toolName,
		input: call.args
	};
}
/** The `tool` key first, as the call_tool schema orders it, with its complete value. */
var LEADING_TOOL_NAME = /^\s*\{\s*"tool"\s*:\s*"([\w.:-]+)"/;
/** Past this length, the start of the input will not name the tool any more. */
var MAX_TOOL_NAME_PREFIX_LENGTH = 256;
/**
* Reads the tool that a call_tool call runs from the start of its streamed JSON
* input, so the chat can name the tool before the full input arrives.
* Returns `undefined` while the name is incomplete, and `null` when the input
* does not start with it.
*/
function readStreamedToolCatalogTarget(toolName, inputPrefix) {
	if (toolName !== "call_tool") return null;
	const match = LEADING_TOOL_NAME.exec(inputPrefix);
	if (match) return match[1];
	return inputPrefix.length > MAX_TOOL_NAME_PREFIX_LENGTH ? null : void 0;
}
// src/features/ai/shared/agentsChat/messageMappers.ts
function syncLegacyInteractive(message) {
	const interactives = message.interactives;
	if (!interactives?.length) {
		delete message.interactive;
		return;
	}
	message.interactive = interactives.find((payload) => payload.resolvedAt === void 0) ?? interactives[0];
}
function getMessageInteractives(message) {
	if (message.interactives?.length) return message.interactives;
	return message.interactive ? [message.interactive] : [];
}
function setMessageInteractives(message, interactives) {
	if (interactives.length === 0) {
		delete message.interactives;
		delete message.interactive;
		return;
	}
	message.interactives = interactives;
	syncLegacyInteractive(message);
}
function upsertMessageInteractive(message, interactive) {
	const interactives = [...getMessageInteractives(message)];
	const index = interactives.findIndex((payload) => payload.toolCallId === interactive.toolCallId);
	if (index === -1) interactives.push(interactive);
	else interactives[index] = interactive;
	setMessageInteractives(message, interactives);
}
function getMessageInteractive(message, toolCallId) {
	return getMessageInteractives(message).find((payload) => payload.toolCallId === toolCallId);
}
function findOpenInteractive(messages) {
	for (const message of messages) {
		const open = getMessageInteractives(message).find((payload) => payload.resolvedAt === void 0);
		if (open) return open;
	}
}
/**
* The open interactive on the last turn, which is the one that owns the chat
* input and any steering. A parked run is always the tail of the transcript, so
* an unresolved card further up belongs to a turn the conversation already moved
* past — `findOpenInteractive` returns those too, and acting on them would
* answer or cancel the wrong tool call.
*/
function findTailOpenInteractive(messages) {
	const tail = messages[messages.length - 1];
	if (!tail) return void 0;
	return getMessageInteractives(tail).find((payload) => payload.resolvedAt === void 0);
}
/**
* The open interactive on the last turn that a steering message is allowed to
* cancel. A waiting card is never one: the workflow resumes it by itself, so
* cancelling it because the user typed would abandon a run they never asked to
* stop and leave the sub-workflow finishing into a checkpoint nobody reads.
* Stopping a wait is a deliberate act — the card's own button, or Stop.
*/
function findTailSteerableInteractive(messages) {
	const tail = messages[messages.length - 1];
	if (!tail) return void 0;
	return getMessageInteractives(tail).find((payload) => payload.resolvedAt === void 0 && payload.toolName !== "wait");
}
/** True when a suspend payload is the approval tool's renderable input. */
function isApprovalSuspendInput(value) {
	return parseApprovalInput(value) !== void 0;
}
function parseApprovalInput(value) {
	if (!isRecord(value)) return void 0;
	if (value.type !== "approval") return void 0;
	if (typeof value.toolName !== "string" || value.toolName.length === 0) return void 0;
	const askReason = instanceAiApprovalAskReasonSchema.safeParse(value.askReason);
	const cloudBrowserApproval = cloudBrowserApprovalSchema.safeParse(value);
	return {
		type: "approval",
		toolName: value.toolName,
		...value.supportsSessionApproval === true && { supportsSessionApproval: true },
		...typeof value.displayName === "string" && value.displayName.length > 0 && { displayName: value.displayName },
		...typeof value.description === "string" && value.description.trim() ? { description: value.description.trim() } : {},
		args: value.argumentsRedacted === true ? void 0 : value.args,
		...askReason.success && { askReason: askReason.data },
		...cloudBrowserApproval.success && { cloudBrowser: cloudBrowserApproval.data }
	};
}
function isDeclinedToolOutput(value) {
	return isRecord(value) && value.declined === true;
}
/**
* Given a tool call belonging to one of the interactive tools still rendered
* in agents chat (`approval`, `chat_action`) — or a workflow tool parked on a
* Wait node — reconstruct an `InteractivePayload` for it. The result is:
*
* - **resolved**: when `output` is present.
* - **open**: when `output` is absent — the card renders as an active
*   awaiting-user prompt. Used when a refresh during a suspension restored the
*   suspended assistant turn from the open checkpoint.
*
* Host extensions are tried after all built-in cards, so a host cannot take
* over an approval, a Wait node or a `chat_action` call. Without extensions, no
* extension card is mapped. Extensions without `parse` have no card, so the
* mapper skips them.
*
* Returns `undefined` when the tool name isn't interactive or input parsing fails.
*/
function rebuildInteractiveFromHistory(tc, extensions = []) {
	const approvalInput = parseApprovalInput(tc.suspendPayload) ?? parseApprovalInput(tc.input);
	if (approvalInput) {
		const resolved = tc.output !== void 0;
		return {
			toolCallId: tc.toolCallId,
			...resolved && { resolvedAt: 1 },
			...tc.canceled === true && { cancelled: true },
			toolName: APPROVAL_TOOL_NAME,
			input: approvalInput,
			...resolved && tc.canceled !== true && !isDelegateSubAgentTool(tc.tool) && { resolvedValue: { approved: !isDeclinedToolOutput(tc.output) } }
		};
	}
	const waitInput = parseWaitSuspendPayload(tc.suspendPayload);
	if (waitInput) {
		const resolved = tc.output !== void 0 ? n8nChatResumeValueSchema.safeParse(tc.output) : null;
		return {
			toolCallId: tc.toolCallId,
			...tc.output !== void 0 && { resolvedAt: 1 },
			...tc.canceled === true && { cancelled: true },
			toolName: WAIT_TOOL_NAME,
			input: waitInput,
			...tc.canceled !== true && resolved?.success && { resolvedValue: resolved.data }
		};
	}
	if (tc.tool === "chat_action") {
		const input = parseN8nChatActionInput(tc.input);
		if (!input) return void 0;
		if (tc.output === void 0 && !isAwaitingCard(input.card)) return void 0;
		const resolved = tc.output !== void 0 ? n8nChatResumeValueSchema.safeParse(tc.output) : null;
		return {
			toolCallId: tc.toolCallId,
			...tc.output !== void 0 && { resolvedAt: 1 },
			...tc.canceled === true && { cancelled: true },
			toolName: N8N_CHAT_ACTION_TOOL_NAME,
			input,
			...tc.canceled !== true && resolved?.success && { resolvedValue: resolved.data }
		};
	}
	for (const extension of extensions) {
		const input = extension.parse?.(tc);
		if (input === void 0) continue;
		return {
			toolCallId: tc.toolCallId,
			...tc.output !== void 0 && { resolvedAt: 1 },
			...tc.canceled === true && { cancelled: true },
			toolName: INTERACTION_EXTENSION_TOOL_NAME,
			extensionKey: extension.key,
			input
		};
	}
}
function stoppedMessageId(executionId) {
	return `${executionId}:stopped`;
}
function createStoppedMessage(executionId) {
	return {
		id: stoppedMessageId(executionId),
		role: CHAT_MESSAGE_ROLE.ASSISTANT,
		content: "",
		status: CHAT_MESSAGE_STATUS.SUCCESS,
		executionId
	};
}
/**
* Whether the message is the notice that `createStoppedMessage` adds after a stopped turn.
* The notice has no text. The message list shows it as a status line.
*/
function isStoppedMessage(message) {
	return message.executionId !== void 0 && message.id === stoppedMessageId(message.executionId);
}
/**
* Convert persisted agent messages into the frontend ChatMessage format.
*
* Whenever a tool call is interactive, we attach a reconstructed
* `InteractivePayload` so the UI re-renders the card in either its open
* (awaiting user) or resolved (disabled) state. `extensions` are the card
* types of the chat host (see `rebuildInteractiveFromHistory`).
*/
function convertDbMessages(dbMessages, extensions = []) {
	const result = [];
	const lastMessageByExecution = new Map(dbMessages.filter((message) => message.executionId && Array.isArray(message.content) && (message.role === CHAT_MESSAGE_ROLE.USER || message.role === CHAT_MESSAGE_ROLE.ASSISTANT)).map((message) => [message.executionId, message]));
	for (const msg of dbMessages) {
		if (!msg.role || !Array.isArray(msg.content)) continue;
		const role = msg.role === CHAT_MESSAGE_ROLE.USER ? "user" : msg.role === CHAT_MESSAGE_ROLE.ASSISTANT ? "assistant" : null;
		if (role === null) continue;
		let text = "";
		let thinking = "";
		const thinkingSegments = [];
		const toolCalls = [];
		const renderParts = [];
		const interactives = [];
		const attachments = [];
		const hostEvents = [];
		let status;
		const failed = msg.executionStatus === "error" || msg.executionStatus === "interrupted";
		if (failed) status = CHAT_MESSAGE_STATUS.ERROR;
		else if (msg.executionStatus === "running") status = CHAT_MESSAGE_STATUS.STREAMING;
		let continuesText = false;
		for (const [partIndex, part] of msg.content.entries()) {
			if (part.type === "text" && part.text) {
				text += part.text;
				const previous = renderParts.at(-1);
				if (continuesText && previous?.type === "text") previous.text += part.text;
				else renderParts.push({
					type: "text",
					text: part.text
				});
				continuesText = true;
				continue;
			}
			if (part.type !== "host-event") continuesText = false;
			if (part.type === "file" && part.fileId) attachments.push({
				fileId: part.fileId,
				fileName: part.fileName ?? "attachment",
				mimeType: part.mimeType ?? "application/octet-stream",
				sizeBytes: part.sizeBytes
			});
			else if (part.type === "host-event" && typeof part.name === "string" && part.name) hostEvents.push({
				id: `${msg.id}:host-event:${partIndex}`,
				name: part.name,
				...typeof part.key === "string" && part.key ? { key: part.key } : {},
				payload: part.payload ?? null
			});
			else if (part.type === "reasoning" && part.text) {
				thinking += part.text;
				thinkingSegments.push({
					id: `${msg.id}:reasoning:${partIndex}`,
					content: part.text,
					...part.startTime !== void 0 && { startTime: part.startTime },
					...part.endTime !== void 0 && { endTime: part.endTime }
				});
			} else if (part.type === "tool-call" && part.toolName) {
				let state;
				let output;
				let inputRejected = false;
				const canceled = part.canceled === true || msg.executionStatus === "cancelled" && part.state !== "resolved" && part.state !== "rejected";
				if (part.state === "resolved") {
					output = part.output;
					if (canceled) state = TOOL_CALL_STATE.CANCELLED;
					else if (isFailedDelegateOutput(part.toolName, part.output) || isPolicyRefusedToolOutput(part.output)) state = TOOL_CALL_STATE.ERROR;
					else state = TOOL_CALL_STATE.DONE;
				} else if (part.state === "rejected") {
					output = part.error;
					inputRejected = isToolInputValidationError(part.toolName, part.error);
					state = inputRejected ? TOOL_CALL_STATE.DONE : TOOL_CALL_STATE.ERROR;
				} else if (canceled) {
					state = TOOL_CALL_STATE.CANCELLED;
					output = void 0;
				} else if (failed) {
					state = TOOL_CALL_STATE.ERROR;
					output = part.error;
				} else {
					state = TOOL_CALL_STATE.RUNNING;
					output = void 0;
				}
				const call = resolveToolCatalogCall(part.toolName, part.input);
				const parsedSimulation = part.simulation !== void 0 ? toolCallSimulationSchema.safeParse(part.simulation) : void 0;
				const toolCall = {
					tool: call.tool,
					toolCallId: part.toolCallId ?? "",
					input: call.input,
					...output !== void 0 && { output },
					...canceled && { canceled },
					...inputRejected && { inputRejected },
					state,
					...part.startTime !== void 0 && { startTime: part.startTime },
					...part.endTime !== void 0 && { endTime: part.endTime },
					...part.suspendPayload !== void 0 && { suspendPayload: part.suspendPayload },
					...part.childTrace && { childProgress: part.childTrace },
					...parsedSimulation?.success && { simulation: parsedSimulation.data },
					displaySummary: summariseToolCall(call.tool, output, call.input)
				};
				toolCalls.push(toolCall);
				attachments.push(...newReplyAttachments(attachments, toolCall));
				if (msg.executionStatus === "cancelled") continue;
				const rebuilt = rebuildInteractiveFromHistory(toolCall, extensions);
				if (!rebuilt) continue;
				if (rebuilt.resolvedAt === void 0 && !failed && msg.executionStatus !== "running") {
					toolCall.state = TOOL_CALL_STATE.SUSPENDED;
					status = CHAT_MESSAGE_STATUS.AWAITING_USER;
				}
				interactives.push(rebuilt);
				renderParts.push({
					type: "interactive",
					toolCallId: rebuilt.toolCallId
				});
			}
		}
		const createdAt = msg.createdAt ? Date.parse(msg.createdAt) : NaN;
		const chatMessage = {
			id: msg.id ?? crypto.randomUUID(),
			role,
			content: text,
			...role === CHAT_MESSAGE_ROLE.ASSISTANT && msg.stopReport ? { stopReport: true } : {},
			...msg.author && { author: msg.author },
			...renderParts.length > 0 && { renderParts },
			thinking: thinking || void 0,
			...thinkingSegments.length > 0 && { thinkingSegments },
			toolCalls: toolCalls.length > 0 ? toolCalls : void 0,
			...attachments.length > 0 && { attachments },
			...role === CHAT_MESSAGE_ROLE.USER && msg.references?.length ? { references: msg.references } : {},
			...role === CHAT_MESSAGE_ROLE.ASSISTANT && hostEvents.length > 0 && { hostEvents },
			...status && { status },
			...msg.executionId ? { executionId: msg.executionId } : {},
			...role === CHAT_MESSAGE_ROLE.ASSISTANT && msg.backgroundTaskSignal ? { backgroundJobSignal: msg.backgroundTaskSignal } : {},
			...role === CHAT_MESSAGE_ROLE.ASSISTANT && msg.guardrailStopCode ? { guardrailStopCode: msg.guardrailStopCode } : {},
			...Number.isFinite(createdAt) && { createdAt }
		};
		setMessageInteractives(chatMessage, interactives);
		result.push(chatMessage);
		if (msg.executionError) result.push({
			id: `${chatMessage.id}:error`,
			role: "assistant",
			content: msg.executionError,
			toolCalls: [],
			status: CHAT_MESSAGE_STATUS.ERROR,
			errorNotice: true,
			...msg.executionId ? { executionId: msg.executionId } : {}
		});
		if (msg.executionStatus === "cancelled" && msg.executionId && lastMessageByExecution.get(msg.executionId) === msg) result.push(createStoppedMessage(msg.executionId));
	}
	return result;
}
/**
* Reconcile unfinished tool calls and interactive cards with the suspensions
* still open on the backend. The sidecar comes from chat history
* (`openSuspensions`) — raw persisted messages don't carry runIds or enough
* information to distinguish a live suspension from an interrupted run.
*
* Mutates `chat` in place (history-load happens before reactivity wraps the
* messages, so this is safe and avoids an extra deep clone) and returns it
* for ergonomic chaining. `extensions` are the card types of the chat host.
*/
function applyOpenSuspensions(chat, suspensions, extensions = []) {
	const byToolCallId = new Map(suspensions.map((s) => [s.toolCallId, s]));
	for (const msg of chat) {
		let hasOpenToolCall = false;
		for (const toolCall of msg.toolCalls ?? []) {
			if (toolCall.state === TOOL_CALL_STATE.DONE || toolCall.state === TOOL_CALL_STATE.ERROR || toolCall.state === TOOL_CALL_STATE.CANCELLED) continue;
			const suspension = byToolCallId.get(toolCall.toolCallId);
			if (suspension) {
				toolCall.state = TOOL_CALL_STATE.SUSPENDED;
				toolCall.runId = suspension.runId;
				if (suspension.suspendPayload !== void 0) toolCall.suspendPayload = suspension.suspendPayload;
				addReplyAttachments(msg, toolCall);
				const rebuilt = rebuildInteractiveFromHistory(toolCall, extensions);
				if (rebuilt) {
					rebuilt.runId = suspension.runId;
					upsertMessageInteractive(msg, rebuilt);
				}
				hasOpenToolCall = true;
			} else if (msg.status === CHAT_MESSAGE_STATUS.ERROR) toolCall.state = TOOL_CALL_STATE.ERROR;
			else if (msg.status !== CHAT_MESSAGE_STATUS.STREAMING) {
				toolCall.state = TOOL_CALL_STATE.CANCELLED;
				toolCall.canceled = true;
			}
		}
		const interactives = getMessageInteractives(msg);
		const retained = [];
		for (const interactive of interactives) {
			if (interactive.resolvedAt !== void 0) {
				retained.push(interactive);
				continue;
			}
			const suspension = byToolCallId.get(interactive.toolCallId);
			if (suspension) {
				interactive.runId = suspension.runId;
				retained.push(interactive);
			}
		}
		setMessageInteractives(msg, retained);
		if (hasOpenToolCall) msg.status = CHAT_MESSAGE_STATUS.AWAITING_USER;
		else if (msg.status === CHAT_MESSAGE_STATUS.AWAITING_USER) msg.status = msg.toolCalls?.some((tc) => tc.state === TOOL_CALL_STATE.ERROR) ? CHAT_MESSAGE_STATUS.ERROR : CHAT_MESSAGE_STATUS.SUCCESS;
	}
	settleRejectedToolInputs(chat);
	return chat;
}
// src/features/agents/utils/guardrail-stop.ts
/**
* A tool call the runtime refused through a tool guardrail reaches the chat
* as its serialized `GuardrailStopError`: `GuardrailStopError: Tool call
* stopped by guardrail: guardrail.<kind>.<id>` (or "Tool result blocked by
* guardrail" after the call). The prefix varies with the serializer — the
* cancel path and older payloads use `Error: ` — so only the runtime-authored
* sentence is matched. Cancellation stops reuse the sentence with a
* non-`guardrail` code, so the anchored `guardrail.` segment keeps them apart.
*/
var GUARDRAIL_STOP_PATTERN = /Tool (call stopped|result blocked) by guardrail: guardrail\.([a-zA-Z]+)\.[A-Za-z0-9_-]+/;
/** A model-call stop code: `guardrail.<kind>.<id>`. Budget codes do not match. */
var MODEL_GUARDRAIL_STOP_PATTERN = /^guardrail\.([a-zA-Z]+)\.[A-Za-z0-9_-]+$/;
function knownGuardrailKind(kind) {
	if (!TOOL_GUARDRAIL_KINDS.includes(kind)) return void 0;
	return kind;
}
/** Parses a tool guardrail stop from the text of a failed call's error output. */
function parseGuardrailStopOutput(output) {
	const match = GUARDRAIL_STOP_PATTERN.exec(String(output ?? "").trim());
	if (!match) return void 0;
	const kind = knownGuardrailKind(match[2]);
	if (!kind) return void 0;
	return {
		kind,
		stage: match[1] === "call stopped" ? "before" : "after"
	};
}
/** Parses a tool guardrail stop from a failed call's error output. */
function parseGuardrailStop(toolCall) {
	if (toolCall.state !== TOOL_CALL_STATE.ERROR) return void 0;
	return parseGuardrailStopOutput(toolCall.output);
}
/**
* Parses a model guardrail stop from a run finish code.
* Returns undefined for budget codes, unknown kinds, and any other text.
*/
function parseModelGuardrailStop(code) {
	const match = MODEL_GUARDRAIL_STOP_PATTERN.exec(code);
	if (!match) return void 0;
	const kind = knownGuardrailKind(match[1]);
	if (!kind) return void 0;
	return {
		target: "model",
		kind
	};
}
/** The callout label for a guardrail stop: names the kind that stopped the call. */
function guardrailStopLabelKey(stop) {
	if ("target" in stop) return "agents.chat.modelGuardrailStop.label";
	return stop.stage === "before" ? "agents.chat.toolGuardrailStop.call.label" : "agents.chat.toolGuardrailStop.result.label";
}
/** The guardrail kind's display name, the label's `{type}` value. */
function guardrailStopType(stop) {
	return guardrailKindLabelKey(stop.kind);
}
// src/features/agents/utils/background-job-labels.ts
var BACKGROUND_JOB_STATUS_LABEL_KEYS = {
	completed: "agents.chat.backgroundTasks.status.completed",
	failed: "agents.chat.backgroundTasks.status.failed",
	cancelled: "agents.chat.backgroundTasks.status.cancelled"
};
function backgroundJobTimelineLabelKey(key) {
	switch (key) {
		case "background-task": return "agentSessions.timeline.backgroundTask";
		case "background-task-current-completed": return "agentSessions.timeline.taskCompleted";
		case "background-task-current-failed": return "agentSessions.timeline.taskFailed";
		case "background-task-current-cancelled": return "agentSessions.timeline.taskCancelled";
		case "background-task-current-running":
		case "background-task-running": return "agentSessions.timeline.taskRunning";
		case "background-task-current-suspended":
		case "background-task-suspended": return "agentSessions.timeline.taskSuspended";
		case "background-task-current-paused":
		case "background-task-paused": return "agentSessions.timeline.taskPaused";
		case "background-task-signal": return "agents.chat.backgroundTasks.resultsReceived";
		case "background-task-completed": return BACKGROUND_JOB_STATUS_LABEL_KEYS.completed;
		case "background-task-failed": return BACKGROUND_JOB_STATUS_LABEL_KEYS.failed;
		case "background-task-cancelled": return BACKGROUND_JOB_STATUS_LABEL_KEYS.cancelled;
		default: return;
	}
}
function backgroundJobResultLabel(job, i18n) {
	return i18n.baseText("agents.chat.backgroundTasks.result", { interpolate: {
		title: job.title,
		status: i18n.baseText(BACKGROUND_JOB_STATUS_LABEL_KEYS[job.status])
	} });
}
export { SUB_AGENT_DIFFICULTY_I18N_KEY as A, readStreamedToolCatalogTarget as C, isToolInputValidationError as D, parseToolPolicyRefusal as E, parseDelegateOutput as F, resolveSubAgentIdForDisplay as I, resolveSubAgentName as L, getDelegateDifficultySummary as M, isDelegateSubAgentTool as N, settleRejectedToolInputs as O, isFailedDelegateOutput as P, isAwaitingCard as R, upsertMessageInteractive as S, isPolicyRefusedToolOutput as T, isApprovalSuspendInput as _, guardrailStopType as a, rebuildInteractiveFromHistory as b, parseModelGuardrailStop as c, createStoppedMessage as d, findOpenInteractive as f, getMessageInteractives as g, getMessageInteractive as h, guardrailStopLabelKey as i, formatDelegateError as j, summariseToolCall as k, applyOpenSuspensions as l, findTailSteerableInteractive as m, backgroundJobResultLabel as n, parseGuardrailStop as o, findTailOpenInteractive as p, backgroundJobTimelineLabelKey as r, parseGuardrailStopOutput as s, BACKGROUND_JOB_STATUS_LABEL_KEYS as t, convertDbMessages as u, isStoppedMessage as v, resolveToolCatalogCall as w, setMessageInteractives as x, parseApprovalInput as y };
