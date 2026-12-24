import { Af as openBlock, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock } from "./vendor-DVQduz7e.js";
import { VL as N8nHtmlPreview_default } from "./app-f9PnIkQ4.js";
// ../../modules/html-display-mode/frontend/src/HtmlDisplayModeView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/html-display-mode/frontend/src/HtmlDisplayModeView.vue
var HtmlDisplayModeView_default = /* @__PURE__ */ defineComponent({
	__name: "HtmlDisplayModeView",
	props: {
		data: {},
		node: {},
		pane: {},
		runIndex: {},
		outputIndex: {},
		search: {},
		compact: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nHtmlPreview_default), { html: String(props.data[0]?.json?.html ?? "") }, null, 8, ["html"]);
		};
	}
});
export { HtmlDisplayModeView_default as default };
