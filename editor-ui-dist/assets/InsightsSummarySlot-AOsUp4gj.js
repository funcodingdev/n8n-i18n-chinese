import { Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ud as defineComponent, if as onMounted, kf as init_reactivity_esm_bundler, sf as openBlock } from "./vendor-BmMVt6si.js";
import { t as useInsightsStore } from "./insights.store-CG99Zdeb.js";
import { t as InsightsSummary_default } from "./InsightsSummary-KuH_U39_.js";
import "./src-LwltRr3z.js";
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
