import { Af as openBlock, Cp as init_shared_esm_bundler, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { AI as N8nInlineTextEdit_default, CD as useToast, DA as ALLOWED_AGENT_FILE_EXTENSIONS, PR as DropdownMenu_default, SL as SettingsLayout_default, Td as useAgentTelemetry, Y_ as useProjectsStore, _y as AGENT_BUILDER_VIEW, cz as N8nIconButton_default, fz as _plugin_vue_export_helper_default, qO as ResponseError, qm as useDocumentTitle, sz as N8nText_default, wD as VIEWS, xz as useI18n, z_ as ResourceType } from "./app-B14ub3uy.js";
import { t as AgentChipButton_default } from "./AgentChipButton-DK3pOADv.js";
import { n as AgentChipRow_default, r as AgentPanel_default, t as AgentRemovableChip_default } from "./AgentRemovableChip-7_l9rLiY.js";
import { a as findDuplicateKnowledgeFiles, i as useKnowledgeUploadChecks, o as uploadRejectionReports, t as AgentKnowledgeFileModal_default } from "./AgentKnowledgeFileModal-cb_h6kz1.js";
import { t as useAgentConfirmationModal } from "./useAgentConfirmationModal-DfJZv9BY.js";
import { t as ProjectCardBadge_default } from "./ProjectCardBadge-BoyW8Sh6.js";
import { n as useCollectionsStore, t as useIsKnowledgeSandboxConfigured } from "./useIsKnowledgeSandboxConfigured-Lvgx3cZR.js";
import { n as useCollectionPermissions, t as CollectionModal_default } from "./CollectionModal-CLmDkMYi.js";
import { n as DeleteCollectionDialog_default, t as MoveCollectionDialog_default } from "./MoveCollectionDialog-DjS39P_C.js";
// src/features/settings/context/views/CollectionView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["accept"];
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
		const { checkUpload } = useKnowledgeUploadChecks();
		const agentTelemetry = useAgentTelemetry();
		const documentTitle = useDocumentTitle();
		const { canChange } = useCollectionPermissions();
		const { openAgentConfirmationModal } = useAgentConfirmationModal();
		const sandboxConfigured = useIsKnowledgeSandboxConfigured();
		const files = ref([]);
		const viewedFile = ref(null);
		const viewerOpen = ref(false);
		const deletingFileId = ref(null);
		const agents = ref([]);
		const collection = ref(null);
		const uploading = ref(false);
		const uploadDisabledReason = computed(() => sandboxConfigured.value ? void 0 : i18n.baseText("settings.context.collections.needsSandbox"));
		const fileInput = useTemplateRef("fileInput");
		const nameEdit = useTemplateRef("nameEdit");
		const renaming = ref(false);
		const renameError = ref("");
		const modalOpen = ref(false);
		/** The collection that the description dialog edits. It stays set while the dialog closes. */
		const editingCollection = ref(null);
		const deletingCollection = ref(null);
		const movingCollection = ref(null);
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
				id: "move",
				label: i18n.baseText("settings.context.collections.actions.move"),
				icon: {
					type: "icon",
					value: "arrow-right-from-line"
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
		const badgeResource = computed(() => {
			const current = collection.value;
			if (!current) return null;
			const project = projectsStore.myProjects.find(({ id }) => id === current.homeProject.id);
			return {
				...current,
				resourceType: "knowledgeCollection",
				homeProject: {
					...current.homeProject,
					icon: project?.icon ?? null
				}
			};
		});
		const collectionsRoute = { name: VIEWS.SETTINGS_CONTEXT_COLLECTIONS };
		async function goBack() {
			await router.push(collectionsRoute);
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
			movingCollection.value = null;
			viewerOpen.value = false;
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
				renameError.value = "";
			} finally {
				renaming.value = false;
			}
		}
		function onAction(action) {
			const current = collection.value;
			if (!current) return;
			if (action === "rename") nameEdit.value?.forceFocus();
			else if (action === "edit-description") {
				editingCollection.value = current;
				modalOpen.value = true;
			} else if (action === "move") movingCollection.value = current;
			else deletingCollection.value = current;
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
		function closeMoveDialog() {
			movingCollection.value = null;
		}
		async function onMoved(moved) {
			closeMoveDialog();
			if (moved.id !== props.collectionId) return;
			await router.replace({
				name: VIEWS.KNOWLEDGE_COLLECTION,
				params: {
					collectionProjectId: moved.homeProject.id,
					collectionId: moved.id
				}
			});
		}
		async function onFilesSelected(event) {
			const input = event.target;
			if (!(input instanceof HTMLInputElement)) return;
			const selectedFiles = Array.from(input.files ?? []);
			input.value = "";
			if (selectedFiles.length === 0) return;
			const { newFiles, duplicates } = findDuplicateKnowledgeFiles(selectedFiles, files.value);
			const replacedFile = selectedFiles.length === 1 ? duplicates[0]?.existingFile : void 0;
			if (!replacedFile && duplicates.length > 0) reportSkippedDuplicates(duplicates);
			const existingSizeBytes = files.value.reduce((total, file) => file.id === replacedFile?.id ? total : total + file.fileSizeBytes, 0);
			const check = checkUpload(replacedFile ? selectedFiles : newFiles, existingSizeBytes, {
				title: "settings.context.collections.files.uploadTotalTooLarge.title",
				message: "settings.context.collections.files.uploadTotalTooLarge.message"
			});
			const { accepted, rejection } = check;
			for (const { reason, fileCount } of uploadRejectionReports(check)) agentTelemetry.trackFailedKnowledgeCollectionUpload({
				collectionId: props.collectionId,
				reason,
				fileCount
			});
			if (rejection) return;
			if (accepted.length === 0) return;
			if (replacedFile) {
				await replaceFile(accepted[0], replacedFile);
				return;
			}
			const { projectId, collectionId } = props;
			uploading.value = true;
			for (const file of accepted) await uploadFile(projectId, collectionId, file);
			uploading.value = false;
		}
		async function uploadFile(projectId, collectionId, file) {
			try {
				const uploaded = await collectionsStore.uploadCollectionFiles(projectId, collectionId, [file]);
				if (isCurrent(projectId, collectionId)) files.value = [...files.value, ...uploaded];
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.context.collections.files.uploadError", { interpolate: { name: file.name } }));
			}
		}
		function reportSkippedDuplicates(duplicates) {
			const existingNames = [...new Set(duplicates.map(({ existingFile }) => existingFile.fileName))];
			toast.showError(new Error(i18n.baseText("settings.context.collections.files.duplicates.message", {
				adjustToNumber: existingNames.length,
				interpolate: { names: existingNames.map((name) => `"${name}"`).join(", ") }
			})), i18n.baseText("settings.context.collections.files.duplicates.title", {
				adjustToNumber: duplicates.length,
				interpolate: { count: String(duplicates.length) }
			}));
			agentTelemetry.trackFailedKnowledgeCollectionUpload({
				collectionId: props.collectionId,
				reason: "duplicate_name",
				fileCount: duplicates.length
			});
		}
		async function replaceFile(file, replacedFile, { projectId, collectionId } = props) {
			if (await openAgentConfirmationModal({
				title: i18n.baseText("settings.context.collections.files.replaceModal.title", { interpolate: { name: replacedFile.fileName } }),
				description: i18n.baseText("settings.context.collections.files.replaceModal.description", { interpolate: { name: replacedFile.fileName } }),
				confirmButtonText: i18n.baseText("settings.context.collections.files.replaceModal.button.replace"),
				cancelButtonText: i18n.baseText("generic.cancel")
			}) !== "confirm") return;
			uploading.value = true;
			try {
				const replaced = await collectionsStore.replaceCollectionFile(projectId, collectionId, replacedFile.id, file);
				if (isCurrent(projectId, collectionId)) files.value = [...files.value.filter(({ id }) => id !== replacedFile.id), replaced];
			} catch (error) {
				if (error instanceof ResponseError && error.httpStatusCode === 404) await retryAfterMissingFile({
					projectId,
					collectionId
				}, file);
				else toast.showError(error, i18n.baseText("settings.context.collections.files.replaceError", { interpolate: { name: file.name } }));
			} finally {
				uploading.value = false;
			}
		}
		/**
		* A replace answers not found when the file or the collection changed while the confirmation
		* was open. The list from the server tells which: a file with the name asks again, no file
		* uploads the file as new, and a missing collection shows the error.
		*/
		async function retryAfterMissingFile(target, file) {
			let currentFiles;
			try {
				currentFiles = (await collectionsStore.listCollectionFiles(target.projectId, target.collectionId)).data;
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.context.collections.files.replaceError", { interpolate: { name: file.name } }));
				return;
			}
			if (isCurrent(target.projectId, target.collectionId)) files.value = currentFiles;
			const [duplicate] = findDuplicateKnowledgeFiles([file], currentFiles).duplicates;
			if (duplicate) await replaceFile(file, duplicate.existingFile, target);
			else await uploadFile(target.projectId, target.collectionId, file);
		}
		function openFile(file) {
			viewedFile.value = file;
			viewerOpen.value = true;
		}
		async function loadFileContent(file) {
			return await collectionsStore.getCollectionFileContent(props.projectId, props.collectionId, file.id);
		}
		/** The file viewer asks for its own confirmation, so it passes `confirmed`. */
		async function deleteFile(file, { confirmed = false } = {}) {
			if (deletingFileId.value !== null) return;
			const { projectId, collectionId } = props;
			if ((confirmed ? "confirm" : await openAgentConfirmationModal({
				title: i18n.baseText("agents.builder.files.deleteModal.title", { interpolate: { name: file.fileName } }),
				description: i18n.baseText("settings.context.collections.files.deleteModal.description", { interpolate: { name: file.fileName } }),
				confirmButtonText: i18n.baseText("agents.builder.files.deleteModal.button.delete"),
				cancelButtonText: i18n.baseText("generic.cancel")
			})) !== "confirm") return;
			deletingFileId.value = file.id;
			try {
				await collectionsStore.deleteCollectionFile(projectId, collectionId, file.id);
				if (isCurrent(projectId, collectionId)) files.value = files.value.filter(({ id }) => id !== file.id);
			} catch (error) {
				toast.showError(error, i18n.baseText("agents.builder.files.deleteError"));
			} finally {
				deletingFileId.value = null;
			}
		}
		function onViewerDelete() {
			if (viewedFile.value) deleteFile(viewedFile.value, { confirmed: true });
		}
		watch(files, (current) => {
			const viewed = viewedFile.value;
			if (viewed && !current.some((file) => file.id === viewed.id)) viewerOpen.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.context.collections.collection.back"),
				"data-test-id": "collection-view",
				onBack: goBack
			}, {
				default: withCtx(() => [
					collection.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.column)
					}, [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, [
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.titleRow) }, [
								createVNode(unref(N8nText_default), {
									tag: "h1",
									step: "xl",
									class: normalizeClass(_ctx.$style.title)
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
										onFocusin: _cache[0] || (_cache[0] = ($event) => renameError.value = "")
									}, null, 8, [
										"model-value",
										"disabled",
										"max-length",
										"placeholder",
										"class"
									])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(collection.value.name), 1)], 64))]),
									_: 1
								}, 8, ["class"]),
								badgeResource.value ? (openBlock(), createBlock(ProjectCardBadge_default, {
									key: 0,
									resource: badgeResource.value,
									"resource-type": unref(ResourceType).KnowledgeCollection,
									"resource-type-label": unref(i18n).baseText("settings.context.collections.resourceTypeLabel"),
									"personal-project": unref(projectsStore).personalProject,
									class: normalizeClass(_ctx.$style.projectBadge),
									"data-test-id": "collection-project"
								}, null, 8, [
									"resource",
									"resource-type",
									"resource-type-label",
									"personal-project",
									"class"
								])) : createCommentVNode("", true),
								canEdit.value ? (openBlock(), createBlock(unref(DropdownMenu_default), {
									key: 1,
									items: collectionActions.value,
									disabled: renaming.value,
									modal: false,
									placement: "bottom-start",
									"data-test-id": "collection-actions",
									onSelect: onAction
								}, {
									trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
										variant: "ghost",
										icon: "ellipsis-vertical-12",
										size: "small",
										"icon-size": "small",
										disabled: renaming.value,
										"aria-label": unref(i18n).baseText("node.moreActions")
									}, null, 8, ["disabled", "aria-label"])]),
									_: 1
								}, 8, ["items", "disabled"])) : createCommentVNode("", true)
							], 2),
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
							default: withCtx(() => [canEdit.value || files.value.length > 0 ? (openBlock(), createBlock(AgentChipRow_default, {
								key: 0,
								label: unref(i18n).baseText("settings.context.collections.files.label"),
								"item-count": files.value.length,
								"add-label": unref(i18n).baseText("agents.builder.files.upload"),
								disabled: uploading.value,
								"add-disabled-reason": uploadDisabledReason.value,
								"hide-add": !canEdit.value,
								onAdd: _cache[1] || (_cache[1] = ($event) => fileInput.value?.click())
							}, {
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(files.value, (file) => {
									return openBlock(), createBlock(AgentRemovableChip_default, {
										key: file.id,
										icon: "file",
										name: file.fileName,
										"action-label": unref(i18n).baseText("settings.context.collections.files.delete"),
										"action-aria-label": unref(i18n).baseText("settings.context.collections.files.deleteNamed", { interpolate: { name: file.fileName } }),
										removable: canEdit.value,
										class: normalizeClass(_ctx.$style.filePill),
										"data-test-id": "collection-file-pill",
										onOpen: ($event) => openFile(file),
										onRemove: ($event) => deleteFile(file)
									}, null, 8, [
										"name",
										"action-label",
										"action-aria-label",
										"removable",
										"class",
										"onOpen",
										"onRemove"
									]);
								}), 128))]),
								_: 1
							}, 8, [
								"label",
								"item-count",
								"add-label",
								"disabled",
								"add-disabled-reason",
								"hide-add"
							])) : (openBlock(), createBlock(unref(N8nText_default), {
								key: 1,
								size: "small",
								color: "text-light",
								"data-test-id": "collection-files-empty"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.files.empty")), 1)]),
								_: 1
							})), canEdit.value ? (openBlock(), createElementBlock("input", {
								key: 2,
								ref_key: "fileInput",
								ref: fileInput,
								type: "file",
								multiple: "",
								hidden: "",
								accept: unref(ALLOWED_AGENT_FILE_EXTENSIONS).join(","),
								"data-test-id": "collection-files-upload-input",
								onChange: onFilesSelected
							}, null, 40, _hoisted_1)) : createCommentVNode("", true)]),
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
									to: {
										name: unref(AGENT_BUILDER_VIEW),
										params: {
											projectId: agent.projectId,
											agentId: agent.id
										}
									},
									"data-test-id": "collection-agent-pill",
									"data-attr": "collection-agent-pill"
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
								}, 1032, ["to"]);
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
					], 2)) : createCommentVNode("", true),
					createVNode(CollectionModal_default, {
						open: modalOpen.value,
						"onUpdate:open": _cache[2] || (_cache[2] = ($event) => modalOpen.value = $event),
						collection: editingCollection.value,
						"description-only": "",
						onSaved: onDescriptionSaved
					}, null, 8, ["open", "collection"]),
					deletingCollection.value ? (openBlock(), createBlock(DeleteCollectionDialog_default, {
						key: 1,
						collection: deletingCollection.value,
						agents: agents.value,
						onClose: closeDeleteDialog,
						onDeleted
					}, null, 8, ["collection", "agents"])) : createCommentVNode("", true),
					movingCollection.value ? (openBlock(), createBlock(MoveCollectionDialog_default, {
						key: 2,
						collection: movingCollection.value,
						onClose: closeMoveDialog,
						onMoved
					}, null, 8, ["collection"])) : createCommentVNode("", true),
					createVNode(AgentKnowledgeFileModal_default, {
						open: viewerOpen.value,
						"onUpdate:open": _cache[3] || (_cache[3] = ($event) => viewerOpen.value = $event),
						file: viewedFile.value,
						"load-content": loadFileContent,
						source: "collection",
						"can-delete": canEdit.value,
						deleting: viewedFile.value !== null && deletingFileId.value === viewedFile.value.id,
						onDelete: onViewerDelete
					}, null, 8, [
						"open",
						"file",
						"can-delete",
						"deleting"
					])
				]),
				_: 1
			}, 8, ["class", "back-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_37jd5_2",
	column: "_column_37jd5_6",
	heading: "_heading_37jd5_12",
	titleRow: "_titleRow_37jd5_19",
	title: "_title_37jd5_19",
	projectBadge: "_projectBadge_37jd5_30",
	titleEdit: "_titleEdit_37jd5_34",
	filePill: "_filePill_37jd5_38",
	pills: "_pills_37jd5_42"
} }]]);
export { CollectionView_default as default };
