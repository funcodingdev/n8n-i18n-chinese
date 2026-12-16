import { $d as createElementBlock, $f as ref, Cf as openBlock, Ef as renderSlot, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { aI as N8nSegmentControl_default, gR as useI18n, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-BOkcyICb.js";
// src/features/ai/shared/components/ToolDataBlock/ToolDataSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var ToolDataSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolDataSection",
	props: { label: {} },
	setup(__props) {
		/**
		* One labelled part of a tool step, such as its input or its output. The
		* `actions` slot puts controls at the right end of the label row.
		*/
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.section) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(__props.label), 3), renderSlot(_ctx.$slots, "actions")], 2), renderSlot(_ctx.$slots, "default")], 2);
		};
	}
}), [["__cssModules", { "$style": {
	section: "_section_1u54t_2",
	header: "_header_1u54t_10",
	label: "_label_1u54t_18"
} }]]);
// src/features/ai/shared/components/ToolDataBlock/ToolDataViews.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/ai/shared/components/ToolDataBlock/ToolDataViews.vue
var ToolDataViews_default = /* @__PURE__ */ defineComponent({
	__name: "ToolDataViews",
	props: {
		label: {},
		value: {},
		viewLabel: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const view = ref("formatted");
		const viewOptions = computed(() => [{
			label: props.viewLabel,
			value: "formatted"
		}, {
			label: i18n.baseText("ai.toolData.view.json"),
			value: "json"
		}]);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataSection_default, { label: __props.label }, {
				actions: withCtx(() => [createVNode(unref(N8nSegmentControl_default), {
					modelValue: view.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => view.value = $event),
					options: viewOptions.value,
					size: "mini",
					"data-test-id": "ai-tool-data-view-switch"
				}, null, 8, ["modelValue", "options"])]),
				default: withCtx(() => [view.value === "formatted" ? renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 0) : (openBlock(), createBlock(ToolDataBlock_default, {
					key: 1,
					value: __props.value
				}, null, 8, ["value"]))]),
				_: 3
			}, 8, ["label"]);
		};
	}
});
export { ToolDataViews_default as t };
