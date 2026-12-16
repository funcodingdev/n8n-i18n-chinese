import { $d as createElementBlock, Cf as openBlock, Ef as renderSlot, Gd as Fragment, Gf as init_reactivity_esm_bundler, Mf as useId, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Zd as createBlock, af as defineComponent, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { EF as VisuallyHidden_default, ZL as N8nTooltip_default, iR as N8nButton_default, nR as N8nText_default, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// src/features/agents/components/AgentPanelHeader.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$2 = ["id"];
var AgentPanelHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentPanelHeader",
	props: {
		title: {},
		description: {},
		headerId: {},
		headerVisibility: { default: "visible" }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(__props.headerVisibility === "visually-hidden" && !_ctx.$slots.actions ? _ctx.$style.headingOnly : _ctx.$style.row) }, [__props.headerVisibility === "visually-hidden" ? (openBlock(), createBlock(unref(VisuallyHidden_default), {
				key: 0,
				"as-child": ""
			}, {
				default: withCtx(() => [createBaseVNode("h3", { id: __props.headerId }, toDisplayString(__props.title), 9, _hoisted_1$2)]),
				_: 1
			})) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.copy)
			}, [createVNode(unref(N8nText_default), {
				id: __props.headerId,
				tag: "h3",
				step: "sm",
				bold: true
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
				_: 1
			}, 8, ["id"]), __props.description ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
				_: 1
			})) : createCommentVNode("", true)], 2)), _ctx.$slots.actions ? (openBlock(), createElementBlock("div", {
				key: 2,
				class: normalizeClass(_ctx.$style.actions)
			}, [renderSlot(_ctx.$slots, "actions")], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	headingOnly: "_headingOnly_1god0_450",
	row: "_row_1god0_454",
	copy: "_copy_1god0_460",
	actions: "_actions_1god0_482",
	shimmer: "_shimmer_1god0_1",
	spin: "_spin_1god0_1",
	"skeleton-pulse": "_skeleton-pulse_1god0_1",
	opacityPulse: "_opacityPulse_1god0_1",
	popoverIn: "_popoverIn_1god0_1",
	fadeIn: "_fadeIn_1god0_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1god0_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1god0_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1god0_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1god0_1",
	blurSwapIn: "_blurSwapIn_1god0_1",
	blurSwapOut: "_blurSwapOut_1god0_1",
	pulse: "_pulse_1god0_1",
	pulseGlow: "_pulseGlow_1god0_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1god0_1",
	fade: "_fade_1god0_1",
	fadeInUp: "_fadeInUp_1god0_1",
	fadeInDown: "_fadeInDown_1god0_1",
	fadeInLeft: "_fadeInLeft_1god0_1",
	fadeInRight: "_fadeInRight_1god0_1",
	fadeOut: "_fadeOut_1god0_1",
	fadeOutDown: "_fadeOutDown_1god0_1",
	fadeOutUp: "_fadeOutUp_1god0_1",
	fadeOutLeft: "_fadeOutLeft_1god0_1",
	fadeOutRight: "_fadeOutRight_1god0_1",
	ping: "_ping_1god0_1",
	blinkBackground: "_blinkBackground_1god0_1",
	typingBlink: "_typingBlink_1god0_1"
} }]]);
// src/features/agents/components/AgentPanel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["aria-labelledby"];
var AgentPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentPanel",
	props: {
		header: {},
		description: { default: void 0 },
		headerVisibility: { default: "visible" },
		containerClass: {}
	},
	setup(__props) {
		const props = __props;
		const headerId = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass([_ctx.$style.panelContainer, props.containerClass]),
				"aria-labelledby": unref(headerId)
			}, [_ctx.$slots.header ? renderSlot(_ctx.$slots, "header", { headerId: unref(headerId) }, void 0, void 0, 0) : (openBlock(), createBlock(AgentPanelHeader_default, {
				key: 1,
				"header-id": unref(headerId),
				title: props.header,
				"header-visibility": props.headerVisibility,
				description: props.description
			}, createSlots({ _: 2 }, [_ctx.$slots["header-actions"] ? {
				name: "actions",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "header-actions")]),
				key: "0"
			} : void 0]), 1032, [
				"header-id",
				"title",
				"header-visibility",
				"description"
			])), renderSlot(_ctx.$slots, "default")], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": { panelContainer: "_panelContainer_bqbyf_1" } }]]);
// src/features/agents/components/AgentChipRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["inert"];
var _hoisted_2 = ["inert"];
var AgentChipRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChipRow",
	props: {
		label: {},
		itemCount: {},
		addLabel: {},
		addButtonTestId: { default: void 0 },
		disabled: {
			type: Boolean,
			default: false
		},
		showLabel: {
			type: Boolean,
			default: true
		},
		hideAdd: {
			type: Boolean,
			default: false
		}
	},
	emits: ["add"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.row) }, [props.showLabel && props.itemCount > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				bold: "",
				class: normalizeClass(_ctx.$style.label)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(props.label), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.chips) }, [
				createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.existingChips),
					inert: props.disabled || void 0
				}, [renderSlot(_ctx.$slots, "default")], 10, _hoisted_1),
				_ctx.$slots.add ? renderSlot(_ctx.$slots, "add", {}, void 0, void 0, 0) : props.hideAdd ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [], 64)) : props.itemCount > 0 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 2,
					"as-child": "",
					content: props.addLabel,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "medium",
						"icon-only": "",
						"aria-label": props.addLabel,
						disabled: props.disabled,
						"focusable-when-disabled": "",
						"data-testid": props.addButtonTestId,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("add"))
					}, {
						icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "plus",
							size: 16,
							color: "text-light"
						})]),
						_: 1
					}, 8, [
						"aria-label",
						"disabled",
						"data-testid"
					])]),
					_: 1
				}, 8, ["content"])) : (openBlock(), createBlock(unref(N8nButton_default), {
					key: 3,
					class: normalizeClass(_ctx.$style.emptyAddButton),
					variant: "ghost",
					size: "medium",
					disabled: props.disabled,
					"data-testid": props.addButtonTestId,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("add"))
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "plus",
						size: 16
					})]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(props.addLabel), 1)]),
					_: 1
				}, 8, [
					"class",
					"disabled",
					"data-testid"
				])),
				_ctx.$slots.suggestions ? renderSlot(_ctx.$slots, "suggestions", {}, void 0, void 0, 4) : createCommentVNode("", true)
			], 2), _ctx.$slots.extra ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.extra),
				inert: props.disabled || void 0
			}, [renderSlot(_ctx.$slots, "extra")], 10, _hoisted_2)) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_2ua2a_1",
	label: "_label_2ua2a_7",
	content: "_content_2ua2a_15",
	chips: "_chips_2ua2a_22",
	existingChips: "_existingChips_2ua2a_30",
	emptyAddButton: "_emptyAddButton_2ua2a_34",
	extra: "_extra_2ua2a_45"
} }]]);
export { AgentPanel_default as n, AgentChipRow_default as t };
