const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NodeCreator-BMI-8Ao3.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CJkLxfgM.js","assets/vendor-CB64RKTG.css","assets/app-CZfoQdN6.js","assets/app-CZk_Lf68.css","assets/useActions-XMEtxQFm.js","assets/verified-ChN07pCs.js","assets/AgentPersonalisationIcon-B7M9pVBv.js","assets/AgentPersonalisationIcon-BBonwVeH.css","assets/ContactAdministratorToInstall-MXIKEmN3.js","assets/ContactAdministratorToInstall-Og65k0c9.css","assets/CommunityNodeUpdateInfo-BeamIL5h.js","assets/communityNodes.utils-CH-ZeEHH.js","assets/CommunityNodeUpdateInfo-DpSWEC6d.css","assets/GatewayCreditsPromotion-E6k-2aOp.js","assets/GatewayCreditsPromotion-DS4daa6B.css","assets/useIntersectionObserver-ZWdO-htn.js","assets/useIntersectionObserver-B7MpR0iY.js","assets/McpRegistrySuggestionFooter-CwBHc4di.js","assets/McpRegistrySuggestionFooter-D0P6EEwl.css","assets/useInstallNode-DXnofhj7.js","assets/NodeCreator-CoETTfWp.css"])))=>i.map(i=>d[i]);
import { $d as createElementBlock, $f as ref, Cf as openBlock, Ef as renderSlot, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, hf as nextTick, if as defineAsyncComponent, kp as normalizeClass, nf as createTextVNode, qd as Suspense, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $i as useAssistantStore, BE as useTelemetry, EC as isNodeCreatorOpenFromConnection, Fm as useNodeTypesStore, Gi as useInstanceAiEditorCapability, Ig as useWorkflowId, Kp as useEditorContext, Lt as useBuildManuallyByDefaultStore, Op as useFocusPanelStore, Qi as useChatPanelStore, WE as useSettingsStore, ZL as N8nTooltip_default, cf as useNodeCreatorStore, eb as useUIStore, fR as __vitePreload, fy as getMidCanvasPosition, gR as useI18n, iR as N8nButton_default, kd as useSetupPanelStore, mL as N8nButtonList_default, mr as KeyboardShortcutTooltip_default, oR as N8nIcon_default, rR as N8nIconButton_default, sR as _plugin_vue_export_helper_default, tw as STICKY_NODE_TYPE, uI as N8nPopover_default, xC as NODE_CREATOR_OPEN_SOURCES } from "./app-CZfoQdN6.js";
import { t as useActions } from "./useActions-XMEtxQFm.js";
import { n as useNodeCreatorShortcutCoachmark } from "./useNodeCreatorShortcutCoachmark-CK29HL9G.js";
// src/features/shared/nodeCreator/components/NodeCreatorShortcutCoachmark.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { class: "node-creator-shortcut-coachmark__header" };
var _hoisted_2 = { class: "node-creator-shortcut-coachmark__title" };
var _hoisted_3 = { class: "node-creator-shortcut-coachmark__body" };
var _hoisted_4 = { class: "node-creator-shortcut-coachmark__footer" };
// src/features/shared/nodeCreator/components/NodeCreatorShortcutCoachmark.vue
var NodeCreatorShortcutCoachmark_default = /* @__PURE__ */ defineComponent({
	__name: "NodeCreatorShortcutCoachmark",
	props: { visible: { type: Boolean } },
	emits: ["dismiss"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				open: __props.visible,
				"show-arrow": true,
				"enable-scrolling": false,
				"suppress-auto-focus": true,
				side: "left",
				align: "center",
				"side-offset": 8,
				"z-index": 2200,
				"content-class": "node-creator-shortcut-coachmark"
			}, {
				trigger: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				content: withCtx(() => [
					createBaseVNode("div", _hoisted_1, [createBaseVNode("span", _hoisted_2, toDisplayString(unref(i18n).baseText("nodeCreator.shortcutCoachmark.title")), 1)]),
					createBaseVNode("p", _hoisted_3, toDisplayString(unref(i18n).baseText("nodeCreator.shortcutCoachmark.body")), 1),
					createBaseVNode("div", _hoisted_4, [createVNode(unref(N8nButton_default), {
						size: "small",
						label: unref(i18n).baseText("nodeCreator.shortcutCoachmark.gotIt"),
						class: "node-creator-shortcut-coachmark__button",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("dismiss"))
					}, null, 8, ["label"])])
				]),
				_: 3
			}, 8, ["open"]);
		};
	}
});
// src/experiments/buildManuallyByDefault/components/AssistantButtonHighlight.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var TIP_DELAY_MS = 560;
var AssistantButtonHighlight_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantButtonHighlight",
	setup(__props) {
		const i18n = useI18n();
		const store = useBuildManuallyByDefaultStore();
		const isHighlighted = ref(false);
		/** 'closing' holds the tooltip closed for one tick before it goes back to hover control. */
		const tipState = ref("hidden");
		let showTimer;
		let hideTimer;
		const tipVisible = computed(() => {
			if (tipState.value === "shown") return true;
			if (tipState.value === "closing") return false;
		});
		const tipContent = computed(() => tipState.value === "shown" ? i18n.baseText("experiments.buildManuallyByDefault.assistantButton.tip") : void 0);
		function clearTimers() {
			clearTimeout(showTimer);
			clearTimeout(hideTimer);
		}
		async function hideTip() {
			isHighlighted.value = false;
			if (tipState.value === "hidden") return;
			tipState.value = "closing";
			await nextTick();
			if (tipState.value === "closing") tipState.value = "hidden";
		}
		watch(() => store.isAssistantButtonHighlightPending, async (isPending) => {
			if (!isPending || !store.consumeAssistantButtonHighlight()) return;
			clearTimers();
			if (isHighlighted.value) {
				isHighlighted.value = false;
				await nextTick();
				await new Promise((resolve) => requestAnimationFrame(() => resolve()));
			}
			if (tipState.value === "shown") {
				tipState.value = "closing";
				await nextTick();
				tipState.value = "hidden";
			}
			isHighlighted.value = true;
			showTimer = setTimeout(() => {
				tipState.value = "shown";
			}, TIP_DELAY_MS);
			hideTimer = setTimeout(() => {
				hideTip();
			}, 4560);
		}, { immediate: true });
		onBeforeUnmount(clearTimers);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass([_ctx.$style.wrapper, { [_ctx.$style.highlighted]: isHighlighted.value }]) }, [renderSlot(_ctx.$slots, "default", {
				tipVisible: tipVisible.value,
				tipContent: tipContent.value
			})], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_1dpuf_1",
	highlighted: "_highlighted_1dpuf_8",
	highlight: "_highlight_1dpuf_8",
	tint: "_tint_1dpuf_1"
} }]]);
// src/features/shared/nodeCreator/views/NodeCreation.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var NodeCreation_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeCreation",
	props: {
		nodeViewScale: {},
		createNodeActive: {
			type: Boolean,
			default: false
		},
		focusPanelActive: { type: Boolean }
	},
	emits: [
		"addNodes",
		"addEmptyGroup",
		"toggleNodeCreator",
		"close"
	],
	setup(__props, { emit: __emit }) {
		const LazyNodeCreator = defineAsyncComponent(async () => await __vitePreload(() => import("./NodeCreator-BMI-8Ao3.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])));
		const props = __props;
		const emit = __emit;
		const uiStore = useUIStore();
		const nodeTypesStore = useNodeTypesStore();
		const focusPanelStore = useFocusPanelStore();
		const setupPanelStore = useSetupPanelStore();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const assistantStore = useAssistantStore();
		const chatPanelStore = useChatPanelStore();
		const workflowId = useWorkflowId();
		const settingsStore = useSettingsStore();
		const nodeCreatorStore = useNodeCreatorStore();
		const { getAddedNodesAndConnections } = useActions();
		const { shouldShowCoachmark, onDismissCoachmark } = useNodeCreatorShortcutCoachmark();
		const sidePanelTooltip = computed(() => {
			if (setupPanelStore.isFeatureEnabled) return i18n.baseText("nodeView.openSidePanel");
			return i18n.baseText("nodeView.openFocusPanel");
		});
		function openNodeCreator() {
			emit("toggleNodeCreator", {
				source: NODE_CREATOR_OPEN_SOURCES.ADD_NODE_BUTTON,
				createNodeActive: true
			});
		}
		function addStickyNote() {
			if (document.activeElement) document.activeElement.blur();
			const offset = [...uiStore.nodeViewOffsetPosition];
			const position = getMidCanvasPosition(props.nodeViewScale, offset);
			position[0] -= 120;
			position[1] -= 80;
			emit("addNodes", getAddedNodesAndConnections([{
				type: STICKY_NODE_TYPE,
				position
			}]));
		}
		function addEmptyGroup() {
			if (document.activeElement) document.activeElement.blur();
			emit("addEmptyGroup", isNodeCreatorOpenFromConnection(nodeCreatorStore.openSource));
		}
		function closeNodeCreator(hasAddedNodes = false) {
			if (props.createNodeActive) emit("toggleNodeCreator", {
				createNodeActive: false,
				hasAddedNodes
			});
			emit("close");
		}
		function nodeTypeSelected(value) {
			emit("addNodes", getAddedNodesAndConnections(value));
			closeNodeCreator(true);
		}
		function emptyGroupSelected() {
			addEmptyGroup();
			closeNodeCreator(true);
		}
		function toggleFocusPanel() {
			focusPanelStore.toggleFocusPanel();
			telemetry.track(focusPanelStore.focusPanelActive ? "User opened focus panel" : "User closed focus panel", {
				source: "canvasButton",
				parameters: focusPanelStore.focusedNodeParametersInTelemetryFormat
			});
		}
		const { aiAssistant, aiBuilder, instanceAi } = useEditorContext();
		const instanceAiCapability = useInstanceAiEditorCapability();
		async function onInstanceAiCanvasActionClick() {
			await instanceAiCapability.openWorkflow?.("canvas_action_button");
		}
		async function onAskAssistantButtonClick() {
			if (aiBuilder.value) await chatPanelStore.toggle({ mode: "builder" });
			else await chatPanelStore.toggle({ mode: "assistant" });
			if (chatPanelStore.isOpen) assistantStore.trackUserOpenedAssistant({
				source: "canvas",
				task: "placeholder",
				has_existing_session: !assistantStore.isSessionEnded,
				workflowId: workflowId.value
			});
		}
		function openCommandBar(event) {
			event.stopPropagation();
			nextTick(() => {
				const keyboardEvent = new KeyboardEvent("keydown", {
					key: "k",
					code: "KeyK",
					metaKey: true,
					bubbles: true,
					cancelable: true
				});
				document.dispatchEvent(keyboardEvent);
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.toolbarColumn),
				"data-test-id": "canvas-toolbar-column"
			}, [renderSlot(_ctx.$slots, "above-toolbar"), !__props.createNodeActive ? (openBlock(), createBlock(unref(N8nButtonList_default), {
				key: 0,
				orientation: "vertical",
				variant: "toolbar",
				class: normalizeClass(_ctx.$style.nodeButtonsWrapper)
			}, {
				default: withCtx(() => [
					createVNode(NodeCreatorShortcutCoachmark_default, {
						visible: unref(shouldShowCoachmark),
						onDismiss: unref(onDismissCoachmark)
					}, {
						default: withCtx(() => [createVNode(KeyboardShortcutTooltip_default, {
							label: unref(i18n).baseText("nodeView.openNodesPanel"),
							shortcut: { keys: ["N"] },
							placement: "left"
						}, {
							default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								variant: "ghost",
								size: "large",
								icon: "plus",
								"aria-label": unref(i18n).baseText("nodeView.openNodesPanel"),
								"data-test-id": "node-creator-plus-button",
								onClick: openNodeCreator
							}, null, 8, ["aria-label"])]),
							_: 1
						}, 8, ["label"])]),
						_: 1
					}, 8, ["visible", "onDismiss"]),
					!unref(settingsStore).isCanvasOnly ? (openBlock(), createBlock(KeyboardShortcutTooltip_default, {
						key: 0,
						label: unref(i18n).baseText("nodeView.openCommandBar"),
						shortcut: {
							keys: ["k"],
							metaKey: true
						},
						placement: "left"
					}, {
						default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							variant: "ghost",
							size: "large",
							icon: "search",
							"aria-label": unref(i18n).baseText("nodeView.openCommandBar"),
							"data-test-id": "command-bar-button",
							onClick: openCommandBar
						}, null, 8, ["aria-label"])]),
						_: 1
					}, 8, ["label"])) : createCommentVNode("", true),
					!unref(nodeTypesStore).isNodeTypeUnavailable(unref("n8n-nodes-base.stickyNote")) ? (openBlock(), createBlock(KeyboardShortcutTooltip_default, {
						key: 1,
						label: unref(i18n).baseText("nodeView.addStickyHint"),
						shortcut: {
							keys: ["s"],
							shiftKey: true
						},
						placement: "left"
					}, {
						default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							variant: "ghost",
							size: "large",
							icon: "sticky-note",
							"aria-label": unref(i18n).baseText("nodeView.addStickyHint"),
							"data-test-id": "add-sticky-button",
							onClick: addStickyNote
						}, null, 8, ["aria-label"])]),
						_: 1
					}, 8, ["label"])) : createCommentVNode("", true),
					createVNode(KeyboardShortcutTooltip_default, {
						label: sidePanelTooltip.value,
						shortcut: {
							keys: ["f"],
							shiftKey: true
						},
						placement: "left"
					}, {
						default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							variant: "ghost",
							size: "large",
							icon: "panel-right",
							"aria-label": sidePanelTooltip.value,
							active: __props.focusPanelActive,
							"data-test-id": "toggle-focus-panel-button",
							onClick: toggleFocusPanel
						}, null, 8, ["aria-label", "active"])]),
						_: 1
					}, 8, ["label"]),
					unref(chatPanelStore).isEditableCanvasView && unref(instanceAi) && !!unref(instanceAiCapability).openWorkflow ? (openBlock(), createBlock(AssistantButtonHighlight_default, { key: 2 }, {
						default: withCtx(({ tipVisible, tipContent }) => [createVNode(unref(N8nTooltip_default), {
							placement: "left",
							content: tipContent ?? unref(i18n).baseText("aiAssistant.openInAssistant"),
							visible: tipVisible
						}, {
							default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								variant: "ghost",
								size: "large",
								icon: "n8n-assistant",
								"aria-label": unref(i18n).baseText("aiAssistant.openInAssistant"),
								"data-test-id": "instance-ai-canvas-action-button",
								onClick: onInstanceAiCanvasActionClick
							}, null, 8, ["aria-label"])]),
							_: 1
						}, 8, ["content", "visible"])]),
						_: 1
					})) : createCommentVNode("", true),
					unref(chatPanelStore).isEditableCanvasView && (unref(aiAssistant) || unref(aiBuilder)) && !unref(instanceAi) ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 3,
						placement: "left"
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("aiAssistant.tooltip")), 1)]),
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "ghost",
							iconOnly: "",
							size: "large",
							"aria-label": unref(i18n).baseText("aiAssistant.tooltip"),
							class: normalizeClass(_ctx.$style.icon),
							"data-test-id": "ask-assistant-canvas-action-button",
							onClick: onAskAssistantButtonClick
						}, {
							default: withCtx(() => [createBaseVNode("div", null, [createVNode(unref(N8nIcon_default), {
								icon: "n8n-assistant",
								size: 18
							})])]),
							_: 1
						}, 8, ["aria-label", "class"])]),
						_: 1
					})) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true)], 2), (openBlock(), createBlock(Suspense, null, {
				default: withCtx(() => [createVNode(unref(LazyNodeCreator), {
					active: __props.createNodeActive,
					onNodeTypeSelected: nodeTypeSelected,
					onEmptyGroupSelected: emptyGroupSelected,
					onCloseNodeCreator: closeNodeCreator
				}, null, 8, ["active"])]),
				_: 1
			}))], 64);
		};
	}
}), [["__cssModules", { "$style": {
	toolbarColumn: "_toolbarColumn_fucnh_1",
	nodeButtonsWrapper: "_nodeButtonsWrapper_fucnh_11",
	icon: "_icon_fucnh_21"
} }]]);
export { NodeCreation_default as default };
