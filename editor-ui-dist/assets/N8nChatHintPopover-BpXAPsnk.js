import { Af as openBlock, Cp as init_shared_esm_bundler, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Vu as unrefElement, Wf as watch, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, rf as createBaseVNode, ru as Slot, uf as createVNode } from "./vendor-DVQduz7e.js";
import { TD as useStorage, Td as useAgentTelemetry, ay as N8N_CHAT_HINT_DISMISSED_STORAGE_KEYS, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, pL as N8nPopover_default, sz as N8nText_default, xz as useI18n } from "./app-B14ub3uy.js";
// src/app/components/HintPopover.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var HintPopover_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "HintPopover",
	props: {
		storageKey: {},
		active: { type: Boolean },
		title: {},
		body: {},
		testId: {},
		side: { default: "bottom" },
		align: { default: "start" },
		sideOffset: { default: void 0 }
	},
	emits: ["viewed", "dismissed"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const dismissed = useStorage(props.storageKey);
		const open = computed(() => props.active && dismissed.value !== "true");
		const target = useTemplateRef("target");
		let viewEmitted = false;
		watch(open, (isOpen) => {
			if (!isOpen || viewEmitted) return;
			viewEmitted = true;
			emit("viewed");
		}, { immediate: true });
		watch(() => open.value && unrefElement(target), (el) => {
			if (el) el.scrollIntoView({ block: "nearest" });
		}, { flush: "post" });
		function dismiss() {
			if (!open.value) return;
			dismissed.value = "true";
			emit("dismissed");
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
					"data-test-id": props.testId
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
						label: unref(i18n).baseText("generic.gotIt"),
						"data-test-id": `${props.testId}-got-it`,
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
// src/features/agents/components/N8nChatHintPopover.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/N8nChatHintPopover.vue
var N8nChatHintPopover_default = /* @__PURE__ */ defineComponent({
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
		const agentTelemetry = useAgentTelemetry();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(HintPopover_default, {
				"storage-key": unref(N8N_CHAT_HINT_DISMISSED_STORAGE_KEYS)[props.hint],
				active: props.active,
				title: props.title,
				body: props.body,
				"test-id": `n8n-chat-hint-${props.hint}`,
				side: props.side,
				align: props.align,
				"side-offset": props.sideOffset,
				onViewed: _cache[0] || (_cache[0] = ($event) => unref(agentTelemetry).trackViewedN8nChatHint({
					hint: props.hint,
					agentId: props.agentId
				})),
				onDismissed: _cache[1] || (_cache[1] = ($event) => unref(agentTelemetry).trackDismissedN8nChatHint({
					hint: props.hint,
					agentId: props.agentId
				}))
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"storage-key",
				"active",
				"title",
				"body",
				"test-id",
				"side",
				"align",
				"side-offset"
			]);
		};
	}
});
export { HintPopover_default as n, N8nChatHintPopover_default as t };
