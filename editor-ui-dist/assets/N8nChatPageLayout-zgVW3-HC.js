import { $d as createElementBlock, Cf as openBlock, Ef as renderSlot, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Xd as createBaseVNode, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { Gu as INSTANCE_AI_VIEW, ea as useStandaloneAgentChat, gR as useI18n, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// src/features/agents/n8nChatPage/components/N8nChatPageLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var N8nChatPageLayout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "N8nChatPageLayout",
	props: { fill: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const { isStandaloneAgentChat } = useStandaloneAgentChat();
		function goBack() {
			router.push({ name: INSTANCE_AI_VIEW });
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.page, { [_ctx.$style.fill]: __props.fill }]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.topRow) }, [!unref(isStandaloneAgentChat) ? (openBlock(), createElementBlock("button", {
				key: 0,
				type: "button",
				class: normalizeClass(_ctx.$style.backLink),
				"data-testid": "n8n-chat-back",
				onClick: goBack
			}, [createVNode(unref(N8nIcon_default), {
				icon: "arrow-left",
				size: "small"
			}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("generic.back")), 1)], 2)) : createCommentVNode("", true), _ctx.$slots.leading ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [!unref(isStandaloneAgentChat) ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.divider),
				"aria-hidden": "true"
			}, null, 2)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "leading")], 64)) : createCommentVNode("", true)], 2), createBaseVNode("div", { class: normalizeClass([_ctx.$style.content, { [_ctx.$style.fill]: __props.fill }]) }, [renderSlot(_ctx.$slots, "default")], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	page: "_page_1tew7_1",
	fill: "_fill_1tew7_10",
	topRow: "_topRow_1tew7_14",
	backLink: "_backLink_1tew7_21",
	divider: "_divider_1tew7_36",
	content: "_content_1tew7_42"
} }]]);
export { N8nChatPageLayout_default as t };
