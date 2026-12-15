import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Pd as createBaseVNode, Pl as Slot, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, uf as renderSlot, vp as toDisplayString, xf as watch, yf as useTemplateRef, yu as unrefElement } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, EI as _plugin_vue_export_helper_default, FI as useI18n, NP as N8nPopover_default, OT as useStorage, mu as useAgentTelemetry, xI as N8nText_default, y_ as N8N_CHAT_HINT_DISMISSED_STORAGE_KEYS } from "./app-l3tm443v.js";
// src/features/agents/components/N8nChatHintPopover.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var N8nChatHintPopover_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "N8nChatHintPopover",
	props: {
		hint: {},
		active: { type: Boolean },
		title: {},
		body: {},
		agentId: { default: void 0 },
		side: { default: "bottom" },
		align: { default: "start" },
		sideOffset: { default: void 0 }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const agentTelemetry = useAgentTelemetry();
		const dismissed = useStorage(N8N_CHAT_HINT_DISMISSED_STORAGE_KEYS[props.hint]);
		const open = computed(() => props.active && dismissed.value !== "true");
		const target = useTemplateRef("target");
		let viewTracked = false;
		watch(open, (isOpen) => {
			if (!isOpen || viewTracked) return;
			viewTracked = true;
			agentTelemetry.trackViewedN8nChatHint({
				hint: props.hint,
				agentId: props.agentId
			});
		}, { immediate: true });
		watch(() => open.value && unrefElement(target), (el) => {
			if (el) el.scrollIntoView({ block: "nearest" });
		}, { flush: "post" });
		function dismiss() {
			if (!open.value) return;
			dismissed.value = "true";
			agentTelemetry.trackDismissedN8nChatHint({
				hint: props.hint,
				agentId: props.agentId
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				open: open.value,
				side: props.side,
				align: props.align,
				"side-offset": props.sideOffset,
				"hide-when-detached": "",
				"show-arrow": "",
				"enable-scrolling": false,
				"suppress-auto-focus": "",
				width: "calc(var(--spacing--5xl) + var(--spacing--3xl))"
			}, {
				trigger: withCtx(() => [createVNode(unref(Slot), {
					ref_key: "target",
					ref: target
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 512)]),
				content: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.hint),
					"data-test-id": `n8n-chat-hint-${props.hint}`
				}, [
					createVNode(unref(N8nText_default), {
						bold: "",
						size: "medium",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(props.title), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(props.body), 1)]),
						_: 1
					}),
					createVNode(unref(N8nButton_default), {
						size: "small",
						variant: "outline",
						label: unref(i18n).baseText("agents.n8nChatHint.gotIt"),
						"data-test-id": `n8n-chat-hint-${props.hint}-got-it`,
						onClick: dismiss
					}, null, 8, ["label", "data-test-id"])
				], 10, _hoisted_1)]),
				_: 3
			}, 8, [
				"open",
				"side",
				"align",
				"side-offset"
			]);
		};
	}
}), [["__cssModules", { "$style": { hint: "_hint_1x8pa_1" } }]]);
export { N8nChatHintPopover_default as t };
