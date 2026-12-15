const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantConfirmationCard-DN7zAGks.js","assets/vendor-BmMVt6si.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-l3tm443v.js","assets/app-ajnBujq1.css","assets/ApprovalAskReason-OJXRZqX5.js","assets/ApprovalAskReason-91rvoBEh.css","assets/InstanceAiWorkflowSetup-C7MeLH9v.js","assets/AgentPersonalisationIcon-DQeNDI42.js","assets/AgentPersonalisationIcon-BBonwVeH.css","assets/toolDisplayName-BYzfs7iz.js","assets/CredentialsDropdown-hjj0xqQu.js","assets/CredentialsDropdown-TDtMaTo5.css","assets/AgentCredentialSelect-C2FCV7EN.js","assets/AgentCredentialSelect-FnlrPUIH.css","assets/useAgentProjectBreadcrumb-BcY9rQhR.js","assets/agents.eventBus-Ig4GPNkR.js","assets/FreeAiCreditsCallout-B5ridnIG.js","assets/useFreeAiCredits-gKsVlImQ.js","assets/AgentModal-jfC0OY9z.js","assets/AgentModal-Dy-m9bP6.css","assets/ToolCredentialPicker-DBLeOyHN.js","assets/ToolCredentialPicker-BHbwUT90.css","assets/ToolIcon-DamDwmEg.js","assets/ToolIcon-BjwIJ6B5.css","assets/AgentFormSettingRow-wjYb3Wsf.js","assets/AgentFormSettingRow-nc9mU8xG.css","assets/useAgentConfirmationModal-Dn4Wrg1b.js","assets/mcpRegistryIcon-cQE0ay-Q.js","assets/useCredentialTypesLoad-DUmNt7XK.js","assets/instanceAiMcp.store-DWtSKApG.js","assets/mcpRegistry.api-owhByrbG.js","assets/useMcpServerConnect-DH5i0UQg.js","assets/useBrowserUseConnection-DfwvoOmU.js","assets/useExtensionDirectConnect-Byc0Dnk7.js","assets/templatedAuth.utils-C3uEjckI.js","assets/useInstanceAiCredentialHelp-DycmXguc.js","assets/useAgentAssistantCredentialHelp-BD9xK2Vj.js","assets/InstanceAiWorkflowSetup-Ci-GdFTn.css","assets/AssistantConfirmationCard-C4Bygo-I.css"])))=>i.map(i=>d[i]);
import { Hd as defineAsyncComponent, Jd as init_runtime_core_esm_bundler, Ka as stringType, Kf as unref, Ld as createElementBlock, Pd as createBaseVNode, Ua as objectType, Ud as defineComponent, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, O_ as TOOL_CALL_STATE, QN as isRecord, fk as instanceAiConfirmationSeveritySchema, jI as __vitePreload, ok as confirmationRequestPayloadSchema } from "./app-l3tm443v.js";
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
	component: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantConfirmationCard-DN7zAGks.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40]))),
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
	resultComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AnsweredQuestions-WeHYCSuH.js"), []))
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
