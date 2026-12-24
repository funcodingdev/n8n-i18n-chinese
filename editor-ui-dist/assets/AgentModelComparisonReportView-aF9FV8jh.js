import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wo as useRouter, Zf as getCurrentScope, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, rp as onScopeDispose, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, LR as N8nBadge_default, Vv as AGENT_MODEL_COMPARISON_LIST_VIEW, aR as TableBase_default, by as AGENT_SESSION_DETAIL_VIEW, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as PageViewLayout_default } from "./PageViewLayout-DU40n2rn.js";
import { t as useAgentComparisonsStore } from "./agentComparisons.store-DM86BusC.js";
import { a as formatSignedPercent, i as formatRate, n as formatCostUsd, o as formatTokens, r as formatLatency, t as deltaTone } from "./comparison-format-Y67sp7d2.js";
// src/features/agents/components/AgentModelComparisonCases.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = [
	"data-run-id",
	"data-result",
	"title"
];
var AgentModelComparisonCases_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModelComparisonCases",
	props: {
		cases: {},
		models: {}
	},
	emits: ["open-session"],
	setup(__props, { emit: __emit }) {
		/**
		* The cases of a comparison: one row for each case, one column for each model, one mark for each
		* repeat. A mark shows the verdict of the goal check, or the status of a run that has none. A run
		* that has a replayed session opens it.
		*/
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const RESULT_ICONS = {
			achieved: {
				icon: "circle-check",
				color: "success"
			},
			not_achieved: {
				icon: "circle-x",
				color: "danger"
			},
			inconclusive: {
				icon: "circle-help",
				color: "warning"
			},
			failed: {
				icon: "circle-alert",
				color: "danger"
			},
			queued: {
				icon: "circle-ellipsis",
				color: "text-light"
			},
			running: {
				icon: "circle-ellipsis",
				color: "text-light"
			},
			cancelled: {
				icon: "circle-minus",
				color: "text-light"
			}
		};
		const RESULT_LABEL_KEYS = {
			achieved: "agentComparison.result.achieved",
			not_achieved: "agentComparison.result.not_achieved",
			inconclusive: "agentComparison.result.inconclusive",
			failed: "agentComparison.result.failed",
			queued: "agentComparison.result.queued",
			running: "agentComparison.result.running",
			cancelled: "agentComparison.result.cancelled"
		};
		/** A completed run with no verdict is a run that the goal check did not grade. */
		function resultOf(run) {
			return run.status === "completed" ? run.verdict ?? "inconclusive" : run.status;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(TableBase_default), { class: normalizeClass(_ctx.$style.table) }, {
				default: withCtx(() => [createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.cases.case")), 1), (openBlock(true), createElementBlock(Fragment, null, renderList(props.models, (model) => {
					return openBlock(), createElementBlock("th", { key: model.modelKey }, toDisplayString(model.model), 1);
				}), 128))])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(props.cases, (row) => {
					return openBlock(), createElementBlock("tr", {
						key: row.originalThreadId,
						"data-test-id": "comparison-case-row"
					}, [createBaseVNode("td", { class: normalizeClass(_ctx.$style.title) }, toDisplayString(row.caseTitle || unref(i18n).baseText("agentComparison.cases.hiddenCase")), 3), (openBlock(true), createElementBlock(Fragment, null, renderList(props.models, (model) => {
						return openBlock(), createElementBlock("td", { key: model.modelKey }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.runs) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(row.byModel[model.modelKey] ?? [], (run) => {
							return openBlock(), createElementBlock("span", {
								key: run.runId,
								"data-test-id": "comparison-run",
								"data-run-id": run.runId,
								"data-result": resultOf(run),
								title: unref(i18n).baseText(RESULT_LABEL_KEYS[resultOf(run)])
							}, [run.sessionId ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 0,
								variant: "ghost",
								size: "xsmall",
								"icon-only": "",
								"aria-label": unref(i18n).baseText("agentComparison.cases.openReplay", { interpolate: {
									model: model.model,
									number: run.repeatIndex + 1
								} }),
								onClick: ($event) => emit("open-session", run.sessionId)
							}, {
								default: withCtx(() => [createVNode(unref(N8nIcon_default), {
									icon: RESULT_ICONS[resultOf(run)].icon,
									color: RESULT_ICONS[resultOf(run)].color
								}, null, 8, ["icon", "color"])]),
								_: 2
							}, 1032, ["aria-label", "onClick"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 1,
								icon: RESULT_ICONS[resultOf(run)].icon,
								color: RESULT_ICONS[resultOf(run)].color
							}, null, 8, ["icon", "color"]))], 8, _hoisted_1$2);
						}), 128))], 2)]);
					}), 128))]);
				}), 128))])]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	table: "_table_gv4c9_1",
	title: "_title_gv4c9_17",
	runs: "_runs_gv4c9_22"
} }]]);
// src/features/agents/components/AgentModelComparisonTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["data-model-key"];
var _hoisted_2 = { "data-test-id": "comparison-runs" };
var _hoisted_3 = { "data-test-id": "comparison-rate" };
var _hoisted_4 = ["data-tone"];
var _hoisted_5 = { "data-test-id": "comparison-cost" };
var _hoisted_6 = ["data-tone"];
var _hoisted_7 = { "data-test-id": "comparison-latency" };
var _hoisted_8 = ["data-tone"];
var _hoisted_9 = { "data-test-id": "comparison-tokens" };
var _hoisted_10 = { "data-test-id": "comparison-deviations" };
var AgentModelComparisonTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModelComparisonTable",
	props: { models: {} },
	setup(__props) {
		/**
		* The models of a comparison next to the baseline: how often each reached the goal, what a run cost,
		* how long it took, and how far it left the data of the baseline. A candidate shows its change from
		* the baseline. Every number says how many runs it covers.
		*/
		const props = __props;
		const i18n = useI18n();
		const roundOne = (value) => String(Math.round(value * 10) / 10);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(TableBase_default), { class: normalizeClass(_ctx.$style.table) }, {
				default: withCtx(() => [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.model")), 1),
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.runs")), 1),
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.goalAchieved")), 1),
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.cost")), 1),
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.latency")), 1),
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.tokens")), 1),
					createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("agentComparison.table.deviations")), 1)
				])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(props.models, (model) => {
					return openBlock(), createElementBlock("tr", {
						key: model.modelKey,
						"data-test-id": "comparison-row",
						"data-model-key": model.modelKey
					}, [
						createBaseVNode("td", { class: normalizeClass(_ctx.$style.modelCell) }, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(model.model), 1)]),
							_: 2
						}, 1024), model.isBaseline ? (openBlock(), createBlock(unref(N8nBadge_default), { key: 0 }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.baseline")), 1)]),
							_: 1
						})) : createCommentVNode("", true)], 2),
						createBaseVNode("td", _hoisted_2, toDisplayString(model.runs), 1),
						createBaseVNode("td", _hoisted_3, [
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.value) }, toDisplayString(model.achievedRate === null ? unref(i18n).baseText("agentComparison.unknown") : unref(formatRate)(model.achievedRate)), 3),
							model.delta ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass(_ctx.$style.delta),
								"data-tone": unref(deltaTone)("higherIsBetter", model.delta.achievedRate),
								"data-test-id": "comparison-delta-rate"
							}, toDisplayString(model.delta.achievedRate === null ? "" : unref(formatSignedPercent)(model.delta.achievedRate * 100)), 11, _hoisted_4)) : createCommentVNode("", true),
							createVNode(unref(N8nText_default), {
								size: "xsmall",
								color: "text-light",
								class: normalizeClass(_ctx.$style.note)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.table.counts", { interpolate: {
									achieved: model.achieved,
									notAchieved: model.notAchieved,
									inconclusive: model.inconclusive,
									failed: model.failed
								} })), 1)]),
								_: 2
							}, 1032, ["class"])
						]),
						createBaseVNode("td", _hoisted_5, [
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.value) }, toDisplayString(model.meanCostUsd === null ? unref(i18n).baseText("agentComparison.unknown") : unref(formatCostUsd)(model.meanCostUsd)), 3),
							model.delta ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass(_ctx.$style.delta),
								"data-tone": unref(deltaTone)("lowerIsBetter", model.delta.meanCostPercent),
								"data-test-id": "comparison-delta-cost"
							}, toDisplayString(model.delta.meanCostPercent === null ? "" : unref(formatSignedPercent)(model.delta.meanCostPercent)), 11, _hoisted_6)) : createCommentVNode("", true),
							model.costRuns < model.runs ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 1,
								size: "xsmall",
								color: "text-light",
								class: normalizeClass(_ctx.$style.note)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.table.costRuns", { interpolate: {
									count: model.costRuns,
									runs: model.runs
								} })), 1)]),
								_: 2
							}, 1032, ["class"])) : createCommentVNode("", true)
						]),
						createBaseVNode("td", _hoisted_7, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.value) }, toDisplayString(model.meanLatencyMs === null ? unref(i18n).baseText("agentComparison.unknown") : unref(formatLatency)(model.meanLatencyMs)), 3), model.delta ? (openBlock(), createElementBlock("span", {
							key: 0,
							class: normalizeClass(_ctx.$style.delta),
							"data-tone": unref(deltaTone)("lowerIsBetter", model.delta.meanLatencyPercent),
							"data-test-id": "comparison-delta-latency"
						}, toDisplayString(model.delta.meanLatencyPercent === null ? "" : unref(formatSignedPercent)(model.delta.meanLatencyPercent)), 11, _hoisted_8)) : createCommentVNode("", true)]),
						createBaseVNode("td", _hoisted_9, toDisplayString(model.meanTotalTokens === null ? unref(i18n).baseText("agentComparison.unknown") : unref(formatTokens)(model.meanTotalTokens)), 1),
						createBaseVNode("td", _hoisted_10, toDisplayString(model.meanDeviations === null ? unref(i18n).baseText("agentComparison.unknown") : roundOne(model.meanDeviations)), 1)
					], 8, _hoisted_1$1);
				}), 128))])]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	table: "_table_120as_1",
	modelCell: "_modelCell_120as_17",
	value: "_value_120as_24",
	delta: "_delta_120as_29",
	note: "_note_120as_43"
} }]]);
// src/features/agents/composables/useComparisonPolling.ts
init_reactivity_esm_bundler();
var FINAL_STATUSES = /* @__PURE__ */ new Set([
	"completed",
	"failed",
	"cancelled"
]);
/**
* Calls `fetch` at once and then every `intervalMs`, while the comparison has a status that is not
* final. One failed request does not end the polling. It ends with `stop`, with a final status, or
* when the scope of the component ends.
*/
function useComparisonPolling(fetch, intervalMs = 3e3) {
	const polling = ref(false);
	let timer;
	let generation = 0;
	function stop() {
		generation += 1;
		polling.value = false;
		if (timer !== void 0) clearTimeout(timer);
		timer = void 0;
	}
	async function tick(own) {
		let final = false;
		try {
			final = FINAL_STATUSES.has((await fetch()).status);
		} catch {}
		if (own !== generation) return;
		if (final) {
			stop();
			return;
		}
		timer = setTimeout(() => {
			tick(own);
		}, intervalMs);
	}
	function start() {
		if (polling.value) return;
		polling.value = true;
		generation += 1;
		tick(generation);
	}
	if (getCurrentScope()) onScopeDispose(stop);
	return {
		polling,
		start,
		stop
	};
}
// src/features/agents/views/AgentModelComparisonReportView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { "data-test-id": "comparison-status" };
var AgentModelComparisonReportView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModelComparisonReportView",
	setup(__props) {
		/**
		* The report of one model comparison. It polls while the comparison runs, so the numbers fill in as
		* the runs finish. Every number says how many runs it covers.
		*/
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const toast = useToast();
		const comparisonsStore = useAgentComparisonsStore();
		const projectId = computed(() => route.params.projectId);
		const agentId = computed(() => route.params.agentId);
		const comparisonId = computed(() => route.params.comparisonId);
		const report = computed(() => comparisonsStore.reports[comparisonId.value]);
		const isRunning = computed(() => report.value?.status === "queued" || report.value?.status === "running");
		const cancelling = ref(false);
		const STATUS_KEYS = {
			queued: "agentComparison.status.queued",
			running: "agentComparison.status.running",
			completed: "agentComparison.status.completed",
			failed: "agentComparison.status.failed",
			cancelled: "agentComparison.status.cancelled"
		};
		async function fetchReport() {
			try {
				return await comparisonsStore.load(projectId.value, agentId.value, comparisonId.value);
			} catch (error) {
				if (!report.value) toast.showError(error, i18n.baseText("agentComparison.report.loadError"));
				throw error;
			}
		}
		const polling = useComparisonPolling(fetchReport);
		onMounted(() => polling.start());
		async function onCancel() {
			cancelling.value = true;
			try {
				await comparisonsStore.cancel(projectId.value, agentId.value, comparisonId.value);
				await fetchReport();
			} catch (error) {
				toast.showError(error, i18n.baseText("agentComparison.report.cancelError"));
			} finally {
				cancelling.value = false;
			}
		}
		function goBack() {
			router.push({
				name: AGENT_MODEL_COMPARISON_LIST_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value
				}
			});
		}
		function openSession(threadId) {
			router.push({
				name: AGENT_SESSION_DETAIL_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value,
					threadId
				}
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.scroll) }, [createVNode(PageViewLayout_default, null, {
				header: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [
					createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "small",
						"data-test-id": "comparison-back",
						onClick: goBack
					}, {
						default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "arrow-left" }), createTextVNode(" " + toDisplayString(unref(i18n).baseText("agentComparison.pastComparisons")), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), {
						tag: "h2",
						size: "large",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.title")), 1)]),
						_: 1
					}),
					report.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						createBaseVNode("span", _hoisted_1, [createVNode(unref(N8nBadge_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(STATUS_KEYS[report.value.status])), 1)]),
							_: 1
						})]),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light",
							"data-test-id": "comparison-progress"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.progress", { interpolate: {
								finished: report.value.finishedRuns,
								total: report.value.totalRuns
							} })), 1)]),
							_: 1
						}),
						isRunning.value ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "outline",
							size: "small",
							loading: cancelling.value,
							"data-test-id": "comparison-cancel",
							onClick: onCancel
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.cancel")), 1)]),
							_: 1
						}, 8, ["loading"])) : createCommentVNode("", true)
					], 64)) : createCommentVNode("", true)
				], 2)]),
				default: withCtx(() => [report.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.body)
				}, [
					report.value.error ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						color: "danger",
						"data-test-id": "comparison-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.error", { interpolate: { message: report.value.error } })), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					report.value.skipped.length ? (openBlock(), createElementBlock("section", {
						key: 1,
						class: normalizeClass(_ctx.$style.section),
						"data-test-id": "comparison-skipped"
					}, [createVNode(unref(N8nText_default), { bold: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.skipped")), 1)]),
						_: 1
					}), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.skipped) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(report.value.skipped, (skipped) => {
						return openBlock(), createElementBlock("li", {
							key: skipped.goldCaseId,
							"data-test-id": "comparison-skipped-case"
						}, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(skipped.caseTitle ? unref(i18n).baseText("agentComparison.report.skippedCase", { interpolate: {
								title: skipped.caseTitle,
								reason: skipped.reason
							} }) : skipped.reason), 1)]),
							_: 2
						}, 1024)]);
					}), 128))], 2)], 2)) : createCommentVNode("", true),
					createBaseVNode("section", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nText_default), { bold: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.models")), 1)]),
						_: 1
					}), createVNode(AgentModelComparisonTable_default, { models: report.value.models }, null, 8, ["models"])], 2),
					createBaseVNode("section", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nText_default), { bold: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.cases")), 1)]),
						_: 1
					}), createVNode(AgentModelComparisonCases_default, {
						cases: report.value.cases,
						models: report.value.models,
						onOpenSession: openSession
					}, null, 8, ["cases", "models"])], 2)
				], 2)) : createCommentVNode("", true)]),
				_: 1
			})], 2);
		};
	}
}), [["__cssModules", { "$style": {
	scroll: "_scroll_1fyc1_1",
	header: "_header_1fyc1_9",
	body: "_body_1fyc1_17",
	section: "_section_1fyc1_25",
	skipped: "_skipped_1fyc1_32"
} }]]);
export { AgentModelComparisonReportView_default as default };
