import { $d as createElementBlock, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Xd as createBaseVNode, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { WE as useSettingsStore, gR as useI18n, nR as N8nText_default, vm as useDocumentTitle } from "./app-CZfoQdN6.js";
import { t as LogStreamingPaywall_default } from "./LogStreamingPaywall-jCeGJNci.js";
// ../../modules/log-streaming.ee/frontend/src/views/LogStreamingPlaceholderView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { class: "mb-2xl" };
// ../../modules/log-streaming.ee/frontend/src/views/LogStreamingPlaceholderView.vue
var LogStreamingPlaceholderView_default = /* @__PURE__ */ defineComponent({
	__name: "LogStreamingPlaceholderView",
	setup(__props) {
		const i18n = useI18n();
		const documentTitle = useDocumentTitle({ releaseChannel: useSettingsStore().settings.releaseChannel });
		onMounted(() => {
			documentTitle.set(i18n.baseText("settings.log-streaming.heading"));
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createBaseVNode("div", _hoisted_1, [createVNode(unref(N8nText_default), { step: "2xl" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.log-streaming.heading")), 1)]),
				_: 1
			})]), createVNode(LogStreamingPaywall_default)]);
		};
	}
});
export { LogStreamingPlaceholderView_default as default };
