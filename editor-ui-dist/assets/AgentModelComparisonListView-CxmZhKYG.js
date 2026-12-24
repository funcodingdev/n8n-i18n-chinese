import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wo as useRouter, Xd as withKeys, Zd as withModifiers, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, LR as N8nBadge_default, Uv as AGENT_MODEL_COMPARISON_REPORT_VIEW, _y as AGENT_BUILDER_VIEW, aR as TableBase_default, ar as convertToDisplayDate, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, iy as EXECUTIONS_SECTION_KEY, lz as N8nButton_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as PageViewLayout_default } from "./PageViewLayout-DU40n2rn.js";
import { t as useAgentComparisonsStore } from "./agentComparisons.store-DM86BusC.js";
import { t as useAgentConfirmationModal } from "./useAgentConfirmationModal-ahxdcqUU.js";
// src/features/agents/views/AgentModelComparisonListView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["onClick", "onKeydown"];
var AgentModelComparisonListView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModelComparisonListView",
	setup(__props) {
		/** The model comparisons of one agent. A row opens its report. */
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const toast = useToast();
		const { openAgentConfirmationModal } = useAgentConfirmationModal();
		const comparisonsStore = useAgentComparisonsStore();
		const projectId = computed(() => route.params.projectId);
		const agentId = computed(() => route.params.agentId);
		const STATUS_KEYS = {
			queued: "agentComparison.status.queued",
			running: "agentComparison.status.running",
			completed: "agentComparison.status.completed",
			failed: "agentComparison.status.failed",
			cancelled: "agentComparison.status.cancelled"
		};
		onMounted(async () => {
			try {
				await comparisonsStore.list(projectId.value, agentId.value);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentComparison.list.loadError"));
			}
		});
		/** The name of a model without its credential: `openai/gpt-4o@abc` is `openai/gpt-4o`. */
		const modelName = (modelKey) => modelKey.slice(0, modelKey.lastIndexOf("@"));
		function formatDate(fullDate) {
			const { date, time } = convertToDisplayDate(fullDate);
			return `${date} ${time}`;
		}
		function openReport(comparisonId) {
			router.push({
				name: AGENT_MODEL_COMPARISON_REPORT_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value,
					comparisonId
				}
			});
		}
		function goBack() {
			router.push({
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value
				},
				query: { section: EXECUTIONS_SECTION_KEY }
			});
		}
		async function onDelete(comparisonId) {
			try {
				if (await openAgentConfirmationModal({
					title: i18n.baseText("agentComparison.list.deleteConfirm.title"),
					description: i18n.baseText("agentComparison.list.deleteConfirm.message"),
					confirmButtonText: i18n.baseText("agentComparison.list.deleteConfirm.confirm"),
					cancelButtonText: i18n.baseText("generic.cancel")
				}) !== "confirm") return;
				await comparisonsStore.remove(projectId.value, agentId.value, comparisonId);
			} catch (error) {
				toast.showError(error, i18n.baseText("agentComparison.list.deleteError"));
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.scroll) }, [createVNode(PageViewLayout_default, null, {
				header: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "small",
					"data-test-id": "comparison-list-back",
					onClick: goBack
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "arrow-left" }), createTextVNode(" " + toDisplayString(unref(i18n).baseText("agentComparison.list.back")), 1)]),
					_: 1
				}), createVNode(unref(N8nText_default), {
					tag: "h2",
					size: "large",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.list.title")), 1)]),
					_: 1
				})], 2)]),
				default: withCtx(() => [unref(comparisonsStore).summaries.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					color: "text-light",
					"data-test-id": "comparison-list-empty"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.list.empty")), 1)]),
					_: 1
				})) : (openBlock(), createBlock(unref(TableBase_default), {
					key: 1,
					class: normalizeClass(_ctx.$style.table)
				}, {
					default: withCtx(() => [createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(comparisonsStore).summaries, (summary) => {
						return openBlock(), createElementBlock("tr", {
							key: summary.id,
							class: normalizeClass(_ctx.$style.row),
							tabindex: "0",
							"data-test-id": "comparison-list-row",
							onClick: ($event) => openReport(summary.id),
							onKeydown: withKeys(withModifiers(($event) => openReport(summary.id), ["self"]), ["enter"])
						}, [
							createBaseVNode("td", null, [createVNode(unref(N8nBadge_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(STATUS_KEYS[summary.status])), 1)]),
								_: 2
							}, 1024)]),
							createBaseVNode("td", null, [createVNode(unref(N8nText_default), { size: "small" }, {
								default: withCtx(() => [createTextVNode(toDisplayString([summary.baselineModelKey, ...summary.modelKeys].map(modelName).join(", ")), 1)]),
								_: 2
							}, 1024)]),
							createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(formatDate(summary.createdAt)), 1)]),
								_: 2
							}, 1024)]),
							createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.report.progress", { interpolate: {
									finished: summary.finishedRuns,
									total: summary.totalRuns
								} })), 1)]),
								_: 2
							}, 1024)]),
							createBaseVNode("td", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
								variant: "ghost",
								size: "small",
								"data-test-id": "comparison-list-delete",
								onClick: withModifiers(($event) => onDelete(summary.id), ["stop"])
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.list.delete")), 1)]),
								_: 1
							}, 8, ["onClick"])], 2)
						], 42, _hoisted_1);
					}), 128))])]),
					_: 1
				}, 8, ["class"]))]),
				_: 1
			})], 2);
		};
	}
}), [["__cssModules", { "$style": {
	scroll: "_scroll_kskbg_1",
	header: "_header_kskbg_9",
	row: "_row_kskbg_17",
	table: "_table_kskbg_25",
	actions: "_actions_kskbg_34"
} }]]);
export { AgentModelComparisonListView_default as default };
