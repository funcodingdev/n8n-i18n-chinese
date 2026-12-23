import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, nf as computed, rf as createBaseVNode } from "./vendor-DVQduz7e.js";
import { VI as AiActivityStep_default, fz as _plugin_vue_export_helper_default, xz as useI18n } from "./app-B14ub3uy.js";
import { i as parseAssistantAutoApproval, n as autoApprovalReason, t as autoApprovalLabel } from "./autoApproval-n_QVswSL.js";
// src/features/ai/instanceAi/assistantAgent/AssistantAutoApprovalStep.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantAutoApprovalStep_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantAutoApprovalStep",
	props: {
		event: {},
		message: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const approval = computed(() => parseAssistantAutoApproval(props.event));
		return (_ctx, _cache) => {
			return approval.value ? (openBlock(), createBlock(unref(AiActivityStep_default), {
				key: 0,
				label: unref(autoApprovalLabel)(unref(i18n), approval.value),
				"data-test-id": "assistant-auto-approval"
			}, {
				default: withCtx(() => [createBaseVNode("p", { class: normalizeClass(_ctx.$style.reason) }, toDisplayString(unref(autoApprovalReason)(unref(i18n), approval.value)), 3)]),
				_: 1
			}, 8, ["label"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { reason: "_reason_1uhot_1" } }]]);
export { AssistantAutoApprovalStep_default as default };
