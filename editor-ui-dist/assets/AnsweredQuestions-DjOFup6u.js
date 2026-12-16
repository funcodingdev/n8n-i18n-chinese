const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantConfirmationCard-CcrxZjIX.js","assets/vendor-CJkLxfgM.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-CZfoQdN6.js","assets/app-CZk_Lf68.css","assets/ApprovalAskReason-D3bp0n2u.js","assets/ApprovalAskReason-91rvoBEh.css","assets/InstanceAiWorkflowSetup-8owyZ8hq.js","assets/AgentPersonalisationIcon-B7M9pVBv.js","assets/AgentPersonalisationIcon-BBonwVeH.css","assets/toolDisplayName-C4a7uhhP.js","assets/CredentialsDropdown-Cn8hcp8q.js","assets/CredentialsDropdown-TDtMaTo5.css","assets/AgentCredentialSelect-6of7BCvC.js","assets/AgentCredentialSelect-FnlrPUIH.css","assets/useAgentProjectBreadcrumb-DXakN1gW.js","assets/agents.eventBus-BzeSoknp.js","assets/FreeAiCreditsCallout-YGqcXZ4Y.js","assets/useFreeAiCredits-BHFiXPUt.js","assets/AgentModal-DpIk8BoL.js","assets/AgentModal-Dy-m9bP6.css","assets/types-DA0zYLfN.js","assets/ToolCredentialPicker-UFOQsigx.js","assets/ToolCredentialPicker-BHbwUT90.css","assets/ToolIcon-BOvjD2kr.js","assets/ToolIcon-BjwIJ6B5.css","assets/AgentFormSettingRow-DaDNPXsu.js","assets/AgentFormSettingRow-nc9mU8xG.css","assets/useAgentConfirmationModal-D3u5yTr6.js","assets/mcpRegistryIcon-cQE0ay-Q.js","assets/useCredentialTypesLoad-CHHtDl48.js","assets/instanceAiMcp.store-ChdbDo28.js","assets/mcpRegistry.api-DF_JiEYl.js","assets/useMcpServerConnect-DsrvesZO.js","assets/useBrowserUseConnection-DEmJEDeD.js","assets/useExtensionDirectConnect-CGNVg5CC.js","assets/templatedAuth.utils-B5vYYyL2.js","assets/useInstanceAiCredentialHelp-BTyzrkPo.js","assets/useAgentAssistantCredentialHelp-BDrsD-Ks.js","assets/InstanceAiWorkflowSetup-Ci-GdFTn.css","assets/AssistantConfirmationCard-C4Bygo-I.css"])))=>i.map(i=>d[i]);
import { $d as createElementBlock, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Tf as renderList, Xd as createBaseVNode, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, if as defineAsyncComponent, io as stringType, kp as normalizeClass, to as objectType, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { DF as isRecord, Mv as TOOL_CALL_STATE, OA as instanceAiConfirmationSeveritySchema, SA as confirmationRequestPayloadSchema, fR as __vitePreload, gR as useI18n, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// src/features/ai/instanceAi/assistantAgent/assistantConfirmation.ts
init_runtime_core_esm_bundler();
/**
* Key of the n8n Assistant confirmation card. The Assistant suspends many tools
* with the same confirmation payload, so the card matches the payload shape,
* not the tool name.
*/
var ASSISTANT_CONFIRMATION_KEY = "assistant_confirmation";
/**
* Every Assistant tool suspends with these fields, and no other tool sends a
* `requestId`. `severity` is any string here, so a value that this editor does
* not know yet still renders the fallback card.
*/
var assistantSuspendSchema = objectType({
	requestId: stringType(),
	message: stringType(),
	severity: stringType()
}).passthrough();
var lenientConfirmationSchema = confirmationRequestPayloadSchema.partial().passthrough();
/**
* Parses a suspend payload as an Assistant confirmation. Returns `undefined`
* for the payloads of other tools, such as the generic approval, so they keep
* their own cards.
*/
function parseAssistantConfirmationInput(value) {
	const suspend = assistantSuspendSchema.safeParse(value);
	if (!suspend.success) return void 0;
	const payload = suspend.data;
	const { requestId, message } = payload;
	const parsed = lenientConfirmationSchema.safeParse(payload);
	if (parsed.success) return {
		...parsed.data,
		requestId,
		message
	};
	const severity = instanceAiConfirmationSeveritySchema.safeParse(payload.severity);
	const blocksAlwaysAllow = payload.targetApproval !== void 0 || payload.credentialDestination !== void 0;
	return {
		requestId,
		message,
		severity: severity.success && !blocksAlwaysAllow ? severity.data : "destructive",
		...typeof payload.toolName === "string" ? { toolName: payload.toolName } : {}
	};
}
function parseAssistantToolCall(toolCall) {
	const input = parseAssistantConfirmationInput(toolCall.suspendPayload);
	if (!input) return void 0;
	return {
		...input,
		toolName: input.toolName ?? toolCall.tool,
		args: input.args ?? (isRecord(toolCall.input) ? toolCall.input : {})
	};
}
/** The Assistant confirmation cards in the agents chat of the Assistant agent. */
var assistantConfirmationExtension = {
	key: ASSISTANT_CONFIRMATION_KEY,
	parse: parseAssistantToolCall,
	component: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantConfirmationCard-CcrxZjIX.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41]))),
	getProps: (input) => ({ input })
};
// src/features/ai/instanceAi/assistantAgent/assistantAnsweredQuestions.ts
init_runtime_core_esm_bundler();
/** The questions that a call asked the user, or `undefined` for every other call. */
function getAskedQuestions(toolCall) {
	const input = parseAssistantConfirmationInput(toolCall.suspendPayload);
	return input?.inputType === "questions" && input.questions?.length ? input.questions : void 0;
}
/**
* A call of the current Assistant chat in the shape of the Agents chat, so
* both chats render the same summary.
*/
function toAnsweredQuestionsToolCall(toolCall) {
	return {
		tool: toolCall.toolName,
		toolCallId: toolCall.toolCallId,
		state: TOOL_CALL_STATE.DONE,
		suspendPayload: toolCall.confirmation,
		output: toolCall.result
	};
}
/**
* Shows the questions and the answers of the user in place of the tool step,
* so the answers stay visible after the questions card closes.
*/
var assistantAnsweredQuestionsExtension = {
	key: "assistant_answered_questions",
	matchToolResult: (toolCall) => getAskedQuestions(toolCall) !== void 0,
	resultComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AnsweredQuestions-3tCac53J.js"), []))
};
// src/features/ai/instanceAi/components/AnsweredQuestions.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { key: 1 };
var AnsweredQuestions_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AnsweredQuestions",
	props: { toolCall: {} },
	setup(__props) {
		/**
		* AnsweredQuestions.vue
		*
		* Read-only display of answered questions. Shown inline in the timeline
		* after the user submits answers via the questions wizard.
		* Styled to match the AI builder's UserAnswersMessage.
		*/
		const props = __props;
		const i18n = useI18n();
		function getAnswers() {
			const questions = getAskedQuestions(props.toolCall) ?? [];
			const rawAnswers = props.toolCall.output?.answers ?? [];
			return questions.map((q) => {
				const a = rawAnswers.find((ans) => ans.questionId === q.id);
				if (!a || a.skipped) return {
					question: q.question,
					answer: "",
					skipped: true
				};
				const parts = [];
				if (Array.isArray(a.selectedOptions) && a.selectedOptions.length > 0) parts.push(a.selectedOptions.map((o) => o.split("\n")[0]).join(", "));
				if (typeof a.customText === "string" && a.customText.trim()) parts.push(a.customText.trim());
				return {
					question: q.question,
					answer: parts.join(" — ") || "",
					skipped: parts.length === 0
				};
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.wrapper) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.userBubble),
				"data-test-id": "instance-ai-answered-questions"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(getAnswers(), (item, idx) => {
				return openBlock(), createElementBlock("div", {
					key: idx,
					class: normalizeClass(_ctx.$style.answerItem)
				}, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.question) }, toDisplayString(item.question), 3), item.skipped ? (openBlock(), createElementBlock("span", {
					key: 0,
					class: normalizeClass(_ctx.$style.skipped)
				}, toDisplayString(unref(i18n).baseText("aiAssistant.builder.planMode.answers.skipped")), 3)) : (openBlock(), createElementBlock("span", _hoisted_1, toDisplayString(item.answer), 1))], 2);
			}), 128))], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_19v8r_1",
	userBubble: "_userBubble_19v8r_7",
	answerItem: "_answerItem_19v8r_19",
	question: "_question_19v8r_28",
	skipped: "_skipped_19v8r_33"
} }]]);
export { assistantConfirmationExtension as i, assistantAnsweredQuestionsExtension as n, toAnsweredQuestionsToolCall as r, AnsweredQuestions_default as t };
