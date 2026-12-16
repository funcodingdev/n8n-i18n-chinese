import { $d as createElementBlock, $f as ref, Bf as withDirectives, Cf as openBlock, Ff as useTemplateRef, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Jd as Teleport, Lf as watch, Nd as Transition, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Vd as vModelText, Wd as withModifiers, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, hf as nextTick, jp as normalizeStyle, kf as resolveDynamicComponent, kp as normalizeClass, nf as createTextVNode, rd as useResizeObserver, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $n as getClientBrand, Lt as useBuildManuallyByDefaultStore, Nn as useInstanceAiHandoff, PE as useToast, RL as N8nSendStopButton_default, Xn as useMCPStore, gR as useI18n, iR as N8nButton_default, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default, xn as ensurePersonalProjectId } from "./app-CZfoQdN6.js";
// src/experiments/buildManuallyByDefault/components/EmptyCanvasComposer.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = [
	"aria-label",
	"placeholder",
	"disabled"
];
var _hoisted_2 = ["inert"];
var ASSISTANT_BUTTON_SELECTOR = "[data-test-id=\"instance-ai-canvas-action-button\"]";
var MAX_INPUT_LINES = 8;
var MIN_ACTIVE_LINES = 3;
var EmptyCanvasComposer_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "EmptyCanvasComposer",
	props: { isCanvasEmpty: { type: Boolean } },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const toast = useToast();
		const store = useBuildManuallyByDefaultStore();
		const mcpStore = useMCPStore();
		const { startThread } = useInstanceAiHandoff();
		const claudeIcon = getClientBrand("Claude").icon;
		const formRef = useTemplateRef("form");
		const inputRef = useTemplateRef("input");
		const flightRef = useTemplateRef("flight");
		const flightDotRef = useTemplateRef("flightDot");
		const prompt = ref("");
		const isSending = ref(false);
		const hasText = computed(() => prompt.value.trim().length > 0);
		const isFocused = ref(false);
		/** The "or connect" row collapses while the user writes a prompt. */
		const isConnectRowHidden = computed(() => isFocused.value || hasText.value);
		/** True when the input shows more than one line. The composer is a pill until then. */
		const isMultiline = ref(false);
		/**
		* Sizes the input: one line while it is empty and has no focus, otherwise
		* MIN_ACTIVE_LINES to MAX_INPUT_LINES lines.
		* Returns true when the input switched between one line and more.
		*/
		function resizeInput() {
			const input = inputRef.value;
			if (!input) return false;
			if (input.value === "" && !isFocused.value) {
				const wasMultiline = isMultiline.value;
				isMultiline.value = false;
				input.style.height = "";
				return wasMultiline;
			}
			const lineHeight = parseFloat(getComputedStyle(input).lineHeight);
			if (!lineHeight) return false;
			if (input.value === "") {
				const style = getComputedStyle(input);
				return setInputLines(input, MIN_ACTIVE_LINES, lineHeight, parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) || 0);
			}
			const previousHeight = getComputedStyle(input).height;
			const transition = input.style.transition;
			input.style.transition = "none";
			input.style.height = "0";
			const style = getComputedStyle(input);
			const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) || 0;
			const lines = Math.round((input.scrollHeight - padding) / lineHeight);
			input.style.height = previousHeight;
			input.offsetHeight;
			input.style.transition = transition;
			return setInputLines(input, Math.max(lines, MIN_ACTIVE_LINES), lineHeight, padding);
		}
		function setInputLines(input, lines, lineHeight, padding) {
			const wasMultiline = isMultiline.value;
			isMultiline.value = true;
			input.style.height = `${Math.min(lines, MAX_INPUT_LINES) * lineHeight + padding}px`;
			return !wasMultiline;
		}
		async function fitInput() {
			await nextTick();
			if (resizeInput()) {
				await nextTick();
				resizeInput();
			}
		}
		watch(prompt, fitInput);
		watch(isFocused, fitInput);
		watch(inputRef, (input) => {
			if (!input) isFocused.value = false;
			else fitInput();
		});
		let formWidth = 0;
		useResizeObserver(formRef, ([entry]) => {
			const width = entry.contentRect.width;
			if (width === formWidth) return;
			formWidth = width;
			fitInput();
		});
		/** Start and end of the dot that flies from the composer to the Assistant button. */
		const flight = ref(null);
		function onShown() {
			store.trackComposerShown();
			store.refreshConnectedMcpClients();
		}
		onMounted(() => {
			if (props.isCanvasEmpty) onShown();
		});
		function prefersReducedMotion() {
			return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
		}
		async function flyToAssistantButton() {
			const form = formRef.value;
			const target = document.querySelector(ASSISTANT_BUTTON_SELECTOR);
			if (!form || !target || prefersReducedMotion()) return;
			const formRect = form.getBoundingClientRect();
			const targetRect = target.getBoundingClientRect();
			flight.value = {
				x: targetRect.left + targetRect.width / 2,
				fromY: formRect.top + formRect.height / 2,
				toY: targetRect.top + targetRect.height / 2
			};
			await nextTick();
			const outer = flightRef.value;
			const dot = flightDotRef.value;
			if (!outer || !dot) {
				flight.value = null;
				return;
			}
			const timing = {
				duration: 680,
				delay: 120,
				fill: "both"
			};
			const move = outer.animate([{ transform: "translateY(0)" }, { transform: `translateY(${flight.value.toY - flight.value.fromY}px)` }], {
				...timing,
				easing: "cubic-bezier(0.45, 0, 0.2, 1)"
			});
			dot.animate([
				{
					opacity: 0,
					transform: "scale(0.55)",
					offset: 0
				},
				{
					opacity: 1,
					transform: "scale(1.08)",
					offset: .14
				},
				{
					opacity: 1,
					transform: "scale(1)",
					offset: .3
				},
				{
					opacity: 1,
					transform: "scale(0.96)",
					offset: .86
				},
				{
					opacity: 0,
					transform: "scale(0.9)",
					offset: 1
				}
			], {
				...timing,
				easing: "linear"
			});
			move.onfinish = () => {
				flight.value = null;
			};
		}
		watch(() => props.isCanvasEmpty, (isEmpty, wasEmpty) => {
			if (isEmpty === wasEmpty) return;
			if (isEmpty) {
				onShown();
				return;
			}
			flyToAssistantButton();
			store.minimizeComposer();
		});
		async function onSubmit() {
			const message = prompt.value.trim();
			if (!message || isSending.value) return;
			isSending.value = true;
			try {
				const projectId = await ensurePersonalProjectId();
				if (!projectId) {
					showStartFailed();
					return;
				}
				if (await startThread(projectId, message, { kind: "user_typed" }, {
					source: "empty_canvas_composer",
					origin: "internal"
				}) !== "started") return;
				store.trackComposerPromptSent(message);
				prompt.value = "";
			} catch {
				showStartFailed();
			} finally {
				isSending.value = false;
			}
		}
		function showStartFailed() {
			toast.showError(new Error(i18n.baseText("experiments.buildManuallyByDefault.composer.startFailed.message")), i18n.baseText("experiments.buildManuallyByDefault.composer.startFailed.title"));
		}
		function onKeyDown(event) {
			if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
			event.preventDefault();
			onSubmit();
		}
		async function onConnectOptionClick(client) {
			store.trackConnectOptionClicked(client);
			const opensConnectDialog = client === "claude" && mcpStore.mcpAccessEnabled;
			if (!await router.push({ name: "McpSettings" }) && opensConnectDialog) mcpStore.openConnectPopover();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.root) }, [createVNode(Transition, { name: _ctx.$style.barTransition }, {
				default: withCtx(() => [__props.isCanvasEmpty ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.bar),
					"data-test-id": "empty-canvas-composer",
					onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"])),
					onMousedown: _cache[6] || (_cache[6] = withModifiers(() => {}, ["stop"]))
				}, [createBaseVNode("form", {
					ref: "form",
					class: normalizeClass([_ctx.$style.form, { [_ctx.$style.formMultiline]: isMultiline.value }]),
					onSubmit: withModifiers(onSubmit, ["prevent"])
				}, [withDirectives(createBaseVNode("textarea", {
					ref: "input",
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => prompt.value = $event),
					class: normalizeClass([
						_ctx.$style.textarea,
						"ignore-key-press-canvas",
						"ignore-key-press-node-creator"
					]),
					rows: "1",
					"aria-label": unref(i18n).baseText("experiments.buildManuallyByDefault.composer.label"),
					placeholder: unref(i18n).baseText("experiments.buildManuallyByDefault.composer.placeholder"),
					disabled: isSending.value,
					"data-test-id": "empty-canvas-composer-input",
					"data-attr": "empty-canvas-composer-input",
					onKeydown: onKeyDown,
					onFocus: _cache[1] || (_cache[1] = ($event) => isFocused.value = true),
					onBlur: _cache[2] || (_cache[2] = ($event) => isFocused.value = false)
				}, null, 42, _hoisted_1), [[vModelText, prompt.value]]), createVNode(unref(N8nSendStopButton_default), {
					class: normalizeClass(_ctx.$style.send),
					disabled: !hasText.value || isSending.value,
					"send-button-test-id": "empty-canvas-composer-send",
					"data-attr": "empty-canvas-composer-send",
					onSend: onSubmit
				}, null, 8, ["class", "disabled"])], 34), unref(store).showConnectRow ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([_ctx.$style.connectRow, { [_ctx.$style.connectRowHidden]: isConnectRowHidden.value }]),
					inert: isConnectRowHidden.value || void 0,
					"data-test-id": "empty-canvas-composer-connect-row"
				}, [
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.connectLabel) }, toDisplayString(unref(i18n).baseText("experiments.buildManuallyByDefault.composer.orConnect")), 3),
					createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "medium",
						"data-test-id": "empty-canvas-composer-connect-claude",
						"data-attr": "empty-canvas-composer-connect-claude",
						onClick: _cache[3] || (_cache[3] = ($event) => onConnectOptionClick("claude"))
					}, {
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass([_ctx.$style.option, _ctx.$style.optionClaude]) }, [unref(claudeIcon) ? (openBlock(), createBlock(resolveDynamicComponent(unref(claudeIcon)), {
							key: 0,
							class: normalizeClass(_ctx.$style.claudeIcon),
							"aria-hidden": "true"
						}, null, 8, ["class"])) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(unref(i18n).baseText("experiments.buildManuallyByDefault.composer.claude")), 1)], 2)]),
						_: 1
					}),
					createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "medium",
						"data-test-id": "empty-canvas-composer-connect-other",
						"data-attr": "empty-canvas-composer-connect-other",
						onClick: _cache[4] || (_cache[4] = ($event) => onConnectOptionClick("other_assistants"))
					}, {
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.option) }, [createVNode(unref(N8nIcon_default), {
							icon: "mcp",
							size: 14,
							"aria-hidden": "true"
						}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("experiments.buildManuallyByDefault.composer.otherAssistants")), 1)], 2)]),
						_: 1
					})
				], 10, _hoisted_2)) : createCommentVNode("", true)], 34)) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["name"]), (openBlock(), createBlock(Teleport, { to: "body" }, [flight.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				ref_key: "flight",
				ref: flight,
				class: normalizeClass(_ctx.$style.flight),
				style: normalizeStyle({
					left: `${flight.value.x}px`,
					top: `${flight.value.fromY}px`
				}),
				"aria-hidden": "true"
			}, [createBaseVNode("div", {
				ref: "flightDot",
				class: normalizeClass(_ctx.$style.flightDot)
			}, [createVNode(unref(N8nIcon_default), {
				icon: "n8n-assistant",
				size: 16
			})], 2)], 6)) : createCommentVNode("", true)]))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	root: "_root_127af_124",
	bar: "_bar_127af_132",
	form: "_form_127af_155",
	textarea: "_textarea_127af_186",
	formMultiline: "_formMultiline_127af_191",
	send: "_send_127af_255",
	connectRow: "_connectRow_127af_259",
	connectRowHidden: "_connectRowHidden_127af_276",
	connectLabel: "_connectLabel_127af_284",
	option: "_option_127af_292",
	optionClaude: "_optionClaude_127af_298",
	claudeIcon: "_claudeIcon_127af_302",
	barTransition: "_barTransition_127af_308",
	flight: "_flight_127af_324",
	flightDot: "_flightDot_127af_330"
} }]]);
export { EmptyCanvasComposer_default as default };
