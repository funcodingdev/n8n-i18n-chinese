import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, nf as computed, of as createElementBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { cz as N8nIconButton_default, fz as _plugin_vue_export_helper_default, jR as N8nActionDropdown_default, lz as N8nButton_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as AgentValidationTooltip_default } from "./AgentValidationTooltip-knRIWQ5j.js";
// src/features/agents/components/AgentTestButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SCHEDULE_ITEM_PREFIX = "schedule:";
var AGENT_ITEM_ID = "agent";
var AgentTestButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentTestButton",
	props: {
		isRunnable: { type: Boolean },
		isPreviewOpen: {
			type: Boolean,
			default: false
		},
		disabledReason: {},
		iconOnly: {
			type: Boolean,
			default: false
		},
		variant: { default: "outline" },
		validationIssues: { default: () => [] },
		testId: { default: void 0 },
		schedules: { default: () => [] },
		schedulesDisabled: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"open-preview",
		"close-preview",
		"test-schedule"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const isNotReady = computed(() => !props.isRunnable || Boolean(props.disabledReason));
		const isDisabled = computed(() => !props.isPreviewOpen && isNotReady.value);
		const hasSchedules = computed(() => props.schedules.length > 0);
		const label = computed(() => props.isPreviewOpen ? i18n.baseText("agents.builder.preview.close.ariaLabel") : i18n.baseText("agents.builder.preview.button"));
		const disabledTooltip = computed(() => props.disabledReason ?? i18n.baseText("agents.builder.preview.disabledTooltip"));
		const menuItems = computed(() => {
			const scheduleDisabled = props.schedulesDisabled || isNotReady.value;
			return [{
				id: AGENT_ITEM_ID,
				label: i18n.baseText("agents.builder.preview.button"),
				disabled: isNotReady.value,
				tooltip: isNotReady.value ? disabledTooltip.value : void 0
			}, ...props.schedules.map((schedule, index) => ({
				id: `${SCHEDULE_ITEM_PREFIX}${schedule.id}`,
				label: i18n.baseText("agents.builder.tasks.test.menuItem", { interpolate: { name: schedule.name } }),
				divided: index === 0,
				disabled: scheduleDisabled,
				tooltip: isNotReady.value ? disabledTooltip.value : void 0
			}))];
		});
		function onClick() {
			if (props.isPreviewOpen) {
				emit("close-preview");
				return;
			}
			if (!isDisabled.value) emit("open-preview");
		}
		function onMenuSelect(id) {
			if (id === AGENT_ITEM_ID) {
				if (!isNotReady.value) emit("open-preview");
				return;
			}
			if (props.schedulesDisabled || isNotReady.value) return;
			const schedule = props.schedules.find((candidate) => `${SCHEDULE_ITEM_PREFIX}${candidate.id}` === id);
			if (!schedule) return;
			emit("test-schedule", {
				objective: schedule.objective,
				taskId: schedule.id,
				source: "schedule"
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.root, { [_ctx.$style.group]: hasSchedules.value }]) }, [createVNode(AgentValidationTooltip_default, {
				disabled: !isDisabled.value && !props.iconOnly,
				fallback: isDisabled.value ? disabledTooltip.value : label.value,
				action: "preview",
				issues: isDisabled.value && !props.disabledReason ? props.validationIssues : []
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: props.iconOnly ? "outline" : props.variant,
					size: "medium",
					icon: "flask-conical",
					label: props.iconOnly ? void 0 : label.value,
					"aria-label": label.value,
					"icon-only": props.iconOnly,
					"aria-pressed": props.iconOnly ? props.isPreviewOpen : void 0,
					"data-state": props.iconOnly ? props.isPreviewOpen ? "on" : "off" : void 0,
					class: normalizeClass({
						[_ctx.$style.pressed]: props.iconOnly && props.isPreviewOpen,
						[_ctx.$style.groupButtonStart]: hasSchedules.value
					}),
					disabled: isDisabled.value,
					"focusable-when-disabled": "",
					"data-testid": props.testId,
					onClick
				}, null, 8, [
					"variant",
					"label",
					"aria-label",
					"icon-only",
					"aria-pressed",
					"data-state",
					"class",
					"disabled",
					"data-testid"
				])]),
				_: 1
			}, 8, [
				"disabled",
				"fallback",
				"issues"
			]), hasSchedules.value ? (openBlock(), createBlock(unref(N8nActionDropdown_default), {
				key: 0,
				items: menuItems.value,
				placement: "bottom-end",
				"data-test-id": "agent-test-schedules-dropdown",
				onSelect: onMenuSelect
			}, {
				activator: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					class: normalizeClass(_ctx.$style.groupButtonEnd),
					variant: props.iconOnly ? "outline" : props.variant,
					icon: "chevron-down",
					"aria-label": unref(i18n).baseText("agents.builder.tasks.test.menuAriaLabel"),
					"data-testid": "agent-test-schedules-trigger"
				}, null, 8, [
					"class",
					"variant",
					"aria-label"
				])]),
				_: 1
			}, 8, ["items"])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	root: "_root_16mfq_2",
	group: "_group_16mfq_6",
	pressed: "_pressed_16mfq_10",
	groupButtonStart: "_groupButtonStart_16mfq_15",
	groupButtonEnd: "_groupButtonEnd_16mfq_22"
} }]]);
export { AgentTestButton_default as t };
