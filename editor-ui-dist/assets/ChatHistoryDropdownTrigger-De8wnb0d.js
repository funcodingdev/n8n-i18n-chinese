import { Af as openBlock, Cp as init_shared_esm_bundler, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Lp as normalizeProps, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Qu as useEventListener, Rp as normalizeStyle, Ud as init_runtime_dom_esm_bundler, Vf as useSlots, Vp as toDisplayString, Wf as watch, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, mf as guardReactiveProps, nf as computed, of as createElementBlock, op as ref, pd as useSpeechRecognition, rf as createBaseVNode, rp as onScopeDispose, sf as createSlots, sp as shallowReactive, uf as createVNode, wf as onBeforeUnmount, xf as mergeProps, zf as useId } from "./vendor-DVQduz7e.js";
import { $o as getRelativeDate, CD as useToast, DI as VisuallyHidden_default, JR as parseChatResourceHref, PR as DropdownMenu_default, VR as N8nChatInput_default, _j as exceedsAttachmentSizeLimit, cz as N8nIconButton_default, fz as _plugin_vue_export_helper_default, jR as N8nActionDropdown_default, lz as N8nButton_default, mj as base64EncodedSize, nz as N8nTooltip_default, ps as isFileAcceptedByAccept, sz as N8nText_default, vj as formatAttachmentSizeLimit, xz as useI18n, yj as formatTotalAttachmentSizeLimit } from "./app-f9PnIkQ4.js";
import { t as useFileDrop } from "./useFileDrop-BqWeekNb.js";
// src/features/ai/shared/components/ChatInputBase.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$1 = ["accept"];
var ChatInputBase_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatInputBase",
	props: {
		blockCanvasShortcuts: {
			type: Boolean,
			default: true
		},
		modelValue: {},
		placeholder: { default: void 0 },
		placeholderPreview: {},
		isStreaming: { type: Boolean },
		showStopButton: {
			type: Boolean,
			default: void 0
		},
		canSubmit: { type: Boolean },
		disabled: { type: Boolean },
		showVoice: { type: Boolean },
		acceptsTab: { type: Boolean },
		showAttach: { type: Boolean },
		showAttachButton: {
			type: Boolean,
			default: true
		},
		acceptedMimeTypes: { default: void 0 },
		attachedEncodedBytes: { default: 0 },
		autosize: {
			type: [Boolean, Object],
			default: () => ({
				minRows: 2,
				maxRows: 6
			})
		},
		composerHeight: {},
		maxLength: { default: void 0 },
		tokens: { default: void 0 }
	},
	emits: [
		"update:modelValue",
		"submit",
		"stop",
		"tab",
		"files-selected",
		"files-rejected",
		"token-query"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const voiceReasonId = useId();
		const toast = useToast();
		const inputRef = useTemplateRef("inputRef");
		const fileInputRef = useTemplateRef("fileInputRef");
		const resolvedPlaceholder = computed(() => props.placeholderPreview?.value ?? props.placeholder);
		const canAcceptFiles = computed(() => Boolean(props.showAttach && !props.disabled && !props.isStreaming));
		const acceptedMimeTypeList = computed(() => (props.acceptedMimeTypes ?? "").split(",").map((type) => type.trim()).filter(Boolean));
		const fileDrop = useFileDrop(canAcceptFiles, handleFiles, acceptedMimeTypeList);
		const committedSpokenMessage = ref("");
		const speechInput = useSpeechRecognition({
			continuous: true,
			interimResults: true,
			lang: navigator.language
		});
		watch(speechInput.result, (spoken) => {
			if (props.showVoice && !props.disabled) {
				const prefix = committedSpokenMessage.value;
				const separator = prefix.length > 0 ? " " : "";
				emit("update:modelValue", prefix + separator + spoken.trimStart());
			}
		});
		watch(speechInput.isFinal, (final) => {
			if (final && props.showVoice) committedSpokenMessage.value = props.modelValue;
		}, { flush: "post" });
		watch(() => props.disabled, (disabled) => {
			if (disabled && speechInput.isListening.value) speechInput.stop();
		});
		function handleMic() {
			committedSpokenMessage.value = props.modelValue;
			if (speechInput.isListening.value) speechInput.stop();
			else speechInput.start();
		}
		function handleAttach() {
			fileInputRef.value?.click();
		}
		function focusInput(options) {
			inputRef.value?.focusInput(options);
		}
		/** Returns the native textarea while the component is mounted. */
		function getInputElement() {
			return inputRef.value?.getInputElement();
		}
		/** Returns the element that takes the text: the textarea, or the rich editor with `tokens`. */
		function getEditorElement() {
			return inputRef.value?.getEditorElement();
		}
		/** The token commands of the composer, while `tokens` is set. */
		function getTokenEditor() {
			return inputRef.value?.getTokenEditor();
		}
		/** Returns the element around the send and stop button while the component is mounted. */
		function getSendStopButtonElement() {
			return inputRef.value?.getSendStopButtonElement();
		}
		/**
		* Keep the files the backend will accept and warn about the rest.
		*
		* Checked here only so the user finds out before uploading megabytes — the backend
		* enforces the same limits authoritatively. Both checks convert to the encoded size
		* first: the limits are denominated in base64 bytes, so comparing `File.size` against
		* them directly would admit files ~4/3 too large.
		*/
		function withinSizeLimit(files) {
			const oversized = files.filter((file) => exceedsAttachmentSizeLimit(file.size));
			if (oversized.length > 0) toast.showError(new Error(i18n.baseText("chat.attachment.tooLarge.message", { interpolate: {
				fileNames: oversized.map((file) => file.name).join(", "),
				limit: formatAttachmentSizeLimit()
			} })), i18n.baseText("chat.attachment.tooLarge.title"));
			let usedBytes = props.attachedEncodedBytes;
			const accepted = [];
			let droppedForBudget = false;
			for (const file of files) {
				if (exceedsAttachmentSizeLimit(file.size)) continue;
				const encoded = base64EncodedSize(file.size);
				if (usedBytes + encoded > 16777216) {
					droppedForBudget = true;
					continue;
				}
				usedBytes += encoded;
				accepted.push(file);
			}
			if (droppedForBudget) toast.showError(new Error(i18n.baseText("chat.attachment.totalTooLarge.message", { interpolate: { limit: formatTotalAttachmentSizeLimit() } })), i18n.baseText("chat.attachment.totalTooLarge.title"));
			return accepted;
		}
		function handleFiles(files) {
			const acceptedByType = files.filter((file) => isFileAcceptedByAccept(file.name, file.type, props.acceptedMimeTypes ?? ""));
			const rejected = files.filter((file) => !acceptedByType.includes(file));
			if (rejected.length > 0) emit("files-rejected", rejected);
			const accepted = withinSizeLimit(acceptedByType);
			if (accepted.length > 0) emit("files-selected", accepted);
		}
		function handleFileSelect(e) {
			const target = e.target;
			const files = target.files;
			if (!files || files.length === 0) return;
			handleFiles(Array.from(files));
			target.value = "";
			focusInput();
		}
		function handleKeydown(e) {
			const isTextareaFocused = e.target?.tagName === "TEXTAREA" || e.target === getEditorElement();
			if (props.acceptsTab && e.key === "Tab" && !e.shiftKey && isTextareaFocused) {
				e.preventDefault();
				emit("tab");
			}
		}
		function handleSubmit() {
			if (!props.canSubmit) return;
			speechInput.stop();
			emit("submit");
		}
		__expose({
			focus: focusInput,
			getInputElement,
			getEditorElement,
			getTokenEditor,
			getSendStopButtonElement,
			openFilePicker: handleAttach
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.inputWrapper),
				onDragenter: _cache[3] || (_cache[3] = (...args) => unref(fileDrop).handleDragEnter && unref(fileDrop).handleDragEnter(...args)),
				onDragleave: _cache[4] || (_cache[4] = (...args) => unref(fileDrop).handleDragLeave && unref(fileDrop).handleDragLeave(...args)),
				onDragover: _cache[5] || (_cache[5] = (...args) => unref(fileDrop).handleDragOver && unref(fileDrop).handleDragOver(...args)),
				onDrop: _cache[6] || (_cache[6] = (...args) => unref(fileDrop).handleDrop && unref(fileDrop).handleDrop(...args)),
				onPaste: _cache[7] || (_cache[7] = (...args) => unref(fileDrop).handlePaste && unref(fileDrop).handlePaste(...args)),
				onKeydownCapture: handleKeydown
			}, [
				renderSlot(_ctx.$slots, "above"),
				unref(fileDrop).isDragging.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.dropOverlay),
					"data-test-id": "chat-input-drop-overlay"
				}, [createVNode(unref(N8nText_default), { color: "text-dark" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatInputBase.dropOverlay")), 1)]),
					_: 1
				})], 2)) : createCommentVNode("", true),
				__props.showAttach ? (openBlock(), createElementBlock("input", {
					key: 1,
					ref_key: "fileInputRef",
					ref: fileInputRef,
					type: "file",
					class: normalizeClass(_ctx.$style.fileInput),
					accept: __props.acceptedMimeTypes,
					multiple: "",
					onChange: handleFileSelect
				}, null, 42, _hoisted_1$1)) : createCommentVNode("", true),
				createVNode(unref(N8nChatInput_default), {
					ref_key: "inputRef",
					ref: inputRef,
					class: normalizeClass({ [_ctx.$style.fixedHeightInput]: __props.composerHeight }),
					style: normalizeStyle(__props.composerHeight ? { "--chat-input-height": __props.composerHeight } : void 0),
					"data-test-id": "chat-input-composer",
					"block-canvas-shortcuts": __props.blockCanvasShortcuts,
					"model-value": __props.modelValue,
					placeholder: resolvedPlaceholder.value,
					streaming: __props.showStopButton ?? __props.isStreaming,
					disabled: __props.disabled,
					"submit-disabled": !__props.canSubmit,
					"send-button-test-id": "instance-ai-send-button",
					"stop-button-test-id": "instance-ai-stop-button",
					autosize: __props.composerHeight ? false : __props.autosize,
					layout: __props.composerHeight || __props.autosize !== false ? "multiline" : "single-line",
					"max-length": __props.maxLength,
					tokens: __props.tokens,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", $event)),
					onTokenQuery: _cache[1] || (_cache[1] = (query, end) => emit("token-query", query, end)),
					onSubmit: handleSubmit,
					onStop: _cache[2] || (_cache[2] = ($event) => emit("stop"))
				}, {
					leading: withCtx(() => [__props.composerHeight ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.attachmentRow)
					}, [renderSlot(_ctx.$slots, "header"), renderSlot(_ctx.$slots, "attachments")], 2)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [renderSlot(_ctx.$slots, "header"), renderSlot(_ctx.$slots, "attachments")], 64))]),
					"left-actions": withCtx(() => [renderSlot(_ctx.$slots, "footer-start")]),
					"right-actions": withCtx(() => [
						renderSlot(_ctx.$slots, "right-actions"),
						__props.showAttach && __props.showAttachButton && __props.acceptedMimeTypes !== void 0 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
							key: 0,
							"as-child": "",
							content: unref(i18n).baseText("chatInputBase.button.attach"),
							placement: "top"
						}, {
							default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								variant: "ghost",
								disabled: __props.disabled || __props.isStreaming,
								"focusable-when-disabled": "",
								icon: "paperclip",
								"icon-size": "large",
								"aria-label": unref(i18n).baseText("chatInputBase.button.attach"),
								"data-test-id": "chat-input-attach-button",
								onClick: withModifiers(handleAttach, ["stop"])
							}, null, 8, ["disabled", "aria-label"])]),
							_: 1
						}, 8, ["content"])) : createCommentVNode("", true),
						__props.showVoice && unref(speechInput).isSupported ? (openBlock(), createBlock(unref(N8nTooltip_default), {
							key: 1,
							"as-child": "",
							placement: "top"
						}, {
							content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(__props.isStreaming ? "chatInputBase.button.dictate.stopResponse" : "chatInputBase.button.dictate")), 1)]),
							default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								variant: "ghost",
								disabled: __props.disabled || __props.isStreaming,
								"focusable-when-disabled": __props.isStreaming,
								"aria-describedby": __props.isStreaming ? unref(voiceReasonId) : void 0,
								icon: unref(speechInput).isListening.value ? "square" : "mic",
								class: normalizeClass({ [_ctx.$style.recording]: unref(speechInput).isListening.value }),
								"icon-size": "large",
								"aria-label": unref(i18n).baseText("chatInputBase.button.dictate"),
								"data-test-id": "chat-input-voice-button",
								onClick: withModifiers(handleMic, ["stop"])
							}, null, 8, [
								"disabled",
								"focusable-when-disabled",
								"aria-describedby",
								"icon",
								"class",
								"aria-label"
							])]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 3
				}, 8, [
					"class",
					"style",
					"block-canvas-shortcuts",
					"model-value",
					"placeholder",
					"streaming",
					"disabled",
					"submit-disabled",
					"autosize",
					"layout",
					"max-length",
					"tokens"
				]),
				__props.showVoice && unref(speechInput).isSupported && __props.isStreaming ? (openBlock(), createBlock(unref(VisuallyHidden_default), {
					key: 2,
					id: unref(voiceReasonId)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatInputBase.button.dictate.stopResponse")), 1)]),
					_: 1
				}, 8, ["id"])) : createCommentVNode("", true)
			], 34);
		};
	}
}), [["__cssModules", { "$style": {
	inputWrapper: "_inputWrapper_11tg2_1",
	fixedHeightInput: "_fixedHeightInput_11tg2_7",
	attachmentRow: "_attachmentRow_11tg2_19",
	dropOverlay: "_dropOverlay_11tg2_32",
	fileInput: "_fileInput_11tg2_46",
	recording: "_recording_11tg2_50"
} }]]);
// src/features/ai/shared/composables/useAttachmentPreviews.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
/** Keep image preview URLs until their files leave the attachment list. */
function useAttachmentPreviews(files) {
	const previews = shallowReactive(/* @__PURE__ */ new Map());
	watch(files, (currentFiles) => {
		const retainedFiles = new Set(currentFiles);
		for (const [file, url] of previews) if (!retainedFiles.has(file)) {
			URL.revokeObjectURL(url);
			previews.delete(file);
		}
		for (const file of currentFiles) if (file.type.startsWith("image/") && !previews.has(file)) previews.set(file, URL.createObjectURL(file));
	}, {
		deep: true,
		immediate: true,
		flush: "sync"
	});
	onScopeDispose(() => {
		for (const url of previews.values()) URL.revokeObjectURL(url);
		previews.clear();
	});
	function previewUrl(file) {
		return previews.get(file);
	}
	return { previewUrl };
}
// src/features/ai/shared/utils/chatResourceTokens.ts
/** The icons of the resource kinds that a chat token can point to. */
var CHAT_TOKEN_ICONS = {
	workflow: "workflow",
	agent: "robot",
	node: "box",
	group: "group"
};
/** The icon of an inline chat token, from the resource kind in its target. */
function chatResourceTokenIcon(href) {
	const target = parseChatResourceHref(href);
	return target ? CHAT_TOKEN_ICONS[target.kind] : void 0;
}
// src/features/ai/shared/components/ChatHistoryDropdown.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler(), init_reactivity_esm_bundler();
var DOUBLE_CLICK_DELAY = 300;
var ChatHistoryDropdown_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatHistoryDropdown",
	props: {
		items: {},
		searchPlaceholder: {},
		contentTestId: {},
		contentId: { default: void 0 },
		actionButtonLabel: {},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		dataTestId: { default: void 0 },
		maxHeight: { default: void 0 },
		loading: {
			type: Boolean,
			default: false
		},
		emptyText: { default: void 0 },
		editingItemId: { default: void 0 },
		actionsDisabled: {
			type: Boolean,
			default: false
		},
		itemDoubleClickEnabled: {
			type: Boolean,
			default: false
		},
		leadingItem: { default: void 0 }
	},
	emits: [
		"update:modelValue",
		"search",
		"select",
		"action",
		"item-dblclick"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const slots = useSlots();
		const i18n = useI18n();
		const generatedContentId = useId();
		const contentId = computed(() => props.contentId ?? generatedContentId);
		const dropdownRef = ref(null);
		let pendingItemClick;
		const groupOrder = [
			"Today",
			"Yesterday",
			"This week",
			"Older"
		];
		const groupLabels = {
			Today: i18n.baseText("userActivity.today"),
			Yesterday: i18n.baseText("userActivity.yesterday"),
			"This week": i18n.baseText("instanceAi.sidebar.group.thisWeek"),
			Older: i18n.baseText("instanceAi.sidebar.group.older")
		};
		const groupedItems = computed(() => {
			if (props.leadingItem && props.loading) return [props.leadingItem, {
				id: "__chat-history-loading__",
				label: i18n.baseText("generic.loadingEllipsis"),
				header: true
			}];
			const groups = /* @__PURE__ */ new Map();
			const undated = [];
			const now = /* @__PURE__ */ new Date();
			for (const item of props.items) {
				if (!item.data?.updatedAt) {
					undated.push(item);
					continue;
				}
				const relativeDate = getRelativeDate(now, item.data.updatedAt);
				const group = groupOrder.find((name) => name === relativeDate) ?? "Older";
				const items = groups.get(group) ?? [];
				items.push(item);
				groups.set(group, items);
			}
			const dated = [...groupOrder.flatMap((group) => {
				const items = (groups.get(group) ?? []).sort((a, b) => Date.parse(b.data?.updatedAt ?? "") - Date.parse(a.data?.updatedAt ?? ""));
				return items.length > 0 ? [{
					id: `group-${group}`,
					label: groupLabels[group],
					header: true
				}, ...items] : [];
			}), ...undated];
			if (!props.leadingItem) return dated;
			const body = dated.length === 0 && props.emptyText ? [{
				id: "__chat-history-empty__",
				label: props.emptyText,
				header: true
			}] : dated;
			return [props.leadingItem, ...body];
		});
		const cancelPendingItemClick = () => {
			if (pendingItemClick) clearTimeout(pendingItemClick);
			pendingItemClick = void 0;
		};
		const handleItemClick = (event, item) => {
			if (!props.itemDoubleClickEnabled || item.disabled) return;
			event.stopPropagation();
			cancelPendingItemClick();
			if (event.detail > 1) return;
			pendingItemClick = setTimeout(() => {
				pendingItemClick = void 0;
				emit("select", item.id);
				dropdownRef.value?.close();
			}, DOUBLE_CLICK_DELAY);
		};
		const handleItemDoubleClick = (item) => {
			if (item.disabled) return;
			cancelPendingItemClick();
			emit("item-dblclick", item.id);
		};
		onBeforeUnmount(cancelPendingItemClick);
		useEventListener(document, "keydown", (event) => {
			if (!(event.target instanceof HTMLElement)) return;
			const menu = event.target.closest("[data-menu-content]");
			if (menu?.id !== contentId.value) return;
			if (event.key === "Tab") {
				const focusableElements = [...menu.querySelectorAll("*")].filter((element) => element.tabIndex >= 0 && !element.matches(":disabled, [aria-disabled=\"true\"]"));
				const currentIndex = focusableElements.indexOf(event.target);
				const nextIndex = currentIndex + (event.shiftKey ? -1 : 1);
				if (currentIndex >= 0 && focusableElements[nextIndex]) event.stopPropagation();
				return;
			}
			if (event.key === "Enter" && event.target.closest("button")) event.stopPropagation();
		}, { capture: true });
		function keepEditFocus(event) {
			if (!props.editingItemId || !(event.target instanceof Element)) return;
			if (event.target.closest("[data-menu-content]")?.id !== contentId.value) return;
			event.stopPropagation();
		}
		useEventListener(document, "pointermove", keepEditFocus, { capture: true });
		useEventListener(document, "pointerleave", keepEditFocus, { capture: true });
		const highlightFirstItem = () => {
			dropdownRef.value?.highlightFirstItem();
		};
		const focusTrigger = () => {
			dropdownRef.value?.focusTrigger();
		};
		__expose({
			highlightFirstItem,
			focusTrigger
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DropdownMenu_default), {
				ref_key: "dropdownRef",
				ref: dropdownRef,
				id: contentId.value,
				"model-value": props.modelValue,
				items: groupedItems.value,
				loading: !props.leadingItem && props.loading,
				"max-height": props.maxHeight,
				"data-test-id": props.dataTestId,
				"content-test-id": props.contentTestId,
				"search-placeholder": props.searchPlaceholder,
				"empty-text": props.emptyText,
				"extra-popper-class": _ctx.$style.menuContent,
				width: "calc(var(--spacing--5xl) + var(--spacing--3xl) + var(--spacing--xl))",
				placement: "bottom-start",
				searchable: "",
				"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => emit("update:modelValue", $event)),
				onSearch: _cache[5] || (_cache[5] = ($event) => emit("search", $event)),
				onSelect: _cache[6] || (_cache[6] = ($event) => emit("select", $event))
			}, createSlots({
				"item-label": withCtx(({ item, ui }) => [item.data && props.editingItemId === item.id ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.itemEdit),
					onPointerdown: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"])),
					onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"])),
					onKeydown: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
				}, [renderSlot(_ctx.$slots, "item-edit", {
					item,
					ui
				})], 34)) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					class: normalizeClass([ui.class, _ctx.$style.itemLabel]),
					title: item.label,
					size: "medium",
					color: item.disabled ? "text-xlight" : "text-dark",
					onClick: ($event) => handleItemClick($event, item),
					onDblclick: withModifiers(($event) => handleItemDoubleClick(item), ["stop"])
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
					_: 2
				}, 1032, [
					"class",
					"title",
					"color",
					"onClick",
					"onDblclick"
				]))]),
				"item-trailing": withCtx(({ item, ui }) => [item.data && (slots["item-trailing"] || item.data.actions?.length) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([ui.class, _ctx.$style.itemTrailing]),
					onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
				}, [renderSlot(_ctx.$slots, "item-trailing", { item }), item.data.actions?.length ? (openBlock(), createBlock(unref(N8nActionDropdown_default), {
					key: 0,
					items: item.data.actions,
					class: normalizeClass(_ctx.$style.actionDropdown),
					placement: "bottom-start",
					disabled: props.actionsDisabled || item.disabled,
					"suppress-close-auto-focus": "",
					onSelect: ($event) => emit("action", $event, item.id)
				}, {
					activator: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						variant: "ghost",
						icon: "ellipsis",
						disabled: props.actionsDisabled || item.disabled,
						"aria-label": props.actionButtonLabel
					}, null, 8, ["disabled", "aria-label"])]),
					_: 2
				}, 1032, [
					"items",
					"class",
					"disabled",
					"onSelect"
				])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [
				slots.trigger ? {
					name: "trigger",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "trigger")]),
					key: "0"
				} : void 0,
				slots.loading ? {
					name: "loading",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "loading")]),
					key: "1"
				} : void 0,
				slots.empty ? {
					name: "empty",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "empty")]),
					key: "2"
				} : void 0,
				slots["item-leading"] ? {
					name: "item-leading",
					fn: withCtx((slotProps) => [renderSlot(_ctx.$slots, "item-leading", normalizeProps(guardReactiveProps(slotProps)))]),
					key: "3"
				} : void 0,
				slots.footer ? {
					name: "footer",
					fn: withCtx(() => [renderSlot(_ctx.$slots, "footer")]),
					key: "4"
				} : void 0
			]), 1032, [
				"id",
				"model-value",
				"items",
				"loading",
				"max-height",
				"data-test-id",
				"content-test-id",
				"search-placeholder",
				"empty-text",
				"extra-popper-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	itemEdit: "_itemEdit_19zjx_1",
	menuContent: "_menuContent_19zjx_5",
	itemLabel: "_itemLabel_19zjx_9",
	itemTrailing: "_itemTrailing_19zjx_17",
	actionDropdown: "_actionDropdown_19zjx_23"
} }]]);
// src/features/ai/shared/components/ChatHistoryDropdownTrigger.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["title"];
var ChatHistoryDropdownTrigger_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ChatHistoryDropdownTrigger",
	props: {
		title: {},
		hideTooltip: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const label = computed(() => props.title || i18n.baseText("instanceAi.sidebar.chatHistory"));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), {
				"as-child": "",
				content: unref(i18n).baseText("instanceAi.sidebar.chatHistory"),
				disabled: !props.title || props.hideTooltip,
				placement: "bottom",
				"show-after": unref(500)
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), mergeProps(_ctx.$attrs, {
					variant: "ghost",
					size: "small",
					icon: "history",
					"icon-size": "large",
					class: _ctx.$style.button,
					"aria-label": label.value
				}), {
					default: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.label),
						title: props.title
					}, toDisplayString(label.value), 11, _hoisted_1)]),
					_: 1
				}, 16, ["class", "aria-label"])]),
				_: 1
			}, 8, [
				"content",
				"disabled",
				"show-after"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	button: "_button_1mpn1_1",
	label: "_label_1mpn1_13"
} }]]);
export { ChatInputBase_default as a, useAttachmentPreviews as i, ChatHistoryDropdown_default as n, chatResourceTokenIcon as r, ChatHistoryDropdownTrigger_default as t };
