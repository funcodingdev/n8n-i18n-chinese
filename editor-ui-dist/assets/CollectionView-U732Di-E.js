import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Rd as createSlots, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, tf as onBeforeUnmount, vp as toDisplayString, xf as watch, yf as useTemplateRef } from "./vendor-BmMVt6si.js";
import { CF as N8nHeading_default, DT as VIEWS, EI as _plugin_vue_export_helper_default, FI as useI18n, FT as useSettingsStore, JE as ResponseError, JF as ContextMenu_default, SI as N8nIconButton_default, SO as ALLOWED_AGENT_FILE_EXTENSIONS, TT as useToast, eI as DropdownMenu_default, eP as N8nInlineTextEdit_default, hg as useProjectsStore, jp as useDocumentTitle, nP as N8nBreadcrumbs_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as AgentChipButton_default } from "./AgentChipButton-C29KFI38.js";
import { n as AgentPanel_default, t as AgentChipRow_default } from "./AgentChipRow-CS_n_eQz.js";
import { t as useAgentProjectBreadcrumb } from "./useAgentProjectBreadcrumb-BcY9rQhR.js";
import { t as ProjectIcon_default } from "./ProjectIcon-Bkri3WwC.js";
import { t as useCollectionsStore } from "./collections.store-Bb1ij5RZ.js";
import { n as DeleteCollectionDialog_default, r as CollectionModal_default, t as useCollectionPermissions } from "./useCollectionPermissions-CcTuZd8y.js";
// src/features/settings/context/views/CollectionView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["accept"];
var COLLECTIONS_CRUMB = "collections";
var CollectionView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionView",
	props: {
		projectId: {},
		collectionId: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const toast = useToast();
		const collectionsStore = useCollectionsStore();
		const projectsStore = useProjectsStore();
		const settingsStore = useSettingsStore();
		const documentTitle = useDocumentTitle();
		const { canChange } = useCollectionPermissions();
		const files = ref([]);
		const agents = ref([]);
		const collection = ref(null);
		const uploading = ref(false);
		const fileInput = useTemplateRef("fileInput");
		const nameEdit = useTemplateRef("nameEdit");
		const crumbNameEdit = useTemplateRef("crumbNameEdit");
		const renaming = ref(false);
		const renameError = ref("");
		const modalOpen = ref(false);
		/** The collection that the description dialog edits. It stays set while the dialog closes. */
		const editingCollection = ref(null);
		const deletingCollection = ref(null);
		const canEdit = computed(() => collection.value !== null && canChange(collection.value));
		const collectionActions = computed(() => [
			{
				id: "rename",
				label: i18n.baseText("generic.rename"),
				icon: {
					type: "icon",
					value: "pencil"
				},
				suppressCloseAutoFocus: true
			},
			{
				id: "edit-description",
				label: i18n.baseText("settings.context.collections.actions.editDescription"),
				icon: {
					type: "icon",
					value: "square-pen"
				}
			},
			{
				id: "delete",
				label: i18n.baseText("settings.context.collections.actions.delete"),
				icon: {
					type: "icon",
					value: "trash-2"
				},
				destructive: true,
				divided: true
			}
		]);
		const { projectName, projectIcon } = useAgentProjectBreadcrumb(computed(() => props.projectId));
		const projectRoute = computed(() => ({
			name: VIEWS.PROJECTS_WORKFLOWS,
			params: { projectId: props.projectId }
		}));
		const collectionsRoute = { name: VIEWS.SETTINGS_CONTEXT_COLLECTIONS };
		const breadcrumbItems = computed(() => [
			{
				id: props.projectId,
				label: projectName.value ?? i18n.baseText("agents.builder.header.projectFallback"),
				href: router.resolve(projectRoute.value).href
			},
			{
				id: COLLECTIONS_CRUMB,
				label: i18n.baseText("settings.context.collections.title"),
				href: router.resolve(collectionsRoute).href
			},
			...collection.value && !canEdit.value ? [{
				id: collection.value.id,
				label: collection.value.name
			}] : []
		]);
		const fileMenuItems = computed(() => [{
			type: "item",
			id: "remove",
			label: i18n.baseText("settings.context.collections.files.remove"),
			icon: {
				type: "icon",
				value: "trash-2"
			},
			variant: "destructive"
		}]);
		function onBreadcrumbSelect(item) {
			if (item.id === props.projectId) router.push(projectRoute.value);
			else if (item.id === COLLECTIONS_CRUMB) router.push(collectionsRoute);
		}
		function projectNameOf(projectId) {
			if (projectsStore.personalProject?.id === projectId) return i18n.baseText("projects.menu.personal");
			return projectsStore.myProjects.find((project) => project.id === projectId)?.name;
		}
		let disposed = false;
		onBeforeUnmount(() => {
			disposed = true;
		});
		const isCurrent = (projectId, collectionId) => !disposed && projectId === props.projectId && collectionId === props.collectionId;
		watch(() => [props.projectId, props.collectionId], async ([projectId, collectionId]) => {
			collection.value = null;
			modalOpen.value = false;
			editingCollection.value = null;
			deletingCollection.value = null;
			try {
				const [loadedCollection, fileList, agentList] = await Promise.all([
					collectionsStore.getCollection(projectId, collectionId),
					collectionsStore.listCollectionFiles(projectId, collectionId),
					collectionsStore.listCollectionAgents(projectId, collectionId)
				]);
				if (!isCurrent(projectId, collectionId)) return;
				files.value = fileList.data;
				agents.value = agentList;
				collection.value = loadedCollection;
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.context.collections.error.loadOne"));
			}
		}, { immediate: true });
		watch(() => collection.value?.name, (name) => {
			renameError.value = "";
			if (name) documentTitle.set(name);
		});
		async function onRename(name) {
			if (!collection.value) return;
			const { projectId, collectionId } = props;
			renaming.value = true;
			try {
				const updated = await collectionsStore.updateCollection(projectId, collectionId, { name });
				if (!isCurrent(projectId, collectionId)) return;
				const latest = collection.value ?? updated;
				collection.value = {
					...latest,
					name: updated.name
				};
			} catch (error) {
				const isNameTaken = error instanceof ResponseError && error.httpStatusCode === 409;
				if (!isCurrent(projectId, collectionId)) {
					const errorKey = isNameTaken ? "settings.context.collections.rename.taken" : "settings.context.collections.error.update";
					toast.showError(error, i18n.baseText(errorKey));
					return;
				}
				if (isNameTaken) {
					renameError.value = i18n.baseText("settings.context.collections.rename.taken");
					return;
				}
				toast.showError(error, i18n.baseText("settings.context.collections.error.update"));
				nameEdit.value?.forceCancel();
				crumbNameEdit.value?.forceCancel();
				renameError.value = "";
			} finally {
				renaming.value = false;
			}
		}
		function onAction(action) {
			const current = collection.value;
			if (!current) return;
			if (action === "rename") crumbNameEdit.value?.forceFocus();
			else if (action === "edit-description") {
				editingCollection.value = current;
				modalOpen.value = true;
			} else deletingCollection.value = current;
		}
		function onDescriptionSaved(saved) {
			const current = collection.value;
			if (saved.id !== props.collectionId || !current) return;
			collection.value = {
				...current,
				description: saved.description
			};
		}
		function closeDeleteDialog() {
			deletingCollection.value = null;
		}
		async function onDeleted(deleted) {
			closeDeleteDialog();
			if (!isCurrent(deleted.homeProject.id, deleted.id)) return;
			await router.replace(collectionsRoute);
		}
		async function onFilesSelected(event) {
			const input = event.target;
			if (!(input instanceof HTMLInputElement)) return;
			const selectedFiles = Array.from(input.files ?? []);
			input.value = "";
			if (selectedFiles.length === 0) return;
			const maxFiles = settingsStore.moduleSettings.knowledge?.limits.maxFilesPerUpload;
			if (maxFiles !== void 0 && selectedFiles.length > maxFiles) {
				toast.showError(new Error(i18n.baseText("agents.builder.files.uploadTooManyFiles.message", { interpolate: { max: String(maxFiles) } })), i18n.baseText("agents.builder.files.uploadTooManyFiles.title"));
				return;
			}
			const { projectId, collectionId } = props;
			uploading.value = true;
			for (const file of selectedFiles) try {
				const uploaded = await collectionsStore.uploadCollectionFiles(projectId, collectionId, [file]);
				if (isCurrent(projectId, collectionId)) files.value = [...files.value, ...uploaded];
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.context.collections.files.uploadError", { interpolate: { name: file.name } }));
			}
			uploading.value = false;
		}
		async function removeFile(fileId) {
			try {
				const { projectId, collectionId } = props;
				await collectionsStore.deleteCollectionFile(projectId, collectionId, fileId);
				if (isCurrent(projectId, collectionId)) files.value = files.value.filter((file) => file.id !== fileId);
			} catch (error) {
				toast.showError(error, i18n.baseText("agents.builder.files.deleteError"));
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.view),
				"data-test-id": "collection-view"
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.topBar) }, [createVNode(unref(N8nBreadcrumbs_default), {
					items: breadcrumbItems.value,
					theme: "medium",
					"highlight-last-item": !canEdit.value,
					onItemSelected: onBreadcrumbSelect
				}, createSlots({
					prepend: withCtx(() => [createVNode(ProjectIcon_default, {
						icon: unref(projectIcon),
						size: "mini"
					}, null, 8, ["icon"])]),
					_: 2
				}, [collection.value && canEdit.value ? {
					name: "append",
					fn: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.crumbSeparator),
						"aria-hidden": "true"
					}, "/", 2), createVNode(unref(N8nInlineTextEdit_default), {
						ref_key: "crumbNameEdit",
						ref: crumbNameEdit,
						"model-value": collection.value.name,
						disabled: renaming.value,
						"max-length": unref(128),
						placeholder: unref(i18n).baseText("settings.context.collections.modal.name.label"),
						class: normalizeClass(_ctx.$style.crumbName),
						"data-test-id": "collection-name-crumb-edit",
						"onUpdate:modelValue": onRename,
						onFocusin: _cache[0] || (_cache[0] = ($event) => renameError.value = "")
					}, null, 8, [
						"model-value",
						"disabled",
						"max-length",
						"placeholder",
						"class"
					])]),
					key: "0"
				} : void 0]), 1032, ["items", "highlight-last-item"]), canEdit.value ? (openBlock(), createBlock(unref(DropdownMenu_default), {
					key: 0,
					items: collectionActions.value,
					disabled: renaming.value,
					modal: false,
					placement: "bottom-end",
					"data-test-id": "collection-actions",
					onSelect: onAction
				}, {
					trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						variant: "ghost",
						icon: "ellipsis-12",
						size: "small",
						"icon-size": "small",
						disabled: renaming.value,
						"aria-label": unref(i18n).baseText("node.moreActions")
					}, null, 8, ["disabled", "aria-label"])]),
					_: 1
				}, 8, ["items", "disabled"])) : createCommentVNode("", true)], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [collection.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.column)
				}, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, [
						createVNode(unref(N8nHeading_default), {
							tag: "h1",
							size: "xlarge"
						}, {
							default: withCtx(() => [canEdit.value ? (openBlock(), createBlock(unref(N8nInlineTextEdit_default), {
								key: 0,
								ref_key: "nameEdit",
								ref: nameEdit,
								"model-value": collection.value.name,
								disabled: renaming.value,
								"max-length": unref(128),
								"max-width": "100%",
								placeholder: unref(i18n).baseText("settings.context.collections.modal.name.label"),
								class: normalizeClass(_ctx.$style.titleEdit),
								"data-test-id": "collection-name-inline-edit",
								"onUpdate:modelValue": onRename,
								onFocusin: _cache[1] || (_cache[1] = ($event) => renameError.value = "")
							}, null, 8, [
								"model-value",
								"disabled",
								"max-length",
								"placeholder",
								"class"
							])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(collection.value.name), 1)], 64))]),
							_: 1
						}),
						renameError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							role: "alert",
							tag: "p",
							size: "small",
							color: "danger",
							"data-test-id": "collection-rename-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(renameError.value), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						collection.value.description ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: "text-light",
							"data-test-id": "collection-description"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(collection.value.description), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					], 2),
					createVNode(AgentPanel_default, {
						header: unref(i18n).baseText("settings.context.collections.contents.title"),
						description: unref(i18n).baseText("settings.context.collections.contents.description")
					}, {
						default: withCtx(() => [createVNode(AgentChipRow_default, {
							label: unref(i18n).baseText("settings.context.collections.files.label"),
							"item-count": files.value.length,
							"add-label": unref(i18n).baseText("agents.builder.files.upload"),
							disabled: uploading.value,
							onAdd: _cache[2] || (_cache[2] = ($event) => fileInput.value?.click())
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(files.value, (file) => {
								return openBlock(), createBlock(unref(ContextMenu_default), {
									key: file.id,
									items: fileMenuItems.value,
									onSelect: ($event) => removeFile(file.id)
								}, {
									trigger: withCtx(() => [createVNode(AgentChipButton_default, {
										icon: "file",
										class: normalizeClass(_ctx.$style.filePill),
										"data-test-id": "collection-file-pill"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(file.fileName), 1)]),
										_: 2
									}, 1032, ["class"])]),
									_: 2
								}, 1032, ["items", "onSelect"]);
							}), 128))]),
							_: 1
						}, 8, [
							"label",
							"item-count",
							"add-label",
							"disabled"
						]), createBaseVNode("input", {
							ref_key: "fileInput",
							ref: fileInput,
							type: "file",
							multiple: "",
							hidden: "",
							accept: unref(ALLOWED_AGENT_FILE_EXTENSIONS).join(","),
							"data-test-id": "collection-files-upload-input",
							onChange: onFilesSelected
						}, null, 40, _hoisted_1)]),
						_: 1
					}, 8, ["header", "description"]),
					createVNode(AgentPanel_default, {
						header: unref(i18n).baseText("settings.context.collections.usedBy.title"),
						description: unref(i18n).baseText("settings.context.collections.usedBy.description")
					}, {
						default: withCtx(() => [agents.value.length > 0 ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.pills)
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(agents.value, (agent) => {
							return openBlock(), createBlock(AgentChipButton_default, {
								key: agent.id,
								icon: "bot",
								clickable: false,
								"data-test-id": "collection-agent-pill"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(agent.name) + " ", 1), projectNameOf(agent.projectId) ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									size: "small",
									color: "text-light"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(projectNameOf(agent.projectId)), 1)]),
									_: 2
								}, 1024)) : createCommentVNode("", true)]),
								_: 2
							}, 1024);
						}), 128))], 2)) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							"data-test-id": "collection-used-by-empty"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.usedBy.empty")), 1)]),
							_: 1
						}))]),
						_: 1
					}, 8, ["header", "description"])
				], 2)) : createCommentVNode("", true)], 2),
				createVNode(CollectionModal_default, {
					open: modalOpen.value,
					"onUpdate:open": _cache[3] || (_cache[3] = ($event) => modalOpen.value = $event),
					collection: editingCollection.value,
					"description-only": "",
					onSaved: onDescriptionSaved
				}, null, 8, ["open", "collection"]),
				deletingCollection.value ? (openBlock(), createBlock(DeleteCollectionDialog_default, {
					key: 0,
					collection: deletingCollection.value,
					agents: agents.value,
					onClose: closeDeleteDialog,
					onDeleted
				}, null, 8, ["collection", "agents"])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	view: "_view_1x4gm_1",
	topBar: "_topBar_1x4gm_9",
	crumbSeparator: "_crumbSeparator_1x4gm_23",
	crumbName: "_crumbName_1x4gm_30",
	body: "_body_1x4gm_34",
	column: "_column_1x4gm_41",
	heading: "_heading_1x4gm_50",
	titleEdit: "_titleEdit_1x4gm_56",
	filePill: "_filePill_1x4gm_60",
	pills: "_pills_1x4gm_64"
} }]]);
export { CollectionView_default as default };
