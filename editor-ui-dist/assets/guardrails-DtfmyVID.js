import { cN as TOOL_GUARDRAIL_STAGE_SCOPE, iN as MODEL_GUARDRAIL_STAGE_SCOPE, sN as TOOL_GUARDRAIL_RESPONSES } from "./app-B14ub3uy.js";
// src/features/agents/utils/guardrails.ts
var TOOL_GUARDRAIL_KINDS = [
	"keywords",
	"jailbreak",
	"nsfw",
	"pii",
	"secretKeys",
	"topicalAlignment",
	"urls",
	"workflow"
];
function guardrailKindLabelKey(kind) {
	return `agents.builder.guardrails.kind.${kind}`;
}
/** The kind's default response; the modal presets it and the runtime resolves an absent response the same way. */
function guardrailDefaultResponse(kind) {
	return TOOL_GUARDRAIL_RESPONSES[kind].default;
}
/** Only the responses the kind allows, in the agreed order. */
function guardrailAllowedResponses(kind) {
	return [...TOOL_GUARDRAIL_RESPONSES[kind].allowed];
}
function guardrailResponseLabelKey(response) {
	return `agents.builder.guardrails.response.${response}`;
}
var GUARDRAIL_RUN_EVENTS = [
	{
		id: "before",
		target: "model",
		stage: "before",
		labelKey: "agents.builder.guardrails.events.userMessage"
	},
	{
		id: "after",
		target: "model",
		stage: "after",
		labelKey: "agents.builder.guardrails.events.modelResponse"
	},
	{
		id: "beforeTool",
		target: "tool",
		stage: "before",
		labelKey: "agents.builder.guardrails.events.toolCall"
	},
	{
		id: "afterTool",
		target: "tool",
		stage: "after",
		labelKey: "agents.builder.guardrails.events.toolResult"
	}
];
/** The events a saved entry checks. An absent stage is the kind's default scope. */
function guardrailEventsForEntry(kind, target, stage) {
	const stages = stage === void 0 ? guardrailDefaultStages(kind, target) : stage === "both" ? ["before", "after"] : [stage];
	const allowed = guardrailAllowedStages(kind, target);
	return GUARDRAIL_RUN_EVENTS.filter((event) => event.target === target && stages.includes(event.stage) && allowed.includes(event.stage)).map((event) => event.id);
}
/** Create mode starts as a tool guardrail on the kind's default stages. */
function guardrailDefaultToolEvents(kind) {
	return guardrailEventsForEntry(kind, "tool", void 0);
}
/**
* A tool kind whose default scope is one stage cannot store both tool stages,
* except workflow, which stores the pair as `stage: 'both'`.
* Checking one of those boxes clears the other.
*/
function guardrailToolEventsAreExclusive(kind) {
	if (kind === "workflow") return false;
	const defaults = guardrailDefaultStages(kind, "tool");
	return !(defaults.includes("before") && defaults.includes("after"));
}
/**
* The `stage` to write for one side. The kind's default scope writes nothing,
* so a later change of that preset still reaches this guardrail. One checked
* stage writes that stage. Both stages write `both` when that is not the default.
*/
function stageForCheckedEvents(kind, target, stages) {
	const defaults = guardrailDefaultStages(kind, target);
	if (stages.length === defaults.length && defaults.every((stage) => stages.includes(stage))) return void 0;
	if (stages.length === 1) return stages[0];
	if (stages.length > 1) return "both";
}
/**
* The stages a kind may be saved at. Wider than the default scope: a kind
* whose preset is one stage can still be saved at the other stage.
*/
function guardrailAllowedStages(_kind, _target = "tool") {
	return ["before", "after"];
}
/** The stages a kind runs at when `stage` is absent. */
function guardrailDefaultStages(kind, target = "tool") {
	return target === "model" ? MODEL_GUARDRAIL_STAGE_SCOPE[kind] : TOOL_GUARDRAIL_STAGE_SCOPE[kind];
}
function guardrailDisplayName({ id, name, kind }, i18n) {
	const customName = name?.trim();
	return customName && customName !== id ? customName : i18n.baseText(guardrailKindLabelKey(kind));
}
/** The i18n key holding a PII entity's display label. */
function piiEntityLabelKey(entity) {
	return `agents.builder.guardrails.pii.entity.${entity}`;
}
/**
* Slug of the name that passes the schema's `[A-Za-z0-9_-]` id check. An empty
* name falls back to the kind plus a random suffix. A slug already used by a
* guardrail picks up a counter, so two names that normalize the same way cannot
* produce a duplicate id.
*/
function slugifyGuardrailId(name, kind, reservedIds = []) {
	const taken = new Set(reservedIds);
	const base = name.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/_{2,}/g, "_").replace(/^_+|_+$/g, "") || `${kind}_${Math.random().toString(36).slice(2, 8)}`;
	if (!taken.has(base)) return base;
	for (let counter = 2;; counter++) {
		const candidate = `${base}-${counter}`;
		if (!taken.has(candidate)) return candidate;
	}
}
function configuredToolGuardrails(config) {
	return config?.config?.guardrails?.tools ?? [];
}
function configuredModelGuardrails(config) {
	return config?.config?.guardrails?.main ?? [];
}
/** Builds the update payload for the guardrails list; `onConfigFieldUpdate` shallow-assigns top-level keys. */
function withToolGuardrails(config, tools) {
	return { config: {
		...config?.config,
		guardrails: {
			...config?.config?.guardrails,
			tools
		}
	} };
}
/** Builds the update payload for the model guardrails list (`guardrails.main`). */
function withModelGuardrails(config, main) {
	return { config: {
		...config?.config,
		guardrails: {
			...config?.config?.guardrails,
			main
		}
	} };
}
/** Node refs match by tool name, workflow refs by the stable workflow id — the keys the runtime registry resolves. */
function guardrailRefMatchesTool(ref, tool) {
	if (ref.type === "node") return tool.type === "node" && ref.name === tool.name;
	return tool.type === "workflow" && tool.workflowId !== void 0 && ref.workflowId === tool.workflowId;
}
/** Whether a guardrail names this tool in its `tools` list. Wildcards (no list) never match. */
function guardrailNamesTool(guardrail, tool) {
	return (guardrail.tools ?? []).some((ref) => guardrailRefMatchesTool(ref, tool));
}
export { slugifyGuardrailId as _, guardrailAllowedResponses as a, withToolGuardrails as b, guardrailDefaultToolEvents as c, guardrailKindLabelKey as d, guardrailNamesTool as f, piiEntityLabelKey as g, guardrailToolEventsAreExclusive as h, configuredToolGuardrails as i, guardrailDisplayName as l, guardrailResponseLabelKey as m, TOOL_GUARDRAIL_KINDS as n, guardrailAllowedStages as o, guardrailRefMatchesTool as p, configuredModelGuardrails as r, guardrailDefaultResponse as s, GUARDRAIL_RUN_EVENTS as t, guardrailEventsForEntry as u, stageForCheckedEvents as v, withModelGuardrails as y };
