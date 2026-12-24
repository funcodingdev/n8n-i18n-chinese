import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, If as resolveDynamicComponent, Ip as normalizeClass, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, if as createBlock, nf as computed, of as createElementBlock, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Cx as get, Jm as useDocumentTitle, fz as _plugin_vue_export_helper_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as InsightsHeader_default } from "./InsightsHeader-DyUTGEnE.js";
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
	insightsView: "_insightsView_s2rc5_1",
	insightsContainer: "_insightsContainer_s2rc5_9"
} }]]);
export { InsightsAssistantView_default as default };
