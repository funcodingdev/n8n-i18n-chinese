import { $d as createElementBlock, $f as ref, Cf as openBlock, Ef as renderSlot, Ff as useTemplateRef, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Pf as useSlots, Pp as toDisplayString, Qd as createCommentVNode, Rl as FocusScope_default, Wd as withModifiers, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, hf as nextTick, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, wf as provide, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { CF as DialogTitle_default, SF as Dialog_default, bF as DialogBody_default, gR as useI18n, iR as N8nButton_default, kF as N8nInlineTextEdit_default, nR as N8nText_default, oR as N8nIcon_default, rR as N8nIconButton_default, sR as _plugin_vue_export_helper_default, wF as DialogHeader_default, wT as ParameterInputModalContextKey, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
// src/features/agents/components/modals/AgentModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var bodyAutofocusSelector = "[data-agent-modal-autofocus], input:not([type=\"hidden\"]):not([disabled]):not([tabindex=\"-1\"]), textarea:not([disabled]), select:not([disabled]), [contenteditable=\"true\"]";
var AgentModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModal",
	props: {
		open: { type: Boolean },
		title: {},
		editableTitle: {
			type: Boolean,
			default: false
		},
		titlePlaceholder: { default: "" },
		titleMaxLength: { default: 128 },
		titleError: { default: "" },
		showBack: {
			type: Boolean,
			default: false
		},
		showFooter: {
			type: Boolean,
			default: void 0
		},
		showCancel: {
			type: Boolean,
			default: true
		},
		cancelLabel: { default: void 0 },
		headerDivider: {
			type: Boolean,
			default: false
		},
		headerDividerTone: { default: "default" },
		bodyScrollable: {
			type: Boolean,
			default: true
		},
		bodyFlush: {
			type: Boolean,
			default: false
		},
		stableHeight: {
			type: Boolean,
			default: false
		},
		fixedSize: {
			type: Boolean,
			default: false
		},
		busy: {
			type: Boolean,
			default: false
		},
		size: { default: "2xlarge" },
		stacked: {
			type: Boolean,
			default: false
		},
		trapFocus: {
			type: Boolean,
			default: true
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			default: true
		}
	},
	emits: [
		"update:open",
		"update:title",
		"back",
		"interactOutside"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const slots = useSlots();
		const i18n = useI18n();
		const bodyRoot = useTemplateRef("bodyRoot");
		function bodyElement() {
			const element = bodyRoot.value?.$el;
			return element instanceof HTMLElement ? element : null;
		}
		const parameterDialogs = ref(/* @__PURE__ */ new Set());
		provide(ParameterInputModalContextKey, {
			openDialogs: parameterDialogs,
			appendTo: "body"
		});
		const trapFocus = computed(() => props.trapFocus && parameterDialogs.value.size === 0);
		const hasFooter = computed(() => props.showFooter ?? Boolean(slots.footer || slots.footerLeft || slots.footerBeforeCancel || slots.footerActions));
		const dismissalBlocked = computed(() => props.busy || !trapFocus.value);
		function onOpenChange(open) {
			if (!open && dismissalBlocked.value) return;
			emit("update:open", open);
		}
		function close() {
			if (!dismissalBlocked.value) emit("update:open", false);
		}
		function onBack() {
			if (!dismissalBlocked.value) emit("back");
		}
		function onEscapeKeyDown(event) {
			const isOutsideDialog = event.target instanceof Node && !bodyElement()?.closest("[role=\"dialog\"]")?.contains(event.target);
			if (dismissalBlocked.value || isOutsideDialog) event.preventDefault();
		}
		function onInteractOutside(event) {
			if (dismissalBlocked.value) event.preventDefault();
			emit("interactOutside", event);
		}
		function onOpenAutoFocus(event) {
			const body = bodyElement() ?? document.querySelector("[data-testid=\"agent-modal-body\"]");
			const dialog = body?.closest("[role=\"dialog\"]");
			const autofocusTarget = body?.querySelector(bodyAutofocusSelector) ?? body?.querySelector("button:not([disabled])") ?? dialog?.querySelector("[data-testid=\"dialog-close-button\"]:not([disabled]), [data-test-id=\"dialog-close-button\"]:not([disabled])");
			if (!autofocusTarget) return;
			event.preventDefault();
			nextTick(() => autofocusTarget.focus());
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: props.open,
				size: props.size,
				stacked: props.stacked,
				"trap-focus": trapFocus.value,
				"disable-outside-pointer-events": props.disableOutsidePointerEvents && parameterDialogs.value.size === 0,
				"show-close-button": !dismissalBlocked.value,
				"container-class": props.fixedSize ? `${_ctx.$style.dialog} ${_ctx.$style.dialogFixed}` : _ctx.$style.dialog,
				onEscapeKeyDown,
				onInteractOutside,
				onOpenAutoFocus,
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), { class: normalizeClass([_ctx.$style.header, props.headerDivider && !props.fixedSize && _ctx.$style.headerDivider]) }, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerContent) }, [
						props.showBack ? (openBlock(), createBlock(unref(N8nIconButton_default), {
							key: 0,
							icon: "arrow-left",
							variant: "ghost",
							size: "small",
							disabled: dismissalBlocked.value,
							class: normalizeClass(_ctx.$style.backButton),
							"aria-label": unref(i18n).baseText("generic.back"),
							"data-testid": "agent-modal-back",
							onClick: onBack
						}, null, 8, [
							"disabled",
							"class",
							"aria-label"
						])) : createCommentVNode("", true),
						_ctx.$slots.titlePrefix ? (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(_ctx.$style.titlePrefix)
						}, [renderSlot(_ctx.$slots, "titlePrefix")], 2)) : createCommentVNode("", true),
						createVNode(unref(DialogTitle_default), { "as-child": "" }, {
							default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.titleGroup, _ctx.$slots.titleSuffix && _ctx.$style.titleGroupWithSuffix]) }, [props.editableTitle ? (openBlock(), createBlock(unref(N8nInlineTextEdit_default), {
								key: 0,
								"model-value": props.title,
								"max-length": props.titleMaxLength,
								"max-width": "100%",
								placeholder: props.titlePlaceholder,
								disabled: props.busy,
								class: normalizeClass(_ctx.$style.editableTitle),
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:title", $event))
							}, null, 8, [
								"model-value",
								"max-length",
								"placeholder",
								"disabled",
								"class"
							])) : (openBlock(), createElementBlock("span", {
								key: 1,
								class: normalizeClass(_ctx.$style.title)
							}, toDisplayString(props.title), 3)), props.editableTitle ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 2,
								icon: "pencil",
								size: "small",
								class: normalizeClass(_ctx.$style.editIcon),
								"aria-hidden": "true"
							}, null, 8, ["class"])) : createCommentVNode("", true)], 2)]),
							_: 1
						}),
						_ctx.$slots.titleSuffix ? (openBlock(), createElementBlock("div", {
							key: 2,
							class: normalizeClass(_ctx.$style.titleSuffix)
						}, [renderSlot(_ctx.$slots, "titleSuffix")], 2)) : createCommentVNode("", true),
						_ctx.$slots.headerActions ? (openBlock(), createElementBlock("div", {
							key: 3,
							class: normalizeClass(_ctx.$style.headerActions)
						}, [renderSlot(_ctx.$slots, "headerActions")], 2)) : createCommentVNode("", true)
					], 2), props.titleError ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "danger",
						class: normalizeClass([_ctx.$style.titleError, props.showBack && _ctx.$style.titleErrorWithBack])
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(props.titleError), 1)]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)]),
					_: 3
				}, 8, ["class"]), createBaseVNode("div", { class: normalizeClass([
					_ctx.$style.split,
					(_ctx.$slots.sidePanel || props.fixedSize) && _ctx.$style.splitWithPanel,
					props.headerDivider && props.fixedSize && _ctx.$style.splitDivided,
					props.headerDividerTone === "warning" && _ctx.$style.dividerWarning
				]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.main) }, [createVNode(unref(DialogBody_default), {
					ref_key: "bodyRoot",
					ref: bodyRoot,
					class: normalizeClass([_ctx.$style.body, props.stableHeight && _ctx.$style.bodyStableHeight]),
					"data-flush": props.bodyFlush ? "true" : void 0,
					"data-scrollable": props.bodyScrollable ? "true" : "false",
					"data-testid": "agent-modal-body"
				}, {
					default: withCtx(() => [!trapFocus.value ? (openBlock(), createBlock(unref(FocusScope_default), {
						key: 0,
						"as-child": "",
						onMountAutoFocus: _cache[1] || (_cache[1] = withModifiers(() => {}, ["prevent"])),
						onUnmountAutoFocus: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent"]))
					}, {
						default: withCtx(() => [..._cache[3] || (_cache[3] = [createBaseVNode("span", {
							hidden: "",
							"aria-hidden": "true"
						}, null, -1)])]),
						_: 1
					})) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 8, [
					"class",
					"data-flush",
					"data-scrollable"
				]), hasFooter.value ? (openBlock(), createBlock(unref(DialogFooter_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.footer)
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "footer", {}, () => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerLayout) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerLeft) }, [renderSlot(_ctx.$slots, "footerLeft")], 2), createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.footerActions),
						"data-testid": "agent-modal-footer-actions"
					}, [
						renderSlot(_ctx.$slots, "footerBeforeCancel"),
						props.showCancel ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "outline",
							disabled: dismissalBlocked.value,
							"data-testid": "agent-modal-cancel",
							onClick: close
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(props.cancelLabel ?? unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"])) : createCommentVNode("", true),
						renderSlot(_ctx.$slots, "footerActions")
					], 2)], 2)])]),
					_: 3
				}, 8, ["class"])) : createCommentVNode("", true)], 2), _ctx.$slots.sidePanel ? (openBlock(), createElementBlock("aside", {
					key: 0,
					class: normalizeClass(_ctx.$style.sidePanel),
					"data-testid": "agent-modal-side-panel"
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.sidePanelScroll) }, [renderSlot(_ctx.$slots, "sidePanel")], 2)], 2)) : createCommentVNode("", true)], 2)]),
				_: 3
			}, 8, [
				"open",
				"size",
				"stacked",
				"trap-focus",
				"disable-outside-pointer-events",
				"show-close-button",
				"container-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	dialog: "_dialog_1orch_122",
	header: "_header_1orch_132",
	headerDivider: "_headerDivider_1orch_139",
	splitDivided: "_splitDivided_1orch_143",
	main: "_main_1orch_143",
	sidePanel: "_sidePanel_1orch_144",
	dividerWarning: "_dividerWarning_1orch_147",
	titleError: "_titleError_1orch_151",
	titleErrorWithBack: "_titleErrorWithBack_1orch_155",
	headerContent: "_headerContent_1orch_159",
	backButton: "_backButton_1orch_167",
	titlePrefix: "_titlePrefix_1orch_171",
	titleGroup: "_titleGroup_1orch_177",
	editIcon: "_editIcon_1orch_184",
	titleGroupWithSuffix: "_titleGroupWithSuffix_1orch_189",
	titleSuffix: "_titleSuffix_1orch_193",
	title: "_title_1orch_151",
	editableTitle: "_editableTitle_1orch_205",
	headerActions: "_headerActions_1orch_219",
	dialogFixed: "_dialogFixed_1orch_227",
	splitWithPanel: "_splitWithPanel_1orch_232",
	body: "_body_1orch_235",
	split: "_split_1orch_143",
	sidePanelScroll: "_sidePanelScroll_1orch_279",
	footer: "_footer_1orch_306",
	bodyStableHeight: "_bodyStableHeight_1orch_363",
	footerLayout: "_footerLayout_1orch_390",
	footerLeft: "_footerLeft_1orch_398",
	footerActions: "_footerActions_1orch_399"
} }]]);
export { AgentModal_default as t };
