import { $d as createElementBlock, $f as ref, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Iu as useAsyncState, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, ri as isAxiosError, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { Dl as canReadSkillScope, EF as VisuallyHidden_default, GE as useRootStore, IF as N8nScrollArea_default, OI as N8nMarkdown_default, QI as N8nExternalLink_default, WE as useSettingsStore, bL as CodeBlock_default, gF as Loading_default, gR as useI18n, iO as ResponseError, iR as N8nButton_default, kL as DropdownMenu_default, nR as N8nText_default, oR as N8nIcon_default, pF as Tree_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
import { t as SkillAddedLabel_default } from "./SkillAddedLabel-BzfBTyrn.js";
import { c as getCatalogSkillFile } from "./skills.api-ClTSBweu.js";
import { n as resolveSkillFileLink, r as skillFileLinkPlugin, t as readSkillFileLink } from "./skillFileLinks-CaoJyOAO.js";
import { n as parseSkillMarkdown } from "./useAgentSkillImport-DNkQ2GnH.js";
// src/features/settings/context/catalog/catalogSkillFiles.ts
function fileTree(paths) {
	const root = [];
	for (const path of paths) {
		let siblings = root;
		let prefix = "";
		for (const label of path.split("/")) {
			const id = prefix + label;
			let node = siblings.find((item) => item.id === id);
			if (!node) {
				node = {
					id,
					label,
					icon: id === path ? "file-text" : "folder"
				};
				siblings.push(node);
			}
			if (id !== path) {
				node.children ??= [];
				siblings = node.children;
			}
			prefix = `${id}/`;
		}
	}
	return root;
}
function parseCatalogSkill(source) {
	try {
		return parseSkillMarkdown(source);
	} catch {
		return;
	}
}
// src/features/settings/context/catalog/SkillCatalogDetail.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = {
	key: 0,
	role: "status"
};
var SkillCatalogDetail_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillCatalogDetail",
	props: {
		entry: {},
		canAdd: { type: Boolean },
		installed: {},
		projectId: {},
		disabled: { type: Boolean }
	},
	emits: ["add", "openInstalled"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const readableInstalls = computed(() => props.installed?.filter(({ projectId }) => canReadSkillScope(projectId)) ?? []);
		const actionItems = computed(() => [...readableInstalls.value.map(({ id, label }) => ({
			id,
			label
		})), ...props.canAdd ? [{
			id: "add",
			label: i18n.baseText("settings.context.skills.catalog.addTo"),
			divided: true,
			disabled: props.disabled
		}] : []]);
		function selectAction(id) {
			if (id === "add") emit("add");
			else emit("openInstalled", id);
		}
		function formatDescription(markdown) {
			markdown.configure("zero").enable([
				"backticks",
				"emphasis",
				"escape",
				"entity"
			]);
		}
		const descriptionPlugins = [formatDescription];
		const selectedPath = ref("SKILL.md");
		function disableFileEmbeds(markdown) {
			markdown.disable(["image", "youtube_embed"]);
		}
		const filePlugins = [disableFileEmbeds, skillFileLinkPlugin((href) => resolveSkillFileLink(href, selectedPath.value, props.entry.referenceFiles))];
		const fileUrl = computed(() => {
			const { repository, reviewedRevision, location } = props.entry;
			return `https://github.com/${repository}/blob/${reviewedRevision}/${`${location}/${selectedPath.value}`.split("/").map(encodeURIComponent).join("/")}`;
		});
		const mainFile = ref();
		const tree = computed(() => fileTree(["SKILL.md", ...props.entry.referenceFiles]));
		const files = /* @__PURE__ */ new Map();
		const { state: fileText, isLoading: readingFile, error: fileError, executeImmediate: readFile } = useAsyncState(async (path = "SKILL.md") => {
			const cached = files.get(path);
			if (cached) return await cached;
			const request = getCatalogSkillFile(rootStore.restApiContext, {
				id: props.entry.id,
				path
			}, props.projectId);
			files.set(path, request);
			try {
				const text = await request;
				if (path === "SKILL.md") mainFile.value = parseCatalogSkill(text);
				return text;
			} catch (error) {
				files.delete(path);
				throw error;
			}
		}, "", { onError(error) {
			if (!(error instanceof ResponseError) && !isAxiosError(error)) globalThis.reportError?.(error);
		} });
		function selectFile(path) {
			if (!path || path === selectedPath.value) return;
			if (path !== "SKILL.md" && !props.entry.referenceFiles.includes(path)) return;
			selectedPath.value = path;
			readFile(path);
		}
		function openFileLink(link, event) {
			const { handled, path } = readSkillFileLink(link.getAttribute("href"));
			if (!handled) return;
			event.preventDefault();
			selectFile(path);
		}
		const setupGuidance = computed(() => {
			if (props.entry.requirementsKey !== "settings.context.skills.catalog.requirements.n8n") return [];
			return [!settingsStore.isModuleActive("instance-ai") ? "settings.context.skills.catalog.requirements.assistant.unavailable" : settingsStore.moduleSettings["instance-ai"]?.enabled ? "settings.context.skills.catalog.requirements.assistant.enabled" : "settings.context.skills.catalog.requirements.assistant.disabled", !settingsStore.isModuleActive("mcp") ? "settings.context.skills.catalog.requirements.mcp.unavailable" : settingsStore.moduleSettings.mcp?.mcpAccessEnabled ? "settings.context.skills.catalog.requirements.mcp.enabled" : "settings.context.skills.catalog.requirements.mcp.disabled"];
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass(_ctx.$style.detail),
				"data-test-id": "skill-catalog-detail"
			}, [
				createBaseVNode("header", { class: normalizeClass(_ctx.$style.header) }, [
					createVNode(unref(N8nText_default), {
						tag: "h1",
						step: "xl",
						bold: "",
						class: normalizeClass(_ctx.$style.title)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.entry.name), 1)]),
						_: 1
					}, 8, ["class"]),
					actionItems.value.length > 1 ? (openBlock(), createBlock(unref(DropdownMenu_default), {
						key: 0,
						items: actionItems.value,
						placement: "bottom-end",
						onSelect: selectAction
					}, {
						trigger: withCtx(() => [createVNode(unref(N8nButton_default), { variant: "outline" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.viewInstalled")) + " ", 1), createVNode(unref(N8nIcon_default), {
								icon: "chevron-down",
								size: "small"
							})]),
							_: 1
						})]),
						_: 1
					}, 8, ["items"])) : readableInstalls.value[0] ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 1,
						variant: "outline",
						label: unref(i18n).baseText("settings.context.skills.catalog.viewInstalled"),
						"aria-description": unref(i18n).baseText("settings.context.skills.catalog.addedTo", { interpolate: { scope: readableInstalls.value[0].label } }),
						onClick: _cache[0] || (_cache[0] = ($event) => emit("openInstalled", readableInstalls.value[0].id))
					}, null, 8, ["label", "aria-description"])) : __props.canAdd ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 2,
						disabled: __props.disabled,
						label: unref(i18n).baseText("settings.context.skills.catalog.add"),
						"data-test-id": "skill-catalog-add",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("add"))
					}, null, 8, ["disabled", "label"])) : createCommentVNode("", true),
					createVNode(unref(N8nMarkdown_default), {
						class: normalizeClass(_ctx.$style.description),
						content: mainFile.value?.description ?? unref(i18n).baseText(__props.entry.descriptionKey),
						plugins: descriptionPlugins
					}, null, 8, ["class", "content"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.metadata) }, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.publisherLicense", { interpolate: {
							publisher: __props.entry.publisher,
							license: __props.entry.license
						} })), 1)]),
						_: 1
					}), createVNode(SkillAddedLabel_default, { scopes: __props.installed }, null, 8, ["scopes"])], 2)
				], 2),
				createBaseVNode("section", { class: normalizeClass(_ctx.$style.requirements) }, [
					createVNode(unref(N8nText_default), {
						tag: "h2",
						step: "sm",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.requirements")), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(__props.entry.requirementsKey)), 1)]),
						_: 1
					}),
					setupGuidance.value.length ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "h3",
						size: "small",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.whereToUse")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					(openBlock(true), createElementBlock(Fragment, null, renderList(setupGuidance.value, (hint) => {
						return openBlock(), createBlock(unref(N8nText_default), {
							key: hint,
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(hint)), 1)]),
							_: 2
						}, 1024);
					}), 128))
				], 2),
				createBaseVNode("section", { class: normalizeClass(_ctx.$style.contents) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.filesHeader) }, [createVNode(unref(N8nText_default), {
					tag: "h2",
					step: "md",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.skills.filesNav.label")), 1)]),
					_: 1
				}), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createVNode(unref(N8nExternalLink_default), {
						href: fileUrl.value,
						inline: "",
						size: "small"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.openInGitHub")), 1)]),
						_: 1
					}, 8, ["href"])]),
					_: 1
				})], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.fileBrowser) }, [createVNode(unref(Tree_default), {
					class: normalizeClass(_ctx.$style.tree),
					items: tree.value,
					"model-value": [selectedPath.value],
					"default-expanded": ["references"],
					"aria-label": unref(i18n).baseText("agents.builder.skills.filesNav.label"),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ([path]) => selectFile(path))
				}, null, 8, [
					"class",
					"items",
					"model-value",
					"aria-label"
				]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.reader) }, [createVNode(unref(N8nText_default), {
					tag: "h3",
					size: "small",
					bold: "",
					class: normalizeClass(_ctx.$style.path)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(selectedPath.value), 1)]),
					_: 1
				}, 8, ["class"]), (openBlock(), createBlock(unref(N8nScrollArea_default), {
					key: selectedPath.value,
					type: "auto"
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.fileContent) }, [unref(readingFile) ? (openBlock(), createElementBlock("div", _hoisted_1, [
						createVNode(unref(VisuallyHidden_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.loadingFile", { interpolate: { file: selectedPath.value } })), 1)]),
							_: 1
						}),
						createVNode(unref(Loading_default), {
							variant: "h1",
							class: normalizeClass(_ctx.$style.skeletonHeading)
						}, null, 8, ["class"]),
						createVNode(unref(Loading_default), { rows: 3 })
					])) : unref(fileError) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
						selectedPath.value === "SKILL.md" ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "blockquote",
							class: normalizeClass(_ctx.$style.excerpt)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(__props.entry.excerptKey)), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						createVNode(unref(N8nText_default), {
							role: "status",
							size: "small"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.fileError", { interpolate: { file: selectedPath.value } })), 1)]),
							_: 1
						}),
						createVNode(unref(N8nButton_default), {
							variant: "outline",
							class: normalizeClass(_ctx.$style.retry),
							onClick: _cache[3] || (_cache[3] = ($event) => unref(readFile)(selectedPath.value))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.retryFile", { interpolate: { file: selectedPath.value } })), 1)]),
							_: 1
						}, 8, ["class"])
					], 64)) : selectedPath.value.toLowerCase().endsWith(".md") ? (openBlock(), createBlock(unref(N8nMarkdown_default), {
						key: 2,
						class: normalizeClass(_ctx.$style.markdown),
						content: selectedPath.value === "SKILL.md" ? mainFile.value?.instructions ?? unref(fileText) : unref(fileText),
						options: { tasklists: { enabled: false } },
						plugins: filePlugins,
						role: "region",
						"aria-label": selectedPath.value,
						onMarkdownClick: openFileLink
					}, null, 8, [
						"class",
						"content",
						"aria-label"
					])) : (openBlock(), createBlock(unref(CodeBlock_default), {
						key: 3,
						code: unref(fileText),
						collapsed: false,
						language: "plaintext",
						"aria-label": selectedPath.value
					}, null, 8, ["code", "aria-label"]))], 2)]),
					_: 1
				}))], 2)], 2)], 2)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	detail: "_detail_1xbtr_1",
	header: "_header_1xbtr_8",
	title: "_title_1xbtr_17",
	description: "_description_1xbtr_21",
	metadata: "_metadata_1xbtr_27",
	requirements: "_requirements_1xbtr_34",
	contents: "_contents_1xbtr_44",
	filesHeader: "_filesHeader_1xbtr_52",
	fileBrowser: "_fileBrowser_1xbtr_60",
	tree: "_tree_1xbtr_68",
	reader: "_reader_1xbtr_75",
	fileContent: "_fileContent_1xbtr_83",
	skeletonHeading: "_skeletonHeading_1xbtr_94",
	markdown: "_markdown_1xbtr_99",
	path: "_path_1xbtr_112",
	excerpt: "_excerpt_1xbtr_132",
	retry: "_retry_1xbtr_138"
} }]]);
export { SkillCatalogDetail_default as default };
