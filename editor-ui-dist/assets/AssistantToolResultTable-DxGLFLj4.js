import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { gR as useI18n, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
import { t as ToolDataViews_default } from "./ToolDataViews-Cij-gl3p.js";
import { r as ToolResultTable_default, t as extractTableRows } from "./toolResultTable-Bt7Lqlet.js";
// src/features/ai/instanceAi/assistantAgent/AssistantToolResultTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantToolResultTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantToolResultTable",
	props: {
		toolCall: {},
		label: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const rows = computed(() => extractTableRows(props.toolCall.output) ?? []);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataViews_default, {
				label: __props.label,
				value: __props.toolCall.output,
				"view-label": unref(i18n).baseText("instanceAi.toolResult.view.table"),
				"data-test-id": "assistant-tool-result-table"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.table) }, [createVNode(ToolResultTable_default, { rows: rows.value }, null, 8, ["rows"])], 2)]),
				_: 1
			}, 8, [
				"label",
				"value",
				"view-label"
			]);
		};
	}
}), [["__cssModules", { "$style": { table: "_table_147k8_2" } }]]);
export { AssistantToolResultTable_default as default };
