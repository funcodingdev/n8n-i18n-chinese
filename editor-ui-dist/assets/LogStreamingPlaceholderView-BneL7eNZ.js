import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, lf as createTextVNode, of as createElementBlock, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Jm as useDocumentTitle, MD as useSettingsStore, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as LogStreamingPaywall_default } from "./LogStreamingPaywall-BRw41WjG.js";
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
