import { $d as createElementBlock, Cf as openBlock, Ef as renderSlot, Gd as Fragment, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Wd as withModifiers, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kf as resolveDynamicComponent, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { ZL as N8nTooltip_default, gR as useI18n, nR as N8nText_default, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default, zh as describeAgentToolRestriction } from "./app-CZfoQdN6.js";
/** One translated sentence, so a locale owns its wording and order. */
function chipRestrictionText(restriction) {
	return restriction.message ?? describeAgentToolRestriction(restriction.typeLabel, { scope: restriction.scope });
}
function toUngroupedToolRow(row) {
	const item = {
		index: row.index,
		enabled: row.enabled,
		label: row.label,
		nodeType: row.nodeType,
		openTarget: row.openTarget,
		invalid: row.invalid,
		invalidReasons: row.invalidReasons,
		restriction: row.restriction
	};
	return {
		index: row.index,
		enabled: row.enabled,
		label: row.label,
		typeLabel: row.typeLabel,
		nodeType: row.nodeType,
		fallbackIcon: row.fallbackIcon,
		invalid: row.invalid,
		invalidReasons: row.invalidReasons,
		warning: row.warning,
		warningReasons: row.warningReasons,
		restriction: row.restriction,
		isGrouped: false,
		tool: item
	};
}
function toGroupedToolRow(group) {
	const [first] = group;
	return {
		index: first.index,
		enabled: group.some((row) => row.enabled),
		label: `${group.length} ${first.typeLabel}`,
		typeLabel: first.typeLabel,
		nodeType: first.nodeType,
		fallbackIcon: first.fallbackIcon,
		invalid: group.some((row) => row.invalid),
		invalidReasons: [...new Set(group.flatMap((row) => row.invalidReasons))],
		warning: group.some((row) => row.warning),
		warningReasons: [...new Set(group.flatMap((row) => row.warningReasons))],
		restriction: first.restriction,
		isGrouped: true,
		tools: group.map((row) => ({
			index: row.index,
			enabled: row.enabled,
			label: row.label,
			nodeType: row.nodeType,
			openTarget: row.openTarget,
			invalid: row.invalid,
			invalidReasons: row.invalidReasons,
			restriction: row.restriction
		}))
	};
}
function buildToolRows(rows) {
	const groupedRows = [];
	const nodeGroups = /* @__PURE__ */ new Map();
	for (const row of rows) {
		/**
		* Only node tools with a resolved node type are eligible for grouping.
		* Workflow tools, custom tools, and unresolved node tools stay ungrouped
		* because this grouping logic relies on nodeType.name as the canonical key
		* and on the resolved node type for the grouped label/icon.
		*/
		if (row.toolType !== "node" || !row.nodeType) {
			groupedRows.push(toUngroupedToolRow(row));
			continue;
		}
		/**
		* Restricted state joins the key. A node type usually decides it for every tool of that
		* type, but a tool that embeds an inline agent is restricted by what it holds, so two
		* tools of one type can differ. Grouping them would dim a tool that is perfectly usable.
		*/
		const key = `${row.nodeType.name}|${row.restriction ? "restricted" : "allowed"}`;
		const group = nodeGroups.get(key);
		if (group) {
			group.push(row);
			continue;
		}
		nodeGroups.set(key, [row]);
	}
	for (const group of nodeGroups.values()) {
		if (group.length >= 2) {
			groupedRows.push(toGroupedToolRow(group));
			continue;
		}
		groupedRows.push(...group.map(toUngroupedToolRow));
	}
	return groupedRows.sort((left, right) => left.index - right.index);
}
// src/features/agents/components/AgentChipButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var AgentChipButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChipButton",
	props: {
		icon: {},
		disabled: {
			type: Boolean,
			default: false
		},
		deactivated: {
			type: Boolean,
			default: false
		},
		variant: { default: "default" },
		active: {
			type: Boolean,
			default: false
		},
		invalid: {
			type: Boolean,
			default: false
		},
		invalidReasons: { default: () => [] },
		invalidIcon: { default: void 0 },
		warning: {
			type: Boolean,
			default: false
		},
		warningReasons: { default: () => [] },
		restriction: { default: null },
		clickable: {
			type: Boolean,
			default: true
		}
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const i18n = useI18n();
		const reasons = computed(() => props.invalid ? props.invalidReasons : props.warningReasons);
		const showAlertIcon = computed(() => !props.deactivated && !props.restriction && (props.invalid || props.warning));
		const restrictionText = computed(() => props.restriction ? chipRestrictionText(props.restriction) : "");
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(props.clickable ? "button" : "span"), {
				type: props.clickable ? "button" : void 0,
				class: normalizeClass([
					_ctx.$style.chip,
					props.variant === "suggestion" ? _ctx.$style.suggestion : _ctx.$style.default,
					{
						[_ctx.$style.active]: props.active,
						[_ctx.$style.deactivated]: props.deactivated,
						[_ctx.$style.restricted]: !!props.restriction,
						[_ctx.$style.invalid]: props.invalid && !props.deactivated && !props.restriction,
						[_ctx.$style.warning]: props.warning && !props.invalid && !props.deactivated && !props.restriction,
						[_ctx.$style.nonClickable]: !props.clickable
					}
				]),
				disabled: props.clickable ? props.disabled : void 0,
				"aria-description": props.deactivated ? unref(i18n).baseText("agents.builder.capabilities.deactivated") : void 0,
				onClick: _cache[1] || (_cache[1] = ($event) => emit("click", $event))
			}, {
				default: withCtx(() => [
					props.icon || _ctx.$slots.icon ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.iconWrapper)
					}, [renderSlot(_ctx.$slots, "icon", {}, () => [props.icon ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 0,
						icon: props.icon,
						size: 16,
						class: normalizeClass([_ctx.$style.icon, { [_ctx.$style.suggestionIcon]: props.variant === "suggestion" }])
					}, null, 8, ["icon", "class"])) : createCommentVNode("", true)])], 2)) : createCommentVNode("", true),
					createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-dark",
						class: normalizeClass(_ctx.$style.text)
					}, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					props.restriction ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 1,
						placement: "top"
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(restrictionText.value), 1)]),
						default: withCtx(() => [createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.lock),
							onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
						}, [createVNode(unref(N8nIcon_default), {
							icon: "lock",
							size: "xsmall",
							class: normalizeClass(_ctx.$style.lockIcon),
							"data-test-id": "node-restricted-icon"
						}, null, 8, ["class"])], 2)]),
						_: 1
					})) : createCommentVNode("", true),
					showAlertIcon.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 2,
						disabled: reasons.value.length === 0,
						placement: "top"
					}, {
						content: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(reasons.value, (reason) => {
							return openBlock(), createElementBlock("div", { key: reason }, toDisplayString(reason), 1);
						}), 128))]),
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: props.invalid && props.invalidIcon ? props.invalidIcon : "triangle-alert",
							size: 14,
							class: normalizeClass([_ctx.$style.alertIcon, {
								[_ctx.$style.warningIcon]: !props.invalid,
								[_ctx.$style.errorIcon]: props.invalid && props.invalidIcon
							}]),
							"data-testid": props.invalid ? "agent-chip-invalid-icon" : "agent-chip-warning-icon"
						}, null, 8, [
							"icon",
							"class",
							"data-testid"
						])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)
				]),
				_: 3
			}, 8, [
				"type",
				"class",
				"disabled",
				"aria-description"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	chip: "_chip_pm567_3",
	"default": "_default_pm567_21",
	deactivated: "_deactivated_pm567_21",
	invalid: "_invalid_pm567_30",
	lock: "_lock_pm567_38",
	lockIcon: "_lockIcon_pm567_44",
	restricted: "_restricted_pm567_48",
	iconWrapper: "_iconWrapper_pm567_48",
	text: "_text_pm567_49",
	warning: "_warning_pm567_53",
	alertIcon: "_alertIcon_pm567_57",
	warningIcon: "_warningIcon_pm567_62",
	errorIcon: "_errorIcon_pm567_66",
	nonClickable: "_nonClickable_pm567_70",
	suggestion: "_suggestion_pm567_74",
	suggestionSlideIn: "_suggestionSlideIn_pm567_1",
	active: "_active_pm567_88",
	icon: "_icon_pm567_48",
	suggestionIcon: "_suggestionIcon_pm567_112"
} }]]);
export { buildToolRows as n, chipRestrictionText as r, AgentChipButton_default as t };
