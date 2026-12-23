import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $r as useAiGatewayTopUp, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, lz as N8nButton_default, sz as N8nText_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as formatUsd } from "./balance-OoyrNWpE.js";
// src/experiments/gatewayCreditsTopUpNudges/components/LowBalanceChatCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var LowBalanceChatCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "LowBalanceChatCard",
	props: {
		nudge: {},
		subject: {},
		source: {}
	},
	emits: ["dismiss"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { openTopUp } = useAiGatewayTopUp();
		const title = computed(() => i18n.baseText(props.nudge.level === "empty" ? "aiGateway.chatNudge.empty.title" : "aiGateway.chatNudge.low.title"));
		const message = computed(() => {
			const { level, runsLeft, balance } = props.nudge;
			const isAgent = props.subject === "agent";
			if (level === "empty") return i18n.baseText(isAgent ? "aiGateway.chatNudge.empty.message.agent" : "aiGateway.chatNudge.empty.message.automation");
			if (runsLeft > 0) return i18n.baseText(isAgent ? "aiGateway.chatNudge.low.runsLeft.agent" : "aiGateway.chatNudge.low.runsLeft.automation", {
				adjustToNumber: runsLeft,
				interpolate: { count: String(runsLeft) }
			});
			return i18n.baseText(isAgent ? "aiGateway.chatNudge.low.balance.agent" : "aiGateway.chatNudge.low.balance.automation", { interpolate: { balance: formatUsd(balance) } });
		});
		function topUp() {
			emit("dismiss");
			openTopUp({ source: props.source });
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.card),
				"data-test-id": "ai-gateway-low-balance-chat-card"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [
					createVNode(unref(N8nText_default), {
						tag: "p",
						bold: "",
						class: normalizeClass(_ctx.$style.title)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(title.value), 1)]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(N8nText_default), {
						tag: "p",
						size: "small",
						class: normalizeClass(_ctx.$style.message)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(message.value), 1)]),
						_: 1
					}, 8, ["class"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "medium",
						"data-test-id": "ai-gateway-low-balance-chat-not-now",
						"data-attr": "ai-gateway-low-balance-chat-not-now",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("dismiss"))
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("aiGateway.chatNudge.notNow")), 1)]),
						_: 1
					}), createVNode(unref(N8nButton_default), {
						size: "medium",
						"data-test-id": "ai-gateway-low-balance-chat-top-up",
						"data-attr": "ai-gateway-low-balance-chat-top-up",
						onClick: topUp
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("aiGateway.topUpNudge.topUp")), 1)]),
						_: 1
					})], 2)
				], 2)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_143w1_1",
	body: "_body_143w1_6",
	title: "_title_143w1_12",
	message: "_message_143w1_13",
	actions: "_actions_143w1_21"
} }]]);
export { LowBalanceChatCard_default as t };
