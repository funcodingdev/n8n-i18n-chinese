import { Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, GF as CodeBlock_default } from "./app-l3tm443v.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-DZAerrfQ.js";
import { t as ToolDataViews_default } from "./ToolDataViews-DWlIqRy8.js";
import { n as getAssistantToolCallCode } from "./assistantCodeToolResults-Q3kojrSG.js";
// src/features/ai/instanceAi/assistantAgent/AssistantToolResultCode.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantToolResultCode_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantToolResultCode",
	props: {
		toolCall: {},
		label: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const code = computed(() => getAssistantToolCallCode(props.toolCall));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataViews_default, {
				label: __props.label,
				value: __props.toolCall.output,
				"view-label": unref(i18n).baseText("instanceAi.toolResult.view.code"),
				"data-test-id": "assistant-tool-result-code"
			}, {
				default: withCtx(() => [code.value ? (openBlock(), createBlock(unref(CodeBlock_default), {
					key: 0,
					code: code.value,
					language: "typescript",
					class: normalizeClass(_ctx.$style.code)
				}, null, 8, ["code", "class"])) : (openBlock(), createBlock(ToolDataBlock_default, {
					key: 1,
					value: __props.toolCall.output
				}, null, 8, ["value"]))]),
				_: 1
			}, 8, [
				"label",
				"value",
				"view-label"
			]);
		};
	}
}), [["__cssModules", { "$style": { code: "_code_1yw2r_2" } }]]);
export { AssistantToolResultCode_default as default };
