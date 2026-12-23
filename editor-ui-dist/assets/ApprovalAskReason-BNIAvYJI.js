import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { fz as _plugin_vue_export_helper_default, sz as N8nText_default, xz as useI18n } from "./app-B14ub3uy.js";
// src/app/composables/useApprovalCardLabels.ts
init_runtime_core_esm_bundler();
function useApprovalCardLabels() {
	const i18n = useI18n();
	return computed(() => ({
		alwaysAllow: i18n.baseText("instanceAi.confirmation.alwaysAllow"),
		alwaysAllowSuffix: i18n.baseText("instanceAi.confirmation.alwaysAllowSuffix"),
		allowOnce: i18n.baseText("instanceAi.confirmation.approve"),
		deny: i18n.baseText("instanceAi.confirmation.deny"),
		allowed: i18n.baseText("instanceAi.confirmation.approved"),
		denied: i18n.baseText("instanceAi.confirmation.denied"),
		args: i18n.baseText("instanceAi.toolCall.input")
	}));
}
// src/features/ai/shared/components/ApprovalAskReason.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ApprovalAskReason_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ApprovalAskReason",
	props: {
		reason: {},
		description: {}
	},
	setup(__props) {
		/**
		* The details of an approval card that the "Approve for me" mode showed: the
		* description of the action, then why the review asked.
		*/
		const props = __props;
		const i18n = useI18n();
		/** The judge explains its own decision. Each fixed cause has one text. */
		const reasonText = computed(() => {
			switch (props.reason.kind) {
				case "judge": return props.reason.text;
				case "always-ask": return i18n.baseText("instanceAi.approvalAskReason.alwaysAsk");
				case "too-long": return i18n.baseText("instanceAi.approvalAskReason.tooLong");
				case "judge-failed": return i18n.baseText("instanceAi.approvalAskReason.judgeFailed");
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [__props.description ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				step: "sm",
				class: normalizeClass(_ctx.$style.description)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true), createVNode(unref(N8nText_default), {
				tag: "p",
				step: "sm",
				color: "text-light",
				class: normalizeClass(_ctx.$style.reason),
				"data-test-id": "approval-ask-reason"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(reasonText.value), 1)]),
				_: 1
			}, 8, ["class"])]);
		};
	}
}), [["__cssModules", { "$style": {
	description: "_description_ew9qy_2",
	reason: "_reason_ew9qy_6"
} }]]);
export { useApprovalCardLabels as n, ApprovalAskReason_default as t };
