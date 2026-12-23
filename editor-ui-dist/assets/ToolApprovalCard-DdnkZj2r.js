import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Ku as useDocumentVisibility, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Vp as toDisplayString, Wf as watch, Yo as require_lib, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, pp as toValue, rf as createBaseVNode, rp as onScopeDispose, sf as createSlots, uf as createVNode, vf as inject } from "./vendor-DVQduz7e.js";
import { $r as useAiGatewayTopUp, Bc as resumeAgentBackgroundJob, Gc as stopAgentBackgroundJobs, IL as N8nInputNumber_default, LN as nodeNameToToolName, ND as useRootStore, Rd as usePushConnectionStore, TR as ApprovalCard_default, Vs as getAgentBackgroundJobs, dh as useNodeTypesStore, dp as NodeIcon_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, lz as N8nButton_default, sz as N8nText_default, uD as TIME, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { i as useProjectAgentsList } from "./useProjectAgentsList-DcgMXzwF.js";
import { a as guardrailStopType, i as guardrailStopLabelKey } from "./background-job-labels-COz3HIBC.js";
import { a as AGENT_SUB_AGENT_NAMES_KEY } from "./tool-output-files-7bRSUZGj.js";
import { n as useApprovalCardLabels, t as ApprovalAskReason_default } from "./ApprovalAskReason-BNIAvYJI.js";
// src/features/agents/utils/budget-config.ts
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var ALERT_STEP = 10;
var ALERT_MIN = 10;
var ALERT_MAX = 100;
var ALERT_DEFAULT = 80;
/** Maps a saved percent onto the slider steps of 10. */
function snapAlertPercent(value) {
	if (!Number.isFinite(value)) return ALERT_DEFAULT;
	const stepped = Math.round(value / ALERT_STEP) * ALERT_STEP;
	return Math.min(ALERT_MAX, Math.max(ALERT_MIN, stepped));
}
function formatBudgetUsd(amount) {
	const hasCents = Math.round(amount * 100) % 100 !== 0;
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: hasCents ? 2 : 0,
		maximumFractionDigits: 2
	}).format(amount);
}
/** A budget must be greater than 0. Empty, 0, and negative amounts are unset. */
function parseBudgetAmount(value) {
	if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return void 0;
	return value;
}
function buildBudget(monthly, session, alert) {
	const enabled = monthly !== void 0 || session !== void 0;
	const budget = { enabled };
	if (monthly !== void 0) budget.monthlyBudgetUsd = monthly;
	if (session !== void 0) budget.sessionCostCapUsd = session;
	if (enabled && monthly !== void 0 && alert.enabled) budget.alertThresholdPercent = snapAlertPercent(alert.percent);
	return budget;
}
function withBudget(config, budget) {
	return { config: {
		...config?.config,
		guardrails: {
			...config?.config?.guardrails,
			budget
		}
	} };
}
function monthlyBudgetSave(config, monthlyInput, alert) {
	const current = config?.config?.guardrails?.budget;
	return withBudget(config, buildBudget(parseBudgetAmount(monthlyInput), parseBudgetAmount(current?.sessionCostCapUsd), alert));
}
function sessionCapSave(config, sessionInput) {
	const current = config?.config?.guardrails?.budget;
	return withBudget(config, buildBudget(parseBudgetAmount(current?.monthlyBudgetUsd), parseBudgetAmount(sessionInput), {
		enabled: current?.alertThresholdPercent !== void 0,
		percent: current?.alertThresholdPercent ?? ALERT_DEFAULT
	}));
}
/**
* Writes one raised cap and keeps the other saved amounts. Increase-only:
* rejects an empty or negative amount, and one at or below the current cap —
* saving it would lift the stop only for the next run to stop again.
*/
function increasedBudgetConfig(config, field, amount) {
	const next = parseBudgetAmount(amount);
	if (next === void 0) return void 0;
	const current = config?.config?.guardrails?.budget;
	const currentValue = current?.[field];
	if (currentValue !== void 0 && next <= currentValue) return void 0;
	const monthly = field === "monthlyBudgetUsd" ? next : current?.monthlyBudgetUsd;
	const session = field === "sessionCostCapUsd" ? next : current?.sessionCostCapUsd;
	return withBudget(config, buildBudget(parseBudgetAmount(monthly), parseBudgetAmount(session), {
		enabled: current?.alertThresholdPercent !== void 0,
		percent: current?.alertThresholdPercent ?? ALERT_DEFAULT
	}));
}
/**
* Caps whose raise or removal lifts a budget stop. A lowered or unchanged cap
* keeps the stop: the next run would stop against it again.
*/
function raisedBudgetCaps(before, after) {
	const raised = [];
	for (const field of ["monthlyBudgetUsd", "sessionCostCapUsd"]) {
		const prev = before?.[field];
		const next = after?.[field];
		if (next === void 0 ? prev !== void 0 : prev !== void 0 && next > prev) raised.push(field);
	}
	return raised;
}
function isBudgetStopCode(code) {
	return code === "budget.monthly" || code === "budget.session" || code === "budget.credits";
}
/** Notice codes a persisted change to one cap resolves. The alert rides with the monthly cap. */
function budgetNoticeCodesForField(field) {
	return field === "sessionCostCapUsd" ? ["budget.session"] : ["budget.monthly", "budget.alert"];
}
// src/features/agents/composables/useAgentExecutionUpdates.ts
init_reactivity_esm_bundler();
/**
* Refresh saved execution data after a push. Apply live usage in
* `onInvalidate` before the refresh.
*
* Connects the shared push client but never disconnects it — the editor has one
* connection, and tearing it down here would cut off everything else on it.
*/
function useAgentExecutionUpdates(target, onUpdate, onInvalidate) {
	const pushStore = usePushConnectionStore();
	function matches(event) {
		if (event.type !== "agentExecutionUpdated") return false;
		if (event.data.projectId !== target.projectId.value) return false;
		if (event.data.agentId !== target.agentId.value) return false;
		const threadId = target.threadId?.value;
		return !threadId || event.data.threadId === threadId;
	}
	let inFlight;
	let queued = false;
	let disposed = false;
	function run() {
		if (disposed) return;
		if (inFlight) {
			queued = true;
			return;
		}
		inFlight = Promise.resolve().then(async () => {
			if (!disposed) await onUpdate();
		}).catch(() => {}).finally(() => {
			inFlight = void 0;
			if (queued) {
				queued = false;
				run();
			}
		});
	}
	const removeListener = pushStore.addEventListener((event) => {
		if (matches(event)) {
			onInvalidate?.(event.data);
			run();
		}
	});
	pushStore.pushConnect();
	onScopeDispose(() => {
		disposed = true;
		removeListener();
	});
	return run;
}
// src/features/agents/composables/useSubAgentNames.ts
init_runtime_core_esm_bundler();
function useSubAgentNames(projectId, isNeeded) {
	const provided = inject(AGENT_SUB_AGENT_NAMES_KEY, void 0);
	if (provided) return { subAgentNameById: provided };
	const { list, ensureLoaded } = useProjectAgentsList(projectId);
	const subAgentNameById = computed(() => {
		const map = /* @__PURE__ */ new Map();
		for (const agent of list.value ?? []) map.set(agent.id, agent.name);
		return map;
	});
	watch([isNeeded, projectId], ([needed, id]) => {
		if (needed && id) ensureLoaded().catch(() => {});
	}, { immediate: true });
	return { subAgentNameById };
}
// src/features/agents/components/AgentChatGuardrailStopCallout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AgentChatGuardrailStopCallout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatGuardrailStopCallout",
	props: { stop: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const label = computed(() => i18n.baseText(guardrailStopLabelKey(props.stop), { interpolate: { type: i18n.baseText(guardrailStopType(props.stop)) } }));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: "info",
				icon: "crosshair",
				class: normalizeClass(_ctx.$style.blue),
				"data-test-id": "agent-chat-guardrail-stop-callout"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(label.value), 1)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": { blue: "_blue_as5dk_4" } }]]);
// src/features/ai/shared/components/ChatMarkdown/chatLinkSafety.ts
/** The sanitizer keeps these, but the browser cannot open them from a chat page. */
var UNREACHABLE_HREF = /^(\.\.?\/|data:)/;
/** Case-sensitive, as the `ChatMarkdown` rewrite that resolves these links. */
var RESOURCE_HREF = /^n8n-resource:\/\//;
function isWorkingHref(href, keepResourceLinks) {
	if (keepResourceLinks && RESOURCE_HREF.test(href)) return true;
	return (0, import_lib.safeAttrValue)("a", "href", href, import_lib.cssFilter) !== "" && !UNREACHABLE_HREF.test(href);
}
function unwrapBrokenLinks(children, keepResourceLinks) {
	let keepLink = true;
	return children.filter((token) => {
		if (token.type === "link_open") keepLink = isWorkingHref(String(token.attrGet("href")), keepResourceLinks);
		if (token.type === "link_open" || token.type === "link_close") return keepLink;
		return true;
	});
}
/**
* Models write file names such as `refund-policy.md`. Fuzzy linkify reads them
* as web domains, and a relative link to a file has no page to open.
*/
function createChatLinkSafetyPlugin({ keepResourceLinks = false } = {}) {
	return (md) => {
		md.linkify.set({ fuzzyLink: false });
		md.core.ruler.push("chat_unwrap_broken_links", (state) => {
			for (const token of state.tokens) if (token.children) token.children = unwrapBrokenLinks(token.children, keepResourceLinks);
		});
	};
}
// src/features/agents/components/AgentBudgetNoticeCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentBudgetNoticeCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentBudgetNoticeCard",
	props: {
		code: {},
		canIncrease: {
			type: Boolean,
			default: false
		},
		pending: {
			type: Boolean,
			default: false
		}
	},
	emits: ["increase"],
	setup(__props, { emit: __emit }) {
		const COPY = {
			"budget.monthly": {
				title: "agents.chat.budget.monthly.title",
				message: "agents.chat.budget.monthly.message",
				input: "agents.chat.budget.monthly.input",
				dismissed: "agents.chat.budget.monthly.dismissed"
			},
			"budget.session": {
				title: "agents.chat.budget.session.title",
				message: "agents.chat.budget.session.message",
				input: "agents.chat.budget.session.input",
				dismissed: "agents.chat.budget.session.dismissed"
			},
			"budget.alert": {
				title: "agents.chat.budget.alert.title",
				message: "agents.chat.budget.alert.message",
				input: "agents.chat.budget.alert.input",
				dismissed: "agents.chat.budget.alert.dismissed"
			},
			"budget.credits": {
				title: "agents.chat.budget.credits.title",
				message: "agents.chat.budget.credits.message",
				dismissed: "agents.chat.budget.credits.dismissed"
			}
		};
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { openTopUp } = useAiGatewayTopUp();
		const dismissed = ref(false);
		const amount = ref();
		const copy = computed(() => COPY[props.code]);
		const isCredits = computed(() => props.code === "budget.credits");
		const field = computed(() => props.code === "budget.session" ? "sessionCostCapUsd" : "monthlyBudgetUsd");
		function onAmount(value) {
			amount.value = parseBudgetAmount(value);
		}
		function increase() {
			const value = amount.value;
			if (value === void 0 || props.pending) return;
			emit("increase", {
				field: field.value,
				amount: value
			});
		}
		function topUp() {
			openTopUp({ source: "agent_budget_card" });
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.card),
				"data-testid": "agent-budget-notice-card"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [
					createVNode(unref(N8nText_default), {
						tag: "p",
						bold: "",
						class: normalizeClass(_ctx.$style.title),
						"data-testid": "agent-budget-notice-title"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(copy.value.title)), 1)]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(N8nText_default), {
						tag: "p",
						size: "small",
						class: normalizeClass(_ctx.$style.message)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(copy.value.message)), 1)]),
						_: 1
					}, 8, ["class"]),
					dismissed.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						"data-testid": "agent-budget-notice-dismissed"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(copy.value.dismissed)), 1)]),
						_: 1
					})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [__props.canIncrease && copy.value.input !== void 0 ? (openBlock(), createElementBlock("label", {
						key: 0,
						class: normalizeClass(_ctx.$style.amount)
					}, [createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(copy.value.input)), 1)]),
						_: 1
					}), createVNode(unref(N8nInputNumber_default), {
						"model-value": amount.value,
						min: 0,
						controls: false,
						disabled: __props.pending,
						"data-testid": "agent-budget-notice-amount",
						"onUpdate:modelValue": onAmount
					}, {
						prefix: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.budget.currencyPrefix")), 1)]),
						_: 1
					}, 8, ["model-value", "disabled"])], 2)) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "medium",
						disabled: __props.pending,
						"data-testid": "agent-budget-notice-not-now",
						onClick: _cache[0] || (_cache[0] = ($event) => dismissed.value = true)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.budget.notNow")), 1)]),
						_: 1
					}, 8, ["disabled"]), isCredits.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						size: "medium",
						"data-testid": "agent-budget-notice-top-up",
						onClick: topUp
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.budget.credits.topUp")), 1)]),
						_: 1
					})) : __props.canIncrease ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 1,
						size: "medium",
						loading: __props.pending,
						"data-testid": "agent-budget-notice-increase",
						onClick: increase
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.budget.increase")), 1)]),
						_: 1
					}, 8, ["loading"])) : createCommentVNode("", true)], 2)], 64))
				], 2)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_uq9pg_1",
	body: "_body_uq9pg_7",
	title: "_title_uq9pg_13",
	message: "_message_uq9pg_14",
	amount: "_amount_uq9pg_22",
	actions: "_actions_uq9pg_28"
} }]]);
// src/features/agents/composables/useAgentBackgroundJobs.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var MAX_RETRIES = 2;
function useAgentBackgroundJobs(target) {
	const rootStore = useRootStore();
	const pushStore = usePushConnectionStore();
	const visibility = useDocumentVisibility();
	const group = ref({ tasks: [] });
	const isStopping = ref(false);
	const jobs = computed(() => {
		const received = new Map(toValue(target.receivedJobs)?.map((job) => [job.id, job]));
		const current = group.value.tasks.map((job) => ({
			...job,
			status: received.get(job.id)?.status ?? job.status
		}));
		if (current.some((job) => job.status === "running" || job.status === "suspended")) return current;
		if (toValue(target.channel) !== "n8n-chat" && current.some((job) => job.status === "paused" || job.pauseRequested)) return current;
		return group.value.pendingTaskIds?.some((id) => !received.has(id)) ? current : [];
	});
	const active = computed(() => toValue(target.active) && visibility.value === "visible");
	let generation = 0;
	let disposed = false;
	let inFlight;
	let queued = false;
	let scheduled = false;
	let retries = 0;
	let retryTimer;
	function clearRetry() {
		clearTimeout(retryTimer);
		retryTimer = void 0;
	}
	async function fetchJobs() {
		scheduled = false;
		const projectId = toValue(target.projectId);
		const agentId = toValue(target.agentId);
		const threadId = toValue(target.threadId);
		if (disposed || !active.value || !threadId) return;
		if (inFlight || isStopping.value) {
			queued = true;
			return;
		}
		const requestGeneration = generation;
		const request = { generation: requestGeneration };
		inFlight = request;
		const isCurrent = () => !disposed && active.value && generation === requestGeneration && projectId === toValue(target.projectId) && agentId === toValue(target.agentId) && threadId === toValue(target.threadId);
		try {
			const result = await getAgentBackgroundJobs(rootStore.restApiContext, projectId, agentId, threadId, toValue(target.channel));
			if (isCurrent()) {
				group.value = {
					...result,
					tasks: [...result.tasks].sort((a, b) => a.startedAt.localeCompare(b.startedAt) || a.id.localeCompare(b.id))
				};
				retries = 0;
			}
		} catch {
			if (isCurrent() && !queued && retries < MAX_RETRIES) retryTimer = setTimeout(() => {
				retryTimer = void 0;
				scheduleRefresh();
			}, TIME.SECOND * 2 ** retries++);
		} finally {
			if (inFlight === request) {
				inFlight = void 0;
				if (queued) {
					queued = false;
					scheduleRefresh();
				}
			}
		}
	}
	function scheduleRefresh() {
		if (disposed || !active.value || scheduled) return;
		clearRetry();
		scheduled = true;
		Promise.resolve().then(fetchJobs);
	}
	function refresh() {
		retries = 0;
		scheduleRefresh();
	}
	async function respondToApproval(payload) {
		const threadId = toValue(target.threadId);
		if (!threadId) return;
		const requestGeneration = generation;
		try {
			await resumeAgentBackgroundJob(rootStore.restApiContext, toValue(target.projectId), toValue(target.agentId), threadId, payload, toValue(target.channel));
			if (generation === requestGeneration) {
				for (const job of group.value.tasks) if (job.approval?.runId === payload.runId && job.approval.toolCallId === payload.toolCallId) delete job.approval;
			}
		} finally {
			refresh();
		}
	}
	async function stopAll() {
		const threadId = toValue(target.threadId);
		if (!threadId || !active.value || isStopping.value) return;
		const requestGeneration = ++generation;
		isStopping.value = true;
		clearRetry();
		try {
			const result = await stopAgentBackgroundJobs(rootStore.restApiContext, toValue(target.projectId), toValue(target.agentId), threadId, toValue(target.channel));
			if (!disposed && generation === requestGeneration) group.value = result;
		} catch (error) {
			if (!disposed && generation === requestGeneration) throw error;
		} finally {
			if (generation === requestGeneration) isStopping.value = false;
			refresh();
		}
	}
	const removeListener = pushStore.addEventListener((event) => {
		if (event.type === "agentBackgroundTasksUpdated" && event.data.projectId === toValue(target.projectId) && event.data.agentId === toValue(target.agentId) && event.data.threadId === toValue(target.threadId)) refresh();
	});
	watch([
		() => toValue(target.projectId),
		() => toValue(target.agentId),
		() => toValue(target.threadId)
	], () => {
		generation++;
		isStopping.value = false;
		inFlight = void 0;
		queued = false;
		group.value = { tasks: [] };
		clearRetry();
		refresh();
	}, { flush: "sync" });
	watch(active, (enabled) => {
		generation++;
		isStopping.value = false;
		inFlight = void 0;
		queued = false;
		clearRetry();
		if (enabled) refresh();
	}, { immediate: true });
	watch(() => pushStore.isConnected, (connected) => {
		if (connected) refresh();
	});
	onScopeDispose(() => {
		disposed = true;
		clearRetry();
		removeListener();
	});
	return {
		jobs,
		allJobs: computed(() => group.value.tasks),
		respondToApproval,
		stopAll,
		isStopping
	};
}
// src/features/ai/shared/components/ToolApprovalCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ToolApprovalCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolApprovalCard",
	props: {
		input: {},
		taskTitle: {},
		agentName: {},
		tools: {},
		disabled: { type: Boolean },
		autoFocus: {
			type: Boolean,
			default: true
		},
		useKeyShortcuts: {
			type: Boolean,
			default: true
		}
	},
	emits: ["submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const defaultApprovalLabels = useApprovalCardLabels();
		const toolLabel = computed(() => props.input.displayName ?? props.input.toolName);
		const agentLabel = computed(() => props.agentName?.trim() || i18n.baseText("agentSessions.timeline.agent"));
		/** Set when the card asks to open a site in the cloud browser. */
		const browserHostname = computed(() => props.input.cloudBrowser?.kind === "cloud-browser-hostname" ? props.input.cloudBrowser.hostname : void 0);
		/** A hostname card asks only about the site, so it shows no tool args. */
		const approvalArgs = computed(() => browserHostname.value ? void 0 : props.input.args);
		const approvalTitle = computed(() => {
			const hostname = browserHostname.value;
			if (!hostname) return i18n.baseText("agents.chat.approval.description", { interpolate: { toolName: toolLabel.value } });
			const agentName = agentLabel.value;
			return props.taskTitle ? i18n.baseText("agents.chat.approval.openHostnameForTask", { interpolate: {
				agentName,
				hostname,
				task: props.taskTitle
			} }) : i18n.baseText("agents.chat.approval.openHostname", { interpolate: {
				agentName,
				hostname
			} });
		});
		const approvalLabels = computed(() => {
			const hostname = browserHostname.value;
			if (!hostname) return defaultApprovalLabels.value;
			return {
				...defaultApprovalLabels.value,
				alwaysAllow: i18n.baseText("agents.chat.approval.allowHostname", { interpolate: { hostname } })
			};
		});
		const nodeType = computed(() => {
			const tool = props.tools?.find((tool) => tool.type === "node" && nodeNameToToolName(tool.name) === props.input.toolName);
			if (tool?.type !== "node") return null;
			const nodeTypesStore = useNodeTypesStore();
			return nodeTypesStore.getNodeType(tool.node.nodeType, tool.node.nodeTypeVersion) ?? nodeTypesStore.communityNodeType(tool.node.nodeType)?.nodeDescription ?? null;
		});
		function submit(key) {
			if (props.disabled) return;
			if (key === "always-allow") {
				emit("submit", {
					approved: true,
					scope: "session"
				});
				return;
			}
			if (key === "allow-once" || key === "deny") emit("submit", { approved: key === "allow-once" });
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(ApprovalCard_default), {
				title: approvalTitle.value,
				labels: approvalLabels.value,
				description: __props.input.description,
				args: approvalArgs.value,
				"supports-session-approval": __props.input.supportsSessionApproval,
				disabled: __props.disabled,
				"auto-focus": __props.autoFocus,
				"use-key-shortcuts": __props.useKeyShortcuts,
				"data-testid": "agent-approval-card",
				onSelect: submit
			}, createSlots({
				title: withCtx(() => [browserHostname.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					step: "sm",
					class: normalizeClass(_ctx.$style.browserTitle)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(approvalTitle.value), 1)]),
					_: 1
				}, 8, ["class"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [__props.taskTitle ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					bold: "",
					step: "sm",
					class: normalizeClass(_ctx.$style.taskTitle),
					"data-testid": "agent-approval-task-title"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.chat.backgroundTasks.approvalFor", { interpolate: { title: __props.taskTitle } })), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true), createVNode(unref(N8nText_default), { step: "sm" }, {
					default: withCtx(() => [createVNode(unref(I18nT), {
						keypath: "agents.chat.approval.agentDescription",
						scope: "global"
					}, {
						agentName: withCtx(() => [createTextVNode(toDisplayString(agentLabel.value), 1)]),
						toolName: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.nameBadge) }, [nodeType.value ? (openBlock(), createBlock(NodeIcon_default, {
							key: 0,
							"node-type": nodeType.value,
							class: normalizeClass(_ctx.$style.toolIcon),
							"aria-hidden": "true"
						}, null, 8, ["node-type", "class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
							key: 1,
							icon: "wrench",
							class: normalizeClass(_ctx.$style.toolIcon),
							"aria-hidden": "true"
						}, null, 8, ["class"])), createBaseVNode("span", null, toDisplayString(toolLabel.value), 1)], 2)]),
						_: 1
					})]),
					_: 1
				})], 64))]),
				_: 2
			}, [__props.input.askReason ? {
				name: "description",
				fn: withCtx(() => [createVNode(ApprovalAskReason_default, {
					reason: __props.input.askReason,
					description: __props.input.description
				}, null, 8, ["reason", "description"])]),
				key: "0"
			} : void 0]), 1032, [
				"title",
				"labels",
				"description",
				"args",
				"supports-session-approval",
				"disabled",
				"auto-focus",
				"use-key-shortcuts"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	browserTitle: "_browserTitle_y5trl_1",
	taskTitle: "_taskTitle_y5trl_5",
	nameBadge: "_nameBadge_y5trl_11",
	toolIcon: "_toolIcon_y5trl_20"
} }]]);
export { AgentChatGuardrailStopCallout_default as a, budgetNoticeCodesForField as c, isBudgetStopCode as d, monthlyBudgetSave as f, snapAlertPercent as g, sessionCapSave as h, createChatLinkSafetyPlugin as i, formatBudgetUsd as l, raisedBudgetCaps as m, useAgentBackgroundJobs as n, useSubAgentNames as o, parseBudgetAmount as p, AgentBudgetNoticeCard_default as r, useAgentExecutionUpdates as s, ToolApprovalCard_default as t, increasedBudgetConfig as u };
