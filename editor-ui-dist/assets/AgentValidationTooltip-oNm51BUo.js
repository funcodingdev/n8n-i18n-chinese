import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, nf as computed, of as createElementBlock, rf as createBaseVNode, vf as inject } from "./vendor-DVQduz7e.js";
import { fz as _plugin_vue_export_helper_default, nz as N8nTooltip_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { l as skillWorkflowIdOfIssue, n as resolveAgentValidationIssueMessageKey, s as isWarningIssue, t as getAgentValidationIssueInterpolation } from "./agentValidationIssueMessages-d5qdArNQ.js";
// src/features/agents/components/agentBuilderInjectionKeys.ts
var AGENT_CONFIG_WRITE_KEY = Symbol("agentConfigWrite");
/** Scope standalone builder controls to the Agents UI. */
var AGENT_BUILDER_STANDALONE_KEY = Symbol("agentBuilderStandalone");
var OPEN_AGENT_PREVIEW_KEY = Symbol("openAgentPreview");
var AGENT_SESSION_ASSISTANT_KEY = Symbol("agentSessionAssistant");
// src/features/agents/components/AgentValidationTooltip.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { key: 2 };
var _hoisted_2 = { key: 0 };
var _hoisted_3 = { key: 1 };
var MAX_VISIBLE_DETAILS = 5;
var AgentValidationTooltip_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentValidationTooltip",
	props: {
		disabled: { type: Boolean },
		fallback: {},
		action: {},
		issues: { default: () => [] },
		placement: { default: "top" }
	},
	setup(__props) {
		const props = __props;
		const standaloneBuilder = inject(AGENT_BUILDER_STANDALONE_KEY, false);
		const i18n = useI18n();
		const PREVIEW_REASON_SPECIFIC_KEYS = {
			incompatible_nodes: "agents.builder.preview.issue.tool.workflow.incompatibleNodes",
			no_supported_trigger: "agents.builder.preview.issue.tool.workflow.noSupportedTrigger",
			restricted_by_inline_tool: "agents.builder.preview.issue.restrictedByInlineTool"
		};
		const PUBLISH_REASON_SPECIFIC_KEYS = {
			incompatible_nodes: "agents.publish.issue.tool.workflow.incompatibleNodes",
			no_supported_trigger: "agents.publish.issue.tool.workflow.noSupportedTrigger",
			not_published: "agents.publish.issue.tool.workflow.notPublished",
			not_in_project: "agents.publish.issue.tool.workflow.notInProject",
			azure_classic_endpoint: "agents.publish.issue.agent.credential.azureClassicEndpoint",
			restricted_by_inline_tool: "agents.publish.issue.restrictedByInlineTool"
		};
		const CORE_PATH_KEYS = {
			instructions: "agents.chat.misconfigured.missing.instructions",
			model: "agents.chat.misconfigured.missing.model",
			credential: "agents.chat.misconfigured.missing.credential"
		};
		const PREVIEW_PATH_SPECIFIC_KEYS = {
			"agent.instructions.missing_required": "agents.builder.preview.issue.agent.instructions.missingRequired",
			"agent.model.missing_required": "agents.builder.preview.issue.agent.model.missingRequired",
			"agent.credential.missing_credential": "agents.builder.preview.issue.agent.credential.missingCredential",
			"agent.model.invalid_value": "agents.builder.preview.issue.agent.model.invalidValue",
			"agent.credential.invalid_credential": "agents.builder.preview.issue.agent.credential.invalidCredential",
			"agent.credential.incompatible_credential": "agents.builder.preview.issue.agent.credential.incompatibleCredential",
			"mcpServer.url.missing_required": "agents.builder.preview.issue.mcpServer.missingRequired"
		};
		const PUBLISH_PATH_SPECIFIC_KEYS = {
			"agent.instructions.missing_required": "agents.publish.issue.agent.instructions.missingRequired",
			"agent.model.missing_required": "agents.publish.issue.agent.model.missingRequired",
			"agent.model.invalid_value": "agents.publish.issue.agent.model.invalidValue",
			"agent.credential.missing_credential": "agents.publish.issue.agent.credential.missingCredential",
			"agent.credential.invalid_credential": "agents.publish.issue.agent.credential.invalidCredential",
			"agent.credential.incompatible_credential": "agents.publish.issue.agent.credential.incompatibleCredential",
			"mcpServer.url.missing_required": "agents.publish.issue.mcpServer.missingRequired",
			"tool.node.url.invalid_value": "agents.publish.issue.tool.node.url.invalidValue"
		};
		const PREVIEW_SPECIFIC_ISSUE_KEYS = {
			"subAgent.missing_reference": "agents.builder.preview.issue.subAgent.missingReference",
			"subAgent.incompatible_reference": "agents.builder.preview.issue.subAgent.incompatibleReference",
			"skill.missing_reference": "agents.builder.preview.issue.skill.missingReference",
			"tool.workflow.missing_reference": "agents.builder.preview.issue.tool.workflow.missingReference",
			"tool.workflow.incompatible_reference": "agents.builder.preview.issue.tool.workflow.incompatibleReference",
			"tool.custom.missing_reference": "agents.builder.preview.issue.tool.custom.missingReference",
			"tool.node.missing_reference": "agents.builder.preview.issue.tool.node.missingReference",
			"tool.node.missing_credential": "agents.builder.preview.issue.tool.node.missingCredential",
			"tool.node.invalid_credential": "agents.builder.preview.issue.tool.node.invalidCredential",
			"mcpServer.missing_credential": "agents.builder.preview.issue.mcpServer.missingCredential",
			"mcpServer.invalid_credential": "agents.builder.preview.issue.mcpServer.invalidCredential",
			"mcpServer.incompatible_credential": "agents.builder.preview.issue.mcpServer.incompatibleCredential",
			"vectorStore.invalid_value": "agents.builder.preview.issue.vectorStore.invalidValue",
			"guardrail.invalid_value": "agents.builder.preview.issue.guardrail.invalidValue",
			"tool.node.restricted_node_type": "agents.builder.preview.issue.restrictedNodeType",
			"mcpServer.restricted_node_type": "agents.builder.preview.issue.restrictedNodeType"
		};
		const PUBLISH_SPECIFIC_ISSUE_KEYS = {
			"channel.missing_credential": "agents.publish.issue.channel.missingCredential",
			"channel.invalid_credential": "agents.publish.issue.channel.invalidCredential",
			"channel.incompatible_credential": "agents.publish.issue.channel.incompatibleCredential",
			"subAgent.missing_reference": "agents.publish.issue.subAgent.missingReference",
			"subAgent.incompatible_reference": "agents.publish.issue.subAgent.incompatibleReference",
			"skill.missing_reference": "agents.publish.issue.skill.missingReference",
			"task.missing_reference": "agents.publish.issue.task.missingReference",
			"task.invalid_value": "agents.publish.issue.task.invalidValue",
			"tool.workflow.missing_reference": "agents.publish.issue.tool.workflow.missingReference",
			"tool.workflow.incompatible_reference": "agents.publish.issue.tool.workflow.incompatibleReference",
			"tool.custom.missing_reference": "agents.publish.issue.tool.custom.missingReference",
			"tool.node.missing_reference": "agents.publish.issue.tool.node.missingReference",
			"tool.node.missing_credential": "agents.publish.issue.tool.node.missingCredential",
			"tool.node.invalid_credential": "agents.publish.issue.tool.node.invalidCredential",
			"mcpServer.missing_credential": "agents.publish.issue.mcpServer.missingCredential",
			"mcpServer.invalid_credential": "agents.publish.issue.mcpServer.invalidCredential",
			"mcpServer.incompatible_credential": "agents.publish.issue.mcpServer.incompatibleCredential",
			"vectorStore.invalid_value": "agents.publish.issue.vectorStore.invalidValue",
			"guardrail.invalid_value": "agents.publish.issue.guardrail.invalidValue",
			"tool.node.restricted_node_type": "agents.publish.issue.restrictedNodeType",
			"mcpServer.restricted_node_type": "agents.publish.issue.restrictedNodeType"
		};
		const CAPABILITY_KEYS = {
			agent: "agents.chat.misconfigured.missing.agent",
			humanReview: "agents.hitl.title",
			channel: "agents.builder.triggers.title",
			tool: "agents.chat.misconfigured.missing.tools",
			mcpServer: "agents.chat.misconfigured.missing.mcpServers",
			skill: "agents.builder.sections.skills",
			task: "agents.builder.tasks.title",
			subAgent: "agents.chat.misconfigured.missing.subAgents.agents",
			vectorStore: "agents.builder.vectorStores.panel.title",
			guardrail: "agents.builder.guardrails.title"
		};
		function isPreviewIssue(issue) {
			if (issue.capability.kind === "channel" || issue.capability.kind === "task") return false;
			if (isWarningIssue(issue) || skillWorkflowIdOfIssue(issue)) return false;
			return !(issue.code === "invalid_value" && issue.path.endsWith(".node.nodeParameters.url"));
		}
		function capabilityLabel(issue) {
			const corePathKey = issue.capability.kind === "agent" ? CORE_PATH_KEYS[issue.path] : void 0;
			return i18n.baseText(corePathKey ?? CAPABILITY_KEYS[issue.capability.kind]);
		}
		function previewPathKey(issue) {
			if (issue.capability.kind === "agent") return `agent.${issue.path}.${issue.code}`;
			if (issue.capability.kind === "mcpServer" && issue.path.endsWith(".url")) return `mcpServer.url.${issue.code}`;
			if (issue.capability.kind === "tool" && issue.capability.toolType === "node" && issue.path.endsWith(".node.nodeParameters.url")) return `tool.node.url.${issue.code}`;
		}
		function issueMessage(issue) {
			const message = i18n.baseText(resolveAgentValidationIssueMessageKey(issue), { interpolate: getAgentValidationIssueInterpolation(issue) });
			return `${capabilityLabel(issue)}: ${message}`;
		}
		function isMissingCoreField(issue) {
			return issue.capability.kind === "agent" && Boolean(CORE_PATH_KEYS[issue.path]) && (issue.code === "missing_required" || issue.code === "missing_credential");
		}
		function previewIssueMessage(issue) {
			if (standaloneBuilder && isMissingCoreField(issue)) return capabilityLabel(issue);
			return actionIssueMessage(issue, PREVIEW_REASON_SPECIFIC_KEYS, PREVIEW_PATH_SPECIFIC_KEYS, PREVIEW_SPECIFIC_ISSUE_KEYS);
		}
		function publishIssueMessage(issue) {
			return actionIssueMessage(issue, PUBLISH_REASON_SPECIFIC_KEYS, PUBLISH_PATH_SPECIFIC_KEYS, PUBLISH_SPECIFIC_ISSUE_KEYS);
		}
		function actionIssueMessage(issue, reasonSpecificKeys, pathSpecificKeys, specificIssueKeys) {
			if (skillWorkflowIdOfIssue(issue) && !issue.reason) return issueMessage(issue);
			const { kind, toolType } = issue.capability;
			if (kind === "humanReview") return issueMessage(issue);
			const pathKey = previewPathKey(issue);
			const key = (issue.reason ? reasonSpecificKeys[issue.reason] : void 0) ?? (pathKey ? pathSpecificKeys[pathKey] : void 0) ?? (kind === "tool" && toolType ? specificIssueKeys[`tool.${toolType}.${issue.code}`] : void 0) ?? specificIssueKeys[`${kind}.${issue.code}`];
			if (!key) return issueMessage(issue);
			return i18n.baseText(key, { interpolate: getAgentValidationIssueInterpolation(issue) });
		}
		const isPreview = computed(() => props.action === "preview");
		const details = computed(() => {
			const issues = isPreview.value ? props.issues.filter(isPreviewIssue) : props.issues;
			return [...new Set(issues.map((issue) => isPreview.value ? previewIssueMessage(issue) : publishIssueMessage(issue)))];
		});
		const visibleDetails = computed(() => details.value.slice(0, MAX_VISIBLE_DETAILS));
		const missingFields = computed(() => new Set(props.issues.filter(isMissingCoreField).map(capabilityLabel)));
		const visibleMissingFields = computed(() => visibleDetails.value.filter((detail) => missingFields.value.has(detail)));
		const visibleOtherIssues = computed(() => visibleDetails.value.filter((detail) => !missingFields.value.has(detail)));
		const hiddenDetailsCount = computed(() => Math.max(details.value.length - MAX_VISIBLE_DETAILS, 0));
		const overflowLabel = computed(() => hiddenDetailsCount.value > 0 ? i18n.baseText("agents.validationTooltip.more", { interpolate: { count: hiddenDetailsCount.value } }) : "");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), {
				"as-child": "",
				disabled: props.disabled,
				placement: props.placement,
				content: props.fallback,
				"content-class": _ctx.$style.tooltip
			}, {
				content: withCtx(() => [details.value.length > 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.content)
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, toDisplayString(props.fallback), 3), isPreview.value && unref(standaloneBuilder) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					visibleMissingFields.value.length > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", null, toDisplayString(unref(i18n).baseText("agents.validationTooltip.add")), 1), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.issueList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleMissingFields.value, (field) => {
						return openBlock(), createElementBlock("li", { key: field }, toDisplayString(field), 1);
					}), 128))], 2)], 64)) : createCommentVNode("", true),
					visibleOtherIssues.value.length > 0 ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("div", null, toDisplayString(unref(i18n).baseText("agents.validationTooltip.fix")), 1), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.issueList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleOtherIssues.value, (detail) => {
						return openBlock(), createElementBlock("li", { key: detail }, toDisplayString(detail), 1);
					}), 128))], 2)], 64)) : createCommentVNode("", true),
					hiddenDetailsCount.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_1, toDisplayString(overflowLabel.value), 1)) : createCommentVNode("", true)
				], 64)) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.previewDetails)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleDetails.value, (detail) => {
					return openBlock(), createElementBlock("div", { key: detail }, toDisplayString(detail), 1);
				}), 128)), hiddenDetailsCount.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_2, toDisplayString(overflowLabel.value), 1)) : createCommentVNode("", true)], 2))], 2)) : (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(props.fallback), 1))]),
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"disabled",
				"placement",
				"content",
				"content-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	tooltip: "_tooltip_74i0m_1",
	content: "_content_74i0m_7",
	heading: "_heading_74i0m_13",
	issueList: "_issueList_74i0m_17",
	previewDetails: "_previewDetails_74i0m_26"
} }]]);
export { OPEN_AGENT_PREVIEW_KEY as a, AGENT_SESSION_ASSISTANT_KEY as i, AGENT_BUILDER_STANDALONE_KEY as n, AGENT_CONFIG_WRITE_KEY as r, AgentValidationTooltip_default as t };
