import { Bd as createTextVNode, Cf as withCtx, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, if as onMounted, kf as init_reactivity_esm_bundler, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { CF as N8nHeading_default, FI as useI18n, jp as useDocumentTitle } from "./app-l3tm443v.js";
import { t as LogStreamingPaywall_default } from "./LogStreamingPaywall-CTgaY4uo.js";
// src/features/integrations/logStreaming.ee/views/LogStreamingPlaceholderView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { class: "mb-2xl" };
// src/features/integrations/logStreaming.ee/views/LogStreamingPlaceholderView.vue
var LogStreamingPlaceholderView_default = /* @__PURE__ */ defineComponent({
	__name: "LogStreamingPlaceholderView",
	setup(__props) {
		const i18n = useI18n();
		const documentTitle = useDocumentTitle();
		onMounted(() => {
			documentTitle.set(i18n.baseText("settings.log-streaming.heading"));
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createBaseVNode("div", _hoisted_1, [createVNode(unref(N8nHeading_default), { size: "2xlarge" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.log-streaming.heading")), 1)]),
				_: 1
			})]), createVNode(LogStreamingPaywall_default)]);
		};
	}
});
export { LogStreamingPlaceholderView_default as default };
