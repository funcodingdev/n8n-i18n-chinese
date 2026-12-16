import { $d as createElementBlock, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { Ko as ASSISTANT_AGENT_ID, gR as useI18n, nR as N8nText_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
import { n as AgentChatMessageAttachments_default } from "./tool-output-files-C8Vosf8-.js";
import { n as getShareErrors, r as getSharedFiles } from "./assistantSharedFiles-S6Wdlx0f.js";
// src/features/ai/instanceAi/assistantAgent/AssistantSharedFiles.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantSharedFiles_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantSharedFiles",
	props: { toolCall: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const files = computed(() => getSharedFiles(props.toolCall));
		const errors = computed(() => getShareErrors(props.toolCall));
		return (_ctx, _cache) => {
			return files.value.length ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.sharedFiles),
				"data-testid": "assistant-shared-files"
			}, [createVNode(AgentChatMessageAttachments_default, {
				attachments: files.value,
				"project-id": "",
				"agent-id": unref(ASSISTANT_AGENT_ID)
			}, null, 8, ["attachments", "agent-id"]), (openBlock(true), createElementBlock(Fragment, null, renderList(errors.value, (failure, index) => {
				return openBlock(), createBlock(unref(N8nText_default), {
					key: `${failure.path}-${index}`,
					tag: "div",
					size: "small",
					color: "danger",
					title: failure.error,
					"data-testid": "assistant-shared-files-error"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.assistantAgent.sharedFiles.failed", { interpolate: { path: failure.path } })), 1)]),
					_: 2
				}, 1032, ["title"]);
			}), 128))], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { sharedFiles: "_sharedFiles_l03ih_1" } }]]);
export { AssistantSharedFiles_default as default };
