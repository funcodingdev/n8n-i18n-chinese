import { $d as createElementBlock, Cf as openBlock, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, gp as init_shared_esm_bundler, kf as resolveDynamicComponent, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { Cb as get, gR as useI18n, sR as _plugin_vue_export_helper_default, vm as useDocumentTitle } from "./app-CZfoQdN6.js";
import { t as InsightsHeader_default } from "./InsightsHeader-7hGR1Taw.js";
// ../../modules/insights/frontend/src/components/InsightsAssistantView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var InsightsAssistantView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "InsightsAssistantView",
	setup(__props) {
		const i18n = useI18n();
		const assistantUsage = computed(() => get("assistant-usage"));
		onMounted(() => {
			useDocumentTitle().set(i18n.baseText("insights.heading"));
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.insightsView) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.insightsContainer) }, [createVNode(InsightsHeader_default), assistantUsage.value ? (openBlock(), createBlock(resolveDynamicComponent(assistantUsage.value), {
				key: 0,
				class: "mt-s"
			})) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	insightsView: "_insightsView_851wy_1",
	insightsContainer: "_insightsContainer_851wy_8"
} }]]);
export { InsightsAssistantView_default as default };
