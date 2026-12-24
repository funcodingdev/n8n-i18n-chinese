import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Pf as resolveComponent, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode, ur as require_FileSaver_min } from "./vendor-DVQduz7e.js";
import { ER as CodeBlock_default, OI as isRecord, Uo as base64ToFile, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
// src/features/ai/shared/components/ToolDataBlock/toolContent.utils.ts
var import_FileSaver_min = /* @__PURE__ */ __toESM(require_FileSaver_min(), 1);
var UNTRUSTED_DATA_PATTERN = /^<untrusted_data\b[^>]*>\n([\s\S]*)\n<\/untrusted_data>$/;
function unwrapUntrustedText(text) {
	return UNTRUSTED_DATA_PATTERN.exec(text)?.[1] ?? text;
}
function binaryItem(data, mimeType) {
	if (typeof data !== "string" || typeof mimeType !== "string" || !mimeType) return null;
	return mimeType.startsWith("image/") ? {
		type: "image",
		data,
		mimeType
	} : {
		type: "file",
		data,
		mimeType
	};
}
function toContentItem(item) {
	if (!isRecord(item)) return null;
	switch (item.type) {
		case "text": return typeof item.text === "string" ? {
			type: "text",
			text: unwrapUntrustedText(item.text)
		} : null;
		case "image": return binaryItem(item.data, item.mimeType);
		case "resource": return isRecord(item.resource) ? binaryItem(item.resource.blob, item.resource.mimeType) : null;
		case "file": return isRecord(item.data) && item.data.type === "data" ? binaryItem(item.data.data, item.mediaType) : null;
		case "media":
		case "file-data":
		case "image-data": return binaryItem(item.data, item.mediaType);
		default: return null;
	}
}
function contentParts(value) {
	if (!isRecord(value)) return null;
	if (value.type === "content" && Array.isArray(value.value)) return value.value;
	if (Array.isArray(value.content)) return value.content;
	return null;
}
/**
* Returns the parts of a tool result made of content parts, such as text and
* images from an MCP tool. Returns `null` when the value has another shape, or
* when a part has an unknown type, so that the caller shows the raw value.
*/
function extractToolContent(value) {
	const parts = contentParts(value);
	if (!parts || parts.length === 0) return null;
	const items = [];
	for (const part of parts) {
		const item = toContentItem(part);
		if (!item) return null;
		items.push(item);
	}
	return items;
}
/** A download name for a file part, with an extension when its MIME type gives a simple one. */
function toolContentFileName(mimeType) {
	const subtype = mimeType.split(";")[0].split("/")[1]?.trim().toLowerCase() ?? "";
	return /^[a-z0-9]{1,5}$/.test(subtype) ? `tool-file.${subtype}` : "tool-file";
}
// src/features/ai/shared/components/ToolDataBlock/toolData.utils.ts
/** Above this length, a tool data block shows a cut-off copy so the highlighter does not freeze the browser. */
var MAX_TOOL_DATA_DISPLAY_LENGTH = 1e5;
/**
* Formats a tool input or output for display. Values and JSON strings become
* pretty-printed JSON. Other strings, such as shell output, stay as they are.
*/
function formatToolData(value) {
	if (typeof value === "string") {
		try {
			const parsed = JSON.parse(value);
			if (parsed !== null && typeof parsed === "object") return {
				text: JSON.stringify(parsed, null, 2),
				language: "json"
			};
		} catch {}
		return {
			text: value,
			language: "plaintext"
		};
	}
	const json = JSON.stringify(value, null, 2);
	if (json === void 0) return {
		text: String(value),
		language: "plaintext"
	};
	return {
		text: json,
		language: "json"
	};
}
// src/features/ai/shared/components/ToolDataBlock/ToolDataBlock.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = [
	"src",
	"alt",
	"onError"
];
var ToolDataBlock_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolDataBlock",
	props: { value: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const contentItems = computed(() => extractToolContent(props.value));
		const failedImages = ref(/* @__PURE__ */ new Set());
		watch(contentItems, () => {
			failedImages.value = /* @__PURE__ */ new Set();
		});
		function onImageError(index) {
			failedImages.value = new Set(failedImages.value).add(index);
		}
		const formatted = computed(() => formatToolData(props.value));
		const isTruncated = computed(() => formatted.value.text.length > MAX_TOOL_DATA_DISPLAY_LENGTH);
		const displayText = computed(() => isTruncated.value ? formatted.value.text.slice(0, MAX_TOOL_DATA_DISPLAY_LENGTH) : formatted.value.text);
		const language = computed(() => isTruncated.value ? "plaintext" : formatted.value.language);
		function downloadFull() {
			const { text, language: kind } = formatted.value;
			const blob = new Blob([text], { type: kind === "json" ? "application/json" : "text/plain" });
			(0, import_FileSaver_min.saveAs)(blob, kind === "json" ? "tool-data.json" : "tool-data.txt");
		}
		function downloadFile(data, mimeType) {
			const fileName = toolContentFileName(mimeType);
			(0, import_FileSaver_min.saveAs)(base64ToFile(data, fileName, "application/octet-stream"), fileName);
		}
		return (_ctx, _cache) => {
			const _component_ToolDataBlock = resolveComponent("ToolDataBlock", true);
			return contentItems.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.toolData),
				"data-test-id": "ai-tool-data-content"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(contentItems.value, (item, index) => {
				return openBlock(), createElementBlock(Fragment, { key: index }, [item.type === "text" ? (openBlock(), createBlock(_component_ToolDataBlock, {
					key: 0,
					value: item.text
				}, null, 8, ["value"])) : item.type === "image" && !failedImages.value.has(index) ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.binaryPart)
				}, [createBaseVNode("img", {
					src: `data:${item.mimeType};base64,${item.data}`,
					alt: unref(i18n).baseText("binaryDataDisplay.imagePreview"),
					class: normalizeClass(_ctx.$style.image),
					"data-test-id": "ai-tool-data-image",
					onError: ($event) => onImageError(index)
				}, null, 42, _hoisted_1)], 2)) : (openBlock(), createElementBlock("div", {
					key: 2,
					class: normalizeClass([_ctx.$style.binaryPart, _ctx.$style.file]),
					"data-test-id": "ai-tool-data-file"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.mimeType), 1)]),
					_: 2
				}, 1024), createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "mini",
					label: unref(i18n).baseText("runData.downloadBinaryData"),
					onClick: ($event) => downloadFile(item.data, item.mimeType)
				}, null, 8, ["label", "onClick"])], 2))], 64);
			}), 128))], 2)) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.toolData),
				"data-test-id": "ai-tool-data-block"
			}, [createVNode(unref(CodeBlock_default), {
				code: displayText.value,
				language: language.value,
				class: normalizeClass(_ctx.$style.code)
			}, null, 8, [
				"code",
				"language",
				"class"
			]), isTruncated.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.truncatedNotice)
			}, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("ai.toolData.truncated")), 1)]),
				_: 1
			}), createVNode(unref(N8nButton_default), {
				variant: "outline",
				size: "mini",
				label: unref(i18n).baseText("runData.downloadBinaryData"),
				"data-test-id": "ai-tool-data-download",
				onClick: downloadFull
			}, null, 8, ["label"])], 2)) : createCommentVNode("", true)], 2));
		};
	}
}), [["__cssModules", { "$style": {
	toolData: "_toolData_10s1m_1",
	code: "_code_10s1m_8",
	binaryPart: "_binaryPart_10s1m_14",
	image: "_image_10s1m_21",
	file: "_file_10s1m_28",
	truncatedNotice: "_truncatedNotice_10s1m_29"
} }]]);
export { MAX_TOOL_DATA_DISPLAY_LENGTH as n, formatToolData as r, ToolDataBlock_default as t };
