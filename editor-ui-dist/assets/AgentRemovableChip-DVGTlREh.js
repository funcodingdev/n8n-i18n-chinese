import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rf as useAttrs, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, rf as createBaseVNode, sf as createSlots, uf as createVNode, xf as mergeProps, zf as useId } from "./vendor-DVQduz7e.js";
import { DI as VisuallyHidden_default, PL as ItemGroup_default, cz as N8nIconButton_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, nz as N8nTooltip_default, sz as N8nText_default } from "./app-f9PnIkQ4.js";
import { t as AgentChipButton_default } from "./AgentChipButton-CUf0Gbqb.js";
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
				class: normalizeClass(_ctx.$style.panel),
				"aria-labelledby": unref(headerId)
			}, [createVNode(unref(ItemGroup_default), { class: normalizeClass([_ctx.$style.panelContainer, props.containerClass]) }, {
				default: withCtx(() => [_ctx.$slots.header ? renderSlot(_ctx.$slots, "header", { headerId: unref(headerId) }, void 0, void 0, 0) : (openBlock(), createBlock(AgentPanelHeader_default, {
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
				])), renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, ["class"])], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": {
	panel: "_panel_17b8c_1",
	panelContainer: "_panelContainer_17b8c_5"
} }]]);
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
		},
		addDisabledReason: { default: void 0 }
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
					content: props.addDisabledReason ?? props.addLabel,
					"show-after": props.addDisabledReason ? 0 : void 0,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "medium",
						"icon-only": "",
						"aria-label": props.addLabel,
						disabled: props.disabled || !!props.addDisabledReason,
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
				}, 8, ["content", "show-after"])) : (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 3,
					"as-child": "",
					content: props.addDisabledReason,
					disabled: !props.addDisabledReason,
					"show-after": 0,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						class: normalizeClass(_ctx.$style.emptyAddButton),
						variant: "ghost",
						size: "medium",
						disabled: props.disabled || !!props.addDisabledReason,
						"focusable-when-disabled": !!props.addDisabledReason,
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
						"focusable-when-disabled",
						"data-testid"
					])]),
					_: 1
				}, 8, ["content", "disabled"])),
				_ctx.$slots.suggestions ? renderSlot(_ctx.$slots, "suggestions", {}, void 0, void 0, 4) : createCommentVNode("", true)
			], 2), _ctx.$slots.extra ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.extra),
				inert: props.disabled || void 0
			}, [renderSlot(_ctx.$slots, "extra")], 10, _hoisted_2)) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_y6i8c_1",
	label: "_label_y6i8c_7",
	content: "_content_y6i8c_15",
	chips: "_chips_y6i8c_22",
	existingChips: "_existingChips_y6i8c_30",
	emptyAddButton: "_emptyAddButton_y6i8c_34",
	extra: "_extra_y6i8c_45"
} }]]);
// src/features/agents/components/AgentRemovableChip.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentRemovableChip_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "AgentRemovableChip",
	props: {
		name: {},
		actionLabel: {},
		actionAriaLabel: {},
		icon: { default: void 0 },
		disabled: {
			type: Boolean,
			default: false
		},
		removable: {
			type: Boolean,
			default: true
		},
		invalid: {
			type: Boolean,
			default: false
		},
		invalidReasons: { default: () => [] },
		warning: {
			type: Boolean,
			default: false
		},
		warningReasons: { default: () => [] },
		testId: { default: void 0 }
	},
	emits: ["open", "remove"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const showAction = computed(() => props.removable && !props.disabled);
		const attrs = useAttrs();
		const chipAttrs = computed(() => {
			const { class: _class, ...rest } = attrs;
			return rest;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([
				_ctx.$style.removableChip,
				{ [_ctx.$style.removable]: showAction.value },
				unref(attrs).class
			]) }, [createVNode(AgentChipButton_default, mergeProps(chipAttrs.value, {
				icon: props.icon,
				disabled: props.disabled,
				invalid: props.invalid,
				"invalid-reasons": props.invalidReasons,
				warning: props.warning,
				"warning-reasons": props.warningReasons,
				class: _ctx.$style.chip,
				"data-testid": props.testId,
				onClick: _cache[0] || (_cache[0] = ($event) => emit("open"))
			}), {
				default: withCtx(() => [createTextVNode(toDisplayString(props.name), 1)]),
				_: 1
			}, 16, [
				"icon",
				"disabled",
				"invalid",
				"invalid-reasons",
				"warning",
				"warning-reasons",
				"class",
				"data-testid"
			]), showAction.value ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.remove)
			}, [createVNode(unref(N8nTooltip_default), {
				content: props.actionLabel,
				placement: "top",
				"as-child": ""
			}, {
				default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					icon: "x",
					variant: "solid",
					size: "xsmall",
					class: normalizeClass(_ctx.$style.removeButton),
					"aria-label": props.actionAriaLabel,
					"data-testid": props.testId ? `${props.testId}-remove` : void 0,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("remove"))
				}, null, 8, [
					"class",
					"aria-label",
					"data-testid"
				])]),
				_: 1
			}, 8, ["content"])], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	removableChip: "_removableChip_1v5k6_1",
	chip: "_chip_1v5k6_8",
	remove: "_remove_1v5k6_12",
	removable: "_removable_1v5k6_1",
	removeButton: "_removeButton_1v5k6_21"
} }]]);
export { AgentChipRow_default as n, AgentPanel_default as r, AgentRemovableChip_default as t };
