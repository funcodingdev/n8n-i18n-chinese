import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Uo as useRoute, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { XI as Tabs_default, fz as _plugin_vue_export_helper_default, sz as N8nText_default, wD as VIEWS, xx as tryUse, xz as useI18n, yx as assistantUsageAvailable } from "./app-f9PnIkQ4.js";
// ../../modules/insights/frontend/src/components/InsightsHeader.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var InsightsHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "InsightsHeader",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const isAssistantUsageAvailable = computed(() => tryUse(assistantUsageAvailable)?.() === true);
		const subtitle = computed(() => i18n.baseText(isAssistantUsageAvailable.value ? "insights.dashboard.subtitleWithAssistant" : "insights.dashboard.subtitle"));
		const tabs = computed(() => [{
			label: i18n.baseText("insights.tabs.workflows"),
			value: VIEWS.INSIGHTS,
			to: { name: VIEWS.INSIGHTS }
		}, {
			label: i18n.baseText("insights.tabs.assistant"),
			value: VIEWS.INSIGHTS_ASSISTANT,
			to: { name: VIEWS.INSIGHTS_ASSISTANT }
		}]);
		const selectedTab = computed(() => route.name === VIEWS.INSIGHTS_ASSISTANT ? VIEWS.INSIGHTS_ASSISTANT : VIEWS.INSIGHTS);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.header) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.titles) }, [createVNode(unref(N8nText_default), {
				bold: "",
				tag: "h2",
				step: "xl",
				class: normalizeClass(_ctx.$style.title)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("insights.dashboard.title")), 1)]),
				_: 1
			}, 8, ["class"]), createVNode(unref(N8nText_default), {
				color: "text-light",
				"data-test-id": "insights-subtitle"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(subtitle.value), 1)]),
				_: 1
			})], 2), isAssistantUsageAvailable.value ? (openBlock(), createBlock(unref(Tabs_default), {
				key: 0,
				"model-value": selectedTab.value,
				options: tabs.value,
				"data-test-id": "insights-tabs"
			}, null, 8, ["model-value", "options"])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_1w3t7_1",
	titles: "_titles_1w3t7_7",
	title: "_title_1w3t7_7"
} }]]);
export { InsightsHeader_default as t };
