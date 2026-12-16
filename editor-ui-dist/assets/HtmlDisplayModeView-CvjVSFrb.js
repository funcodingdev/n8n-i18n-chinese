import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Zd as createBlock, af as defineComponent, cp as unref, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { LI as N8nHtmlPreview_default } from "./app-CZfoQdN6.js";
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
