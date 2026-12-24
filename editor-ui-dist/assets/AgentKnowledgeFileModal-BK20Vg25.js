import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, DA as ALLOWED_AGENT_FILE_EXTENSIONS, DI as VisuallyHidden_default, Ik as getKnowledgeContentFileName, Lk as KNOWLEDGE_FILE_CONTENT_MAX_BYTES, MD as useSettingsStore, OA as MAX_AGENT_FILE_SIZE_BYTES, SI as DialogDescription_default, Td as useAgentTelemetry, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, gz as toMb, hz as formatMbOrGb, kA as MAX_AGENT_KNOWLEDGE_BASE_SIZE_BYTES, lz as N8nButton_default, sz as N8nText_default, vI as Loading_default, xz as useI18n, yI as AlertDialog_default, yR as N8nCallout_default } from "./app-f9PnIkQ4.js";
import { t as AgentModal_default } from "./AgentModal-nrTqIxPC.js";
// src/features/shared/knowledge/knowledgeUploadChecks.ts
/** The limits of the backend at default configuration, for module settings without a knowledge entry. */
var DEFAULT_KNOWLEDGE_UPLOAD_LIMITS = {
	maxFileSizeBytes: MAX_AGENT_FILE_SIZE_BYTES,
	maxFilesPerUpload: 10,
	maxTotalSizeBytes: MAX_AGENT_KNOWLEDGE_BASE_SIZE_BYTES
};
var allowedExtensions = new Set(ALLOWED_AGENT_FILE_EXTENSIONS);
function hasAllowedExtension(fileName) {
	const dot = fileName.lastIndexOf(".");
	return dot > 0 && allowedExtensions.has(fileName.slice(dot).toLowerCase());
}
/**
* Applies the upload checks of the server before the request, because the server
* applies them only after it receives the whole file.
*/
function checkKnowledgeUpload(files, limits, existingSizeBytes) {
	const result = {
		accepted: [],
		wrongType: [],
		tooLarge: []
	};
	for (const file of files) if (!hasAllowedExtension(file.name)) result.wrongType.push(file);
	else if (file.size > limits.maxFileSizeBytes) result.tooLarge.push(file);
	else result.accepted.push(file);
	if (result.accepted.length > limits.maxFilesPerUpload) result.rejection = "too_many_files";
	else {
		const selectionSizeBytes = result.accepted.reduce((total, file) => total + file.size, 0);
		if (result.accepted.length > 0 && existingSizeBytes + selectionSizeBytes > limits.maxTotalSizeBytes) result.rejection = "total_limit";
	}
	return result;
}
/**
* Splits a selection into new files and files whose stored name is already in the
* collection. A PDF is stored as text, so `a.pdf` is a duplicate of `a.txt`.
*/
function findDuplicateKnowledgeFiles(files, existingFiles) {
	const existingByContentName = /* @__PURE__ */ new Map();
	for (const existingFile of existingFiles) {
		const contentName = getKnowledgeContentFileName(existingFile.fileName);
		if (contentName !== void 0) existingByContentName.set(contentName, existingFile);
	}
	const newFiles = [];
	const duplicates = [];
	for (const file of files) {
		const contentName = getKnowledgeContentFileName(file.name);
		const existingFile = contentName === void 0 ? void 0 : existingByContentName.get(contentName);
		if (existingFile) duplicates.push({
			file,
			existingFile
		});
		else newFiles.push(file);
	}
	return {
		newFiles,
		duplicates
	};
}
/** The client rejections to report for one selection. A rejected selection reports only its own reason. */
function uploadRejectionReports(check) {
	if (check.rejection) return [{
		reason: check.rejection,
		fileCount: check.accepted.length
	}];
	const reports = [];
	if (check.wrongType.length > 0) reports.push({
		reason: "file_type",
		fileCount: check.wrongType.length
	});
	if (check.tooLarge.length > 0) reports.push({
		reason: "file_size",
		fileCount: check.tooLarge.length
	});
	return reports;
}
// src/features/shared/knowledge/useKnowledgeUploadChecks.ts
init_runtime_core_esm_bundler();
/**
* Checks a file selection against the upload limits of the backend and shows
* one toast for each rejected file and for a rejected selection.
*/
function useKnowledgeUploadChecks() {
	const i18n = useI18n();
	const settingsStore = useSettingsStore();
	const { showError } = useToast();
	const limits = computed(() => settingsStore.moduleSettings.knowledge?.limits ?? DEFAULT_KNOWLEDGE_UPLOAD_LIMITS);
	function showRejection(title, message) {
		showError(new Error(message), i18n.baseText(title));
	}
	function checkUpload(files, existingSizeBytes, totalLimitText) {
		const { maxFileSizeBytes, maxFilesPerUpload, maxTotalSizeBytes } = limits.value;
		const result = checkKnowledgeUpload(files, limits.value, existingSizeBytes);
		for (const file of result.wrongType) showRejection("agents.builder.files.uploadFileType.title", i18n.baseText("agents.builder.files.uploadFileType.message", { interpolate: { name: file.name } }));
		for (const file of result.tooLarge) showRejection("agents.builder.files.uploadFileTooLarge.title", i18n.baseText("agents.builder.files.uploadFileTooLarge.message", { interpolate: {
			name: file.name,
			size: String(toMb(maxFileSizeBytes))
		} }));
		if (result.rejection === "too_many_files") showRejection("agents.builder.files.uploadTooManyFiles.title", i18n.baseText("agents.builder.files.uploadTooManyFiles.message", { interpolate: { max: String(maxFilesPerUpload) } }));
		else if (result.rejection === "total_limit") showRejection(totalLimitText.title, i18n.baseText(totalLimitText.message, { interpolate: { size: formatMbOrGb(maxTotalSizeBytes) } }));
		return result;
	}
	return {
		limits,
		checkUpload
	};
}
// src/features/agents/utils/knowledgeFile.ts
function getKnowledgeFileKind(file) {
	const extension = file.fileName.split(".").pop()?.toLowerCase();
	if (extension === "csv" || file.mimeType === "text/csv") return "csv";
	if (extension === "pdf" || file.mimeType === "application/pdf") return "pdf";
	if (extension === "md" || extension === "markdown" || file.mimeType === "text/markdown") return "markdown";
	if (extension === "txt" || file.mimeType === "text/plain") return "txt";
	return "other";
}
function formatKnowledgeFileSize(bytes, i18n) {
	if (bytes < 1024) return i18n.baseText("agents.builder.files.size.bytes", { interpolate: { bytes } });
	const kilobytes = bytes / 1024;
	if (kilobytes < 1024) return i18n.baseText("agents.builder.files.size.kilobytes", { interpolate: { kilobytes: kilobytes.toFixed(1) } });
	const megabytes = kilobytes / 1024;
	return i18n.baseText("agents.builder.files.size.megabytes", { interpolate: { megabytes: megabytes.toFixed(1) } });
}
// src/features/agents/components/AgentKnowledgeFileModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AgentKnowledgeFileModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentKnowledgeFileModal",
	props: {
		open: { type: Boolean },
		file: {},
		loadContent: {},
		source: {},
		canDelete: {
			type: Boolean,
			default: false
		},
		deleting: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:open", "delete"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const agentTelemetry = useAgentTelemetry();
		const content = ref(null);
		const deleteConfirmOpen = ref(false);
		const loading = ref(false);
		const loadFailed = ref(false);
		let loadId = 0;
		let openTracked = false;
		const fileName = computed(() => props.file?.fileName ?? "");
		const fileSize = computed(() => props.file ? formatKnowledgeFileSize(props.file.fileSizeBytes, i18n) : "");
		const fileKind = computed(() => props.file ? getKnowledgeFileKind(props.file) : "other");
		const isEmpty = computed(() => content.value !== null && !content.value.truncated && content.value.content.trim() === "");
		const deleteConfirmDescription = computed(() => i18n.baseText(props.source === "collection" ? "settings.context.collections.files.deleteModal.description" : "agents.builder.files.deleteModal.description", { interpolate: { name: fileName.value } }));
		function confirmDelete() {
			deleteConfirmOpen.value = false;
			emit("delete");
		}
		async function load() {
			const file = props.file;
			if (!file) return;
			const id = ++loadId;
			loading.value = true;
			loadFailed.value = false;
			content.value = null;
			try {
				const loaded = await props.loadContent(file);
				if (id !== loadId) return;
				content.value = loaded;
				if (!openTracked) {
					openTracked = true;
					agentTelemetry.trackOpenedKnowledgeFile({
						source: props.source,
						fileType: fileKind.value,
						truncated: loaded.truncated
					});
				}
			} catch {
				if (id === loadId) loadFailed.value = true;
			} finally {
				if (id === loadId) loading.value = false;
			}
		}
		watch(() => [props.open, props.file?.id], ([open, fileId]) => {
			deleteConfirmOpen.value = false;
			if (!open || !fileId) {
				loadId++;
				return;
			}
			openTracked = false;
			load();
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: props.open,
				title: fileName.value,
				"show-cancel": false,
				busy: props.deleting,
				"body-tone": "subtle",
				"title-suffix-align": "baseline",
				"body-max-height": "calc(var(--spacing--5xl) * 2)",
				"data-testid": "agent-knowledge-file-modal",
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => emit("update:open", $event))
			}, createSlots({
				titleSuffix: withCtx(() => [createVNode(unref(N8nText_default), {
					step: "xs",
					color: "text-light",
					"data-testid": "agent-knowledge-file-size"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(fileSize.value), 1)]),
					_: 1
				})]),
				default: withCtx(() => [loading.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					role: "status",
					class: normalizeClass(_ctx.$style.state)
				}, [createVNode(unref(VisuallyHidden_default), null, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.files.viewer.loading", { interpolate: { name: fileName.value } })), 1)]),
					_: 1
				}), createVNode(unref(Loading_default), {
					rows: 6,
					class: normalizeClass(_ctx.$style.skeleton)
				}, null, 8, ["class"])], 2)) : loadFailed.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.state)
				}, [createVNode(unref(N8nText_default), {
					role: "alert",
					step: "sm"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.files.viewer.loadError", { interpolate: { name: fileName.value } })), 1)]),
					_: 1
				}), createVNode(unref(N8nButton_default), {
					variant: "outline",
					"data-testid": "agent-knowledge-file-retry",
					onClick: load
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
					_: 1
				})], 2)) : content.value ? (openBlock(), createElementBlock("div", {
					key: 2,
					class: normalizeClass(_ctx.$style.content)
				}, [isEmpty.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					step: "sm"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.files.viewer.empty")), 1)]),
					_: 1
				})) : (openBlock(), createElementBlock("pre", {
					key: 1,
					class: normalizeClass(_ctx.$style.text),
					"data-testid": "agent-knowledge-file-content"
				}, toDisplayString(content.value.content), 3))], 2)) : createCommentVNode("", true), createVNode(unref(AlertDialog_default), {
					open: deleteConfirmOpen.value,
					"onUpdate:open": _cache[0] || (_cache[0] = ($event) => deleteConfirmOpen.value = $event),
					title: unref(i18n).baseText("agents.builder.files.deleteModal.title", { interpolate: { name: fileName.value } }),
					"action-label": unref(i18n).baseText("agents.builder.files.viewer.deleteConfirm.button"),
					"cancel-label": unref(i18n).baseText("generic.cancel"),
					size: "medium",
					stacked: "",
					"data-testid": "agent-knowledge-file-delete-confirm",
					onAction: confirmDelete
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.deleteConfirm) }, [createVNode(unref(N8nIcon_default), {
						icon: "triangle-alert",
						color: "warning",
						size: "xlarge",
						class: normalizeClass(_ctx.$style.warningIcon)
					}, null, 8, ["class"]), createVNode(unref(DialogDescription_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(deleteConfirmDescription.value), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}, 8, [
					"open",
					"title",
					"action-label",
					"cancel-label"
				])]),
				_: 2
			}, [content.value && (fileKind.value === "pdf" || content.value.truncated) ? {
				name: "headerNotice",
				fn: withCtx(() => [fileKind.value === "pdf" ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 0,
					theme: "info",
					role: "note",
					"data-testid": "agent-knowledge-file-pdf-note"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.files.viewer.pdfNote")), 1)]),
					_: 1
				})) : createCommentVNode("", true), content.value.truncated ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 1,
					theme: "info",
					role: "note",
					"data-testid": "agent-knowledge-file-truncated-note"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.files.viewer.truncated", { interpolate: { size: unref(formatMbOrGb)(unref(KNOWLEDGE_FILE_CONTENT_MAX_BYTES)) } })), 1)]),
					_: 1
				})) : createCommentVNode("", true)]),
				key: "0"
			} : void 0, props.canDelete ? {
				name: "footerLeft",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					class: normalizeClass(_ctx.$style.deleteButton),
					loading: props.deleting,
					"data-testid": "agent-knowledge-file-delete",
					onClick: _cache[1] || (_cache[1] = ($event) => deleteConfirmOpen.value = true)
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "trash-2",
						size: 16
					})]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.builder.files.delete")), 1)]),
					_: 1
				}, 8, ["class", "loading"])]),
				key: "1"
			} : void 0]), 1032, [
				"open",
				"title",
				"busy"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	state: "_state_zht4w_1",
	content: "_content_zht4w_2",
	skeleton: "_skeleton_zht4w_12",
	text: "_text_zht4w_16",
	deleteButton: "_deleteButton_zht4w_26",
	deleteConfirm: "_deleteConfirm_zht4w_30",
	warningIcon: "_warningIcon_zht4w_36"
} }]]);
export { findDuplicateKnowledgeFiles as a, useKnowledgeUploadChecks as i, formatKnowledgeFileSize as n, uploadRejectionReports as o, getKnowledgeFileKind as r, AgentKnowledgeFileModal_default as t };
