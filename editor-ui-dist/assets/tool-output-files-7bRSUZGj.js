import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, ip as reactive, nf as computed, of as createElementBlock, rf as createBaseVNode, uf as createVNode, vf as inject, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { ND as useRootStore, OI as isRecord, dz as N8nIcon_default, ez as AttachmentGroup_default, fz as _plugin_vue_export_helper_default, oc as getChatAttachmentUrl, tz as Attachment_default, xz as useI18n } from "./app-B14ub3uy.js";
import { n as isToolOutputFile } from "./replyFiles-BgnjsTsJ.js";
// src/features/agents/components/agentChatInjectionKeys.ts
/** Provided by `AgentChatPanel` so attachments don't need `projectId`/`agentId`/`channel` props. */
var AGENT_ATTACHMENT_URL_KEY = Symbol("agentAttachmentUrl");
/**
* Sub-agent id → name map from the n8n Chat agent route. Chat-only members lack
* `agent:list`, so `useSubAgentNames` uses this instead of the project agent list.
*/
var AGENT_SUB_AGENT_NAMES_KEY = Symbol("agentSubAgentNames");
/** Provided by a host, such as the Assistant, that has more specific tool labels. */
var AGENT_TOOL_STEP_LABEL_KEY = Symbol("agentToolStepLabel");
/**
* Whether the session timeline shows the cost of a turn in dollars. The Assistant
* hides it when the instance pays with Assistant credits. Without it, the cost shows.
*/
var SESSION_TIMELINE_SHOW_COST_KEY = Symbol("sessionTimelineShowCost");
var SESSION_TIMELINE_FIX_ERRORS_KEY = Symbol("sessionTimelineFixErrors");
var AGENT_CHAT_MARKDOWN_HOST_KEY = Symbol("agentChatMarkdownHost");
// src/features/agents/components/AgentChatMessageAttachments.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["title", "aria-label"];
var AgentChatMessageAttachments_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChatMessageAttachments",
	props: {
		attachments: {},
		projectId: {},
		agentId: {},
		threadId: {}
	},
	setup(__props) {
		const props = __props;
		const rootStore = useRootStore();
		const i18n = useI18n();
		/** Use the API URL when no panel provides a URL builder. */
		const attachmentUrlBuilder = inject(AGENT_ATTACHMENT_URL_KEY, null);
		/** Show an unavailable status for files whose server preview failed. */
		const unavailableKeys = reactive(/* @__PURE__ */ new Set());
		/** Reuse each local preview URL until the component unmounts. */
		const objectUrlsByFile = /* @__PURE__ */ new Map();
		function objectUrlFor(file) {
			let url = objectUrlsByFile.get(file);
			if (!url) {
				url = URL.createObjectURL(file);
				objectUrlsByFile.set(file, url);
			}
			return url;
		}
		function downloadUrl(attachment) {
			if (!attachment.fileId) return void 0;
			if (attachmentUrlBuilder) return attachmentUrlBuilder(attachment.fileId);
			return getChatAttachmentUrl(rootStore.restApiContext, props.projectId, props.agentId, attachment.fileId, "chat", props.threadId);
		}
		function isImage(attachment) {
			return attachment.mimeType.startsWith("image/");
		}
		const items = computed(() => props.attachments.map((attachment, index) => {
			const href = downloadUrl(attachment);
			let imageSrc;
			if (isImage(attachment)) {
				if (href) imageSrc = href;
				else if (attachment.file) imageSrc = objectUrlFor(attachment.file);
			}
			return {
				key: attachment.fileId ?? `local-${index}`,
				attachment,
				imageSrc,
				href
			};
		}));
		onBeforeUnmount(() => {
			for (const url of objectUrlsByFile.values()) URL.revokeObjectURL(url);
			objectUrlsByFile.clear();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(AttachmentGroup_default), {
				class: normalizeClass(_ctx.$style.attachments),
				"data-testid": "agent-chat-message-attachments"
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default"), (openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (item) => {
					return openBlock(), createElementBlock(Fragment, { key: item.key }, [unavailableKeys.has(item.key) ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass([_ctx.$style.fileChip, _ctx.$style.unavailable]),
						title: item.attachment.fileName,
						"aria-label": `${item.attachment.fileName}, ${unref(i18n).baseText("agents.chat.attachments.unavailable")}`,
						role: "img",
						"data-testid": "agent-chat-attachment-unavailable"
					}, [
						createVNode(unref(N8nIcon_default), {
							icon: "triangle-alert",
							size: "small",
							"aria-hidden": "true"
						}),
						createBaseVNode("span", { class: normalizeClass(_ctx.$style.fileName) }, toDisplayString(item.attachment.fileName), 3),
						createBaseVNode("span", { class: normalizeClass(_ctx.$style.fileSize) }, toDisplayString(unref(i18n).baseText("agents.chat.attachments.unavailable")), 3)
					], 10, _hoisted_1)) : (openBlock(), createBlock(unref(Attachment_default), {
						key: 1,
						"file-name": item.attachment.fileName,
						"mime-type": item.attachment.mimeType,
						"size-bytes": item.attachment.sizeBytes,
						src: item.imageSrc,
						href: item.href,
						download: !isImage(item.attachment) ? item.attachment.fileName : void 0,
						"is-removable": false,
						onError: ($event) => item.href && unavailableKeys.add(item.key)
					}, null, 8, [
						"file-name",
						"mime-type",
						"size-bytes",
						"src",
						"href",
						"download",
						"onError"
					]))], 64);
				}), 128))]),
				_: 3
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	attachments: "_attachments_14lsf_7",
	fileChip: "_fileChip_14lsf_14",
	fileName: "_fileName_14lsf_27",
	fileSize: "_fileSize_14lsf_34",
	unavailable: "_unavailable_14lsf_39"
} }]]);
// src/features/agents/utils/tool-output-files.ts
/** Read the `files` that a workflow or node tool lists in its output. */
function getToolOutputAttachments(output) {
	if (!isRecord(output) || !Array.isArray(output.files)) return [];
	return output.files.filter(isToolOutputFile);
}
export { AGENT_SUB_AGENT_NAMES_KEY as a, SESSION_TIMELINE_SHOW_COST_KEY as c, AGENT_CHAT_MARKDOWN_HOST_KEY as i, AgentChatMessageAttachments_default as n, AGENT_TOOL_STEP_LABEL_KEY as o, AGENT_ATTACHMENT_URL_KEY as r, SESSION_TIMELINE_FIX_ERRORS_KEY as s, getToolOutputAttachments as t };
