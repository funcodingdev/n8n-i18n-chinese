import { Af as openBlock, Df as onMounted, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock } from "./vendor-tN6vJpuL.js";
import { t as useInsightsStore } from "./insights.store-BOuh0Wlb.js";
import { t as InsightsSummary_default } from "./InsightsSummary-Hn0gJ1Vz.js";
import "./src-aaN75IiI.js";
// src/features/collaboration/projects/components/InsightsSummarySlot.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/collaboration/projects/components/InsightsSummarySlot.vue
var InsightsSummarySlot_default = /* @__PURE__ */ defineComponent({
	__name: "InsightsSummarySlot",
	setup(__props) {
		const insightsStore = useInsightsStore();
		onMounted(() => {
			if (insightsStore.isSummaryEnabled) insightsStore.weeklySummary.execute();
		});
		return (_ctx, _cache) => {
			return unref(insightsStore).isSummaryEnabled ? (openBlock(), createBlock(unref(InsightsSummary_default), {
				key: 0,
				loading: unref(insightsStore).weeklySummary.isLoading,
				summary: unref(insightsStore).weeklySummary.state,
				"time-range": "week"
			}, null, 8, ["loading", "summary"])) : createCommentVNode("", true);
		};
	}
});
export { InsightsSummarySlot_default as default };
