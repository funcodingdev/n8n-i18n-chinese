const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantArtifactCard-UcJB9io-.js","assets/vendor-BmMVt6si.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css"])))=>i.map(i=>d[i]);
import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Hd as defineAsyncComponent, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Lf as ref, Nd as computed, Ud as defineComponent, Vd as createVNode, Yd as inject, cf as provide, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString, xf as watch } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, Gk as AGENT_BUILDER_TOOL_NAMES, IT as useRootStore, Os as getAgent, PF as N8nCard_default, PI as i18n, QN as isRecord, TI as N8nIcon_default, Xk as WORKFLOW_BUILDER_TOOL_NAMES, Yi as useThread, jI as __vitePreload, n as INSTANCE_AI_EMBED_SUBJECT_KEY, qk as REMOVED_BUILDER_TOOL_NAMES, r as isEmbedSubject, rI as N8nBadge_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-DQeNDI42.js";
import { n as useArtifactLinks } from "./artifactLinks-CIFiVuAQ.js";
import { r as isPreferenceWriteOutcome } from "./preferenceCard.utils-CPLIFKWp.js";
import { n as isCloudBrowserAgent } from "./cloudBrowserAgents-BIk0wSQ7.js";
// src/features/ai/instanceAi/artifactThread.ts
init_runtime_core_esm_bundler();
var ArtifactThreadKey = Symbol("ArtifactThread");
function provideArtifactThread(thread) {
	provide(ArtifactThreadKey, thread);
}
/** The provided artifact thread, else the thread runtime. */
function useArtifactThread() {
	return inject(ArtifactThreadKey, null) ?? useThread();
}
// src/features/ai/instanceAi/builderAgents.ts
var AGENT_ACTIVITY_KEYS = {
	creating: "instanceAi.agentActivity.creating",
	editing: "instanceAi.agentActivity.editing",
	exploring: "instanceAi.agentActivity.exploring",
	testing: "instanceAi.agentActivity.testing",
	publishing: "instanceAi.agentActivity.publishing",
	working: "instanceAi.agentActivity.working"
};
function getAgentActivityKey(node) {
	return node.activity ? AGENT_ACTIVITY_KEYS[node.activity] : void 0;
}
var BUILDER_ROLE_LABELS = {
	"agent-builder": "Building agent",
	"workflow-builder": "Building workflow"
};
/** True when the agent node is a workflow-builder or agent-builder sub-agent. */
function isBuilderAgent(node) {
	return node.kind === "builder" || node.kind === "agent-builder" || node.role === "workflow-builder" || node.role === "agent-builder";
}
function getBuilderRoleLabel(node) {
	if (!isBuilderAgent(node)) return void 0;
	return BUILDER_ROLE_LABELS[node.role];
}
/** First candidate that has content, trimmed. A blank one never wins over the next. */
function firstNonBlank(...candidates) {
	return candidates.map((candidate) => candidate?.trim()).find((candidate) => candidate);
}
/**
* Header label for a sub-agent section. Blank candidates are skipped: an empty
* title or subtitle — which older threads persisted — would otherwise leave a
* header with nothing in it but a chevron.
*/
function getAgentSectionTitle(node, activityTitle) {
	return firstNonBlank(activityTitle, node.title, getBuilderRoleLabel(node), node.targetResource?.name, node.subtitle, node.role);
}
/** True when the node is a builder sub-agent that is currently running. */
function isActiveBuilderAgent(node) {
	return isBuilderAgent(node) && node.status === "active";
}
/**
* True while an assistant message streams but has no output yet.
* The message then shows only the typing dots, the same as Agents.
*/
function isAwaitingFirstOutput(message) {
	if (message.role !== "assistant" || !message.isStreaming || message.content) return false;
	const tree = message.agentTree;
	if (!tree) return true;
	return !tree.statusMessage && tree.timeline.length === 0;
}
/**
* True when the message would produce visible output in the message list.
*
* Assistant messages whose only renderable content has been extracted to the
* bottom builder section (or which haven't produced anything yet) would
* otherwise leave an empty wrapper — this predicate filters them out.
*/
function messageHasVisibleContent(message) {
	if (message.role === "user") return true;
	if (message.content) return true;
	if (isAwaitingFirstOutput(message)) return true;
	const tree = message.agentTree;
	if (!tree) return false;
	if (tree.reasoning) return true;
	if (tree.statusMessage) return true;
	if (tree.status === "error" && tree.error) return true;
	if (!message.isStreaming && tree.children.some((c) => c.status === "active" && !isBuilderAgent(c))) return true;
	const activeBuilderChildIds = new Set(tree.children.filter((child) => isActiveBuilderAgent(child)).map((child) => child.agentId));
	const activeBuilderChildResponseIds = new Set(tree.timeline.filter((entry) => entry.type === "child" && entry.responseId !== void 0 && activeBuilderChildIds.has(entry.agentId)).map((entry) => entry.responseId));
	const toolCallsById = Object.fromEntries(tree.toolCalls.map((tc) => [tc.toolCallId, tc]));
	const childrenById = {};
	for (const c of tree.children) childrenById[c.agentId] = c;
	return tree.timeline.some((e) => {
		if (e.type === "tool-call") return !(toolCallsById[e.toolCallId]?.toolName === AGENT_BUILDER_TOOL_NAMES.BUILD_AGENT && e.responseId !== void 0 && activeBuilderChildResponseIds.has(e.responseId));
		if (e.type !== "child") return true;
		const child = childrenById[e.agentId];
		return !child || !isActiveBuilderAgent(child);
	});
}
/**
* Walks every message's agent tree and returns active builder sub-agents in
* the order they appear. Used to render running builders in a dedicated bottom
* section of the conversation; completed builders stay in their natural slot.
*/
function collectActiveBuilderAgents(messages) {
	const result = [];
	const visit = (node) => {
		if (isActiveBuilderAgent(node)) result.push(node);
		for (const child of node.children) visit(child);
	};
	for (const m of messages) if (m.agentTree) visit(m.agentTree);
	return result;
}
// src/features/ai/instanceAi/agentTimeline.utils.ts
/** Tool calls that are internal bookkeeping and should not be shown to the user.
*  `leave-onboarding` ends the turn right after the model's reply: hiding it keeps
*  that reply a user-facing final message instead of narration before a tool call. */
var HIDDEN_TOOLS = /* @__PURE__ */ new Set([
	"updateWorkingMemory",
	"leave-onboarding",
	REMOVED_BUILDER_TOOL_NAMES.CREATE_TASKS,
	REMOVED_BUILDER_TOOL_NAMES.COMPLETE_CHECKPOINT,
	"create-tasks",
	"complete-checkpoint"
]);
/** Render hints whose tool calls produce no output in the timeline — they are
*  represented elsewhere (child agent sections, artifact cards). */
var INVISIBLE_RENDER_HINTS = /* @__PURE__ */ new Set(["data-table", "eval-setup"]);
/** Streamed tail text up to this length is treated as thinking narration;
*  beyond it, it is likely the final answer and renders outside the block. */
var TAIL_NARRATION_MAX_LENGTH = 200;
/**
* How long the transcript must stay quiet before the typing indicator shows.
*
* Short silences are normal: the tail of a streamed answer, or a run that ends
* after its last token. A real stall is much longer. A provider that buffers
* tool calls can go quiet for 10s to 53s (INS-1224).
*
* The client cannot tell the two apart, so a threshold is used. A server
* signal for "mid-generation" would replace it.
*/
var ACTIVITY_INDICATOR_DELAY_MS = 5e3;
/**
* How a tool call renders in the timeline. `trace` rows join thinking blocks;
* `tasks`/`mcp-connect`/`questions`/`preference` render standalone
* UI; `hidden` calls are dropped without splitting a run.
*
* Builder calls delegated to a sub-agent (`*-with-agent`) are hidden — the
* child agent section represents them. In-thread builds (`workflow_builder_build_workflow`)
* render as trace rows so the build step is visible inside the thinking block.
*/
function classifyToolCall(tc, preferencesEnabled) {
	if (HIDDEN_TOOLS.has(tc.toolName)) return "hidden";
	if (tc.renderHint === "tasks") return "tasks";
	if (tc.renderHint === "builder" && tc.toolName.endsWith("-with-agent")) return "hidden";
	if (tc.renderHint && INVISIBLE_RENDER_HINTS.has(tc.renderHint)) return "hidden";
	if (tc.toolName === "save_user_preference") return preferencesEnabled && isPreferenceWriteOutcome(tc) ? "preference" : "hidden";
	if (tc.confirmation?.mcpConnectRequest) return "mcp-connect";
	if (tc.confirmation?.appBlueprint) return "app-blueprint";
	if (tc.confirmation?.inputType === "questions") return tc.isLoading ? "questions-pending" : "questions";
	return "trace";
}
function hasBuilderChildInResponse(responseId, builderChildResponseIds) {
	return responseId !== void 0 && builderChildResponseIds.has(responseId);
}
function buildTimelineBlocks(entries, toolCallsById, childrenById, agentStatus, preferencesEnabled) {
	const lastTraceIdxByResponse = /* @__PURE__ */ new Map();
	let firstTraceIdx;
	const markTrace = (responseId, idx) => {
		lastTraceIdxByResponse.set(responseId, idx);
		firstTraceIdx ??= idx;
	};
	const builderChildResponseIds = new Set(entries.filter((entry) => entry.type === "child" && entry.responseId !== void 0 && !!childrenById[entry.agentId] && isBuilderAgent(childrenById[entry.agentId])).map((entry) => entry.responseId).filter((responseId) => responseId !== void 0));
	entries.forEach((entry, idx) => {
		if (entry.responseId === void 0) return;
		if (entry.type === "reasoning") markTrace(entry.responseId, idx);
		else if (entry.type === "tool-call") {
			const tc = toolCallsById[entry.toolCallId];
			if (tc && classifyToolCall(tc, preferencesEnabled) === "trace" && tc.confirmation === void 0 && !(tc.toolName === AGENT_BUILDER_TOOL_NAMES.BUILD_AGENT && hasBuilderChildInResponse(entry.responseId, builderChildResponseIds))) markTrace(entry.responseId, idx);
		}
	});
	const isIntermediateText = (entry, idx) => {
		if (entry.responseId === void 0) return false;
		const lastTraceIdx = lastTraceIdxByResponse.get(entry.responseId);
		if (lastTraceIdx !== void 0 && lastTraceIdx > idx) return true;
		return agentStatus === "active" && idx === entries.length - 1 && firstTraceIdx !== void 0 && firstTraceIdx < idx && entry.content.length <= TAIL_NARRATION_MAX_LENGTH;
	};
	const blocks = [];
	let run = null;
	const pushStandalone = (block) => {
		run = null;
		blocks.push(block);
	};
	const pushTrace = (entry, idx) => {
		if (!run) {
			run = {
				type: "thinking",
				key: `thinking-${idx}`,
				entries: [],
				active: false
			};
			blocks.push(run);
		}
		run.entries.push(entry);
	};
	entries.forEach((entry, idx) => {
		if (entry.type === "reasoning") {
			pushTrace(entry, idx);
			return;
		}
		if (entry.type === "instance-context" || entry.type === "skill-update") {
			pushTrace(entry, idx);
			return;
		}
		if (entry.type === "text") {
			if (isIntermediateText(entry, idx)) pushTrace(entry, idx);
			else pushStandalone({
				type: "text",
				key: `text-${idx}`,
				entry
			});
			return;
		}
		if (entry.type === "child") {
			const child = childrenById[entry.agentId];
			if (child && !isCloudBrowserAgent(child) && !isActiveBuilderAgent(child)) pushStandalone({
				type: "child",
				key: `child-${idx}`,
				child
			});
			return;
		}
		const tc = toolCallsById[entry.toolCallId];
		if (!tc) return;
		if (tc.toolName === AGENT_BUILDER_TOOL_NAMES.BUILD_AGENT && hasBuilderChildInResponse(entry.responseId, builderChildResponseIds)) return;
		switch (classifyToolCall(tc, preferencesEnabled)) {
			case "tasks":
				pushStandalone({
					type: "tasks",
					key: `tasks-${idx}`,
					toolCall: tc
				});
				return;
			case "mcp-connect":
				pushStandalone({
					type: "mcp-connect",
					key: `mcp-connect-${idx}`,
					toolCall: tc
				});
				return;
			case "app-blueprint":
				pushStandalone({
					type: "app-blueprint",
					key: `app-blueprint-${idx}`,
					toolCall: tc
				});
				return;
			case "questions":
				pushStandalone({
					type: "questions",
					key: `questions-${idx}`,
					toolCall: tc
				});
				return;
			case "preference":
				pushStandalone({
					type: "preference",
					key: `preference-${idx}`,
					toolCall: tc
				});
				return;
			case "trace":
				pushTrace(entry, idx);
				return;
			default: return;
		}
	});
	if (agentStatus === "active") {
		let activated = false;
		let settledByNarrationCap = false;
		for (let i = blocks.length - 1; i >= 0; i--) {
			const block = blocks[i];
			if (block.type === "thinking") {
				block.active = true;
				activated = true;
				break;
			}
			if (block.type !== "text") break;
			if (block.entry.content.length > TAIL_NARRATION_MAX_LENGTH) {
				settledByNarrationCap = true;
				break;
			}
		}
		if (!activated && settledByNarrationCap) blocks.push({
			type: "activity",
			key: "activity"
		});
	}
	return blocks;
}
/**
* True while `entry` is the timeline entry still receiving stream deltas.
* The reducer only ever appends to an agent's LAST timeline entry, so any
* entry before the tail is settled — even while the agent itself is still
* active (e.g. text written before a tool call or an HITL pause). Used to
* scope the markdown decoration deferral to the one actively-growing block.
*/
function isStreamingTimelineEntry(agentNode, entry) {
	return agentNode.status === "active" && entry === agentNode.timeline.at(-1);
}
/** The workflow a workflow_builder_build_workflow / submit-workflow call wrote, if it wrote one. */
function workflowArtifactFromToolCall(tc) {
	if (tc.toolName !== WORKFLOW_BUILDER_TOOL_NAMES.BUILD_WORKFLOW && tc.toolName !== REMOVED_BUILDER_TOOL_NAMES.SUBMIT_WORKFLOW) return void 0;
	if (!tc.result || typeof tc.result !== "object") return void 0;
	const result = tc.result;
	if (typeof result.workflowId !== "string") return void 0;
	const name = firstNonBlank(typeof result.workflowName === "string" ? result.workflowName : void 0, typeof tc.args?.name === "string" ? tc.args.name : void 0) ?? "Untitled";
	return {
		type: "workflow",
		resourceId: result.workflowId,
		name,
		completedAt: tc.completedAt
	};
}
/**
* Workflows the agent built with its own tool calls, not through a sub-agent.
* Only successful builds count, each workflow once.
*/
function extractBuiltWorkflowArtifacts(toolCalls) {
	const artifacts = /* @__PURE__ */ new Map();
	for (const tc of toolCalls) {
		if (tc.result?.success === false) continue;
		const workflow = workflowArtifactFromToolCall(tc);
		if (workflow && !artifacts.has(workflow.resourceId)) artifacts.set(workflow.resourceId, workflow);
	}
	return [...artifacts.values()];
}
/** The Agent an orchestrator builder call created or changed, if it did. */
function agentArtifactFromToolCall(tc) {
	if (tc.isLoading || !isRecord(tc.result)) return void 0;
	const result = tc.result;
	if (typeof result.agentId !== "string") return void 0;
	if (!(tc.toolName === AGENT_BUILDER_TOOL_NAMES.SELECT_AGENT ? result.ok === true && result.agentChange === "created" : result.configMutated === true)) return void 0;
	return {
		type: "agent",
		resourceId: result.agentId,
		name: typeof result.agentName === "string" ? result.agentName : "",
		...typeof result.projectId === "string" ? { projectId: result.projectId } : {},
		completedAt: tc.completedAt
	};
}
/**
* Agents the orchestrator created or changed with its own builder tool calls.
* Each Agent appears once, with the name and project of its latest change.
*/
function extractBuiltAgentArtifacts(toolCalls) {
	const artifacts = /* @__PURE__ */ new Map();
	for (const tc of toolCalls) {
		const agent = agentArtifactFromToolCall(tc);
		if (!agent) continue;
		const previous = artifacts.get(agent.resourceId);
		artifacts.set(agent.resourceId, {
			...agent,
			name: firstNonBlank(agent.name, previous?.name) ?? "Untitled",
			projectId: agent.projectId ?? previous?.projectId
		});
	}
	return [...artifacts.values()];
}
/** Extract all artifacts (workflows, data tables, and agents) from a node's tool calls. */
function extractArtifacts(node) {
	if (node.status !== "completed") return [];
	const artifacts = [];
	const seenIds = /* @__PURE__ */ new Set();
	if (node.targetResource?.id && node.targetResource.type && (node.targetResource.type !== "agent" || node.agentChange === "created" || node.agentChange === "updated" || node.agentChange === void 0)) {
		const type = node.targetResource.type;
		if (type === "workflow" || type === "data-table" || type === "agent") {
			seenIds.add(node.targetResource.id);
			const artifact = {
				type,
				resourceId: node.targetResource.id,
				name: firstNonBlank(node.targetResource.name, node.subtitle) ?? "Untitled",
				completedAt: void 0
			};
			if (node.targetResource.projectId) artifact.projectId = node.targetResource.projectId;
			artifacts.push(artifact);
		}
	}
	for (const tc of node.toolCalls) {
		if (!tc.result || typeof tc.result !== "object") continue;
		const result = tc.result;
		const workflow = workflowArtifactFromToolCall(tc);
		if (workflow) {
			if (!seenIds.has(workflow.resourceId)) {
				seenIds.add(workflow.resourceId);
				artifacts.push(workflow);
			}
			continue;
		}
		let tableId;
		let tableName;
		let tableProjectId;
		if (typeof result.tableId === "string") tableId = result.tableId;
		if (typeof result.dataTableId === "string") tableId = result.dataTableId;
		if (typeof result.name === "string") tableName = result.name;
		if (typeof result.tableName === "string") tableName = result.tableName;
		if (typeof result.projectId === "string") tableProjectId = result.projectId;
		const table = result.table;
		if (table && typeof table === "object") {
			const t = table;
			if (typeof t.id === "string") tableId = t.id;
			if (typeof t.name === "string") tableName = t.name;
			if (typeof t.projectId === "string") tableProjectId = t.projectId;
		}
		if (tableId && !seenIds.has(tableId)) {
			seenIds.add(tableId);
			artifacts.push({
				type: "data-table",
				resourceId: tableId,
				name: firstNonBlank(tableName) ?? "Untitled",
				projectId: tableProjectId,
				completedAt: tc.completedAt
			});
		}
	}
	for (const child of node.children) for (const artifact of extractArtifacts(child)) if (!seenIds.has(artifact.resourceId)) {
		seenIds.add(artifact.resourceId);
		artifacts.push(artifact);
	}
	return artifacts;
}
// src/features/ai/instanceAi/assistantAgent/assistantArtifactCards.ts
init_runtime_core_esm_bundler();
/** The artifact cards of the open thread, by the tool call that shows each card. */
var ASSISTANT_ARTIFACT_CARDS = Symbol("assistantArtifactCards");
/**
* The artifact cards of an Assistant agent thread, by the tool call that shows
* each card. The rules are the same as in `AgentTimeline` on the current runtime:
* - A workflow card shows only in an embedded panel, because the full view
*   opens the built workflow in its preview panel. It shows at the first
*   successful build of the workflow in a turn.
* - An Agent card shows at the last call of a turn that changed the Agent,
*   after the turn ends.
* - The subject of the embedded panel gets no card: the user already sees it.
*/
function findAssistantArtifactCards(turns, embedSubject) {
	const isVisible = (artifact) => !isEmbedSubject(embedSubject, artifact.type, artifact.resourceId);
	const cards = /* @__PURE__ */ new Map();
	for (const turn of turns) {
		if (turn.role !== "assistant") continue;
		const seenWorkflowIds = /* @__PURE__ */ new Set();
		const latestAgents = /* @__PURE__ */ new Map();
		for (const toolCall of turn.toolCalls) {
			const [workflow] = embedSubject ? extractBuiltWorkflowArtifacts([toolCall]) : [];
			if (workflow && isVisible(workflow) && !seenWorkflowIds.has(workflow.resourceId)) {
				seenWorkflowIds.add(workflow.resourceId);
				cards.set(toolCall.toolCallId, workflow);
			}
			const [agent] = turn.isLive ? [] : extractBuiltAgentArtifacts([toolCall]);
			if (!agent || !isVisible(agent)) continue;
			const previous = latestAgents.get(agent.resourceId)?.artifact;
			latestAgents.set(agent.resourceId, {
				toolCallId: toolCall.toolCallId,
				artifact: {
					...agent,
					projectId: agent.projectId ?? previous?.projectId
				}
			});
		}
		for (const { toolCallId, artifact } of latestAgents.values()) cards.set(toolCallId, artifact);
	}
	return cards;
}
/**
* Provides the artifact cards of `thread` to the card component, and returns
* the chat extension that shows each card as the footer of its tool step. Call
* it in the setup of the chat host: it also reads the subject of the embedded
* panel.
*/
function provideAssistantArtifactCards(thread) {
	const embedSubject = inject(INSTANCE_AI_EMBED_SUBJECT_KEY, void 0);
	const cards = computed(() => findAssistantArtifactCards(thread.artifactTurns, embedSubject?.value));
	provide(ASSISTANT_ARTIFACT_CARDS, cards);
	return {
		key: "assistant_artifact_card",
		matchToolFooter: (toolCall) => cards.value.has(toolCall.toolCallId),
		toolFooterComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantArtifactCard-UcJB9io-.js"), __vite__mapDeps([0,1,2,3])))
	};
}
// src/features/ai/instanceAi/artifactCardMetadata.ts
function formatRelativeTime(isoTime) {
	const diffMs = Date.now() - new Date(isoTime).getTime();
	const diffMin = Math.floor(diffMs / 6e4);
	if (diffMin < 1) return i18n.baseText("instanceAi.artifactCard.updatedJustNow");
	const diffHours = Math.floor(diffMin / 60);
	if (diffHours < 1) {
		const key = diffMin === 1 ? "instanceAi.artifactCard.minute" : "instanceAi.artifactCard.minutes";
		const time = i18n.baseText(key, { interpolate: { count: `${diffMin}` } });
		return i18n.baseText("instanceAi.artifactCard.updatedAgo", { interpolate: { time } });
	}
	const key = diffHours === 1 ? "instanceAi.artifactCard.hour" : "instanceAi.artifactCard.hours";
	const time = i18n.baseText(key, { interpolate: { count: `${diffHours}` } });
	return i18n.baseText("instanceAi.artifactCard.updatedAgo", { interpolate: { time } });
}
function formatCreatedDate(isoTime) {
	const date = new Date(isoTime).toLocaleDateString(i18n.locale, {
		day: "numeric",
		month: "long"
	});
	return i18n.baseText("instanceAi.artifactCard.createdAt", { interpolate: { date } });
}
/** The metadata line of an artifact card, from the time of the tool call that produced it. */
function formatArtifactMetadata(completedAt) {
	const parts = [];
	if (completedAt) {
		parts.push(formatRelativeTime(completedAt));
		parts.push(formatCreatedDate(completedAt));
	} else parts.push(i18n.baseText("instanceAi.artifactCard.updatedJustNow"));
	return parts.join(" │ ");
}
// src/features/ai/instanceAi/components/ArtifactCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ArtifactCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ArtifactCard",
	props: {
		type: {},
		name: {},
		resourceId: {},
		projectId: {},
		metadata: {},
		archived: { type: Boolean }
	},
	setup(__props) {
		const i18n = useI18n();
		const { openArtifactInNewTab } = useArtifactLinks();
		const props = __props;
		const openPreview = inject("openWorkflowPreview", void 0);
		const openDataTablePreview = inject("openDataTablePreview", void 0);
		const openAgentPreview = inject("openAgentPreview", void 0);
		const iconMap = {
			workflow: "workflow",
			"data-table": "table",
			agent: "robot"
		};
		const icon = computed(() => iconMap[props.type] ?? "file");
		const rootStore = useRootStore();
		const personalisation = ref();
		watch(() => [
			props.type,
			props.projectId,
			props.resourceId
		], async ([type, projectId, resourceId], _previous, onCleanup) => {
			let active = true;
			onCleanup(() => {
				active = false;
			});
			personalisation.value = void 0;
			if (type !== "agent" || !projectId) return;
			try {
				const agent = await getAgent(rootStore.restApiContext, projectId, resourceId);
				if (active) personalisation.value = agent.config?.personalisation;
			} catch {}
		}, { immediate: true });
		function handleClick(e) {
			if (e.metaKey || e.ctrlKey) {
				openArtifactInNewTab(props.type, props.resourceId, props.projectId);
				return;
			}
			if (props.type === "workflow") openPreview?.(props.resourceId);
			else if (props.type === "data-table") {
				if (props.projectId) openDataTablePreview?.(props.resourceId, props.projectId);
			} else if (props.type === "agent") {
				if (props.projectId) openAgentPreview?.(props.resourceId, props.projectId);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				"data-test-id": "instance-ai-artifact-card",
				class: normalizeClass([_ctx.$style.card, props.archived && _ctx.$style.cardArchived]),
				onClick: handleClick
			}, {
				prepend: withCtx(() => [props.type === "agent" ? (openBlock(), createBlock(AgentPersonalisationIcon_default, {
					key: 0,
					personalisation: personalisation.value
				}, null, 8, ["personalisation"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					icon: icon.value,
					size: "large",
					class: normalizeClass(_ctx.$style.icon)
				}, null, 8, ["icon", "class"]))]),
				header: withCtx(() => [createVNode(unref(N8nText_default), null, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.name), 1)]),
					_: 1
				}), props.archived ? (openBlock(), createBlock(unref(N8nBadge_default), {
					key: 0,
					variant: "filled",
					class: normalizeClass(_ctx.$style.archivedBadge)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.artifactsPanel.archived")), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true)]),
				default: withCtx(() => [props.metadata ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					color: "text-light",
					class: normalizeClass(_ctx.$style.metadata)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.metadata), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_q5f0n_1",
	cardArchived: "_cardArchived_q5f0n_5",
	archivedBadge: "_archivedBadge_q5f0n_9",
	icon: "_icon_q5f0n_13",
	name: "_name_q5f0n_18",
	metadata: "_metadata_q5f0n_27"
} }]]);
export { provideArtifactThread as _, ACTIVITY_INDICATOR_DELAY_MS as a, extractArtifacts as c, isStreamingTimelineEntry as d, collectActiveBuilderAgents as f, messageHasVisibleContent as g, isAwaitingFirstOutput as h, provideAssistantArtifactCards as i, extractBuiltAgentArtifacts as l, getAgentSectionTitle as m, formatArtifactMetadata as n, HIDDEN_TOOLS as o, getAgentActivityKey as p, ASSISTANT_ARTIFACT_CARDS as r, buildTimelineBlocks as s, ArtifactCard_default as t, extractBuiltWorkflowArtifacts as u, useArtifactThread as v };
