const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantConfirmationCard-BLNI0qHz.js","assets/vendor-DVQduz7e.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-f9PnIkQ4.js","assets/app-uqjmYx4Y.css","assets/ApprovalAskReason-DSO1NbzX.js","assets/ApprovalAskReason-91rvoBEh.css","assets/InstanceAiWorkflowSetup-odpRVEMb.js","assets/AgentPersonalisationIcon-BtIBxPKW.js","assets/AgentPersonalisationIcon-BBonwVeH.css","assets/toolDisplayName-CWePeLQD.js","assets/CredentialsDropdown-CfIp1cLx.js","assets/CredentialsDropdown-CuhaSkOH.css","assets/AgentCredentialSelect-BOifxoRy.js","assets/AgentCredentialSelect-FnlrPUIH.css","assets/useAgentProjectBreadcrumb-CzHmITQK.js","assets/agents.eventBus-q87E0068.js","assets/FreeAiCreditsCallout-C4J5jhsl.js","assets/useFreeAiCredits-BTgctCGj.js","assets/AgentModal-nrTqIxPC.js","assets/AgentModal-CN4djkDy.css","assets/types-DA0zYLfN.js","assets/ToolCredentialPicker-Dm4eb5ut.js","assets/ToolCredentialPicker-BHbwUT90.css","assets/ToolIcon-DNkTo2cT.js","assets/ToolIcon-BjwIJ6B5.css","assets/AgentFormSettingRow-BUoc8fJF.js","assets/AgentFormSettingRow-nc9mU8xG.css","assets/useAgentConfirmationModal-ahxdcqUU.js","assets/mcpRegistryIcon-cQE0ay-Q.js","assets/useCredentialTypesLoad-DkftkKeW.js","assets/templatedAuth.utils-BjMHdWHn.js","assets/instanceAiMcp.store-CMmPl-1R.js","assets/mcpRegistry.api-DdNj78eP.js","assets/useMcpServerConnect-COucLkQi.js","assets/useBrowserUseConnection-C9lB2XW0.js","assets/useExtensionDirectConnect-CVvVVErG.js","assets/useInstanceAiCredentialHelp-CKU8EwQj.js","assets/useAgentAssistantCredentialHelp-CGhGodh7.js","assets/InstanceAiWorkflowSetup-z0P3WTFD.css","assets/AssistantConfirmationCard-C4Bygo-I.css"])))=>i.map(i=>d[i]);
import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, df as defineAsyncComponent, ff as defineComponent, hp as unref, io as object, lo as string, of as createElementBlock, rf as createBaseVNode } from "./vendor-DVQduz7e.js";
import { OI as isRecord, _z as __vitePreload, fz as _plugin_vue_export_helper_default, hj as confirmationRequestPayloadSchema, hy as TOOL_CALL_STATE, xj as instanceAiConfirmationSeveritySchema, xz as useI18n } from "./app-f9PnIkQ4.js";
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
var assistantSuspendSchema = object({
	requestId: string(),
	message: string(),
	severity: string()
}).loose();
var lenientConfirmationSchema = confirmationRequestPayloadSchema.partial().loose();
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
	component: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantConfirmationCard-BLNI0qHz.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41]))),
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
	resultComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AnsweredQuestions-nk8MMRrs.js"), []))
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
