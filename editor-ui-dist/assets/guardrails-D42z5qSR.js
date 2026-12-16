import { OP as TOOL_GUARDRAIL_RESPONSES } from "./app-CZfoQdN6.js";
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
/** Node refs match by tool name, workflow refs by the stable workflow id — the keys the runtime registry resolves. */
function guardrailRefMatchesTool(ref, tool) {
	if (ref.type === "node") return tool.type === "node" && ref.name === tool.name;
	return tool.type === "workflow" && tool.workflowId !== void 0 && ref.workflowId === tool.workflowId;
}
/** Whether a guardrail names this tool in its `tools` list. Wildcards (no list) never match. */
function guardrailNamesTool(guardrail, tool) {
	return (guardrail.tools ?? []).some((ref) => guardrailRefMatchesTool(ref, tool));
}
export { guardrailDisplayName as a, guardrailRefMatchesTool as c, slugifyGuardrailId as d, withToolGuardrails as f, guardrailDefaultResponse as i, guardrailResponseLabelKey as l, configuredToolGuardrails as n, guardrailKindLabelKey as o, guardrailAllowedResponses as r, guardrailNamesTool as s, TOOL_GUARDRAIL_KINDS as t, piiEntityLabelKey as u };
