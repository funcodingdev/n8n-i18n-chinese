import { $d as createElementBlock, Cf as openBlock, Ef as renderSlot, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, df as inject, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { ZL as N8nTooltip_default, gR as useI18n, iR as N8nButton_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
import { t as AGENT_BUILDER_STANDALONE_KEY } from "./agentBuilderInjectionKeys-HXKfwQkS.js";
import { l as skillWorkflowIdOfIssue, n as resolveAgentValidationIssueMessageKey, s as isWarningIssue, t as getAgentValidationIssueInterpolation } from "./agentValidationIssueMessages-CdkE3Tvw.js";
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
		issues: { default: () => [] }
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
// src/features/agents/components/AgentTestButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentTestButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentTestButton",
	props: {
		isRunnable: { type: Boolean },
		isPreviewOpen: {
			type: Boolean,
			default: false
		},
		disabledReason: {},
		iconOnly: {
			type: Boolean,
			default: false
		},
		variant: { default: "outline" },
		validationIssues: { default: () => [] },
		testId: { default: void 0 }
	},
	emits: ["open-preview", "close-preview"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const isDisabled = computed(() => !props.isPreviewOpen && (!props.isRunnable || Boolean(props.disabledReason)));
		const label = computed(() => props.isPreviewOpen ? i18n.baseText("agents.builder.preview.close.ariaLabel") : i18n.baseText("agents.builder.preview.button"));
		const disabledTooltip = computed(() => props.disabledReason ?? i18n.baseText("agents.builder.preview.disabledTooltip"));
		function onClick() {
			if (props.isPreviewOpen) {
				emit("close-preview");
				return;
			}
			if (!isDisabled.value) emit("open-preview");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentValidationTooltip_default, {
				disabled: !isDisabled.value && !props.iconOnly,
				fallback: isDisabled.value ? disabledTooltip.value : label.value,
				action: "preview",
				issues: isDisabled.value && !props.disabledReason ? props.validationIssues : []
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: props.iconOnly ? "outline" : props.variant,
					size: "medium",
					icon: "flask-conical",
					label: props.iconOnly ? void 0 : label.value,
					"aria-label": label.value,
					"icon-only": props.iconOnly,
					"aria-pressed": props.iconOnly ? props.isPreviewOpen : void 0,
					"data-state": props.iconOnly ? props.isPreviewOpen ? "on" : "off" : void 0,
					class: normalizeClass({ [_ctx.$style.pressed]: props.iconOnly && props.isPreviewOpen }),
					disabled: isDisabled.value,
					"focusable-when-disabled": "",
					"data-testid": props.testId,
					onClick
				}, null, 8, [
					"variant",
					"label",
					"aria-label",
					"icon-only",
					"aria-pressed",
					"data-state",
					"class",
					"disabled",
					"data-testid"
				])]),
				_: 1
			}, 8, [
				"disabled",
				"fallback",
				"issues"
			]);
		};
	}
}), [["__cssModules", { "$style": { pressed: "_pressed_1fa8e_1" } }]]);
export { AgentValidationTooltip_default as n, AgentTestButton_default as t };
