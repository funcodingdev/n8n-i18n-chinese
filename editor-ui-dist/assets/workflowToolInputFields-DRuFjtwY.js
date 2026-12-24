import { Uj as SUPPORTED_WORKFLOW_TOOL_TRIGGERS } from "./app-f9PnIkQ4.js";
// src/features/agents/utils/workflowToolInputFields.ts
var SUPPORTED_TRIGGER_TYPES = new Set(SUPPORTED_WORKFLOW_TOOL_TRIGGERS);
/**
* Mirror of the backend `detectTriggerNode` rule: the first node in workflow
* order whose type is in `SUPPORTED_WORKFLOW_TOOL_TRIGGERS`. Keeping this in
* sync prevents the UI from offering bindings for a trigger the runtime
* ignores (e.g. an Execute Workflow Trigger placed after a Chat Trigger).
*/
function detectWorkflowToolTrigger(workflow) {
	if (!workflow) return void 0;
	return (workflow.nodes ?? []).find((node) => SUPPORTED_TRIGGER_TYPES.has(node.type));
}
/**
* Read declared Execute Workflow Trigger input fields from a project workflow.
* Returns an empty list unless the runtime-selected trigger is the Execute
* Workflow Trigger and it is not in passthrough mode.
*/
function listWorkflowToolInputFields(workflow) {
	if (!workflow) return [];
	const trigger = detectWorkflowToolTrigger(workflow);
	if (!trigger || trigger.type !== "n8n-nodes-base.executeWorkflowTrigger") return [];
	const params = trigger.parameters ?? {};
	const defaultInputSource = trigger.typeVersion >= 1.1 ? "workflowInputs" : "passthrough";
	const inputSource = typeof params.inputSource === "string" ? params.inputSource : defaultInputSource;
	if (inputSource === "passthrough") return [];
	if (inputSource === "jsonExample") {
		const jsonExample = params.jsonExample;
		if (!jsonExample) return [];
		let parsed;
		try {
			parsed = JSON.parse(jsonExample);
		} catch {
			return [];
		}
		if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return [];
		return Object.entries(parsed).map(([name, value]) => ({
			name,
			type: value === null ? "any" : Array.isArray(value) ? "array" : typeof value
		}));
	}
	return (params.workflowInputs?.values ?? []).filter((field) => typeof field.name === "string" && field.name.length > 0);
}
/** Format a stored fixed binding for the text input. */
function formatWorkflowToolFixedValue(value) {
	if (value === null || value === void 0) return "";
	if (typeof value === "string") return value;
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	try {
		return JSON.stringify(value);
	} catch {
		return String(value);
	}
}
/**
* Type guard for a recursive JSON value. Used to safely narrow `JSON.parse`
* output before storing it as a fixed binding value typed `JsonValue`.
*/
function isJsonValue(value) {
	if (value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean") return true;
	if (Array.isArray(value)) return value.every(isJsonValue);
	if (typeof value === "object") return Object.values(value).every(isJsonValue);
	return false;
}
/**
* Convert a typed text-input value into the Execute Workflow Trigger field type.
* Incomplete JSON / numbers stay as the raw string so the user can keep typing.
*/
function parseWorkflowToolFixedValue(raw, type) {
	if (type === "string" || type === void 0) return raw;
	const trimmed = raw.trim();
	if (trimmed === "") return null;
	switch (type) {
		case "number": {
			const parsed = Number(trimmed);
			return Number.isFinite(parsed) ? parsed : raw;
		}
		case "boolean": {
			const lower = trimmed.toLowerCase();
			if (lower === "true") return true;
			if (lower === "false") return false;
			return raw;
		}
		case "array":
		case "object":
			try {
				const parsed = JSON.parse(trimmed);
				if (!isJsonValue(parsed)) return raw;
				if (type === "array" && Array.isArray(parsed)) return parsed;
				if (type === "object" && typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) return parsed;
			} catch {}
			return raw;
		case "any":
			try {
				const parsed = JSON.parse(trimmed);
				if (isJsonValue(parsed)) return parsed;
			} catch {}
			return raw;
		default: return raw;
	}
}
export { parseWorkflowToolFixedValue as i, formatWorkflowToolFixedValue as n, listWorkflowToolInputFields as r, detectWorkflowToolTrigger as t };
