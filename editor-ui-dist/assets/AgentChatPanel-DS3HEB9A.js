import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $l as CollapsibleTrigger_default, Af as openBlock, Bd as Transition, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, If as resolveDynamicComponent, Ip as normalizeClass, Iu as createReusableTemplate, Kf as withCtx, Ku as useDocumentVisibility, Lp as normalizeProps, Mf as renderList, Nf as renderSlot, Of as onUnmounted, Pf as resolveComponent, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vf as useSlots, Vp as toDisplayString, Vu as unrefElement, Wf as watch, Wo as useRouter, Yi as require_isEqual, Zd as withModifiers, _a as objectType, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ap as readonly, bf as mergeModels, da as booleanType, dp as toRef, fd as useSessionStorage, ff as defineComponent, ga as numberType, ha as literalType, hp as unref, if as createBlock, ip as reactive, jd as useIntervalFn, jf as provide, lf as createTextVNode, lp as shallowRef, ma as enumType, mf as guardReactiveProps, nf as computed, o as draggableComponent, of as createElementBlock, op as ref, pa as discriminatedUnionType, pp as toValue, rf as createBaseVNode, rp as onScopeDispose, sf as createSlots, tp as isRef, tu as CollapsibleRoot_default, ua as arrayType, ud as useResizeObserver, uf as createVNode, up as toRaw, vf as inject, wf as onBeforeUnmount, xf as mergeProps, ya as stringType, zf as useId } from "./vendor-DVQduz7e.js";
import { $s as getAgentTaskCancellation, AL as N8nMarkdown_default, CA as AGENT_PREVIEW_EDIT_HREF, CD as useToast, DC as scrubSecretsInText, DI as VisuallyHidden_default, Eg as useRestrictionContact, Es as clearTestChatMessages, GI as AiActivityStepChevron_default, HI as AiActivityStepResultSection_default, HL as N8nHoverCard_default, KI as AiActivityStepButton_default, Kj as AGENT_SAFE_TESTING_FLAG, Ko as resolveFileMimeType, Lc as removeAgentQueuedMessage, ND as useRootStore, NN as sha256, NR as useDeviceSupport, OI as isRecord, RI as N8nScrollArea_default, Rc as reorderAgentQueuedMessage, Rd as usePushConnectionStore, SC as usePostHog, Sg as getViolationVerdict, Si as useClipboard, Ss as agentChatBaseUrl, Td as useAgentTelemetry, Ts as cancelAgentChatRun, UI as AiActivityStepGroup_default, VI as AiActivityStep_default, Vj as N8N_CHAT_ACTION_TOOL_NAME, WI as AnimatedCollapsibleContent_default, WR as chatTokensToPlainText, Wc as steerAgentQueuedMessage, Wo as convertFileToBinaryData, Ws as getAgentChatQueue, XL as N8nOption_default, XR as ChatActions_default, Xc as updateAgentQueuedMessage, Xk as AGENT_CHAT_ERROR_CODES, Xs as getAgentPlan, YL as N8nSelect_default, YR as splitChatTokens, Yj as AGENT_CHAT_DATA_ATTACHMENT_ACCEPT, ZL as N8nLink_default, Zk as WAIT_TOOL_NAME, _I as RadioGroupItem_default, aA as acceptedMimeTypesFromCapabilities, aN as SUB_AGENT_TASK_DIFFICULTIES, ar as convertToDisplayDate, by as AGENT_SESSION_DETAIL_VIEW, cz as N8nIconButton_default, dL as ChatMessage_default, dh as useNodeTypesStore, dy as CHAT_MESSAGE_ROLE, dz as N8nIcon_default, ez as AttachmentGroup_default, fL as N8nChatToken_default, fy as CHAT_MESSAGE_STATUS, fz as _plugin_vue_export_helper_default, gI as RadioGroup_default, hA as emptyChildTrace, hc as getSessionFiles, hy as TOOL_CALL_STATE, lz as N8nButton_default, mA as applyForwardedChildChunk, nD as AGENT_SUMMARY_WAIT_TIMEOUT, nz as N8nTooltip_default, oc as getChatAttachmentUrl, ps as isFileAcceptedByAccept, py as HOST_EVENT_PLACEMENT, qh as getGeneratedToolVariantBase, qj as toolCallSimulationSchema, qk as APPROVAL_TOOL_NAME, rg as ContactAdminModal_default, rj as AI_GATEWAY_MANAGED_TAG, sA as getProviderAttachmentCapabilities, s_ as useCredentialsStore, sc as getChatMessages, sz as N8nText_default, t_ as SCOPE_LABEL_KEY, tc as getAgentTestRunTools, tz as Attachment_default, uD as TIME, uL as N8nChatScrollArea_default, uz as N8nSpinner_default, vN as isDraftIntegration, ws as cancelAgentChatExecution, xg as getRestrictionMessage, xz as useI18n, yR as N8nCallout_default, yc as getTestChatMessages, zc as resetAgentTestRun, zj as AGENT_SANDBOX_FILES_FLAG } from "./app-B14ub3uy.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-DX35kRME.js";
import { t as LowBalanceChatCard_default } from "./LowBalanceChatCard-BotwIg--.js";
import { t as useLowBalanceChatNudge } from "./useLowBalanceChatNudge-Dd1oqUse.js";
import { r as resolveAgentTestLink, t as ChatMarkdown_default } from "./ChatMarkdown-3vZKf-22.js";
import { i as resolveToolNameForDisplay, r as isCompactToolName } from "./toolDisplayName-zU8RURir.js";
import { n as useSkillWorkflowToolNames } from "./useSkillWorkflowToolNames-DdExQLld.js";
import { n as AGENT_BUILDER_STANDALONE_KEY, t as AgentValidationTooltip_default } from "./AgentValidationTooltip-knRIWQ5j.js";
import { t as AgentModal_default } from "./AgentModal-BCJQRxTE.js";
import { a as ChatInputBase_default, i as useAttachmentPreviews, r as chatResourceTokenIcon } from "./ChatHistoryDropdownTrigger-CMFvFTTe.js";
import { A as SUB_AGENT_DIFFICULTY_I18N_KEY, C as readStreamedToolCatalogTarget, D as isToolInputValidationError, E as parseToolPolicyRefusal, F as parseDelegateOutput, I as resolveSubAgentIdForDisplay, L as resolveSubAgentName, M as getDelegateDifficultySummary, N as isDelegateSubAgentTool, O as settleRejectedToolInputs, P as isFailedDelegateOutput, R as isAwaitingCard, S as upsertMessageInteractive, T as isPolicyRefusedToolOutput, _ as isApprovalSuspendInput, a as guardrailStopType, b as rebuildInteractiveFromHistory, c as parseModelGuardrailStop, d as createStoppedMessage, f as findOpenInteractive, g as getMessageInteractives, h as getMessageInteractive, i as guardrailStopLabelKey, j as formatDelegateError, k as summariseToolCall, l as applyOpenSuspensions, m as findTailSteerableInteractive, o as parseGuardrailStop, p as findTailOpenInteractive, t as BACKGROUND_JOB_STATUS_LABEL_KEYS, u as convertDbMessages, v as isStoppedMessage, w as resolveToolCatalogCall, x as setMessageInteractives, y as parseApprovalInput } from "./background-job-labels-COz3HIBC.js";
import { t as addReplyAttachments } from "./replyFiles-BgnjsTsJ.js";
import { a as AgentChatGuardrailStopCallout_default, c as budgetNoticeCodesForField, d as isBudgetStopCode, i as createChatLinkSafetyPlugin, n as useAgentBackgroundJobs, o as useSubAgentNames, r as AgentBudgetNoticeCard_default, s as useAgentExecutionUpdates, t as ToolApprovalCard_default } from "./ToolApprovalCard-DdnkZj2r.js";
import { i as AGENT_CHAT_MARKDOWN_HOST_KEY, n as AgentChatMessageAttachments_default, o as AGENT_TOOL_STEP_LABEL_KEY, r as AGENT_ATTACHMENT_URL_KEY, t as getToolOutputAttachments } from "./tool-output-files-7bRSUZGj.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-LvykmvN6.js";
import { n as isTableToolCall, r as ToolResultTable_default, t as extractTableRows } from "./toolResultTable-dWYAW-lz.js";
import { n as isCodeToolCall, t as extractToolCallCode } from "./toolResultCode-DxnGODkB.js";
import { t as require_omit } from "./omit-CFWcQW6k.js";
import { c as sanitizeDiagnosticText, n as useChatDividerTimestamp, s as renderAssistantDraft, t as isSameLocalDay } from "./relative-time-CQHGqX-d.js";
import { t as hasAgentUnpublishedChanges } from "./agentPublication-DlB0Lzb_.js";
// src/features/agents/composables/useAgentSandboxFilesFlag.ts
init_runtime_core_esm_bundler();
/**
* Instance flag for the sandbox files of project agents. Mirrors the backend
* `AgentSandboxFilesService.isEnabled` check: only an explicit `true` enables it.
*/
function useAgentSandboxFilesFlag() {
	const posthog = usePostHog();
	return computed(() => posthog.isFeatureEnabled(AGENT_SANDBOX_FILES_FLAG));
}
// src/features/agents/utils/errors.ts
var import_isEqual = /* @__PURE__ */ __toESM(require_isEqual(), 1);
var EMPTY_MODEL_RESPONSE_ERROR = "The model finished without returning an answer. Try again or use another model.";
var MODEL_STREAM_STALL_ERROR = /^The model stream stalled: no data received for \d+ seconds\. This is usually a transient connection issue — please try again\.$/;
/** Live errors and saved history carry the server's error text without a retry code. */
function isRetryableChatError(message) {
	return message?.role === CHAT_MESSAGE_ROLE.ASSISTANT && message.status === CHAT_MESSAGE_STATUS.ERROR && (EMPTY_MODEL_RESPONSE_ERROR === message.content || MODEL_STREAM_STALL_ERROR.test(message.content));
}
/** True for a `ResponseError`-shaped 404, as the agent REST endpoints throw it. */
function isNotFoundError(error) {
	return typeof error === "object" && error !== null && "httpStatusCode" in error && error.httpStatusCode === 404;
}
// src/features/ai/shared/composables/useScrollButtonBesideHeader.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function hasVisibleItemBefore(element) {
	for (let item = element.previousElementSibling; item; item = item.previousElementSibling) if (item.getBoundingClientRect().height > 0) return true;
	return false;
}
/**
* Puts the scroll-to-bottom button of `N8nChatScrollArea` on the same line as a
* header row above the composer, so the header does not need a row of its own.
* The button stays centered, and moves right only as far as it must to clear
* the header in a narrow chat. When the header is the first item above the
* composer, the messages fade out at its bottom, so they show behind the header
* and the button, as they do behind the button in other chats. Items above the
* header have no background, so the messages must fade out above them.
*
* Bind the result as the style of the scroll area.
*/
function useScrollButtonBesideHeader(scrollArea, header) {
	const position = ref(null);
	function measure() {
		const area = unrefElement(scrollArea);
		const row = toValue(header);
		if (!area || !row) {
			position.value = null;
			return;
		}
		const areaRect = area.getBoundingClientRect();
		const rowRect = row.getBoundingClientRect();
		const reservedEnd = getComputedStyle(area).getPropertyValue("--n8n-chat-scroll-area--x-offset--end");
		position.value = {
			bottom: areaRect.bottom - rowRect.bottom,
			height: rowRect.height,
			end: rowRect.right - areaRect.left,
			reservedEnd: Number.parseFloat(reservedEnd) || 0,
			contentAbove: hasVisibleItemBefore(row)
		};
	}
	useResizeObserver(computed(() => [
		unrefElement(scrollArea),
		toValue(header),
		toValue(header)?.parentElement
	]), measure);
	return computed(() => {
		if (!position.value) return void 0;
		const { bottom, height, end, reservedEnd, contentAbove } = position.value;
		return {
			"--n8n-chat-scroll-area--y-offset": `calc(${bottom + height / 2}px - var(--height--md) / 2 - var(--spacing--xs))`,
			"--n8n-chat-scroll-area--x-offset--start": `max(0px, calc(2 * (${end}px + var(--spacing--xs) + var(--height--md) / 2) - 100% + ${reservedEnd}px))`,
			...contentAbove ? {} : { "--n8n-chat-scroll-area--fade-end": `${bottom}px` }
		};
	});
}
// src/features/ai/shared/components/ChatCollapsibleContainer.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$15 = ["data-expanded"];
var _hoisted_2$6 = [
	"aria-expanded",
	"aria-label",
	"aria-controls",
	"disabled"
];
var _hoisted_3$5 = ["id", "inert"];
var ChatCollapsibleContainer_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatCollapsibleContainer",
	props: {
		expanded: { type: Boolean },
		collapsible: {
			type: Boolean,
			default: true
		},
		disabled: {
			type: Boolean,
			default: false
		},
		label: {}
	},
	emits: ["update:expanded"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const contentId = useId();
		const isOpen = computed(() => !props.collapsible || props.expanded);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.outerContainer) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.container),
				"data-expanded": __props.collapsible && __props.expanded
			}, [__props.collapsible ? (openBlock(), createElementBlock("button", {
				key: 0,
				type: "button",
				class: normalizeClass([_ctx.$style.toggle, { [_ctx.$style.toggleExpanded]: isOpen.value }]),
				"aria-expanded": isOpen.value,
				"aria-label": __props.label,
				"aria-controls": unref(contentId),
				disabled: __props.disabled,
				onClick: _cache[0] || (_cache[0] = ($event) => emit("update:expanded", !__props.expanded))
			}, [renderSlot(_ctx.$slots, "header", {}, () => [createTextVNode(toDisplayString(__props.label), 1)]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.trailing) }, [renderSlot(_ctx.$slots, "header-trailing"), createVNode(unref(N8nIcon_default), {
				icon: isOpen.value ? "chevron-up" : "chevron-down",
				size: "small",
				color: "text-light",
				"aria-hidden": "true"
			}, null, 8, ["icon"])], 2)], 10, _hoisted_2$6)) : createCommentVNode("", true), createBaseVNode("div", {
				id: unref(contentId),
				class: normalizeClass([_ctx.$style.content, {
					[_ctx.$style.contentOpen]: isOpen.value,
					[_ctx.$style.contentStatic]: !__props.collapsible
				}]),
				inert: !isOpen.value
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.contentInner) }, [renderSlot(_ctx.$slots, "default")], 2)], 10, _hoisted_3$5)], 10, _hoisted_1$15)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	outerContainer: "_outerContainer_pne4q_450",
	container: "_container_pne4q_457",
	toggle: "_toggle_pne4q_482",
	toggleExpanded: "_toggleExpanded_pne4q_504",
	trailing: "_trailing_pne4q_508",
	content: "_content_pne4q_517",
	contentOpen: "_contentOpen_pne4q_530",
	contentStatic: "_contentStatic_pne4q_534",
	contentInner: "_contentInner_pne4q_539",
	shimmer: "_shimmer_pne4q_1",
	spin: "_spin_pne4q_1",
	"skeleton-pulse": "_skeleton-pulse_pne4q_1",
	opacityPulse: "_opacityPulse_pne4q_1",
	popoverIn: "_popoverIn_pne4q_1",
	fadeIn: "_fadeIn_pne4q_1",
	collapsibleSlideDown: "_collapsibleSlideDown_pne4q_1",
	collapsibleSlideUp: "_collapsibleSlideUp_pne4q_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_pne4q_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_pne4q_1",
	blurSwapIn: "_blurSwapIn_pne4q_1",
	blurSwapOut: "_blurSwapOut_pne4q_1",
	pulse: "_pulse_pne4q_1",
	pulseGlow: "_pulseGlow_pne4q_1",
	pulseGlowDelayed: "_pulseGlowDelayed_pne4q_1",
	fade: "_fade_pne4q_1",
	fadeInUp: "_fadeInUp_pne4q_1",
	fadeInDown: "_fadeInDown_pne4q_1",
	fadeInLeft: "_fadeInLeft_pne4q_1",
	fadeInRight: "_fadeInRight_pne4q_1",
	fadeOut: "_fadeOut_pne4q_1",
	fadeOutDown: "_fadeOutDown_pne4q_1",
	fadeOutUp: "_fadeOutUp_pne4q_1",
	fadeOutLeft: "_fadeOutLeft_pne4q_1",
	fadeOutRight: "_fadeOutRight_pne4q_1",
	ping: "_ping_pne4q_1",
	blinkBackground: "_blinkBackground_pne4q_1",
	typingBlink: "_typingBlink_pne4q_1"
} }]]);
// src/features/ai/shared/components/ChatMessageQueue.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$14 = ["data-queue-id"];
var _hoisted_2$5 = ["title"];
var _hoisted_3$4 = ["aria-label"];
var _hoisted_4$3 = ["aria-label", "tabindex"];
var ChatMessageQueue_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatMessageQueue",
	props: {
		displayedItems: {},
		expanded: { type: Boolean },
		isReordering: { type: Boolean },
		canEdit: { type: Boolean },
		steerAction: {},
		canSteer: { type: Boolean },
		canDragQueueItem: { type: Function },
		isQueueItemBusy: { type: Function },
		canDropQueueItem: { type: Function }
	},
	emits: [
		"update:expanded",
		"drag-start",
		"drag-end",
		"steer",
		"edit",
		"remove"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const locale = useI18n();
		const expanded = computed({
			get: () => props.expanded,
			set: (value) => emit("update:expanded", value)
		});
		let keyboardHandle;
		function onQueueHandleKeydown(event, index) {
			if (props.isReordering || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
			event.preventDefault();
			event.stopPropagation();
			const futureIndex = index + (event.key === "ArrowUp" ? -1 : 1);
			if (!props.canDragQueueItem(index) || !props.displayedItems[futureIndex] || !props.canDropQueueItem({ draggedContext: {
				index,
				futureIndex
			} })) return;
			if (event.currentTarget instanceof HTMLButtonElement) keyboardHandle = event.currentTarget;
			emit("drag-start");
			emit("drag-end", {
				oldIndex: index,
				newIndex: futureIndex
			});
		}
		watch(() => props.isReordering, async (isReordering) => {
			if (isReordering || !keyboardHandle) return;
			await nextTick();
			keyboardHandle?.focus();
			keyboardHandle = void 0;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.messageQueueEntrance) }, [createVNode(ChatCollapsibleContainer_default, {
				expanded: expanded.value,
				"onUpdate:expanded": _cache[2] || (_cache[2] = ($event) => expanded.value = $event),
				collapsible: __props.displayedItems.length > 1,
				disabled: __props.isReordering,
				label: unref(locale).baseText("chat.messageQueue.title", {
					adjustToNumber: __props.displayedItems.length,
					interpolate: { count: __props.displayedItems.length }
				}),
				class: normalizeClass(_ctx.$style.messageQueue),
				"data-testid": "chat-message-queue"
			}, {
				header: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "list-end",
					size: "medium",
					color: "text-light",
					"aria-hidden": "true"
				}), createVNode(unref(N8nText_default), {
					bold: "",
					step: "xs",
					class: normalizeClass({ [_ctx.$style.queueLabelPending]: !expanded.value })
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("chat.messageQueue.title", {
						adjustToNumber: __props.displayedItems.length,
						interpolate: { count: __props.displayedItems.length }
					})), 1)]),
					_: 1
				}, 8, ["class"])]),
				default: withCtx(() => [createVNode(unref(N8nScrollArea_default), {
					"as-child": "",
					type: "hover",
					"edge-fade": "y",
					"max-height": "calc(var(--height--lg) * 5)",
					class: normalizeClass(_ctx.$style.queueScrollArea)
				}, {
					default: withCtx(() => [createVNode(unref(draggableComponent), {
						"model-value": __props.displayedItems,
						"item-key": "id",
						tag: "ul",
						class: normalizeClass([_ctx.$style.backgroundJobList, _ctx.$style.queueList]),
						handle: `.${_ctx.$style.queueDragHandle}:not(:disabled)`,
						disabled: __props.isReordering,
						move: __props.canDropQueueItem,
						"ghost-class": _ctx.$style.queueGhost,
						"drag-class": _ctx.$style.queueDragging,
						onStart: _cache[0] || (_cache[0] = ($event) => emit("drag-start")),
						onEnd: _cache[1] || (_cache[1] = ($event) => emit("drag-end", $event))
					}, {
						item: withCtx(({ element: item, index }) => [createBaseVNode("li", {
							"data-queue-id": item.id,
							"data-testid": "chat-queued-message"
						}, [
							__props.displayedItems.length > 1 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
								key: 0,
								content: unref(locale).baseText("chat.messageQueue.reorderTooltip"),
								disabled: !__props.canDragQueueItem(index),
								placement: "top"
							}, {
								default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
									icon: "grip-vertical",
									variant: "ghost",
									"icon-size": "medium",
									size: "xsmall",
									class: normalizeClass(_ctx.$style.queueDragHandle),
									disabled: !__props.canDragQueueItem(index),
									"aria-label": unref(locale).baseText("chat.messageQueue.reorder", { interpolate: {
										position: index + 1,
										count: __props.displayedItems.length
									} }),
									"aria-keyshortcuts": "ArrowUp ArrowDown",
									"data-testid": "chat-queue-drag-handle",
									onKeydown: ($event) => onQueueHandleKeydown($event, index)
								}, null, 8, [
									"class",
									"disabled",
									"aria-label",
									"onKeydown"
								])]),
								_: 2
							}, 1032, ["content", "disabled"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 1,
								icon: "list-end",
								size: "medium",
								color: "text-light",
								"aria-hidden": "true",
								class: normalizeClass(_ctx.$style.queueIcon)
							}, null, 8, ["class"])),
							createBaseVNode("div", {
								class: normalizeClass(_ctx.$style.queuePreview),
								title: unref(chatTokensToPlainText)(item.message)
							}, [item.message ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								bold: "",
								step: "xs",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(chatTokensToPlainText)(item.message)), 1)]),
								_: 2
							}, 1024)) : createCommentVNode("", true)], 10, _hoisted_2$5),
							item.attachmentNames?.length ? (openBlock(), createBlock(unref(N8nHoverCard_default), {
								key: 2,
								side: "top"
							}, {
								trigger: withCtx(() => [createBaseVNode("span", {
									class: normalizeClass(_ctx.$style.queueIndicator),
									"aria-label": item.attachmentNames?.join(", "),
									role: "img",
									tabindex: "0"
								}, [createVNode(unref(N8nIcon_default), {
									icon: "paperclip",
									size: "small",
									color: "text-light"
								})], 10, _hoisted_3$4)]),
								content: withCtx(() => [createBaseVNode("ul", { class: normalizeClass(_ctx.$style.queueAttachmentList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(item.attachmentNames, (fileName, index) => {
									return openBlock(), createElementBlock("li", { key: index }, [createVNode(unref(N8nText_default), { size: "small" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(fileName), 1)]),
										_: 2
									}, 1024)]);
								}), 128))], 2)]),
								_: 2
							}, 1024)) : createCommentVNode("", true),
							createVNode(unref(N8nTooltip_default), {
								content: item.notice,
								disabled: !item.notice,
								placement: "top",
								"as-child": ""
							}, {
								default: withCtx(() => [createBaseVNode("div", {
									class: normalizeClass([_ctx.$style.queueActions, { [_ctx.$style.queueActionsWithNotice]: item.notice }]),
									"aria-label": item.notice,
									tabindex: item.notice ? 0 : void 0,
									role: "group"
								}, [
									__props.steerAction && !item.notice ? (openBlock(), createBlock(unref(N8nTooltip_default), {
										key: 0,
										content: __props.steerAction.tooltip,
										disabled: !__props.canSteer || __props.isQueueItemBusy(item),
										placement: "left"
									}, {
										default: withCtx(() => [createVNode(unref(N8nButton_default), {
											variant: "ghost",
											size: "xsmall",
											icon: __props.steerAction.icon,
											"icon-size": "medium",
											disabled: !__props.canSteer || __props.isQueueItemBusy(item),
											"aria-label": __props.steerAction.label,
											onClick: ($event) => emit("steer", item.id)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(__props.steerAction.label), 1)]),
											_: 1
										}, 8, [
											"icon",
											"disabled",
											"aria-label",
											"onClick"
										])]),
										_: 2
									}, 1032, ["content", "disabled"])) : createCommentVNode("", true),
									createVNode(unref(N8nTooltip_default), {
										content: unref(locale).baseText("generic.edit"),
										disabled: !__props.canEdit || __props.isQueueItemBusy(item),
										placement: "left"
									}, {
										default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
											icon: "pencil",
											variant: "ghost",
											size: "xsmall",
											"icon-size": "medium",
											disabled: !__props.canEdit || __props.isQueueItemBusy(item),
											"aria-label": unref(locale).baseText("generic.edit"),
											onClick: ($event) => emit("edit", item.id)
										}, null, 8, [
											"disabled",
											"aria-label",
											"onClick"
										])]),
										_: 2
									}, 1032, ["content", "disabled"]),
									createVNode(unref(N8nTooltip_default), {
										content: unref(locale).baseText("generic.delete"),
										disabled: __props.isQueueItemBusy(item),
										placement: "left"
									}, {
										default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
											icon: "trash-2",
											variant: "ghost",
											size: "xsmall",
											"icon-size": "medium",
											disabled: __props.isQueueItemBusy(item),
											"aria-label": unref(locale).baseText("generic.delete"),
											onClick: ($event) => emit("remove", item.id)
										}, null, 8, [
											"disabled",
											"aria-label",
											"onClick"
										])]),
										_: 2
									}, 1032, ["content", "disabled"])
								], 10, _hoisted_4$3)]),
								_: 2
							}, 1032, ["content", "disabled"])
						], 8, _hoisted_1$14)]),
						_: 1
					}, 8, [
						"model-value",
						"class",
						"handle",
						"disabled",
						"move",
						"ghost-class",
						"drag-class"
					])]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, [
				"expanded",
				"collapsible",
				"disabled",
				"label",
				"class"
			])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	messageQueueEntrance: "_messageQueueEntrance_1l61r_450",
	fadeInUp: "_fadeInUp_1l61r_1",
	queueScrollArea: "_queueScrollArea_1l61r_459",
	backgroundJobList: "_backgroundJobList_1l61r_464",
	queueIcon: "_queueIcon_1l61r_486",
	queueLabelPending: "_queueLabelPending_1l61r_490",
	shimmer: "_shimmer_1l61r_1",
	queueActions: "_queueActions_1l61r_507",
	queueDragHandle: "_queueDragHandle_1l61r_518",
	queueGhost: "_queueGhost_1l61r_532",
	queueDragging: "_queueDragging_1l61r_536",
	queueActionsWithNotice: "_queueActionsWithNotice_1l61r_542",
	queueIndicator: "_queueIndicator_1l61r_546",
	queueAttachmentList: "_queueAttachmentList_1l61r_552",
	queuePreview: "_queuePreview_1l61r_559",
	spin: "_spin_1l61r_1",
	"skeleton-pulse": "_skeleton-pulse_1l61r_1",
	opacityPulse: "_opacityPulse_1l61r_1",
	popoverIn: "_popoverIn_1l61r_1",
	fadeIn: "_fadeIn_1l61r_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1l61r_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1l61r_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1l61r_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1l61r_1",
	blurSwapIn: "_blurSwapIn_1l61r_1",
	blurSwapOut: "_blurSwapOut_1l61r_1",
	pulse: "_pulse_1l61r_1",
	pulseGlow: "_pulseGlow_1l61r_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1l61r_1",
	fade: "_fade_1l61r_1",
	fadeInDown: "_fadeInDown_1l61r_1",
	fadeInLeft: "_fadeInLeft_1l61r_1",
	fadeInRight: "_fadeInRight_1l61r_1",
	fadeOut: "_fadeOut_1l61r_1",
	fadeOutDown: "_fadeOutDown_1l61r_1",
	fadeOutUp: "_fadeOutUp_1l61r_1",
	fadeOutLeft: "_fadeOutLeft_1l61r_1",
	fadeOutRight: "_fadeOutRight_1l61r_1",
	ping: "_ping_1l61r_1",
	blinkBackground: "_blinkBackground_1l61r_1",
	typingBlink: "_typingBlink_1l61r_1"
} }]]);
// src/features/ai/shared/agentsChat/thinking.ts
function getMessageThinkingSegments(message) {
	if (message.thinkingSegments?.length) return message.thinkingSegments.filter((segment) => segment.content.trim().length > 0);
	if (!message.thinking?.trim()) return [];
	return [{
		id: `${message.id}:reasoning`,
		content: message.thinking
	}];
}
function getThinkingDurationSec(segments) {
	let startTime;
	let endTime;
	for (const segment of segments) {
		if (segment.startTime !== void 0) startTime = startTime === void 0 ? segment.startTime : Math.min(startTime, segment.startTime);
		if (segment.endTime !== void 0) endTime = endTime === void 0 ? segment.endTime : Math.max(endTime, segment.endTime);
	}
	if (startTime === void 0 || endTime === void 0 || endTime < startTime) return void 0;
	return Math.max(1, Math.round((endTime - startTime) / 1e3));
}
// src/features/agents/composables/useAgentChatStream.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
var STOP_ACCEPTANCE_TIMEOUT_MS = 30 * TIME.SECOND;
/** Turns in one page of a thread's history. */
var HISTORY_PAGE_SIZE = 20;
var MAX_WAITING_STREAMS = 2;
var MAX_START_VALIDATION_ATTEMPTS = 3;
function getApprovalDecision(value) {
	if (!isRecord(value) || typeof value.approved !== "boolean") return void 0;
	return value.approved;
}
function warningKey(warning) {
	return JSON.stringify([
		warning.code ?? "",
		warning.server ?? "",
		warning.message
	]);
}
function useAgentChatStream(params) {
	const rootStore = useRootStore();
	const extensions = params.interactionExtensions ?? [];
	const locale = useI18n();
	const { showError } = useToast();
	const channel = params.channel ?? ref("chat");
	/**
	* What the current channel supports. n8n Chat has no single default thread
	* to fall back to like the builder's test chat — `previewHistory` gates
	* that fallback.
	*/
	const capabilities = computed(() => ({
		previewHistory: channel.value === "chat",
		/** Only the builder chat has a session detail view to link a background job's trace to. */
		traceLinks: channel.value === "chat"
	}));
	const messages = ref([]);
	const isStreamOpen = ref(false);
	const isSubmitting = ref(false);
	const queuedMessages = ref([]);
	const removingQueueIds = ref(/* @__PURE__ */ new Set());
	const steeringQueueIds = ref(/* @__PURE__ */ new Set());
	const isReorderingQueue = ref(false);
	const consumedQueueIds = /* @__PURE__ */ new Set();
	/**
	* The first send of a new session shows its message before the run starts, so the
	* chat does not flash empty. The run takes the message over, or the send removes it.
	*/
	const earlySend = shallowRef();
	const indexOfMessage = (message) => messages.value.findIndex((item) => toRaw(item) === toRaw(message));
	const steerableExecutionId = ref(null);
	const streams = /* @__PURE__ */ new Map();
	/**
	* Budget notices attached by streams that already ended, bucketed by the
	* target (project, agent, session) that produced them, then keyed by
	* execution id (or message id before `done`). The history read that
	* follows `done` consumes its own target's bucket once; a later refresh
	* must not reinsert a stop card and block Send again, and a refresh for
	* another target must not inherit it.
	*/
	const pendingBudgetNotices = /* @__PURE__ */ new Map();
	/**
	* Model-guardrail stops from streams that just ended, bucketed by target,
	* then keyed by execution id (or message id before `done`). History stores
	* the code on the turn, so a refresh carries only this bucket. It must not
	* copy a stop from an older turn that the newest page no longer holds.
	*/
	const pendingGuardrailStops = /* @__PURE__ */ new Map();
	let queueVersion = 0;
	let submissionVersion = 0;
	const activeExecutionId = ref(null);
	const acceptedSessionId = ref();
	const isRecovering = ref(false);
	const isStreaming = computed(() => isStreamOpen.value || activeExecutionId.value !== null || isRecovering.value);
	const isCancelling = ref(false);
	const canSteer = computed(() => !!steerableExecutionId.value && steerableExecutionId.value === activeExecutionId.value && !isCancelling.value && !isLoadingHistory.value && !findTailOpenInteractive(messages.value));
	let stopTargetId;
	const abortController = ref(null);
	const streamSettlements = /* @__PURE__ */ new WeakMap();
	const historyLoaded = ref(false);
	const isLoadingHistory = ref(false);
	/** Cursor of the next older page of the thread. `null` when no older turns exist. */
	const olderMessagesCursor = ref(null);
	/** The task that this session tests. A schedule test runs once and takes no further messages. */
	const sessionTestTaskId = ref();
	/** Whether `messages` starts with turns from older pages, which a refresh must keep. */
	let hasLoadedOlderPages = false;
	/** Stops a second load of the same page while one runs. */
	let isLoadingOlderMessages = false;
	const hasOlderMessages = computed(() => olderMessagesCursor.value !== null);
	const pushStore = usePushConnectionStore();
	const visibility = useDocumentVisibility();
	let disposed = false;
	let historyVersion = 0;
	let streamVersion = 0;
	let ownershipVersion = 0;
	let refreshAfterStream = false;
	let retryCount = 0;
	let retryTimer;
	let stopAcceptanceTimer;
	let acknowledgedSessionId;
	const targetKey = () => JSON.stringify([
		params.projectId.value,
		params.agentId.value,
		params.continueSessionId?.value
	]);
	function acknowledgeSessionCreation(sessionId = params.continueSessionId?.value) {
		if (!sessionId || params.newSession?.value !== true || sessionId !== params.continueSessionId?.value || sessionId === acknowledgedSessionId) return;
		acknowledgedSessionId = sessionId;
		params.onSessionCreated?.(sessionId);
	}
	/** The server creates a client-minted session with its first message. Before that, any read gets a 404. */
	function isUncreatedNewSession() {
		const sessionId = params.continueSessionId?.value;
		return params.newSession?.value === true && !!sessionId && sessionId !== acknowledgedSessionId;
	}
	/**
	* Set when the backend rejects the stream because the agent itself is
	* misconfigured (missing instructions / model / credential). Cleared when the
	* next execution starts so users can retry without a manual dismiss.
	*/
	const fatalError = ref(null);
	/**
	* Non-fatal warnings emitted during a run (e.g. an MCP server that failed to
	* connect, so its tools were skipped). The run continues; these are shown to
	* the user as a warning callout. Visible warnings clear when the next execution starts;
	* explicitly dismissed warnings stay hidden for this composable instance.
	*/
	const warnings = ref([]);
	const dismissedWarningKeys = /* @__PURE__ */ new Set();
	const modelCheckStage = ref(null);
	const messagingState = computed(() => {
		if (modelCheckStage.value === "input") return "checkingInput";
		if (modelCheckStage.value === "output") return "checkingOutput";
		if (!isStreaming.value && !earlySend.value) return "idle";
		const lastMsg = messages.value[messages.value.length - 1];
		if (!lastMsg || lastMsg.role === CHAT_MESSAGE_ROLE.USER) return "waitingFirstChunk";
		return "receiving";
	});
	async function refreshHistory({ clearOnNotFound = false, silent = false } = {}) {
		if (disposed) return false;
		const continueId = params.continueSessionId?.value ?? acceptedSessionId.value;
		const target = targetKey();
		const version = ++historyVersion;
		const streamAtStart = streamVersion;
		const isCurrent = () => !disposed && target === targetKey() && version === historyVersion;
		try {
			let dbMessages;
			let openSuspensions = [];
			let runningExecutionId;
			let nextCursor = null;
			let testTaskId;
			if (continueId) {
				const envelope = await getChatMessages(rootStore.restApiContext, params.projectId.value, params.agentId.value, continueId, channel.value, { limit: HISTORY_PAGE_SIZE });
				dbMessages = envelope.messages;
				openSuspensions = envelope.openSuspensions;
				runningExecutionId = envelope.activeExecutionId;
				nextCursor = envelope.nextCursor ?? null;
				testTaskId = envelope.testTaskId;
			} else if (!capabilities.value.previewHistory) {
				dbMessages = [];
				runningExecutionId = null;
			} else {
				const envelope = await getTestChatMessages(rootStore.restApiContext, params.projectId.value, params.agentId.value);
				dbMessages = envelope.messages;
				openSuspensions = envelope.openSuspensions;
				runningExecutionId = envelope.activeExecutionId;
			}
			if (!isCurrent()) return false;
			if (continueId) acknowledgeSessionCreation(continueId);
			if (testTaskId) sessionTestTaskId.value = testTaskId;
			retryCount = 0;
			clearTimeout(retryTimer);
			if (!isStreamOpen.value && streamAtStart === streamVersion) {
				const history = restoreGuardrailStops(restoreBudgetNotices(restoreGuardrailNotices(applyOpenSuspensions(convertDbMessages(dbMessages, extensions), openSuspensions, extensions))));
				const early = earlySend.value?.message;
				const hasRun = history.some((message) => message.role === CHAT_MESSAGE_ROLE.USER);
				const newestPage = early && !hasRun ? [...history, early] : history;
				const olderTurns = hasLoadedOlderPages ? turnsBefore(newestPage) : void 0;
				if (olderTurns) messages.value = [...olderTurns, ...newestPage];
				else {
					messages.value = newestPage;
					olderMessagesCursor.value = nextCursor;
					hasLoadedOlderPages = false;
				}
				if (hasRun) earlySend.value = void 0;
				isRecovering.value = false;
				if (runningExecutionId !== void 0) activeExecutionId.value = runningExecutionId;
				if (isCancelling.value) reconcileStop();
			} else if (isStreamOpen.value) refreshAfterStream = true;
			else refreshHistoryFromPush();
			return true;
		} catch (error) {
			if (!isCurrent()) return false;
			if (error?.httpStatusCode === 404) {
				if (!isStreamOpen.value && streamAtStart === streamVersion && !activeExecutionId.value) {
					isRecovering.value = false;
					isCancelling.value = false;
				}
				if (clearOnNotFound && !activeExecutionId.value && !isStreamOpen.value && streamAtStart === streamVersion) {
					messages.value = [];
					resetOlderMessages();
				}
				return clearOnNotFound;
			} else if (!silent) showError(error, locale.baseText("agents.chat.loadHistory.error"));
			if (retryCount < 2) {
				clearTimeout(retryTimer);
				retryTimer = setTimeout(() => refreshHistoryFromPush(), TIME.SECOND * 2 ** retryCount++);
			}
			return false;
		}
	}
	/**
	* The loaded messages of the turns before `newestPage`. `undefined` when the
	* loaded messages and the page have no turn in common, so that a gap could
	* exist between them.
	*/
	function turnsBefore(newestPage) {
		const pageExecutionIds = new Set(newestPage.map((message) => message.executionId));
		const firstShared = messages.value.findIndex((message) => message.executionId !== void 0 && pageExecutionIds.has(message.executionId));
		return firstShared === -1 ? void 0 : messages.value.slice(0, firstShared);
	}
	/**
	* The chat messages of a response that holds older turns. Open suspensions
	* belong to the newest turn, so these turns settle their tool calls.
	*/
	function toOlderMessages(envelope) {
		return applyOpenSuspensions(convertDbMessages(envelope.messages, extensions), [], extensions);
	}
	function resetOlderMessages() {
		olderMessagesCursor.value = null;
		hasLoadedOlderPages = false;
		isLoadingOlderMessages = false;
	}
	/**
	* Load the next older page of the thread and add it before the loaded
	* messages. Rejects when the request fails, so the caller can offer a retry.
	*/
	async function loadOlderMessages() {
		const cursor = olderMessagesCursor.value;
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (cursor === null || !threadId || disposed || isLoadingOlderMessages) return;
		const target = targetKey();
		const isCurrent = () => !disposed && target === targetKey() && olderMessagesCursor.value === cursor;
		isLoadingOlderMessages = true;
		try {
			const envelope = await getChatMessages(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, channel.value, {
				limit: HISTORY_PAGE_SIZE,
				cursor
			});
			if (!isCurrent()) return;
			const loadedIds = new Set(messages.value.map((message) => message.id));
			const older = toOlderMessages(envelope).filter((message) => !loadedIds.has(message.id));
			const wasLoadingHistory = isLoadingHistory.value;
			isLoadingHistory.value = true;
			messages.value = [...older, ...messages.value];
			settleRejectedToolInputs(messages.value);
			isLoadingHistory.value = wasLoadingHistory;
			olderMessagesCursor.value = envelope.nextCursor ?? null;
			hasLoadedOlderPages = true;
		} finally {
			if (target === targetKey()) isLoadingOlderMessages = false;
		}
	}
	/**
	* Every message of the thread, also the older turns that are not loaded.
	* Fetches the whole thread only when older turns exist. Leaves `messages`
	* as it is.
	*/
	async function getFullHistory() {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (olderMessagesCursor.value === null || !threadId) return messages.value;
		const thread = toOlderMessages(await getChatMessages(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, channel.value));
		const loadedExecutionIds = new Set(messages.value.map((message) => message.executionId));
		const firstLoaded = thread.findIndex((message) => message.executionId !== void 0 && loadedExecutionIds.has(message.executionId));
		return firstLoaded === -1 ? thread : [...thread.slice(0, firstLoaded), ...messages.value];
	}
	async function loadHistory() {
		if (historyLoaded.value) return;
		if (isUncreatedNewSession()) {
			historyLoaded.value = true;
			params.onHistoryLoaded?.(0);
			return;
		}
		isLoadingHistory.value = true;
		isRecovering.value = true;
		const queue = refreshQueue();
		const loaded = await refreshHistory({ clearOnNotFound: true });
		await queue;
		historyLoaded.value = true;
		isLoadingHistory.value = false;
		if (loaded && (messages.value.length > 0 || !isStreaming.value)) params.onHistoryLoaded?.(messages.value.length);
	}
	const refreshHistoryFromPush = useAgentExecutionUpdates({
		projectId: params.projectId,
		agentId: params.agentId,
		...params.continueSessionId ? { threadId: params.continueSessionId } : {}
	}, async () => {
		await refreshQueue();
		if (isStreamOpen.value) {
			refreshAfterStream = true;
			return;
		}
		await refreshHistory({ silent: true });
	}, () => {
		historyVersion++;
		retryCount = 0;
		clearTimeout(retryTimer);
	});
	async function refreshQueue() {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (!threadId || disposed) return;
		const target = targetKey();
		const version = ++queueVersion;
		try {
			const result = await getAgentChatQueue(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, channel.value);
			if (!disposed && target === targetKey() && version === queueVersion) {
				queuedMessages.value = result.items.filter((item) => !consumedQueueIds.has(item.id) && item.id !== earlySend.value?.queueId);
				steerableExecutionId.value = result.steerableExecutionId ?? null;
			}
		} catch {}
	}
	async function updateQueuedMessage(queueId, message) {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (!threadId || disposed) return "failed";
		const target = targetKey();
		try {
			await updateAgentQueuedMessage(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, queueId, { message }, channel.value);
			if (disposed || target !== targetKey()) return "failed";
			queueVersion++;
			queuedMessages.value = queuedMessages.value.map((item) => item.id === queueId ? {
				...item,
				message: message.trim()
			} : item);
			return "updated";
		} catch (error) {
			if (disposed || target !== targetKey()) return "failed";
			const status = isRecord(error) ? error.httpStatusCode : void 0;
			if (status === 404 || status === 409) return "unavailable";
			showError(error, locale.baseText("agents.chat.queue.editError"));
			return "failed";
		} finally {
			if (!disposed && target === targetKey()) refreshHistoryFromPush();
		}
	}
	async function reorderQueuedMessage(queueId, targetQueueId, expectedQueueIds) {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (!threadId || disposed || isReorderingQueue.value) return;
		const target = targetKey();
		isReorderingQueue.value = true;
		try {
			await reorderAgentQueuedMessage(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, queueId, {
				targetQueueId,
				expectedQueueIds
			}, channel.value);
		} catch (error) {
			if (!disposed && target === targetKey()) {
				const status = isRecord(error) ? error.httpStatusCode : void 0;
				const key = status === 404 || status === 409 ? "agents.chat.queue.reorderUnavailable" : "agents.chat.queue.reorderError";
				showError(error, locale.baseText(key));
			}
		} finally {
			if (!disposed && target === targetKey()) {
				await refreshQueue();
				if (!disposed && target === targetKey()) isReorderingQueue.value = false;
			}
		}
	}
	async function steerQueuedMessage(queueId) {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		const executionId = steerableExecutionId.value;
		if (!threadId || !executionId || !canSteer.value || steeringQueueIds.value.has(queueId)) return;
		const target = targetKey();
		steeringQueueIds.value.add(queueId);
		try {
			await steerAgentQueuedMessage(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, queueId, { executionId }, channel.value);
			if (disposed || target !== targetKey()) return;
			queuedMessages.value = queuedMessages.value.map((item) => item.id === queueId ? {
				...item,
				steeringExecutionId: executionId
			} : item);
		} catch (error) {
			if (!disposed && target === targetKey()) showError(error, locale.baseText("agents.chat.queue.steerError"));
		} finally {
			if (!disposed && target === targetKey()) {
				queueVersion++;
				await refreshQueue();
				steeringQueueIds.value.delete(queueId);
			}
		}
	}
	async function removeQueuedMessage(queueId) {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (!threadId || removingQueueIds.value.has(queueId)) return "failed";
		const target = targetKey();
		removingQueueIds.value.add(queueId);
		try {
			await removeAgentQueuedMessage(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, queueId, channel.value);
			if (disposed || target !== targetKey()) return "failed";
			queueVersion++;
			queuedMessages.value = queuedMessages.value.filter((item) => item.id !== queueId);
			for (const [controller, session] of streams) if (session.queueId === queueId && !session.executionId) controller.abort();
			return "removed";
		} catch (error) {
			if (!disposed && target === targetKey()) showError(error, locale.baseText("agents.chat.queue.removeError"));
			return "failed";
		} finally {
			if (target === targetKey()) {
				removingQueueIds.value.delete(queueId);
				refreshHistoryFromPush();
			}
		}
	}
	const removeQueueListener = pushStore.addEventListener((event) => {
		if (event.type === "agentMessageQueueUpdated" && event.data.projectId === params.projectId.value && event.data.agentId === params.agentId.value && event.data.threadId === (params.continueSessionId?.value ?? acceptedSessionId.value)) {
			queueVersion++;
			refreshHistoryFromPush();
		}
	});
	function refresh() {
		retryCount = 0;
		clearTimeout(retryTimer);
		if (isUncreatedNewSession()) {
			isRecovering.value = false;
			return;
		}
		refreshHistoryFromPush();
	}
	watch([activeExecutionId, abortController], () => {
		ownershipVersion++;
	}, { flush: "sync" });
	watch(() => pushStore.isConnected, (connected) => {
		if (connected) refresh();
	});
	watch(visibility, (value) => {
		if (value === "visible") refresh();
	});
	watch(targetKey, () => {
		detachStream();
		messages.value = [];
		resetOlderMessages();
		earlySend.value = void 0;
		queuedMessages.value = [];
		removingQueueIds.value.clear();
		steeringQueueIds.value.clear();
		isReorderingQueue.value = false;
		consumedQueueIds.clear();
		steerableExecutionId.value = null;
		queueVersion++;
		activeExecutionId.value = null;
		acceptedSessionId.value = void 0;
		sessionTestTaskId.value = void 0;
		isRecovering.value = true;
		isCancelling.value = false;
		stopTargetId = void 0;
		historyVersion++;
		streamVersion++;
		refresh();
	});
	onScopeDispose(() => {
		disposed = true;
		removeQueueListener();
		detachStream();
		clearTimeout(retryTimer);
	});
	async function clearHistory() {
		try {
			await clearTestChatMessages(rootStore.restApiContext, params.projectId.value, params.agentId.value);
			messages.value = [];
			resetOlderMessages();
		} catch (error) {
			showError(error, locale.baseText("agents.chat.clearHistory.error"));
		}
	}
	/**
	* Lazily mint a ChatMessage when the next text/reasoning/tool event needs
	* one. The id is FE-issued (used as a v-for key) — the wire format no
	* longer carries a server-minted messageId.
	*/
	function ensureCurrent(session) {
		if (session.current) return session.current;
		const msg = reactive({
			id: crypto.randomUUID(),
			role: "assistant",
			content: "",
			toolCalls: [],
			status: CHAT_MESSAGE_STATUS.STREAMING,
			executionId: session.executionId,
			...session.stopReport ? { stopReport: true } : {}
		});
		messages.value.push(msg);
		session.current = msg;
		session.minted.add(msg);
		return msg;
	}
	/** Owner-aware notice identity: same code and same budget owner. */
	function sameBudgetNotice(a, b) {
		return a.code === b.code && a.agentId === b.agentId;
	}
	function attachBudgetNotice(session, code, agentId) {
		const msg = ensureCurrent(session);
		const notices = msg.budgetNotices ?? [];
		const matchesNotice = (notice) => sameBudgetNotice(notice, {
			code,
			agentId
		});
		if (notices.some(matchesNotice)) return;
		msg.budgetNotices = [...notices, {
			id: crypto.randomUUID(),
			code,
			...agentId !== void 0 ? { agentId } : {}
		}];
		const key = session.executionId ?? msg.id;
		let forTarget = pendingBudgetNotices.get(session.target);
		if (!forTarget) {
			forTarget = /* @__PURE__ */ new Map();
			pendingBudgetNotices.set(session.target, forTarget);
		}
		const entry = forTarget.get(key) ?? {
			notices: [],
			source: msg
		};
		if (!entry.notices.some(matchesNotice)) entry.notices.push({
			id: crypto.randomUUID(),
			code,
			...agentId !== void 0 ? { agentId } : {}
		});
		forTarget.set(key, entry);
	}
	/**
	* The last assistant message of the running turn: the cursor, or else the
	* last assistant message after the most recent user message. Undefined when
	* the turn has no assistant message yet.
	*/
	function findLastAssistantOfTurn(session) {
		if (session.current) return session.current;
		for (let index = messages.value.length - 1; index >= 0; index--) {
			const message = messages.value[index];
			if (message.role === CHAT_MESSAGE_ROLE.USER) return void 0;
			if (message.role === CHAT_MESSAGE_ROLE.ASSISTANT) return message;
		}
	}
	function attachGuardrailNotice(session, code, reason) {
		const msg = findLastAssistantOfTurn(session) ?? ensureCurrent(session);
		const notices = msg.guardrailNotices ?? [];
		if (notices.some((notice) => notice.code === code && notice.reason === reason)) return;
		msg.guardrailNotices = [...notices, {
			id: crypto.randomUUID(),
			code,
			reason
		}];
	}
	/**
	* Review-failed callouts are live-stream only, like budget cards, and a
	* history read replaces the transcript. Carry them from the messages being
	* replaced onto the persisted message of the same execution. A callout whose
	* turn has no persisted assistant message yet is dropped.
	*/
	function restoreGuardrailNotices(next) {
		const byExecution = /* @__PURE__ */ new Map();
		for (const message of messages.value) {
			if (!message.guardrailNotices?.length || message.executionId === void 0) continue;
			const merged = byExecution.get(message.executionId) ?? [];
			for (const notice of message.guardrailNotices) if (!merged.some((item) => item.code === notice.code && item.reason === notice.reason)) merged.push(notice);
			byExecution.set(message.executionId, merged);
		}
		if (byExecution.size === 0) return next;
		const restored = next.map((message) => ({ ...message }));
		for (let index = restored.length - 1; index >= 0; index--) {
			const message = restored[index];
			if (message.role !== CHAT_MESSAGE_ROLE.ASSISTANT || message.executionId === void 0) continue;
			const notices = byExecution.get(message.executionId);
			if (!notices) continue;
			message.guardrailNotices = notices;
			byExecution.delete(message.executionId);
		}
		return restored;
	}
	/**
	* Budget cards are live-stream only: the stream attaches them to the
	* minted bubble, and every history read replaces the transcript wholesale.
	* Carry them forward from the messages being replaced — plus the bucket of
	* the streams that just ended — so a trailing refresh cannot wipe a card
	* nobody dismissed. Only an explicit clear (cap raised) drops them. A stop
	* before any assistant text has no persisted message to land on.
	*/
	function restoreBudgetNotices(next) {
		const pending = /* @__PURE__ */ new Map();
		const sources = /* @__PURE__ */ new Map();
		const collect = (key, notices, source) => {
			const merged = pending.get(key) ?? [];
			for (const notice of notices) if (!merged.some((item) => sameBudgetNotice(item, notice))) merged.push(notice);
			pending.set(key, merged);
			if (!sources.has(key)) sources.set(key, source);
		};
		for (const message of messages.value) if (message.budgetNotices?.length) collect(message.executionId ?? message.id, message.budgetNotices, message);
		const forTarget = pendingBudgetNotices.get(targetKey());
		if (forTarget) {
			pendingBudgetNotices.delete(targetKey());
			for (const [key, entry] of forTarget) collect(key, entry.notices, entry.source);
		}
		if (pending.size === 0) return next;
		const restored = next.map((message) => ({ ...message }));
		for (let index = restored.length - 1; index >= 0; index--) {
			const message = restored[index];
			if (message.role !== CHAT_MESSAGE_ROLE.ASSISTANT || message.executionId === void 0) continue;
			const notices = pending.get(message.executionId);
			if (!notices) continue;
			message.budgetNotices = notices;
			pending.delete(message.executionId);
		}
		for (const [key, notices] of pending) {
			const source = sources.get(key);
			if (!source) continue;
			const anchor = source.executionId === void 0 ? -1 : restored.findLastIndex((message) => message.executionId === source.executionId);
			restored.splice(anchor === -1 ? restored.length : anchor + 1, 0, {
				...source,
				budgetNotices: notices
			});
		}
		return restored;
	}
	/**
	* Record a model-guardrail stop from the live stream. The next history
	* read for this target consumes it.
	*/
	function rememberGuardrailStop(session, message, code) {
		const key = session.executionId ?? message.id;
		let forTarget = pendingGuardrailStops.get(session.target);
		if (!forTarget) {
			forTarget = /* @__PURE__ */ new Map();
			pendingGuardrailStops.set(session.target, forTarget);
		}
		forTarget.set(key, {
			code,
			source: message
		});
	}
	/**
	* A model-guardrail stop is attached to the live bubble, then history
	* replaces the transcript. Carry that live code onto the replacement turn,
	* or keep the live bubble when the turn persisted no assistant text yet.
	* A code already on the replacement (from history) wins. Stops that history
	* already returned stay on their own turns. This read does not copy them.
	*/
	function restoreGuardrailStops(next) {
		const forTarget = pendingGuardrailStops.get(targetKey());
		if (!forTarget || forTarget.size === 0) return next;
		pendingGuardrailStops.delete(targetKey());
		const pending = new Map(forTarget);
		const restored = next.map((message) => ({ ...message }));
		for (let index = restored.length - 1; index >= 0; index--) {
			const message = restored[index];
			if (message.role !== CHAT_MESSAGE_ROLE.ASSISTANT || message.executionId === void 0) continue;
			const entry = pending.get(message.executionId);
			if (!entry) continue;
			if (!message.guardrailStopCode) message.guardrailStopCode = entry.code;
			pending.delete(message.executionId);
		}
		for (const entry of pending.values()) {
			const source = entry.source;
			const anchor = source.executionId === void 0 ? -1 : restored.findLastIndex((message) => message.executionId === source.executionId);
			restored.splice(anchor === -1 ? restored.length : anchor + 1, 0, {
				...source,
				guardrailStopCode: entry.code
			});
		}
		return restored;
	}
	/**
	* Drops the given notice codes from the live messages AND from the current
	* target's pending bucket. Both copies must go: the bucket is consumed by
	* the next history refresh and would otherwise re-attach a notice already
	* cleared from the messages. Other codes stay buffered so that refresh
	* still restores them; buckets of other targets are untouched.
	*/
	function clearBudgetNotices(codes) {
		messages.value = messages.value.map((message) => {
			if (!message.budgetNotices?.some((notice) => codes.has(notice.code))) return message;
			return {
				...message,
				budgetNotices: message.budgetNotices.filter((notice) => !codes.has(notice.code))
			};
		});
		const forTarget = pendingBudgetNotices.get(targetKey());
		if (!forTarget) return;
		for (const [key, entry] of forTarget) {
			const kept = entry.notices.filter((notice) => !codes.has(notice.code));
			if (kept.length === entry.notices.length) continue;
			if (kept.length === 0) forTarget.delete(key);
			else forTarget.set(key, {
				...entry,
				notices: kept
			});
		}
		if (forTarget.size === 0) pendingBudgetNotices.delete(targetKey());
	}
	function ensureReasoningSegment(session, id) {
		const existing = session.openReasoning.get(id);
		if (existing) return existing;
		const msg = ensureCurrent(session);
		const segment = reactive({
			id,
			content: "",
			startTime: session.reasoningStartedAt.get(id) ?? Date.now()
		});
		msg.thinkingSegments = [...msg.thinkingSegments ?? [], segment];
		session.openReasoning.set(id, segment);
		return segment;
	}
	function settleReasoning(session, id, endTime = Date.now()) {
		const segment = session.openReasoning.get(id);
		if (segment) segment.endTime = endTime;
		session.openReasoning.delete(id);
		session.reasoningStartedAt.delete(id);
	}
	function settleOpenReasoning(session) {
		const endTime = Date.now();
		for (const id of session.openReasoning.keys()) settleReasoning(session, id, endTime);
		session.reasoningStartedAt.clear();
	}
	/**
	* Find a ToolCall by its `toolCallId`, walking from the latest ChatMessage
	* backwards. Tool results / execution-start events arrive in fresh LLM
	* iterations after the tool-call message has been closed by `finish-step`,
	* so we cannot rely on the cursor — only the natural id.
	*/
	function nameStreamedToolCatalogCall(session, toolCallId, delta) {
		const found = findToolCallById(toolCallId);
		if (!found) return;
		const prefixes = session.toolCatalogInputPrefixes;
		const prefix = (prefixes.get(toolCallId) ?? "") + delta;
		const target = readStreamedToolCatalogTarget(found.tc.tool, prefix);
		if (target === void 0) {
			prefixes.set(toolCallId, prefix);
			return;
		}
		prefixes.delete(toolCallId);
		if (target) found.tc.tool = target;
	}
	function findToolCallById(toolCallId) {
		for (let i = messages.value.length - 1; i >= 0; i--) {
			const m = messages.value[i];
			const found = m.toolCalls?.find((t) => t.toolCallId === toolCallId);
			if (found) return {
				msg: m,
				tc: found
			};
		}
		return null;
	}
	function findOpenSuspension() {
		const interactive = findTailOpenInteractive(messages.value) ?? findOpenInteractive(messages.value);
		if (interactive?.runId) return {
			runId: interactive.runId,
			toolCallId: interactive.toolCallId
		};
		for (const message of messages.value) {
			const toolCall = message.toolCalls?.find((tc) => tc.state === TOOL_CALL_STATE.SUSPENDED && tc.runId);
			if (toolCall?.runId) return {
				runId: toolCall.runId,
				toolCallId: toolCall.toolCallId
			};
		}
	}
	function markMessageSuccessIfSettled(msg) {
		if (msg.status !== CHAT_MESSAGE_STATUS.AWAITING_USER && msg.status !== CHAT_MESSAGE_STATUS.STREAMING) return;
		if (!getMessageInteractives(msg).some((payload) => payload.resolvedAt === void 0) && !msg.toolCalls?.some(isToolCallInFlight)) msg.status = CHAT_MESSAGE_STATUS.SUCCESS;
	}
	function isToolCallInFlight(toolCall) {
		return toolCall.state === TOOL_CALL_STATE.PENDING || toolCall.state === TOOL_CALL_STATE.RUNNING || toolCall.state === TOOL_CALL_STATE.SUSPENDED;
	}
	function markRunCancelled(runId) {
		for (const message of messages.value) {
			if (!message.toolCalls?.some((toolCall) => toolCall.runId === runId)) continue;
			let changed = false;
			for (const toolCall of message.toolCalls ?? []) {
				if (toolCall.runId !== runId && !isToolCallInFlight(toolCall)) continue;
				markToolCallCancelled(message, toolCall);
				changed = true;
			}
			if (changed) markMessageSuccessIfSettled(message);
		}
	}
	function markToolCallCancelled(message, toolCall) {
		toolCall.state = TOOL_CALL_STATE.CANCELLED;
		toolCall.canceled = true;
		const interactive = getMessageInteractive(message, toolCall.toolCallId);
		if (interactive) upsertMessageInteractive(message, {
			...interactive,
			resolvedAt: Date.now(),
			cancelled: true
		});
	}
	/**
	* Replace the payload of the keyed host event that a message of this turn
	* already has. Returns false when the turn has no such event.
	*/
	function replaceKeyedHostEvent(session, event) {
		for (const msg of session.minted) {
			const index = msg.hostEvents?.findIndex((existing) => existing.name === event.name && existing.key === event.key) ?? -1;
			if (index === -1 || !msg.hostEvents) continue;
			msg.hostEvents = msg.hostEvents.map((existing, i) => i === index ? {
				...existing,
				payload: event.payload
			} : existing);
			return true;
		}
		return false;
	}
	function holdsOnlyHostEvents(msg) {
		return !!msg.hostEvents?.length && !msg.content && (msg.toolCalls?.length ?? 0) === 0 && getMessageThinkingSegments(msg).length === 0 && !msg.budgetNotices?.length && !msg.guardrailNotices?.length;
	}
	function dropOrphanMintedBubbles(session) {
		for (const msg of session.minted) if (!msg.stopReport && !msg.content && (msg.toolCalls?.length ?? 0) === 0 && getMessageThinkingSegments(msg).length === 0 && !msg.hostEvents?.length) {
			messages.value = messages.value.filter((m) => m !== msg);
			session.minted.delete(msg);
		}
	}
	function markInFlightStateFailed(session) {
		for (const msg of session.minted) {
			if (msg.status === CHAT_MESSAGE_STATUS.STREAMING || msg.status === CHAT_MESSAGE_STATUS.AWAITING_USER) msg.status = CHAT_MESSAGE_STATUS.ERROR;
			for (const toolCall of msg.toolCalls ?? []) if (isToolCallInFlight(toolCall)) toolCall.state = TOOL_CALL_STATE.ERROR;
			setMessageInteractives(msg, getMessageInteractives(msg).filter((interactive) => interactive.resolvedAt !== void 0));
		}
		settleRejectedToolInputs(messages.value);
	}
	/**
	* Settle tool calls left `pending`/`running` after the stream ended (their
	* terminal events never arrived). Used by `stopGenerating` to recover the
	* desync where the chat is idle and responsive but tool steps keep pulsing.
	* Suspended tools are left untouched — they have a `runId` and are still
	* resolvable through the normal resume/cancel flow.
	*/
	function settleStaleInFlightToolCalls() {
		for (const message of messages.value) {
			let changed = false;
			for (const toolCall of message.toolCalls ?? []) if (toolCall.state === TOOL_CALL_STATE.PENDING || toolCall.state === TOOL_CALL_STATE.RUNNING) {
				toolCall.state = TOOL_CALL_STATE.CANCELLED;
				toolCall.canceled = true;
				changed = true;
			}
			if (changed) markMessageSuccessIfSettled(message);
		}
	}
	function applySteeredMessage(event, session) {
		if (event.executionId !== session.executionId || consumedQueueIds.has(event.queueId)) return;
		consumedQueueIds.add(event.queueId);
		queueVersion++;
		queuedMessages.value = queuedMessages.value.filter((item) => item.id !== event.queueId);
		for (const [controller, waiting] of streams) if (waiting.queueId === event.queueId && !waiting.executionId) controller.abort();
		if (!messages.value.some((message) => message.id === event.message.id)) {
			settleOpenReasoning(session);
			if (session.current) markMessageSuccessIfSettled(session.current);
			session.current = void 0;
			messages.value.push(...convertDbMessages([event.message], extensions).map((message) => message.role === "user" ? {
				...message,
				continuesRun: true
			} : message));
		}
	}
	function handleEvent(event, session) {
		if (session.controller.signal.aborted) return { done: true };
		if (session.executionId && abortController.value !== session.controller) {
			finalizeStream(session);
			return { done: true };
		}
		if (event.type !== "error") acknowledgeSessionCreation();
		switch (event.type) {
			case "message-queued":
				session.queueId = event.queueId;
				if (session.userMessage && earlySend.value?.message === session.userMessage) earlySend.value.queueId = event.queueId;
				acceptedSessionId.value = event.sessionId;
				detachExcessWaitingStreams();
				session.onAccepted?.(event.queueId);
				session.onAccepted = void 0;
				if (consumedQueueIds.has(event.queueId)) {
					session.controller.abort();
					return { done: true };
				}
				queueVersion++;
				refreshHistoryFromPush();
				break;
			case "message-steered":
				applySteeredMessage(event, session);
				break;
			case "execution-started":
				if (session.userMessage) {
					const inputMessageId = event.inputMessageIds?.[0];
					if (inputMessageId) session.userMessage.id = inputMessageId;
				}
				for (const [controller, other] of streams) {
					if (controller === session.controller) continue;
					if (other.executionId) {
						finalizeStream(other);
						controller.abort();
					} else other.needsStartValidation = true;
				}
				abortController.value = session.controller;
				isStreamOpen.value = true;
				streamVersion++;
				fatalError.value = null;
				warnings.value = [];
				modelCheckStage.value = null;
				if (session.userMessage) {
					const started = messages.value.some((message) => message.role === CHAT_MESSAGE_ROLE.USER && message.executionId === event.executionId);
					const startedMessage = {
						...session.userMessage,
						content: event.message ?? session.userMessage.content,
						executionId: event.executionId
					};
					const isEarly = earlySend.value?.message === session.userMessage;
					if (isEarly) earlySend.value = void 0;
					const earlyIndex = isEarly ? indexOfMessage(session.userMessage) : -1;
					if (earlyIndex >= 0) messages.value.splice(earlyIndex, 1, ...started ? [] : [startedMessage]);
					else if (!started) messages.value.push(startedMessage);
				}
				queueVersion++;
				queuedMessages.value = queuedMessages.value.filter((item) => item.id !== session.queueId);
				refreshQueue();
				clearTimeout(stopAcceptanceTimer);
				session.executionId = event.executionId;
				session.sessionId = event.sessionId;
				notifyUsage(session);
				session.stopReport = event.stopReport;
				activeExecutionId.value = event.executionId;
				acceptedSessionId.value = event.sessionId;
				session.onAccepted?.();
				session.onAccepted = void 0;
				if (isCancelling.value) reconcileStop();
				break;
			case "start-step":
			case "finish-step":
				if (!session.stopReport && !(session.current && holdsOnlyHostEvents(session.current))) session.current = void 0;
				break;
			case "model-input-check-start":
				modelCheckStage.value = "input";
				break;
			case "model-input-check-end":
				if (modelCheckStage.value === "input") modelCheckStage.value = null;
				break;
			case "model-output-check-start":
				modelCheckStage.value = "output";
				break;
			case "model-output-check-end":
				if (modelCheckStage.value === "output") modelCheckStage.value = null;
				break;
			case "text-start":
			case "text-end": break;
			case "reasoning-start":
				session.reasoningStartedAt.set(event.id, Date.now());
				break;
			case "text-delta": {
				const msg = ensureCurrent(session);
				msg.content += event.delta;
				break;
			}
			case "reasoning-delta": {
				const msg = ensureCurrent(session);
				const segment = ensureReasoningSegment(session, event.id);
				segment.content += event.delta;
				msg.thinking = (msg.thinking ?? "") + event.delta;
				break;
			}
			case "reasoning-end":
				settleReasoning(session, event.id);
				break;
			case "tool-input-start": {
				const msg = ensureCurrent(session);
				if (msg.content && !msg.content.endsWith("\n")) msg.content += "\n";
				msg.toolCalls = msg.toolCalls ?? [];
				if (!msg.toolCalls.find((t) => t.toolCallId === event.toolCallId)) msg.toolCalls.push({
					tool: event.toolName,
					toolCallId: event.toolCallId,
					state: TOOL_CALL_STATE.PENDING
				});
				break;
			}
			case "tool-input-delta":
				nameStreamedToolCatalogCall(session, event.toolCallId, event.delta);
				break;
			case "tool-call": {
				const msg = ensureCurrent(session);
				msg.toolCalls = msg.toolCalls ?? [];
				session.toolCatalogInputPrefixes.delete(event.toolCallId);
				const call = resolveToolCatalogCall(event.toolName, event.input);
				const existing = msg.toolCalls.find((t) => t.toolCallId === event.toolCallId);
				if (!existing) msg.toolCalls.push({
					tool: call.tool,
					toolCallId: event.toolCallId,
					input: call.input,
					state: TOOL_CALL_STATE.PENDING,
					displaySummary: summariseToolCall(call.tool, void 0, call.input)
				});
				else {
					existing.tool = call.tool;
					existing.input = call.input;
					existing.displaySummary = summariseToolCall(existing.tool, existing.output, existing.input);
					if (existing.state !== TOOL_CALL_STATE.RUNNING && existing.state !== TOOL_CALL_STATE.DONE && existing.state !== TOOL_CALL_STATE.CANCELLED) existing.state = TOOL_CALL_STATE.PENDING;
				}
				break;
			}
			case "tool-execution-start": {
				const found = findToolCallById(event.toolCallId);
				if (found) {
					found.tc.startTime = event.startTime;
					if (found.tc.state !== TOOL_CALL_STATE.DONE && found.tc.state !== TOOL_CALL_STATE.ERROR && found.tc.state !== TOOL_CALL_STATE.CANCELLED) found.tc.state = TOOL_CALL_STATE.RUNNING;
				}
				break;
			}
			case "tool-execution-end": {
				const found = findToolCallById(event.toolCallId);
				if (found) {
					if (found.tc.state !== TOOL_CALL_STATE.DONE && found.tc.state !== TOOL_CALL_STATE.ERROR && found.tc.state !== TOOL_CALL_STATE.SUSPENDED) found.tc.state = event.isError ? TOOL_CALL_STATE.ERROR : TOOL_CALL_STATE.DONE;
					found.tc.endTime = event.endTime;
				}
				break;
			}
			case "tool-result": {
				const found = findToolCallById(event.toolCallId);
				if (found) {
					const toolResultEvent = event;
					found.tc.output = event.output;
					const inputRejected = event.isError === true && isToolInputValidationError(found.tc.tool, event.output);
					if (inputRejected) found.tc.inputRejected = true;
					const failed = event.isError && !inputRejected || isFailedDelegateOutput(found.tc.tool, event.output) || isPolicyRefusedToolOutput(event.output);
					found.tc.state = failed ? TOOL_CALL_STATE.ERROR : toolResultEvent.canceled === true ? TOOL_CALL_STATE.CANCELLED : TOOL_CALL_STATE.DONE;
					found.tc.canceled = toolResultEvent.canceled === true;
					if (event.simulation !== void 0) {
						const parsedSimulation = toolCallSimulationSchema.safeParse(event.simulation);
						if (parsedSimulation.success) found.tc.simulation = parsedSimulation.data;
					}
					settleRejectedToolInputs(messages.value);
					found.tc.displaySummary = summariseToolCall(found.tc.tool, event.output, found.tc.input);
					addReplyAttachments(found.msg, found.tc);
					const currentInteractive = getMessageInteractive(found.msg, event.toolCallId);
					const updated = rebuildInteractiveFromHistory(found.tc, extensions);
					if (updated && currentInteractive?.resolvedAt === void 0) upsertMessageInteractive(found.msg, updated);
					markMessageSuccessIfSettled(found.msg);
				}
				break;
			}
			case "tool-call-suspended": {
				const { payload } = event;
				const found = findToolCallById(payload.toolCallId);
				const suspendIsRenderableInput = isApprovalSuspendInput(payload.input);
				let msg;
				let tc;
				if (found) {
					msg = found.msg;
					tc = found.tc;
					tc.state = TOOL_CALL_STATE.SUSPENDED;
					tc.canceled = false;
					tc.output = void 0;
					tc.endTime = void 0;
					tc.displaySummary = void 0;
					tc.runId = payload.runId;
					tc.suspendPayload = payload.input;
				} else {
					msg = ensureCurrent(session);
					tc = {
						tool: payload.toolName,
						toolCallId: payload.toolCallId,
						state: TOOL_CALL_STATE.SUSPENDED,
						runId: payload.runId,
						...suspendIsRenderableInput ? { input: payload.input } : { suspendPayload: payload.input }
					};
					msg.toolCalls = [...msg.toolCalls ?? [], tc];
				}
				addReplyAttachments(msg, tc);
				const interactive = rebuildInteractiveFromHistory({
					...tc,
					output: void 0
				}, extensions);
				if (interactive) {
					interactive.runId = payload.runId;
					upsertMessageInteractive(msg, interactive);
					msg.status = CHAT_MESSAGE_STATUS.AWAITING_USER;
				}
				session.terminalEventReceived = true;
				break;
			}
			case "subagent-chunk": {
				const found = findToolCallById(event.parentToolCallId);
				if (!found) break;
				found.tc.childProgress ??= emptyChildTrace();
				applyForwardedChildChunk(found.tc.childProgress, event.chunk);
				break;
			}
			case "host-event": {
				if (event.key !== void 0 && replaceKeyedHostEvent(session, event)) break;
				const msg = ensureCurrent(session);
				msg.hostEvents = [...msg.hostEvents ?? [], {
					id: crypto.randomUUID(),
					name: event.name,
					...event.key !== void 0 ? { key: event.key } : {},
					payload: event.payload
				}];
				break;
			}
			case "message": break;
			case "usage":
				notifyUsage(session, event.usage);
				break;
			case "finish": {
				if (event.usage) notifyUsage(session, event.usage);
				if (event.finishReason === "cancelled" && session.executionId) {
					settleOpenReasoning(session);
					for (const message of session.minted) {
						for (const toolCall of message.toolCalls ?? []) if (isToolCallInFlight(toolCall)) markToolCallCancelled(message, toolCall);
						markMessageSuccessIfSettled(message);
					}
					const notice = createStoppedMessage(session.executionId);
					if (!messages.value.some(({ id }) => id === notice.id)) messages.value.push(notice);
				}
				if (event.finishReason !== "guardrail") break;
				const code = event.guardrail?.code;
				if (code !== void 0 && parseModelGuardrailStop(code)) {
					const message = ensureCurrent(session);
					message.guardrailStopCode = code;
					rememberGuardrailStop(session, message, code);
				} else if (params.budgetCards && code !== void 0 && isBudgetStopCode(code)) attachBudgetNotice(session, code);
				break;
			}
			case "budget-notice":
				if (params.budgetCards) attachBudgetNotice(session, event.code, event.agentId);
				break;
			case "guardrail-notice":
				if (params.budgetCards) attachGuardrailNotice(session, event.code, event.reason);
				break;
			case "warning": {
				const warning = {
					message: event.message,
					...event.server !== void 0 && { server: event.server },
					...event.code !== void 0 && { code: event.code }
				};
				if (!dismissedWarningKeys.has(warningKey(warning))) warnings.value.push(warning);
				break;
			}
			case "error":
				session.errorEmitted = true;
				if (session.silentBeforeStart && !session.executionId) {
					session.terminalEventReceived = true;
					break;
				}
				if (event.errorCode === AGENT_CHAT_ERROR_CODES.turnAlreadyRunning) {
					session.busy = true;
					isCancelling.value = false;
					stopTargetId = void 0;
					isRecovering.value = true;
					return { done: true };
				}
				if (session.stopReport && session.minted.size === 0) ensureCurrent(session);
				settleOpenReasoning(session);
				dropOrphanMintedBubbles(session);
				markInFlightStateFailed(session);
				if (event.errorCode === AGENT_CHAT_ERROR_CODES.agentMisconfigured) fatalError.value = {
					message: event.message,
					missing: event.missing ?? []
				};
				else if (event.errorCode === AGENT_CHAT_ERROR_CODES.agentUnavailable) params.onAgentUnavailable?.();
				else if (session.userMessage && !session.executionId) showError(new Error(event.message), locale.baseText("agents.chat.queue.sendError"));
				else messages.value.push(reactive({
					id: crypto.randomUUID(),
					role: "assistant",
					content: event.message,
					toolCalls: [],
					status: CHAT_MESSAGE_STATUS.ERROR,
					errorNotice: true
				}));
				session.terminalEventReceived = true;
				notifyUsage(session, void 0, true);
				break;
			case "done":
				notifyUsage(session, void 0, true);
				if (session.stopReport && session.minted.size === 0) ensureCurrent(session);
				if (event.executionId === activeExecutionId.value) activeExecutionId.value = null;
				settleOpenReasoning(session);
				if (event.executionId) {
					for (const msg of session.minted) msg.executionId = event.executionId;
					const forTarget = pendingBudgetNotices.get(session.target);
					if (forTarget) for (const msg of session.minted) {
						const entry = forTarget.get(msg.id);
						if (!entry) continue;
						forTarget.delete(msg.id);
						forTarget.set(event.executionId, entry);
					}
					const guardrailStops = pendingGuardrailStops.get(session.target);
					if (guardrailStops) for (const msg of session.minted) {
						const entry = guardrailStops.get(msg.id);
						if (!entry) continue;
						guardrailStops.delete(msg.id);
						guardrailStops.set(event.executionId, entry);
					}
				}
				session.terminalEventReceived = true;
				return { done: true };
		}
	}
	function notifyUsage(session, usage, complete = false) {
		const sessionId = session.sessionId;
		if (!sessionId || !session.executionId) return;
		if (complete) session.usageComplete = true;
		params.onUsageUpdated?.({
			sessionId,
			executionId: session.executionId,
			usage,
			complete: session.usageComplete === true
		});
	}
	function detachExcessWaitingStreams() {
		let waiting = 0;
		for (const [controller, session] of streams) {
			if (!session.queueId || session.executionId || controller.signal.aborted) continue;
			if (++waiting > MAX_WAITING_STREAMS) controller.abort();
		}
	}
	async function handleDelayedExecutionStart(event, session) {
		const isCurrent = () => !disposed && !session.controller.signal.aborted && session.target === targetKey();
		for (let attempt = 0; attempt < MAX_START_VALIDATION_ATTEMPTS && isCurrent(); attempt++) {
			const ownershipAtStart = ownershipVersion;
			const history = await getChatMessages(rootStore.restApiContext, params.projectId.value, params.agentId.value, event.sessionId, channel.value, { limit: 1 }).catch(() => void 0);
			if (!isCurrent()) break;
			if (ownershipAtStart !== ownershipVersion) continue;
			if (history?.activeExecutionId !== event.executionId) break;
			messages.value = messages.value.filter((message) => message.executionId !== event.executionId);
			return handleEvent(event, session);
		}
		session.controller.abort();
		return { done: true };
	}
	async function consumeStream(response, session, signal) {
		if (!response.body) return;
		const reader = response.body.getReader();
		const decoder = new TextDecoder();
		let buffer = "";
		try {
			readerLoop: while (true) {
				const { done, value } = await reader.read();
				if (done || signal.aborted || disposed || session.target !== targetKey()) break;
				buffer += decoder.decode(value, { stream: true });
				const lines = buffer.split("\n");
				buffer = lines.pop() ?? "";
				for (const line of lines) {
					if (!line.startsWith("data: ")) continue;
					const raw = line.slice(6);
					let event;
					try {
						event = JSON.parse(raw);
					} catch {
						continue;
					}
					params.onStreamEvent?.(event);
					if ((event.type === "execution-started" && session.needsStartValidation ? await handleDelayedExecutionStart(event, session) : handleEvent(event, session))?.done) break readerLoop;
				}
			}
		} finally {
			reader.releaseLock();
		}
	}
	function finalizeStream(session) {
		if (abortController.value === session.controller) modelCheckStage.value = null;
		settleOpenReasoning(session);
		for (const msg of session.minted) {
			if (msg.status === CHAT_MESSAGE_STATUS.STREAMING) msg.status = CHAT_MESSAGE_STATUS.SUCCESS;
			for (const toolCall of msg.toolCalls ?? []) if (isToolCallInFlight(toolCall) && toolCall.state !== TOOL_CALL_STATE.SUSPENDED) toolCall.state = TOOL_CALL_STATE.DONE;
		}
		settleRejectedToolInputs(messages.value);
	}
	async function postAndConsume(url, body, onAccepted, userMessage, waitForStart = false) {
		const controller = new AbortController();
		const session = {
			controller,
			userMessage,
			silentBeforeStart: waitForStart,
			target: targetKey(),
			onAccepted,
			errorEmitted: false,
			terminalEventReceived: false,
			minted: /* @__PURE__ */ new Set(),
			reasoningStartedAt: /* @__PURE__ */ new Map(),
			openReasoning: /* @__PURE__ */ new Map(),
			toolCatalogInputPrefixes: /* @__PURE__ */ new Map()
		};
		streams.set(controller, session);
		if (!userMessage && !waitForStart) {
			isStreamOpen.value = true;
			streamVersion++;
			abortController.value = controller;
		}
		let settleStream;
		streamSettlements.set(controller, new Promise((resolve) => {
			settleStream = resolve;
		}));
		const isCurrent = () => !disposed && session.target === targetKey();
		try {
			const browserId = localStorage.getItem("n8n-browserId") ?? "";
			const response = await fetch(url, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"browser-id": browserId
				},
				credentials: "include",
				body: JSON.stringify(body),
				signal: controller.signal
			});
			if (!isCurrent() || controller.signal.aborted) return { outcome: "aborted" };
			if (!response.ok || !response.body) {
				handleEvent({
					type: "error",
					message: response.statusText || "Failed to reach agent"
				}, session);
				return { outcome: "failed" };
			}
			await consumeStream(response, session, controller.signal);
			if (!isCurrent() || controller.signal.aborted) return { outcome: "aborted" };
			if (session.busy) return { outcome: "busy" };
			if (!session.terminalEventReceived) {
				if (session.userMessage && !session.queueId && !session.executionId) showError(/* @__PURE__ */ new Error("Stream closed before acceptance"), locale.baseText("agents.chat.queue.sendError"));
				if (abortController.value === controller) isRecovering.value = true;
				return { outcome: "detached" };
			}
			finalizeStream(session);
			if (!session.errorEmitted) session.onAccepted?.();
			return { outcome: session.errorEmitted ? "failed" : "completed" };
		} catch (error) {
			if (!isCurrent() || controller.signal.aborted) return { outcome: "aborted" };
			if (session.errorEmitted) return { outcome: "failed" };
			if (session.userMessage && !session.queueId && !session.executionId) showError(error, locale.baseText("agents.chat.queue.sendError"));
			if (abortController.value === controller) isRecovering.value = true;
			return { outcome: "detached" };
		} finally {
			streams.delete(controller);
			if (abortController.value === controller) {
				if (session.terminalEventReceived && session.executionId === activeExecutionId.value) activeExecutionId.value = null;
				clearTimeout(stopAcceptanceTimer);
				abortController.value = null;
				isStreamOpen.value = false;
			}
			streamSettlements.delete(controller);
			settleStream?.();
			if (isCurrent()) {
				if (session.executionId) streamVersion++;
				if (session.userMessage || session.executionId || refreshAfterStream || isRecovering.value) {
					refreshAfterStream = false;
					refreshHistoryFromPush();
				} else if (isCancelling.value && !activeExecutionId.value) isCancelling.value = false;
			}
		}
	}
	async function requestTaskStop(planId) {
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (!threadId) throw new Error("Session not found");
		const url = `${agentChatBaseUrl(rootStore.restApiContext, params.projectId.value, params.agentId.value, channel.value)}/${encodeURIComponent(threadId)}/task-cancellation/stream`;
		await new Promise((resolve, reject) => {
			postAndConsume(url, { planId }, () => resolve(), void 0, true).then(({ outcome }) => {
				if (outcome === "completed") resolve();
				else reject(/* @__PURE__ */ new Error("Could not confirm the stop request"));
			}, reject);
		});
	}
	async function streamChat(message, files, onAccepted, userMessage, clientContext, scheduleTest) {
		const target = targetKey();
		const baseUrl = agentChatBaseUrl(rootStore.restApiContext, params.projectId.value, params.agentId.value, channel.value);
		const body = { message };
		const sessionId = params.continueSessionId?.value ?? acceptedSessionId.value;
		const newSession = params.newSession?.value === true && sessionId !== acknowledgedSessionId;
		const url = channel.value === "system" && (!sessionId || newSession) ? `${baseUrl}?projectId=${encodeURIComponent(params.projectId.value)}` : baseUrl;
		let accepted = onAccepted;
		if (sessionId) {
			body.sessionId = sessionId;
			body.messageId = userMessage?.id;
			if (newSession) body.newSession = true;
			if (newSession && scheduleTest) {
				body.testTaskId = scheduleTest.taskId;
				accepted = (queueId) => {
					if (target === targetKey()) sessionTestTaskId.value = scheduleTest.taskId;
					onAccepted?.(queueId);
				};
			}
		}
		if (channel.value === "chat" && params.chatMode?.value) body.mode = params.chatMode.value;
		if (clientContext) body.clientContext = clientContext;
		if (files?.length) body.attachments = await Promise.all(files.map(async (file) => {
			const encoded = await convertFileToBinaryData(file);
			return {
				fileName: file.name,
				mimeType: encoded.mimeType || "application/octet-stream",
				data: encoded.data
			};
		}));
		if (disposed || target !== targetKey()) return { outcome: "aborted" };
		const result = await postAndConsume(url, body, accepted, userMessage);
		if (newSession && params.newSession?.value === true && sessionId && sessionId === params.continueSessionId?.value && sessionId !== acknowledgedSessionId) await refreshHistory({ silent: true });
		return result;
	}
	/**
	* Resume a suspended interaction via `chat/resume`, re-entering the same
	* SSE handler. The `runId` is required — it comes from the original
	* `tool-call-suspended` chunk (live) or from the `openSuspensions` sidecar
	* applied during history reload.
	*
	* The UI updates optimistically, then reconciles with persisted history if
	* the resume fails, falling back to the previous card state if history is unavailable.
	*/
	async function resume(payload, onAccepted) {
		const controller = abortController.value;
		const endedTurn = controller && streams.get(controller)?.terminalEventReceived ? streamSettlements.get(controller) : void 0;
		if (isStreaming.value && !endedTurn || isCancelling.value) return "busy";
		const isCancellation = "cancelled" in payload;
		const text = isCancellation ? payload.text.trim() : "";
		if (isCancellation && !text) return "busy";
		const found = findToolCallById(payload.toolCallId);
		const snapshot = found ? {
			tc: found.tc,
			prevState: found.tc.state,
			prevOutput: found.tc.output,
			prevCanceled: found.tc.canceled,
			prevSummary: found.tc.displaySummary,
			msg: found.msg,
			prevStatus: found.msg.status,
			prevInteractive: found.msg.interactive,
			prevInteractives: found.msg.interactives ? [...found.msg.interactives] : void 0
		} : null;
		let optimisticUserMessageId;
		if (found) {
			if (isCancellation) {
				found.tc.state = TOOL_CALL_STATE.CANCELLED;
				found.tc.canceled = true;
				const interactive = getMessageInteractive(found.msg, payload.toolCallId);
				if (interactive) upsertMessageInteractive(found.msg, {
					...interactive,
					resolvedAt: Date.now(),
					cancelled: true
				});
			} else {
				found.tc.state = TOOL_CALL_STATE.DONE;
				found.tc.canceled = false;
				found.tc.output = payload.resumeData;
				found.tc.displaySummary = summariseToolCall(found.tc.tool, payload.resumeData, found.tc.input);
				const updated = rebuildInteractiveFromHistory(found.tc, extensions);
				if (updated?.toolName === "approval") {
					const approved = getApprovalDecision(payload.resumeData);
					if (approved !== void 0) updated.resolvedValue = { approved };
				}
				if (updated) upsertMessageInteractive(found.msg, updated);
			}
			markMessageSuccessIfSettled(found.msg);
		}
		const resumeData = isCancellation ? {
			_type: "agent.cancellation",
			message: text
		} : payload.resumeData;
		if (isCancellation) {
			optimisticUserMessageId = crypto.randomUUID();
			fatalError.value = null;
			messages.value.push({
				id: optimisticUserMessageId,
				role: "user",
				content: text,
				status: "success",
				continuesRun: true,
				createdAt: Date.now()
			});
		}
		let taken = false;
		if (endedTurn) {
			const target = targetKey();
			await endedTurn;
			if (disposed || target !== targetKey()) return "busy";
			taken = isStreaming.value || isCancelling.value;
		}
		const url = `${agentChatBaseUrl(rootStore.restApiContext, params.projectId.value, params.agentId.value, channel.value)}/resume`;
		const outcome = taken ? "busy" : (await postAndConsume(url, {
			runId: payload.runId,
			toolCallId: payload.toolCallId,
			resumeData
		}, onAccepted)).outcome;
		let reconciled = false;
		if (outcome === "failed" || outcome === "busy") reconciled = await refreshHistory();
		if ((outcome === "failed" || outcome === "busy") && !reconciled && !activeExecutionId.value && snapshot) {
			snapshot.tc.state = snapshot.prevState;
			snapshot.tc.output = snapshot.prevOutput;
			snapshot.tc.canceled = snapshot.prevCanceled;
			snapshot.tc.displaySummary = snapshot.prevSummary;
			snapshot.msg.status = snapshot.prevStatus;
			if (snapshot.prevInteractives) setMessageInteractives(snapshot.msg, snapshot.prevInteractives);
			else if (snapshot.prevInteractive) setMessageInteractives(snapshot.msg, [snapshot.prevInteractive]);
			else setMessageInteractives(snapshot.msg, []);
		}
		if (optimisticUserMessageId && (outcome === "busy" || outcome === "failed" && !reconciled && !activeExecutionId.value)) messages.value = messages.value.filter((m) => m.id !== optimisticUserMessageId);
		return outcome === "busy" ? "busy" : "sent";
	}
	async function cancelAndSteer(text, onAccepted) {
		const openInteractive = findTailSteerableInteractive(messages.value);
		if (!openInteractive?.runId) return "busy";
		return await resume({
			runId: openInteractive.runId,
			toolCallId: openInteractive.toolCallId,
			cancelled: true,
			text
		}, onAccepted);
	}
	/**
	* `clientContext` is per-message context that a system agent's provider reads.
	* The request body carries it only when it is set. `scheduleTest` makes the first
	* message of a new Preview session a test of that schedule.
	*/
	async function sendMessage(text, files, onAccepted, clientContext, scheduleTest) {
		const trimmed = text.trim();
		if (!trimmed && !files?.length || isSubmitting.value || isLoadingHistory.value) return "busy";
		isSubmitting.value = true;
		const submission = ++submissionVersion;
		const target = targetKey();
		const references = params.messageReferences?.(clientContext);
		const userMessage = {
			id: crypto.randomUUID(),
			role: "user",
			content: trimmed,
			status: "success",
			createdAt: Date.now(),
			attachments: files?.map((file) => ({
				fileName: file.name,
				mimeType: resolveFileMimeType(file.name, file.type) || "application/octet-stream",
				sizeBytes: file.size,
				file
			})),
			...references?.length ? { references } : {}
		};
		if (params.newSession?.value === true && messages.value.length === 0) {
			earlySend.value = { message: userMessage };
			messages.value.push(userMessage);
		}
		return await new Promise((resolve) => {
			let released = false;
			let detached = false;
			const release = (outcome = "sent") => {
				if (released) return;
				released = true;
				if (submission === submissionVersion) isSubmitting.value = false;
				resolve(outcome);
			};
			streamChat(trimmed, files, (queueId) => {
				onAccepted?.(queueId);
				release();
			}, userMessage, clientContext, scheduleTest).then(({ outcome }) => {
				detached = outcome === "detached";
				release(outcome === "busy" ? "busy" : "sent");
			}).catch((error) => {
				if (!disposed && target === targetKey()) showError(error, locale.baseText("agents.chat.queue.sendError"));
			}).finally(() => {
				const early = earlySend.value;
				if (early?.message === userMessage && !(detached && early.queueId)) {
					earlySend.value = void 0;
					const index = indexOfMessage(userMessage);
					if (index >= 0) messages.value.splice(index, 1);
					if (early.queueId) refreshQueue();
				}
				release();
			});
		});
	}
	function dismissFatalError() {
		fatalError.value = null;
	}
	function dismissWarning(index) {
		const warning = warnings.value[index];
		if (!warning) return;
		const dismissedKey = warningKey(warning);
		dismissedWarningKeys.add(dismissedKey);
		warnings.value = warnings.value.filter((item) => warningKey(item) !== dismissedKey);
	}
	function detachStream() {
		clearTimeout(stopAcceptanceTimer);
		abortController.value = null;
		isStreamOpen.value = false;
		isSubmitting.value = false;
		submissionVersion++;
		for (const controller of streams.keys()) controller.abort();
	}
	function retainStopUntilAcceptance() {
		isCancelling.value = true;
		const controller = abortController.value;
		if (!controller) return;
		stopAcceptanceTimer = setTimeout(() => {
			if (controller !== abortController.value || !isCancelling.value || activeExecutionId.value) return;
			isRecovering.value = true;
			detachStream();
		}, STOP_ACCEPTANCE_TIMEOUT_MS);
	}
	function reconcileStop() {
		const executionId = activeExecutionId.value;
		if (!executionId || stopTargetId && stopTargetId !== executionId) {
			isCancelling.value = false;
			stopTargetId = void 0;
			return;
		}
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (threadId) requestExecutionStop(executionId, threadId);
	}
	async function requestExecutionStop(executionId, threadId) {
		if (stopTargetId === executionId) return;
		stopTargetId = executionId;
		const target = targetKey();
		try {
			const { cancelRequested } = await cancelAgentChatExecution(rootStore.restApiContext, params.projectId.value, params.agentId.value, threadId, executionId, channel.value);
			if (!cancelRequested && target === targetKey() && stopTargetId === executionId) {
				isCancelling.value = false;
				stopTargetId = void 0;
			}
		} catch (error) {
			if (!disposed && target === targetKey() && stopTargetId === executionId) {
				isCancelling.value = false;
				stopTargetId = void 0;
				showError(error, locale.baseText("agents.chat.stop.error"));
			}
		} finally {
			if (!disposed && target === targetKey()) refreshHistoryFromPush();
		}
	}
	async function stopGenerating() {
		if (isCancelling.value) return;
		const executionId = activeExecutionId.value;
		const threadId = params.continueSessionId?.value ?? acceptedSessionId.value;
		if (executionId && threadId) {
			isCancelling.value = true;
			await requestExecutionStop(executionId, threadId);
			return;
		}
		const openSuspension = findOpenSuspension();
		if (!openSuspension) {
			if (isStreaming.value) retainStopUntilAcceptance();
			else settleStaleInFlightToolCalls();
			return;
		}
		isCancelling.value = true;
		const controller = abortController.value;
		const settlement = controller ? streamSettlements.get(controller) : void 0;
		try {
			const { cancelled } = await cancelAgentChatRun(rootStore.restApiContext, params.projectId.value, params.agentId.value, openSuspension.runId, channel.value);
			if (cancelled) markRunCancelled(openSuspension.runId);
			else await refreshHistory();
		} catch (error) {
			await refreshHistory();
			showError(error, locale.baseText("agents.chat.stop.error"));
		} finally {
			controller?.abort();
			await settlement;
			isCancelling.value = false;
		}
	}
	return {
		capabilities,
		sessionTestTaskId: readonly(sessionTestTaskId),
		queuedMessages,
		canSteer,
		steeringQueueIds,
		steerQueuedMessage,
		removingQueueIds,
		removeQueuedMessage,
		updateQueuedMessage,
		isReorderingQueue,
		reorderQueuedMessage,
		isSubmitting,
		isLoadingHistory,
		hasOlderMessages,
		loadOlderMessages,
		getFullHistory,
		messages,
		isStreaming,
		isStreamAttached: computed(() => isStreamOpen.value),
		activeExecutionId,
		isCancelling,
		messagingState,
		fatalError,
		warnings,
		loadHistory,
		refresh,
		clearHistory,
		clearBudgetNotices,
		sendMessage,
		requestTaskStop,
		stopGenerating,
		detachStream,
		resume,
		cancelAndSteer,
		dismissFatalError,
		dismissWarning
	};
}
// src/features/ai/shared/agentsChat/interactionRegistry.ts
/** The extensions of the chat panel, for the interactive cards that it renders. */
var AGENTS_CHAT_INTERACTION_EXTENSIONS = Symbol("agentsChatInteractionExtensions");
function findInteractionRenderer(payload, renderers) {
	return renderers.find((renderer) => renderer.matches(payload));
}
/**
* `tool-execution-end` and the stream finalizer set `DONE` before the output
* arrives, so a call without output is not finished yet.
*/
function isFinishedToolCall(toolCall) {
	return toolCall.state === TOOL_CALL_STATE.DONE && toolCall.canceled !== true && toolCall.output !== void 0;
}
/**
* The first host extension that renders the result of `toolCall`, or
* `undefined` when the chat shows the default tool step. Calls that run, wait
* for the user, fail, were canceled or have no output yet always use the
* default tool step.
*/
function findToolResultRenderer(toolCall, extensions) {
	if (!isFinishedToolCall(toolCall)) return void 0;
	for (const extension of extensions) {
		if (!extension.resultComponent || !extension.matchToolResult?.(toolCall)) continue;
		return {
			key: extension.key,
			component: extension.resultComponent
		};
	}
}
/**
* The host component that renders the output of `toolCall` inside its default
* tool step, or `undefined` when the step shows the default output block.
* Calls that run, wait for the user, fail, were canceled or have no output yet
* always use the default output block.
*/
function findToolOutputRenderer(toolCall, extensions) {
	if (!isFinishedToolCall(toolCall)) return void 0;
	return extensions.find((extension) => extension.toolOutputComponent && extension.matchToolOutput?.(toolCall))?.toolOutputComponent;
}
/**
* The first host extension that renders a footer for `toolCall`, or
* `undefined` when the call has no footer. Calls that run, wait for the user,
* fail, were canceled or have no output yet never have a footer.
*/
function findToolFooterRenderer(toolCall, extensions) {
	if (!isFinishedToolCall(toolCall)) return void 0;
	const extension = extensions.find((ext) => ext.toolFooterComponent && ext.matchToolFooter?.(toolCall));
	if (!extension?.toolFooterComponent) return void 0;
	return {
		key: extension.key,
		component: extension.toolFooterComponent
	};
}
/**
* The first host extension that renders `event`, or `undefined` when no
* extension renders it. The chat shows nothing for an unhandled event.
*/
function findHostEventRenderer(event, extensions) {
	const extension = extensions.find((ext) => ext.hostEventComponent && ext.matchHostEvent?.(event));
	if (!extension?.hostEventComponent) return void 0;
	const placement = extension.hostEventPlacement ?? HOST_EVENT_PLACEMENT.START;
	const toolCallId = placement === HOST_EVENT_PLACEMENT.TOOL_CALL ? extension.hostEventToolCallId?.(event) : void 0;
	return {
		component: extension.hostEventComponent,
		placement,
		...toolCallId ? { toolCallId } : {}
	};
}
/**
* A string that stays the same when a host event updates. Keyed events use
* `name` and `key`, because an update in a later message gets a new `id`.
* Events without a key never update, so they use `id`.
*/
function hostEventIdentity(event) {
	return event.key === void 0 ? JSON.stringify(["id", event.id]) : JSON.stringify([
		"key",
		event.name,
		event.key
	]);
}
/**
* Appends the host events of `message` to `existing`. An event with the same
* identity replaces the earlier event in place: a keyed re-emit, or a turn
* that history stores twice (on suspend and on completion).
*/
function appendHostEventSources(existing, message) {
	const merged = [...existing];
	const indexByIdentity = new Map(merged.map((source, index) => [hostEventIdentity(source.event), index]));
	for (const event of message.hostEvents ?? []) {
		const identity = hostEventIdentity(event);
		const index = indexByIdentity.get(identity);
		if (index === void 0) {
			indexByIdentity.set(identity, merged.length);
			merged.push({
				event,
				message
			});
		} else merged[index] = {
			event,
			message
		};
	}
	return merged;
}
/**
* Sorts host events into the slots of an assistant message, in arrival order.
* `transient` events are kept only when `options.showTransient` is true.
* `thinking` events go to `start` when the message has no thinking block, so
* they still show. `tool-call` events go to `start` when their call is not in
* `options.stepToolCallIds`, the calls that the message shows as steps.
* Unhandled events are dropped.
*/
function getHostEventItems(sources, extensions, options) {
	const items = {
		start: [],
		end: [],
		transient: [],
		thinking: []
	};
	const toolCalls = /* @__PURE__ */ new Map();
	for (const source of sources) {
		const renderer = findHostEventRenderer(source.event, extensions);
		if (!renderer) continue;
		const { component, toolCallId } = renderer;
		let placement = renderer.placement;
		if (toolCallId !== void 0 && options.stepToolCallIds?.has(toolCallId)) {
			toolCalls.set(toolCallId, [...toolCalls.get(toolCallId) ?? [], {
				...source,
				component,
				placement
			}]);
			continue;
		}
		if (placement === HOST_EVENT_PLACEMENT.TOOL_CALL || placement === HOST_EVENT_PLACEMENT.THINKING && !options.hasThinkingBlock) placement = HOST_EVENT_PLACEMENT.START;
		items[placement].push({
			...source,
			component,
			placement
		});
	}
	return {
		start: items.start,
		end: options.showTransient ? [...items.end, ...items.transient] : items.end,
		thinking: items.thinking,
		toolCalls
	};
}
// src/features/agents/components/AgentChatEmptyState.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentChatEmptyState_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatEmptyState",
	props: {
		agentConfig: {},
		icon: {}
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.emptyState) }, [
				__props.icon ? (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 0,
					icon: __props.icon,
					size: 40,
					class: normalizeClass(_ctx.$style.icon)
				}, null, 8, ["icon", "class"])) : (openBlock(), createBlock(AgentPersonalisationIcon_default, {
					key: 1,
					personalisation: __props.agentConfig?.personalisation,
					class: normalizeClass(_ctx.$style.icon),
					size: 64
				}, null, 8, ["personalisation", "class"])),
				createVNode(unref(N8nText_default), {
					tag: "h3",
					step: "xl",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.agentConfig?.name), 1)]),
					_: 1
				}),
				createVNode(unref(N8nText_default), {
					step: "sm",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.emptyState.description")), 1)]),
					_: 1
				})
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	emptyState: "_emptyState_173k7_450",
	fadeInUp: "_fadeInUp_173k7_1",
	icon: "_icon_173k7_476",
	shimmer: "_shimmer_173k7_1",
	spin: "_spin_173k7_1",
	"skeleton-pulse": "_skeleton-pulse_173k7_1",
	opacityPulse: "_opacityPulse_173k7_1",
	popoverIn: "_popoverIn_173k7_1",
	fadeIn: "_fadeIn_173k7_1",
	collapsibleSlideDown: "_collapsibleSlideDown_173k7_1",
	collapsibleSlideUp: "_collapsibleSlideUp_173k7_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_173k7_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_173k7_1",
	blurSwapIn: "_blurSwapIn_173k7_1",
	blurSwapOut: "_blurSwapOut_173k7_1",
	pulse: "_pulse_173k7_1",
	pulseGlow: "_pulseGlow_173k7_1",
	pulseGlowDelayed: "_pulseGlowDelayed_173k7_1",
	fade: "_fade_173k7_1",
	fadeInDown: "_fadeInDown_173k7_1",
	fadeInLeft: "_fadeInLeft_173k7_1",
	fadeInRight: "_fadeInRight_173k7_1",
	fadeOut: "_fadeOut_173k7_1",
	fadeOutDown: "_fadeOutDown_173k7_1",
	fadeOutUp: "_fadeOutUp_173k7_1",
	fadeOutLeft: "_fadeOutLeft_173k7_1",
	fadeOutRight: "_fadeOutRight_173k7_1",
	ping: "_ping_173k7_1",
	blinkBackground: "_blinkBackground_173k7_1",
	typingBlink: "_typingBlink_173k7_1"
} }]]);
// src/features/agents/components/AgentNewTestRunModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentNewTestRunModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentNewTestRunModal",
	props: {
		open: { type: Boolean },
		busy: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"update:open",
		"confirm",
		"cancel"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		function onOpenChange(open) {
			if (open || props.busy) return;
			emit("update:open", false);
			emit("cancel");
		}
		function onConfirm() {
			if (props.busy) return;
			emit("confirm");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: props.open,
				title: unref(i18n).baseText("agents.testRun.reset.title"),
				busy: props.busy,
				size: "medium",
				"data-testid": "agent-new-test-run-modal",
				"onUpdate:open": onOpenChange
			}, {
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					loading: props.busy,
					"data-testid": "agent-new-test-run-confirm",
					onClick: onConfirm
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.testRun.reset.confirm")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				default: withCtx(() => [createVNode(unref(N8nText_default), {
					tag: "p",
					size: "medium",
					class: normalizeClass(_ctx.$style.description)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.testRun.reset.description")), 1)]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, [
				"open",
				"title",
				"busy"
			]);
		};
	}
}), [["__cssModules", { "$style": { description: "_description_6c1ov_1" } }]]);
// src/features/agents/components/AgentNewTestRunButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentNewTestRunButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentNewTestRunButton",
	props: {
		requireConfirmation: {
			type: Boolean,
			default: true
		},
		disabled: {
			type: Boolean,
			default: false
		},
		busy: { type: Boolean }
	},
	emits: ["confirm", "cancel"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const confirmationOpen = ref(false);
		const submitted = ref(false);
		const isBusy = computed(() => props.busy || submitted.value);
		function release() {
			submitted.value = false;
			confirmationOpen.value = false;
		}
		watch(() => props.busy, (busy, wasBusy) => {
			if (wasBusy && !busy) release();
		});
		/**
		* Locks before emitting, so a second click can't start another reset before the caller's
		* `busy` arrives. A caller that returns early, or resets in the same tick, never changes
		* `busy` as this component sees it, so the button releases itself after one tick.
		*/
		async function submit() {
			submitted.value = true;
			emit("confirm");
			await nextTick();
			if (!props.busy) release();
		}
		function onClick() {
			if (props.disabled || isBusy.value) return;
			if (!props.requireConfirmation) {
				submit();
				return;
			}
			confirmationOpen.value = true;
		}
		watch(() => props.disabled, (disabled) => {
			if (disabled && confirmationOpen.value && !isBusy.value) {
				confirmationOpen.value = false;
				emit("cancel");
			}
		});
		function onConfirm() {
			if (props.disabled || isBusy.value) return;
			submit();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass(_ctx.$style.root) }, [createVNode(unref(N8nButton_default), {
				variant: "outline",
				size: "medium",
				icon: "message-circle-plus",
				disabled: props.disabled || isBusy.value,
				label: unref(i18n).baseText("agents.testRun.reset.action"),
				"data-testid": "agent-new-test-run-button",
				onClick
			}, null, 8, ["disabled", "label"]), createVNode(AgentNewTestRunModal_default, {
				open: confirmationOpen.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => confirmationOpen.value = $event),
				busy: isBusy.value,
				onConfirm,
				onCancel: _cache[1] || (_cache[1] = ($event) => emit("cancel"))
			}, null, 8, ["open", "busy"])], 2);
		};
	}
}), [["__cssModules", { "$style": { root: "_root_46aza_1" } }]]);
// src/features/agents/components/AgentTestRunToolsNotice.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$13 = ["aria-label"];
var _hoisted_2$4 = ["id"];
var _hoisted_3$3 = ["title"];
var AgentTestRunToolsNotice_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentTestRunToolsNotice",
	props: {
		tools: {},
		collapsedLimit: { default: 3 },
		headingTag: { default: "h3" }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const KIND_KEYS = {
			node: "agents.testRun.tools.kind.node",
			workflow: "agents.testRun.tools.kind.workflow",
			custom: "agents.testRun.tools.kind.custom",
			mcp: "agents.testRun.tools.kind.mcp",
			integration: "agents.testRun.tools.kind.integration",
			web_search: "agents.testRun.tools.kind.webSearch",
			other: "agents.testRun.tools.kind.other"
		};
		/** The wire value may be newer than this client. */
		function kindKey(kind) {
			return Object.hasOwn(KIND_KEYS, kind) ? KIND_KEYS[kind] : KIND_KEYS.other;
		}
		const REASON_KEYS = {
			not_simulatable: "agents.testRun.tools.reason.notSimulatable",
			unsupported_by_simulator: "agents.testRun.tools.reason.unsupportedBySimulator",
			simulator_unavailable: "agents.testRun.tools.reason.simulatorUnavailable"
		};
		const expanded = ref(false);
		const listId = useId();
		/**
		* Every tool that is not simulated. A testability this client doesn't know may come from a
		* newer server, so it is listed here too and the warning never disappears.
		*/
		const blockedTools = computed(() => props.tools.filter((tool) => tool.testability !== "simulated"));
		const visibleTools = computed(() => expanded.value ? blockedTools.value : blockedTools.value.slice(0, props.collapsedLimit));
		const hiddenCount = computed(() => blockedTools.value.length - visibleTools.value.length);
		const canCollapse = computed(() => expanded.value && blockedTools.value.length > props.collapsedLimit);
		/** The reason may be missing or newer than this client, so check it at runtime. */
		function reasonText(tool) {
			const reason = "reason" in tool ? tool.reason : void 0;
			return i18n.baseText(typeof reason === "string" && Object.hasOwn(REASON_KEYS, reason) ? REASON_KEYS[reason] : "agents.testRun.tools.reason.blocked");
		}
		function detailText(tool) {
			return "detail" in tool ? tool.detail : void 0;
		}
		return (_ctx, _cache) => {
			return blockedTools.value.length > 0 ? (openBlock(), createElementBlock("section", {
				key: 0,
				class: normalizeClass(_ctx.$style.notice),
				"aria-label": unref(i18n).baseText("agents.testRun.tools.ariaLabel"),
				"data-testid": "agent-test-run-tools"
			}, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.group),
				"data-testid": "agent-test-run-tools-blocked"
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nIcon_default), {
					icon: "ban",
					size: "small",
					class: normalizeClass(_ctx.$style.headerIcon),
					"aria-hidden": "true"
				}, null, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerText) }, [createVNode(unref(N8nText_default), {
					tag: props.headingTag,
					size: "small",
					bold: "",
					class: normalizeClass(_ctx.$style.title)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.testRun.tools.blocked.title")), 1)]),
					_: 1
				}, 8, ["tag", "class"]), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.testRun.tools.blocked.description")), 1)]),
					_: 1
				})], 2)], 2),
				createBaseVNode("ul", {
					id: unref(listId),
					class: normalizeClass(_ctx.$style.list)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleTools.value, (tool) => {
					return openBlock(), createElementBlock("li", {
						key: tool.toolName,
						class: normalizeClass(_ctx.$style.row),
						"data-testid": "agent-test-run-tool"
					}, [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.nameLine) }, [createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.name),
							title: tool.toolName,
							"data-testid": "agent-test-run-tool-name"
						}, toDisplayString(tool.toolName), 11, _hoisted_3$3), createBaseVNode("span", { class: normalizeClass(_ctx.$style.kind) }, toDisplayString(unref(i18n).baseText(kindKey(tool.kind))), 3)], 2),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light",
							"data-testid": "agent-test-run-tool-reason"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(reasonText(tool)), 1)]),
							_: 2
						}, 1024),
						detailText(tool) ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "xsmall",
							color: "text-light",
							class: normalizeClass(_ctx.$style.detail),
							"data-testid": "agent-test-run-tool-detail"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(detailText(tool)), 1)]),
							_: 2
						}, 1032, ["class"])) : createCommentVNode("", true)
					], 2);
				}), 128))], 10, _hoisted_2$4),
				hiddenCount.value > 0 || canCollapse.value ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					variant: "ghost",
					size: "small",
					class: normalizeClass(_ctx.$style.toggle),
					"aria-expanded": expanded.value,
					"aria-controls": unref(listId),
					"data-testid": "agent-test-run-tools-toggle",
					onClick: _cache[0] || (_cache[0] = ($event) => expanded.value = !expanded.value)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(hiddenCount.value > 0 ? unref(i18n).baseText("agents.testRun.tools.showMore", { interpolate: { count: String(hiddenCount.value) } }) : unref(i18n).baseText("agents.testRun.tools.showLess")), 1)]),
					_: 1
				}, 8, [
					"class",
					"aria-expanded",
					"aria-controls"
				])) : createCommentVNode("", true)
			], 2)], 10, _hoisted_1$13)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	notice: "_notice_x7gbm_1",
	group: "_group_x7gbm_15",
	header: "_header_x7gbm_22",
	headerIcon: "_headerIcon_x7gbm_29",
	headerText: "_headerText_x7gbm_35",
	title: "_title_x7gbm_42",
	list: "_list_x7gbm_46",
	row: "_row_x7gbm_55",
	nameLine: "_nameLine_x7gbm_65",
	name: "_name_x7gbm_65",
	kind: "_kind_x7gbm_82",
	detail: "_detail_x7gbm_88",
	toggle: "_toggle_x7gbm_92"
} }]]);
// src/features/ai/shared/agentsChat/displayGroups.ts
/** Values of the `kind` tag that tells the `DisplayGroup` variants apart. */
var DISPLAY_GROUP_KIND = {
	/** A notice about background jobs of the agent that came to an end. */
	BACKGROUND_JOB_SIGNAL: "backgroundJobSignal",
	/** One user or assistant message that the list does not fold. */
	MESSAGE: "message",
	/** Consecutive tool-only assistant messages folded into one block. */
	TOOL_RUN: "toolRun"
};
function isGroupable(message) {
	return message.role === CHAT_MESSAGE_ROLE.ASSISTANT && !!message.toolCalls?.length && !message.content.trim();
}
/** Whether the group is the notice of a stopped turn, which the list shows as a status line. */
function isStoppedGroup(group) {
	return group.kind === DISPLAY_GROUP_KIND.MESSAGE && isStoppedMessage(group.message);
}
function isAssistantGroup(group) {
	return group.kind === DISPLAY_GROUP_KIND.TOOL_RUN || group.kind === DISPLAY_GROUP_KIND.MESSAGE && group.message.role === CHAT_MESSAGE_ROLE.ASSISTANT;
}
function executionIdForGroup(group) {
	return group.kind === DISPLAY_GROUP_KIND.TOOL_RUN ? group.executionId : group.message.executionId;
}
/**
* Keep one reasoning block at the head of each assistant run. The first group
* exists from the start of the stream, so the block does not move while later
* groups stream in below it.
* The notice of a stopped turn ends the run, so the block stays above it.
*/
function moveThinkingToRunHead(groups) {
	let run = [];
	let executionId;
	const flush = () => {
		if (run.length === 0) return;
		const segments = run.flatMap((group) => group.thinkingSegments);
		for (const group of run) group.thinkingSegments = [];
		run[0].thinkingSegments = segments;
		if (run.length > 1) run[0].runTail = run[run.length - 1];
		run = [];
		executionId = void 0;
	};
	for (const group of groups) {
		if (!isAssistantGroup(group) || isStoppedGroup(group)) {
			flush();
			continue;
		}
		const groupExecutionId = executionIdForGroup(group);
		if (executionId !== void 0 && groupExecutionId !== void 0 && executionId !== groupExecutionId) flush();
		run.push(group);
		executionId ??= groupExecutionId;
	}
	flush();
}
/**
* Whether `message` may join an open toolRun. Same-turn live streams often
* lack executionId until `done`; those still fold. Distinct defined ids
* (suspended vs resumed HITL executions) must stay separate so Fix CTA
* handoff uses the turn that owns the errored tool.
*/
function canAppendToToolRun(last, message) {
	if (last.finalMessage || message.stopReport || isStoppedMessage(message)) return false;
	if (last.executionId !== void 0 && message.executionId !== void 0 && last.executionId !== message.executionId) return false;
	return true;
}
/**
* Merge two records of the same tool call: messages are now stored both when a
* stream suspends and again on completion, so history can carry the same
* toolCallId twice (open, then resolved). Ported from master's undrained-stream
* fix (#32119).
*/
function mergeToolCall(previous, next) {
	const merged = {
		...previous,
		...next,
		input: next.input ?? previous.input,
		startTime: previous.startTime ?? next.startTime,
		endTime: next.endTime ?? previous.endTime,
		canceled: next.canceled ?? previous.canceled
	};
	return {
		...merged,
		displaySummary: summariseToolCall(merged.tool, merged.output, merged.input)
	};
}
function appendToolCalls(existing, next) {
	const merged = [...existing];
	const indexByToolCallId = /* @__PURE__ */ new Map();
	for (const [index, toolCall] of merged.entries()) if (toolCall.toolCallId) indexByToolCallId.set(toolCall.toolCallId, index);
	for (const toolCall of next) {
		if (!toolCall.toolCallId) {
			merged.push(toolCall);
			continue;
		}
		const index = indexByToolCallId.get(toolCall.toolCallId);
		if (index === void 0) {
			indexByToolCallId.set(toolCall.toolCallId, merged.length);
			merged.push(toolCall);
			continue;
		}
		merged[index] = mergeToolCall(merged[index], toolCall);
	}
	return merged;
}
/** Keeps the first stop code. A turn records one model-guardrail stop. */
function keepGuardrailStop(current, next) {
	return current ?? next;
}
function appendBudgetNotices(existing, next) {
	if (!next?.length) return existing;
	const merged = [...existing];
	for (const notice of next) if (!merged.some((item) => item.code === notice.code)) merged.push(notice);
	return merged;
}
function appendGuardrailNotices(existing, next) {
	if (!next?.length) return existing;
	const merged = [...existing];
	for (const notice of next) if (!merged.some((item) => item.code === notice.code && item.reason === notice.reason)) merged.push(notice);
	return merged;
}
function appendHostEvents(group, message) {
	if (!message.hostEvents?.length) return;
	group.hostEvents = appendHostEventSources(group.hostEvents ?? [], message);
}
function appendInteractivePayloads(existing, next) {
	let merged = existing;
	for (const payload of next) {
		const index = merged.findIndex((existingPayload) => existingPayload.toolCallId === payload.toolCallId);
		if (index === -1) merged = [...merged, payload];
		else merged = merged.map((existingPayload, i) => i === index ? payload : existingPayload);
	}
	return merged;
}
function buildDisplayGroups(messages) {
	const groups = [];
	for (const message of messages) {
		if (message.role === CHAT_MESSAGE_ROLE.ASSISTANT && message.backgroundJobSignal) {
			if (message.backgroundJobSignal.tasks.length > 0) groups.push({
				kind: DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL,
				id: `${message.executionId ?? message.id}:background-job-signal`,
				signal: message.backgroundJobSignal
			});
			if (!message.content && !message.toolCalls?.length && !getMessageThinkingSegments(message).length && !getMessageInteractives(message).length && !message.attachments?.length && !message.hostEvents?.length && !message.guardrailStopCode) continue;
		}
		if (isGroupable(message)) {
			const last = groups[groups.length - 1];
			if (last?.kind === DISPLAY_GROUP_KIND.TOOL_RUN && canAppendToToolRun(last, message)) {
				last.toolCalls = appendToolCalls(last.toolCalls, message.toolCalls ?? []);
				last.thinkingSegments.push(...getMessageThinkingSegments(message));
				last.active ||= message.status === "streaming";
				last.interactives = appendInteractivePayloads(last.interactives, getMessageInteractives(message));
				last.budgetNotices = appendBudgetNotices(last.budgetNotices, message.budgetNotices);
				last.guardrailNotices = appendGuardrailNotices(last.guardrailNotices, message.guardrailNotices);
				last.guardrailStopCode = keepGuardrailStop(last.guardrailStopCode, message.guardrailStopCode);
				last.awaitingInput = last.interactives.some((payload) => payload.resolvedAt === void 0);
				last.executionId ??= message.executionId;
				appendHostEvents(last, message);
				continue;
			}
			const group = {
				kind: DISPLAY_GROUP_KIND.TOOL_RUN,
				id: message.id,
				thinkingSegments: getMessageThinkingSegments(message),
				active: message.status === "streaming",
				awaitingInput: message.status === "awaitingUser",
				toolCalls: [...message.toolCalls ?? []],
				interactives: getMessageInteractives(message),
				budgetNotices: appendBudgetNotices([], message.budgetNotices),
				guardrailNotices: appendGuardrailNotices([], message.guardrailNotices),
				...message.guardrailStopCode ? { guardrailStopCode: message.guardrailStopCode } : {},
				...message.executionId ? { executionId: message.executionId } : {}
			};
			appendHostEvents(group, message);
			groups.push(group);
			continue;
		}
		if (message.role === CHAT_MESSAGE_ROLE.ASSISTANT) {
			const last = groups[groups.length - 1];
			if (last?.kind === DISPLAY_GROUP_KIND.TOOL_RUN && canAppendToToolRun(last, message)) {
				last.finalMessage = message;
				last.executionId ??= message.executionId;
				last.thinkingSegments.push(...getMessageThinkingSegments(message));
				last.active ||= message.status === "streaming";
				if (message.toolCalls?.length) last.toolCalls = appendToolCalls(last.toolCalls, message.toolCalls);
				last.interactives = appendInteractivePayloads(last.interactives, getMessageInteractives(message));
				last.budgetNotices = appendBudgetNotices(last.budgetNotices, message.budgetNotices);
				last.guardrailNotices = appendGuardrailNotices(last.guardrailNotices, message.guardrailNotices);
				last.guardrailStopCode = keepGuardrailStop(last.guardrailStopCode, message.guardrailStopCode);
				last.awaitingInput = last.interactives.some((payload) => payload.resolvedAt === void 0);
				appendHostEvents(last, message);
				continue;
			}
		}
		groups.push({
			kind: DISPLAY_GROUP_KIND.MESSAGE,
			id: message.id,
			message,
			thinkingSegments: message.role === CHAT_MESSAGE_ROLE.ASSISTANT ? getMessageThinkingSegments(message) : []
		});
	}
	moveThinkingToRunHead(groups);
	return groups;
}
// src/features/agents/components/AgentChatMemoryUsed.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var memoriesCountLabelKey = "agents.builder.quickActions.memoriesUsed.count";
var keyMemoryLabelKey = "agents.builder.quickActions.memoriesUsed.keyMemory";
var AgentChatMemoryUsed_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatMemoryUsed",
	props: { memories: {} },
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const memories = computed(() => props.memories);
		const isOpen = ref(false);
		function onOpenChange(open) {
			isOpen.value = open;
			emit("update:open", open);
		}
		function splitKeyMemory(text) {
			return text.split(/(?<=[.!?])\s+/).filter((part) => part.length > 0);
		}
		return (_ctx, _cache) => {
			return memories.value.length > 0 ? (openBlock(), createBlock(unref(N8nHoverCard_default), {
				key: 0,
				open: isOpen.value,
				"onUpdate:open": [_cache[0] || (_cache[0] = ($event) => isOpen.value = $event), onOpenChange],
				"open-delay": 400,
				"close-delay": 0,
				side: "bottom",
				align: "end",
				"side-offset": 8,
				"max-width": "24rem",
				"max-height": "280px",
				"enable-scrolling": ""
			}, {
				trigger: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.trigger) }, [createVNode(unref(N8nIcon_default), {
					icon: "brain",
					size: "small"
				}), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText(memoriesCountLabelKey, {
					adjustToNumber: memories.value.length,
					interpolate: { count: String(memories.value.length) }
				})), 1)], 2)]),
				content: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(memories.value, (memory) => {
					return openBlock(), createElementBlock("div", {
						key: memory.id,
						class: normalizeClass(_ctx.$style.memorySection)
					}, [createVNode(unref(N8nText_default), {
						step: "sm",
						bold: "",
						class: normalizeClass(_ctx.$style.label)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(keyMemoryLabelKey)), 1)]),
						_: 1
					}, 8, ["class"]), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.keyMemoryList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(splitKeyMemory(memory.keyMemory), (sentence, sentenceIndex) => {
						return openBlock(), createElementBlock("li", { key: `${memory.id}-${sentenceIndex}` }, [createVNode(unref(N8nText_default), {
							step: "sm",
							tag: "p",
							class: normalizeClass(_ctx.$style.keyMemory)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(sentence), 1)]),
							_: 2
						}, 1032, ["class"])]);
					}), 128))], 2)], 2);
				}), 128))]),
				_: 1
			}, 8, ["open"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	trigger: "_trigger_elzef_1",
	keyMemoryList: "_keyMemoryList_elzef_13",
	memorySection: "_memorySection_elzef_26",
	keyMemory: "_keyMemory_elzef_13"
} }]]);
// src/features/agents/components/AgentChatBackgroundJobSignal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentChatBackgroundJobSignal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatBackgroundJobSignal",
	props: {
		signal: {},
		projectId: {},
		agentId: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const files = computed(() => props.signal.tasks.flatMap((job) => job.files ?? []));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createVNode(unref(AiActivityStep_default), {
				label: unref(i18n).baseText("agents.chat.backgroundTasks.resultsReceived"),
				"wrap-content": "",
				"data-testid": "agent-chat-background-job-signal"
			}, {
				default: withCtx(() => [createBaseVNode("ul", { class: normalizeClass(_ctx.$style.jobs) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(props.signal.tasks, (job) => {
					return openBlock(), createElementBlock("li", {
						key: job.id,
						class: normalizeClass(_ctx.$style.job)
					}, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-dark",
						class: normalizeClass(_ctx.$style.title)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(job.title), 1)]),
						_: 2
					}, 1032, ["class"]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.outcome) }, [createVNode(unref(N8nIcon_default), {
						icon: job.status === "completed" ? "circle-check" : "circle-x",
						class: normalizeClass(_ctx.$style.statusIcon),
						"data-status": job.status,
						size: "small"
					}, null, 8, [
						"icon",
						"class",
						"data-status"
					]), createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(BACKGROUND_JOB_STATUS_LABEL_KEYS)[job.status])), 1)]),
						_: 2
					}, 1024)], 2)], 2);
				}), 128))], 2)]),
				_: 1
			}, 8, ["label"]), files.value.length && __props.projectId && __props.agentId ? (openBlock(), createBlock(AgentChatMessageAttachments_default, {
				key: 0,
				class: normalizeClass(_ctx.$style.files),
				attachments: files.value,
				"project-id": __props.projectId,
				"agent-id": __props.agentId
			}, null, 8, [
				"class",
				"attachments",
				"project-id",
				"agent-id"
			])) : createCommentVNode("", true)]);
		};
	}
}), [["__cssModules", { "$style": {
	jobs: "_jobs_98v80_450",
	job: "_job_98v80_450",
	files: "_files_98v80_465",
	title: "_title_98v80_469",
	outcome: "_outcome_98v80_473",
	statusIcon: "_statusIcon_98v80_480",
	fadeIn: "_fadeIn_98v80_1",
	shimmer: "_shimmer_98v80_1",
	spin: "_spin_98v80_1",
	"skeleton-pulse": "_skeleton-pulse_98v80_1",
	opacityPulse: "_opacityPulse_98v80_1",
	popoverIn: "_popoverIn_98v80_1",
	collapsibleSlideDown: "_collapsibleSlideDown_98v80_1",
	collapsibleSlideUp: "_collapsibleSlideUp_98v80_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_98v80_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_98v80_1",
	blurSwapIn: "_blurSwapIn_98v80_1",
	blurSwapOut: "_blurSwapOut_98v80_1",
	pulse: "_pulse_98v80_1",
	pulseGlow: "_pulseGlow_98v80_1",
	pulseGlowDelayed: "_pulseGlowDelayed_98v80_1",
	fade: "_fade_98v80_1",
	fadeInUp: "_fadeInUp_98v80_1",
	fadeInDown: "_fadeInDown_98v80_1",
	fadeInLeft: "_fadeInLeft_98v80_1",
	fadeInRight: "_fadeInRight_98v80_1",
	fadeOut: "_fadeOut_98v80_1",
	fadeOutDown: "_fadeOutDown_98v80_1",
	fadeOutUp: "_fadeOutUp_98v80_1",
	fadeOutLeft: "_fadeOutLeft_98v80_1",
	fadeOutRight: "_fadeOutRight_98v80_1",
	ping: "_ping_98v80_1",
	blinkBackground: "_blinkBackground_98v80_1",
	typingBlink: "_typingBlink_98v80_1"
} }]]);
// src/features/agents/components/AgentChatHostEvents.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$12 = ["data-placement"];
var AgentChatHostEvents_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatHostEvents",
	props: { items: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.items.length ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.events)
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item) => {
				return openBlock(), createElementBlock("div", {
					key: unref(hostEventIdentity)(item.event),
					"data-testid": "agent-chat-host-event",
					"data-placement": item.placement,
					class: normalizeClass({ [_ctx.$style.start]: item.placement === unref(HOST_EVENT_PLACEMENT).START })
				}, [(openBlock(), createBlock(resolveDynamicComponent(item.component), {
					event: item.event,
					message: item.message
				}, null, 8, ["event", "message"]))], 10, _hoisted_1$12);
			}), 128))], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	events: "_events_1mu73_3",
	start: "_start_1mu73_8"
} }]]);
// src/features/agents/components/AgentChatMessageActions.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/AgentChatMessageActions.vue
var AgentChatMessageActions_default = /* @__PURE__ */ defineComponent({
	__name: "AgentChatMessageActions",
	props: {
		content: {},
		canSendToAssistant: { type: Boolean }
	},
	emits: ["sendToAssistant"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(ChatActions_default), {
				content: props.content,
				"data-test-id": "agent-chat-message-actions",
				"copy-test-id": "agent-chat-message-copy",
				"read-aloud-test-id": "agent-chat-message-read-aloud"
			}, {
				default: withCtx(() => [__props.canSendToAssistant ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					placement: "bottom",
					"show-after": 300,
					content: unref(i18n).baseText("agents.builder.preview.sendToAssistant")
				}, {
					default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						variant: "ghost",
						icon: "square-arrow-out-up-right",
						size: "small",
						"icon-size": "medium",
						"data-test-id": "agent-chat-message-send-to-assistant",
						"aria-label": unref(i18n).baseText("agents.builder.preview.sendToAssistant"),
						onClick: _cache[0] || (_cache[0] = ($event) => emit("sendToAssistant"))
					}, null, 8, ["aria-label"])]),
					_: 1
				}, 8, ["content"])) : createCommentVNode("", true), renderSlot(_ctx.$slots, "extra-actions")]),
				_: 3
			}, 8, ["content"]);
		};
	}
});
// src/features/ai/shared/components/ToolResult/ToolResultJson.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var ToolResultJson_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultJson",
	props: { value: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataBlock_default, {
				value: __props.value,
				class: normalizeClass(_ctx.$style.json)
			}, null, 8, ["value", "class"]);
		};
	}
}), [["__cssModules", { "$style": { json: "_json_1u0e1_1" } }]]);
// src/features/ai/shared/components/ToolResult/ToolResultCode.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ToolResultCode_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultCode",
	props: { code: {} },
	setup(__props) {
		const props = __props;
		const clipboard = useClipboard();
		const copied = ref(false);
		async function handleCopy() {
			await clipboard.copy(props.code);
			copied.value = true;
			setTimeout(() => {
				copied.value = false;
			}, 2e3);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.wrapper) }, [createVNode(unref(N8nIconButton_default), {
				icon: copied.value ? "check" : "copy",
				variant: "ghost",
				size: "xsmall",
				class: normalizeClass(_ctx.$style.copyBtn),
				onClick: handleCopy
			}, null, 8, ["icon", "class"]), createBaseVNode("pre", { class: normalizeClass(_ctx.$style.code) }, toDisplayString(props.code), 3)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_fhwvd_1",
	copyBtn: "_copyBtn_fhwvd_5",
	code: "_code_fhwvd_16"
} }]]);
// src/features/ai/shared/components/ToolResult/ToolResultImage.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$11 = ["src"];
var ToolResultImage_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultImage",
	props: {
		data: {},
		mimeType: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("img", {
				src: `data:${__props.mimeType};base64,${__props.data}`,
				class: normalizeClass(_ctx.$style.image)
			}, null, 10, _hoisted_1$11);
		};
	}
}), [["__cssModules", { "$style": { image: "_image_1l1xi_2" } }]]);
// src/features/ai/shared/components/ToolResult/ToolResultFile.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$10 = ["src", "title"];
var ToolResultFile_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultFile",
	props: {
		data: {},
		mimeType: {}
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("iframe", {
				src: `data:${__props.mimeType};base64,${__props.data}`,
				class: normalizeClass(_ctx.$style.file),
				title: unref(i18n).baseText("binaryDataDisplay.filePreview")
			}, null, 10, _hoisted_1$10);
		};
	}
}), [["__cssModules", { "$style": { file: "_file_vywdb_2" } }]]);
// src/features/ai/shared/components/ToolResult/ToolResultText.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ToolResultText_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultText",
	props: { text: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nMarkdown_default), {
				class: normalizeClass(_ctx.$style.text),
				content: __props.text
			}, null, 8, ["class", "content"]);
		};
	}
}), [["__cssModules", { "$style": { text: "_text_1xizi_2" } }]]);
// src/features/ai/shared/components/ToolResult/ToolResultRenderer.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ToolResultRenderer_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultRenderer",
	props: {
		result: {},
		toolName: {},
		toolArgs: {}
	},
	setup(__props) {
		const props = __props;
		function normalizeImageContentItem(item) {
			if (typeof item.data !== "string") return null;
			switch (item.type) {
				case "image": return typeof item.mimeType === "string" ? {
					type: "image",
					data: item.data,
					mimeType: item.mimeType
				} : null;
				case "image-data": return typeof item.mediaType === "string" ? {
					type: "image",
					data: item.data,
					mimeType: item.mediaType
				} : null;
				case "media":
				case "file-data": return typeof item.mediaType === "string" && item.mediaType.startsWith("image/") ? {
					type: "image",
					data: item.data,
					mimeType: item.mediaType
				} : null;
				default: return null;
			}
		}
		function normalizeContentItem(item) {
			if (!isRecord(item) || typeof item.type !== "string") return null;
			if (item.type === "text" && typeof item.text === "string") return {
				type: "text",
				text: item.text
			};
			if (item.type === "file" && typeof item.mediaType === "string" && isRecord(item.data) && item.data.type === "data" && typeof item.data.data === "string") return item.mediaType.startsWith("image/") ? {
				type: "image",
				data: item.data.data,
				mimeType: item.mediaType
			} : {
				type: "resource",
				resource: {
					uri: "",
					blob: item.data.data,
					mimeType: item.mediaType
				}
			};
			if (item.type === "file-data" && typeof item.mediaType === "string" && typeof item.data === "string" && !item.mediaType.startsWith("image/")) return {
				type: "resource",
				resource: {
					uri: "",
					blob: item.data,
					mimeType: item.mediaType
				}
			};
			return normalizeImageContentItem(item);
		}
		function normalizeContentItems(items) {
			const content = items.map(normalizeContentItem).filter((item) => item !== null);
			return content.length > 0 ? content : null;
		}
		function extractMcpContent(result) {
			if (Array.isArray(result)) return normalizeContentItems(result);
			if (isRecord(result) && "content" in result && Array.isArray(result.content)) return normalizeContentItems(result.content);
			if (isRecord(result) && result.type === "content" && Array.isArray(result.value)) return normalizeContentItems(result.value);
			return null;
		}
		function detectType(result) {
			if (extractMcpContent(result) !== null) return "content";
			if (isCodeToolCall(props.toolName, props.toolArgs)) return "code";
			if (isTableToolCall(props.toolName, props.toolArgs) && result && typeof result === "object") return "table";
			return "json";
		}
		const resultType = computed(() => detectType(props.result));
		const contentItems = computed(() => extractMcpContent(props.result));
		const codeContent = computed(() => extractToolCallCode(props.toolName, props.toolArgs, props.result));
		const tableRows = computed(() => extractTableRows(props.result));
		return (_ctx, _cache) => {
			return resultType.value === "content" && contentItems.value ? (openBlock(), createBlock(unref(AiActivityStepResultSection_default), { key: 0 }, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.contentList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(contentItems.value, (item, idx) => {
					return openBlock(), createElementBlock(Fragment, { key: idx }, [item.type === "image" ? (openBlock(), createBlock(ToolResultImage_default, {
						key: 0,
						data: item.data,
						"mime-type": item.mimeType
					}, null, 8, ["data", "mime-type"])) : item.type === "resource" && item.resource.mimeType ? (openBlock(), createBlock(ToolResultFile_default, {
						key: 1,
						data: item.resource.blob,
						"mime-type": item.resource.mimeType
					}, null, 8, ["data", "mime-type"])) : item.type === "text" ? (openBlock(), createBlock(ToolResultText_default, {
						key: 2,
						text: item.text
					}, null, 8, ["text"])) : createCommentVNode("", true)], 64);
				}), 128))], 2)]),
				_: 1
			})) : resultType.value === "code" && codeContent.value ? (openBlock(), createBlock(unref(AiActivityStepResultSection_default), { key: 1 }, {
				default: withCtx(() => [createVNode(ToolResultCode_default, { code: codeContent.value }, null, 8, ["code"])]),
				_: 1
			})) : resultType.value === "table" && tableRows.value ? (openBlock(), createBlock(unref(AiActivityStepResultSection_default), { key: 2 }, {
				default: withCtx(() => [createVNode(ToolResultTable_default, { rows: tableRows.value }, null, 8, ["rows"])]),
				_: 1
			})) : (openBlock(), createBlock(ToolResultJson_default, {
				key: 3,
				value: props.result
			}, null, 8, ["value"]));
		};
	}
}), [["__cssModules", { "$style": { contentList: "_contentList_1ooyo_2" } }]]);
// src/features/ai/shared/composables/useThinkingWords.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** How long each thinking word shows. */
var THINKING_WORD_ROTATION_MS = 2e3;
/** Words for any generic thinking state. */
var GENERAL_THINKING_WORD_KEYS = [
	"instanceAi.thinkingWord.general.thinking",
	"instanceAi.thinkingWord.general.working",
	"instanceAi.thinkingWord.general.considering",
	"instanceAi.thinkingWord.general.reasoning",
	"instanceAi.thinkingWord.general.analyzing",
	"instanceAi.thinkingWord.general.assessing",
	"instanceAi.thinkingWord.general.evaluating",
	"instanceAi.thinkingWord.general.exploring",
	"instanceAi.thinkingWord.general.interpreting",
	"instanceAi.thinkingWord.general.preparing",
	"instanceAi.thinkingWord.general.organizing",
	"instanceAi.thinkingWord.general.formulating",
	"instanceAi.thinkingWord.general.stillWorking",
	"instanceAi.thinkingWord.general.consideringOptions",
	"instanceAi.thinkingWord.general.workingThroughDetails",
	"instanceAi.thinkingWord.general.weighingTheOptions",
	"instanceAi.thinkingWord.general.consideringTheContext",
	"instanceAi.thinkingWord.general.consideringAnApproach",
	"instanceAi.thinkingWord.general.makingSenseOfTheRequest",
	"instanceAi.thinkingWord.general.reasoningThroughTheDetails",
	"instanceAi.thinkingWord.general.preparingAResponse",
	"instanceAi.thinkingWord.general.developingAResponse",
	"instanceAi.thinkingWord.general.formingAnAnswer",
	"instanceAi.thinkingWord.general.connectingIdeas",
	"instanceAi.thinkingWord.general.followingTheLogic",
	"instanceAi.thinkingWord.general.joiningTheDots",
	"instanceAi.thinkingWord.general.findingAPathThrough",
	"instanceAi.thinkingWord.general.untanglingTheLogic",
	"instanceAi.thinkingWord.general.puttingThePiecesTogether",
	"instanceAi.thinkingWord.general.findingTheMissingLink",
	"instanceAi.thinkingWord.general.findingHowThingsFit",
	"instanceAi.thinkingWord.general.puttingIdeasInOrder",
	"instanceAi.thinkingWord.general.mappingOutPossibilities",
	"instanceAi.thinkingWord.general.givingTheIdeaSomeStructure",
	"instanceAi.thinkingWord.general.tracingTheConnections"
];
/** Workflow words. They are confusing in other chats, so they show only while a workflow builds. */
var WORKFLOW_THINKING_WORD_KEYS = [
	"instanceAi.thinkingWord.workflow.consideringTheBranches",
	"instanceAi.thinkingWord.workflow.workingOutTheIfs",
	"instanceAi.thinkingWord.workflow.sortingTheIfsAndThens",
	"instanceAi.thinkingWord.workflow.workingOutWhatFollows",
	"instanceAi.thinkingWord.workflow.wiringUpAThought",
	"instanceAi.thinkingWord.workflow.fromIdeaToWorkflow",
	"instanceAi.thinkingWord.workflow.fromThisToThat",
	"instanceAi.thinkingWord.workflow.betweenTriggerAndOutcome",
	"instanceAi.thinkingWord.workflow.aThoughtBranchesOut",
	"instanceAi.thinkingWord.workflow.routingAFewIdeas",
	"instanceAi.thinkingWord.workflow.mappingTheWhatAndHow",
	"instanceAi.thinkingWord.workflow.turningIdeasIntoLogic",
	"instanceAi.thinkingWord.workflow.givingTheLogicAShape"
];
/** The thinking word of the thread, for each place that would show the generic "Thinking". */
var ThinkingWordKey = Symbol("ThinkingWord");
function pickRandom(items) {
	return items[Math.floor(Math.random() * items.length)];
}
/**
* A thinking word while the thread is active, a different one every rotation.
* A word repeats in a thread only after all words showed.
*/
function useThinkingWordRotation(options) {
	const i18n = useI18n();
	const used = /* @__PURE__ */ new Set();
	const current = ref();
	function next() {
		const words = options.building?.() ? [...GENERAL_THINKING_WORD_KEYS, ...WORKFLOW_THINKING_WORD_KEYS] : GENERAL_THINKING_WORD_KEYS;
		let unused = words.filter((key) => !used.has(key));
		if (unused.length === 0) {
			words.forEach((key) => used.delete(key));
			unused = words.filter((key) => key !== current.value);
		}
		current.value = pickRandom(unused);
		used.add(current.value);
	}
	const rotation = useIntervalFn(next, THINKING_WORD_ROTATION_MS, { immediate: false });
	if (options.threadId) watch(options.threadId, () => used.clear());
	watch(options.active, (active) => {
		if (active) {
			next();
			rotation.resume();
		} else {
			rotation.pause();
			current.value = void 0;
		}
	}, { immediate: true });
	return computed(() => current.value ? i18n.baseText(current.value) : void 0);
}
// src/features/ai/shared/components/AiActivityTrace/useThinkingLabel.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** Formats seconds as `45s` or `1m 12s`. */
function formatThinkingDuration(totalSec) {
	if (totalSec < 60) return `${totalSec}s`;
	return `${Math.floor(totalSec / 60)}m ${totalSec % 60}s`;
}
/**
* Label of a thinking step. While active, it rotates thinking words, such as
* "Pondering…". The trace text shows only in the
* collapsed content. `meta` holds the elapsed time. When done, it reads "Thought for Ns".
*/
function useThinkingLabel(source) {
	const i18n = useI18n();
	const nowMs = ref(Date.now());
	const activeSinceMs = ref(null);
	const settledElapsedSec = ref(0);
	let ticker = null;
	const isCounting = computed(() => source().active && source().awaitingInput !== true);
	/** Rotates only while no caller label replaces it. */
	const thinkingWord = useThinkingWordRotation({ active: () => isCounting.value && !source().activityLabel && !source().idleLabel });
	const elapsedSec = computed(() => {
		const live = activeSinceMs.value === null ? 0 : Math.max(0, Math.floor((nowMs.value - activeSinceMs.value) / 1e3));
		return settledElapsedSec.value + live;
	});
	function stopTicker() {
		if (ticker) {
			clearInterval(ticker);
			ticker = null;
		}
	}
	watch(isCounting, (counting) => {
		if (counting) {
			nowMs.value = Date.now();
			activeSinceMs.value = Date.now();
			ticker ??= setInterval(() => {
				nowMs.value = Date.now();
			}, 1e3);
			return;
		}
		/** A pause for input starts the count again, so the wait does not count as thinking. */
		settledElapsedSec.value = source().awaitingInput === true ? 0 : elapsedSec.value;
		activeSinceMs.value = null;
		stopTicker();
	}, { immediate: true });
	onUnmounted(stopTicker);
	const label = computed(() => {
		const { active, awaitingInput, durationSec, activityLabel, idleLabel, settledLabel } = source();
		if (!active) {
			if (settledLabel) return settledLabel;
			const observed = settledElapsedSec.value >= 1 ? settledElapsedSec.value : void 0;
			const duration = durationSec === void 0 ? observed : observed === void 0 ? durationSec : Math.max(durationSec, observed);
			return duration === void 0 ? i18n.baseText("ai.thinking.doneFallback") : i18n.baseText("ai.thinking.done", { interpolate: { duration: formatThinkingDuration(duration) } });
		}
		if (awaitingInput === true) return i18n.baseText("ai.thinking.waitingForInput");
		return activityLabel ?? idleLabel ?? thinkingWord.value ?? i18n.baseText("ai.thinking.active");
	});
	return {
		label,
		labelKey: computed(() => {
			const { active, awaitingInput, activityLabel } = source();
			return active && awaitingInput !== true && activityLabel ? "activity" : label.value;
		}),
		meta: computed(() => isCounting.value && elapsedSec.value >= 1 ? formatThinkingDuration(elapsedSec.value) : void 0)
	};
}
// src/features/ai/shared/components/AiActivityTrace/AiActivityThinkingStep.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var AiActivityThinkingStep_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AiActivityThinkingStep",
	props: {
		segments: {},
		active: { type: Boolean },
		awaitingInput: {
			type: Boolean,
			default: false
		},
		durationSec: { default: void 0 },
		activityLabel: { default: void 0 },
		idleLabel: { default: void 0 },
		settledLabel: { default: void 0 },
		testId: { default: "ai-thinking-step" }
	},
	setup(__props) {
		const props = __props;
		const slots = useSlots();
		const { label, labelKey, meta } = useThinkingLabel(() => props);
		/** Providers can send empty segments. They would show as blank rows. */
		const visibleSegments = computed(() => props.segments.filter((segment) => segment.content.trim().length > 0));
		const hasContent = computed(() => visibleSegments.value.length > 0 || Boolean(slots.prepend));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(AiActivityStep_default), {
				label: unref(label),
				meta: unref(meta),
				loading: props.active && !props.awaitingInput,
				"has-content": hasContent.value,
				"data-test-id": props.testId,
				"data-active": String(props.active)
			}, {
				label: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, [createVNode(Transition, {
					mode: "out-in",
					"enter-active-class": _ctx.$style.labelEnterActive,
					"leave-active-class": _ctx.$style.labelLeaveActive,
					"enter-from-class": _ctx.$style.labelEnterFrom,
					"leave-to-class": _ctx.$style.labelLeaveTo
				}, {
					default: withCtx(() => [(openBlock(), createElementBlock("span", {
						key: unref(labelKey),
						class: normalizeClass(_ctx.$style.labelWord),
						"data-test-id": "ai-thinking-step-label"
					}, toDisplayString(unref(label)), 3))]),
					_: 1
				}, 8, [
					"enter-active-class",
					"leave-active-class",
					"enter-from-class",
					"leave-to-class"
				])], 2)]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.panel) }, [renderSlot(_ctx.$slots, "prepend"), (openBlock(true), createElementBlock(Fragment, null, renderList(visibleSegments.value, (segment, index) => {
					return openBlock(), createElementBlock("div", {
						key: segment.id ?? index,
						class: normalizeClass(_ctx.$style.segment),
						"data-test-id": "ai-thinking-step-segment"
					}, [createVNode(ChatMarkdown_default, {
						content: segment.content.trim(),
						streaming: props.active && index === visibleSegments.value.length - 1
					}, null, 8, ["content", "streaming"])], 2);
				}), 128))], 2)]),
				_: 3
			}, 8, [
				"label",
				"meta",
				"loading",
				"has-content",
				"data-test-id",
				"data-active"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	label: "_label_zgd65_123",
	labelWord: "_labelWord_zgd65_128",
	labelEnterActive: "_labelEnterActive_zgd65_136",
	labelLeaveActive: "_labelLeaveActive_zgd65_137",
	labelEnterFrom: "_labelEnterFrom_zgd65_141",
	labelLeaveTo: "_labelLeaveTo_zgd65_146",
	panel: "_panel_zgd65_157",
	segment: "_segment_zgd65_196"
} }]]);
// src/features/ai/shared/components/AiActivityTrace/groupActivityItems.ts
/**
* Puts adjacent tool calls into one group. By default a single call stays a row;
* `minGroupSize: 1` groups it too.
*/
function groupActivityItems(items, { minGroupSize = 2 } = {}) {
	const result = [];
	let run = [];
	function flush() {
		if (run.length >= minGroupSize) result.push({
			kind: "tools",
			id: `tools-${run[0].id}`,
			items: run
		});
		else result.push(...run);
		run = [];
	}
	for (const item of items) {
		if (item.kind === "tool") {
			run.push(item);
			continue;
		}
		flush();
		result.push(item);
	}
	flush();
	return result;
}
/** A group shimmers while one of its calls runs. A waiting call does not count. */
function isToolGroupLoading(group) {
	return group.items.some((item) => item.loading === true && item.waiting !== true);
}
/** True when the body of a tool call has something to show. */
function hasToolBody(item) {
	return Boolean(item.details) || item.input !== void 0 || item.output !== void 0 || item.outputView !== void 0 || (item.children?.length ?? 0) > 0;
}
// src/features/ai/shared/components/AiActivityTrace/AiActivityTrace.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AiActivityTrace_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AiActivityTrace",
	props: {
		items: {},
		groupSingleTool: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		/**
		* Hooks for content that only one feature has. The trace renders all
		* shared presentation itself.
		*/
		const i18n = useI18n();
		const renderItems = computed(() => groupActivityItems(props.items, { minGroupSize: props.groupSingleTool ? 1 : 2 }));
		/** Renders the rows of a single call without a group around them. */
		const PassThrough = (_, { slots }) => slots.default?.();
		function toolsOf(item) {
			if (item.kind === "tools") return item.items;
			return item.kind === "tool" ? [item] : [];
		}
		function wrapperFor(item) {
			return item.kind === "tools" ? AiActivityStepGroup_default : PassThrough;
		}
		function wrapperProps(item) {
			if (item.kind !== "tools") return {};
			return {
				label: i18n.baseText("instanceAi.activitySummary.toolCalls", {
					adjustToNumber: item.items.length,
					interpolate: { count: String(item.items.length) }
				}),
				size: "medium",
				loading: isToolGroupLoading(item)
			};
		}
		function toolArgs(tool) {
			return isRecord(tool.input) ? tool.input : void 0;
		}
		return (_ctx, _cache) => {
			const _component_AiActivityTrace = resolveComponent("AiActivityTrace", true);
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.trace),
				"data-test-id": "ai-activity-trace"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(renderItems.value, (item) => {
				return openBlock(), createElementBlock(Fragment, { key: item.id }, [item.kind === "thinking" ? (openBlock(), createBlock(AiActivityThinkingStep_default, {
					key: 0,
					segments: item.segments,
					active: item.active,
					"awaiting-input": item.awaitingInput,
					"duration-sec": item.durationSec,
					"activity-label": item.activityLabel,
					"idle-label": item.idleLabel,
					"settled-label": item.settledLabel,
					"test-id": item.testId
				}, createSlots({ _: 2 }, [_ctx.$slots["thinking-prepend"] ? {
					name: "prepend",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "thinking-prepend", { item })]),
					key: "0"
				} : void 0]), 1032, [
					"segments",
					"active",
					"awaiting-input",
					"duration-sec",
					"activity-label",
					"idle-label",
					"settled-label",
					"test-id"
				])) : item.kind === "tool" || item.kind === "tools" ? (openBlock(), createBlock(resolveDynamicComponent(wrapperFor(item)), mergeProps({
					key: 1,
					ref_for: true
				}, wrapperProps(item)), {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(toolsOf(item), (tool) => {
						return openBlock(), createElementBlock(Fragment, { key: tool.id }, [
							renderSlot(_ctx.$slots, "before-tool", { item: tool }),
							createVNode(unref(AiActivityStep_default), {
								label: tool.label,
								loading: tool.loading,
								error: tool.error,
								"error-icon": tool.errorIcon,
								"error-icon-color": tool.errorIconColor,
								"hide-error-callout": tool.hideErrorCallout,
								"has-content": tool.hasContent ?? unref(hasToolBody)(tool),
								"data-test-id": "ai-activity-tool"
							}, createSlots({
								default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolBody) }, [
									tool.children?.length ? (openBlock(), createBlock(_component_AiActivityTrace, {
										key: 0,
										items: tool.children,
										"group-single-tool": __props.groupSingleTool,
										class: normalizeClass(_ctx.$style.children),
										"data-test-id": "ai-activity-tool-children"
									}, null, 8, [
										"items",
										"group-single-tool",
										"class"
									])) : createCommentVNode("", true),
									tool.details ? (openBlock(), createBlock(unref(AiActivityStepResultSection_default), { key: 1 }, {
										default: withCtx(() => [createVNode(ChatMarkdown_default, {
											content: tool.details,
											"data-test-id": "ai-activity-tool-details"
										}, null, 8, ["content"])]),
										_: 2
									}, 1024)) : createCommentVNode("", true),
									tool.input !== void 0 ? (openBlock(), createBlock(ToolResultJson_default, {
										key: 2,
										value: tool.input
									}, null, 8, ["value"])) : createCommentVNode("", true),
									tool.outputView ? (openBlock(), createBlock(resolveDynamicComponent(tool.outputView.component), mergeProps({
										key: 3,
										ref_for: true
									}, tool.outputView.props), null, 16)) : tool.output !== void 0 ? (openBlock(), createBlock(ToolResultRenderer_default, {
										key: 4,
										result: tool.output,
										"tool-name": tool.toolName,
										"tool-args": toolArgs(tool)
									}, null, 8, [
										"result",
										"tool-name",
										"tool-args"
									])) : createCommentVNode("", true)
								], 2)]),
								_: 2
							}, [tool.customErrorCallout ? {
								name: "errorCallout",
								fn: withCtx(() => [renderSlot(_ctx.$slots, "tool-error-callout", { item: tool })]),
								key: "0"
							} : void 0]), 1032, [
								"label",
								"loading",
								"error",
								"error-icon",
								"error-icon-color",
								"hide-error-callout",
								"has-content"
							]),
							renderSlot(_ctx.$slots, "after-tool", { item: tool })
						], 64);
					}), 128))]),
					_: 2
				}, 1040)) : item.kind === "step" ? (openBlock(), createBlock(unref(AiActivityStep_default), {
					key: 2,
					label: item.label,
					loading: item.loading,
					error: item.error,
					"has-content": Boolean(item.description),
					"data-test-id": item.testId
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						tag: "div",
						size: "small",
						color: "text-base",
						class: normalizeClass(_ctx.$style.description)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.description), 1)]),
						_: 2
					}, 1032, ["class"])]),
					_: 2
				}, 1032, [
					"label",
					"loading",
					"error",
					"has-content",
					"data-test-id"
				])) : createCommentVNode("", true)], 64);
			}), 128))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	trace: "_trace_qcvuf_1",
	toolBody: "_toolBody_qcvuf_7",
	children: "_children_qcvuf_15",
	description: "_description_qcvuf_19"
} }]]);
// src/features/agents/utils/agent-plan.ts
var import_omit = /* @__PURE__ */ __toESM(require_omit(), 1);
var itemFields = {
	id: stringType().uuid(),
	title: stringType().min(1),
	description: stringType().optional(),
	resultSummary: stringType().optional(),
	status: enumType([
		"pending",
		"in_progress",
		"paused",
		"done",
		"failed",
		"cancelled"
	])
};
var taskSchema = objectType({
	...itemFields,
	kind: literalType("task"),
	jobId: stringType().uuid().optional()
});
var groupSchema = objectType({
	...itemFields,
	kind: literalType("group"),
	tasks: arrayType(taskSchema)
});
var planSchema = objectType({
	planId: stringType().uuid(),
	revision: numberType().int().positive(),
	closed: booleanType(),
	startedAt: stringType().datetime().nullable().optional(),
	lastActivityAt: stringType().datetime().nullable().optional(),
	finishedAt: stringType().datetime().nullable().optional(),
	closedAt: stringType().datetime().nullable().optional(),
	document: objectType({
		title: stringType().min(1),
		presentation: objectType({
			label: stringType().trim().min(1),
			detail: stringType().trim().min(1).optional()
		}).optional(),
		items: arrayType(discriminatedUnionType("kind", [taskSchema, groupSchema]))
	})
});
var planToolNames = /* @__PURE__ */ new Set([
	"create_plan",
	"read_plan",
	"update_plan",
	"close_plan"
]);
var planErrorSchema = objectType({ error: stringType() });
function isRecoverablePlanError(call) {
	if (!planToolNames.has(call.tool) || call.tool === "read_plan" || call.canceled || call.state !== TOOL_CALL_STATE.ERROR && call.state !== TOOL_CALL_STATE.DONE) return false;
	const result = planErrorSchema.safeParse(call.output);
	return result.success && ["invalid_plan", "conflict"].includes(result.data.error);
}
/** Lists the tasks that count for plan progress. A group without tasks counts as one task. */
function getAgentPlanTasks(plan) {
	return plan.document.items.flatMap((item) => item.kind === "group" && item.tasks.length ? item.tasks : [item]);
}
function isAgentPlanFinished(plan) {
	const tasks = getAgentPlanTasks(plan);
	return plan.closed || tasks.length > 0 && tasks.every((item) => [
		"done",
		"failed",
		"cancelled"
	].includes(item.status));
}
/** Live messages can arrive before the execution ID. Keep one key for their turn. */
function messageTurnIds(messages) {
	const ids = /* @__PURE__ */ new Map();
	let turn = [];
	let executionId;
	const flush = () => {
		const key = executionId ?? turn[0]?.id;
		if (key) for (const message of turn) ids.set(message.id, key);
		turn = [];
		executionId = void 0;
	};
	for (const message of messages) {
		if (message.role !== "assistant" || message.stopReport) {
			flush();
			continue;
		}
		if (executionId && message.executionId && executionId !== message.executionId) flush();
		turn.push(message);
		executionId ??= message.executionId;
	}
	flush();
	return ids;
}
var backgroundJobReceiptSchema = objectType({
	jobId: stringType(),
	status: enumType(["started", "running_in_background"])
});
function taskSummaryTurnIds(messages, turnIds) {
	const executions = /* @__PURE__ */ new Set();
	const continued = /* @__PURE__ */ new Set();
	for (const message of messages) {
		const key = turnIds.get(message.id);
		if (!key) continue;
		if (message.backgroundJobSignal?.isFinal) executions.add(key);
		for (const call of message.toolCalls ?? []) {
			if (call.state !== TOOL_CALL_STATE.DONE || call.canceled) continue;
			if (backgroundJobReceiptSchema.safeParse(call.output).success) continued.add(key);
			if (!planToolNames.has(call.tool)) continue;
			const plan = planSchema.safeParse(call.output);
			if (!plan.success) continue;
			if (!isAgentPlanFinished(plan.data)) executions.delete(key);
			else if (["update_plan", "close_plan"].includes(call.tool)) executions.add(key);
		}
	}
	for (const key of continued) executions.delete(key);
	return executions;
}
/** Put one summary at the end of each task result turn, including saved turns. */
function getTaskSummaryGroupIds(messages, groups) {
	const turnIds = messageTurnIds(messages);
	return lastSummaryGroupIds(groups, turnIds, taskSummaryTurnIds(messages, turnIds));
}
function lastSummaryGroupIds(groups, turnIds, executions) {
	const lastGroups = /* @__PURE__ */ new Map();
	for (const group of groups) {
		const key = turnIds.get(group.id);
		if (key && executions.has(key)) lastGroups.set(key, group.id);
	}
	return new Set(lastGroups.values());
}
var comparisonDocumentSchema = planSchema.shape.document.passthrough().extend({ items: arrayType(discriminatedUnionType("kind", [taskSchema.passthrough(), groupSchema.passthrough().extend({ tasks: arrayType(taskSchema.passthrough()) })])) });
var comparisonPlanSchema = planSchema.extend({ document: comparisonDocumentSchema });
var taskUpdateSchema = taskSchema.partial().required({ id: true }).passthrough().extend({ resultSummary: stringType().nullable().optional() });
var itemUpdateSchema = taskUpdateSchema.extend({
	kind: enumType(["task", "group"]).optional(),
	tasks: arrayType(taskUpdateSchema).optional()
});
var updateInputSchema = objectType({
	planId: stringType().uuid(),
	expectedRevision: numberType().int().positive(),
	document: comparisonDocumentSchema.partial().extend({
		presentation: planSchema.shape.document.shape.presentation.unwrap().partial().extend({ detail: stringType().trim().min(1).nullable().optional() }).strict().nullable().optional(),
		items: arrayType(itemUpdateSchema).optional()
	}),
	removeItemIds: arrayType(stringType().uuid()).optional()
}).strict();
var progressFields = [
	"title",
	"status",
	"resultSummary",
	"startedAt",
	"endedAt"
];
function planSubstance(document) {
	return {
		...(0, import_omit.default)(document, ["presentation", "items"]),
		items: document.items.map((item) => ({
			...(0, import_omit.default)(item, progressFields),
			...item.kind === "group" ? { tasks: item.tasks.map((task) => (0, import_omit.default)(task, progressFields)) } : {}
		}))
	};
}
function itemsHaveOnlyProgressUpdates(items, updates) {
	const previousItems = new Map(items.map((item) => [item.id, item]));
	const updatedIds = /* @__PURE__ */ new Set();
	return updates.every((update) => {
		const previous = previousItems.get(update.id);
		if (!previous || updatedIds.has(update.id)) return false;
		updatedIds.add(update.id);
		if (!Object.entries((0, import_omit.default)(update, [...progressFields, "tasks"])).every(([field, value]) => (0, import_isEqual.default)(previous[field], value))) return false;
		return update.tasks === void 0 || previous.kind === "group" && itemsHaveOnlyProgressUpdates(previous.tasks, update.tasks);
	});
}
function isProgressUpdate(previous, update) {
	return !update.removeItemIds?.length && Object.entries((0, import_omit.default)(update.document, ["presentation", "items"])).every(([field, value]) => (0, import_isEqual.default)(previous[field], value)) && itemsHaveOnlyProgressUpdates(previous.items, update.document.items ?? []);
}
function buildAgentPlanDisplayGroups(messages) {
	const plans = /* @__PURE__ */ new Map();
	const hiddenCalls = /* @__PURE__ */ new Set();
	for (const message of messages) for (const call of message.toolCalls ?? []) {
		if (!planToolNames.has(call.tool)) continue;
		hiddenCalls.delete(call.toolCallId);
		if (call.canceled) continue;
		if (call.state === TOOL_CALL_STATE.DONE && call.output !== void 0) {
			if (call.tool === "read_plan" && call.output === null) plans.clear();
			const result = comparisonPlanSchema.safeParse(call.output);
			if (!result.success) continue;
			const current = result.data;
			const revisions = plans.get(current.planId) ?? /* @__PURE__ */ new Map();
			const previous = revisions.get(current.revision - 1);
			if (call.tool === "update_plan" && previous && !previous.closed && !current.closed && (0, import_isEqual.default)(planSubstance(previous.document), planSubstance(current.document))) hiddenCalls.add(call.toolCallId);
			revisions.set(current.revision, current);
			plans.set(current.planId, revisions);
		} else if (call.tool === "update_plan" && (call.state === TOOL_CALL_STATE.PENDING || call.state === TOOL_CALL_STATE.RUNNING || call.state === TOOL_CALL_STATE.DONE && call.output === void 0)) {
			const input = updateInputSchema.safeParse(call.input);
			if (!input.success) continue;
			const previous = plans.get(input.data.planId)?.get(input.data.expectedRevision);
			if (previous && !previous.closed && isProgressUpdate(previous.document, input.data)) hiddenCalls.add(call.toolCallId);
		}
	}
	const turnIds = messageTurnIds(messages);
	const summaryTurns = taskSummaryTurnIds(messages, turnIds);
	const groups = buildDisplayGroups(messages.map((message) => message.backgroundJobSignal?.isFinal && summaryTurns.has(turnIds.get(message.id) ?? "") ? {
		...message,
		backgroundJobSignal: void 0
	} : message));
	const summaryGroupIds = lastSummaryGroupIds(groups, turnIds, summaryTurns);
	return groups.flatMap((group) => {
		if (group.kind === DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL) return [group];
		if (group.kind === DISPLAY_GROUP_KIND.MESSAGE) return [{
			...group,
			message: {
				...group.message,
				toolCalls: group.message.toolCalls?.filter((call) => !hiddenCalls.has(call.toolCallId))
			}
		}];
		const toolCalls = group.toolCalls.filter((call) => !hiddenCalls.has(call.toolCallId));
		if (!summaryGroupIds.has(group.id) && !toolCalls.length && !group.active && !group.finalMessage?.content.trim() && !group.finalMessage?.attachments?.length && !group.finalMessage?.renderParts?.length && !group.thinkingSegments.length && !group.budgetNotices.length && !group.guardrailNotices.length && !group.guardrailStopCode && !group.interactives.length && !group.hostEvents?.length) return [];
		return [{
			...group,
			toolCalls
		}];
	});
}
// src/features/agents/utils/write-todos-tool.ts
/**
* Name of the SDK tool the parent agent calls to maintain a structured task list.
* Mirrors `WRITE_TODOS_TOOL_NAME` in `@n8n/agents` (not FE-importable).
*/
var WRITE_TODOS_TOOL_NAME = "write_todos";
var todoStatusSchema = enumType([
	"pending",
	"in_progress",
	"completed",
	"blocked",
	"cancelled"
]);
var todoDifficultySchema = enumType(SUB_AGENT_TASK_DIFFICULTIES);
var todoItemSchema = objectType({
	id: stringType().min(1),
	content: stringType().min(1),
	status: todoStatusSchema,
	difficulty: todoDifficultySchema.optional(),
	delegateHint: objectType({
		subAgentId: stringType().optional(),
		expectedOutput: stringType().optional()
	}).optional()
});
var writeTodosOutputSchema = objectType({
	status: literalType("ok"),
	todoCount: numberType(),
	todos: arrayType(todoItemSchema)
});
var writeTodosFailedOutputSchema = objectType({
	status: literalType("failed"),
	error: stringType()
});
var STATUS_I18N_KEY = {
	in_progress: "agents.chat.writeTodos.status.inProgress",
	pending: "agents.chat.writeTodos.status.pending",
	completed: "agents.chat.writeTodos.status.completed",
	blocked: "agents.chat.writeTodos.status.blocked",
	cancelled: "agents.chat.writeTodos.status.cancelled"
};
var STATUS_ORDER = [
	"in_progress",
	"pending",
	"completed",
	"blocked",
	"cancelled"
];
function isWriteTodosTool(toolName) {
	return toolName === WRITE_TODOS_TOOL_NAME;
}
function parseWriteTodosOutput(output) {
	const result = writeTodosOutputSchema.safeParse(output);
	return result.success ? result.data : void 0;
}
function parseWriteTodosFailedOutput(output) {
	const result = writeTodosFailedOutputSchema.safeParse(output);
	return result.success ? result.data : void 0;
}
function formatWriteTodosErrorText(output) {
	const failed = parseWriteTodosFailedOutput(output);
	if (failed) {
		const error = failed.error.trim();
		return error.length > 0 ? error : void 0;
	}
	if (typeof output === "string") {
		const trimmed = output.trim();
		return trimmed.length > 0 ? trimmed : void 0;
	}
}
function writeTodosLabel(i18n) {
	return i18n.baseText("agents.chat.writeTodos.label");
}
function countIncompleteTodos(todos) {
	return todos.filter((todo) => todo.status !== "completed").length;
}
function writeTodosSummaryLabel(i18n, incompleteTodoCount) {
	if (incompleteTodoCount === 0) return i18n.baseText("agents.chat.writeTodos.summary.done");
	const key = incompleteTodoCount === 1 ? "agents.chat.writeTodos.summary.one" : "agents.chat.writeTodos.summary.other";
	return i18n.baseText(key, { interpolate: { count: String(incompleteTodoCount) } });
}
function writeTodosStatusLabel(i18n, status) {
	return i18n.baseText(STATUS_I18N_KEY[status]);
}
function writeTodosDifficultyLabel(i18n, difficulty) {
	return i18n.baseText(SUB_AGENT_DIFFICULTY_I18N_KEY[difficulty]);
}
function formatTodoItem(todo, i18n, subAgentNameById) {
	const hints = [];
	if (todo.difficulty) hints.push(`${i18n.baseText("agents.chat.writeTodos.hint.difficulty")}: ${writeTodosDifficultyLabel(i18n, todo.difficulty)}`);
	if (todo.delegateHint?.subAgentId) {
		const displayName = resolveSubAgentIdForDisplay(todo.delegateHint.subAgentId, subAgentNameById ?? /* @__PURE__ */ new Map());
		hints.push(`${i18n.baseText("agents.chat.writeTodos.hint.subAgent")}: ${displayName}`);
	}
	if (todo.delegateHint?.expectedOutput) hints.push(`${i18n.baseText("agents.chat.writeTodos.hint.expectedOutput")}: ${todo.delegateHint.expectedOutput}`);
	const suffix = hints.length > 0 ? ` _(${hints.join("; ")})_` : "";
	return `- ${todo.content}${suffix}`;
}
/** Format parsed write_todos output as Markdown for the expandable details panel. */
function formatWriteTodosMarkdown(output, i18n, subAgentNameById) {
	const errorText = formatWriteTodosErrorText(output);
	if (errorText) return errorText;
	const parsed = parseWriteTodosOutput(output);
	if (!parsed || !i18n || parsed.todos.length === 0) return void 0;
	const sections = [];
	for (const status of STATUS_ORDER) {
		const items = parsed.todos.filter((todo) => todo.status === status);
		if (items.length === 0) continue;
		sections.push(`**${writeTodosStatusLabel(i18n, status)}**`);
		sections.push(items.map((todo) => formatTodoItem(todo, i18n, subAgentNameById)).join("\n"));
	}
	return sections.join("\n\n");
}
// src/features/agents/utils/tool-call-details.ts
function isSettledState(state) {
	return state === TOOL_CALL_STATE.DONE || state === TOOL_CALL_STATE.ERROR;
}
function formatDelegateDetails(output, i18n) {
	const parsed = parseDelegateOutput(output);
	if (!parsed) return void 0;
	const answer = parsed.answer?.trim();
	if (answer) return answer;
	const error = parsed.error?.trim();
	if (error) return formatDelegateError(error, i18n);
}
function formatExpandableDetails(toolName, output, i18n, subAgentNameById) {
	if (isDelegateSubAgentTool(toolName)) return formatDelegateDetails(output, i18n);
	if (isWriteTodosTool(toolName)) return formatWriteTodosMarkdown(output, i18n, subAgentNameById);
}
/**
* Returns Markdown/text for the expandable tool-call details panel.
* Only `delegate_subagent` and `write_todos` have purpose-built detail views;
* other tools are not expandable until their UX is designed.
*/
function getToolCallDetails(tc, i18n, subAgentNameById) {
	if (!isSettledState(tc.state)) return void 0;
	return formatExpandableDetails(tc.tool, tc.output, i18n, subAgentNameById);
}
// src/features/agents/composables/useAgentActivityItems.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function hasToolData(tc) {
	return tc.input !== void 0 || tc.output !== void 0;
}
/** A delegated child's live steps map to the same items as the parent's own steps. */
function childToolCalls(steps) {
	return steps.map((step) => ({
		tool: step.toolName,
		toolCallId: step.toolCallId,
		state: step.running ? TOOL_CALL_STATE.RUNNING : TOOL_CALL_STATE.DONE
	}));
}
/**
* Traces recorded before empty segments were dropped can still carry reasoning
* the provider never revealed, which would render as blank rows.
*/
function childReasoningSegments(childProgress) {
	return childProgress.reasoningSegments.filter((segment) => segment.content.length > 0);
}
function isChildReasoningActive(childProgress) {
	return childReasoningSegments(childProgress).some((segment) => segment.endTime === void 0);
}
function formatToolData(value) {
	if (typeof value === "string") return value;
	return JSON.stringify(value, null, 2) ?? String(value);
}
function isEmptyToolErrorPayload(value) {
	if (value === void 0 || value === null) return true;
	if (typeof value === "string") return value.trim().length === 0;
	if (typeof value === "object" && !Array.isArray(value)) return Object.keys(value).length === 0;
	return false;
}
function isToolStepLoading(tc) {
	return tc.state === TOOL_CALL_STATE.PENDING || tc.state === TOOL_CALL_STATE.RUNNING || tc.state === TOOL_CALL_STATE.SUSPENDED;
}
/** A call that waits for a person or a platform does not make its group shimmer. */
function isToolStepWaiting(tc) {
	return tc.state === TOOL_CALL_STATE.SUSPENDED;
}
function isCanceledToolCall(tc) {
	return tc.canceled === true || tc.state === TOOL_CALL_STATE.CANCELLED || tc.state === TOOL_CALL_STATE.ERROR && tc.output === "Error: Tool call stopped by guardrail: tasks-cancelled";
}
/** The policy refusal of a failed call, if a policy blocked it. */
function toolStepRefusal(tc) {
	if (tc.state !== TOOL_CALL_STATE.ERROR) return void 0;
	return parseToolPolicyRefusal(tc.output);
}
/** The guardrail stop of a failed call, if a tool guardrail stopped it. */
function toolStepGuardrailStop(tc) {
	return parseGuardrailStop(tc);
}
/** A guardrail stop carries the callout's shared info blue, not danger. */
var GUARDRAIL_STOP_ICON_COLOR = "--icon-color--info";
function toolStepErrorIcon(tc) {
	if (toolStepRefusal(tc)) return "lock";
	if (toolStepGuardrailStop(tc)) return "crosshair";
}
function toolStepErrorIconColor(tc) {
	return toolStepGuardrailStop(tc) ? GUARDRAIL_STOP_ICON_COLOR : void 0;
}
/** The refusal payload is for the model; the callout explains it to the user. */
function showToolOutput(tc) {
	return tc.output !== void 0 && !toolStepRefusal(tc);
}
function toolCallsNeedSubAgentNames(toolCalls) {
	return toolCalls.some((tc) => {
		if (isDelegateSubAgentTool(tc.tool)) return true;
		if (!isWriteTodosTool(tc.tool)) return false;
		return parseWriteTodosOutput(tc.output)?.todos.some((todo) => Boolean(todo.delegateHint?.subAgentId)) ?? false;
	});
}
/**
* Maps the tool calls and thinking of an Agents run to the rows of the shared
* activity trace. Only the mapping is specific to Agents.
*/
function useAgentActivityItems(options) {
	const i18n = useI18n();
	const hostToolStepLabel = inject(AGENT_TOOL_STEP_LABEL_KEY, void 0);
	const interactionExtensions = inject(AGENTS_CHAT_INTERACTION_EXTENSIONS, void 0);
	const { subAgentNameById } = useSubAgentNames(toRef(() => options.projectId() ?? ""), () => toolCallsNeedSubAgentNames(options.toolCalls()));
	const { skillWorkflowName } = useSkillWorkflowToolNames(() => options.toolCalls().map(({ tool }) => tool));
	function toolStepLabel(tc, isCompact = false) {
		if (isDelegateSubAgentTool(tc.tool)) return i18n.baseText("agents.chat.delegate.labelFallback");
		if (isWriteTodosTool(tc.tool)) return writeTodosLabel(i18n);
		const hostLabel = hostToolStepLabel?.(tc.tool, tc.input);
		if (hostLabel) return hostLabel;
		/** The compact "Memory noted" label only applies once the call has finished. */
		return skillWorkflowName(tc.tool) ?? resolveToolNameForDisplay(tc.tool, i18n, isCompact ? tc.output : void 0);
	}
	function toolStepMetadata(tc) {
		if (isCanceledToolCall(tc)) return [i18n.baseText("agentSessions.status.cancelled")];
		if (tc.inputRejected) return [i18n.baseText("agents.chat.toolStep.inputRejected")];
		if (isDelegateSubAgentTool(tc.tool)) return [resolveSubAgentName(tc.input, subAgentNameById.value), getDelegateDifficultySummary(tc.input, i18n)].filter((part) => Boolean(part));
		if (isWriteTodosTool(tc.tool)) {
			const parsed = parseWriteTodosOutput(tc.output);
			if (parsed) return [writeTodosSummaryLabel(i18n, countIncompleteTodos(parsed.todos))];
		}
		if (tc.displaySummary) return [tc.displaySummary];
		return [];
	}
	function toolStepView(tc) {
		const isCompact = tc.state === TOOL_CALL_STATE.DONE && isCompactToolName(tc.tool, tc.output);
		const details = isCompact ? "" : getToolCallDetails(tc, i18n, subAgentNameById.value) ?? "";
		const metadata = toolStepMetadata(tc);
		const hasChildProgress = Boolean(tc.childProgress);
		return {
			label: [toolStepLabel(tc, isCompact), ...metadata].join(" · "),
			details,
			hasRawData: !isCompact && details.length === 0 && hasToolData(tc) && !hasChildProgress,
			expandable: !isCompact && (details.length > 0 || hasToolData(tc) || hasChildProgress)
		};
	}
	function toolStepError(tc) {
		if (isCanceledToolCall(tc)) return void 0;
		if (isRecoverablePlanError(tc)) return i18n.baseText("agents.chat.plan.error.rejected");
		if (tc.state !== TOOL_CALL_STATE.ERROR) return void 0;
		const refusal = toolStepRefusal(tc);
		if (refusal) {
			const { scope } = getViolationVerdict(refusal.violations[0]);
			return i18n.baseText(SCOPE_LABEL_KEY[scope ?? "instance"]);
		}
		const stop = toolStepGuardrailStop(tc);
		if (stop) return i18n.baseText(guardrailStopLabelKey(stop), { interpolate: { type: i18n.baseText(guardrailStopType(stop)) } });
		if (isEmptyToolErrorPayload(tc.output)) return i18n.baseText("agents.chat.toolError.generic");
		return formatToolData(tc.output);
	}
	function hideToolErrorCallout(tc, showFix) {
		if (toolStepRefusal(tc)) return false;
		if (toolStepGuardrailStop(tc)) return true;
		return isRecoverablePlanError(tc) || showFix && tc.state === TOOL_CALL_STATE.ERROR;
	}
	/** A host renderer replaces the default output view. */
	function toolOutputView(tc) {
		const extensions = interactionExtensions?.value ?? [];
		const component = extensions.length > 0 ? findToolOutputRenderer(tc, extensions) : void 0;
		if (!component) return void 0;
		return {
			component,
			props: {
				toolCall: tc,
				label: i18n.baseText("agentSessions.timeline.output")
			}
		};
	}
	/** Steps of a delegated agent, in the same order as a run: thinking, tools, then the answer. */
	function childItems(tc) {
		const childProgress = tc.childProgress;
		if (!childProgress) return void 0;
		const segments = childReasoningSegments(childProgress);
		return [...segments.length > 0 ? [{
			kind: "thinking",
			id: `${tc.toolCallId}-thinking`,
			segments,
			active: isChildReasoningActive(childProgress),
			testId: "agent-chat-delegate-child-thinking"
		}] : [], ...childToolCalls(childProgress.steps).map((child) => toolItem(child, false))];
	}
	function toolItem(tc, showFix) {
		const view = toolStepView(tc);
		const outputView = view.hasRawData && showToolOutput(tc) ? toolOutputView(tc) : void 0;
		return {
			kind: "tool",
			id: tc.toolCallId,
			label: view.label,
			toolName: tc.tool,
			loading: isToolStepLoading(tc),
			waiting: isToolStepWaiting(tc),
			error: toolStepError(tc),
			errorIcon: toolStepErrorIcon(tc),
			errorIconColor: toolStepErrorIconColor(tc),
			hideErrorCallout: hideToolErrorCallout(tc, showFix),
			customErrorCallout: Boolean(toolStepRefusal(tc)),
			details: view.details || tc.childProgress?.text || void 0,
			input: view.hasRawData ? tc.input : void 0,
			output: view.hasRawData && showToolOutput(tc) && !outputView ? tc.output : void 0,
			outputView,
			children: childItems(tc),
			hasContent: view.expandable,
			payload: tc
		};
	}
	/** Rows of one run, in the same order as Instance AI: thinking, then the tool calls. */
	function activityItems(block) {
		const { thinking, toolCalls, showFix = false } = block;
		return [...thinking && thinking.segments.length > 0 ? [{
			kind: "thinking",
			id: "thinking",
			segments: thinking.segments,
			active: thinking.active,
			awaitingInput: thinking.awaitingInput,
			durationSec: thinking.durationSec,
			idleLabel: thinking.idleLabel,
			testId: "agent-chat-thinking-block"
		}] : [], ...toolCalls.map((tc) => toolItem(tc, showFix))];
	}
	/** Failed calls that the assistant can try to fix. */
	function fixableFailures(toolCalls, dismissedToolCallIds) {
		const failures = [];
		for (const toolCall of toolCalls) {
			if (dismissedToolCallIds.has(toolCall.toolCallId)) continue;
			if (isCanceledToolCall(toolCall)) continue;
			if (toolCall.state !== TOOL_CALL_STATE.ERROR) continue;
			/** A test run blocked the call on purpose, so there is nothing to fix. */
			if (toolCall.simulation?.route === "blocked") continue;
			if (isRecoverablePlanError(toolCall)) continue;
			/** The assistant cannot lift a policy. */
			if (toolStepRefusal(toolCall)) continue;
			/** A guardrail stops by design; fixing the agent does not change that. */
			if (toolStepGuardrailStop(toolCall)) continue;
			const error = toolStepError(toolCall)?.trim();
			if (!error) continue;
			failures.push({
				toolCallId: toolCall.toolCallId,
				toolName: toolCall.tool,
				toolDisplayName: toolStepLabel(toolCall),
				error,
				...toolCall.startTime !== void 0 ? { startedAt: toolCall.startTime } : {},
				...toolCall.endTime !== void 0 ? { endedAt: toolCall.endTime } : {}
			});
		}
		return failures;
	}
	return {
		activityItems,
		fixableFailures,
		toolStepLabel
	};
}
// src/features/agents/composables/useToolPolicyRefusalText.ts
var REASON_KEY = {
	instance: "agents.chat.toolPolicyRefusal.reason",
	project: "agents.chat.toolPolicyRefusal.reason.project",
	optIn: "agents.chat.toolPolicyRefusal.reason.optIn",
	generic: "agents.chat.toolPolicyRefusal.reason"
};
function useToolPolicyRefusalText() {
	const i18n = useI18n();
	const nodeTypesStore = useNodeTypesStore();
	const credentialsStore = useCredentialsStore();
	function nodeTypeName(type) {
		const base = getGeneratedToolVariantBase(type, nodeTypesStore.getNodeType);
		return nodeTypesStore.getNodeType(base ?? type)?.displayName;
	}
	/** Undefined until the types are loaded, so callers show a readable fallback, not a type id. */
	function subjectName(violation) {
		const { subject, subjectType } = violation;
		if (!subject) return void 0;
		return subjectType === "credentialType" ? credentialsStore.getCredentialTypeByName(subject)?.displayName : nodeTypeName(subject);
	}
	/** The agent builder does not load node or credential types up front. */
	async function loadSubjectTypes(refusal) {
		const types = new Set(refusal.violations.map((v) => v.subjectType));
		await Promise.all([types.has("credentialType") ? credentialsStore.fetchCredentialTypes(false) : void 0, types.has("nodeType") ? nodeTypesStore.loadNodeTypesIfNotLoaded() : void 0]);
	}
	function reason(violation, fallbackName) {
		const message = getRestrictionMessage(getViolationVerdict(violation), violation.projectId);
		return i18n.baseText(REASON_KEY[message], { interpolate: { name: subjectName(violation) ?? fallbackName } });
	}
	return {
		subjectName,
		reason,
		loadSubjectTypes
	};
}
// src/features/agents/components/AgentChatToolPolicyRefusal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$9 = { "data-test-id": "agent-chat-tool-policy-refusal" };
// src/features/agents/components/AgentChatToolPolicyRefusal.vue
var AgentChatToolPolicyRefusal_default = /* @__PURE__ */ defineComponent({
	__name: "AgentChatToolPolicyRefusal",
	props: {
		refusal: {},
		fallbackName: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const { subjectName, reason, loadSubjectTypes } = useToolPolicyRefusalText();
		const isContactAdminOpen = ref(false);
		const reasonText = computed(() => [...new Set(props.refusal.violations.map((v) => reason(v, props.fallbackName)))].join(" "));
		const firstViolation = computed(() => props.refusal.violations[0]);
		const adminSubject = computed(() => subjectName(firstViolation.value) ?? props.fallbackName);
		const adminSubjectKind = computed(() => firstViolation.value.subjectType === "credentialType" ? "credential" : "node");
		const { copy: contactCopy } = useRestrictionContact(() => getViolationVerdict(firstViolation.value), () => firstViolation.value.projectId);
		onMounted(() => {
			loadSubjectTypes(props.refusal).catch(() => void 0);
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", _hoisted_1$9, [
				createTextVNode(toDisplayString(reasonText.value) + " ", 1),
				createVNode(unref(N8nLink_default), {
					underline: "",
					size: "small",
					"data-test-id": "agent-chat-tool-policy-refusal-contact-admin",
					onClick: _cache[0] || (_cache[0] = withModifiers(($event) => isContactAdminOpen.value = true, ["prevent"]))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(contactCopy).action)), 1)]),
					_: 1
				}),
				createVNode(unref(ContactAdminModal_default), {
					"telemetry-source": "agent_chat",
					open: isContactAdminOpen.value,
					"onUpdate:open": _cache[1] || (_cache[1] = ($event) => isContactAdminOpen.value = $event),
					"type-name": adminSubject.value,
					kind: adminSubjectKind.value,
					audience: unref(contactCopy).audience
				}, null, 8, [
					"open",
					"type-name",
					"kind",
					"audience"
				])
			]);
		};
	}
});
// src/features/agents/utils/toolCallSimulation.ts
var TOOL_CALL_ROUTE_DISPLAY = {
	simulated: {
		variant: "simulated",
		labelKey: "agents.testRun.toolCall.route.simulated",
		icon: "flask-conical"
	},
	simulated_made_up: {
		variant: "simulated_made_up",
		labelKey: "agents.testRun.toolCall.route.simulatedMadeUp",
		icon: "sparkles"
	},
	blocked: {
		variant: "blocked",
		labelKey: "agents.testRun.toolCall.route.blocked",
		icon: "ban"
	},
	simulator_gap: {
		variant: "simulator_gap",
		labelKey: "agents.testRun.toolCall.route.simulatorGap",
		icon: "square-dashed"
	}
};
var TOOL_CALL_REASON_KEYS = {
	served_from_world: "agents.testRun.toolCall.reason.servedFromWorld",
	invented_by_llm: "agents.testRun.toolCall.reason.inventedByLlm",
	unsupported_by_simulator: "agents.testRun.toolCall.reason.unsupportedBySimulator",
	simulator_unavailable: "agents.testRun.toolCall.reason.simulatorUnavailable",
	not_simulatable: "agents.testRun.toolCall.reason.notSimulatable"
};
/** What the user can do next when a call was blocked, by reason. */
var TOOL_CALL_BLOCKED_NEXT_STEP_KEYS = {
	unsupported_by_simulator: "agents.testRun.toolCall.blocked.next.unsupportedBySimulator",
	simulator_unavailable: "agents.testRun.toolCall.blocked.next.simulatorUnavailable",
	not_simulatable: "agents.testRun.toolCall.blocked.next.notSimulatable"
};
var TOOL_CALL_BLOCKED_NEXT_STEP_FALLBACK_KEY = "agents.testRun.toolCall.blocked.next.fallback";
function isKnownRoute(route) {
	return route !== "simulator_gap" && Object.hasOwn(TOOL_CALL_ROUTE_DISPLAY, route);
}
/**
* How to show a call, from its route and reason. Unknown routes render no icon.
*/
function getToolCallDisplay(simulation) {
	const { route, reason } = simulation;
	if (!isKnownRoute(route)) return void 0;
	if (route === "blocked" && reason === "unsupported_by_simulator") return TOOL_CALL_ROUTE_DISPLAY.simulator_gap;
	return TOOL_CALL_ROUTE_DISPLAY[route];
}
function getToolCallReasonKey(reason) {
	return Object.hasOwn(TOOL_CALL_REASON_KEYS, reason) ? TOOL_CALL_REASON_KEYS[reason] : void 0;
}
function getToolCallBlockedNextStepKey(reason) {
	return Object.hasOwn(TOOL_CALL_BLOCKED_NEXT_STEP_KEYS, reason) ? TOOL_CALL_BLOCKED_NEXT_STEP_KEYS[reason] ?? TOOL_CALL_BLOCKED_NEXT_STEP_FALLBACK_KEY : TOOL_CALL_BLOCKED_NEXT_STEP_FALLBACK_KEY;
}
// src/features/agents/components/AgentToolCallRouteIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$8 = [
	"aria-label",
	"data-route",
	"data-variant"
];
var AgentToolCallRouteIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentToolCallRouteIcon",
	props: { simulation: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const display = computed(() => getToolCallDisplay(props.simulation));
		const label = computed(() => display.value ? i18n.baseText(display.value.labelKey) : "");
		return (_ctx, _cache) => {
			return display.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				"as-child": "",
				placement: "top",
				content: label.value
			}, {
				default: withCtx(() => [createBaseVNode("span", {
					role: "img",
					"aria-label": label.value,
					class: normalizeClass([_ctx.$style.icon, _ctx.$style[display.value.variant]]),
					"data-route": __props.simulation.route,
					"data-variant": display.value.variant,
					"data-test-id": "agent-tool-call-route-icon"
				}, [createVNode(unref(N8nIcon_default), {
					icon: display.value.icon,
					size: "small",
					"aria-hidden": "true"
				}, null, 8, ["icon"])], 10, _hoisted_1$8)]),
				_: 1
			}, 8, ["content"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	icon: "_icon_cvl8i_2",
	simulated: "_simulated_cvl8i_13",
	simulated_made_up: "_simulated_made_up_cvl8i_18",
	blocked: "_blocked_cvl8i_23",
	simulator_gap: "_simulator_gap_cvl8i_30"
} }]]);
// src/features/agents/components/AgentToolCallRouteRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$7 = [
	"data-tool-call-id",
	"data-route",
	"data-variant"
];
var _hoisted_2$3 = ["title"];
var _hoisted_3$2 = ["id", "data-reason"];
var _hoisted_4$2 = ["title"];
var AgentToolCallRouteRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentToolCallRouteRow",
	props: { call: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const isOpen = ref(false);
		/** Reka only knows the content id after the trigger renders, so the row sets its own. */
		const detailsId = useId();
		const simulation = computed(() => props.call.simulation);
		const display = computed(() => simulation.value ? getToolCallDisplay(simulation.value) : void 0);
		const canExpand = computed(() => display.value !== void 0);
		const ALWAYS_MARKED = /* @__PURE__ */ new Set(["simulated_made_up", "blocked"]);
		const showRouteIcon = computed(() => isOpen.value || display.value !== void 0 && ALWAYS_MARKED.has(display.value.variant));
		const routeLabel = computed(() => display.value ? i18n.baseText(display.value.labelKey) : "");
		const reasonText = computed(() => {
			const key = simulation.value ? getToolCallReasonKey(simulation.value.reason) : void 0;
			return key ? i18n.baseText(key) : "";
		});
		const detail = computed(() => simulation.value?.detail?.trim() ?? "");
		const nextStep = computed(() => simulation.value?.route === "blocked" ? i18n.baseText(getToolCallBlockedNextStepKey(simulation.value.reason)) : "");
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.row),
				"data-tool-call-id": __props.call.toolCallId,
				"data-route": canExpand.value ? simulation.value?.route : void 0,
				"data-variant": display.value?.variant,
				"data-test-id": "agent-tool-call-route-row"
			}, [canExpand.value && simulation.value ? (openBlock(), createBlock(unref(CollapsibleRoot_default), {
				key: 0,
				open: isOpen.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => isOpen.value = $event),
				"unmount-on-hide": false
			}, {
				default: withCtx(() => [createVNode(unref(CollapsibleTrigger_default), { "as-child": "" }, {
					default: withCtx(() => [createVNode(unref(AiActivityStepButton_default), {
						class: normalizeClass(_ctx.$style.header),
						size: "small",
						"full-width": "",
						"aria-controls": unref(detailsId),
						"data-test-id": "agent-tool-call-route-toggle"
					}, createSlots({
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.nameWithChevron) }, [createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.name),
							title: __props.call.toolName,
							"data-test-id": "agent-tool-call-route-tool-name"
						}, toDisplayString(__props.call.toolName), 11, _hoisted_2$3), createVNode(unref(AiActivityStepChevron_default), { open: isOpen.value }, null, 8, ["open"])], 2)]),
						_: 2
					}, [showRouteIcon.value ? {
						name: "suffix",
						fn: withCtx(() => [createVNode(AgentToolCallRouteIcon_default, { simulation: simulation.value }, null, 8, ["simulation"])]),
						key: "0"
					} : void 0]), 1032, ["class", "aria-controls"])]),
					_: 1
				}), createVNode(unref(AnimatedCollapsibleContent_default), null, {
					default: withCtx(() => [createBaseVNode("div", {
						id: unref(detailsId),
						class: normalizeClass(_ctx.$style.details),
						"data-reason": simulation.value.reason,
						"data-test-id": "agent-tool-call-route-details"
					}, [
						createVNode(unref(N8nText_default), {
							size: "small",
							bold: "",
							"data-test-id": "agent-tool-call-route-details-label"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(routeLabel.value), 1)]),
							_: 1
						}),
						reasonText.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-base",
							"data-test-id": "agent-tool-call-route-reason"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(reasonText.value), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						detail.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.detail),
							"data-test-id": "agent-tool-call-route-detail"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(detail.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						nextStep.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							size: "small",
							color: "text-dark",
							class: normalizeClass(_ctx.$style.nextStep),
							"data-test-id": "agent-tool-call-route-next-step"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(nextStep.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 10, _hoisted_3$2)]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"])) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass([_ctx.$style.header, _ctx.$style.static])
			}, [createBaseVNode("span", {
				class: normalizeClass(_ctx.$style.name),
				title: __props.call.toolName,
				"data-test-id": "agent-tool-call-route-tool-name"
			}, toDisplayString(__props.call.toolName), 11, _hoisted_4$2)], 2))], 10, _hoisted_1$7);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_15zp2_2",
	header: "_header_15zp2_8",
	"static": "_static_15zp2_18",
	nameWithChevron: "_nameWithChevron_15zp2_28",
	name: "_name_15zp2_28",
	details: "_details_15zp2_43",
	detail: "_detail_15zp2_43",
	nextStep: "_nextStep_15zp2_57"
} }]]);
// src/features/agents/components/AgentToolCallRouteList.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$6 = ["data-tool-call-id"];
var AgentToolCallRouteList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentToolCallRouteList",
	props: { calls: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("ul", {
				class: normalizeClass(_ctx.$style.list),
				"data-test-id": "agent-tool-call-route-list"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.calls, (call) => {
				return openBlock(), createElementBlock("li", {
					key: call.toolCallId,
					class: normalizeClass(_ctx.$style.item),
					"data-tool-call-id": call.toolCallId,
					"data-test-id": "agent-tool-call-route-item"
				}, [createVNode(AgentToolCallRouteRow_default, { call }, null, 8, ["call"]), renderSlot(_ctx.$slots, "after", { call })], 10, _hoisted_1$6);
			}), 128))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	list: "_list_1xog1_2",
	item: "_item_1xog1_12"
} }]]);
// src/features/agents/components/AgentChatActivity.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var AgentChatActivity_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatActivity",
	props: {
		toolCalls: {},
		thinking: {},
		projectId: {},
		agentId: {},
		canFixWithAssistant: { type: Boolean },
		dismissedToolCallIds: {},
		executionId: {},
		hostEvents: {},
		testRun: { type: Boolean }
	},
	emits: ["fixWithAssistant"],
	setup(__props, { emit: __emit }) {
		/**
		* Agents-only UI around the shared activity trace.
		*
		* The shared `AiActivityTrace` renders all rows, bodies, grouping and the
		* thinking label, the same as in Instance AI. The mapping from tool calls to
		* rows lives in `useAgentActivityItems`. This component adds only the UI
		* that Agents has and Instance AI does not:
		*
		* - Host events: cards from the chat host, before the thinking text and before
		*   the row of their tool call.
		* - Policy refusals: the callout of a call that a type-availability policy
		*   blocked, with a way to contact an admin.
		* - Guardrail stops: the callout of a call that a tool guardrail stopped,
		*   as a standalone row under its step.
		* - Output files: attachments that a tool call returned, under its row.
		* - Fix with assistant: one callout that sends the failed calls of the run to
		*   the assistant.
		* - Test runs: how each simulated call ran, under the steps. The raw calls stay
		*   collapsed in a group, even a single call or a call of a delegated agent.
		*/
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { activityItems, fixableFailures, toolStepLabel } = useAgentActivityItems({
			projectId: () => props.projectId,
			toolCalls: () => props.toolCalls
		});
		const showFix = computed(() => Boolean(props.canFixWithAssistant && props.executionId));
		const items = computed(() => activityItems({
			toolCalls: props.toolCalls,
			thinking: props.thinking,
			showFix: showFix.value
		}));
		const failures = computed(() => showFix.value ? fixableFailures(props.toolCalls, new Set(props.dismissedToolCallIds ?? [])) : []);
		const fixableErrorTexts = computed(() => [...new Set(failures.value.map(({ error }) => error))]);
		const simulatedRouteItems = computed(() => props.toolCalls.filter((tc) => tc.simulation !== void 0).map((tc) => ({
			toolCallId: tc.toolCallId,
			toolName: toolStepLabel(tc),
			simulation: tc.simulation
		})));
		const outputFilesByToolCallId = computed(() => new Map(props.toolCalls.map((tc) => [tc.toolCallId, tc.tool === "chat_action" ? [] : getToolOutputAttachments(tc.output)])));
		function outputFiles(tc) {
			return outputFilesByToolCallId.value.get(tc.toolCallId) ?? [];
		}
		function hostEventsFor(tc) {
			return props.hostEvents?.get(tc.toolCallId) ?? [];
		}
		function emitFixWithAssistant() {
			if (failures.value.length === 0) return;
			emit("fixWithAssistant", failures.value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.activity),
				"data-test-id": "agent-chat-activity"
			}, [
				createVNode(unref(AiActivityTrace_default), {
					items: items.value,
					"group-single-tool": Boolean(__props.testRun) || simulatedRouteItems.value.length > 0
				}, createSlots({
					"before-tool": withCtx(({ item }) => [createVNode(AgentChatHostEvents_default, { items: hostEventsFor(item.payload) }, null, 8, ["items"])]),
					"tool-error-callout": withCtx(({ item }) => [createVNode(AgentChatToolPolicyRefusal_default, {
						refusal: unref(toolStepRefusal)(item.payload),
						"fallback-name": unref(toolStepLabel)(item.payload)
					}, null, 8, ["refusal", "fallback-name"])]),
					"after-tool": withCtx(({ item }) => [unref(toolStepGuardrailStop)(item.payload) ? (openBlock(), createBlock(AgentChatGuardrailStopCallout_default, {
						key: 0,
						stop: unref(toolStepGuardrailStop)(item.payload),
						class: normalizeClass(_ctx.$style.stopCallout)
					}, null, 8, ["stop", "class"])) : createCommentVNode("", true), outputFiles(item.payload).length && __props.projectId && __props.agentId ? (openBlock(), createBlock(AgentChatMessageAttachments_default, {
						key: 1,
						class: normalizeClass(_ctx.$style.outputFiles),
						attachments: outputFiles(item.payload),
						"project-id": __props.projectId,
						"agent-id": __props.agentId
					}, null, 8, [
						"class",
						"attachments",
						"project-id",
						"agent-id"
					])) : createCommentVNode("", true)]),
					_: 2
				}, [props.thinking?.hostEvents?.length ? {
					name: "thinking-prepend",
					fn: withCtx(() => [createVNode(AgentChatHostEvents_default, { items: props.thinking.hostEvents }, null, 8, ["items"])]),
					key: "0"
				} : void 0]), 1032, ["items", "group-single-tool"]),
				simulatedRouteItems.value.length > 0 ? (openBlock(), createBlock(AgentToolCallRouteList_default, {
					key: 0,
					class: normalizeClass(_ctx.$style.routeList),
					calls: simulatedRouteItems.value
				}, null, 8, ["class", "calls"])) : createCommentVNode("", true),
				createVNode(Transition, { name: "fix-callout" }, {
					default: withCtx(() => [fixableErrorTexts.value.length > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "danger",
						class: normalizeClass(_ctx.$style.fixCallout),
						"data-test-id": "agent-chat-tool-fix-with-assistant-callout"
					}, {
						trailingContent: withCtx(() => [createVNode(unref(N8nButton_default), {
							size: "small",
							variant: "outline",
							class: normalizeClass(_ctx.$style.fixCalloutButton),
							"data-test-id": "agent-chat-tool-fix-with-assistant",
							onClick: emitFixWithAssistant
						}, {
							icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
								icon: "sparkles",
								size: "small"
							})]),
							default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.builder.preview.fixWithAssistant")), 1)]),
							_: 1
						}, 8, ["class"])]),
						default: withCtx(() => [fixableErrorTexts.value.length === 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(fixableErrorTexts.value[0]), 1)], 64)) : (openBlock(), createElementBlock("ul", {
							key: 1,
							class: normalizeClass(_ctx.$style.errorList)
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(fixableErrorTexts.value, (error) => {
							return openBlock(), createElementBlock("li", { key: error }, toDisplayString(error), 1);
						}), 128))], 2))]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)]),
					_: 1
				})
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	fixCallout: "_fixCallout_1pu1n_2",
	fixCalloutButton: "_fixCalloutButton_1pu1n_17",
	errorList: "_errorList_1pu1n_22",
	outputFiles: "_outputFiles_1pu1n_31",
	routeList: "_routeList_1pu1n_35",
	stopCallout: "_stopCallout_1pu1n_40"
} }]]);
// src/features/agents/components/AgentChatUserMessageText.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/agents/components/AgentChatUserMessageText.vue
var AgentChatUserMessageText_default = /* @__PURE__ */ defineComponent({
	__name: "AgentChatUserMessageText",
	props: { text: {} },
	setup(__props) {
		const props = __props;
		const segments = computed(() => splitChatTokens(props.text));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(segments.value, (segment, index) => {
				return openBlock(), createElementBlock(Fragment, { key: index }, [segment.type === "token" ? (openBlock(), createBlock(unref(N8nChatToken_default), {
					key: 0,
					label: segment.label,
					icon: unref(chatResourceTokenIcon)(segment.href),
					"data-testid": "agent-chat-message-token"
				}, null, 8, ["label", "icon"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(segment.text), 1)], 64))], 64);
			}), 128))]);
		};
	}
});
// src/features/agents/components/AgentChatRetryError.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AgentChatRetryError_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatRetryError",
	props: {
		message: {},
		retryMessageId: {},
		retryDisabled: { type: Boolean }
	},
	emits: ["retry"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: "danger",
				class: normalizeClass(_ctx.$style.callout),
				"data-testid": "agent-chat-retry-error"
			}, createSlots({
				default: withCtx(() => [createTextVNode(toDisplayString(__props.message) + " ", 1)]),
				_: 2
			}, [__props.retryMessageId ? {
				name: "trailingContent",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					size: "small",
					variant: "outline",
					class: normalizeClass(_ctx.$style.retryButton),
					disabled: __props.retryDisabled,
					"data-testid": "agent-chat-retry",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("retry", __props.retryMessageId))
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "refresh-cw",
						size: "small"
					})]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.chat.retry")), 1)]),
					_: 1
				}, 8, ["class", "disabled"])]),
				key: "0"
			} : void 0]), 1032, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	callout: "_callout_c24ha_2",
	retryButton: "_retryButton_c24ha_17"
} }]]);
// src/features/agents/components/AgentMarkdownChunk.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/AgentMarkdownChunk.vue
var AgentMarkdownChunk_default = /* @__PURE__ */ defineComponent({
	__name: "AgentMarkdownChunk",
	props: {
		source: {},
		canOpenBuild: { type: Boolean }
	},
	emits: ["open-build"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const buildLinks = (parser) => {
			parser.core.ruler.after("inline", "agent-build-links", (state) => {
				for (const block of state.tokens) {
					let hideLink = false;
					for (const token of block.children ?? []) if (token.type === "link_open") {
						const href = token.attrGet("href");
						hideLink = !props.canOpenBuild && (href === "#agent-build" || href === "#agent-edit");
						token.hidden = hideLink;
					} else if (token.type === "link_close") {
						token.hidden = hideLink;
						hideLink = false;
					}
				}
			});
		};
		const linkSafety = createChatLinkSafetyPlugin({ keepResourceLinks: true });
		const standaloneBuilder = inject(AGENT_BUILDER_STANDALONE_KEY, false);
		const router = useRouter();
		const openAgentChatPreview = inject("openAgentChatPreview", void 0);
		const markdownHost = inject(AGENT_CHAT_MARKDOWN_HOST_KEY, void 0);
		const openWorkflowPreview = inject("openWorkflowPreview", void 0);
		const openDataTablePreview = inject("openDataTablePreview", void 0);
		const openAgentPreview = inject("openAgentPreview", void 0);
		const openSkillPreview = inject("openSkillPreview", void 0);
		const openAppPreview = inject("openAppPreview", void 0);
		const openMcpServerPreview = inject("openMcpServerPreview", void 0);
		function handleLinkClick(event) {
			if (!(event.target instanceof Element)) return;
			const link = event.target.closest("a");
			if (!link) return;
			const href = link.getAttribute("href");
			if (!href) return;
			if (standaloneBuilder && (href === "#agent-build" || href === "#agent-edit")) {
				event.preventDefault();
				if (props.canOpenBuild) emit("open-build", href === AGENT_PREVIEW_EDIT_HREF);
				return;
			}
			const previewTarget = resolveAgentTestLink(href);
			if (!previewTarget) return;
			link.setAttribute("href", previewTarget.href);
			if (standaloneBuilder && (event.metaKey || event.ctrlKey)) return;
			if (openAgentChatPreview) {
				event.preventDefault();
				openAgentChatPreview(previewTarget.agentId, previewTarget.projectId);
				return;
			}
			if (event.metaKey || event.ctrlKey) return;
			event.preventDefault();
			router.push(previewTarget.href);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ChatMarkdown_default, {
				content: __props.source,
				plugins: unref(standaloneBuilder) ? [unref(linkSafety), buildLinks] : [unref(linkSafety)],
				resources: unref(markdownHost)?.resources(),
				"linkable-resources": unref(markdownHost)?.linkableResources(),
				"artifact-links": unref(markdownHost)?.artifactLinks,
				"open-workflow-preview": unref(openWorkflowPreview),
				"open-data-table-preview": unref(openDataTablePreview),
				"open-agent-preview": unref(openAgentPreview),
				"open-skill-preview": unref(openSkillPreview),
				"open-app-preview": unref(openAppPreview),
				"open-mcp-server-preview": unref(openMcpServerPreview),
				onClick: handleLinkClick
			}, null, 8, [
				"content",
				"plugins",
				"resources",
				"linkable-resources",
				"artifact-links",
				"open-workflow-preview",
				"open-data-table-preview",
				"open-agent-preview",
				"open-skill-preview",
				"open-app-preview",
				"open-mcp-server-preview"
			]);
		};
	}
});
// src/features/agents/components/AgentChatTaskSummary.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AgentChatTaskSummary_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatTaskSummary",
	props: {
		content: {},
		preparing: { type: Boolean },
		traceRoute: {},
		retryableError: { type: Boolean },
		retryMessageId: {},
		retryDisabled: { type: Boolean }
	},
	emits: ["retry"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.summary),
				"data-testid": "agent-chat-task-summary"
			}, [__props.retryableError && __props.content ? (openBlock(), createBlock(AgentChatRetryError_default, {
				key: 0,
				message: __props.content,
				"retry-message-id": __props.retryMessageId,
				"retry-disabled": __props.retryDisabled,
				onRetry: _cache[0] || (_cache[0] = ($event) => emit("retry", $event))
			}, null, 8, [
				"message",
				"retry-message-id",
				"retry-disabled"
			])) : __props.content?.trim() ? (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.text)
			}, [createVNode(AgentMarkdownChunk_default, { source: __props.content }, null, 8, ["source"])], 2)) : __props.preparing ? (openBlock(), createElementBlock("div", {
				key: 2,
				class: normalizeClass(_ctx.$style.preparing),
				role: "status",
				"aria-live": "polite"
			}, [createVNode(unref(N8nSpinner_default), {
				type: "dots",
				size: "small",
				"aria-hidden": "true"
			}), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("agents.chat.tasks.summary.preparing")), 1)], 2)) : (openBlock(), createElementBlock("p", {
				key: 3,
				class: normalizeClass(_ctx.$style.fallback)
			}, toDisplayString(unref(i18n).baseText("agents.chat.tasks.summary.empty")), 3)), __props.traceRoute ? (openBlock(), createElementBlock("div", {
				key: 4,
				class: normalizeClass(_ctx.$style.links)
			}, [createVNode(unref(N8nLink_default), {
				to: __props.traceRoute,
				theme: "text",
				size: "small",
				underline: ""
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.plan.viewTrace")), 1)]),
				_: 1
			}, 8, ["to"])], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	summary: "_summary_71y2z_1",
	preparing: "_preparing_71y2z_11",
	text: "_text_71y2z_18",
	fallback: "_fallback_71y2z_25",
	links: "_links_71y2z_29"
} }]]);
var AiTypingIndicator_vue_vue_type_style_index_0_lang_module_default = {
	typing: "_typing_1ji1l_450",
	typingBlink: "_typingBlink_1ji1l_1",
	shimmer: "_shimmer_1ji1l_1",
	spin: "_spin_1ji1l_1",
	"skeleton-pulse": "_skeleton-pulse_1ji1l_1",
	opacityPulse: "_opacityPulse_1ji1l_1",
	popoverIn: "_popoverIn_1ji1l_1",
	fadeIn: "_fadeIn_1ji1l_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1ji1l_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1ji1l_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1ji1l_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1ji1l_1",
	blurSwapIn: "_blurSwapIn_1ji1l_1",
	blurSwapOut: "_blurSwapOut_1ji1l_1",
	pulse: "_pulse_1ji1l_1",
	pulseGlow: "_pulseGlow_1ji1l_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1ji1l_1",
	fade: "_fade_1ji1l_1",
	fadeInUp: "_fadeInUp_1ji1l_1",
	fadeInDown: "_fadeInDown_1ji1l_1",
	fadeInLeft: "_fadeInLeft_1ji1l_1",
	fadeInRight: "_fadeInRight_1ji1l_1",
	fadeOut: "_fadeOut_1ji1l_1",
	fadeOutDown: "_fadeOutDown_1ji1l_1",
	fadeOutUp: "_fadeOutUp_1ji1l_1",
	fadeOutLeft: "_fadeOutLeft_1ji1l_1",
	fadeOutRight: "_fadeOutRight_1ji1l_1",
	ping: "_ping_1ji1l_1",
	blinkBackground: "_blinkBackground_1ji1l_1"
};
// src/features/ai/shared/components/AiTypingIndicator.vue
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var _sfc_main = {};
function _sfc_render(_ctx, _cache) {
	return openBlock(), createElementBlock("span", {
		class: normalizeClass(_ctx.$style.typing),
		"aria-hidden": "",
		"data-test-id": "ai-typing-indicator"
	}, [..._cache[0] || (_cache[0] = [
		createBaseVNode("i", null, null, -1),
		createBaseVNode("i", null, null, -1),
		createBaseVNode("i", null, null, -1)
	])], 2);
}
var AiTypingIndicator_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__cssModules", { "$style": AiTypingIndicator_vue_vue_type_style_index_0_lang_module_default }]]);
// src/features/agents/components/AgentChatGuardrailReviewFailedCallout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/AgentChatGuardrailReviewFailedCallout.vue
var AgentChatGuardrailReviewFailedCallout_default = /* @__PURE__ */ defineComponent({
	__name: "AgentChatGuardrailReviewFailedCallout",
	props: { reason: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const label = computed(() => i18n.baseText("agents.chat.guardrailReviewFailed.label", { interpolate: { reason: i18n.baseText(`agents.chat.guardrailReviewFailed.reason.${props.reason}`) } }));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: "warning",
				icon: "triangle-alert",
				"data-testid": "agent-chat-guardrail-review-failed",
				"data-reason": __props.reason
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(label.value), 1)]),
				_: 1
			}, 8, ["data-reason"]);
		};
	}
});
// src/features/ai/shared/agentsChat/components/InteractionRenderer.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/ai/shared/agentsChat/components/InteractionRenderer.vue
var InteractionRenderer_default = /* @__PURE__ */ defineComponent({
	__name: "InteractionRenderer",
	props: {
		payload: {},
		renderers: {},
		disabled: { type: Boolean }
	},
	emits: ["submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const renderer = computed(() => findInteractionRenderer(props.payload, props.renderers));
		const rendererProps = computed(() => {
			if (!renderer.value?.getProps) return { payload: props.payload };
			return renderer.value.getProps(props.payload);
		});
		function onSubmit(resumeData, onAccepted) {
			emit("submit", resumeData, onAccepted);
		}
		return (_ctx, _cache) => {
			return renderer.value ? (openBlock(), createBlock(resolveDynamicComponent(renderer.value.component), mergeProps({ key: 0 }, rendererProps.value, {
				disabled: __props.disabled,
				onSubmit
			}), null, 16, ["disabled"])) : createCommentVNode("", true);
		};
	}
});
// src/features/agents/components/interactive/N8nChatActionCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$5 = ["src", "alt"];
var N8nChatActionCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "N8nChatActionCard",
	props: {
		input: {},
		resolvedValue: {},
		disabled: { type: Boolean }
	},
	emits: ["submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const blocks = computed(() => {
			const result = [];
			for (const component of props.input.card.components) if (component.type === "button") {
				const last = result[result.length - 1];
				if (last?.kind === "buttons") last.buttons.push(component);
				else result.push({
					kind: "buttons",
					buttons: [component]
				});
			} else result.push({
				kind: "component",
				component
			});
			return result;
		});
		const fallbackSummary = computed(() => {
			if (props.input.card.title || props.input.card.message) return void 0;
			const text = props.input.text?.trim();
			return text ? text : void 0;
		});
		/**
		* Map the card's button style to a design-system button variant, mirroring
		* how the platform mappers treat them: `primary` = emphasized, `danger` =
		* destructive, `default`/unset = neutral.
		*/
		function buttonVariant(btn) {
			if (btn.style === "primary") return "solid";
			if (btn.style === "danger") return "destructive";
			return "outline";
		}
		function submitButton(btn) {
			if (props.disabled) return;
			emit("submit", {
				type: "button",
				value: btn.value
			});
		}
		function submitOption(component, value) {
			if (props.disabled || value === void 0) return;
			emit("submit", {
				type: "select",
				...component.id && { id: component.id },
				value
			});
		}
		function isButtonSelected(btn) {
			return props.resolvedValue?.type === "button" && props.resolvedValue.value === btn.value;
		}
		function isOptionSelected(component, value) {
			return props.resolvedValue?.type === "select" && props.resolvedValue.value === value && (props.resolvedValue.id === void 0 || props.resolvedValue.id === component.id);
		}
		/** Chosen value for a select/radio_select group: the resolved answer, if any. */
		function selectedOptionValue(component) {
			return component.options.find((option) => isOptionSelected(component, option.value))?.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.card),
				"data-testid": "n8n-chat-action-card"
			}, [
				__props.input.card.title ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.title),
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.input.card.title), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true),
				__props.input.card.message ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					class: normalizeClass(_ctx.$style.message),
					color: "text-base"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.input.card.message), 1)]),
					_: 1
				}, 8, ["class"])) : fallbackSummary.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					class: normalizeClass(_ctx.$style.title),
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(fallbackSummary.value), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(blocks.value, (block, blockIdx) => {
					return openBlock(), createElementBlock(Fragment, { key: blockIdx }, [block.kind === "buttons" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.buttonRow),
						"data-testid": "n8n-chat-card-button-row"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(block.buttons, (button, buttonIdx) => {
						return openBlock(), createBlock(unref(N8nButton_default), {
							key: buttonIdx,
							size: "small",
							variant: buttonVariant(button),
							disabled: __props.disabled && !isButtonSelected(button),
							"data-testid": "n8n-chat-card-button",
							onClick: ($event) => submitButton(button)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(button.label ?? button.text ?? button.value), 1)]),
							_: 2
						}, 1032, [
							"variant",
							"disabled",
							"onClick"
						]);
					}), 128))], 2)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [block.component.type === "section" && (block.component.text || block.component.button) ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.section)
					}, [block.component.text ? (openBlock(), createBlock(unref(N8nText_default), { key: 0 }, {
						default: withCtx(() => [createTextVNode(toDisplayString(block.component.text), 1)]),
						_: 2
					}, 1024)) : createCommentVNode("", true), block.component.button ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 1,
						class: normalizeClass(_ctx.$style.sectionButton),
						size: "small",
						variant: buttonVariant(block.component.button),
						disabled: __props.disabled && !isButtonSelected(block.component.button),
						"data-testid": "n8n-chat-card-section-button",
						onClick: ($event) => submitButton(block.component.button)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(block.component.button.label ?? block.component.button.text ?? block.component.button.value), 1)]),
						_: 2
					}, 1032, [
						"class",
						"variant",
						"disabled",
						"onClick"
					])) : createCommentVNode("", true)], 2)) : block.component.type === "divider" ? (openBlock(), createElementBlock("hr", {
						key: 1,
						class: normalizeClass(_ctx.$style.divider)
					}, null, 2)) : block.component.type === "radio_select" ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: normalizeClass(_ctx.$style.selectGroup)
					}, [block.component.label ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						class: normalizeClass(_ctx.$style.selectLabel),
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(block.component.label), 1)]),
						_: 2
					}, 1032, ["class"])) : createCommentVNode("", true), createVNode(unref(RadioGroup_default), {
						"model-value": selectedOptionValue(block.component),
						disabled: __props.disabled,
						"onUpdate:modelValue": ($event) => submitOption(block.component, $event)
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(block.component.options ?? [], (option) => {
							return openBlock(), createBlock(unref(RadioGroupItem_default), {
								key: option.value,
								value: option.value,
								label: option.label,
								description: option.description,
								"data-testid": "n8n-chat-card-radio"
							}, null, 8, [
								"value",
								"label",
								"description"
							]);
						}), 128))]),
						_: 2
					}, 1032, [
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					])], 2)) : block.component.type === "select" ? (openBlock(), createElementBlock("div", {
						key: 3,
						class: normalizeClass(_ctx.$style.selectGroup)
					}, [block.component.label ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						class: normalizeClass(_ctx.$style.selectLabel),
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(block.component.label), 1)]),
						_: 2
					}, 1032, ["class"])) : createCommentVNode("", true), createVNode(unref(N8nSelect_default), {
						"model-value": selectedOptionValue(block.component),
						size: "small",
						disabled: __props.disabled,
						placeholder: block.component.placeholder,
						"data-testid": "n8n-chat-card-select",
						"onUpdate:modelValue": ($event) => submitOption(block.component, $event)
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(block.component.options ?? [], (option) => {
							return openBlock(), createBlock(unref(N8nOption_default), {
								key: option.value,
								value: option.value,
								label: option.label
							}, null, 8, ["value", "label"]);
						}), 128))]),
						_: 2
					}, 1032, [
						"model-value",
						"disabled",
						"placeholder",
						"onUpdate:modelValue"
					])], 2)) : block.component.type === "fields" ? (openBlock(), createElementBlock("div", {
						key: 4,
						class: normalizeClass(_ctx.$style.fieldsGroup)
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(block.component.fields ?? block.component.items ?? [], (field) => {
						return openBlock(), createElementBlock("div", {
							key: field.label,
							class: normalizeClass(_ctx.$style.fieldRow)
						}, [createVNode(unref(N8nText_default), {
							size: "small",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(field.label), 1)]),
							_: 2
						}, 1024), createVNode(unref(N8nText_default), { size: "small" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(field.value), 1)]),
							_: 2
						}, 1024)], 2);
					}), 128))], 2)) : block.component.type === "image" && block.component.url ? (openBlock(), createElementBlock("img", {
						key: 5,
						src: block.component.url,
						alt: block.component.alt ?? block.component.altText ?? "",
						class: normalizeClass(_ctx.$style.image)
					}, null, 10, _hoisted_1$5)) : createCommentVNode("", true)], 64))], 64);
				}), 128))
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_1jsa2_2",
	title: "_title_1jsa2_11",
	message: "_message_1jsa2_15",
	section: "_section_1jsa2_19",
	sectionButton: "_sectionButton_1jsa2_26",
	divider: "_divider_1jsa2_30",
	buttonRow: "_buttonRow_1jsa2_36",
	selectGroup: "_selectGroup_1jsa2_42",
	selectLabel: "_selectLabel_1jsa2_48",
	fieldsGroup: "_fieldsGroup_1jsa2_52",
	fieldRow: "_fieldRow_1jsa2_58",
	image: "_image_1jsa2_63"
} }]]);
// src/features/agents/components/interactive/InteractiveCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/agents/components/interactive/InteractiveCard.vue
var InteractiveCard_default = /* @__PURE__ */ defineComponent({
	__name: "InteractiveCard",
	props: { payload: {} },
	emits: ["submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		/**
		* Disabled when the card is already resolved OR when it's still open but has
		* no `runId` to resume against. The latter happens when a stale interactive
		* card from the open checkpoint can't be matched to a backend suspension —
		* normally an after-effect of expired or pruned checkpoint state.
		*/
		const disabled = computed(() => !!props.payload.resolvedAt || !props.payload.runId);
		const builtInRenderers = [{
			key: "chat_action",
			component: N8nChatActionCard_default,
			matches: (payload) => payload.toolName === N8N_CHAT_ACTION_TOOL_NAME,
			getProps: (payload) => {
				if (payload.toolName !== "chat_action") return {};
				return {
					input: payload.input,
					resolvedValue: payload.resolvedValue
				};
			}
		}, {
			key: "wait",
			component: N8nChatActionCard_default,
			matches: (payload) => payload.toolName === WAIT_TOOL_NAME,
			getProps: (payload) => {
				if (payload.toolName !== "wait") return {};
				return {
					input: payload.input,
					resolvedValue: payload.resolvedValue
				};
			}
		}];
		const extensions = inject(AGENTS_CHAT_INTERACTION_EXTENSIONS, void 0);
		/**
		* The host extensions of the chat render their own cards, keyed by
		* `extensionKey`. A card without a matching extension renders nothing.
		* Extensions without `component` have no card, so they add no renderer.
		*/
		const interactiveRenderers = computed(() => [...builtInRenderers, ...(extensions?.value ?? []).flatMap((extension) => {
			const { component } = extension;
			if (!component) return [];
			return [{
				key: extension.key,
				component,
				matches: (payload) => payload.toolName === "interaction_extension" && payload.extensionKey === extension.key,
				getProps: (payload) => extension.getProps?.(payload.input) ?? { input: payload.input }
			}];
		})]);
		function onSubmit(resumeData, onAccepted) {
			emit("submit", resumeData, onAccepted);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(InteractionRenderer_default, {
				payload: __props.payload,
				renderers: interactiveRenderers.value,
				disabled: disabled.value,
				onSubmit
			}, null, 8, [
				"payload",
				"renderers",
				"disabled"
			]);
		};
	}
});
// src/features/agents/utils/agent-change-request.ts
/**
* Detects preview-chat messages that ask the agent to change itself. A match
* shows a hand-off note that points to the n8n Assistant for setup changes.
*
* ponytail: English keyword heuristic. Swap for a classifier if it misses too
* much, e.g. for non-English messages.
*/
/** Setup nouns that read as the agent's own even without "your". */
var CORE_ASPECT = "instructions?|system prompts?|tools?|skills?|integrations?|channels?|guardrails?|mcp(?: servers?)?|sub-?agents?|vector stores?|evals?|evaluations?|knowledge(?: base)?|triggers?|schedules?|credentials?|models?|persona(?:lity)?";
/** Everyday words — they only mean the agent's setup when tied to the agent. */
var OWNED_ASPECT = `${CORE_ASPECT}|names?|prompts?|behaviou?rs?|settings?|configuration|config|descriptions?|icons?|rules?|temperature|memor(?:y|ies)`;
var CHANGE_VERB = "add|adjust|attach|change|configure|connect|delete|disable|drop|edit|enable|give|hook up|improve|install|modify|remove|rename|replace|set up|setup|swap|tweak|update";
/** Apostrophes included so "the agent's description" counts as two words, not three. */
var WORD = "[\\w']+";
/** Keeps someone else's things out: "improve my sales skills" is not a setup change. */
var NOT_THEIRS = "(?!(?:my|his|her|its|our|their)\\b)";
var AGENT_POSSESSIVE = "(?:your|yourself|(?:the|this) agent(?:'s)?)";
var ASPECT_PHRASE = `(?:(?:${CORE_ASPECT})|${AGENT_POSSESSIVE}\\s+(?:${WORD}\\s+){0,2}(?:${OWNED_ASPECT}))`;
/**
* A change verb and part of the setup, close together, in either order:
* "add a tool", "connect a Slack channel", "your instructions need an update".
* They have to be near each other, or a stray verb turns a plain question
* ("summarise your knowledge base") into a change request.
*/
var CHANGE_REQUEST_RE = new RegExp(`\\b(?:(?:${CHANGE_VERB})\\b(?:\\s+${NOT_THEIRS}${WORD}){0,3}\\s+${NOT_THEIRS}${ASPECT_PHRASE}|${AGENT_POSSESSIVE}\\s+(?:${WORD}\\s+){0,3}(?:${OWNED_ASPECT})\\b(?:\\s+${WORD}){0,3}\\s+(?:${CHANGE_VERB}))\\b`, "i");
/** Bounded to what the hand-off would actually send, so a pasted log stays cheap. */
var MAX_CHANGE_REQUEST_LENGTH = 4e3;
function looksLikeAgentChangeRequest(text) {
	return CHANGE_REQUEST_RE.test(text.slice(0, MAX_CHANGE_REQUEST_LENGTH));
}
/**
* Draft that hands a preview-chat change request to the n8n Assistant. The user
* wrote this sentence themselves and sees it in the composer, so it goes across
* as plain text — no fencing, no "treat this as data" preamble. It is still
* scrubbed, because a pasted secret should not travel to another surface.
*/
function buildAgentChangeRequestPrompt(changeRequest, i18n) {
	const sanitized = scrubSecretsInText(sanitizeDiagnosticText(changeRequest.trim())).slice(0, MAX_CHANGE_REQUEST_LENGTH);
	return renderAssistantDraft(i18n, "agents.builder.preview.editRequest.prompt.template", "request", sanitized);
}
// src/features/agents/components/AgentChatMessageList.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$4 = ["data-testid"];
var _hoisted_2$2 = ["data-open"];
var _hoisted_3$1 = { key: 1 };
var _hoisted_4$1 = ["data-testid"];
var _hoisted_5 = ["data-open"];
var AgentChatMessageList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatMessageList",
	props: {
		messages: {},
		messagingState: {},
		projectId: {},
		agentId: {},
		sessionId: {},
		canSendToAssistant: { type: Boolean },
		dismissedFixToolCallIds: {},
		canIncreaseBudget: { type: Boolean },
		budgetIncreasePending: { type: Boolean },
		retryMessageId: {},
		retryDisabled: { type: Boolean },
		taskTraceRoute: {},
		preparingSummary: { type: Boolean },
		summaryMissing: { type: Boolean },
		loadingOlderMessages: { type: Boolean },
		loadOlderMessagesFailed: { type: Boolean },
		replyEndKey: {},
		thinkingLabel: {},
		stoppedLabel: {},
		testRun: { type: Boolean },
		dockedToolCallId: {}
	},
	emits: [
		"openBuild",
		"retry",
		"resume",
		"sendToAssistant",
		"increase-budget",
		"retry-load-older"
	],
	setup(__props, { emit: __emit }) {
		const standaloneBuilder = inject(AGENT_BUILDER_STANDALONE_KEY, false);
		const props = __props;
		const emit = __emit;
		const slots = useSlots();
		function showsReferences(message) {
			return message.role === CHAT_MESSAGE_ROLE.USER && !!message.references?.length && !!slots["user-message-references"];
		}
		const i18n = useI18n();
		const modelCheckLabel = computed(() => i18n.baseText(props.messagingState === "checkingInput" ? "agents.chat.guardrails.checkingInput" : "agents.chat.guardrails.checkingOutput"));
		const canSendToAssistant = computed(() => Boolean(props.canSendToAssistant && props.agentId && props.sessionId));
		function onFixWithAssistant(group, failures) {
			if (group.kind === DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL) return;
			const executionId = group.kind === DISPLAY_GROUP_KIND.TOOL_RUN ? group.executionId : group.message.executionId;
			if (!executionId || failures.length === 0) return;
			emit("sendToAssistant", {
				executionId,
				failures
			});
		}
		function onInteractiveSubmit(payload, resumeData, onAccepted) {
			if (!payload.runId) return;
			const resume = {
				runId: payload.runId,
				toolCallId: payload.toolCallId,
				resumeData
			};
			emit("resume", resume, onAccepted);
		}
		function isIntegrationActionSuspend(value) {
			return isRecord(value) && value.type === "integration_action";
		}
		/**
		* Returns a display name for the external platform a tool call is waiting on,
		* or `undefined` when the tool call either isn't suspended or renders its own
		* interactive card. n8n_chat_action carries the integration_action sidecar
		* but is excluded explicitly because it renders its own interactive card in
		* the chat.
		*/
		function externalWaitPlatform(tc) {
			if (tc.state !== TOOL_CALL_STATE.SUSPENDED) return void 0;
			if (tc.tool === "chat_action") return void 0;
			if (!isIntegrationActionSuspend(tc.suspendPayload)) return void 0;
			const base = tc.tool.replace(/_action$/, "").replace(/_\d+$/, "");
			return base.charAt(0).toUpperCase() + base.slice(1);
		}
		/**
		* Tool approvals and docked cards replace the composer. Answered chat cards
		* collapse into their tool-step summary. Display-only cards remain in the
		* conversation.
		*/
		function shouldRenderInteractive(payload) {
			if (payload.toolName === "approval") return false;
			if (payload.toolCallId === props.dockedToolCallId) return false;
			if (!payload.resolvedAt) return !!payload.runId;
			return payload.toolName === "chat_action" && !isAwaitingCard(payload.input.card);
		}
		function getRenderableInteractives(message) {
			return getMessageInteractives(message).filter(shouldRenderInteractive);
		}
		function getMessageRenderItems(message) {
			const renderableInteractives = getRenderableInteractives(message);
			const renderableByToolCallId = new Map(renderableInteractives.map((payload) => [payload.toolCallId, payload]));
			if (!message.renderParts?.length) return [...message.content ? [{
				type: "text",
				key: "text",
				text: message.content
			}] : [], ...renderableInteractives.map((payload) => ({
				type: "interactive",
				key: `interactive-${payload.toolCallId}`,
				payload
			}))];
			const items = [];
			const renderedInteractiveIds = /* @__PURE__ */ new Set();
			for (const [index, part] of message.renderParts.entries()) {
				if (part.type === "text") {
					if (part.text) items.push({
						type: "text",
						key: `text-${index}`,
						text: part.text
					});
					continue;
				}
				const payload = renderableByToolCallId.get(part.toolCallId);
				if (!payload) continue;
				renderedInteractiveIds.add(payload.toolCallId);
				items.push({
					type: "interactive",
					key: `interactive-${payload.toolCallId}`,
					payload
				});
			}
			for (const payload of renderableInteractives) {
				if (renderedInteractiveIds.has(payload.toolCallId)) continue;
				items.push({
					type: "interactive",
					key: `interactive-${payload.toolCallId}`,
					payload
				});
			}
			return items;
		}
		const interactionExtensions = inject(AGENTS_CHAT_INTERACTION_EXTENSIONS, void 0);
		/** True when the bubble of `message` shows something besides host events. */
		function hasBubbleContent(message) {
			return !!(message.stopReport || message.content.trim() || message.renderParts?.length || message.toolCalls?.length || message.thinkingSegments?.length || message.thinking || message.interactive || message.interactives?.length || message.attachments?.length || message.budgetNotices?.length || message.guardrailNotices?.length || message.guardrailStopCode);
		}
		/**
		* Keeps only the host events that an extension renders: on assistant messages,
		* and `transient` events only while the turn runs or waits for the user. A
		* message that then shows nothing is dropped, so no empty bubble shows. A
		* streaming message stays for the typing indicator.
		*/
		const visibleMessages = computed(() => {
			if (!props.messages.some((message) => message.hostEvents?.length)) return props.messages;
			const extensions = interactionExtensions?.value ?? [];
			return props.messages.flatMap((message) => {
				if (!message.hostEvents?.length) return [message];
				const live = message.status === CHAT_MESSAGE_STATUS.STREAMING || message.status === CHAT_MESSAGE_STATUS.AWAITING_USER;
				const hostEvents = message.role === CHAT_MESSAGE_ROLE.ASSISTANT ? message.hostEvents.filter((event) => {
					const renderer = findHostEventRenderer(event, extensions);
					if (!renderer) return false;
					return renderer.placement !== HOST_EVENT_PLACEMENT.TRANSIENT || live;
				}) : [];
				if (hostEvents.length === message.hostEvents.length) return [message];
				return hostEvents.length > 0 || hasBubbleContent(message) || !!message.backgroundJobSignal || !!message.stopReport || message.status === CHAT_MESSAGE_STATUS.STREAMING ? [{
					...message,
					hostEvents: hostEvents.length ? hostEvents : void 0
				}] : [];
			});
		});
		const displayGroups = computed(() => buildAgentPlanDisplayGroups(visibleMessages.value));
		const lastAssistantGroupId = computed(() => displayGroups.value.findLast((group) => group.kind === DISPLAY_GROUP_KIND.TOOL_RUN || group.kind === DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL || group.kind === DISPLAY_GROUP_KIND.MESSAGE && group.message.role === CHAT_MESSAGE_ROLE.ASSISTANT)?.id);
		const anchoredReplyEndGroupId = ref();
		watch([() => props.replyEndKey, lastAssistantGroupId], ([key, lastId], [previousKey]) => {
			const anchoredId = anchoredReplyEndGroupId.value;
			const anchorLeft = !displayGroups.value.some((group) => group.id === anchoredId);
			if (key === void 0) anchoredReplyEndGroupId.value = void 0;
			else if (key !== previousKey || anchorLeft) anchoredReplyEndGroupId.value = lastId;
		}, { immediate: true });
		const replyEndGroupId = computed(() => {
			const anchoredId = anchoredReplyEndGroupId.value;
			if (anchoredId && displayGroups.value.some((group) => group.id === anchoredId)) return anchoredId;
			return lastAssistantGroupId.value;
		});
		const taskSummaryGroupIds = computed(() => getTaskSummaryGroupIds(visibleMessages.value, displayGroups.value));
		const tailSummaryId = computed(() => {
			const last = displayGroups.value.at(-1);
			return last && taskSummaryGroupIds.value.has(last.id) ? last.id : void 0;
		});
		const NO_GROUP_TOOL_CALLS = {
			steps: [],
			hostResults: []
		};
		/**
		* The tool calls of each group, split into default steps and host results.
		* History can hold the same `toolCallId` twice (suspended, then resolved), so
		* each group checks its own copy of the call.
		*/
		const toolCallsByGroupId = computed(() => {
			const extensions = interactionExtensions?.value ?? [];
			const byGroupId = /* @__PURE__ */ new Map();
			for (const group of displayGroups.value) {
				if (group.kind === DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL) continue;
				const toolCalls = group.kind === DISPLAY_GROUP_KIND.TOOL_RUN ? group.toolCalls : group.message.toolCalls ?? [];
				const split = {
					steps: [],
					hostResults: []
				};
				for (const toolCall of toolCalls) {
					const renderer = extensions.length > 0 ? findToolResultRenderer(toolCall, extensions) : void 0;
					const { toolCallId } = toolCall;
					if (renderer) split.hostResults.push({
						key: `result-${toolCallId}`,
						toolCall,
						renderer
					});
					else split.steps.push(toolCall);
					const footer = extensions.length > 0 ? findToolFooterRenderer(toolCall, extensions) : void 0;
					if (footer) split.hostResults.push({
						key: `footer-${toolCallId}`,
						toolCall,
						renderer: footer
					});
				}
				byGroupId.set(group.id, split);
			}
			return byGroupId;
		});
		function getGroupToolCalls(groupId) {
			return toolCallsByGroupId.value.get(groupId) ?? NO_GROUP_TOOL_CALLS;
		}
		const retryErrorMessageId = computed(() => {
			const message = props.messages.at(-1);
			return props.retryMessageId && isRetryableChatError(message) ? message?.id : void 0;
		});
		const EMPTY_HOST_EVENT_ITEMS = {
			start: [],
			end: [],
			thinking: [],
			toolCalls: /* @__PURE__ */ new Map()
		};
		/** The calls that a group shows as tool steps, for host events that show next to their call. */
		function getStepToolCallIds(groupId) {
			return new Set(getGroupToolCalls(groupId).steps.map((toolCall) => toolCall.toolCallId));
		}
		/**
		* Host event components of each assistant group. `transient` events show only
		* before text. `thinking` events need the thinking block of the group.
		* `tool-call` events need the tool step of their call.
		*/
		const hostEventItems = computed(() => {
			const itemsByGroupId = /* @__PURE__ */ new Map();
			const extensions = interactionExtensions?.value ?? [];
			for (const group of displayGroups.value) switch (group.kind) {
				case DISPLAY_GROUP_KIND.TOOL_RUN:
					if (!group.hostEvents) break;
					itemsByGroupId.set(group.id, getHostEventItems(group.hostEvents, extensions, {
						showTransient: !group.finalMessage?.content.trim(),
						hasThinkingBlock: group.thinkingSegments.length > 0,
						stepToolCallIds: getStepToolCallIds(group.id)
					}));
					break;
				case DISPLAY_GROUP_KIND.MESSAGE: {
					const { message } = group;
					if (!message.hostEvents) break;
					const sources = appendHostEventSources([], message);
					itemsByGroupId.set(group.id, getHostEventItems(sources, extensions, {
						showTransient: !message.content.trim(),
						hasThinkingBlock: group.thinkingSegments.length > 0,
						stepToolCallIds: getStepToolCallIds(group.id)
					}));
					break;
				}
				case DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL:
			}
			return itemsByGroupId;
		});
		function getGroupHostEventItems(groupId) {
			return hostEventItems.value.get(groupId) ?? EMPTY_HOST_EVENT_ITEMS;
		}
		const streamingGroupId = computed(() => props.messages.at(-1)?.status === CHAT_MESSAGE_STATUS.STREAMING ? displayGroups.value.at(-1)?.id : void 0);
		/** The last reply while its run is active. More tool calls can still arrive in it. */
		const activeReplyGroupId = computed(() => props.messagingState !== "idle" || props.messages.at(-1)?.status === CHAT_MESSAGE_STATUS.STREAMING ? displayGroups.value.at(-1)?.id : void 0);
		const UNSETTLED_TOOL_CALL_STATES = /* @__PURE__ */ new Set([
			TOOL_CALL_STATE.PENDING,
			TOOL_CALL_STATE.RUNNING,
			TOOL_CALL_STATE.SUSPENDED
		]);
		/** A reply is complete when its run has ended and each of its tool calls has settled. */
		function isReplyComplete(groupId, toolCalls) {
			return groupId !== activeReplyGroupId.value && !toolCalls.some((toolCall) => UNSETTLED_TOOL_CALL_STATES.has(toolCall.state));
		}
		const formatChatDividerTimestamp = useChatDividerTimestamp();
		/**
		* Divider label by group id: the first user message gets no divider; any later
		* user message gets one when the gap since the previous user message exceeds an
		* hour or crosses a local calendar day. Messages without a `createdAt` (older
		* history) are skipped and never become the "previous" reference.
		*/
		const dividerLabels = computed(() => {
			const labels = /* @__PURE__ */ new Map();
			let previousUserCreatedAt;
			for (const group of displayGroups.value) {
				if (group.kind !== DISPLAY_GROUP_KIND.MESSAGE || group.message.role !== CHAT_MESSAGE_ROLE.USER) continue;
				const createdAt = group.message.createdAt;
				if (createdAt === void 0) continue;
				if (previousUserCreatedAt !== void 0 && (createdAt - previousUserCreatedAt > TIME.HOUR || !isSameLocalDay(new Date(createdAt), new Date(previousUserCreatedAt)))) labels.set(group.id, formatChatDividerTimestamp(createdAt));
				previousUserCreatedAt = createdAt;
			}
			return labels;
		});
		/**
		* Dismissing the note silences it for the rest of this preview chat, so a user
		* who does not want the hand-off is not asked again on every request in the
		* conversation. A new chat asks again.
		*/
		const changeNoteDismissedKey = computed(function getChangeNoteDismissedKey() {
			return `N8N_AGENT_PREVIEW_CHANGE_NOTE_DISMISSED:${props.sessionId ?? ""}`;
		});
		const changeNoteDismissed = useSessionStorage(changeNoteDismissedKey, false);
		/**
		* Newest user message that reads as a request to change the agent itself. Only
		* the newest one carries the hand-off note, so a chat full of such asks doesn't
		* repeat the same banner.
		*/
		const changeRequestGroupId = computed(() => canSendToAssistant.value && !changeNoteDismissed.value ? displayGroups.value.findLast((group) => group.kind === DISPLAY_GROUP_KIND.MESSAGE && group.message.role === CHAT_MESSAGE_ROLE.USER && looksLikeAgentChangeRequest(group.message.content))?.id : void 0);
		function onEditWithAssistant(changeRequest) {
			emit("sendToAssistant", { changeRequest });
		}
		function onBuildLink(edit, message) {
			if (!standaloneBuilder || !canSendToAssistant.value) return;
			if (!edit) {
				emit("openBuild");
				return;
			}
			const index = props.messages.findIndex((entry) => entry.id === message.id);
			const request = index < 0 ? void 0 : props.messages.slice(0, index).findLast((entry) => entry.role === CHAT_MESSAGE_ROLE.USER)?.content;
			emit("sendToAssistant", request ? { changeRequest: request } : void 0);
		}
		function isThinkingActive(message) {
			return message.status === CHAT_MESSAGE_STATUS.STREAMING || message.status === CHAT_MESSAGE_STATUS.AWAITING_USER;
		}
		/** The thinking of a run sits on its head group but is live while the last group of the run is. */
		function getThinkingLiveState(group) {
			const tail = group.runTail ?? group;
			if (tail.kind === DISPLAY_GROUP_KIND.TOOL_RUN) return {
				active: tail.active || tail.awaitingInput,
				awaitingInput: tail.awaitingInput
			};
			return {
				active: isThinkingActive(tail.message),
				awaitingInput: tail.message.status === CHAT_MESSAGE_STATUS.AWAITING_USER
			};
		}
		function getAssistantGroupContent(group) {
			if (group.kind === DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL) return "";
			if (group.kind === DISPLAY_GROUP_KIND.TOOL_RUN) return group.finalMessage?.content ?? "";
			return group.message.role === CHAT_MESSAGE_ROLE.ASSISTANT ? group.message.content : "";
		}
		function getAssistantRunContent(groupId) {
			const index = displayGroups.value.findIndex((group) => group.id === groupId);
			if (index === -1) return "";
			const lines = [];
			for (let i = index; i >= 0; i--) {
				const group = displayGroups.value[i];
				if (!isAssistantGroup(group)) break;
				const content = getAssistantGroupContent(group).trim();
				if (content) lines.unshift(content);
			}
			return lines.join("\n\n");
		}
		function modelGuardrailStop(code) {
			return code === void 0 ? void 0 : parseModelGuardrailStop(code);
		}
		function canIncreaseForNotice(notice) {
			return props.canIncreaseBudget && (notice.agentId === void 0 || notice.agentId === props.agentId);
		}
		function getRecallMemoryEntries(output) {
			if (!output || typeof output !== "object") return [];
			if (!("entries" in output) || !Array.isArray(output.entries)) return [];
			const entries = [];
			for (const [index, entry] of output.entries.entries()) {
				if (!entry || typeof entry !== "object") continue;
				if (!("content" in entry) || typeof entry.content !== "string") continue;
				const id = "id" in entry && typeof entry.id === "string" ? entry.id : "createdAt" in entry && typeof entry.createdAt === "string" ? entry.createdAt : `${entry.content}:${index}`;
				entries.push({
					id,
					content: entry.content
				});
			}
			return entries;
		}
		function parseMemoryOutput(output) {
			return getRecallMemoryEntries(output).map((entry) => ({
				id: entry.id,
				keyMemory: entry.content.trim(),
				evidence: []
			})).filter((memory) => memory.keyMemory.length > 0);
		}
		function isCompletedAssistantGroup(group) {
			if (group.kind === DISPLAY_GROUP_KIND.BACKGROUND_JOB_SIGNAL) return false;
			if (group.kind === DISPLAY_GROUP_KIND.TOOL_RUN) return group.finalMessage !== void 0 && group.finalMessage.status !== CHAT_MESSAGE_STATUS.STREAMING && group.finalMessage.status !== CHAT_MESSAGE_STATUS.AWAITING_USER;
			return group.message.role === CHAT_MESSAGE_ROLE.ASSISTANT && group.message.status !== CHAT_MESSAGE_STATUS.STREAMING && group.message.status !== CHAT_MESSAGE_STATUS.AWAITING_USER;
		}
		/** Keep actions on the full assistant run, not on each display group. */
		function shouldShowAssistantFooter(groupId) {
			const index = displayGroups.value.findIndex((group) => group.id === groupId);
			if (index === -1) return false;
			const group = displayGroups.value[index];
			if (!isAssistantGroup(group) || !isCompletedAssistantGroup(group)) return false;
			const nextGroup = displayGroups.value[index + 1];
			return !nextGroup || !isAssistantGroup(nextGroup);
		}
		function getMemoriesUsedInAssistantRun(groupId) {
			const index = displayGroups.value.findIndex((group) => group.id === groupId);
			if (index === -1) return [];
			const memories = [];
			const memoryIds = /* @__PURE__ */ new Set();
			for (let i = index; i >= 0; i--) {
				const group = displayGroups.value[i];
				if (!isAssistantGroup(group)) break;
				const toolCalls = group.kind === DISPLAY_GROUP_KIND.TOOL_RUN ? group.toolCalls : group.message.toolCalls ?? [];
				for (let j = toolCalls.length - 1; j >= 0; j--) {
					const toolCall = toolCalls[j];
					if (toolCall.tool !== "recall_memory") continue;
					const uniqueMemories = parseMemoryOutput(toolCall.output).filter((memory) => {
						if (memoryIds.has(memory.id)) return false;
						memoryIds.add(memory.id);
						return true;
					});
					memories.unshift(...uniqueMemories);
				}
			}
			return memories;
		}
		const openMemoryFooterGroupId = ref(null);
		function setMemoryFooterOpen(groupId, open) {
			openMemoryFooterGroupId.value = open ? groupId : openMemoryFooterGroupId.value === groupId ? null : openMemoryFooterGroupId.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.messages) }, [
				__props.loadingOlderMessages || __props.loadOlderMessagesFailed ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.olderMessagesStatus),
					"data-older-messages-status": ""
				}, [__props.loadingOlderMessages ? (openBlock(), createBlock(unref(N8nSpinner_default), {
					key: 0,
					"data-testid": "agent-chat-older-messages-loading"
				})) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.olderMessagesError),
					role: "alert",
					"data-testid": "agent-chat-older-messages-error"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.loadOlder.error")), 1)]),
					_: 1
				}), createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "xsmall",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("retry-load-older"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
					_: 1
				})], 2))], 2)) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(displayGroups.value, (group) => {
					return openBlock(), createElementBlock(Fragment, { key: group.id }, [dividerLabels.value.has(group.id) ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.timestampDivider),
						"data-testid": "agent-chat-timestamp-divider"
					}, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(dividerLabels.value.get(group.id)), 1)]),
						_: 2
					}, 1024)], 2)) : createCommentVNode("", true), group.kind === unref(DISPLAY_GROUP_KIND).BACKGROUND_JOB_SIGNAL ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass([_ctx.$style.message, _ctx.$style.assistant])
					}, [createVNode(unref(ChatMessage_default), { role: "assistant" }, {
						default: withCtx(() => [createVNode(AgentChatBackgroundJobSignal_default, {
							class: normalizeClass(_ctx.$style.content),
							signal: group.signal,
							"project-id": __props.projectId,
							"agent-id": __props.agentId
						}, null, 8, [
							"class",
							"signal",
							"project-id",
							"agent-id"
						]), group.id === replyEndGroupId.value ? renderSlot(_ctx.$slots, "reply-end", {}, void 0, void 0, 0) : createCommentVNode("", true)]),
						_: 2
					}, 1024)], 2)) : group.kind === unref(DISPLAY_GROUP_KIND).TOOL_RUN ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: normalizeClass([_ctx.$style.message, _ctx.$style.assistant])
					}, [createVNode(unref(ChatMessage_default), { role: "assistant" }, createSlots({
						default: withCtx(() => [
							createVNode(AgentChatHostEvents_default, { items: getGroupHostEventItems(group.id).start }, null, 8, ["items"]),
							getGroupToolCalls(group.id).steps.length || group.thinkingSegments.length ? (openBlock(), createBlock(AgentChatActivity_default, {
								key: 0,
								"tool-calls": getGroupToolCalls(group.id).steps,
								thinking: {
									segments: group.thinkingSegments,
									...getThinkingLiveState(group),
									durationSec: unref(getThinkingDurationSec)(group.thinkingSegments),
									idleLabel: props.thinkingLabel,
									hostEvents: getGroupHostEventItems(group.id).thinking
								},
								"project-id": __props.projectId,
								"agent-id": __props.agentId,
								"can-fix-with-assistant": canSendToAssistant.value,
								"dismissed-tool-call-ids": __props.dismissedFixToolCallIds,
								"execution-id": group.executionId,
								"host-events": getGroupHostEventItems(group.id).toolCalls,
								"test-run": __props.testRun,
								onFixWithAssistant: ($event) => onFixWithAssistant(group, $event)
							}, null, 8, [
								"tool-calls",
								"thinking",
								"project-id",
								"agent-id",
								"can-fix-with-assistant",
								"dismissed-tool-call-ids",
								"execution-id",
								"host-events",
								"test-run",
								"onFixWithAssistant"
							])) : createCommentVNode("", true),
							(openBlock(true), createElementBlock(Fragment, null, renderList(getGroupToolCalls(group.id).hostResults, (result) => {
								return openBlock(), createElementBlock("div", {
									key: result.key,
									class: normalizeClass(_ctx.$style.toolResult),
									"data-testid": "agent-chat-host-tool-result"
								}, [(openBlock(), createBlock(resolveDynamicComponent(result.renderer.component), { "tool-call": result.toolCall }, null, 8, ["tool-call"]))], 2);
							}), 128)),
							(openBlock(true), createElementBlock(Fragment, null, renderList(group.toolCalls, (tc) => {
								return openBlock(), createElementBlock(Fragment, { key: `wait-${tc.toolCallId}` }, [externalWaitPlatform(tc) ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									size: "small",
									color: "text-light",
									"data-testid": "agent-chat-external-wait"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.waitingExternal", { interpolate: { platform: externalWaitPlatform(tc) } })), 1)]),
									_: 2
								}, 1024)) : createCommentVNode("", true)], 64);
							}), 128)),
							group.interactives.some(shouldRenderInteractive) ? (openBlock(), createElementBlock("div", {
								key: 1,
								class: normalizeClass(_ctx.$style.interactives)
							}, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.interactives.filter(shouldRenderInteractive), (payload) => {
								return openBlock(), createBlock(InteractiveCard_default, {
									key: payload.toolCallId,
									payload,
									onSubmit: (resumeData, onAccepted) => onInteractiveSubmit(payload, resumeData, onAccepted)
								}, null, 8, ["payload", "onSubmit"]);
							}), 128))], 2)) : createCommentVNode("", true),
							taskSummaryGroupIds.value.has(group.id) ? (openBlock(), createBlock(AgentChatTaskSummary_default, {
								key: 2,
								content: group.finalMessage?.content,
								preparing: group.active || !!__props.preparingSummary && group.id === tailSummaryId.value,
								"trace-route": __props.taskTraceRoute,
								"retryable-error": unref(isRetryableChatError)(group.finalMessage),
								"retry-message-id": group.finalMessage?.id === retryErrorMessageId.value ? __props.retryMessageId : void 0,
								"retry-disabled": __props.retryDisabled,
								onRetry: _cache[1] || (_cache[1] = ($event) => emit("retry", $event))
							}, null, 8, [
								"content",
								"preparing",
								"trace-route",
								"retryable-error",
								"retry-message-id",
								"retry-disabled"
							])) : group.finalMessage && unref(isRetryableChatError)(group.finalMessage) ? (openBlock(), createBlock(AgentChatRetryError_default, {
								key: 3,
								message: group.finalMessage.content,
								"retry-message-id": group.finalMessage.id === retryErrorMessageId.value ? __props.retryMessageId : void 0,
								"retry-disabled": __props.retryDisabled,
								onRetry: _cache[2] || (_cache[2] = ($event) => emit("retry", $event))
							}, null, 8, [
								"message",
								"retry-message-id",
								"retry-disabled"
							])) : group.finalMessage?.content ? (openBlock(), createElementBlock("div", {
								key: 4,
								class: normalizeClass({ [_ctx.$style.chatMessageError]: group.finalMessage.errorNotice }),
								"data-testid": group.finalMessage.errorNotice ? "agent-chat-error-notice" : void 0
							}, [createVNode(AgentMarkdownChunk_default, {
								source: group.finalMessage.content,
								"can-open-build": unref(standaloneBuilder) && canSendToAssistant.value,
								onOpenBuild: ($event) => onBuildLink($event, group.finalMessage)
							}, null, 8, [
								"source",
								"can-open-build",
								"onOpenBuild"
							])], 10, _hoisted_1$4)) : createCommentVNode("", true),
							(openBlock(true), createElementBlock(Fragment, null, renderList(group.budgetNotices, (notice) => {
								return openBlock(), createBlock(AgentBudgetNoticeCard_default, {
									key: notice.id,
									code: notice.code,
									"can-increase": canIncreaseForNotice(notice),
									pending: __props.budgetIncreasePending,
									onIncrease: _cache[3] || (_cache[3] = ($event) => emit("increase-budget", $event))
								}, null, 8, [
									"code",
									"can-increase",
									"pending"
								]);
							}), 128)),
							(openBlock(true), createElementBlock(Fragment, null, renderList(group.guardrailNotices, (notice) => {
								return openBlock(), createBlock(AgentChatGuardrailReviewFailedCallout_default, {
									key: notice.id,
									reason: notice.reason
								}, null, 8, ["reason"]);
							}), 128)),
							modelGuardrailStop(group.guardrailStopCode) ? (openBlock(), createBlock(AgentChatGuardrailStopCallout_default, {
								key: 5,
								stop: modelGuardrailStop(group.guardrailStopCode)
							}, null, 8, ["stop"])) : createCommentVNode("", true),
							createVNode(AgentChatHostEvents_default, { items: getGroupHostEventItems(group.id).end }, null, 8, ["items"]),
							group.id === replyEndGroupId.value ? renderSlot(_ctx.$slots, "reply-end", {}, void 0, void 0, 6) : createCommentVNode("", true),
							group.id === streamingGroupId.value && !taskSummaryGroupIds.value.has(group.id) && !group.finalMessage?.content && !group.toolCalls.length && !group.thinkingSegments.length ? (openBlock(), createBlock(AiTypingIndicator_default, {
								key: 7,
								class: normalizeClass(_ctx.$style.typingIndicator)
							}, null, 8, ["class"])) : createCommentVNode("", true),
							_ctx.$slots["after-reply"] && group.toolCalls.length > 0 ? renderSlot(_ctx.$slots, "after-reply", {
								groupId: group.id,
								toolCalls: group.toolCalls,
								complete: isReplyComplete(group.id, group.toolCalls)
							}, void 0, void 0, 8) : createCommentVNode("", true)
						]),
						_: 2
					}, [shouldShowAssistantFooter(group.id) ? {
						name: "actions",
						fn: withCtx(() => [createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.messageFooter),
							"data-open": openMemoryFooterGroupId.value === group.id
						}, [createVNode(AgentChatMemoryUsed_default, {
							memories: getMemoriesUsedInAssistantRun(group.id),
							"onUpdate:open": ($event) => setMemoryFooterOpen(group.id, $event)
						}, null, 8, ["memories", "onUpdate:open"]), getAssistantRunContent(group.id) ? (openBlock(), createBlock(AgentChatMessageActions_default, {
							key: 0,
							content: getAssistantRunContent(group.id),
							"can-send-to-assistant": canSendToAssistant.value,
							onSendToAssistant: _cache[4] || (_cache[4] = ($event) => emit("sendToAssistant"))
						}, createSlots({ _: 2 }, [group.finalMessage ? {
							name: "extra-actions",
							fn: withCtx(() => [renderSlot(_ctx.$slots, "message-actions", {
								message: group.finalMessage,
								executionId: group.executionId ?? group.finalMessage.executionId
							})]),
							key: "0"
						} : void 0]), 1032, ["content", "can-send-to-assistant"])) : createCommentVNode("", true)], 10, _hoisted_2$2)]),
						key: "0"
					} : void 0]), 1024)], 2)) : (openBlock(), createElementBlock("div", {
						key: 3,
						class: normalizeClass([_ctx.$style.message, group.message.role === unref(CHAT_MESSAGE_ROLE).USER ? _ctx.$style.user : _ctx.$style.assistant])
					}, [
						(group.message.attachments?.length || showsReferences(group.message)) && __props.projectId && __props.agentId ? (openBlock(), createBlock(AgentChatMessageAttachments_default, {
							key: 0,
							attachments: group.message.attachments ?? [],
							"project-id": __props.projectId,
							"agent-id": __props.agentId
						}, {
							default: withCtx(() => [showsReferences(group.message) ? renderSlot(_ctx.$slots, "user-message-references", { message: group.message }, void 0, void 0, 0) : createCommentVNode("", true)]),
							_: 2
						}, 1032, [
							"attachments",
							"project-id",
							"agent-id"
						])) : createCommentVNode("", true),
						group.message.role === unref(CHAT_MESSAGE_ROLE).USER && group.message.author ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "xsmall",
							color: "text-light",
							class: normalizeClass(_ctx.$style.author),
							"data-testid": "agent-chat-message-author"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(group.message.author.name), 1)]),
							_: 2
						}, 1032, ["class"])) : createCommentVNode("", true),
						createVNode(unref(ChatMessage_default), { role: group.message.role }, createSlots({
							"after-actions": withCtx(() => [group.id === changeRequestGroupId.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 0,
								theme: "info",
								icon: "wand-sparkles",
								slim: "",
								class: normalizeClass(_ctx.$style.changeRequestNote),
								"data-testid": "agent-preview-change-request-note"
							}, {
								actions: withCtx(() => [createVNode(unref(N8nIconButton_default), {
									icon: "x",
									variant: "ghost",
									size: "xsmall",
									class: normalizeClass(_ctx.$style.changeRequestDismiss),
									"aria-label": unref(i18n).baseText("generic.dismiss"),
									title: unref(i18n).baseText("generic.dismiss"),
									"data-testid": "agent-preview-change-request-dismiss",
									onClick: _cache[8] || (_cache[8] = ($event) => changeNoteDismissed.value = true)
								}, null, 8, [
									"class",
									"aria-label",
									"title"
								])]),
								trailingContent: withCtx(() => [createVNode(unref(N8nButton_default), {
									size: "small",
									variant: "outline",
									class: normalizeClass(_ctx.$style.changeRequestAction),
									"data-testid": "agent-preview-change-request-link",
									onClick: ($event) => onEditWithAssistant(group.message.content)
								}, {
									icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
										icon: "sparkles",
										size: "small"
									})]),
									default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.builder.preview.editRequest.action")), 1)]),
									_: 1
								}, 8, ["class", "onClick"])]),
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.preview.editRequest.note")) + " ", 1)]),
								_: 2
							}, 1032, ["class"])) : createCommentVNode("", true)]),
							default: withCtx(() => [
								createVNode(AgentChatHostEvents_default, { items: getGroupHostEventItems(group.id).start }, null, 8, ["items"]),
								getGroupToolCalls(group.id).steps.length || group.thinkingSegments.length ? (openBlock(), createBlock(AgentChatActivity_default, {
									key: 0,
									"tool-calls": getGroupToolCalls(group.id).steps,
									thinking: {
										segments: group.thinkingSegments,
										...getThinkingLiveState(group),
										durationSec: unref(getThinkingDurationSec)(group.thinkingSegments),
										idleLabel: props.thinkingLabel,
										hostEvents: getGroupHostEventItems(group.id).thinking
									},
									"project-id": __props.projectId,
									"agent-id": __props.agentId,
									"can-fix-with-assistant": canSendToAssistant.value,
									"dismissed-tool-call-ids": __props.dismissedFixToolCallIds,
									"execution-id": group.message.executionId,
									"host-events": getGroupHostEventItems(group.id).toolCalls,
									"test-run": __props.testRun,
									onFixWithAssistant: ($event) => onFixWithAssistant(group, $event)
								}, null, 8, [
									"tool-calls",
									"thinking",
									"project-id",
									"agent-id",
									"can-fix-with-assistant",
									"dismissed-tool-call-ids",
									"execution-id",
									"host-events",
									"test-run",
									"onFixWithAssistant"
								])) : createCommentVNode("", true),
								(openBlock(true), createElementBlock(Fragment, null, renderList(getGroupToolCalls(group.id).hostResults, (result) => {
									return openBlock(), createElementBlock("div", {
										key: result.key,
										class: normalizeClass(_ctx.$style.toolResult),
										"data-testid": "agent-chat-host-tool-result"
									}, [(openBlock(), createBlock(resolveDynamicComponent(result.renderer.component), { "tool-call": result.toolCall }, null, 8, ["tool-call"]))], 2);
								}), 128)),
								(openBlock(true), createElementBlock(Fragment, null, renderList(group.message.toolCalls ?? [], (tc) => {
									return openBlock(), createElementBlock(Fragment, { key: `wait-${tc.toolCallId}` }, [externalWaitPlatform(tc) ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 0,
										size: "small",
										color: "text-light",
										"data-testid": "agent-chat-external-wait"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.waitingExternal", { interpolate: { platform: externalWaitPlatform(tc) } })), 1)]),
										_: 2
									}, 1024)) : createCommentVNode("", true)], 64);
								}), 128)),
								taskSummaryGroupIds.value.has(group.id) ? (openBlock(), createBlock(AgentChatTaskSummary_default, {
									key: 1,
									content: group.message.content,
									preparing: group.message.status === unref(CHAT_MESSAGE_STATUS).STREAMING || !!__props.preparingSummary && group.id === tailSummaryId.value,
									"trace-route": __props.taskTraceRoute,
									"retryable-error": unref(isRetryableChatError)(group.message),
									"retry-message-id": group.message.id === retryErrorMessageId.value ? __props.retryMessageId : void 0,
									"retry-disabled": __props.retryDisabled,
									onRetry: _cache[5] || (_cache[5] = ($event) => emit("retry", $event))
								}, null, 8, [
									"content",
									"preparing",
									"trace-route",
									"retryable-error",
									"retry-message-id",
									"retry-disabled"
								])) : group.message.role === unref(CHAT_MESSAGE_ROLE).USER && group.message.content ? (openBlock(), createElementBlock("div", {
									key: 2,
									class: normalizeClass(_ctx.$style.chatMessage)
								}, [createVNode(AgentChatUserMessageText_default, { text: group.message.content }, null, 8, ["text"])], 2)) : group.message.stopReport ? (openBlock(), createElementBlock("div", {
									key: 3,
									class: normalizeClass(_ctx.$style.stopReply),
									"data-testid": "agent-chat-stop-reply"
								}, [group.message.content.trim() || group.message.status !== unref(CHAT_MESSAGE_STATUS).STREAMING ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.chatMessage, _ctx.$style.stopReplyText]) }, [group.message.content.trim() ? (openBlock(), createBlock(AgentMarkdownChunk_default, {
									key: 0,
									source: group.message.content
								}, null, 8, ["source"])) : (openBlock(), createElementBlock("p", _hoisted_3$1, toDisplayString(unref(i18n).baseText("agents.chat.tasks.inline.reportFailed")), 1))], 2), __props.taskTraceRoute ? (openBlock(), createBlock(unref(N8nLink_default), {
									key: 0,
									to: __props.taskTraceRoute,
									theme: "text",
									size: "small",
									underline: ""
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.plan.viewTrace")), 1)]),
									_: 1
								}, 8, ["to"])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)], 2)) : unref(isStoppedMessage)(group.message) ? (openBlock(), createElementBlock("div", {
									key: 4,
									class: normalizeClass(_ctx.$style.stoppedNotice),
									"data-testid": "agent-chat-stopped"
								}, [createVNode(unref(N8nIcon_default), {
									icon: "circle-x",
									size: "small"
								}), createBaseVNode("span", null, toDisplayString(props.stoppedLabel ?? unref(i18n).baseText("agentSessions.stopped")), 1)], 2)) : (openBlock(), createElementBlock(Fragment, { key: 5 }, [unref(isRetryableChatError)(group.message) ? (openBlock(), createBlock(AgentChatRetryError_default, {
									key: 0,
									message: group.message.content,
									"retry-message-id": group.message.id === retryErrorMessageId.value ? __props.retryMessageId : void 0,
									"retry-disabled": __props.retryDisabled,
									onRetry: _cache[6] || (_cache[6] = ($event) => emit("retry", $event))
								}, null, 8, [
									"message",
									"retry-message-id",
									"retry-disabled"
								])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(getMessageRenderItems(group.message), (item) => {
									return openBlock(), createElementBlock(Fragment, { key: item.key }, [item.type === "text" ? (openBlock(), createElementBlock("div", {
										key: 0,
										class: normalizeClass({ [_ctx.$style.chatMessageError]: group.message.errorNotice }),
										"data-testid": group.message.errorNotice ? "agent-chat-error-notice" : void 0
									}, [createVNode(AgentMarkdownChunk_default, {
										source: item.text,
										"can-open-build": unref(standaloneBuilder) && canSendToAssistant.value,
										onOpenBuild: ($event) => onBuildLink($event, group.message)
									}, null, 8, [
										"source",
										"can-open-build",
										"onOpenBuild"
									])], 10, _hoisted_4$1)) : (openBlock(), createElementBlock("div", {
										key: 1,
										class: normalizeClass(_ctx.$style.interactives)
									}, [createVNode(InteractiveCard_default, {
										payload: item.payload,
										onSubmit: (resumeData, onAccepted) => onInteractiveSubmit(item.payload, resumeData, onAccepted)
									}, null, 8, ["payload", "onSubmit"])], 2))], 64);
								}), 128))], 64)),
								(openBlock(true), createElementBlock(Fragment, null, renderList(group.message.budgetNotices ?? [], (notice) => {
									return openBlock(), createBlock(AgentBudgetNoticeCard_default, {
										key: notice.id,
										code: notice.code,
										"can-increase": canIncreaseForNotice(notice),
										pending: __props.budgetIncreasePending,
										onIncrease: _cache[7] || (_cache[7] = ($event) => emit("increase-budget", $event))
									}, null, 8, [
										"code",
										"can-increase",
										"pending"
									]);
								}), 128)),
								(openBlock(true), createElementBlock(Fragment, null, renderList(group.message.guardrailNotices ?? [], (notice) => {
									return openBlock(), createBlock(AgentChatGuardrailReviewFailedCallout_default, {
										key: notice.id,
										reason: notice.reason
									}, null, 8, ["reason"]);
								}), 128)),
								modelGuardrailStop(group.message.guardrailStopCode) ? (openBlock(), createBlock(AgentChatGuardrailStopCallout_default, {
									key: 6,
									stop: modelGuardrailStop(group.message.guardrailStopCode)
								}, null, 8, ["stop"])) : createCommentVNode("", true),
								createVNode(AgentChatHostEvents_default, { items: getGroupHostEventItems(group.id).end }, null, 8, ["items"]),
								group.id === replyEndGroupId.value ? renderSlot(_ctx.$slots, "reply-end", {}, void 0, void 0, 7) : createCommentVNode("", true),
								group.message.role === unref(CHAT_MESSAGE_ROLE).ASSISTANT && !taskSummaryGroupIds.value.has(group.id) && group.message.status === unref(CHAT_MESSAGE_STATUS).STREAMING && !group.message.content && !group.message.toolCalls?.length && !unref(getMessageThinkingSegments)(group.message).length ? (openBlock(), createBlock(AiTypingIndicator_default, {
									key: 8,
									class: normalizeClass(_ctx.$style.typingIndicator)
								}, null, 8, ["class"])) : createCommentVNode("", true),
								_ctx.$slots["after-reply"] && group.message.role === unref(CHAT_MESSAGE_ROLE).ASSISTANT && group.message.toolCalls?.length ? renderSlot(_ctx.$slots, "after-reply", {
									groupId: group.id,
									toolCalls: group.message.toolCalls,
									complete: group.message.status !== unref(CHAT_MESSAGE_STATUS).STREAMING && isReplyComplete(group.id, group.message.toolCalls)
								}, void 0, void 0, 9) : createCommentVNode("", true)
							]),
							_: 2
						}, [shouldShowAssistantFooter(group.id) ? {
							name: "actions",
							fn: withCtx(() => [createBaseVNode("div", {
								class: normalizeClass(_ctx.$style.messageFooter),
								"data-open": openMemoryFooterGroupId.value === group.id
							}, [getAssistantRunContent(group.id) ? (openBlock(), createBlock(AgentChatMessageActions_default, {
								key: 0,
								content: getAssistantRunContent(group.id),
								"can-send-to-assistant": canSendToAssistant.value,
								onSendToAssistant: _cache[9] || (_cache[9] = ($event) => emit("sendToAssistant"))
							}, {
								"extra-actions": withCtx(() => [renderSlot(_ctx.$slots, "message-actions", {
									message: group.message,
									executionId: group.message.executionId
								})]),
								_: 2
							}, 1032, ["content", "can-send-to-assistant"])) : createCommentVNode("", true), createVNode(AgentChatMemoryUsed_default, {
								memories: getMemoriesUsedInAssistantRun(group.id),
								"onUpdate:open": ($event) => setMemoryFooterOpen(group.id, $event)
							}, null, 8, ["memories", "onUpdate:open"])], 10, _hoisted_5)]),
							key: "0"
						} : void 0]), 1032, ["role"])
					], 2))], 64);
				}), 128)),
				(__props.preparingSummary || __props.summaryMissing) && !tailSummaryId.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.message)
				}, [createVNode(unref(ChatMessage_default), { role: "assistant" }, {
					default: withCtx(() => [createVNode(AgentChatTaskSummary_default, {
						preparing: !!__props.preparingSummary,
						"trace-route": __props.taskTraceRoute
					}, null, 8, ["preparing", "trace-route"])]),
					_: 1
				})], 2)) : (__props.messagingState === "checkingInput" || __props.messagingState === "checkingOutput") && !tailSummaryId.value ? (openBlock(), createElementBlock("div", {
					key: 2,
					class: normalizeClass(_ctx.$style.message)
				}, [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.modelCheckStatus),
					role: "status",
					"aria-live": "polite",
					"data-testid": "agent-chat-model-check-status"
				}, [createVNode(AiTypingIndicator_default, {
					class: normalizeClass(_ctx.$style.typingIndicator),
					"aria-hidden": "true"
				}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(modelCheckLabel.value), 1)]),
					_: 1
				})], 2)], 2)) : __props.messagingState === "waitingFirstChunk" && !tailSummaryId.value ? (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(_ctx.$style.message)
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(AiTypingIndicator_default, { class: normalizeClass(_ctx.$style.typingIndicator) }, null, 8, ["class"])], 2)], 2)) : createCommentVNode("", true),
				_ctx.$slots.status ? (openBlock(), createElementBlock("div", {
					key: 4,
					class: normalizeClass(_ctx.$style.message)
				}, [renderSlot(_ctx.$slots, "status")], 2)) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	messages: "_messages_sez0k_1",
	olderMessagesStatus: "_olderMessagesStatus_sez0k_14",
	olderMessagesError: "_olderMessagesError_sez0k_26",
	message: "_message_sez0k_1",
	user: "_user_sez0k_41",
	timestampDivider: "_timestampDivider_sez0k_47",
	content: "_content_sez0k_52",
	messageFooter: "_messageFooter_sez0k_59",
	interactives: "_interactives_sez0k_76",
	toolResult: "_toolResult_sez0k_85",
	stoppedNotice: "_stoppedNotice_sez0k_90",
	changeRequestNote: "_changeRequestNote_sez0k_102",
	changeRequestDismiss: "_changeRequestDismiss_sez0k_110",
	changeRequestAction: "_changeRequestAction_sez0k_116",
	stopReply: "_stopReply_sez0k_120",
	stopReplyText: "_stopReplyText_sez0k_127",
	chatMessage: "_chatMessage_sez0k_134",
	author: "_author_sez0k_142",
	chatMessageError: "_chatMessageError_sez0k_146",
	typingIndicator: "_typingIndicator_sez0k_156",
	modelCheckStatus: "_modelCheckStatus_sez0k_162"
} }]]);
// src/features/agents/utils/agent-elapsed-time.ts
function formatAgentElapsedTime(milliseconds) {
	const seconds = Number.isFinite(milliseconds) ? Math.max(0, Math.floor(milliseconds / TIME.SECOND)) : 0;
	const minutes = Math.floor(seconds / 60);
	const remainder = String(seconds % 60).padStart(2, "0");
	return minutes < 60 ? `${minutes}:${remainder}` : `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}:${remainder}`;
}
// src/features/agents/components/AgentChatPlan.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$3 = { role: "status" };
var _hoisted_2$1 = ["aria-label"];
var _hoisted_3 = [
	"aria-label",
	"title",
	"data-status"
];
var _hoisted_4 = [
	"aria-label",
	"title",
	"data-status"
];
var AgentChatPlan_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatPlan",
	props: /*@__PURE__*/ mergeModels({
		plan: {},
		traceRoute: {},
		showStop: { type: Boolean },
		canStop: { type: Boolean },
		stopping: { type: Boolean },
		stopped: { type: Boolean },
		stoppedAt: {},
		stopFailed: { type: Boolean }
	}, {
		"expanded": {
			type: Boolean,
			default: false
		},
		"expandedModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["stop"], ["update:expanded"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const isStopped = computed(() => props.stopped || tasks.value.some((task) => task.status === "paused") && tasks.value.every((task) => [
			"paused",
			"done",
			"failed",
			"cancelled"
		].includes(task.status)));
		const expanded = useModel(__props, "expanded");
		watch(() => props.plan.planId, () => {
			expanded.value = false;
		});
		const emit = __emit;
		const i18n = useI18n();
		const now = ref(Date.now());
		const documentVisibility = useDocumentVisibility();
		const startTime = computed(() => Date.parse(props.plan.startedAt ?? ""));
		const tasks = computed(() => getAgentPlanTasks(props.plan));
		const isFinished = computed(() => tasks.value.length > 0 && tasks.value.every((task) => [
			"done",
			"failed",
			"cancelled"
		].includes(task.status)));
		const { pause, resume } = useIntervalFn(() => {
			now.value = Date.now();
		}, TIME.SECOND, { immediate: false });
		watch(() => Number.isFinite(startTime.value) && !props.plan.closed && tasks.value.some((task) => task.status === "in_progress") && !isStopped.value && documentVisibility.value === "visible", (active) => {
			if (active) {
				now.value = Date.now();
				resume();
			} else pause();
		}, { immediate: true });
		const endTime = computed(() => {
			if (isFinished.value) return Date.parse(props.plan.finishedAt ?? props.plan.closedAt ?? "") || now.value;
			if (props.plan.closed) return Date.parse(props.plan.closedAt ?? "");
			if (isStopped.value) return Date.parse(props.plan.lastActivityAt ?? props.stoppedAt ?? "") || now.value;
			if (tasks.value.some((task) => task.status === "in_progress")) return now.value;
			return Date.parse(props.plan.lastActivityAt ?? "") || now.value;
		});
		const elapsed = computed(() => {
			if (!Number.isFinite(startTime.value) || !Number.isFinite(endTime.value)) return null;
			return formatAgentElapsedTime(endTime.value - startTime.value);
		});
		const label = computed(() => {
			if (props.stopping) return i18n.baseText("agents.chat.tasks.stopping");
			if (props.stopFailed) return i18n.baseText("agents.chat.tasks.stopFailedTitle");
			if (isStopped.value) return i18n.baseText("agents.chat.tasks.stopped");
			return props.plan.closed ? props.plan.document.presentation?.detail ?? props.plan.document.title : props.plan.document.presentation?.label ?? i18n.baseText("agents.chat.plan.title", { interpolate: { title: props.plan.document.title } });
		});
		const stopLabel = computed(() => {
			if (props.stopping) return i18n.baseText("agents.chat.tasks.stopping");
			if (props.stopFailed) return i18n.baseText("agents.chat.tasks.retry");
			return i18n.baseText("agents.chat.tasks.stopAll");
		});
		const isRunning = computed(() => !props.plan.closed && !isFinished.value && !isStopped.value && props.plan.document.items.flatMap((item) => item.kind === "group" ? [item, ...item.tasks] : [item]).some((item) => item.status === "in_progress"));
		const statusLabels = {
			pending: "agents.chat.plan.status.pending",
			in_progress: "agents.chat.plan.status.inProgress",
			paused: "agents.chat.tasks.stopped",
			done: "agents.chat.plan.status.done",
			failed: "agents.chat.plan.status.failed",
			cancelled: "agents.chat.plan.status.canceled"
		};
		const statusIcons = {
			pending: "circle",
			in_progress: "loader",
			paused: "circle-pause",
			done: "check",
			failed: "x",
			cancelled: "x"
		};
		const statusIconColors = {
			pending: "text-light",
			in_progress: "text-light",
			paused: "text-light",
			done: "success",
			failed: "danger",
			cancelled: "text-xlight"
		};
		const summary = computed(() => {
			return i18n.baseText("agents.chat.plan.progress", {
				adjustToNumber: tasks.value.length,
				interpolate: {
					done: tasks.value.filter((task) => task.status === "done").length,
					total: tasks.value.length
				}
			});
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.plan),
				"data-testid": "agent-chat-plan"
			}, [createVNode(unref(VisuallyHidden_default), { "as-child": "" }, {
				default: withCtx(() => [createBaseVNode("span", _hoisted_1$3, toDisplayString(label.value), 1)]),
				_: 1
			}), (openBlock(), createBlock(ChatCollapsibleContainer_default, {
				key: __props.plan.planId,
				expanded: expanded.value,
				"onUpdate:expanded": _cache[1] || (_cache[1] = ($event) => expanded.value = $event),
				label: label.value,
				title: __props.plan.closed || __props.plan.document.presentation ? label.value : __props.plan.document.title
			}, createSlots({
				header: withCtx(() => [isRunning.value ? (openBlock(), createBlock(unref(N8nSpinner_default), {
					key: 0,
					type: "dots",
					class: normalizeClass(_ctx.$style.running),
					size: "medium",
					style: { "color": "var(--color--text--tint-1)" },
					"aria-hidden": "true",
					"data-testid": "agent-chat-plan-indicator"
				}, null, 8, ["class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					icon: "list-checks",
					size: "medium",
					color: "text-light",
					"aria-hidden": "true",
					"data-testid": "agent-chat-plan-indicator"
				})), createVNode(unref(N8nText_default), {
					bold: "",
					step: "xs",
					class: normalizeClass([_ctx.$style.label, { [_ctx.$style.inProgress]: isRunning.value }])
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(label.value), 1)]),
					_: 1
				}, 8, ["class"])]),
				default: withCtx(() => [
					createVNode(unref(N8nScrollArea_default), {
						"as-child": "",
						type: "hover",
						"edge-fade": "y",
						"max-height": "20vh",
						class: normalizeClass(_ctx.$style.details),
						role: "region",
						"aria-label": __props.plan.document.title,
						tabindex: "0",
						"data-testid": "agent-chat-plan-details"
					}, {
						default: withCtx(() => [createBaseVNode("div", null, [!__props.plan.closed && __props.plan.document.presentation?.detail ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							class: normalizeClass(_ctx.$style.detail),
							title: __props.plan.document.presentation.detail
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.plan.document.presentation.detail), 1)]),
							_: 1
						}, 8, ["class", "title"])) : createCommentVNode("", true), createBaseVNode("ul", {
							class: normalizeClass(_ctx.$style.items),
							"aria-label": __props.plan.document.title,
							"data-testid": "agent-chat-plan-items"
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plan.document.items, (item) => {
							return openBlock(), createElementBlock("li", {
								key: item.id,
								class: normalizeClass([_ctx.$style.parentItem, { [_ctx.$style.hasChildren]: item.kind === "group" && item.tasks.length > 0 }])
							}, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.row, { [_ctx.$style.group]: item.kind === "group" }]) }, [createBaseVNode("span", {
								class: normalizeClass(_ctx.$style.parentIcon),
								role: "img",
								"aria-label": unref(i18n).baseText(statusLabels[item.status]),
								title: unref(i18n).baseText(statusLabels[item.status]),
								"data-status": item.status
							}, [item.status === "in_progress" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
								key: 0,
								type: "dots",
								style: { "color": "var(--color--text--tint-1)" },
								size: "medium",
								"aria-hidden": "true"
							})) : (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 1,
								icon: statusIcons[item.status],
								color: statusIconColors[item.status],
								size: "medium",
								"aria-hidden": "true"
							}, null, 8, ["icon", "color"]))], 10, _hoisted_3), createVNode(unref(N8nText_default), {
								bold: "",
								step: "xs",
								color: item.status === "done" ? void 0 : "text-light",
								class: normalizeClass([_ctx.$style.itemTitle, { [_ctx.$style.inProgress]: item.status === "in_progress" }]),
								title: item.title
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.title), 1)]),
								_: 2
							}, 1032, [
								"color",
								"class",
								"title"
							])], 2), item.kind === "group" ? (openBlock(), createElementBlock("ul", {
								key: 0,
								class: normalizeClass(_ctx.$style.children)
							}, [(openBlock(true), createElementBlock(Fragment, null, renderList(item.tasks, (task) => {
								return openBlock(), createElementBlock("li", {
									key: task.id,
									class: normalizeClass(_ctx.$style.row)
								}, [
									(openBlock(), createElementBlock("svg", {
										class: normalizeClass(_ctx.$style.treeBranch),
										viewBox: "0 0 16 8",
										preserveAspectRatio: "none",
										fill: "none",
										stroke: "currentColor",
										"aria-hidden": "true"
									}, [..._cache[2] || (_cache[2] = [createBaseVNode("path", { d: "M0 0Q0 4 4 4H16" }, null, -1)])], 2)),
									createBaseVNode("span", {
										role: "img",
										"aria-label": unref(i18n).baseText(statusLabels[task.status]),
										title: unref(i18n).baseText(statusLabels[task.status]),
										"data-status": task.status
									}, [task.status === "in_progress" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
										key: 0,
										type: "dots",
										style: { "color": "var(--color--text--tint-1)" },
										size: "medium",
										"aria-hidden": "true"
									})) : (openBlock(), createBlock(unref(N8nIcon_default), {
										key: 1,
										icon: statusIcons[task.status],
										color: statusIconColors[task.status],
										size: "medium",
										"aria-hidden": "true"
									}, null, 8, ["icon", "color"]))], 8, _hoisted_4),
									createVNode(unref(N8nText_default), {
										bold: "",
										step: "xs",
										color: task.status === "done" ? void 0 : "text-light",
										class: normalizeClass([_ctx.$style.itemTitle, { [_ctx.$style.inProgress]: task.status === "in_progress" }]),
										title: task.title
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(task.title), 1)]),
										_: 2
									}, 1032, [
										"color",
										"class",
										"title"
									])
								], 2);
							}), 128))], 2)) : createCommentVNode("", true)], 2);
						}), 128))], 10, _hoisted_2$1)])]),
						_: 1
					}, 8, ["class", "aria-label"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [
						__props.traceRoute ? (openBlock(), createBlock(unref(N8nLink_default), {
							key: 0,
							to: __props.traceRoute,
							theme: "text",
							size: "small",
							underline: "",
							"data-testid": "agent-chat-plan-trace"
						}, {
							default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.traceLabel) }, [createVNode(unref(N8nIcon_default), {
								icon: "arrow-right",
								size: "small",
								"aria-hidden": "true"
							}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.chat.plan.viewTrace")), 1)], 2)]),
							_: 1
						}, 8, ["to"])) : createCommentVNode("", true),
						__props.showStop || __props.canStop || __props.stopping ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 1,
							variant: "ghost",
							size: "small",
							disabled: __props.stopping || !__props.canStop,
							"data-testid": "agent-chat-plan-stop",
							onClick: _cache[0] || (_cache[0] = ($event) => emit("stop", $event))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(stopLabel.value), 1)]),
							_: 1
						}, 8, ["disabled"])) : createCommentVNode("", true),
						createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.summary),
							"data-testid": "agent-chat-plan-summary"
						}, toDisplayString(summary.value), 3)
					], 2),
					__props.stopFailed ? (openBlock(), createElementBlock("p", {
						key: 0,
						class: normalizeClass(_ctx.$style.detail),
						role: "status"
					}, toDisplayString(unref(i18n).baseText("agents.chat.backgroundTasks.stopError")), 3)) : createCommentVNode("", true)
				]),
				_: 2
			}, [elapsed.value !== null ? {
				name: "header-trailing",
				fn: withCtx(() => [createVNode(unref(N8nText_default), {
					step: "xs",
					bold: "",
					color: "text-xlight",
					"aria-live": "off",
					class: normalizeClass(_ctx.$style.timer),
					"data-testid": "agent-chat-plan-timer"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(elapsed.value), 1)]),
					_: 1
				}, 8, ["class"])]),
				key: "0"
			} : void 0]), 1032, [
				"expanded",
				"label",
				"title"
			]))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	label: "_label_xw4le_450",
	footer: "_footer_xw4le_456",
	traceLabel: "_traceLabel_xw4le_464",
	summary: "_summary_xw4le_470",
	timer: "_timer_xw4le_478",
	details: "_details_xw4le_483",
	items: "_items_xw4le_491",
	detail: "_detail_xw4le_483",
	itemTitle: "_itemTitle_xw4le_511",
	inProgress: "_inProgress_xw4le_518",
	shimmer: "_shimmer_xw4le_1",
	running: "_running_xw4le_535",
	parentItem: "_parentItem_xw4le_539",
	hasChildren: "_hasChildren_xw4le_554",
	parentIcon: "_parentIcon_xw4le_558",
	children: "_children_xw4le_568",
	row: "_row_xw4le_573",
	treeBranch: "_treeBranch_xw4le_577",
	group: "_group_xw4le_604",
	status: "_status_xw4le_608",
	fadeIn: "_fadeIn_xw4le_1",
	spin: "_spin_xw4le_1",
	"skeleton-pulse": "_skeleton-pulse_xw4le_1",
	opacityPulse: "_opacityPulse_xw4le_1",
	popoverIn: "_popoverIn_xw4le_1",
	collapsibleSlideDown: "_collapsibleSlideDown_xw4le_1",
	collapsibleSlideUp: "_collapsibleSlideUp_xw4le_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_xw4le_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_xw4le_1",
	blurSwapIn: "_blurSwapIn_xw4le_1",
	blurSwapOut: "_blurSwapOut_xw4le_1",
	pulse: "_pulse_xw4le_1",
	pulseGlow: "_pulseGlow_xw4le_1",
	pulseGlowDelayed: "_pulseGlowDelayed_xw4le_1",
	fade: "_fade_xw4le_1",
	fadeInUp: "_fadeInUp_xw4le_1",
	fadeInDown: "_fadeInDown_xw4le_1",
	fadeInLeft: "_fadeInLeft_xw4le_1",
	fadeInRight: "_fadeInRight_xw4le_1",
	fadeOut: "_fadeOut_xw4le_1",
	fadeOutDown: "_fadeOutDown_xw4le_1",
	fadeOutUp: "_fadeOutUp_xw4le_1",
	fadeOutLeft: "_fadeOutLeft_xw4le_1",
	fadeOutRight: "_fadeOutRight_xw4le_1",
	ping: "_ping_xw4le_1",
	blinkBackground: "_blinkBackground_xw4le_1",
	typingBlink: "_typingBlink_xw4le_1"
} }]]);
// src/features/agents/components/AgentChatTaskStopNotice.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = { key: 0 };
var AgentChatTaskStopNotice_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatTaskStopNotice",
	props: {
		status: {},
		retryDisabled: { type: Boolean },
		traceRoute: {}
	},
	emits: ["retry"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const locale = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.stopNotice),
				role: "status",
				"aria-live": "polite",
				"data-testid": "agent-task-stop-status"
			}, [__props.status === "stopping" || __props.status === "preparing" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
				key: 0,
				type: "dots",
				size: "small",
				"aria-hidden": "true"
			})) : createCommentVNode("", true), createBaseVNode("div", null, [
				createBaseVNode("p", null, toDisplayString(unref(locale).baseText(`agents.chat.tasks.inline.${__props.status}`)), 1),
				__props.status === "stopping" ? (openBlock(), createElementBlock("p", _hoisted_1$2, toDisplayString(unref(locale).baseText("agents.chat.tasks.inline.wait")), 1)) : createCommentVNode("", true),
				__props.status === "failed" ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 1,
					variant: "ghost",
					size: "small",
					disabled: __props.retryDisabled,
					onClick: _cache[0] || (_cache[0] = ($event) => emit("retry", $event))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("agents.chat.tasks.retry")), 1)]),
					_: 1
				}, 8, ["disabled"])) : createCommentVNode("", true),
				__props.traceRoute ? (openBlock(), createBlock(unref(N8nLink_default), {
					key: 2,
					to: __props.traceRoute,
					theme: "text",
					size: "small",
					underline: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("agents.chat.plan.viewTrace")), 1)]),
					_: 1
				}, 8, ["to"])) : createCommentVNode("", true)
			])], 2);
		};
	}
}), [["__cssModules", { "$style": { stopNotice: "_stopNotice_ui2m6_1" } }]]);
// src/features/agents/components/AgentScheduleTestNotice.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentScheduleTestNotice_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentScheduleTestNotice",
	props: {
		runAgainDisabledReason: {},
		runAgainValidationIssues: {},
		runAgainLoading: { type: Boolean }
	},
	emits: ["run-again", "chat"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const locale = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.notice),
				role: "status",
				"data-testid": "agent-schedule-test-notice"
			}, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light",
				class: normalizeClass(_ctx.$style.text)
			}, {
				default: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "calendar",
					size: "small",
					"aria-hidden": "true"
				}), createTextVNode(" " + toDisplayString(unref(locale).baseText("agents.chat.scheduleTest.notice")), 1)]),
				_: 1
			}, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
				variant: "ghost",
				size: "small",
				"data-testid": "agent-schedule-test-chat",
				"data-attr": "agent-schedule-test-chat",
				onClick: _cache[0] || (_cache[0] = ($event) => emit("chat"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("agents.chat.scheduleTest.chat")), 1)]),
				_: 1
			}), createVNode(AgentValidationTooltip_default, {
				disabled: !__props.runAgainDisabledReason,
				fallback: __props.runAgainDisabledReason ?? "",
				action: "preview",
				issues: __props.runAgainValidationIssues
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "small",
					icon: "flask-conical",
					disabled: !!__props.runAgainDisabledReason,
					"focusable-when-disabled": "",
					loading: __props.runAgainLoading,
					"data-testid": "agent-schedule-test-run-again",
					"data-attr": "agent-schedule-test-run-again",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("run-again"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("agents.chat.scheduleTest.runAgain")), 1)]),
					_: 1
				}, 8, ["disabled", "loading"])]),
				_: 1
			}, 8, [
				"disabled",
				"fallback",
				"issues"
			])], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	notice: "_notice_1ktf5_1",
	text: "_text_1ktf5_13",
	actions: "_actions_1ktf5_19"
} }]]);
// src/features/agents/components/SessionFilesList.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = [
	"href",
	"download",
	"title"
];
var SessionFilesList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SessionFilesList",
	props: {
		files: {},
		fileHref: { type: Function },
		loading: { type: Boolean },
		error: { type: Boolean }
	},
	setup(__props) {
		const i18n = useI18n();
		function formatDate(createdAt) {
			const { date, time } = convertToDisplayDate(createdAt);
			return `${date} ${time}`;
		}
		/** A sandbox file name is a path in outputs/. The browser saves the base name. */
		function baseName(fileName) {
			return fileName.slice(fileName.lastIndexOf("/") + 1);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass(_ctx.$style.list),
				"data-test-id": "session-files-list"
			}, [createVNode(unref(N8nText_default), {
				tag: "h3",
				size: "small",
				bold: "",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.sessionFiles.title")), 1)]),
				_: 1
			}), __props.error ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				size: "small",
				color: "danger",
				"data-test-id": "session-files-error"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.sessionFiles.loadFailed")), 1)]),
				_: 1
			})) : __props.loading && __props.files.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 1,
				size: "small",
				color: "text-light",
				"data-test-id": "session-files-loading"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.sessionFiles.loading")), 1)]),
				_: 1
			})) : __props.files.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 2,
				size: "small",
				color: "text-light",
				"data-test-id": "session-files-empty"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.sessionFiles.empty")), 1)]),
				_: 1
			})) : (openBlock(), createElementBlock("ul", {
				key: 3,
				class: normalizeClass(_ctx.$style.items)
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.files, (file) => {
				return openBlock(), createElementBlock("li", {
					key: file.fileId,
					class: normalizeClass(_ctx.$style.item)
				}, [
					createVNode(unref(N8nIcon_default), {
						icon: "file",
						size: "small",
						class: normalizeClass(_ctx.$style.icon)
					}, null, 8, ["class"]),
					createBaseVNode("a", {
						href: __props.fileHref(file.fileId),
						download: baseName(file.fileName),
						title: file.fileName,
						class: normalizeClass(_ctx.$style.name),
						"data-test-id": "session-file-link"
					}, toDisplayString(file.fileName), 11, _hoisted_1$1),
					createVNode(unref(N8nText_default), {
						size: "xsmall",
						color: "text-light",
						class: normalizeClass(_ctx.$style.date)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(formatDate(file.createdAt)), 1)]),
						_: 2
					}, 1032, ["class"])
				], 2);
			}), 128))], 2))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	list: "_list_11bwq_1",
	items: "_items_11bwq_10",
	item: "_item_11bwq_10",
	icon: "_icon_11bwq_27",
	name: "_name_11bwq_32",
	date: "_date_11bwq_41"
} }]]);
// src/features/agents/utils/composer-attachments.ts
/**
* Merges the client context for one message. `base` (the client context from the
* panel prop) comes first, then the patches of the staged chips, in the order
* the host added them. Array values for the same key are joined, so that two
* chips that each add `{ attachments: [x] }` send both attachments. For other
* values, the last patch wins. Returns undefined when there is no base and no
* patch adds a key.
*/
function mergeClientContextPatches(attachments, base) {
	const merged = new Map(base ? Object.entries(base) : []);
	let hasContext = base !== void 0;
	for (const { clientContextPatch } of attachments) for (const [key, value] of Object.entries(clientContextPatch ?? {})) {
		const current = merged.get(key);
		merged.set(key, Array.isArray(current) && Array.isArray(value) ? [...current, ...value] : value);
		hasContext = true;
	}
	return hasContext ? Object.fromEntries(merged) : void 0;
}
// src/features/agents/composables/agentTelemetry.utils.ts
/**
* Compute a stable join key. Keep the configuration text inside the hash input.
*/
async function sha256Hex16(input) {
	return (await sha256(input)).slice(0, 16);
}
function toolIdentifier(ref) {
	if (ref.type === "custom") return ref.id ?? "";
	if (ref.type === "workflow") return ref.name ?? ref.workflow ?? "";
	return ref.name ?? ref.node?.nodeType ?? "";
}
function toolIdentifiersFromConfig(config) {
	return (config?.tools ?? []).map(toolIdentifier).filter(Boolean).sort();
}
function skillIdentifiersFromConfig(config) {
	return (config?.skills ?? []).map((ref) => ref.id).filter(Boolean).sort();
}
function taskIdentifiersFromConfig(config) {
	return Array.from(new Set((config?.tasks ?? []).map((ref) => ref.id).filter(Boolean))).sort();
}
async function buildAgentConfigFingerprint(config, connectedTriggers, additionalConfiguredTriggers = []) {
	const instructions = config?.instructions ?? "";
	const tools = toolIdentifiersFromConfig(config);
	const skills = skillIdentifiersFromConfig(config);
	const tasks = taskIdentifiersFromConfig(config);
	const configuredTriggers = /* @__PURE__ */ new Set([...(config?.integrations ?? []).filter((integration) => !isDraftIntegration(integration)).map((integration) => integration.type), ...additionalConfiguredTriggers]);
	const triggers = connectedTriggers.filter((trigger) => configuredTriggers.has(trigger)).sort();
	const vectorStores = (config?.vectorStores ?? []).map((store) => `${store.provider}:${store.name}`).sort();
	const memory = config?.memory ? {
		enabled: config.memory.enabled,
		storage: config.memory.storage
	} : null;
	const model = config?.model ?? null;
	return {
		skills,
		tasks,
		triggers,
		memory,
		config_version: await sha256Hex16(JSON.stringify({
			instructions,
			tools,
			skills,
			tasks,
			triggers,
			vector_stores: vectorStores,
			memory,
			model
		}))
	};
}
function deriveAgentStatus(agent) {
	if (!agent?.activeVersionId) return "draft";
	return hasAgentUnpublishedChanges(agent) ? "draft" : "production";
}
// src/features/agents/composables/useAgentPlan.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function useAgentPlan(target) {
	const root = useRootStore();
	const push = usePushConnectionStore();
	const visibility = useDocumentVisibility();
	const plan = ref(null);
	const identity = computed(() => [
		target.projectId(),
		target.agentId(),
		target.threadId(),
		target.active(),
		target.channel?.()
	]);
	let request = 0;
	let disposed = false;
	async function refresh() {
		const threadId = target.threadId();
		if (!threadId || !target.active() || disposed || visibility.value !== "visible") return;
		if (target.channel?.() === "system") return;
		const read = ++request;
		try {
			const result = await getAgentPlan(root.restApiContext, target.projectId(), target.agentId(), threadId, target.channel?.());
			if (disposed || read !== request) return;
			if (result && plan.value?.planId === result.planId && result.revision < plan.value.revision) return;
			plan.value = result;
		} catch {}
	}
	const unsubscribe = push.addEventListener((event) => {
		if ((event.type === "agentBackgroundTasksUpdated" || event.type === "agentExecutionUpdated") && event.data.projectId === target.projectId() && event.data.agentId === target.agentId() && event.data.threadId === target.threadId()) refresh();
	});
	watch(identity, () => {
		request++;
		plan.value = null;
		refresh();
	}, {
		immediate: true,
		flush: "sync"
	});
	watch([visibility, () => push.isConnected], () => {
		refresh();
	});
	onScopeDispose(() => {
		disposed = true;
		request++;
		unsubscribe();
	});
	return {
		plan,
		refresh
	};
}
// src/features/agents/composables/useAgentTaskCancellation.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function useAgentTaskCancellation(target) {
	const root = useRootStore();
	const push = usePushConnectionStore();
	const visibility = useDocumentVisibility();
	const state = ref(null);
	const sending = ref(false);
	const awaitingState = ref(false);
	const isStopping = computed(() => sending.value || awaitingState.value);
	let revision = 0;
	let readRevision = 0;
	let disposed = false;
	function applyState(result) {
		const previous = state.value;
		if (previous && result?.planId === previous.planId) {
			if (result.requestedAt < previous.requestedAt) return;
			if (result.plan && previous.plan && result.plan.revision < previous.plan.revision) return;
		}
		state.value = result;
		if (result) awaitingState.value = false;
	}
	async function refresh(afterStop = false) {
		const threadId = target.threadId();
		if (!threadId || !target.active() || visibility.value !== "visible" || disposed || sending.value && !afterStop) return;
		const current = revision;
		const read = ++readRevision;
		try {
			const result = await getAgentTaskCancellation(root.restApiContext, target.projectId(), target.agentId(), threadId, target.channel());
			if (!disposed && current === revision && read === readRevision && result !== void 0) applyState(result);
		} catch {}
	}
	async function stopAll() {
		if (!target.threadId() || isStopping.value) return;
		sending.value = true;
		const current = ++revision;
		try {
			await target.requestStop(target.planId());
			if (!disposed && current === revision) awaitingState.value = true;
		} finally {
			if (!disposed && current === revision) {
				await refresh(true);
				if (!disposed && current === revision) sending.value = false;
			}
		}
	}
	const unsubscribe = push.addEventListener((event) => {
		if ((event.type === "agentBackgroundTasksUpdated" || event.type === "agentExecutionUpdated") && event.data.threadId === target.threadId() && event.data.agentId === target.agentId() && event.data.projectId === target.projectId()) refresh();
	});
	watch([
		target.projectId,
		target.agentId,
		target.threadId,
		target.channel
	], () => {
		revision++;
		state.value = null;
		awaitingState.value = false;
		sending.value = false;
		refresh();
	}, {
		immediate: true,
		flush: "sync"
	});
	watch([
		target.active,
		visibility,
		() => push.isConnected
	], () => {
		refresh();
	});
	onScopeDispose(() => {
		disposed = true;
		revision++;
		unsubscribe();
	});
	return {
		state,
		isStopping,
		stopAll,
		refresh
	};
}
// src/features/agents/composables/useAgentChatTaskControls.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function useAgentChatTaskControls(options) {
	const locale = useI18n();
	const toast = useToast();
	let disposed = false;
	const supportsPlanStop = computed(() => options.channel() !== "system");
	const planStopActive = computed(() => supportsPlanStop.value && options.backgroundJobsActive());
	const completedPlanCalls = computed(() => options.messages().flatMap((message) => message.toolCalls ?? []).filter((call) => [
		"create_plan",
		"read_plan",
		"update_plan",
		"close_plan"
	].includes(call.tool) && call.state === TOOL_CALL_STATE.DONE).map((call) => call.toolCallId).join(","));
	const { plan: currentPlan, refresh: refreshPlan } = useAgentPlan({
		projectId: options.projectId,
		agentId: options.agentId,
		threadId: options.threadId,
		active: () => true,
		channel: options.channel
	});
	const { state: planStop, isStopping: stoppingPlan, stopAll: stopPlan } = useAgentTaskCancellation({
		projectId: options.projectId,
		agentId: options.agentId,
		threadId: options.threadId,
		channel: options.channel,
		active: () => planStopActive.value,
		planId: () => currentPlan.value?.planId ?? null,
		requestStop: options.requestStop
	});
	const { jobs: backgroundJobs, respondToApproval, stopAll, isStopping } = useAgentBackgroundJobs({
		projectId: options.projectId,
		agentId: options.agentId,
		threadId: options.threadId,
		active: options.backgroundJobsActive,
		channel: options.channel,
		receivedJobs: () => options.messages().flatMap((message) => message.backgroundJobSignal?.tasks ?? [])
	});
	watch(completedPlanCalls, () => {
		refreshPlan();
	});
	const currentPlanStop = computed(() => planStopActive.value && planStop.value?.planId === (currentPlan.value?.planId ?? null) ? planStop.value : null);
	const planExpanded = ref(false);
	watch([
		options.projectId,
		options.agentId,
		options.threadId,
		() => currentPlan.value?.planId
	], () => {
		planExpanded.value = false;
	});
	const canStopBackgroundJobs = computed(() => backgroundJobs.value.some((job) => job.status === "running" || job.status === "suspended"));
	const backgroundStoppingIds = computed(() => new Set(backgroundJobs.value.filter((job) => (job.status === "running" || job.status === "suspended") && (isStopping.value || job.pauseRequested)).map((job) => job.id)));
	const stopFailed = ref(false);
	let stopRequestId = 0;
	const tasksStopping = computed(() => isStopping.value || stoppingPlan.value || currentPlanStop.value?.status === "stopping" || backgroundStoppingIds.value.size > 0);
	const canRetryStop = computed(() => stopFailed.value || currentPlanStop.value?.status === "failed" || !isStopping.value && backgroundJobs.value.some((job) => job.kind === "workflow" && job.status === "running" && job.pauseRequested));
	const stopDisabled = computed(() => supportsPlanStop.value ? isStopping.value || stoppingPlan.value || tasksStopping.value && !canRetryStop.value : isStopping.value);
	const backgroundStopLabel = computed(() => {
		if (!supportsPlanStop.value) return locale.baseText("agents.chat.backgroundTasks.stopAll");
		if (stopDisabled.value) return locale.baseText("agents.chat.tasks.stopping");
		if (canRetryStop.value) return locale.baseText("agents.chat.tasks.retry");
		return locale.baseText("agents.chat.tasks.stopAll");
	});
	const tasksStopped = computed(() => {
		if (!planStopActive.value) return false;
		if (tasksStopping.value || canStopBackgroundJobs.value) return false;
		if (backgroundJobs.value.some((job) => job.status === "paused")) return true;
		const latest = [...backgroundJobs.value].sort((a, b) => (b.settledAt ?? "").localeCompare(a.settledAt ?? ""))[0];
		return Boolean(latest?.pauseRequested);
	});
	const planStopped = computed(() => {
		const unfinished = (currentPlan.value ? getAgentPlanTasks(currentPlan.value) : []).filter((item) => [
			"pending",
			"in_progress",
			"paused"
		].includes(item.status));
		return unfinished.length > 0 && unfinished.every((item) => item.status === "paused");
	});
	const canStopPlan = computed(() => planStopActive.value && !planStopped.value && (canStopBackgroundJobs.value || !currentPlan.value?.closed && currentPlan.value?.document.items.some((item) => item.status === "pending" || item.status === "in_progress" || item.kind === "group" && item.tasks.some((task) => task.status === "pending" || task.status === "in_progress"))));
	const showPlanStop = computed(() => planStopActive.value && (canStopPlan.value || tasksStopping.value));
	watch([
		options.projectId,
		options.agentId,
		options.threadId,
		() => currentPlan.value?.planId,
		options.channel,
		planStopActive
	], () => {
		stopFailed.value = false;
		stopRequestId++;
	}, { flush: "sync" });
	watch(canStopBackgroundJobs, () => {
		stopFailed.value = false;
	});
	let taskStopFocus;
	async function restoreTaskStopFocus() {
		if (!taskStopFocus) return;
		const target = taskStopFocus;
		taskStopFocus = void 0;
		await nextTick();
		if (disposed || !options.visible() || options.threadId() !== target.threadId || options.projectId() !== target.projectId || options.agentId() !== target.agentId || options.hasPendingApprovals() || document.activeElement !== document.body) return;
		if (target.button instanceof HTMLElement && target.button.isConnected && !target.button.matches(":disabled")) target.button.focus({ preventScroll: true });
		else options.focusInput({ preventScroll: true });
	}
	watch(stopDisabled, () => {
		restoreTaskStopFocus();
	});
	async function stopTasks(event) {
		const stopCurrentPlan = planStopActive.value;
		if (stopDisabled.value || !(canRetryStop.value || (stopCurrentPlan ? canStopPlan.value : canStopBackgroundJobs.value))) return;
		stopFailed.value = false;
		const requestId = ++stopRequestId;
		if (event.currentTarget === document.activeElement) taskStopFocus = {
			button: event.currentTarget,
			threadId: options.threadId(),
			projectId: options.projectId(),
			agentId: options.agentId()
		};
		try {
			if (stopCurrentPlan) await stopPlan();
			else await stopAll();
		} catch (error) {
			if (disposed || requestId !== stopRequestId) return;
			stopFailed.value = true;
			if (stopCurrentPlan) refreshPlan();
			if (!planStopActive.value) toast.showError(error, locale.baseText("agents.chat.backgroundTasks.stopError"));
		}
		await restoreTaskStopFocus();
	}
	const hideStoppedStack = computed(() => planStopActive.value && (stoppingPlan.value || stopFailed.value || currentPlanStop.value && currentPlanStop.value.status !== "resumed" || (currentPlan.value ? planStopped.value : tasksStopped.value)));
	const planFinished = computed(() => currentPlan.value !== null && isAgentPlanFinished(currentPlan.value));
	const showPlanCard = computed(() => Boolean(currentPlan.value) && !hideStoppedStack.value && !planFinished.value);
	const stopNotice = computed(() => {
		if (!planStopActive.value) return null;
		if (stoppingPlan.value) return "stopping";
		if (stopFailed.value || currentPlanStop.value?.status === "failed") return "failed";
		if (currentPlanStop.value?.status === "resumed") return null;
		if (currentPlanStop.value?.status === "stopping") return "stopping";
		const report = currentPlanStop.value?.report;
		if (options.messages().some((message) => message.executionId === report?.executionId && message.stopReport && (message.content.trim() || message.status !== "streaming"))) return null;
		if (currentPlanStop.value?.reportFailed) return "reportFailed";
		if (report && ["queued", "running"].includes(report.status) && !options.messages().some((message) => message.executionId === report.executionId && message.role === "assistant" && message.content.trim())) return "preparing";
		return null;
	});
	const awaitingSummary = computed(() => options.backgroundJobsActive() && !hideStoppedStack.value && !stopNotice.value && (!currentPlan.value || planFinished.value) && backgroundJobs.value.length > 0 && backgroundJobs.value.every((job) => [
		"completed",
		"failed",
		"cancelled"
	].includes(job.status)));
	const summaryWaitExpired = ref(false);
	watch(awaitingSummary, (awaiting, _, onCleanup) => {
		summaryWaitExpired.value = false;
		if (!awaiting) return;
		const timer = setTimeout(() => {
			summaryWaitExpired.value = true;
		}, AGENT_SUMMARY_WAIT_TIMEOUT);
		onCleanup(() => clearTimeout(timer));
	}, { immediate: true });
	const preparingSummary = computed(() => awaitingSummary.value && !summaryWaitExpired.value);
	const summaryMissing = computed(() => awaitingSummary.value && summaryWaitExpired.value);
	watch(hideStoppedStack, () => {
		restoreTaskStopFocus();
	});
	const showBackgroundJobs = computed(() => options.backgroundJobsActive() && !hideStoppedStack.value && (!supportsPlanStop.value || !currentPlan.value) && backgroundJobs.value.some((job) => ["running", "suspended"].includes(job.status)));
	const planCardProps = computed(() => ({
		showStop: showPlanStop.value,
		canStop: canStopPlan.value,
		stopping: planStopActive.value && stopDisabled.value,
		stopped: planStopped.value,
		stoppedAt: currentPlanStop.value?.requestedAt,
		stopFailed: canRetryStop.value && canStopPlan.value && !isStopping.value
	}));
	onBeforeUnmount(() => {
		disposed = true;
	});
	return {
		currentPlan,
		planExpanded,
		planStopActive,
		planCardProps,
		showPlanCard,
		backgroundJobs,
		showBackgroundJobs,
		canStopBackgroundJobs,
		backgroundStoppingIds,
		backgroundStopLabel,
		tasksStopping,
		stopDisabled,
		stopNotice,
		preparingSummary,
		summaryMissing,
		stopTasks,
		respondToApproval
	};
}
// src/features/agents/composables/useAgentTestRunTools.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
/**
* Fetches tool testability for an agent's safe-testing run before the first message.
* Silently returns an empty list if the backend flag is off (404) or the request fails.
*/
function useAgentTestRunTools(options) {
	const rootStore = useRootStore();
	const tools = ref([]);
	const isLoading = ref(false);
	let requestVersion = 0;
	async function refresh() {
		const version = ++requestVersion;
		if (!options.enabled.value || !options.projectId.value || !options.agentId.value) {
			tools.value = [];
			isLoading.value = false;
			return;
		}
		isLoading.value = true;
		try {
			const response = await getAgentTestRunTools(rootStore.restApiContext, options.projectId.value, options.agentId.value);
			if (version !== requestVersion) return;
			tools.value = Array.isArray(response.tools) ? response.tools : [];
		} catch {
			if (version !== requestVersion) return;
			tools.value = [];
		} finally {
			if (version === requestVersion) isLoading.value = false;
		}
	}
	watch([
		options.enabled,
		options.projectId,
		options.agentId,
		() => options.configKey?.value
	], () => {
		refresh();
	}, { immediate: true });
	return {
		tools,
		isLoading,
		refresh
	};
}
// src/features/agents/composables/useAgentSafeTestingFlag.ts
init_runtime_core_esm_bundler();
/**
* Per-user safe testing rollout flag for the agent builder panel.
* Mirrors the backend `SafeTestingFlagGate` check: only an explicit `true` enables it.
*/
function useAgentSafeTestingFlag() {
	const posthog = usePostHog();
	return computed(() => posthog.isFeatureEnabled(AGENT_SAFE_TESTING_FLAG));
}
// src/features/agents/components/AgentChatPanel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = [
	"aria-label",
	"title",
	"data-status"
];
var _hoisted_2 = { key: 3 };
var IME_COMPOSITION_KEYCODE = 229;
var AgentChatPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatPanel",
	props: {
		visible: {
			type: Boolean,
			default: true
		},
		autofocus: { type: Boolean },
		projectId: {},
		agentId: {},
		mode: { default: "panel" },
		continueSessionId: { default: void 0 },
		newSession: {
			type: Boolean,
			default: false
		},
		agentConfig: {},
		emptyStateIcon: {},
		attachmentCapabilities: {},
		acceptedMimeTypes: { default: void 0 },
		agentStatus: {},
		connectedTriggers: {},
		canSendToAssistant: {
			type: Boolean,
			default: false
		},
		dismissedFixToolCallIds: { default: () => [] },
		beforeSend: {
			type: Function,
			default: void 0
		},
		inputDraft: { default: void 0 },
		backgroundJobsActive: {
			type: Boolean,
			default: false
		},
		sessionFilesEnabled: { type: Boolean },
		channel: { default: "chat" },
		chatMode: { default: void 0 },
		centerEmptyState: {
			type: Boolean,
			default: false
		},
		animateComposerMove: {
			type: Boolean,
			default: false
		},
		budgetCards: {
			type: Boolean,
			default: false
		},
		increaseBudget: {
			type: Function,
			default: void 0
		},
		clientContext: {
			type: Function,
			default: void 0
		},
		inlineTokens: { default: void 0 },
		messageReferences: {
			type: Function,
			default: void 0
		},
		placeholder: { default: void 0 },
		placeholderPreview: {},
		composerHeight: {},
		maxLength: {},
		showAttachButton: {
			type: Boolean,
			default: true
		},
		attachButtonIcon: { default: "paperclip" },
		steerOpenCards: {
			type: Boolean,
			default: true
		},
		interactionExtensions: { default: () => [] },
		disabled: {
			type: Boolean,
			default: false
		},
		scheduleTestDisabledReason: {},
		scheduleTestValidationIssues: {},
		scheduleTestRunning: { type: Boolean },
		thinkingLabel: {},
		stoppedLabel: {}
	},
	emits: [
		"update:streaming",
		"update:inputDraft",
		"content-change",
		"draft-cleared",
		"continue-loaded",
		"usage-updated",
		"session-created",
		"initial-consumed",
		"back",
		"open-build",
		"send-to-assistant",
		"first-user-message",
		"agent-unavailable",
		"schedule-test-run-again",
		"schedule-test-chat",
		"message-accepted",
		"stream-event",
		"composer-attachment-removed",
		"token-query",
		"message-sending",
		"new-test-run"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const locale = useI18n();
		const { isMacOs } = useDeviceSupport();
		const rootStore = useRootStore();
		const agentTelemetry = useAgentTelemetry();
		const toast = useToast();
		const { capabilities, messages, queuedMessages, removingQueueIds, steeringQueueIds, canSteer, steerQueuedMessage, removeQueuedMessage, reorderQueuedMessage, isReorderingQueue, isSubmitting, isLoadingHistory, hasOlderMessages, loadOlderMessages, getFullHistory, isStreaming, isStreamAttached, refresh, isCancelling, messagingState, fatalError, warnings, loadHistory, clearHistory, sendMessage, stopGenerating, requestTaskStop, detachStream, resume, cancelAndSteer, dismissFatalError, dismissWarning, clearBudgetNotices, sessionTestTaskId } = useAgentChatStream({
			projectId: toRef(props, "projectId"),
			agentId: toRef(props, "agentId"),
			continueSessionId: toRef(props, "continueSessionId"),
			newSession: toRef(props, "newSession"),
			channel: toRef(props, "channel"),
			chatMode: toRef(props, "chatMode"),
			onHistoryLoaded: (count) => {
				if (props.continueSessionId) emit("continue-loaded", {
					sessionId: props.continueSessionId,
					count
				});
			},
			onSessionCreated: (sessionId) => emit("session-created", sessionId),
			onUsageUpdated: (update) => emit("usage-updated", update),
			onAgentUnavailable: () => emit("agent-unavailable"),
			budgetCards: props.budgetCards,
			interactionExtensions: props.interactionExtensions,
			onStreamEvent: (event) => emit("stream-event", event),
			messageReferences: (clientContext) => props.messageReferences?.(clientContext) ?? []
		});
		provide(AGENTS_CHAT_INTERACTION_EXTENSIONS, computed(() => props.interactionExtensions));
		const editingQueueId = ref();
		provide(AGENT_ATTACHMENT_URL_KEY, (attachmentId) => getChatAttachmentUrl(rootStore.restApiContext, props.projectId, props.agentId, attachmentId, props.channel, props.continueSessionId));
		const firstMessagePreview = ref();
		const previewQueueId = ref();
		const isPreviewingFirstMessage = computed(() => !!firstMessagePreview.value && messages.value.length === 0);
		const queueRows = computed(() => isPreviewingFirstMessage.value ? queuedMessages.value.filter((item) => item.id !== previewQueueId.value) : queuedMessages.value);
		const queueExpanded = ref(false);
		const queueOrder = shallowRef();
		const displayedQueueRows = computed(() => queueOrder.value ?? queueRows.value);
		const queueDisplayItems = computed(() => displayedQueueRows.value.map((item) => ({
			id: item.id,
			message: item.message,
			attachmentNames: item.attachments?.map((attachment) => attachment.fileName),
			notice: item.steeringExecutionId ? locale.baseText("agents.chat.queue.steering") : void 0
		})));
		const queueSteerAction = computed(() => ({
			label: locale.baseText("agents.chat.queue.steer"),
			tooltip: locale.baseText("agents.chat.queue.steerTooltip"),
			icon: "corner-down-right"
		}));
		function isDisplayedQueueItemBusy(item) {
			const queuedItem = displayedQueueRows.value.find((entry) => entry.id === item.id);
			return !queuedItem || isQueueItemBusy(queuedItem);
		}
		function editQueuedMessage(id) {
			const item = queuedMessages.value.find((entry) => entry.id === id);
			if (item) startQueueEdit(item);
		}
		async function loadChatAttachmentFile(attachment) {
			if (attachment.file) return attachment.file;
			if (!attachment.fileId) throw new Error("Attachment is unavailable");
			const url = getChatAttachmentUrl(rootStore.restApiContext, props.projectId, props.agentId, attachment.fileId, props.channel);
			const response = await fetch(url, { credentials: "include" });
			if (!response.ok) throw new Error(`Attachment download failed: ${response.status}`);
			return new File([await response.blob()], attachment.fileName, { type: attachment.mimeType });
		}
		async function startQueueEdit(item) {
			if (isInputLocked.value || hasDraft.value || isQueueItemBusy(item) || isSubmissionBlocked.value) return;
			queueExpanded.value = true;
			const target = {
				projectId: props.projectId,
				agentId: props.agentId,
				continueSessionId: props.continueSessionId
			};
			function isCurrentTarget() {
				return !disposed && props.projectId === target.projectId && props.agentId === target.agentId && props.continueSessionId === target.continueSessionId;
			}
			editingQueueId.value = item.id;
			try {
				/** Load attachments before removal so a failed download leaves the message queued. */
				const files = await Promise.all((item.attachments ?? []).map((attachment) => loadChatAttachmentFile({
					...attachment,
					fileId: attachment.id
				})));
				if (!isCurrentTarget() || hasDraft.value) return;
				if (await removeQueuedMessage(item.id) !== "removed" || !isCurrentTarget()) return;
				inputText.value = item.message;
				attachedFiles.value = files;
				editingQueueId.value = void 0;
				await nextTick();
				if (isCurrentTarget()) focusInput();
			} catch (error) {
				if (isCurrentTarget()) toast.showError(error, locale.baseText("agents.chat.queue.removeError"));
			} finally {
				if (isCurrentTarget()) editingQueueId.value = void 0;
			}
		}
		/** Allows Option/Alt + Up to edit the last sent queued message */
		function onChatInputKeydown(event) {
			/** Keep text navigation, modified shortcuts, and composition unchanged. */
			if (event.key === "ArrowUp" && event.target instanceof HTMLElement && event.target === chatInput.value?.getEditorElement() && !inputText.value && !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.isComposing && event.keyCode !== IME_COMPOSITION_KEYCODE && !event.repeat && hasAttachmentCards.value && removingAttachments.value.size === 0) {
				event.preventDefault();
				event.stopPropagation();
				attachmentGroupRef.value?.focus();
				return;
			}
			if (!(event.target instanceof HTMLElement) || event.target !== chatInput.value?.getEditorElement() || event.key !== "ArrowUp" || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing || event.repeat || hasDraft.value || isSubmissionBlocked.value) return;
			const item = queueRows.value.at(-1);
			if (!item || isQueueItemBusy(item)) return;
			event.preventDefault();
			event.stopPropagation();
			startQueueEdit(item);
		}
		function isQueueItemBusy(item) {
			return !!editingQueueId.value || isReorderingQueue.value || !!item.steeringExecutionId || steeringQueueIds.value.has(item.id) || removingQueueIds.value.has(item.id);
		}
		function canMoveQueueItem(items, from, to) {
			if (editingQueueId.value || from === to || !items[from] || !items[to]) return false;
			if (isPreviewingFirstMessage.value && previewQueueId.value) return false;
			return !items.slice(Math.min(from, to), Math.max(from, to) + 1).some(isQueueItemBusy);
		}
		function canDragQueueItem(index) {
			const items = displayedQueueRows.value;
			return canMoveQueueItem(items, index, index - 1) || canMoveQueueItem(items, index, index + 1);
		}
		function startQueueDrag() {
			queueOrder.value = [...queueRows.value];
			queueExpanded.value = true;
		}
		function canDropQueueItem(event) {
			const { index, futureIndex } = event.draggedContext;
			return canMoveQueueItem(displayedQueueRows.value, index, futureIndex);
		}
		function endQueueDrag(event) {
			const items = queueOrder.value;
			queueOrder.value = void 0;
			if (items && event.oldIndex !== void 0 && event.newIndex !== void 0) moveQueueItem(items, event.oldIndex, event.newIndex);
		}
		async function moveQueueItem(items, from, to) {
			if (!canMoveQueueItem(items, from, to)) return;
			const item = items[from];
			const reordered = [...items];
			reordered.splice(from, 1);
			reordered.splice(to, 0, item);
			queueOrder.value = reordered;
			queueExpanded.value = true;
			await reorderQueuedMessage(item.id, items[to].id, items.filter((entry) => !entry.steeringExecutionId).map((entry) => entry.id));
			if (queueOrder.value !== reordered) return;
			queueOrder.value = void 0;
		}
		const { currentPlan, planExpanded, planStopActive, planCardProps, showPlanCard, backgroundJobs, showBackgroundJobs, canStopBackgroundJobs, backgroundStoppingIds, backgroundStopLabel, tasksStopping, stopDisabled, stopNotice, preparingSummary, summaryMissing, stopTasks, respondToApproval } = useAgentChatTaskControls({
			projectId: () => props.projectId,
			agentId: () => props.agentId,
			threadId: () => props.continueSessionId,
			channel: () => props.channel,
			backgroundJobsActive: () => props.backgroundJobsActive,
			visible: () => props.visible,
			messages: () => messages.value,
			requestStop: requestTaskStop,
			hasPendingApprovals: () => hasDockedCard.value,
			focusInput
		});
		const backgroundRunningCount = computed(() => backgroundJobs.value.filter((job) => job.status === "running").length);
		const backgroundInProgress = computed(() => backgroundRunningCount.value > 0 || backgroundStoppingIds.value.size > 0);
		const backgroundTitle = computed(() => {
			const stoppingCount = backgroundStoppingIds.value.size;
			if (stoppingCount > 0) return locale.baseText("agents.chat.backgroundTasks.stoppingCount", {
				adjustToNumber: stoppingCount,
				interpolate: { count: stoppingCount }
			});
			if (backgroundJobs.value.some((job) => job.status === "suspended")) return locale.baseText("agents.chat.backgroundTasks.status.suspended");
			const count = backgroundRunningCount.value;
			return locale.baseText("agents.chat.backgroundTasks.runningCount", {
				adjustToNumber: count,
				interpolate: { count }
			});
		});
		const backgroundTraceRoute = computed(() => ({
			name: AGENT_SESSION_DETAIL_VIEW,
			params: {
				projectId: props.projectId,
				agentId: props.agentId,
				threadId: props.continueSessionId
			}
		}));
		const backgroundJobStatuses = computed(() => ({
			stopping: {
				icon: "loader-circle",
				label: locale.baseText("agents.chat.backgroundTasks.status.stopping")
			},
			paused: {
				icon: "circle-pause",
				label: locale.baseText("agents.chat.backgroundTasks.status.paused")
			},
			running: {
				icon: "loader-circle",
				label: locale.baseText("agents.chat.backgroundTasks.status.running")
			},
			completed: {
				icon: "circle-check",
				label: locale.baseText("agents.chat.backgroundTasks.status.completed")
			},
			failed: {
				icon: "circle-x",
				label: locale.baseText("agents.chat.backgroundTasks.status.failed")
			},
			cancelled: {
				icon: "circle-x",
				label: locale.baseText("agents.chat.backgroundTasks.status.cancelled")
			},
			waiting: {
				icon: "circle",
				label: locale.baseText("agents.chat.backgroundTasks.status.waiting")
			},
			suspended: {
				icon: "circle-pause",
				label: locale.baseText("agents.chat.backgroundTasks.status.suspended")
			}
		}));
		const backgroundApproval = computed(() => {
			if (!props.backgroundJobsActive) return void 0;
			for (const job of backgroundJobs.value) {
				if (job.status !== "suspended" || !job.approval) continue;
				const input = parseApprovalInput(job.approval.suspendPayload);
				if (input) return {
					id: job.id,
					title: job.title,
					approval: job.approval,
					input
				};
			}
		});
		const pendingApproval = computed(() => {
			const tail = messages.value.at(-1);
			if (!tail) return void 0;
			for (const payload of getMessageInteractives(tail)) {
				if (payload.toolName !== "approval" || payload.resolvedAt !== void 0 || !payload.runId) continue;
				return {
					runId: payload.runId,
					toolCallId: payload.toolCallId,
					input: payload.input
				};
			}
		});
		const hasPendingApprovals = computed(() => pendingApproval.value !== void 0 || backgroundApproval.value !== void 0);
		/**
		* The open question of the last turn. It takes the place of the composer, as an
		* approval does. A waiting card stays in the conversation: the workflow answers it.
		*/
		const composerCard = computed(() => {
			const payload = findTailOpenInteractive(messages.value);
			if (!payload?.runId || payload.toolName === "approval") return void 0;
			return payload.toolName === "wait" ? void 0 : payload;
		});
		const hasDockedCard = computed(() => hasPendingApprovals.value || composerCard.value !== void 0);
		function resumeComposerCard(resumeData, onAccepted) {
			const card = composerCard.value;
			if (!card?.runId) return;
			resume({
				runId: card.runId,
				toolCallId: card.toolCallId,
				resumeData
			}, onAccepted);
		}
		const pendingBackgroundResponses = ref(/* @__PURE__ */ new Set());
		async function respondToBackgroundApproval(approval, resumeData) {
			if (pendingBackgroundResponses.value.has(approval.toolCallId)) return;
			pendingBackgroundResponses.value.add(approval.toolCallId);
			const target = {
				projectId: props.projectId,
				agentId: props.agentId,
				continueSessionId: props.continueSessionId
			};
			try {
				await respondToApproval({
					runId: approval.runId,
					toolCallId: approval.toolCallId,
					resumeData
				});
			} catch (error) {
				if (disposed || !props.visible || props.projectId !== target.projectId || props.agentId !== target.agentId || props.continueSessionId !== target.continueSessionId) return;
				toast.showError(error, locale.baseText("agents.chat.backgroundTasks.approvalError"));
			} finally {
				pendingBackgroundResponses.value.delete(approval.toolCallId);
			}
		}
		const backgroundJobRows = computed(() => backgroundJobs.value.map((job) => {
			const stopping = backgroundStoppingIds.value.has(job.id);
			const stopped = job.status === "paused" || job.kind === "workflow" && job.status === "cancelled" && job.pauseRequested;
			let indicator = backgroundJobStatuses.value[job.status];
			if (stopping) indicator = backgroundJobStatuses.value.stopping;
			else if (stopped) indicator = backgroundJobStatuses.value.paused;
			else if (job.kind === "workflow" && job.status === "running") indicator = backgroundJobStatuses.value.waiting;
			return {
				...job,
				stopping,
				stopped,
				label: locale.baseText(job.kind === "workflow" ? "agents.chat.backgroundTasks.workflow" : job.kind === "approval" ? "agents.chat.backgroundTasks.approvalFor" : "agents.chat.backgroundTasks.subagent", { interpolate: { title: job.title } }),
				indicator
			};
		}));
		const now = ref(Date.now());
		const documentVisibility = useDocumentVisibility();
		const { pause: pauseTimer, resume: resumeTimer } = useIntervalFn(() => {
			now.value = Date.now();
		}, TIME.SECOND, { immediate: false });
		watch(() => props.backgroundJobsActive && backgroundInProgress.value && documentVisibility.value === "visible", (active) => {
			if (active) {
				now.value = Date.now();
				resumeTimer();
			} else pauseTimer();
		}, { immediate: true });
		const backgroundElapsed = computed(() => {
			const startedAt = backgroundJobs.value[0]?.startedAt;
			const start = startedAt ? Date.parse(startedAt) : now.value;
			return formatAgentElapsedTime((backgroundInProgress.value ? now.value : Math.max(...backgroundJobs.value.map((job) => Date.parse(job.settledAt ?? "") || now.value))) - start);
		});
		const attachedFiles = ref([]);
		/** Files and chip ids whose card plays its removal. */
		const removingAttachments = ref(/* @__PURE__ */ new Set());
		const { previewUrl } = useAttachmentPreviews(() => attachedFiles.value);
		const draftFileKeys = /* @__PURE__ */ new WeakMap();
		let nextDraftFileKey = 0;
		function draftFileKey(file) {
			let key = draftFileKeys.get(file);
			if (key === void 0) {
				key = nextDraftFileKey++;
				draftFileKeys.set(file, key);
			}
			return key;
		}
		/** Host chips need text or files before the message can be sent. */
		const composerAttachments = ref([]);
		const cardChips = computed(() => composerAttachments.value.map(({ chip }) => chip).filter((chip) => !chip.hostRendered));
		const hasAttachmentCards = computed(() => cardChips.value.length > 0 || attachedFiles.value.length > 0);
		/** Clear stale removal state only after the draft files or chips change. */
		watch(() => [...attachedFiles.value, ...cardChips.value.map(({ id }) => id)], (items) => {
			for (const item of removingAttachments.value) if (!items.includes(item)) removingAttachments.value.delete(item);
		});
		const chatInput = useTemplateRef("chatInput");
		const attachmentGroupRef = useTemplateRef("attachmentGroupRef");
		const backgroundJobCard = useTemplateRef("backgroundJobCard");
		const backgroundJobStopButton = useTemplateRef("backgroundJobStopButton");
		const approvalCards = useTemplateRef("approvalCards");
		function focusInput(options) {
			if (props.visible) chatInput.value?.focus(options);
		}
		/** Moves focus to the card that the run waits on, for a host that points the user to it. */
		function focusOpenInteraction() {
			if (hasOpenApproval.value || composerCard.value) {
				approvalCards.value?.querySelector("button")?.focus();
				return;
			}
			scrollArea.value?.scrollToBottom();
			focusInput();
		}
		let forceFocusPending = true;
		watch([
			chatInput,
			() => props.autofocus,
			() => props.visible
		], async ([input, autofocus, visible], [, previousAutofocus, wasVisible], onCleanup) => {
			if (!autofocus || !visible) {
				forceFocusPending = false;
				return;
			}
			if (!previousAutofocus || !wasVisible) forceFocusPending = true;
			if (!input) return;
			let cancelled = false;
			onCleanup(() => {
				cancelled = true;
			});
			await nextTick();
			if (cancelled || !props.autofocus || !props.visible || chatInput.value !== input) return;
			const activeElement = document.activeElement;
			if (!forceFocusPending && activeElement instanceof HTMLElement && activeElement !== document.body && activeElement !== document.documentElement) return;
			forceFocusPending = false;
			focusInput();
		});
		watch([
			showBackgroundJobs,
			canStopBackgroundJobs,
			hasDockedCard,
			() => props.projectId,
			() => props.agentId,
			() => props.continueSessionId,
			() => props.visible
		], async ([shown, stopShown, approvalsShown, ...target], [wasShown, stopWasShown, approvalsWereShown, ...previousTarget], onCleanup) => {
			if (!(!shown && wasShown && backgroundJobCard.value?.contains(document.activeElement) || !stopShown && stopWasShown && backgroundJobStopButton.value?.$el === document.activeElement || !approvalsShown && approvalsWereShown && approvalCards.value?.contains(document.activeElement)) || !props.visible || target.some((value, index) => value !== previousTarget[index])) return;
			let cancelled = false;
			onCleanup(() => {
				cancelled = true;
			});
			await nextTick();
			if (cancelled || disposed || !props.visible || hasDockedCard.value || document.activeElement !== document.body) return;
			focusInput({ preventScroll: true });
		});
		const attachmentCapabilities = computed(() => {
			if (props.attachmentCapabilities) return props.attachmentCapabilities;
			const model = props.agentConfig?.model;
			return model ? getProviderAttachmentCapabilities(model) : void 0;
		});
		const showAttach = computed(() => props.acceptedMimeTypes !== void 0 ? props.acceptedMimeTypes.length > 0 : true);
		const acceptedMimeTypes = computed(() => {
			if (props.acceptedMimeTypes !== void 0) return props.acceptedMimeTypes;
			const capabilities = attachmentCapabilities.value;
			return [capabilities ? acceptedMimeTypesFromCapabilities(capabilities) : "", AGENT_CHAT_DATA_ATTACHMENT_ACCEPT].filter(Boolean).join(",");
		});
		function handleFilesSelected(files) {
			for (const file of files) {
				if (attachedFiles.value.length >= 10) {
					toast.showMessage({
						type: "error",
						title: locale.baseText("agents.chat.attachments.tooMany", { interpolate: { limit: String(10) } })
					});
					break;
				}
				if (!showAttach.value || !isFileAcceptedByAccept(file.name, resolveFileMimeType(file.name, file.type), acceptedMimeTypes.value)) {
					toast.showMessage({
						type: "error",
						title: locale.baseText("agents.chat.attachments.unsupportedType", { interpolate: { fileName: file.name } })
					});
					continue;
				}
				if (file.size > 10485760) {
					toast.showMessage({
						type: "error",
						title: locale.baseText("agents.chat.attachments.tooLarge", { interpolate: {
							fileName: file.name,
							limit: String(10)
						} })
					});
					continue;
				}
				attachedFiles.value.push(file);
			}
		}
		/** The composer drops a file whose type is not accepted. Tell the user, the same as for a picked file. */
		function handleFilesRejected(files) {
			for (const file of files) toast.showMessage({
				type: "error",
				title: locale.baseText("agents.chat.attachments.unsupportedType", { interpolate: { fileName: file.name } })
			});
		}
		function handleFileRemove(file) {
			attachedFiles.value = attachedFiles.value.filter((f) => f !== file);
		}
		const internalInputText = ref(props.inputDraft ?? "");
		const inputText = computed({
			get: () => props.inputDraft !== void 0 ? props.inputDraft : internalInputText.value,
			set: (value) => {
				if (props.inputDraft !== void 0) emit("update:inputDraft", value);
				else internalInputText.value = value;
			}
		});
		const hasDraft = computed(() => inputText.value.trim().length > 0 || attachedFiles.value.length > 0);
		const isPreparingToSend = ref(false);
		/** A schedule test runs once, like the scheduled run, so its session takes no typed input. */
		const isInputLocked = computed(() => props.disabled || !!sessionTestTaskId.value);
		function runScheduleTestAgain() {
			if (sessionTestTaskId.value) emit("schedule-test-run-again", sessionTestTaskId.value);
		}
		/**
		* The composer takes no input while the host disables it, a send starts, or a
		* queued message moves back into it.
		*/
		const isComposerBlocked = computed(() => isInputLocked.value || isPreparingToSend.value || !!editingQueueId.value);
		let disposed = false;
		let queuedExternalMessage;
		let submittingQueuedExternalMessage = false;
		let handoffPreview;
		let externalAttachedFiles = [];
		let externalClientContext;
		let externalScheduleTest;
		const RUNTIME_ISSUE_PATH_PREFIXES = [
			{
				prefix: "tools.",
				key: "agents.chat.misconfigured.missing.tools"
			},
			{
				prefix: "mcpServers.",
				key: "agents.chat.misconfigured.missing.mcpServers"
			},
			{
				prefix: "subAgents.agents.",
				key: "agents.chat.misconfigured.missing.subAgents.agents"
			}
		];
		function humaniseMissingField(field) {
			if (field.startsWith("skill:")) return locale.baseText("agents.chat.misconfigured.missing.skill", { interpolate: { id: field.slice(6) } });
			const exactKey = `agents.chat.misconfigured.missing.${field}`;
			const exactTranslation = locale.baseText(exactKey);
			if (exactTranslation !== exactKey) return exactTranslation;
			for (const { prefix, key } of RUNTIME_ISSUE_PATH_PREFIXES) if (field.startsWith(prefix)) return locale.baseText(key);
			return field;
		}
		const missingFields = computed(() => {
			if (!fatalError.value) return "";
			return fatalError.value.missing.map(humaniseMissingField).join(", ");
		});
		/**
		* Only the last turn can hold the input. A parked run is always the tail of the
		* transcript, so anything after it — a resumed answer, a later turn — means that
		* suspension is history. Reading the tail rather than the first open card
		* anywhere keeps one abandoned card from wedging the chat for good, and keeps it
		* from hiding a real question on the current turn.
		*/
		const openInteractive = computed(() => findTailOpenInteractive(messages.value));
		const hasOpenInteraction = computed(() => openInteractive.value !== void 0);
		const hasOpenApproval = computed(() => openInteractive.value?.toolName === APPROVAL_TOOL_NAME);
		const hasOpenWaitCard = computed(() => openInteractive.value?.toolName === WAIT_TOOL_NAME);
		const hasOpenInteractiveQuestion = computed(() => hasOpenInteraction.value && !hasOpenApproval.value && !hasOpenWaitCard.value);
		const isWaitingOnOpenCard = computed(() => !props.steerOpenCards && hasOpenInteractiveQuestion.value);
		const hasOpenSuspension = computed(() => messages.value[messages.value.length - 1]?.toolCalls?.some((toolCall) => toolCall.state === TOOL_CALL_STATE.SUSPENDED && toolCall.runId) ?? false);
		const hasBudgetStop = computed(() => messages.value.some((message) => message.budgetNotices?.some((notice) => notice.code !== "budget.credits" && isBudgetStopCode(notice.code))));
		const canIncreaseBudget = computed(() => props.increaseBudget !== void 0);
		const budgetIncreasePending = ref(false);
		const isRetrying = ref(false);
		const isSubmissionBlocked = computed(() => removingAttachments.value.size > 0 || isRetrying.value || !!editingQueueId.value || isPreparingToSend.value || isSubmitting.value || isLoadingHistory.value || hasBudgetStop.value);
		const retryMessageId = computed(() => {
			if (sessionTestTaskId.value || !isRetryableChatError(messages.value.at(-1))) return void 0;
			return messages.value.findLast((message) => message.role === CHAT_MESSAGE_ROLE.USER)?.id;
		});
		const retryDisabled = computed(() => isSubmissionBlocked.value || hasDraft.value || showStop.value || queuedMessages.value.length > 0);
		async function retryMessage(messageId) {
			if (retryDisabled.value || retryMessageId.value !== messageId) return;
			const message = messages.value.find((entry) => entry.id === messageId);
			if (!message) return;
			const target = {
				projectId: props.projectId,
				agentId: props.agentId,
				continueSessionId: props.continueSessionId
			};
			const isCurrentTarget = () => !disposed && target.projectId === props.projectId && target.agentId === props.agentId && target.continueSessionId === props.continueSessionId;
			isRetrying.value = true;
			try {
				const files = await Promise.all((message.attachments ?? []).map(loadChatAttachmentFile));
				if (!isCurrentTarget() || hasDraft.value || retryMessageId.value !== messageId) return;
				isRetrying.value = false;
				if (retryDisabled.value) return;
				inputText.value = message.content;
				attachedFiles.value = files;
				await submitDraft(message.content.trim(), files);
			} catch (error) {
				if (isCurrentTarget()) toast.showError(error, locale.baseText("agents.chat.retry.error"));
			} finally {
				isRetrying.value = false;
			}
		}
		const hasInFlightToolCalls = computed(() => messages.value.some((message) => message.toolCalls?.some((toolCall) => toolCall.state === TOOL_CALL_STATE.PENDING || toolCall.state === TOOL_CALL_STATE.RUNNING)));
		const showStop = computed(() => (!hasDraft.value || isInputLocked.value) && !isLoadingHistory.value && (isStreaming.value || isCancelling.value || hasOpenInteraction.value || hasOpenSuspension.value || hasInFlightToolCalls.value));
		const chatPlaceholder = computed(() => {
			if (sessionTestTaskId.value) return "";
			if (queuedMessages.value.length > 0) return locale.baseText(isMacOs ? "agents.chat.input.placeholder.withQueue.mac" : "agents.chat.input.placeholder.withQueue.other");
			if (props.placeholder) return props.placeholder;
			const agentName = props.agentConfig?.name?.trim();
			return agentName ? locale.baseText("agents.chat.input.placeholder.withAgent", { interpolate: { agentName } }) : locale.baseText("agents.chat.input.placeholder");
		});
		/**
		* Installs the first-message bubble and returns it. Returns undefined when a bubble
		* already shows: a second send before the first run starts must not replace it.
		*/
		function previewFirstMessage(text, files = []) {
			if (!props.centerEmptyState || messages.value.length > 0 || firstMessagePreview.value) return;
			firstMessagePreview.value = {
				id: "first-message-preview",
				role: "user",
				content: text,
				status: "success",
				createdAt: Date.now(),
				attachments: files.map((file) => ({
					fileName: file.name,
					mimeType: resolveFileMimeType(file.name, file.type) || "application/octet-stream",
					sizeBytes: file.size,
					file
				}))
			};
			previewQueueId.value = void 0;
			return firstMessagePreview.value;
		}
		watch([() => messages.value.length, fatalError], ([count, error]) => {
			if (count > 0 || error) firstMessagePreview.value = void 0;
		});
		const displayedMessages = computed(() => isPreviewingFirstMessage.value && firstMessagePreview.value ? [firstMessagePreview.value] : messages.value);
		const displayedMessagingState = computed(() => isPreviewingFirstMessage.value ? "waitingFirstChunk" : messagingState.value);
		const isLoadingNewChat = computed(() => props.centerEmptyState && props.newSession && isLoadingHistory.value);
		const isCenteredEmpty = computed(() => props.centerEmptyState && props.newSession && displayedMessages.value.length === 0 && (!isStreaming.value || isLoadingNewChat.value));
		/** The input renders under the centered empty state or in the scroll area overlay. Only one copy is mounted. */
		const [DefineInput, ReuseInput] = createReusableTemplate();
		const scrollArea = useTemplateRef("scrollArea");
		const composerHeader = useTemplateRef("composerHeader");
		const scrollAreaStyle = useScrollButtonBesideHeader(scrollArea, composerHeader);
		/** The user wants to see the reply to their own message, so follow it even after a scroll up. */
		watch([() => displayedMessages.value.length, () => displayedMessages.value.at(-1)?.id], ([length, lastId], [previousLength, previousLastId]) => {
			if (length <= (previousLength ?? 0)) return;
			/** Older messages loaded above the last one. The last message did not change. */
			if (previousLength && lastId === previousLastId) return;
			if (displayedMessages.value[length - 1]?.role !== CHAT_MESSAGE_ROLE.USER) return;
			scrollArea.value?.scrollToBottom();
		}, { flush: "post" });
		const isLoadingOlderMessages = ref(false);
		/** Stops a failed load from retrying in a loop. The retry button allows a new try. */
		const loadOlderMessagesFailed = ref(false);
		/** Loads the next older page when the scroll area reaches the top. */
		async function onLoadOlderMessages() {
			if (!hasOlderMessages.value || isLoadingOlderMessages.value || loadOlderMessagesFailed.value) return;
			isLoadingOlderMessages.value = true;
			try {
				await loadOlderMessages();
			} catch {
				loadOlderMessagesFailed.value = true;
			} finally {
				isLoadingOlderMessages.value = false;
			}
		}
		/** A new thread starts without the failure of the previous one. */
		watch(() => props.continueSessionId, () => {
			loadOlderMessagesFailed.value = false;
		});
		function onRetryLoadOlderMessages() {
			loadOlderMessagesFailed.value = false;
			onLoadOlderMessages();
		}
		/**
		* The scroll area stays mounted when the chat changes. Jump to the bottom so
		* the scroll state of the previous chat does not apply to the new one.
		*/
		watch([
			() => props.projectId,
			() => props.agentId,
			() => props.continueSessionId
		], () => scrollArea.value?.scrollToBottom(), { flush: "post" });
		function composerElement() {
			const composer = chatInput.value?.$el;
			return composer instanceof Element ? composer : void 0;
		}
		function slideComposerFrom(fromTop) {
			const composer = composerElement();
			if (typeof composer?.animate !== "function") return;
			if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
			const offset = fromTop - composer.getBoundingClientRect().top;
			if (offset === 0) return;
			const styles = getComputedStyle(composer);
			composer.animate([{ transform: `translateY(${offset}px)` }, { transform: "translateY(0)" }], {
				duration: Number.parseFloat(styles.getPropertyValue("--duration--snappy")) || 200,
				easing: styles.getPropertyValue("--easing--ease-out").trim() || "ease-out"
			});
		}
		/**
		* The first send moves the composer from the centered empty state into the
		* scroll area, which mounts a new input. The `pre` flush reads the old input
		* before it unmounts, so the new input keeps focus and can slide from there.
		*/
		watch(isCenteredEmpty, async (centered, wasCentered) => {
			if (centered || !wasCentered) return;
			const composer = composerElement();
			if (!composer) return;
			const hadFocus = composer.contains(document.activeElement);
			const fromTop = composer.getBoundingClientRect().top;
			await nextTick();
			if (disposed) return;
			if (hadFocus) focusInput({ preventScroll: true });
			if (props.animateComposerMove) slideComposerFrom(fromTop);
		}, { flush: "pre" });
		watch(isStreaming, (v) => emit("update:streaming", v), { immediate: true });
		const lowBalanceChatKey = () => props.continueSessionId ?? `new:${props.agentId}`;
		const lowBalanceNudge = useLowBalanceChatNudge("agent_chat", {
			includeEmpty: false,
			currentChatKey: lowBalanceChatKey
		});
		const lowBalanceCard = computed(() => props.channel === "chat" ? lowBalanceNudge.nudge.value : void 0);
		let openChatHasAcceptedMessage = false;
		function isOpenChat(chat) {
			if (chat.agentId !== props.agentId) return false;
			return chat.sessionId === void 0 || chat.sessionId === props.continueSessionId;
		}
		watch(() => [props.agentId, props.continueSessionId], ([agentId], [previousAgentId, previousSessionId]) => {
			if (agentId === previousAgentId && previousSessionId === void 0) return;
			openChatHasAcceptedMessage = false;
		});
		watch(isStreaming, (streaming, wasStreaming) => {
			if (streaming || !wasStreaming || props.channel !== "chat") return;
			if (!openChatHasAcceptedMessage) return;
			lowBalanceNudge.checkAfterReply({
				chatKey: lowBalanceChatKey(),
				usesGatewayCredits: props.agentConfig?.credential === AI_GATEWAY_MANAGED_TAG
			});
		});
		watch(() => messages.value.find((message) => message.role === CHAT_MESSAGE_ROLE.USER)?.content, (text) => emit("first-user-message", text), { immediate: true });
		watch(isSubmissionBlocked, (blocked) => {
			if (!blocked) submitQueuedExternalMessage();
		});
		watch(() => props.visible, (visible) => {
			if (visible) refresh();
		});
		watch(() => [
			props.projectId,
			props.agentId,
			props.continueSessionId
		], () => {
			queuedExternalMessage = void 0;
			externalClientContext = void 0;
			externalScheduleTest = void 0;
			handoffPreview = void 0;
			editingQueueId.value = void 0;
			queueExpanded.value = false;
			queueOrder.value = void 0;
			firstMessagePreview.value = void 0;
			if (externalAttachedFiles.length) {
				attachedFiles.value = attachedFiles.value.filter((file) => !externalAttachedFiles.includes(file));
				externalAttachedFiles = [];
			}
		});
		function consumeQueuedExternalMessage(message) {
			if (queuedExternalMessage !== message) return;
			queuedExternalMessage = void 0;
			externalClientContext = void 0;
			externalScheduleTest = void 0;
			emit("initial-consumed");
		}
		/**
		* Call this when a message is accepted, on both the normal send path and the
		* cancel-and-steer path (answering an open question card). It is the single
		* place that needs to track a send on the n8n Chat channel.
		*/
		function trackSentToN8nChat(hadNoMessagesBeforeSend) {
			if (props.channel !== "n8n-chat" || !props.continueSessionId) return;
			agentTelemetry.trackSentMessageToN8nChatAgent({
				agentId: props.agentId,
				threadId: props.continueSessionId,
				isNewThread: hadNoMessagesBeforeSend
			});
		}
		async function onSubmit() {
			return await submitDraft(inputText.value.trim(), [...attachedFiles.value]);
		}
		function emitMessageSending(message) {
			emit("message-sending", {
				...message,
				isFirstMessage: !messages.value.some((entry) => entry.role === "user")
			});
		}
		/** Returns a check that is true while the panel still shows the chat it showed at the call. */
		function captureTarget() {
			const target = {
				projectId: props.projectId,
				agentId: props.agentId,
				continueSessionId: props.continueSessionId
			};
			return () => !disposed && props.projectId === target.projectId && props.agentId === target.agentId && props.continueSessionId === target.continueSessionId;
		}
		function shouldClearSubmittedDraft(text, staleControlledDraft) {
			if (inputText.value.trim() === text) return true;
			return staleControlledDraft !== void 0 && inputText.value === staleControlledDraft;
		}
		async function submitDraft(text, files, options = {}) {
			if (!text && files.length === 0) return "rejected";
			if (isSubmissionBlocked.value) return "busy";
			if (isWaitingOnOpenCard.value) return "busy";
			const ownedHandoffPreview = options.fromQueuedMessage ? handoffPreview : void 0;
			if (ownedHandoffPreview) handoffPreview = void 0;
			const ownedClientContext = options.fromQueuedMessage ? externalClientContext : void 0;
			const ownedScheduleTest = options.fromQueuedMessage ? externalScheduleTest : void 0;
			const hadNoMessagesBeforeSend = messages.value.length === 0;
			const isCurrentTarget = captureTarget();
			if (hasOpenInteractiveQuestion.value) {
				if (!text) return "rejected";
				emitMessageSending({
					text,
					files: []
				});
				return await cancelAndSteer(text, () => {
					if (!isCurrentTarget()) return;
					if (shouldClearSubmittedDraft(text, options.staleControlledDraft)) inputText.value = "";
					consumeQueuedExternalMessage(text);
					trackSentToN8nChat(hadNoMessagesBeforeSend);
				}) === "busy" ? "busy" : "sent";
			}
			return await sendRequest({
				text,
				files,
				fromComposer: true,
				...options,
				handoffPreview: ownedHandoffPreview,
				clientContext: ownedClientContext,
				scheduleTest: ownedScheduleTest
			});
		}
		async function sendRequest(request) {
			const { text, files, fromComposer, staleControlledDraft, handoffPreview: ownedHandoffPreview, clientContext: ownedClientContext, scheduleTest } = request;
			const hadNoMessagesBeforeSend = messages.value.length === 0;
			const isCurrentTarget = captureTarget();
			isPreparingToSend.value = true;
			try {
				let notifyHostOnAcceptance;
				try {
					await props.beforeSend?.({
						text,
						isFirstMessage: !messages.value.some((entry) => entry.role === "user"),
						...request.fromQueuedMessage && { fromQueuedMessage: request.fromQueuedMessage },
						onAccepted: (callback) => {
							notifyHostOnAcceptance = callback;
						}
					});
				} catch {
					return "rejected";
				}
				if (!isCurrentTarget()) return "rejected";
				const fingerprint = props.channel === "chat" ? await buildAgentConfigFingerprint(props.agentConfig, props.connectedTriggers) : void 0;
				if (!isCurrentTarget()) return "rejected";
				const installedPreview = previewFirstMessage(text, files) ?? ownedHandoffPreview;
				let accepted = false;
				const sentAttachments = fromComposer ? [...composerAttachments.value] : [];
				const hostClientContext = props.clientContext?.({ text });
				const clientContext = mergeClientContextPatches(sentAttachments, ownedClientContext ? {
					...hostClientContext,
					...ownedClientContext
				} : hostClientContext);
				const sentFiles = files.length > 0 ? files : void 0;
				const sentChat = {
					agentId: props.agentId,
					sessionId: props.continueSessionId
				};
				const onAccepted = (queueId) => {
					if (!accepted) notifyHostOnAcceptance?.();
					accepted = true;
					if (isOpenChat(sentChat)) openChatHasAcceptedMessage = true;
					if (!isCurrentTarget()) return;
					clearBudgetNotices(/* @__PURE__ */ new Set(["budget.credits"]));
					emit("message-accepted", {
						text,
						files,
						clientContext
					});
					if (installedPreview && firstMessagePreview.value === installedPreview) previewQueueId.value = queueId;
					if (fingerprint) agentTelemetry.trackSubmittedMessage({
						agentId: props.agentId,
						status: props.agentStatus,
						agentConfig: fingerprint
					});
					queueExpanded.value = false;
					trackSentToN8nChat(hadNoMessagesBeforeSend);
					if (!fromComposer) return;
					if (shouldClearSubmittedDraft(text, staleControlledDraft)) inputText.value = "";
					attachedFiles.value = attachedFiles.value.filter((file) => !files.includes(file));
					composerAttachments.value = composerAttachments.value.filter((attachment) => !sentAttachments.includes(attachment));
					externalAttachedFiles = [];
					consumeQueuedExternalMessage(text);
				};
				emitMessageSending({
					text,
					files,
					clientContext
				});
				const sending = sendMessage(text, sentFiles, onAccepted, clientContext, scheduleTest);
				isPreparingToSend.value = false;
				const result = await sending;
				if (!accepted && firstMessagePreview.value === installedPreview) firstMessagePreview.value = void 0;
				if (result === "busy") return "busy";
				return "sent";
			} finally {
				isPreparingToSend.value = false;
			}
		}
		/**
		* Drops the stop notices a persisted cap change resolves. Call only after the
		* new cap is saved: a failed or skipped save must keep the stop card up and
		* Send blocked, because the next run would stop against the old cap again.
		*/
		function clearBudgetStops(fields) {
			clearBudgetNotices(new Set(fields.flatMap(budgetNoticeCodesForField)));
		}
		async function onIncreaseBudget(payload) {
			if (!props.increaseBudget || budgetIncreasePending.value) return;
			const target = {
				projectId: props.projectId,
				agentId: props.agentId,
				continueSessionId: props.continueSessionId
			};
			budgetIncreasePending.value = true;
			try {
				const saved = await props.increaseBudget(payload);
				const stillCurrent = !disposed && props.projectId === target.projectId && props.agentId === target.agentId && props.continueSessionId === target.continueSessionId;
				if (!saved || !stillCurrent) return;
				clearBudgetStops([payload.field]);
			} finally {
				budgetIncreasePending.value = false;
			}
		}
		/**
		* Sends a host message without the composer: the user's draft, files, and staged
		* chips stay where they are. Unlike `sendMessageFromOutside`, a blocked send is
		* not queued and does not cancel an open card; it returns `'busy'` instead.
		*/
		async function sendHostMessage(text, clientContext) {
			if (!text) return "rejected";
			if (isSubmissionBlocked.value || hasOpenInteraction.value) return "busy";
			return await sendRequest({
				text,
				files: [],
				fromComposer: false,
				clientContext
			});
		}
		function sendMessageFromOutside(message, files, clientContext, scheduleTest) {
			queuedExternalMessage = message;
			externalAttachedFiles = files ?? [];
			externalClientContext = clientContext;
			externalScheduleTest = scheduleTest;
			if (files?.length) handleFilesSelected(files);
			handoffPreview = previewFirstMessage(message, attachedFiles.value);
			if (!firstMessagePreview.value) inputText.value = message;
			submitQueuedExternalMessage();
		}
		async function submitQueuedExternalMessage() {
			const message = queuedExternalMessage;
			if (message === void 0 || submittingQueuedExternalMessage || isSubmissionBlocked.value) return;
			const isCurrentTarget = captureTarget();
			submittingQueuedExternalMessage = true;
			let result = "rejected";
			const wroteDraft = !handoffPreview;
			const staleControlledDraft = wroteDraft && props.inputDraft !== void 0 ? inputText.value : void 0;
			try {
				if (wroteDraft) inputText.value = message;
				result = await submitDraft(message.trim(), [...attachedFiles.value], {
					fromQueuedMessage: true,
					staleControlledDraft
				});
			} finally {
				submittingQueuedExternalMessage = false;
			}
			if ((result === "rejected" || result === "busy") && queuedExternalMessage === message) {
				queuedExternalMessage = void 0;
				externalClientContext = void 0;
				externalScheduleTest = void 0;
				firstMessagePreview.value = void 0;
				externalAttachedFiles = [];
				if (!wroteDraft && isCurrentTarget() && !inputText.value.trim()) inputText.value = message;
			}
			if (queuedExternalMessage !== void 0 && queuedExternalMessage !== message && !isSubmissionBlocked.value) {
				await nextTick();
				submitQueuedExternalMessage();
			}
		}
		/** The whole conversation, also the older turns that the chat did not load. */
		async function getConversationMarkdown() {
			return (await getFullHistory()).filter((message) => message.content.trim().length > 0).map((message) => {
				return `**${message.role === CHAT_MESSAGE_ROLE.USER ? "User" : "Agent"}:**\n\n${message.content.trim()}`;
			}).join("\n\n---\n\n");
		}
		/** True when the composer has text, staged files or staged chips. */
		function isDirty() {
			return hasDraft.value || composerAttachments.value.length > 0;
		}
		watch(isDirty, (hasContent) => emit("content-change", hasContent), { immediate: true });
		watch(() => inputText.value.trim() === "", (isEmpty) => {
			if (isEmpty) emit("draft-cleared");
		});
		/** Puts text into the composer without sending it. */
		function setDraft(text) {
			inputText.value = text;
		}
		/** Clears the composer only while it still holds this text, so the user's edits stay. */
		function clearDraftIfMatches(text) {
			if (inputText.value === text) inputText.value = "";
		}
		function openFilePicker() {
			chatInput.value?.openFilePicker();
		}
		/**
		* Returns the element of the composer that takes the text while it is mounted:
		* the textarea, or the rich editor with `inlineTokens`. For example to anchor a picker.
		*/
		function getInputElement() {
			return chatInput.value?.getEditorElement();
		}
		/** The token commands of the composer, while `inlineTokens` is set. */
		function getTokenEditor() {
			return chatInput.value?.getTokenEditor();
		}
		/**
		* Inserts text at the composer caret and replaces the selected text. Without a
		* mounted composer, appends the text to the draft.
		*/
		async function insertText(text) {
			const tokenEditor = getTokenEditor();
			if (tokenEditor) {
				tokenEditor.insertText(text);
				return;
			}
			const current = inputText.value;
			const element = chatInput.value?.getInputElement();
			const start = element ? Math.min(element.selectionStart, current.length) : current.length;
			const end = element ? Math.min(Math.max(element.selectionEnd, start), current.length) : start;
			inputText.value = current.slice(0, start) + text + current.slice(end);
			await nextTick();
			const caret = start + text.length;
			const updated = chatInput.value?.getInputElement();
			if (!updated) return;
			updated.focus();
			updated.setSelectionRange(caret, caret);
		}
		/**
		* Stages a host chip in the composer. `clientContextPatch` goes with the next
		* message that the server accepts, then the chip is removed. Answers to an
		* open card do not send it. Chips belong to the draft: like the composer text,
		* they stay when the session changes. Remove a chip that belongs to one session.
		*/
		function addComposerAttachment(chip, clientContextPatch) {
			const attachment = {
				chip,
				clientContextPatch
			};
			const index = composerAttachments.value.findIndex((item) => item.chip.id === chip.id);
			if (index === -1) {
				composerAttachments.value = [...composerAttachments.value, attachment];
				return;
			}
			composerAttachments.value = composerAttachments.value.map((item, itemIndex) => itemIndex === index ? attachment : item);
		}
		function removeComposerAttachment(id) {
			composerAttachments.value = composerAttachments.value.filter((item) => item.chip.id !== id);
		}
		function handleChipRemove(id) {
			removeComposerAttachment(id);
			emit("composer-attachment-removed", id);
		}
		const showSessionFilesToggle = computed(() => props.sessionFilesEnabled && Boolean(props.continueSessionId));
		const safeTestingFlag = useAgentSafeTestingFlag();
		const isSafeTestingEnabled = computed(() => props.channel === "chat" && safeTestingFlag.value);
		const testRunConfigKey = computed(() => {
			if (!isSafeTestingEnabled.value || !props.agentConfig) return "";
			return JSON.stringify({
				tools: props.agentConfig.tools ?? [],
				mcpServers: props.agentConfig.mcpServers ?? [],
				webSearch: props.agentConfig.config?.webSearch?.enabled ?? false
			});
		});
		const { tools: testRunTools, refresh: refreshTestRunTools } = useAgentTestRunTools({
			projectId: toRef(props, "projectId"),
			agentId: toRef(props, "agentId"),
			enabled: isSafeTestingEnabled,
			configKey: testRunConfigKey
		});
		const isResettingTestRun = ref(false);
		let testRunResetRequest = 0;
		watch(() => [
			props.projectId,
			props.agentId,
			props.continueSessionId
		], () => {
			testRunResetRequest++;
			isResettingTestRun.value = false;
		});
		async function onNewTestRun() {
			if (isResettingTestRun.value || isStreaming.value) return;
			isResettingTestRun.value = true;
			const request = ++testRunResetRequest;
			const target = {
				projectId: props.projectId,
				agentId: props.agentId,
				sessionId: props.continueSessionId
			};
			const isCurrentTarget = () => props.projectId === target.projectId && props.agentId === target.agentId && props.continueSessionId === target.sessionId;
			try {
				if (target.sessionId) {
					await resetAgentTestRun(rootStore.restApiContext, target.projectId, target.agentId, target.sessionId);
					if (!isCurrentTarget()) return;
					emit("new-test-run");
				} else {
					await clearHistory();
					if (!isCurrentTarget()) return;
				}
				refreshTestRunTools();
			} catch (error) {
				if (isCurrentTarget()) toast.showError(error, locale.baseText("agents.testRun.reset.error"));
			} finally {
				if (request === testRunResetRequest) isResettingTestRun.value = false;
			}
		}
		const sessionFilesOpen = ref(false);
		const sessionFiles = ref([]);
		const sessionFilesLoading = ref(false);
		const sessionFilesError = ref(false);
		function sessionFileHref(fileId) {
			return getChatAttachmentUrl(rootStore.restApiContext, props.projectId, props.agentId, fileId, props.channel, props.continueSessionId);
		}
		async function loadSessionFiles() {
			const threadId = props.continueSessionId;
			const { channel } = props;
			if (!threadId) return;
			sessionFilesLoading.value = true;
			sessionFilesError.value = false;
			try {
				const { files } = await getSessionFiles(rootStore.restApiContext, props.projectId, props.agentId, threadId, channel);
				if (props.continueSessionId === threadId) sessionFiles.value = files;
			} catch {
				if (props.continueSessionId === threadId) sessionFilesError.value = true;
			} finally {
				if (props.continueSessionId === threadId) sessionFilesLoading.value = false;
			}
		}
		async function toggleSessionFiles() {
			sessionFilesOpen.value = !sessionFilesOpen.value;
			if (sessionFilesOpen.value) await loadSessionFiles();
		}
		watch(isStreaming, async (streaming) => {
			if (!streaming && sessionFilesOpen.value) await loadSessionFiles();
		});
		watch(() => props.continueSessionId, () => {
			sessionFilesOpen.value = false;
			sessionFiles.value = [];
			sessionFilesError.value = false;
			sessionFilesLoading.value = false;
		});
		__expose({
			focusInput,
			getConversationMarkdown,
			sendMessageFromOutside,
			sendHostMessage,
			clearBudgetStops,
			isDirty,
			setDraft,
			clearDraftIfMatches,
			openFilePicker,
			getInputElement,
			getTokenEditor,
			insertText,
			addComposerAttachment,
			removeComposerAttachment,
			messages: readonly(messages),
			/** The chips staged with `addComposerAttachment`, until the message that sends them is accepted. */
			composerAttachments: readonly(composerAttachments),
			isStreaming: computed(() => isStreaming.value),
			/**
			* A live stream delivers the events of the run. `isStreaming` is also true for a run
			* that the chat follows only through history, for example after a reload.
			*/
			isStreamAttached: computed(() => isStreamAttached.value),
			/** A message is sent and the server has not started the reply yet. */
			isSubmitting: computed(() => isSubmitting.value),
			/** The chat waits for the user to answer a card, such as an approval or a question. A waiting card does not count, because the workflow resumes the run. */
			isAwaitingUserAnswer: computed(() => hasOpenInteraction.value && !hasOpenWaitCard.value),
			/** The composer text answers an open question card. That answer goes without the client context. */
			isAnsweringQuestion: computed(() => hasOpenInteractiveQuestion.value),
			/** The card that the chat waits on is an approval. */
			isAwaitingUserApproval: computed(() => hasOpenApproval.value),
			focusOpenInteraction,
			/** The chat shows a card that the run waits on, including a waiting card. */
			hasOpenInteraction: computed(() => hasOpenInteraction.value),
			/** The chat streams, cannot take a send, or waits for the user to answer a card. */
			isBusy: computed(() => isStreaming.value || isSubmissionBlocked.value || hasOpenInteraction.value),
			isLoadingHistory: computed(() => isLoadingHistory.value)
		});
		onMounted(() => {
			loadHistory();
		});
		onBeforeUnmount(() => {
			disposed = true;
			detachStream();
		});
		return (_ctx, _cache) => {
			return __props.visible ? (openBlock(), createElementBlock("aside", {
				key: 0,
				class: normalizeClass([__props.mode === "inline" ? _ctx.$style.inlinePanel : _ctx.$style.panel, { [_ctx.$style.centeredEmpty]: isCenteredEmpty.value }])
			}, [
				createVNode(unref(DefineInput), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.inputArea) }, [
						renderSlot(_ctx.$slots, "above-input"),
						sessionFilesOpen.value ? (openBlock(), createBlock(SessionFilesList_default, {
							key: 0,
							files: sessionFiles.value,
							"file-href": sessionFileHref,
							loading: sessionFilesLoading.value,
							error: sessionFilesError.value
						}, null, 8, [
							"files",
							"loading",
							"error"
						])) : createCommentVNode("", true),
						unref(showBackgroundJobs) ? (openBlock(), createElementBlock("div", {
							key: 1,
							ref_key: "backgroundJobCard",
							ref: backgroundJobCard,
							class: normalizeClass(_ctx.$style.backgroundJobs),
							"data-testid": "agent-background-jobs"
						}, [(openBlock(), createBlock(unref(AiActivityStepGroup_default), {
							key: __props.continueSessionId,
							label: backgroundTitle.value,
							"full-width": "",
							"content-position": "above"
						}, {
							prefix: withCtx(() => [backgroundInProgress.value ? (openBlock(), createBlock(unref(N8nSpinner_default), {
								key: 0,
								type: "dots",
								size: "small",
								class: normalizeClass(_ctx.$style.jobSpinner),
								"aria-hidden": "true"
							}, null, 8, ["class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 1,
								icon: "circle",
								size: "small",
								"aria-hidden": "true"
							}))]),
							"header-trailing": withCtx(() => [createBaseVNode("span", {
								class: normalizeClass(_ctx.$style.jobTimer),
								"aria-live": "off",
								"data-testid": "agent-background-jobs-timer"
							}, toDisplayString(backgroundElapsed.value), 3)]),
							default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.backgroundJobDetails) }, [createBaseVNode("ul", { class: normalizeClass(_ctx.$style.backgroundJobList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(backgroundJobRows.value, (job) => {
								return openBlock(), createElementBlock("li", { key: job.id }, [
									createBaseVNode("span", {
										role: "img",
										"aria-label": job.indicator.label,
										title: job.indicator.label,
										class: normalizeClass([_ctx.$style.jobStatus, { [_ctx.$style.jobWaiting]: job.indicator.icon === "circle" }]),
										"data-status": job.status
									}, [job.indicator.icon === "loader-circle" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
										key: 0,
										type: "dots",
										size: "small",
										class: normalizeClass(_ctx.$style.jobSpinner)
									}, null, 8, ["class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
										key: 1,
										icon: job.indicator.icon,
										size: "small"
									}, null, 8, ["icon"]))], 10, _hoisted_1),
									createBaseVNode("span", { class: normalizeClass(_ctx.$style.jobLabel) }, toDisplayString(job.label), 3),
									job.stopping || job.stopped ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 0,
										class: normalizeClass(_ctx.$style.jobProgress),
										size: "small",
										color: "text-light",
										"aria-hidden": "true"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(job.indicator.label), 1)]),
										_: 2
									}, 1032, ["class"])) : createCommentVNode("", true)
								]);
							}), 128))], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.backgroundJobActions) }, [__props.continueSessionId && unref(capabilities).traceLinks ? (openBlock(), createBlock(unref(N8nLink_default), {
								key: 0,
								to: backgroundTraceRoute.value,
								theme: "text",
								size: "small",
								underline: "",
								"data-testid": "agent-background-jobs-trace"
							}, {
								default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.jobTraceLabel) }, [createVNode(unref(N8nIcon_default), {
									icon: "arrow-right",
									size: "small",
									"aria-hidden": "true"
								}), createTextVNode(" " + toDisplayString(unref(locale).baseText("agents.chat.backgroundTasks.viewTrace")), 1)], 2)]),
								_: 1
							}, 8, ["to"])) : createCommentVNode("", true), unref(canStopBackgroundJobs) || unref(tasksStopping) ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 1,
								ref_key: "backgroundJobStopButton",
								ref: backgroundJobStopButton,
								variant: "ghost",
								size: "small",
								class: normalizeClass(_ctx.$style.jobStopButton),
								disabled: unref(stopDisabled),
								"data-testid": "agent-background-jobs-stop",
								onClick: unref(stopTasks)
							}, {
								default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.jobTraceLabel) }, [createVNode(unref(N8nIcon_default), {
									icon: "filled-square",
									size: "small",
									"aria-hidden": "true"
								}), createTextVNode(" " + toDisplayString(unref(backgroundStopLabel)), 1)], 2)]),
								_: 1
							}, 8, [
								"class",
								"disabled",
								"onClick"
							])) : createCommentVNode("", true)], 2)], 2)]),
							_: 1
						}, 8, ["label"]))], 2)) : createCommentVNode("", true),
						_ctx.$slots["composer-header"] ? (openBlock(), createElementBlock("div", {
							key: 2,
							ref_key: "composerHeader",
							ref: composerHeader,
							class: normalizeClass(_ctx.$style.composerHeader)
						}, [renderSlot(_ctx.$slots, "composer-header")], 2)) : createCommentVNode("", true),
						hasDockedCard.value ? (openBlock(), createElementBlock("div", _hoisted_2, [unref(currentPlan) && unref(showPlanCard) && unref(planStopActive) ? (openBlock(), createBlock(AgentChatPlan_default, mergeProps({
							key: 0,
							expanded: unref(planExpanded),
							"onUpdate:expanded": _cache[0] || (_cache[0] = ($event) => isRef(planExpanded) ? planExpanded.value = $event : null),
							plan: unref(currentPlan),
							"trace-route": __props.continueSessionId && unref(capabilities).traceLinks ? backgroundTraceRoute.value : void 0
						}, unref(planCardProps), { onStop: unref(stopTasks) }), null, 16, [
							"expanded",
							"plan",
							"trace-route",
							"onStop"
						])) : createCommentVNode("", true), createBaseVNode("div", {
							ref_key: "approvalCards",
							ref: approvalCards,
							class: normalizeClass(_ctx.$style.approvalCards),
							"data-testid": "agent-chat-approvals"
						}, [pendingApproval.value ? (openBlock(), createBlock(ToolApprovalCard_default, {
							key: pendingApproval.value.toolCallId,
							input: pendingApproval.value.input,
							"agent-name": __props.agentConfig?.name,
							tools: __props.agentConfig?.tools,
							onSubmit: _cache[1] || (_cache[1] = ($event) => unref(resume)({
								runId: pendingApproval.value.runId,
								toolCallId: pendingApproval.value.toolCallId,
								resumeData: $event
							}))
						}, null, 8, [
							"input",
							"agent-name",
							"tools"
						])) : composerCard.value ? (openBlock(), createBlock(InteractiveCard_default, {
							key: composerCard.value.toolCallId,
							payload: composerCard.value,
							onSubmit: resumeComposerCard
						}, null, 8, ["payload"])) : backgroundApproval.value ? (openBlock(), createBlock(ToolApprovalCard_default, {
							key: `${backgroundApproval.value.id}:${backgroundApproval.value.approval.toolCallId}`,
							input: backgroundApproval.value.input,
							"task-title": backgroundApproval.value.title,
							"agent-name": __props.agentConfig?.name,
							tools: __props.agentConfig?.tools,
							disabled: pendingBackgroundResponses.value.has(backgroundApproval.value.approval.toolCallId),
							onSubmit: _cache[2] || (_cache[2] = ($event) => respondToBackgroundApproval(backgroundApproval.value.approval, $event))
						}, null, 8, [
							"input",
							"task-title",
							"agent-name",
							"tools",
							"disabled"
						])) : createCommentVNode("", true)], 2)])) : _ctx.$slots["composer-replacement"] ? renderSlot(_ctx.$slots, "composer-replacement", {}, void 0, void 0, 4) : (openBlock(), createElementBlock("div", {
							key: 5,
							class: normalizeClass(_ctx.$style.composer)
						}, [
							unref(sessionTestTaskId) ? (openBlock(), createBlock(AgentScheduleTestNotice_default, {
								key: 0,
								class: normalizeClass(_ctx.$style.scheduleTestNotice),
								"run-again-disabled-reason": __props.scheduleTestDisabledReason,
								"run-again-validation-issues": __props.scheduleTestValidationIssues,
								"run-again-loading": __props.scheduleTestRunning,
								onRunAgain: runScheduleTestAgain,
								onChat: _cache[3] || (_cache[3] = ($event) => emit("schedule-test-chat"))
							}, null, 8, [
								"class",
								"run-again-disabled-reason",
								"run-again-validation-issues",
								"run-again-loading"
							])) : createCommentVNode("", true),
							createVNode(ChatInputBase_default, {
								ref_key: "chatInput",
								ref: chatInput,
								modelValue: inputText.value,
								"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => inputText.value = $event),
								"block-canvas-shortcuts": false,
								placeholder: chatPlaceholder.value,
								"placeholder-preview": unref(queuedMessages).length === 0 && !unref(sessionTestTaskId) ? props.placeholderPreview : void 0,
								"composer-height": __props.composerHeight,
								"max-length": __props.maxLength,
								tokens: __props.inlineTokens,
								"is-streaming": false,
								"show-stop-button": showStop.value,
								"show-voice": "",
								"show-attach": showAttach.value,
								"show-attach-button": false,
								"accepted-mime-types": acceptedMimeTypes.value,
								"can-submit": !isInputLocked.value && !isSubmissionBlocked.value && hasDraft.value,
								disabled: isComposerBlocked.value,
								"data-testid": "chat-input",
								onSubmit,
								onStop: unref(stopGenerating),
								onFilesSelected: handleFilesSelected,
								onFilesRejected: handleFilesRejected,
								onTokenQuery: _cache[8] || (_cache[8] = (query, end) => emit("token-query", query, end)),
								onKeydown: onChatInputKeydown
							}, createSlots({
								above: withCtx(() => [displayedQueueRows.value.length ? (openBlock(), createBlock(ChatMessageQueue_default, {
									key: 0,
									"displayed-items": queueDisplayItems.value,
									expanded: queueExpanded.value,
									"is-reordering": unref(isReorderingQueue),
									"can-edit": !isInputLocked.value && !hasDraft.value && !isSubmissionBlocked.value,
									"steer-action": queueSteerAction.value,
									"can-steer": unref(canSteer),
									"can-drag-queue-item": canDragQueueItem,
									"is-queue-item-busy": isDisplayedQueueItemBusy,
									"can-drop-queue-item": canDropQueueItem,
									"onUpdate:expanded": _cache[4] || (_cache[4] = ($event) => queueExpanded.value = $event),
									onDragStart: startQueueDrag,
									onDragEnd: endQueueDrag,
									onSteer: unref(steerQueuedMessage),
									onEdit: editQueuedMessage,
									onRemove: unref(removeQueuedMessage)
								}, null, 8, [
									"displayed-items",
									"expanded",
									"is-reordering",
									"can-edit",
									"steer-action",
									"can-steer",
									"onSteer",
									"onRemove"
								])) : unref(currentPlan) && unref(showPlanCard) ? (openBlock(), createBlock(AgentChatPlan_default, mergeProps({
									key: 1,
									expanded: unref(planExpanded),
									"onUpdate:expanded": _cache[5] || (_cache[5] = ($event) => isRef(planExpanded) ? planExpanded.value = $event : null)
								}, unref(planCardProps), {
									onStop: unref(stopTasks),
									key: `${__props.agentId}:${__props.continueSessionId ?? ""}:${unref(currentPlan).planId}`,
									plan: unref(currentPlan),
									"trace-route": __props.continueSessionId && unref(capabilities).traceLinks ? backgroundTraceRoute.value : void 0
								}), null, 16, [
									"expanded",
									"onStop",
									"plan",
									"trace-route"
								])) : createCommentVNode("", true)]),
								"footer-start": withCtx(() => [
									showAttach.value && __props.showAttachButton ? (openBlock(), createBlock(unref(N8nTooltip_default), {
										key: 0,
										"as-child": "",
										content: unref(locale).baseText("chatInputBase.button.attach"),
										placement: "top"
									}, {
										default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
											variant: "ghost",
											icon: __props.attachButtonIcon,
											"icon-size": "large",
											disabled: isComposerBlocked.value,
											"focusable-when-disabled": "",
											"aria-label": unref(locale).baseText("chatInputBase.button.attach"),
											"data-test-id": "chat-input-attach-button",
											onClick: _cache[6] || (_cache[6] = withModifiers(($event) => chatInput.value?.openFilePicker(), ["stop"]))
										}, null, 8, [
											"icon",
											"disabled",
											"aria-label"
										])]),
										_: 1
									}, 8, ["content"])) : createCommentVNode("", true),
									renderSlot(_ctx.$slots, "footer-start", { disabled: isComposerBlocked.value }),
									showSessionFilesToggle.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
										key: 1,
										content: unref(locale).baseText("agents.chat.sessionFiles.title"),
										placement: "top"
									}, {
										default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
											variant: "ghost",
											icon: sessionFilesOpen.value ? "folder-open" : "folder",
											"icon-size": "large",
											"aria-label": unref(locale).baseText("agents.chat.sessionFiles.title"),
											"aria-expanded": sessionFilesOpen.value,
											"data-test-id": "agent-session-files-toggle",
											onClick: withModifiers(toggleSessionFiles, ["stop"])
										}, null, 8, [
											"icon",
											"aria-label",
											"aria-expanded"
										])]),
										_: 1
									}, 8, ["content"])) : createCommentVNode("", true)
								]),
								_: 2
							}, [hasAttachmentCards.value || _ctx.$slots["composer-attachments"] ? {
								name: "attachments",
								fn: withCtx(() => [_ctx.$slots["composer-attachments"] ? (openBlock(), createElementBlock("div", {
									key: 0,
									class: normalizeClass(_ctx.$style.attachmentsStrip)
								}, [renderSlot(_ctx.$slots, "composer-attachments")], 2)) : createCommentVNode("", true), hasAttachmentCards.value ? (openBlock(), createBlock(unref(AttachmentGroup_default), {
									key: 1,
									ref_key: "attachmentGroupRef",
									ref: attachmentGroupRef,
									class: normalizeClass(_ctx.$style.attachmentGroup)
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(cardChips.value, (chip) => {
										return openBlock(), createBlock(unref(Attachment_default), {
											key: chip.id,
											"file-name": chip.label,
											icon: chip.icon,
											"is-removable": true,
											"data-test-id": "agent-chat-composer-chip",
											onRemoveStart: ($event) => removingAttachments.value.add(chip.id),
											onRemove: ($event) => handleChipRemove(chip.id),
											onRemoveEnd: ($event) => removingAttachments.value.delete(chip.id)
										}, null, 8, [
											"file-name",
											"icon",
											"onRemoveStart",
											"onRemove",
											"onRemoveEnd"
										]);
									}), 128)), (openBlock(true), createElementBlock(Fragment, null, renderList(attachedFiles.value, (file) => {
										return openBlock(), createBlock(unref(Attachment_default), {
											key: draftFileKey(file),
											"file-name": file.name,
											"mime-type": file.type,
											"size-bytes": file.size,
											src: unref(previewUrl)(file),
											"is-removable": true,
											onRemoveStart: ($event) => removingAttachments.value.add(file),
											onRemove: ($event) => handleFileRemove(file),
											onRemoveEnd: ($event) => removingAttachments.value.delete(file)
										}, null, 8, [
											"file-name",
											"mime-type",
											"size-bytes",
											"src",
											"onRemoveStart",
											"onRemove",
											"onRemoveEnd"
										]);
									}), 128))]),
									_: 1
								}, 8, ["class"])) : createCommentVNode("", true)]),
								key: "0"
							} : void 0, _ctx.$slots["composer-actions"] || isSafeTestingEnabled.value ? {
								name: "right-actions",
								fn: withCtx(() => [isSafeTestingEnabled.value ? (openBlock(), createBlock(AgentNewTestRunButton_default, {
									key: 0,
									"require-confirmation": displayedMessages.value.length > 0,
									disabled: unref(isStreaming),
									busy: isResettingTestRun.value,
									onConfirm: onNewTestRun
								}, null, 8, [
									"require-confirmation",
									"disabled",
									"busy"
								])) : createCommentVNode("", true), renderSlot(_ctx.$slots, "composer-actions")]),
								key: "1"
							} : void 0]), 1032, [
								"modelValue",
								"placeholder",
								"placeholder-preview",
								"composer-height",
								"max-length",
								"tokens",
								"show-stop-button",
								"show-attach",
								"accepted-mime-types",
								"can-submit",
								"disabled",
								"onStop"
							]),
							renderSlot(_ctx.$slots, "input-footer")
						], 2)),
						renderSlot(_ctx.$slots, "composer-footer")
					], 2)]),
					_: 3
				}),
				unref(fatalError) ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 0,
					theme: "danger",
					class: normalizeClass(_ctx.$style.errorBanner),
					slim: ""
				}, {
					trailingContent: withCtx(() => [createVNode(unref(N8nTooltip_default), {
						content: unref(locale).baseText("agents.chat.misconfigured.dismiss"),
						placement: "top"
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							"icon-only": "",
							variant: "ghost",
							size: "xsmall",
							"aria-label": unref(locale).baseText("agents.chat.misconfigured.dismiss"),
							onClick: unref(dismissFatalError)
						}, {
							icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
								icon: "x",
								size: "xsmall",
								"aria-hidden": "true"
							})]),
							_: 1
						}, 8, ["aria-label", "onClick"])]),
						_: 1
					}, 8, ["content"])]),
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.errorBannerBody) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.errorBannerTitle) }, toDisplayString(unref(locale).baseText("agents.chat.misconfigured.title")), 3), missingFields.value ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.errorBannerDetail)
					}, toDisplayString(unref(locale).baseText("agents.chat.misconfigured.issuesPrefix")) + " " + toDisplayString(missingFields.value), 3)) : createCommentVNode("", true)], 2)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(unref(warnings), (warning, index) => {
					return openBlock(), createElementBlock("div", {
						key: `${warning.code ?? "mcp"}-${index}`,
						class: normalizeClass(_ctx.$style.warningBanner)
					}, [createVNode(unref(N8nCallout_default), {
						theme: "warning",
						slim: "",
						"data-test-id": `agent-chat-warning-${index}`
					}, {
						trailingContent: withCtx(() => [createVNode(unref(N8nTooltip_default), {
							content: unref(locale).baseText("agents.chat.warning.dismiss"),
							placement: "top"
						}, {
							default: withCtx(() => [createVNode(unref(N8nButton_default), {
								"icon-only": "",
								variant: "ghost",
								size: "xsmall",
								"aria-label": unref(locale).baseText("agents.chat.warning.dismiss"),
								onClick: ($event) => unref(dismissWarning)(index)
							}, {
								icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
									icon: "x",
									size: "xsmall",
									"aria-hidden": "true"
								})]),
								_: 1
							}, 8, ["aria-label", "onClick"])]),
							_: 2
						}, 1032, ["content"])]),
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.warningBannerBody) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.warningBannerTitle) }, toDisplayString(unref(locale).baseText("agents.chat.warning.mcp.title")), 3), createBaseVNode("span", { class: normalizeClass(_ctx.$style.warningBannerDetail) }, toDisplayString(warning.server ? unref(locale).baseText("agents.chat.warning.mcp.detail", { interpolate: {
							server: warning.server,
							error: warning.message
						} }) : warning.message), 3)], 2)]),
						_: 2
					}, 1032, ["data-test-id"])], 2);
				}), 128)),
				isCenteredEmpty.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					renderSlot(_ctx.$slots, "empty-state", {}, () => [createVNode(AgentChatEmptyState_default, {
						"agent-config": __props.agentConfig,
						icon: __props.emptyStateIcon
					}, null, 8, ["agent-config", "icon"])]),
					isSafeTestingEnabled.value && unref(testRunTools).length > 0 ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.testRunNotices)
					}, [createVNode(AgentTestRunToolsNotice_default, { tools: unref(testRunTools) }, null, 8, ["tools"])], 2)) : createCommentVNode("", true),
					createVNode(unref(ReuseInput))
				], 64)) : (openBlock(), createBlock(unref(N8nChatScrollArea_default), {
					key: 2,
					ref_key: "scrollArea",
					ref: scrollArea,
					class: normalizeClass(_ctx.$style.scrollArea),
					style: normalizeStyle(unref(scrollAreaStyle)),
					"loading-older": isLoadingOlderMessages.value,
					onLoadOlder: onLoadOlderMessages
				}, {
					input: withCtx(() => [createVNode(unref(ReuseInput))]),
					default: withCtx(() => [displayedMessages.value.length === 0 && (!unref(isStreaming) && !unref(isLoadingHistory) || isLoadingNewChat.value) && !unref(stopNotice) && !unref(preparingSummary) && !unref(summaryMissing) && !_ctx.$slots["inline-offers"] ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(isSafeTestingEnabled.value ? _ctx.$style.testRunEmpty : _ctx.$style.emptyPassthrough)
					}, [renderSlot(_ctx.$slots, "empty-state", {}, () => [createVNode(AgentChatEmptyState_default, {
						"agent-config": __props.agentConfig,
						icon: __props.emptyStateIcon
					}, null, 8, ["agent-config", "icon"])]), isSafeTestingEnabled.value && unref(testRunTools).length > 0 ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.testRunNotices)
					}, [createVNode(AgentTestRunToolsNotice_default, { tools: unref(testRunTools) }, null, 8, ["tools"])], 2)) : createCommentVNode("", true)], 2)) : (openBlock(), createBlock(AgentChatMessageList_default, {
						key: 1,
						messages: displayedMessages.value,
						"preparing-summary": unref(preparingSummary),
						"summary-missing": unref(summaryMissing),
						"messaging-state": displayedMessagingState.value,
						"project-id": __props.projectId,
						"agent-id": __props.agentId,
						"session-id": __props.continueSessionId,
						"reply-end-key": lowBalanceCard.value ? "low-balance" : void 0,
						"can-send-to-assistant": __props.canSendToAssistant,
						"dismissed-fix-tool-call-ids": __props.dismissedFixToolCallIds,
						"can-increase-budget": canIncreaseBudget.value,
						"budget-increase-pending": budgetIncreasePending.value,
						"retry-message-id": retryMessageId.value,
						"retry-disabled": retryDisabled.value,
						"loading-older-messages": isLoadingOlderMessages.value,
						"load-older-messages-failed": loadOlderMessagesFailed.value,
						"thinking-label": props.thinkingLabel,
						"stopped-label": props.stoppedLabel,
						"test-run": props.chatMode === "test",
						"docked-tool-call-id": composerCard.value?.toolCallId,
						"task-trace-route": __props.continueSessionId && unref(capabilities).traceLinks ? backgroundTraceRoute.value : void 0,
						onRetry: retryMessage,
						onResume: unref(resume),
						onSendToAssistant: _cache[9] || (_cache[9] = ($event) => emit("send-to-assistant", $event)),
						onOpenBuild: _cache[10] || (_cache[10] = ($event) => emit("open-build")),
						onIncreaseBudget,
						onRetryLoadOlder: onRetryLoadOlderMessages
					}, createSlots({ _: 2 }, [
						_ctx.$slots["message-actions"] ? {
							name: "message-actions",
							fn: withCtx((actionProps) => [renderSlot(_ctx.$slots, "message-actions", normalizeProps(guardReactiveProps(actionProps)))]),
							key: "0"
						} : void 0,
						_ctx.$slots["after-reply"] ? {
							name: "after-reply",
							fn: withCtx((replyProps) => [renderSlot(_ctx.$slots, "after-reply", normalizeProps(guardReactiveProps(replyProps)))]),
							key: "1"
						} : void 0,
						_ctx.$slots["user-message-references"] ? {
							name: "user-message-references",
							fn: withCtx((referenceProps) => [renderSlot(_ctx.$slots, "user-message-references", normalizeProps(guardReactiveProps(referenceProps)))]),
							key: "2"
						} : void 0,
						unref(stopNotice) || _ctx.$slots["inline-offers"] ? {
							name: "status",
							fn: withCtx(() => [unref(stopNotice) ? (openBlock(), createBlock(AgentChatTaskStopNotice_default, {
								key: 0,
								status: unref(stopNotice),
								"retry-disabled": unref(stopDisabled),
								"trace-route": __props.continueSessionId && unref(capabilities).traceLinks ? backgroundTraceRoute.value : void 0,
								onRetry: unref(stopTasks)
							}, null, 8, [
								"status",
								"retry-disabled",
								"trace-route",
								"onRetry"
							])) : createCommentVNode("", true), renderSlot(_ctx.$slots, "inline-offers")]),
							key: "3"
						} : void 0,
						lowBalanceCard.value ? {
							name: "reply-end",
							fn: withCtx(() => [createVNode(LowBalanceChatCard_default, {
								nudge: lowBalanceCard.value,
								subject: "agent",
								source: "agent_chat",
								onDismiss: unref(lowBalanceNudge).dismiss
							}, null, 8, ["nudge", "onDismiss"])]),
							key: "4"
						} : void 0
					]), 1032, [
						"messages",
						"preparing-summary",
						"summary-missing",
						"messaging-state",
						"project-id",
						"agent-id",
						"session-id",
						"reply-end-key",
						"can-send-to-assistant",
						"dismissed-fix-tool-call-ids",
						"can-increase-budget",
						"budget-increase-pending",
						"retry-message-id",
						"retry-disabled",
						"loading-older-messages",
						"load-older-messages-failed",
						"thinking-label",
						"stopped-label",
						"test-run",
						"docked-tool-call-id",
						"task-trace-route",
						"onResume"
					]))]),
					_: 3
				}, 8, [
					"class",
					"style",
					"loading-older"
				]))
			], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	panel: "_panel_1676w_450",
	inlinePanel: "_inlinePanel_1676w_459",
	scrollArea: "_scrollArea_1676w_468",
	emptyPassthrough: "_emptyPassthrough_1676w_475",
	testRunEmpty: "_testRunEmpty_1676w_480",
	testRunNotices: "_testRunNotices_1676w_490",
	centeredEmpty: "_centeredEmpty_1676w_494",
	composer: "_composer_1676w_498",
	scheduleTestNotice: "_scheduleTestNotice_1676w_503",
	composerHeader: "_composerHeader_1676w_508",
	inputArea: "_inputArea_1676w_513",
	backgroundJobs: "_backgroundJobs_1676w_526",
	backgroundJobDetails: "_backgroundJobDetails_1676w_537",
	approvalCards: "_approvalCards_1676w_547",
	backgroundJobList: "_backgroundJobList_1676w_551",
	jobLabel: "_jobLabel_1676w_570",
	jobProgress: "_jobProgress_1676w_575",
	jobStatus: "_jobStatus_1676w_580",
	fadeIn: "_fadeIn_1676w_1",
	jobWaiting: "_jobWaiting_1676w_599",
	jobTraceLabel: "_jobTraceLabel_1676w_603",
	backgroundJobActions: "_backgroundJobActions_1676w_609",
	jobStopButton: "_jobStopButton_1676w_616",
	jobSpinner: "_jobSpinner_1676w_632",
	jobTimer: "_jobTimer_1676w_637",
	attachmentsStrip: "_attachmentsStrip_1676w_643",
	errorBanner: "_errorBanner_1676w_650",
	errorBannerBody: "_errorBannerBody_1676w_655",
	errorBannerTitle: "_errorBannerTitle_1676w_663",
	errorBannerDetail: "_errorBannerDetail_1676w_667",
	warningBanner: "_warningBanner_1676w_672",
	warningBannerBody: "_warningBannerBody_1676w_677",
	warningBannerTitle: "_warningBannerTitle_1676w_685",
	warningBannerDetail: "_warningBannerDetail_1676w_689",
	attachmentGroup: "_attachmentGroup_1676w_695",
	shimmer: "_shimmer_1676w_1",
	spin: "_spin_1676w_1",
	"skeleton-pulse": "_skeleton-pulse_1676w_1",
	opacityPulse: "_opacityPulse_1676w_1",
	popoverIn: "_popoverIn_1676w_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1676w_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1676w_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1676w_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1676w_1",
	blurSwapIn: "_blurSwapIn_1676w_1",
	blurSwapOut: "_blurSwapOut_1676w_1",
	pulse: "_pulse_1676w_1",
	pulseGlow: "_pulseGlow_1676w_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1676w_1",
	fade: "_fade_1676w_1",
	fadeInUp: "_fadeInUp_1676w_1",
	fadeInDown: "_fadeInDown_1676w_1",
	fadeInLeft: "_fadeInLeft_1676w_1",
	fadeInRight: "_fadeInRight_1676w_1",
	fadeOut: "_fadeOut_1676w_1",
	fadeOutDown: "_fadeOutDown_1676w_1",
	fadeOutUp: "_fadeOutUp_1676w_1",
	fadeOutLeft: "_fadeOutLeft_1676w_1",
	fadeOutRight: "_fadeOutRight_1676w_1",
	ping: "_ping_1676w_1",
	blinkBackground: "_blinkBackground_1676w_1",
	typingBlink: "_typingBlink_1676w_1"
} }]]);
export { buildAgentChangeRequestPrompt as a, AgentChatActivity_default as c, AiActivityThinkingStep_default as d, ThinkingWordKey as f, useAgentSandboxFilesFlag as g, isNotFoundError as h, deriveAgentStatus as i, AgentToolCallRouteList_default as l, useScrollButtonBesideHeader as m, useAgentSafeTestingFlag as n, AiTypingIndicator_default as o, useThinkingWordRotation as p, buildAgentConfigFingerprint as r, AgentMarkdownChunk_default as s, AgentChatPanel_default as t, AiActivityTrace_default as u };
