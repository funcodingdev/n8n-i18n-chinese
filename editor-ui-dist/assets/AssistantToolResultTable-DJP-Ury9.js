import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, nf as computed, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { fz as _plugin_vue_export_helper_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as ToolDataViews_default } from "./ToolDataViews-BW18EaQY.js";
import { r as ToolResultTable_default, t as extractTableRows } from "./toolResultTable-dWYAW-lz.js";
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
