import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { gR as useI18n, sR as _plugin_vue_export_helper_default, zF as AiActivityStep_default } from "./app-CZfoQdN6.js";
import { i as parseAssistantAutoApproval, n as autoApprovalReason, t as autoApprovalLabel } from "./autoApproval-ByiDDirI.js";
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
