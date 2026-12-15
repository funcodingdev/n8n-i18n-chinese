import { Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, uP as AiActivityStep_default } from "./app-l3tm443v.js";
import { i as parseAssistantAutoApproval, n as autoApprovalReason, t as autoApprovalLabel } from "./autoApproval-D8vSjr4u.js";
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
