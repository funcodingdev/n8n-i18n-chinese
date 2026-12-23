import { Af as openBlock, Cp as init_shared_esm_bundler, Gl as FocusScope_default, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vf as useSlots, Vp as toDisplayString, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, jf as provide, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { AI as N8nInlineTextEdit_default, CI as Dialog_default, TI as DialogHeader_default, bI as DialogFooter_default, cz as N8nIconButton_default, dz as N8nIcon_default, fE as ParameterInputModalContextKey, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n } from "./app-B14ub3uy.js";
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
		bodyTone: { default: "default" },
		titleSuffixAlign: { default: "center" },
		bodyMaxHeight: { default: void 0 },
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
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), { class: normalizeClass([_ctx.$style.header, props.headerDivider && !props.fixedSize && _ctx.$style.headerDivider]) }, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.headerContent, props.titleSuffixAlign === "baseline" && _ctx.$style.headerContentBaseline]) }, [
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
					}, 8, ["class"]),
					_ctx.$slots.headerNotice ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass([_ctx.$style.headerNotice, props.bodyTone === "subtle" && _ctx.$style.headerNoticeSubtle])
					}, [renderSlot(_ctx.$slots, "headerNotice")], 2)) : createCommentVNode("", true),
					createBaseVNode("div", { class: normalizeClass([
						_ctx.$style.split,
						(_ctx.$slots.sidePanel || props.fixedSize) && _ctx.$style.splitWithPanel,
						props.headerDivider && props.fixedSize && _ctx.$style.splitDivided,
						props.headerDividerTone === "warning" && _ctx.$style.dividerWarning
					]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.main) }, [createVNode(unref(DialogBody_default), {
						ref_key: "bodyRoot",
						ref: bodyRoot,
						class: normalizeClass([
							_ctx.$style.body,
							props.stableHeight && _ctx.$style.bodyStableHeight,
							props.bodyTone === "subtle" && _ctx.$style.bodySubtle,
							props.bodyTone === "subtle" && _ctx.$slots.headerNotice && _ctx.$style.bodySubtleUnderNotice
						]),
						style: normalizeStyle(props.bodyMaxHeight ? { maxHeight: props.bodyMaxHeight } : void 0),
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
						"style",
						"data-flush",
						"data-scrollable"
					]), hasFooter.value ? (openBlock(), createBlock(unref(DialogFooter_default), {
						key: 0,
						class: normalizeClass([_ctx.$style.footer, props.bodyTone === "subtle" && _ctx.$style.footerSubtle])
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
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.sidePanelScroll) }, [renderSlot(_ctx.$slots, "sidePanel")], 2)], 2)) : createCommentVNode("", true)], 2)
				]),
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
	dialog: "_dialog_16171_122",
	header: "_header_16171_137",
	headerDivider: "_headerDivider_16171_144",
	splitDivided: "_splitDivided_16171_148",
	main: "_main_16171_148",
	sidePanel: "_sidePanel_16171_149",
	dividerWarning: "_dividerWarning_16171_152",
	titleError: "_titleError_16171_156",
	titleErrorWithBack: "_titleErrorWithBack_16171_160",
	headerContent: "_headerContent_16171_164",
	headerContentBaseline: "_headerContentBaseline_16171_172",
	headerNotice: "_headerNotice_16171_176",
	headerNoticeSubtle: "_headerNoticeSubtle_16171_186",
	backButton: "_backButton_16171_191",
	titlePrefix: "_titlePrefix_16171_195",
	titleGroup: "_titleGroup_16171_201",
	editIcon: "_editIcon_16171_208",
	titleGroupWithSuffix: "_titleGroupWithSuffix_16171_213",
	titleSuffix: "_titleSuffix_16171_217",
	title: "_title_16171_156",
	editableTitle: "_editableTitle_16171_229",
	headerActions: "_headerActions_16171_243",
	dialogFixed: "_dialogFixed_16171_251",
	splitWithPanel: "_splitWithPanel_16171_256",
	body: "_body_16171_259",
	split: "_split_16171_148",
	sidePanelScroll: "_sidePanelScroll_16171_303",
	footer: "_footer_16171_330",
	footerSubtle: "_footerSubtle_16171_335",
	bodySubtle: "_bodySubtle_16171_392",
	bodySubtleUnderNotice: "_bodySubtleUnderNotice_16171_402",
	bodyStableHeight: "_bodyStableHeight_16171_406",
	footerLayout: "_footerLayout_16171_433",
	footerLeft: "_footerLeft_16171_441",
	footerActions: "_footerActions_16171_442"
} }]]);
export { AgentModal_default as t };
