import { PN as EXECUTE_WORKFLOW_TRIGGER_NODE_TYPE, gR as useI18n } from "./app-CZfoQdN6.js";
// src/features/agents/utils/validationIssues.ts
/** A policy denies the node type this capability runs as, so it cannot publish or preview. */
function isRestrictedIssue(issue) {
	return issue.code === "restricted_node_type";
}
/** The entry itself is allowed, and only the inline agent it embeds holds a denied type. */
function isRestrictedByInlineTool(issue) {
	return isRestrictedIssue(issue) && issue.reason === "restricted_by_inline_tool";
}
/**
* A warning blocks publishing but not the draft preview: the workflow tool is
* compatible, its workflow just has no published version yet.
*/
function isWarningIssue(issue) {
	return issue.code === "incompatible_reference" && issue.reason === "not_published";
}
/** Warning-only issues are resolved by the publish flow itself, so only the rest block it. */
function hasBlockingIssues(issues) {
	return issues.some((issue) => !isWarningIssue(issue));
}
var SKILL_WORKFLOW_ISSUE_PATH = /^skills\..+\.workflows\.([^.]+)$/;
function skillWorkflowIdOfIssue(issue) {
	return SKILL_WORKFLOW_ISSUE_PATH.exec(issue.path)?.[1];
}
/**
* The unpublished workflow tools behind a config validation, for the modal the
* builder shows instead of a failing publish request. The issue's
* `capability.id` is the workflow's display name; `capability.index` locates
* the tool config for its stable workflow id. A workflow that a skill mentions
* has no index, so its id comes from the issue path.
*/
function unpublishedWorkflowTools(issues, tools, interactions = []) {
	return issues.filter((issue) => isWarningIssue(issue)).map((issue) => {
		if (issue.capability.kind === "humanReview") {
			const interaction = issue.capability.index === void 0 ? void 0 : interactions[issue.capability.index];
			return interaction?.method === "workflow" ? {
				name: interaction.name,
				workflowId: interaction.workflowId
			} : { name: "" };
		}
		const tool = issue.capability.index === void 0 ? void 0 : tools[issue.capability.index];
		const workflowTool = tool?.type === "workflow" ? tool : void 0;
		return {
			name: workflowTool?.workflow ?? issue.capability.id ?? "",
			workflowId: workflowTool?.workflowId ?? skillWorkflowIdOfIssue(issue)
		};
	}).filter((workflow) => workflow.name !== "");
}
/** The required fields an agent config lacks, shaped like the server's issues (for a missing result). */
function missingRequiredFieldIssues(config) {
	return ["instructions", "model"].filter((path) => !config[path]?.trim()).map((path) => ({
		code: "missing_required",
		path,
		capability: { kind: "agent" }
	}));
}
// src/features/agents/utils/workflowToolTriggers.ts
/** Locale key of each supported trigger's display name, keyed by node type so a rename is a one-key change. */
var TRIGGER_LABEL_KEYS = { [EXECUTE_WORKFLOW_TRIGGER_NODE_TYPE]: "nodeCreator.aiPanel.workflowTriggerDisplayName" };
/** Display name of the trigger a workflow tool has to start with, for the `{trigger}` placeholder. */
function workflowToolTriggerLabel() {
	return useI18n().baseText(TRIGGER_LABEL_KEYS[EXECUTE_WORKFLOW_TRIGGER_NODE_TYPE]);
}
// src/features/agents/utils/agentValidationIssueMessages.ts
var GENERIC_ISSUE_KEYS = {
	missing_required: "agents.builder.validation.issue.missingRequired",
	invalid_value: "agents.builder.validation.issue.invalidValue",
	missing_credential: "agents.builder.validation.issue.missingCredential",
	invalid_credential: "agents.builder.validation.issue.invalidCredential",
	incompatible_credential: "agents.builder.validation.issue.incompatibleCredential",
	missing_reference: "agents.builder.validation.issue.missingReference",
	incompatible_reference: "agents.builder.validation.issue.incompatibleReference",
	restricted_node_type: "agents.builder.validation.issue.restrictedNodeType"
};
var SPECIFIC_ISSUE_KEYS = {
	"humanReview.incompatible_reference": "agents.hitl.validation.incompatibleWorkflow",
	"subAgent.missing_reference": "agents.builder.validation.issue.subAgent.missingReference",
	"subAgent.incompatible_reference": "agents.builder.validation.issue.subAgent.incompatibleReference",
	"skillWorkflow.missing_reference": "agents.builder.validation.issue.skillWorkflow.missingReference",
	"skill.missing_reference": "agents.builder.validation.issue.skill.missingReference",
	"guardrail.missing_reference": "agents.builder.validation.issue.guardrail.missingReference",
	"task.invalid_value": "agents.builder.validation.issue.task.invalidValue",
	"tool.workflow.missing_reference": "agents.builder.validation.issue.tool.workflow.missingReference",
	"tool.workflow.incompatible_reference": "agents.builder.validation.issue.tool.workflow.incompatibleReference",
	"tool.custom.missing_reference": "agents.builder.validation.issue.tool.custom.missingReference",
	"tool.node.missing_reference": "agents.builder.validation.issue.tool.node.missingReference",
	"mcpServer.incompatible_credential": "agents.builder.validation.issue.mcpServer.incompatibleCredential"
};
var REASON_SPECIFIC_KEYS = {
	no_decision_trigger: "agents.hitl.validation.noDecisionTrigger",
	review_not_published: "agents.builder.validation.issue.guardrail.review.notPublished",
	review_no_decision_trigger: "agents.builder.validation.issue.guardrail.review.noDecisionTrigger",
	review_channel_unsupported: "agents.builder.validation.issue.guardrail.review.channelUnsupported",
	incompatible_nodes: "agents.builder.validation.issue.tool.workflow.incompatibleNodes",
	no_supported_trigger: "agents.builder.validation.issue.tool.workflow.noSupportedTrigger",
	not_published: "agents.builder.validation.issue.tool.workflow.notPublished",
	not_in_project: "agents.builder.validation.issue.tool.workflow.notInProject",
	restricted_by_inline_tool: "agents.builder.validation.issue.restrictedByInlineTool"
};
function resolveAgentValidationIssueMessageKey(issue) {
	const { kind, toolType } = issue.capability;
	if (kind === "humanReview" && issue.reason === "not_published") return "agents.hitl.validation.unpublishedWorkflow";
	return (skillWorkflowIdOfIssue(issue) ? SPECIFIC_ISSUE_KEYS[`skillWorkflow.${issue.code}`] : void 0) ?? (issue.code === "invalid_value" && issue.path.endsWith(".node.nodeParameters.url") ? "agents.builder.validation.issue.httpRequestUrlFromAi" : void 0) ?? (issue.reason ? REASON_SPECIFIC_KEYS[issue.reason] : void 0) ?? (kind === "tool" && toolType ? SPECIFIC_ISSUE_KEYS[`tool.${toolType}.${issue.code}`] : void 0) ?? SPECIFIC_ISSUE_KEYS[`${kind}.${issue.code}`] ?? GENERIC_ISSUE_KEYS[issue.code];
}
function getAgentValidationIssueInterpolation(issue) {
	return {
		id: issue.capability.id ?? "",
		trigger: workflowToolTriggerLabel()
	};
}
export { isRestrictedByInlineTool as a, missingRequiredFieldIssues as c, hasBlockingIssues as i, skillWorkflowIdOfIssue as l, resolveAgentValidationIssueMessageKey as n, isRestrictedIssue as o, workflowToolTriggerLabel as r, isWarningIssue as s, getAgentValidationIssueInterpolation as t, unpublishedWorkflowTools as u };
