import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, nf as computed } from "./vendor-DVQduz7e.js";
import { ER as CodeBlock_default, fz as _plugin_vue_export_helper_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-LvykmvN6.js";
import { t as ToolDataViews_default } from "./ToolDataViews-BW18EaQY.js";
import { n as getAssistantToolCallCode } from "./assistantCodeToolResults-BZlgpZ-f.js";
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
