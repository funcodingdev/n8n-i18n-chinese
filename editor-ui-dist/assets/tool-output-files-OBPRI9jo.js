import { Cf as withCtx, Fd as createBlock, Ff as reactive, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, Yd as inject, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, tf as onBeforeUnmount, uf as renderSlot, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, IT as useRootStore, QN as isRecord, TI as N8nIcon_default, hI as Attachment_default, mI as AttachmentGroup_default, qs as getChatAttachmentUrl } from "./app-l3tm443v.js";
// src/features/ai/shared/agentsChat/replyFiles.ts
function isToolOutputFile(value) {
	return isRecord(value) && typeof value.fileId === "string" && typeof value.fileName === "string" && typeof value.mimeType === "string" && typeof value.sizeBytes === "number";
}
function readFiles(result) {
	if (!isRecord(result) || result.ok !== true) return [];
	if (Array.isArray(result.files)) return result.files.filter(isToolOutputFile);
	if (!Array.isArray(result.results)) return [];
	return result.results.flatMap((entry) => isRecord(entry) ? readFiles(entry.result) : []);
}
/** The files of an interactive card. The resume output has only the user's answer, so they stay in the suspend payload. */
function readSuspendFiles(payload) {
	if (!isRecord(payload) || payload.type !== "integration_action") return [];
	return Array.isArray(payload.files) ? payload.files.filter(isToolOutputFile) : [];
}
/** The files that the agent sent with its reply through the n8n Chat `respond` action. */
function getReplyAttachments(toolCall) {
	if (toolCall.tool !== "chat_action") return [];
	return [...readSuspendFiles(toolCall.suspendPayload), ...readFiles(toolCall.output)];
}
/** The reply files of a tool call that are not in `known` yet. Each file comes one time. */
function newReplyAttachments(known, toolCall) {
	const seen = new Set(known?.map((attachment) => attachment.fileId));
	return getReplyAttachments(toolCall).filter((file) => {
		if (seen.has(file.fileId)) return false;
		seen.add(file.fileId);
		return true;
	});
}
/** Add the reply files of a tool call to the message. */
function addReplyAttachments(message, toolCall) {
	const added = newReplyAttachments(message.attachments, toolCall);
	if (added.length > 0) message.attachments = [...message.attachments ?? [], ...added];
}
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
	attachments: "_attachments_sznzl_3",
	fileChip: "_fileChip_sznzl_10",
	fileName: "_fileName_sznzl_23",
	fileSize: "_fileSize_sznzl_30",
	unavailable: "_unavailable_sznzl_35"
} }]]);
// src/features/agents/utils/tool-output-files.ts
/** Read the `files` that a workflow or node tool lists in its output. */
function getToolOutputAttachments(output) {
	if (!isRecord(output) || !Array.isArray(output.files)) return [];
	return output.files.filter(isToolOutputFile);
}
export { AGENT_SUB_AGENT_NAMES_KEY as a, addReplyAttachments as c, AGENT_CHAT_MARKDOWN_HOST_KEY as i, newReplyAttachments as l, AgentChatMessageAttachments_default as n, AGENT_TOOL_STEP_LABEL_KEY as o, AGENT_ATTACHMENT_URL_KEY as r, SESSION_TIMELINE_SHOW_COST_KEY as s, getToolOutputAttachments as t };
