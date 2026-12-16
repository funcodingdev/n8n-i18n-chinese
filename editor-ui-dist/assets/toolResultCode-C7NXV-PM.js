import { DF as isRecord, gj as WORKFLOW_BUILDER_TOOL_NAMES, mj as SHARED_BUILDER_TOOL_NAMES, xj as resolveBuilderToolName } from "./app-CZfoQdN6.js";
// src/features/ai/shared/components/ToolResult/toolResultCode.ts
function isWorkflowCodeCall(toolName, args) {
	return resolveBuilderToolName(toolName, args?.action) === WORKFLOW_BUILDER_TOOL_NAMES.GET_WORKFLOW_AS_CODE;
}
function isNodeTypeDefinitionsCall(toolName, args) {
	const baseName = resolveBuilderToolName(toolName);
	return baseName === SHARED_BUILDER_TOOL_NAMES.GET_NODE_TYPES || baseName === WORKFLOW_BUILDER_TOOL_NAMES.NODES && args?.action === "type-definition";
}
/**
* Whether an Assistant tool call returns code: a workflow as code, or node type
* definitions. Pass the call's arguments, so a former multi-action tool
* resolves by its `action`.
*/
function isCodeToolCall(toolName, args) {
	return isWorkflowCodeCall(toolName, args) || isNodeTypeDefinitionsCall(toolName, args);
}
function hasDefinitionError(definition) {
	return isRecord(definition) && typeof definition.error === "string" && definition.error !== "";
}
/**
* The code in the result of a code tool call, or `null` when the result has no
* code. A node types result in which a definition failed returns `null`, so
* that the error stays visible in the JSON.
*/
function extractToolCallCode(toolName, args, result) {
	if (!isRecord(result)) return null;
	if (isWorkflowCodeCall(toolName, args)) return typeof result.code === "string" && result.code !== "" ? result.code : null;
	if (isNodeTypeDefinitionsCall(toolName, args) && Array.isArray(result.definitions)) {
		if (result.definitions.some(hasDefinitionError)) return null;
		const code = result.definitions.filter(isRecord).map((definition) => definition.content).filter((content) => typeof content === "string" && content !== "").join("\n\n");
		return code !== "" ? code : null;
	}
	return null;
}
export { isCodeToolCall as n, extractToolCallCode as t };
