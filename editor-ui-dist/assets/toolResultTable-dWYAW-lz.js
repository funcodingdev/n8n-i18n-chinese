import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, nf as computed, of as createElementBlock, rf as createBaseVNode } from "./vendor-DVQduz7e.js";
import { OI as isRecord, cM as SHARED_BUILDER_TOOL_NAMES, fz as _plugin_vue_export_helper_default, hM as resolveBuilderToolName, uM as WORKFLOW_BUILDER_TOOL_NAMES, xz as useI18n } from "./app-B14ub3uy.js";
// src/features/ai/shared/components/ToolResult/ToolResultTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var MAX_ROWS = 20;
var ToolResultTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolResultTable",
	props: { rows: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const headers = computed(() => {
			if (props.rows.length === 0) return [];
			return Object.keys(props.rows[0]);
		});
		const displayRows = computed(() => props.rows.slice(0, MAX_ROWS));
		const hasMore = computed(() => props.rows.length > MAX_ROWS);
		function formatCell(value) {
			if (value === null || value === void 0) return "—";
			if (typeof value === "boolean") return value ? "Yes" : "No";
			if (typeof value === "object") return JSON.stringify(value);
			return String(value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.wrapper) }, [createBaseVNode("table", { class: normalizeClass(_ctx.$style.table) }, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(headers.value, (header) => {
				return openBlock(), createElementBlock("th", {
					key: header,
					class: normalizeClass(_ctx.$style.th)
				}, toDisplayString(header), 3);
			}), 128))])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(displayRows.value, (row, idx) => {
				return openBlock(), createElementBlock("tr", {
					key: idx,
					class: normalizeClass(_ctx.$style.tr)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(headers.value, (header) => {
					return openBlock(), createElementBlock("td", {
						key: header,
						class: normalizeClass(_ctx.$style.td)
					}, toDisplayString(formatCell(row[header])), 3);
				}), 128))], 2);
			}), 128))])], 2), hasMore.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.more)
			}, toDisplayString(unref(i18n).baseText("instanceAi.toolResult.moreRows", { interpolate: { count: String(props.rows.length - MAX_ROWS) } })), 3)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_q87hj_1",
	table: "_table_q87hj_7",
	th: "_th_q87hj_14",
	tr: "_tr_q87hj_28",
	td: "_td_q87hj_32",
	more: "_more_q87hj_41"
} }]]);
// src/features/ai/shared/components/ToolResult/toolResultTable.ts
/** Assistant tools whose results list items, so they show as a table. */
var TABLE_TOOL_NAMES = /* @__PURE__ */ new Set([
	SHARED_BUILDER_TOOL_NAMES.QUERY_DATA_TABLE,
	SHARED_BUILDER_TOOL_NAMES.LIST_DATA_TABLES,
	SHARED_BUILDER_TOOL_NAMES.LIST_CREDENTIALS,
	SHARED_BUILDER_TOOL_NAMES.SEARCH_NODES,
	WORKFLOW_BUILDER_TOOL_NAMES.LIST_WORKFLOWS,
	WORKFLOW_BUILDER_TOOL_NAMES.LIST_EXECUTIONS
]);
var TABLE_NODES_ACTIONS = /* @__PURE__ */ new Set(["search", "list"]);
/** The result keys that hold the rows of a table tool. */
var TABLE_ROW_KEYS = [
	"data",
	"workflows",
	"executions",
	"credentials",
	"results",
	"nodes",
	"tables"
];
/**
* Whether an Assistant tool call lists items that show as a table. Pass the
* call's arguments, so a former multi-action tool resolves by its `action`.
*/
function isTableToolCall(toolName, args) {
	const action = args?.action;
	if (TABLE_TOOL_NAMES.has(resolveBuilderToolName(toolName, action))) return true;
	return resolveBuilderToolName(toolName) === WORKFLOW_BUILDER_TOOL_NAMES.NODES && TABLE_NODES_ACTIONS.has(action);
}
/** The rows of a table tool result, or `null` when the result has no rows of objects. */
function extractTableRows(result) {
	if (!isRecord(result)) return null;
	for (const key of TABLE_ROW_KEYS) {
		const rows = result[key];
		if (Array.isArray(rows) && rows.length > 0 && rows.every(isRecord)) return rows;
	}
	return null;
}
export { isTableToolCall as n, ToolResultTable_default as r, extractTableRows as t };
