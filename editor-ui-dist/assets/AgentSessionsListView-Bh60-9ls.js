import "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Bd as Transition, Cp as init_shared_esm_bundler, Df as onMounted, Io as RouterLink, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, pp as toValue, rf as createBaseVNode, sf as createSlots, uf as createVNode, vf as inject, wf as onBeforeUnmount, wu as ElDatePicker } from "./vendor-DVQduz7e.js";
import { a as OPEN_AGENT_PREVIEW_KEY, i as AGENT_SESSION_ASSISTANT_KEY } from "./AgentValidationTooltip-knRIWQ5j.js";
import { t as useAgentConfirmationModal } from "./useAgentConfirmationModal-DfJZv9BY.js";
import { CD as useToast, DI as VisuallyHidden_default, Fi as useAgentPermissions, Hv as AGENT_MODEL_COMPARISON_MODAL_KEY, JL as N8nSwitch_default, LR as N8nBadge_default, PR as DropdownMenu_default, Si as useClipboard, Td as useAgentTelemetry, Vv as AGENT_MODEL_COMPARISON_LIST_VIEW, Wi as useThreadTitle, ar as convertToDisplayDate, br as useDocumentVisibility, by as AGENT_SESSION_DETAIL_VIEW, cz as N8nIconButton_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, ji as n8nChatOriginLabelKey, lz as N8nButton_default, mI as TagsInput_default, nt as useAgentsModelComparisonFlag, nz as N8nTooltip_default, pL as N8nPopover_default, rR as N8nEmptyState_default, sR as Select_default, sz as N8nText_default, uz as N8nSpinner_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { D as AgentGoldMedalIcon_default, E as formatTokenCount, O as useAgentSessionsStore, k as defaultAgentSessionFilters, s as formatDuration, t as AgentGoldCaseToggle_default } from "./AgentGoldCaseToggle-DVFHHsKN.js";
import { t as useAgentGoldCasesStore } from "./agentGoldCases.store-Dil8e1V6.js";
import { a as buildAgentSessionFixWithAssistantPrompt, r as useRelativeTimestamp } from "./relative-time-CQHGqX-d.js";
import { t as useAgentSessionStop } from "./useAgentSessionStop-DoeGyJ6T.js";
import { i as resolveToolNameForDisplay } from "./toolDisplayName-zU8RURir.js";
import { t as AgentTestButton_default } from "./AgentTestButton-CRE-dKHK.js";
// src/features/agents/composables/useAgentAttentionFlags.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Reads attention flags for one agent from the sessions store.
* The store fetches the flags with the session list, so this composable sends no extra requests.
*/
function useAgentAttentionFlags(projectId, agentId) {
	const sessionsStore = useAgentSessionsStore();
	const flags = computed(() => sessionsStore.attentionFlags);
	const count = computed(() => flags.value.length);
	const hasFlags = computed(() => count.value > 0);
	const flaggedSessionIds = computed(() => new Set(flags.value.map(({ sessionId }) => sessionId)));
	function isFlagged(sessionId) {
		return flaggedSessionIds.value.has(sessionId);
	}
	async function dismiss(toDismiss = flags.value) {
		await sessionsStore.dismissAttentionFlags(toValue(projectId), toValue(agentId), toDismiss);
	}
	async function dismissSession(sessionId) {
		await dismiss(flags.value.filter((flag) => flag.sessionId === sessionId));
	}
	return {
		flags,
		count,
		hasFlags,
		flaggedSessionIds,
		isFlagged,
		dismiss,
		dismissSession
	};
}
// src/features/agents/components/AgentSessionsFilter.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$2 = { for: "agent-sessions-filter-status" };
var _hoisted_2$2 = { for: "agent-sessions-filter-origin" };
var _hoisted_3$2 = { for: "agent-sessions-filter-session-ids" };
var _hoisted_4$1 = { for: "agent-sessions-filter-start-date" };
var DATE_TIME_MASK = "YYYY-MM-DD HH:mm";
var AgentSessionsFilter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentSessionsFilter",
	props: { modelValue: {} },
	emits: ["filterChanged"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const statuses = [
			{
				id: "all",
				name: i18n.baseText("agentSessions.filters.anyStatus")
			},
			{
				id: "running",
				name: i18n.baseText("agentSessions.status.running")
			},
			{
				id: "succeeded",
				name: i18n.baseText("agentSessions.status.succeeded")
			},
			{
				id: "error",
				name: i18n.baseText("agentSessions.status.error")
			},
			{
				id: "cancelled",
				name: i18n.baseText("agentSessions.status.cancelled")
			},
			{
				id: "interrupted",
				name: i18n.baseText("agentSessions.status.interrupted")
			},
			{
				id: "awaiting",
				name: i18n.baseText("agentSessions.status.awaiting")
			}
		];
		const origins = computed(() => [
			{
				id: "all",
				name: i18n.baseText("agentSessions.filters.anyOrigin")
			},
			{
				id: "preview",
				name: i18n.baseText("agentSessions.origin.preview")
			},
			{
				id: "instance-ai",
				name: i18n.baseText("agentSessions.origin.instanceAi")
			},
			{
				id: "mcp",
				name: i18n.baseText("agentSessions.origin.mcp")
			},
			{
				id: "sub-agent",
				name: i18n.baseText("agentSessions.origin.subAgent")
			},
			{
				id: "schedule",
				name: i18n.baseText("agentSessions.origin.schedule")
			},
			{
				id: "workflow",
				name: i18n.baseText("agentSessions.origin.workflow")
			},
			{
				id: "n8n_chat_production",
				name: i18n.baseText(n8nChatOriginLabelKey())
			},
			{
				id: "slack",
				name: i18n.baseText("agentSessions.origin.slack")
			},
			{
				id: "telegram",
				name: i18n.baseText("agentSessions.origin.telegram")
			},
			{
				id: "linear",
				name: i18n.baseText("agentSessions.origin.linear")
			},
			{
				id: "discord",
				name: i18n.baseText("agentSessions.origin.discord")
			},
			{
				id: "whatsapp",
				name: i18n.baseText("agentSessions.origin.whatsapp")
			},
			{
				id: "teams",
				name: i18n.baseText("agentSessions.origin.teams")
			},
			{
				id: "webhook",
				name: i18n.baseText("agentSessions.origin.webhook")
			},
			{
				id: "public_api",
				name: i18n.baseText("agentSessions.origin.publicApi")
			},
			{
				id: "mcp_server",
				name: i18n.baseText("agentSessions.origin.mcpServer")
			}
		]);
		const statusItems = statuses.map(({ id, name }) => ({
			value: id,
			label: name
		}));
		const originItems = computed(() => origins.value.map(({ id, name }) => ({
			value: id,
			label: name
		})));
		function onStatusChange(value) {
			const status = statuses.find((item) => item.id === value)?.id;
			if (status) updateFilter({ status });
		}
		function onOriginChange(value) {
			const origin = origins.value.find((item) => item.id === value)?.id;
			if (origin) updateFilter({ origin });
		}
		const activeFilterCount = computed(() => [
			props.modelValue.status !== "all",
			props.modelValue.origin !== "all",
			Boolean(props.modelValue.startDate),
			Boolean(props.modelValue.endDate),
			props.modelValue.sessionIds !== void 0
		].filter(Boolean).length);
		/** The dot shows only by color, so the accessible name carries the active filter count. */
		const filterButtonLabel = computed(() => activeFilterCount.value > 0 ? i18n.baseText("agentSessions.filters.buttonLabelActive", { interpolate: { count: String(activeFilterCount.value) } }) : i18n.baseText("forms.resourceFiltersDropdown.filters"));
		/** Removing the last ID clears the filter. An empty list would match no sessions. */
		function onSessionIdsChange(values) {
			const sessionIds = [...new Set(values.filter((value) => typeof value === "string").map((value) => value.trim()))].filter(Boolean);
			updateFilter({ sessionIds: sessionIds.length > 0 ? sessionIds : void 0 });
		}
		function updateFilter(value) {
			emit("filterChanged", {
				...props.modelValue,
				...value
			});
		}
		function reset() {
			emit("filterChanged", defaultAgentSessionFilters());
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				side: "bottom",
				align: "end",
				"position-strategy": "absolute",
				width: "calc(var(--spacing--5xl) + var(--spacing--2xl))"
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					"icon-only": "",
					icon: "funnel",
					size: "medium",
					"aria-label": filterButtonLabel.value,
					active: activeFilterCount.value > 0,
					"data-test-id": "agent-sessions-filter-button",
					class: normalizeClass(_ctx.$style.filterButton)
				}, createSlots({ _: 2 }, [activeFilterCount.value > 0 ? {
					name: "default",
					fn: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.filterDot),
						"aria-hidden": "true",
						"data-test-id": "agent-sessions-filter-dot"
					}, null, 2)]),
					key: "0"
				} : void 0]), 1032, [
					"aria-label",
					"active",
					"class"
				])]),
				content: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.form),
					"data-test-id": "agent-sessions-filter-form"
				}, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createBaseVNode("label", _hoisted_1$2, toDisplayString(unref(i18n).baseText("agentSessions.filters.status")), 1), createVNode(unref(Select_default), {
						id: "agent-sessions-filter-status",
						"model-value": props.modelValue.status,
						"data-test-id": "agent-sessions-filter-status",
						items: unref(statusItems),
						size: "large",
						"onUpdate:modelValue": onStatusChange
					}, null, 8, ["model-value", "items"])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createBaseVNode("label", _hoisted_2$2, toDisplayString(unref(i18n).baseText("agentSessions.filters.origin")), 1), createVNode(unref(Select_default), {
						id: "agent-sessions-filter-origin",
						"model-value": props.modelValue.origin,
						"data-test-id": "agent-sessions-filter-origin",
						items: originItems.value,
						size: "large",
						"onUpdate:modelValue": onOriginChange
					}, null, 8, ["model-value", "items"])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createBaseVNode("label", _hoisted_3$2, toDisplayString(unref(i18n).baseText("agentSessions.filters.sessionIds")), 1), createVNode(unref(TagsInput_default), {
						id: "agent-sessions-filter-session-ids",
						"model-value": props.modelValue.sessionIds ?? [],
						placeholder: unref(i18n).baseText("agentSessions.filters.sessionIdsPlaceholder"),
						class: normalizeClass(_ctx.$style.sessionIdFilter),
						"add-on-paste": "",
						"add-on-blur": "",
						"data-test-id": "agent-sessions-filter-session-ids",
						"onUpdate:modelValue": onSessionIdsChange
					}, null, 8, [
						"model-value",
						"placeholder",
						"class"
					])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.group) }, [createBaseVNode("label", _hoisted_4$1, toDisplayString(unref(i18n).baseText("agentSessions.filters.lastActivity")), 1), createBaseVNode("div", { class: normalizeClass(_ctx.$style.dates) }, [
						createVNode(unref(ElDatePicker), {
							id: "agent-sessions-filter-start-date",
							"model-value": props.modelValue.startDate,
							type: "datetime",
							format: DATE_TIME_MASK,
							placeholder: unref(i18n).baseText("agentSessions.filters.earliest"),
							"data-test-id": "agent-sessions-filter-start-date",
							onChange: _cache[0] || (_cache[0] = ($event) => updateFilter({ startDate: $event ?? "" }))
						}, null, 8, ["model-value", "placeholder"]),
						createBaseVNode("span", { class: normalizeClass(_ctx.$style.divider) }, toDisplayString(unref(i18n).baseText("agentSessions.filters.to")), 3),
						createVNode(unref(ElDatePicker), {
							id: "agent-sessions-filter-end-date",
							"model-value": props.modelValue.endDate,
							type: "datetime",
							format: DATE_TIME_MASK,
							placeholder: unref(i18n).baseText("agentSessions.filters.latest"),
							"data-test-id": "agent-sessions-filter-end-date",
							onChange: _cache[1] || (_cache[1] = ($event) => updateFilter({ endDate: $event ?? "" }))
						}, null, 8, ["model-value", "placeholder"])
					], 2)], 2)
				], 2), activeFilterCount.value > 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.resetContainer)
				}, [createVNode(unref(N8nButton_default), {
					variant: "outline",
					class: normalizeClass(_ctx.$style.resetButton),
					"data-test-id": "agent-sessions-filter-reset",
					onClick: reset
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentSessions.filters.reset")), 1)]),
					_: 1
				}, 8, ["class"])], 2)) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	group: "_group_1h2ir_122",
	dates: "_dates_1h2ir_129",
	divider: "_divider_1h2ir_137",
	resetContainer: "_resetContainer_1h2ir_142",
	resetButton: "_resetButton_1h2ir_147",
	filterButton: "_filterButton_1h2ir_151",
	filterDot: "_filterDot_1h2ir_155",
	form: "_form_1h2ir_167",
	sessionIdFilter: "_sessionIdFilter_1h2ir_172"
} }], ["__scopeId", "data-v-8aa23af9"]]);
// src/features/agents/components/AgentSessionFlagCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var AgentSessionFlagCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentSessionFlagCard",
	props: {
		count: {},
		hasAssistantEnabled: { type: Boolean },
		hasSentToAssistant: {
			type: Boolean,
			default: false
		},
		actions: {}
	},
	emits: [
		"fix-error",
		"action",
		"enter",
		"exit"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, {
				appear: "",
				"enter-from-class": _ctx.$style.hidden,
				"leave-to-class": _ctx.$style.hidden,
				"enter-active-class": _ctx.$style.entering,
				"leave-active-class": _ctx.$style.leaving,
				onAfterEnter: _cache[2] || (_cache[2] = ($event) => emit("enter")),
				onAfterLeave: _cache[3] || (_cache[3] = ($event) => emit("exit"))
			}, {
				default: withCtx(() => [__props.count > 0 ? (openBlock(), createBlock(unref(N8nCard_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.card),
					"data-test-id": "agent-session-flag-card"
				}, {
					append: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [__props.hasAssistantEnabled && !__props.hasSentToAssistant ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "outline",
						size: "small",
						icon: "sparkles",
						label: unref(i18n).baseText("agentSessions.flagCard.fix"),
						"data-test-id": "agent-session-flag-card-fix",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("fix-error"))
					}, null, 8, ["label"])) : createCommentVNode("", true), createVNode(unref(DropdownMenu_default), {
						placement: "bottom-end",
						items: __props.actions,
						onSelect: _cache[1] || (_cache[1] = ($event) => emit("action", $event))
					}, {
						trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							icon: "ellipsis",
							variant: "ghost",
							size: "small",
							"aria-label": unref(i18n).baseText("agentSessions.actions"),
							"data-test-id": "agent-session-flag-card-actions"
						}, null, 8, ["aria-label"])]),
						_: 1
					}, 8, ["items"])], 2)]),
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.inner) }, [createVNode(unref(N8nIcon_default), {
						icon: "exclamation-circle",
						color: "danger",
						size: "medium"
					}), createVNode(unref(N8nText_default), {
						step: "sm",
						bold: "",
						color: "danger"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentSessions.flagCard.title", {
							adjustToNumber: __props.count,
							interpolate: { count: String(__props.count) }
						})), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true)]),
				_: 1
			}, 8, [
				"enter-from-class",
				"leave-to-class",
				"enter-active-class",
				"leave-active-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_ben5y_451",
	inner: "_inner_ben5y_457",
	actions: "_actions_ben5y_465",
	entering: "_entering_ben5y_471",
	leaving: "_leaving_ben5y_472",
	hidden: "_hidden_ben5y_483",
	shimmer: "_shimmer_ben5y_1",
	spin: "_spin_ben5y_1",
	"skeleton-pulse": "_skeleton-pulse_ben5y_1",
	opacityPulse: "_opacityPulse_ben5y_1",
	popoverIn: "_popoverIn_ben5y_1",
	fadeIn: "_fadeIn_ben5y_1",
	collapsibleSlideDown: "_collapsibleSlideDown_ben5y_1",
	collapsibleSlideUp: "_collapsibleSlideUp_ben5y_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_ben5y_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_ben5y_1",
	blurSwapIn: "_blurSwapIn_ben5y_1",
	blurSwapOut: "_blurSwapOut_ben5y_1",
	pulse: "_pulse_ben5y_1",
	pulseGlow: "_pulseGlow_ben5y_1",
	pulseGlowDelayed: "_pulseGlowDelayed_ben5y_1",
	fade: "_fade_ben5y_1",
	fadeInUp: "_fadeInUp_ben5y_1",
	fadeInDown: "_fadeInDown_ben5y_1",
	fadeInLeft: "_fadeInLeft_ben5y_1",
	fadeInRight: "_fadeInRight_ben5y_1",
	fadeOut: "_fadeOut_ben5y_1",
	fadeOutDown: "_fadeOutDown_ben5y_1",
	fadeOutUp: "_fadeOutUp_ben5y_1",
	fadeOutLeft: "_fadeOutLeft_ben5y_1",
	fadeOutRight: "_fadeOutRight_ben5y_1",
	ping: "_ping_ben5y_1",
	blinkBackground: "_blinkBackground_ben5y_1",
	typingBlink: "_typingBlink_ben5y_1"
} }]]);
// src/features/agents/components/AgentSessionListItem.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$1 = ["data-status", "data-depth"];
var _hoisted_2$1 = ["data-continues"];
var _hoisted_3$1 = {
	key: 0,
	d: "M12 0 V40"
};
var _hoisted_4 = ["data-branch"];
var _hoisted_5 = ["d"];
var AgentSessionListItem_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentSessionListItem",
	props: {
		row: {},
		projectId: {},
		agentId: {},
		actions: {},
		reasoningLabel: {},
		goldCaseState: {}
	},
	emits: ["action", "toggle-gold-case"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const threadTitleOf = useThreadTitle();
		const formatRelativeDate = useRelativeTimestamp();
		function formatDateTooltip(thread) {
			const { date, time } = convertToDisplayDate(thread.updatedAt);
			const dateLabel = `${date} ${time.slice(0, 5)}`;
			if (!thread.status || thread.status === "running") return dateLabel;
			const duration = formatDuration(thread.totalDuration);
			return duration ? `${dateLabel} • ${duration}` : dateLabel;
		}
		function getTotalTokens(thread) {
			return thread.totalPromptTokens + thread.totalCompletionTokens;
		}
		function formatTokenTooltip(thread) {
			return `${getTotalTokens(thread).toLocaleString()}t • $${thread.totalCost.toFixed(4)}`;
		}
		function getStatusIcon(status) {
			switch (status) {
				case "succeeded": return "circle-check";
				case "error": return "circle-alert";
				case "cancelled": return "circle-x";
				case "interrupted": return "circle-pause";
				default: return "circle";
			}
		}
		function getStatusIconColor(status) {
			switch (status) {
				case "succeeded": return "success";
				case "error": return "danger";
				case "awaiting": return "secondary";
				case "cancelled":
				case "interrupted": return "text-xlight";
				default: return "text-base";
			}
		}
		function failureMessage(thread) {
			if (thread.status !== "error") return "";
			return thread.failureSummary?.latest.message ?? "";
		}
		function statusLabel(status) {
			switch (status) {
				case "running": return i18n.baseText("agentSessions.status.running");
				case "succeeded": return i18n.baseText("agentSessions.status.succeeded");
				case "error": return i18n.baseText("agentSessions.status.error");
				case "cancelled": return i18n.baseText("agentSessions.status.cancelled");
				case "interrupted": return i18n.baseText("agentSessions.status.interrupted");
				case "awaiting": return i18n.baseText("agentSessions.status.awaiting");
			}
		}
		function rowTitle(thread) {
			const activity = thread.status === "running" ? thread.latestActivity : null;
			if (!activity) return threadTitleOf(thread);
			if (activity.type === "tool-call") return activity.displayName || resolveToolNameForDisplay(activity.toolName, i18n) || threadTitleOf(thread);
			return activity.type === "reasoning" ? i18n.baseText(props.reasoningLabel ?? "ai.thinking.active") : i18n.baseText("agentSessions.activity.responding");
		}
		function originPresentation(thread) {
			const rawSource = thread.source?.trim();
			const source = rawSource?.toLowerCase() || void 0;
			if (thread.parentThreadId || source === "subagent" || source === "sub-agent") return {
				icon: "bot",
				label: i18n.baseText("agentSessions.origin.subAgent")
			};
			if (thread.taskId || source === "task") return {
				icon: "clock",
				label: i18n.baseText("agentSessions.origin.schedule")
			};
			switch (source) {
				case "instance-ai": return {
					icon: "n8n-assistant",
					label: i18n.baseText("agentSessions.origin.instanceAi")
				};
				case "mcp": return {
					icon: "flask-conical",
					label: i18n.baseText("agentSessions.origin.mcp")
				};
				case "mcp_server": return {
					icon: "mcp",
					label: i18n.baseText("agentSessions.origin.mcpServer")
				};
				case "workflow": return {
					icon: "workflow",
					label: i18n.baseText("agentSessions.origin.workflow")
				};
				case "n8n_chat_production": return {
					icon: "message-circle",
					label: i18n.baseText(n8nChatOriginLabelKey())
				};
				case "webhook": return {
					icon: "plug",
					label: i18n.baseText("agentSessions.origin.webhook")
				};
				case "public_api": return {
					icon: "plug",
					label: i18n.baseText("agentSessions.origin.publicApi")
				};
				case "slack": return {
					icon: source,
					label: i18n.baseText("agentSessions.origin.slack")
				};
				case "telegram": return {
					icon: source,
					label: i18n.baseText("agentSessions.origin.telegram")
				};
				case "linear": return {
					icon: source,
					label: i18n.baseText("agentSessions.origin.linear")
				};
				case "discord": return {
					icon: source,
					label: i18n.baseText("agentSessions.origin.discord")
				};
				case "teams": return {
					icon: source,
					label: i18n.baseText("agentSessions.origin.teams")
				};
				case "whatsapp": return {
					icon: source,
					label: i18n.baseText("agentSessions.origin.whatsapp")
				};
				case "chat":
				case "n8n_chat":
				case "preview":
				case void 0: return {
					icon: "flask-conical",
					label: i18n.baseText("agentSessions.origin.preview")
				};
				default: return {
					icon: "plug",
					label: rawSource ? rawSource.charAt(0).toUpperCase() + rawSource.slice(1) : ""
				};
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", {
				class: normalizeClass(_ctx.$style.listRow),
				"data-status": __props.row.thread.status,
				"data-depth": __props.row.depth,
				"data-test-id": "agent-session-list-item"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.sessionContent) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.listStart) }, [
				__props.row.depth > 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.rail),
					"aria-hidden": "true",
					"data-test-id": "agent-session-rail"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.row.guides, (continues, level) => {
					return openBlock(), createElementBlock("svg", {
						key: level,
						class: normalizeClass(_ctx.$style.railCell),
						"data-continues": continues,
						"data-test-id": "agent-session-rail-guide",
						viewBox: "0 0 24 40",
						preserveAspectRatio: "none"
					}, [continues ? (openBlock(), createElementBlock("path", _hoisted_3$1)) : createCommentVNode("", true)], 10, _hoisted_2$1);
				}), 128)), (openBlock(), createElementBlock("svg", {
					class: normalizeClass(_ctx.$style.railCell),
					"data-branch": __props.row.isLast ? "last" : "middle",
					"data-test-id": "agent-session-rail-branch",
					viewBox: "0 0 24 40",
					preserveAspectRatio: "none"
				}, [createBaseVNode("path", { d: __props.row.isLast ? "M12 0 V14 Q12 20 18 20 H24" : "M12 0 V40 M12 14 Q12 20 18 20 H24" }, null, 8, _hoisted_5)], 10, _hoisted_4))], 2)) : createCommentVNode("", true),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.listIconContainer) }, [__props.row.hasChildren ? (openBlock(), createElementBlock("svg", {
					key: 0,
					class: normalizeClass(_ctx.$style.railStub),
					"data-test-id": "agent-session-rail-stub",
					viewBox: "0 0 24 10",
					preserveAspectRatio: "none",
					"aria-hidden": "true"
				}, [..._cache[2] || (_cache[2] = [createBaseVNode("path", { d: "M12 0 V10" }, null, -1)])], 2)) : createCommentVNode("", true), __props.row.thread.status === "running" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
					key: 1,
					"aria-label": statusLabel(__props.row.thread.status),
					size: "medium",
					"data-testid": "agent-session-status-indicator"
				}, null, 8, ["aria-label"])) : __props.row.thread.status ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 2,
					content: failureMessage(__props.row.thread),
					disabled: !failureMessage(__props.row.thread),
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: getStatusIcon(__props.row.thread.status),
						color: getStatusIconColor(__props.row.thread.status),
						"aria-label": statusLabel(__props.row.thread.status),
						size: "medium",
						"data-testid": "agent-session-status-indicator"
					}, null, 8, [
						"icon",
						"color",
						"aria-label"
					])]),
					_: 1
				}, 8, ["content", "disabled"])) : createCommentVNode("", true)], 2),
				createVNode(unref(RouterLink), {
					class: normalizeClass(_ctx.$style.sessionLink),
					to: {
						name: unref(AGENT_SESSION_DETAIL_VIEW),
						params: {
							projectId: __props.projectId,
							agentId: __props.agentId,
							threadId: __props.row.thread.id
						}
					}
				}, {
					default: withCtx(() => [__props.row.thread.status === "running" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.activityLabel)
					}, [createVNode(Transition, {
						type: "transition",
						"enter-active-class": _ctx.$style.labelEnterActive,
						"leave-active-class": _ctx.$style.labelLeaveActive,
						"enter-from-class": _ctx.$style.labelEnterFrom,
						"leave-to-class": _ctx.$style.labelLeaveTo
					}, {
						default: withCtx(() => [(openBlock(), createBlock(unref(N8nText_default), {
							key: rowTitle(__props.row.thread),
							step: "sm",
							color: "text-dark",
							class: normalizeClass([_ctx.$style.activityWord, _ctx.$style.shimmer]),
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(rowTitle(__props.row.thread)), 1)]),
							_: 1
						}, 8, ["class"]))]),
						_: 1
					}, 8, [
						"enter-active-class",
						"leave-active-class",
						"enter-from-class",
						"leave-to-class"
					])], 2)) : (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 1,
						"as-child": "",
						content: failureMessage(__props.row.thread),
						disabled: !failureMessage(__props.row.thread),
						placement: "top"
					}, {
						default: withCtx(() => [createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.sessionTitle),
							step: "sm",
							color: "text-dark",
							bold: "",
							"data-test-id": "agent-session-title"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(threadTitleOf)(__props.row.thread)), 1)]),
							_: 1
						}, 8, ["class"])]),
						_: 1
					}, 8, ["content", "disabled"]))]),
					_: 1
				}, 8, ["class", "to"])
			], 2), __props.row.thread.status !== "running" ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.listEnd)
			}, [
				createVNode(unref(N8nBadge_default), {
					"leading-icon": originPresentation(__props.row.thread).icon,
					"data-test-id": "agent-session-origin-pill"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(originPresentation(__props.row.thread).label), 1)]),
					_: 1
				}, 8, ["leading-icon"]),
				createVNode(unref(N8nTooltip_default), {
					content: formatDateTooltip(__props.row.thread),
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						step: "sm",
						bold: "",
						color: "text-light",
						"data-test-id": "agent-session-updated-at"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(formatRelativeDate)(__props.row.thread.updatedAt)) + " ", 1), createVNode(unref(VisuallyHidden_default), null, {
							default: withCtx(() => [createTextVNode("(" + toDisplayString(formatDateTooltip(__props.row.thread)) + ")", 1)]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				}, 8, ["content"]),
				createVNode(unref(N8nTooltip_default), {
					content: formatTokenTooltip(__props.row.thread),
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						step: "sm",
						bold: "",
						color: "text-light",
						"data-test-id": "agent-session-token-usage"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(formatTokenCount)(getTotalTokens(__props.row.thread))) + " ", 1), createVNode(unref(VisuallyHidden_default), null, {
							default: withCtx(() => [createTextVNode("(" + toDisplayString(formatTokenTooltip(__props.row.thread)) + ")", 1)]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				}, 8, ["content"])
			], 2)) : createCommentVNode("", true)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actionGroup) }, [__props.goldCaseState ? (openBlock(), createBlock(AgentGoldCaseToggle_default, {
				key: 0,
				variant: "icon",
				state: __props.goldCaseState,
				onToggle: _cache[0] || (_cache[0] = ($event) => emit("toggle-gold-case"))
			}, null, 8, ["state"])) : createCommentVNode("", true), createVNode(unref(DropdownMenu_default), {
				placement: "bottom-end",
				items: __props.actions,
				onSelect: _cache[1] || (_cache[1] = ($event) => emit("action", $event))
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					icon: "ellipsis",
					variant: "ghost",
					size: "small",
					"aria-label": unref(i18n).baseText("agentSessions.actions"),
					"data-test-id": "agent-session-actions"
				}, null, 8, ["aria-label"])]),
				_: 1
			}, 8, ["items"])], 2)], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": {
	listRow: "_listRow_1g69t_456",
	actionGroup: "_actionGroup_1g69t_468",
	sessionLink: "_sessionLink_1g69t_471",
	sessionContent: "_sessionContent_1g69t_476",
	listStart: "_listStart_1g69t_504",
	listEnd: "_listEnd_1g69t_505",
	sessionTitle: "_sessionTitle_1g69t_518",
	rail: "_rail_1g69t_542",
	railCell: "_railCell_1g69t_551",
	railStub: "_railStub_1g69t_552",
	listIconContainer: "_listIconContainer_1g69t_576",
	activityLabel: "_activityLabel_1g69t_597",
	activityWord: "_activityWord_1g69t_602",
	labelEnterActive: "_labelEnterActive_1g69t_606",
	labelLeaveActive: "_labelLeaveActive_1g69t_607",
	labelEnterFrom: "_labelEnterFrom_1g69t_618",
	labelLeaveTo: "_labelLeaveTo_1g69t_619",
	shimmer: "_shimmer_1g69t_632",
	spin: "_spin_1g69t_1",
	"skeleton-pulse": "_skeleton-pulse_1g69t_1",
	opacityPulse: "_opacityPulse_1g69t_1",
	popoverIn: "_popoverIn_1g69t_1",
	fadeIn: "_fadeIn_1g69t_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1g69t_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1g69t_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1g69t_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1g69t_1",
	blurSwapIn: "_blurSwapIn_1g69t_1",
	blurSwapOut: "_blurSwapOut_1g69t_1",
	pulse: "_pulse_1g69t_1",
	pulseGlow: "_pulseGlow_1g69t_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1g69t_1",
	fade: "_fade_1g69t_1",
	fadeInUp: "_fadeInUp_1g69t_1",
	fadeInDown: "_fadeInDown_1g69t_1",
	fadeInLeft: "_fadeInLeft_1g69t_1",
	fadeInRight: "_fadeInRight_1g69t_1",
	fadeOut: "_fadeOut_1g69t_1",
	fadeOutDown: "_fadeOutDown_1g69t_1",
	fadeOutUp: "_fadeOutUp_1g69t_1",
	fadeOutLeft: "_fadeOutLeft_1g69t_1",
	fadeOutRight: "_fadeOutRight_1g69t_1",
	ping: "_ping_1g69t_1",
	blinkBackground: "_blinkBackground_1g69t_1",
	typingBlink: "_typingBlink_1g69t_1"
} }]]);
// src/features/agents/components/AgentSessionListItemSkeleton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AgentSessionListItemSkeleton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentSessionListItemSkeleton",
	setup(__props) {
		/** Fixed token widths keep the skeleton stable between renders. */
		const skeletonTitleWidth = { "--n8n--agent-session-list--skeleton-text-width": "var(--spacing--5xl)" };
		const skeletonMetaWidths = [
			"var(--spacing--2xl)",
			"var(--spacing--xl)",
			"var(--spacing--2xl)"
		].map((width) => ({ "--n8n--agent-session-list--skeleton-text-width": width }));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", { class: normalizeClass(_ctx.$style.listSkeleton) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.listStart) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.listIconContainer) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.listIconSkeleton) }, null, 2)], 2), createBaseVNode("span", {
				class: normalizeClass(_ctx.$style.listTextSkeleton),
				style: skeletonTitleWidth
			}, null, 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.listEnd) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(skeletonMetaWidths), (width, index) => {
				return openBlock(), createElementBlock("span", {
					key: index,
					class: normalizeClass(_ctx.$style.listTextSkeleton),
					style: normalizeStyle(width)
				}, null, 6);
			}), 128)), createBaseVNode("span", { class: normalizeClass(_ctx.$style.listIconSkeleton) }, null, 2)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	listSkeleton: "_listSkeleton_1gtsx_450",
	listStart: "_listStart_1gtsx_464",
	listEnd: "_listEnd_1gtsx_465",
	listIconContainer: "_listIconContainer_1gtsx_483",
	listTextSkeleton: "_listTextSkeleton_1gtsx_492",
	listIconSkeleton: "_listIconSkeleton_1gtsx_493",
	"skeleton-pulse": "_skeleton-pulse_1gtsx_1",
	shimmer: "_shimmer_1gtsx_1",
	spin: "_spin_1gtsx_1",
	opacityPulse: "_opacityPulse_1gtsx_1",
	popoverIn: "_popoverIn_1gtsx_1",
	fadeIn: "_fadeIn_1gtsx_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1gtsx_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1gtsx_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1gtsx_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1gtsx_1",
	blurSwapIn: "_blurSwapIn_1gtsx_1",
	blurSwapOut: "_blurSwapOut_1gtsx_1",
	pulse: "_pulse_1gtsx_1",
	pulseGlow: "_pulseGlow_1gtsx_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1gtsx_1",
	fade: "_fade_1gtsx_1",
	fadeInUp: "_fadeInUp_1gtsx_1",
	fadeInDown: "_fadeInDown_1gtsx_1",
	fadeInLeft: "_fadeInLeft_1gtsx_1",
	fadeInRight: "_fadeInRight_1gtsx_1",
	fadeOut: "_fadeOut_1gtsx_1",
	fadeOutDown: "_fadeOutDown_1gtsx_1",
	fadeOutUp: "_fadeOutUp_1gtsx_1",
	fadeOutLeft: "_fadeOutLeft_1gtsx_1",
	fadeOutRight: "_fadeOutRight_1gtsx_1",
	ping: "_ping_1gtsx_1",
	blinkBackground: "_blinkBackground_1gtsx_1",
	typingBlink: "_typingBlink_1gtsx_1"
} }]]);
// src/features/ai/shared/utils/whimsicalLabel.ts
var whimsicalLabels = [
	"instanceAi.agentPreview.building.imagining",
	"instanceAi.agentPreview.building.tinkering",
	"instanceAi.agentPreview.building.pondering",
	"instanceAi.agentPreview.building.brewing",
	"instanceAi.agentPreview.building.hatching",
	"instanceAi.agentPreview.building.concocting",
	"instanceAi.agentPreview.building.sparkling",
	"instanceAi.agentPreview.building.noodling",
	"instanceAi.agentPreview.building.percolating",
	"instanceAi.agentPreview.building.doodling"
];
/** Select a translation key for an AI activity label. */
function generateWhimsicalLabel() {
	return whimsicalLabels[Math.floor(Math.random() * whimsicalLabels.length)] ?? "instanceAi.agentPreview.building";
}
// src/features/agents/views/AgentSessionsListView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { key: 1 };
var _hoisted_2 = { "data-test-id": "agent-sessions-empty" };
var _hoisted_3 = { "data-test-id": "agent-sessions-empty-description" };
var MAX_GOLD_FILTER_PAGES = 20;
var AgentSessionsListView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentSessionsListView",
	props: {
		embedded: {
			type: Boolean,
			default: false
		},
		projectId: { default: void 0 },
		agentId: { default: void 0 },
		manageStoreLifecycle: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const sessionFilterFields = [
			["status", "status"],
			["origin", "origin"],
			["startDate", "start_date"],
			["endDate", "end_date"]
		];
		const props = __props;
		const openAgentPreview = inject(OPEN_AGENT_PREVIEW_KEY, void 0);
		const i18n = useI18n();
		const threadTitleOf = useThreadTitle();
		const route = useRoute();
		const router = useRouter();
		const toast = useToast();
		const clipboard = useClipboard();
		const { openAgentConfirmationModal } = useAgentConfirmationModal();
		const sessionsStore = useAgentSessionsStore();
		const agentTelemetry = useAgentTelemetry();
		const sessionAssistant = inject(AGENT_SESSION_ASSISTANT_KEY, void 0);
		const fixingThreadId = ref(null);
		const { onDocumentVisible } = useDocumentVisibility();
		let disposed = false;
		let managesStoreLifecycle = false;
		const projectId = computed(() => props.projectId ?? route.params.projectId);
		const agentId = computed(() => props.agentId ?? route.params.agentId);
		const { canStop, stoppingSessionIds, stop: stopSession } = useAgentSessionStop(projectId, agentId);
		const goldCasesStore = useAgentGoldCasesStore();
		const isComparisonFlagEnabled = useAgentsModelComparisonFlag();
		const { canUpdate, canExecute } = useAgentPermissions(projectId);
		const uiStore = useUIStore();
		const comparisonEnabled = computed(() => isComparisonFlagEnabled.value && canExecute.value);
		const goldCaseEnabled = computed(() => isComparisonFlagEnabled.value && canUpdate.value);
		watch([
			projectId,
			agentId,
			goldCaseEnabled
		], async ([targetProjectId, targetAgentId, enabled]) => {
			if (!enabled || !targetProjectId || !targetAgentId) return;
			try {
				await goldCasesStore.load(targetProjectId, targetAgentId);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.goldCase.loadError.title"));
			}
		}, { immediate: true });
		const goldOnly = ref(false);
		const goldCaseCount = computed(() => goldCasesStore.goldCases.length);
		const visibleThreads = computed(() => goldOnly.value ? sessionsStore.threads.filter((thread) => goldCasesStore.stateFor(thread.id) === "gold") : sessionsStore.threads);
		async function loadRemainingGoldCases() {
			for (let page = 0; page < MAX_GOLD_FILTER_PAGES; page++) {
				if (!goldOnly.value || !sessionsStore.nextCursor || visibleThreads.value.length >= goldCaseCount.value) return;
				try {
					await sessionsStore.loadMore(projectId.value, agentId.value);
				} catch (error) {
					toast.showError(error, i18n.baseText("agentSessions.showError.load"));
					return;
				}
			}
		}
		function toggleGoldOnly() {
			goldOnly.value = !goldOnly.value;
			if (goldOnly.value) loadRemainingGoldCases();
		}
		function openCompareModal() {
			uiStore.openModalWithData({
				name: AGENT_MODEL_COMPARISON_MODAL_KEY,
				data: {
					projectId: projectId.value,
					agentId: agentId.value
				}
			});
		}
		function openComparisons() {
			router.push({
				name: AGENT_MODEL_COMPARISON_LIST_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value
				}
			});
		}
		function canMarkGoldCase(thread) {
			return thread.status !== "error";
		}
		async function onToggleGoldCase(thread) {
			const next = goldCasesStore.stateFor(thread.id) === "gold" ? "rejected" : "gold";
			try {
				await goldCasesStore.setState(projectId.value, agentId.value, thread.id, next);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.goldCase.error.title"));
			}
		}
		const { flags: attentionFlags, flaggedSessionIds, count: flaggedSessionCount, dismiss: dismissFlags } = useAgentAttentionFlags(projectId, agentId);
		const hasActiveFilters = computed(() => {
			const { status, origin, startDate, endDate, sessionIds } = sessionsStore.filters;
			return status !== "all" || origin !== "all" || Boolean(startDate) || Boolean(endDate) || sessionIds !== void 0;
		});
		const emptyMessageKey = computed(() => {
			if (goldOnly.value) return "agentSessions.goldCase.filter.empty";
			return hasActiveFilters.value ? "agentSessions.emptyWithFilters" : "agentSessions.empty";
		});
		/** AgentBuilderView provides the Assistant. It is available when Instance AI is ready. */
		const hasAssistantEnabled = computed(() => sessionAssistant?.isAvailable.value ?? false);
		const sentFlagIds = ref(/* @__PURE__ */ new Set());
		const unsentFlags = computed(() => attentionFlags.value.filter(({ id }) => !sentFlagIds.value.has(id)));
		const hasSentToAssistant = computed(() => unsentFlags.value.length === 0);
		watch([projectId, agentId], () => {
			sentFlagIds.value = /* @__PURE__ */ new Set();
		});
		const FLAG_CARD_ACTION = {
			viewSessions: "viewSessions",
			dismiss: "dismiss"
		};
		const flagCardActions = computed(() => [{
			id: FLAG_CARD_ACTION.viewSessions,
			label: i18n.baseText("agentSessions.flagCard.viewSessions"),
			icon: {
				type: "icon",
				value: "eye"
			},
			iconSize: "medium"
		}, {
			id: FLAG_CARD_ACTION.dismiss,
			label: i18n.baseText("agentSessions.flagCard.dismiss"),
			icon: {
				type: "icon",
				value: "circle-x"
			},
			iconSize: "medium"
		}]);
		async function onFlagCardAction(actionId) {
			if (actionId === FLAG_CARD_ACTION.viewSessions) {
				await onFiltersChange({
					...sessionsStore.filters,
					sessionIds: [...flaggedSessionIds.value]
				});
				return;
			}
			if (actionId !== FLAG_CARD_ACTION.dismiss) return;
			try {
				await dismissFlags([...attentionFlags.value]);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.flagCard.showError.dismiss"));
			}
		}
		/**
		* Hand unsent flagged sessions to the Assistant. The first session fills the
		* context chip. The Assistant reads each session in `threadIds` with `agent-context`,
		* finds the shared root cause, and fixes the agent.
		* One hand-off carries at most AGENT_PREVIEW_HANDOFF_MAX_SESSIONS sessions.
		* Keep the flags until the user dismisses them.
		*/
		async function sendFlaggedSessionsToAssistant() {
			if (!sessionAssistant || !hasAssistantEnabled.value || hasSentToAssistant.value) return;
			const sentFlags = unsentFlags.value.slice(0, 50);
			const sentIds = sentFlagIds.value;
			const threadIds = [...new Set(sentFlags.map(({ sessionId }) => sessionId))];
			const [firstThreadId] = threadIds;
			if (!firstThreadId) return;
			const firstThread = sessionsStore.threads.find(({ id }) => id === firstThreadId);
			try {
				if (!await sessionAssistant.handoff({
					projectId: projectId.value,
					agentId: agentId.value,
					threadId: firstThreadId,
					threadIds,
					agentName: firstThread?.agentName,
					initialDraft: {
						text: i18n.baseText("agentSessions.flagCard.fixPrompt", {
							adjustToNumber: threadIds.length,
							interpolate: { count: String(threadIds.length) }
						}),
						prefillType: "handoff_agent_change_request"
					}
				})) return;
				for (const { id } of sentFlags) sentIds.add(id);
			} catch (error) {
				toast.showError(error, i18n.baseText("instanceAi.handoff.openFailed.title"));
			}
		}
		/** Keep each label until its session leaves reasoning. Polls must not replace it. */
		const reasoningLabels = ref(/* @__PURE__ */ new Map());
		watch(() => sessionsStore.threads.flatMap((thread) => thread.status === "running" && thread.latestActivity?.type === "reasoning" ? [thread.id] : []), (threadIds) => {
			const labels = /* @__PURE__ */ new Map();
			for (const threadId of threadIds) labels.set(threadId, reasoningLabels.value.get(threadId) ?? generateWhimsicalLabel());
			reasoningLabels.value = labels;
		}, { immediate: true });
		function byCreatedAt(a, b) {
			return a.createdAt.localeCompare(b.createdAt);
		}
		/**
		* Groups sub-agent sessions under their parent session and flattens the result in display order.
		* A session whose parent is not in the list (other agent, other page, filtered out) stays a root.
		* Roots keep the store order. Children sort by start time.
		*/
		function buildSessionTree(threads) {
			const ids = new Set(threads.map((thread) => thread.id));
			const childrenByParent = /* @__PURE__ */ new Map();
			const roots = [];
			for (const thread of threads) {
				const parentId = thread.parentThreadId;
				if (parentId && parentId !== thread.id && ids.has(parentId)) {
					const siblings = childrenByParent.get(parentId) ?? [];
					siblings.push(thread);
					childrenByParent.set(parentId, siblings);
				} else roots.push(thread);
			}
			const rows = [];
			const visited = /* @__PURE__ */ new Set();
			function visit(thread, depth, isLast, guides) {
				/** Protects against a parent cycle in bad data. */
				if (visited.has(thread.id)) return;
				visited.add(thread.id);
				const children = (childrenByParent.get(thread.id) ?? []).sort(byCreatedAt);
				rows.push({
					thread,
					depth,
					isLast,
					hasChildren: children.length > 0,
					guides
				});
				/** Roots do not draw a rail, so only levels deeper than 1 add a guide. */
				const childGuides = depth === 0 ? [] : [...guides, !isLast];
				children.forEach((child, index) => {
					visit(child, depth + 1, index === children.length - 1, childGuides);
				});
			}
			roots.forEach((root) => visit(root, 0, true, []));
			/** Sessions in a parent cycle are never reached from a root, so show them as roots. */
			for (const thread of threads) if (!visited.has(thread.id)) visit(thread, 0, true, []);
			return rows;
		}
		const sessionRows = computed(() => buildSessionTree(visibleThreads.value));
		function onVisibilityChange() {
			/** Refresh after a hidden tab becomes visible. Keep the loaded pages. */
			if (disposed || !managesStoreLifecycle || !sessionsStore.autoRefresh) return;
			if (!projectId.value || !agentId.value) return;
			sessionsStore.refreshThreads(projectId.value, agentId.value);
		}
		onDocumentVisible(onVisibilityChange);
		onMounted(async () => {
			if (!props.manageStoreLifecycle) return;
			managesStoreLifecycle = true;
			if (projectId.value && agentId.value) try {
				await sessionsStore.fetchThreads(projectId.value, agentId.value);
				if (disposed) return;
				sessionsStore.startAutoRefresh();
			} catch (error) {
				if (disposed) return;
				toast.showError(error, i18n.baseText("agentSessions.showError.load"));
			}
		});
		onBeforeUnmount(() => {
			disposed = true;
			if (!managesStoreLifecycle) return;
			sessionsStore.stopAutoRefresh();
		});
		async function fixWithAssistant(thread) {
			if (!sessionAssistant?.isAvailable.value || fixingThreadId.value || thread.status !== "error") return;
			fixingThreadId.value = thread.id;
			try {
				const failure = thread.failureSummary?.latest;
				await sessionAssistant.handoff({
					projectId: thread.projectId,
					agentId: thread.agentId,
					threadId: thread.id,
					agentName: thread.agentName,
					sessionTitle: threadTitleOf(thread),
					executionId: failure?.executionId,
					initialDraft: {
						text: buildAgentSessionFixWithAssistantPrompt(failure?.message || i18n.baseText("agentSessions.status.error"), i18n),
						prefillType: "handoff_agent_change_request"
					}
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("instanceAi.handoff.openFailed.title"));
			} finally {
				fixingThreadId.value = null;
			}
		}
		/** Only Test and Assistant sessions of this agent can continue when preview can open. */
		function canOpenInPreview(thread) {
			return Boolean(openAgentPreview?.canOpen.value) && thread.canContinueInPreview && thread.agentId === agentId.value;
		}
		function canFixWithAssistant(thread) {
			return hasAssistantEnabled.value && thread.status === "error";
		}
		async function copySessionId(thread) {
			try {
				await clipboard.copy(thread.id);
				toast.showMessage({
					title: i18n.baseText("generic.copiedToClipboard"),
					type: "success"
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("generic.error"));
			}
		}
		function rowActions(thread) {
			const actions = [];
			if (thread.status === "running" && canStop.value) actions.push({
				id: "stop",
				label: i18n.baseText("agentSessions.stop"),
				icon: {
					type: "icon",
					value: "square"
				},
				iconSize: "medium",
				destructive: true,
				disabled: stoppingSessionIds.value.has(thread.id)
			});
			if (thread.parentThreadId && thread.parentAgentId) actions.push({
				id: "goToParentRun",
				label: i18n.baseText("agentSessions.goToParentRun"),
				icon: {
					type: "icon",
					value: "arrow-up-right"
				},
				iconSize: "medium"
			});
			if (canOpenInPreview(thread)) actions.push({
				id: "openSession",
				label: i18n.baseText("agentSessions.openSession"),
				icon: {
					type: "icon",
					value: "message-circle"
				},
				iconSize: "medium",
				divided: actions.length > 0
			});
			actions.push({
				id: "copyId",
				label: i18n.baseText("agentSessions.copyId"),
				icon: {
					type: "icon",
					value: "copy"
				},
				iconSize: "medium"
			});
			if (canFixWithAssistant(thread)) actions.push({
				id: "fixWithAssistant",
				label: i18n.baseText("agentSessions.fixWithAssistant"),
				icon: {
					type: "icon",
					value: "sparkles"
				},
				iconSize: "medium",
				disabled: fixingThreadId.value !== null,
				divided: true
			});
			actions.push({
				id: "delete",
				label: i18n.baseText("generic.delete"),
				icon: {
					type: "icon",
					value: "trash-2"
				},
				iconSize: "medium",
				divided: true
			});
			return actions;
		}
		async function onAction(actionId, thread) {
			if (actionId === "stop") {
				if (thread.status !== "running") return;
				const targetProjectId = projectId.value;
				const targetAgentId = agentId.value;
				if (await stopSession(thread.id, thread.agentId)) await sessionsStore.refreshThreads(targetProjectId, targetAgentId);
				return;
			}
			if (actionId === "goToParentRun") {
				if (!thread.parentAgentId || !thread.parentThreadId) return;
				router.push({
					name: AGENT_SESSION_DETAIL_VIEW,
					params: {
						projectId: projectId.value,
						agentId: thread.parentAgentId,
						threadId: thread.parentThreadId
					}
				});
				return;
			}
			if (actionId === "openSession") {
				if (canOpenInPreview(thread)) await openAgentPreview?.open(thread.id);
				return;
			}
			if (actionId === "copyId") {
				await copySessionId(thread);
				return;
			}
			if (actionId === "fixWithAssistant") {
				await fixWithAssistant(thread);
				return;
			}
			if (actionId !== "delete") return;
			const targetProjectId = projectId.value;
			const targetAgentId = agentId.value;
			if (await openAgentConfirmationModal({
				title: i18n.baseText("agentSessions.deleteConfirm.headline"),
				description: i18n.baseText("agentSessions.deleteConfirm.message"),
				isDestructive: true,
				confirmButtonText: i18n.baseText("agentSessions.deleteConfirm.confirmButtonText"),
				cancelButtonText: i18n.baseText("generic.cancel")
			}) !== "confirm") return;
			try {
				await sessionsStore.deleteThread(targetProjectId, thread.agentId, thread.id);
				await sessionsStore.refreshThreads(targetProjectId, targetAgentId);
				toast.showMessage({
					title: i18n.baseText("agentSessions.showMessage.deleted"),
					type: "success"
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.showError.delete"));
			}
		}
		async function loadMore() {
			try {
				await sessionsStore.loadMore(projectId.value, agentId.value);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.showError.load"));
			}
		}
		function onAutoRefreshChange(enabled) {
			if (enabled) sessionsStore.startAutoRefresh();
			else sessionsStore.stopAutoRefresh();
		}
		async function onFiltersChange(value) {
			const filterNames = sessionFilterFields.filter(([field]) => JSON.stringify(sessionsStore.filters[field]) !== JSON.stringify(value[field])).map(([, name]) => name);
			if (filterNames.length > 0) agentTelemetry.trackAppliedSessionFilter({
				agentId: agentId.value,
				filterNames
			});
			try {
				await sessionsStore.setFilters(projectId.value, agentId.value, value);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.showError.load"));
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.wrapper, {
				[_ctx.$style.embedded]: props.embedded,
				[_ctx.$style.standalone]: !props.embedded
			}]) }, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.filters) }, [createVNode(unref(N8nSwitch_default), {
					modelValue: unref(sessionsStore).autoRefresh,
					"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => unref(sessionsStore).autoRefresh = $event), onAutoRefreshChange],
					"data-test-id": "agent-sessions-auto-refresh-switch",
					label: unref(i18n).baseText("executionsList.autoRefresh")
				}, null, 8, ["modelValue", "label"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [
					goldCaseEnabled.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: goldOnly.value ? "outline" : "ghost",
						size: "small",
						class: normalizeClass({ [_ctx.$style.goldFilterActive]: goldOnly.value }),
						"aria-pressed": goldOnly.value,
						"data-test-id": "agent-sessions-gold-filter",
						onClick: toggleGoldOnly
					}, {
						default: withCtx(() => [
							createVNode(AgentGoldMedalIcon_default, { filled: goldOnly.value }, null, 8, ["filled"]),
							createTextVNode(" " + toDisplayString(unref(i18n).baseText("agentSessions.goldCase.filter.label")) + " ", 1),
							createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(goldCaseCount.value), 1)]),
								_: 1
							})
						]),
						_: 1
					}, 8, [
						"variant",
						"class",
						"aria-pressed"
					])) : createCommentVNode("", true),
					comparisonEnabled.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "small",
						"data-test-id": "agent-comparisons-link",
						onClick: openComparisons
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.pastComparisons")), 1)]),
						_: 1
					}), createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						"data-test-id": "agent-compare-models",
						onClick: openCompareModal
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.compareButton")), 1)]),
						_: 1
					})], 64)) : createCommentVNode("", true),
					createVNode(AgentSessionsFilter_default, {
						"model-value": unref(sessionsStore).filters,
						onFilterChanged: onFiltersChange
					}, null, 8, ["model-value"])
				], 2)], 2),
				createVNode(AgentSessionFlagCard_default, {
					count: unref(flaggedSessionCount),
					actions: flagCardActions.value,
					"has-assistant-enabled": hasAssistantEnabled.value,
					"has-sent-to-assistant": hasSentToAssistant.value,
					onFixError: sendFlaggedSessionsToAssistant,
					onAction: onFlagCardAction
				}, null, 8, [
					"count",
					"actions",
					"has-assistant-enabled",
					"has-sent-to-assistant"
				]),
				createBaseVNode("ul", { class: normalizeClass(_ctx.$style.listContainer) }, [
					unref(sessionsStore).loading && !unref(sessionsStore).threads.length ? (openBlock(), createBlock(AgentSessionListItemSkeleton_default, { key: 0 })) : createCommentVNode("", true),
					!visibleThreads.value.length && !unref(sessionsStore).loading ? (openBlock(), createElementBlock("li", _hoisted_1, [createVNode(unref(N8nEmptyState_default), {
						class: normalizeClass(_ctx.$style.emptyState),
						icon: {
							type: "icon",
							value: "bot"
						},
						"hide-border": true
					}, createSlots({
						heading: withCtx(() => [createBaseVNode("span", _hoisted_2, toDisplayString(unref(i18n).baseText(emptyMessageKey.value)), 1)]),
						_: 2
					}, [!hasActiveFilters.value && !goldOnly.value && unref(openAgentPreview) ? {
						name: "additionalContent",
						fn: withCtx(() => [createVNode(AgentTestButton_default, {
							variant: "solid",
							"is-runnable": unref(openAgentPreview).isRunnable.value,
							"validation-issues": unref(openAgentPreview).validationIssues.value,
							onOpenPreview: _cache[1] || (_cache[1] = ($event) => unref(openAgentPreview).open())
						}, null, 8, ["is-runnable", "validation-issues"])]),
						key: "0"
					} : void 0, !hasActiveFilters.value && !goldOnly.value ? {
						name: "description",
						fn: withCtx(() => [createBaseVNode("span", _hoisted_3, toDisplayString(unref(i18n).baseText("agentSessions.emptyDescription")), 1)]),
						key: "1"
					} : void 0]), 1032, ["class"])])) : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(sessionRows.value, (row) => {
						return openBlock(), createBlock(AgentSessionListItem_default, {
							key: row.thread.id,
							row,
							"project-id": projectId.value,
							"agent-id": row.thread.agentId,
							actions: rowActions(row.thread),
							"reasoning-label": reasoningLabels.value.get(row.thread.id),
							"gold-case-state": goldCaseEnabled.value && canMarkGoldCase(row.thread) ? unref(goldCasesStore).stateFor(row.thread.id) : void 0,
							onAction: ($event) => onAction($event, row.thread),
							onToggleGoldCase: ($event) => onToggleGoldCase(row.thread)
						}, null, 8, [
							"row",
							"project-id",
							"agent-id",
							"actions",
							"reasoning-label",
							"gold-case-state",
							"onAction",
							"onToggleGoldCase"
						]);
					}), 128)),
					unref(sessionsStore).nextCursor ? (openBlock(), createElementBlock("li", {
						key: 3,
						class: normalizeClass(_ctx.$style.loadMore)
					}, [createVNode(unref(N8nButton_default), {
						icon: "refresh-cw",
						variant: "ghost",
						title: unref(i18n).baseText("agentSessions.loadMore"),
						label: unref(i18n).baseText("agentSessions.loadMore"),
						loading: unref(sessionsStore).loading,
						"data-test-id": "agent-sessions-load-more",
						onClick: loadMore
					}, null, 8, [
						"title",
						"label",
						"loading"
					])], 2)) : createCommentVNode("", true)
				], 2)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_sr8x2_1",
	embedded: "_embedded_sr8x2_15",
	standalone: "_standalone_sr8x2_21",
	goldFilterActive: "_goldFilterActive_sr8x2_28",
	listContainer: "_listContainer_sr8x2_32",
	filters: "_filters_sr8x2_46",
	toolbar: "_toolbar_sr8x2_54",
	emptyState: "_emptyState_sr8x2_61",
	loadMore: "_loadMore_sr8x2_71"
} }]]);
export { generateWhimsicalLabel as n, useAgentAttentionFlags as r, AgentSessionsListView_default as t };
