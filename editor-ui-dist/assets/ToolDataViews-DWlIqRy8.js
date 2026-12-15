import { Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, uf as renderSlot, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, kP as N8nSegmentControl_default } from "./app-l3tm443v.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-DZAerrfQ.js";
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
				default: withCtx(() => [view.value === "formatted" ? renderSlot(_ctx.$slots, "default", { key: 0 }) : (openBlock(), createBlock(ToolDataBlock_default, {
					key: 1,
					value: __props.value
				}, null, 8, ["value"]))]),
				_: 3
			}, 8, ["label"]);
		};
	}
});
export { ToolDataViews_default as t };
