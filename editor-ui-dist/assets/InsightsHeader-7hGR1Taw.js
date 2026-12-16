import { $d as createElementBlock, Cf as openBlock, Gf as init_reactivity_esm_bundler, Lo as useRoute, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { IE as VIEWS, JF as Tabs_default, gR as useI18n, nR as N8nText_default, sR as _plugin_vue_export_helper_default, xb as tryUse, yb as assistantUsageAvailable } from "./app-CZfoQdN6.js";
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
