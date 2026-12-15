import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Od as withModifiers, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, Vo as useRoute, bd as init_runtime_dom_esm_bundler, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, MN as RadioGroup_default, NN as RadioGroupItem_default, Pl as useFoldersStore, Ry as DELETE_FOLDER_MODAL_KEY, TT as useToast, WN as DialogFooter_default, Yv as useUIStore, _F as N8nInputLabel_default, fI as Input_default, hg as useProjectsStore, nE as ProjectTypes, qN as Dialog_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as MoveToFolderDropdown_default } from "./MoveToFolderDropdown-9_-dYX9N.js";
// src/features/core/folders/components/DeleteFolderModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = { key: 0 };
var _hoisted_2 = {
	key: 0,
	class: "pt-2xs"
};
var _hoisted_3 = {
	key: 0,
	class: "pt-2xs",
	"data-test-id": "delete-data-input"
};
var FORM_ID = "delete-folder-form";
var DeleteFolderModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "DeleteFolderModal",
	props: {
		modalName: {},
		activeId: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const { showMessage, showError } = useToast();
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const route = useRoute();
		const foldersStore = useFoldersStore();
		const projectsStore = useProjectsStore();
		const loading = ref(false);
		const operation = ref("");
		const deleteConfirmText = ref("");
		const selectedFolder = ref(null);
		const folderToDelete = computed(() => {
			if (!props.activeId) return null;
			return foldersStore.breadcrumbsCache[props.activeId];
		});
		const isPending = computed(() => {
			return selectedFolder.value ? !selectedFolder.value.name : false;
		});
		const title = computed(() => {
			const folderName = folderToDelete.value?.name ?? "";
			return i18n.baseText("folders.delete.confirm.title", { interpolate: { folderName } });
		});
		const enabled = computed(() => {
			if (isPending.value) return true;
			if (operation.value === "delete" && deleteConfirmText.value === i18n.baseText("folders.delete.typeToConfirm", { interpolate: { folderName: folderToDelete.value?.name ?? "" } })) return true;
			if (operation.value === "transfer" && selectedFolder.value) return true;
			return false;
		});
		const currentProjectName = computed(() => {
			const currentProject = projectsStore.currentProject;
			if (currentProject?.type === ProjectTypes.Personal) return i18n.baseText("projects.menu.personal");
			return currentProject?.name;
		});
		const folderContentWarningMessage = computed(() => {
			const folderCount = props.data.content.subFolderCount ?? 0;
			const workflowCount = props.data.content.workflowCount ?? 0;
			let folderText = "";
			let workflowText = "";
			if (folderCount > 0) folderText = i18n.baseText("folder.count", { interpolate: { count: folderCount } });
			if (workflowCount > 0) workflowText = i18n.baseText("workflow.count", { interpolate: { count: workflowCount } });
			if (folderCount > 0 && workflowCount > 0) folderText += ` ${i18n.baseText("folder.and.workflow.separator")} `;
			return i18n.baseText("folder.delete.modal.confirmation", { interpolate: {
				folders: folderText,
				workflows: workflowText
			} });
		});
		async function onSubmit() {
			if (!enabled.value) return;
			try {
				loading.value = true;
				const newParentId = selectedFolder.value?.resource === "project" ? "0" : selectedFolder.value?.id ?? void 0;
				await foldersStore.deleteFolder(route.params.projectId, props.activeId, newParentId);
				let message = "";
				if (selectedFolder.value) message = i18n.baseText("folders.transfer.confirm.message", { interpolate: { folderName: selectedFolder.value.name ?? "" } });
				showMessage({
					type: "success",
					title: i18n.baseText("folders.delete.success.message"),
					message
				});
				props.data.workflowListEventBus.emit("folder-deleted", {
					folderId: props.activeId,
					workflowCount: props.data.content.workflowCount,
					folderCount: props.data.content.subFolderCount
				});
				closeDialog();
			} catch (error) {
				showError(error, i18n.baseText("folders.delete.error.message"));
			} finally {
				loading.value = false;
			}
		}
		const onFolderSelected = (payload) => {
			selectedFolder.value = payload;
		};
		function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "large",
				header: title.value,
				"data-test-id": `${unref(DELETE_FOLDER_MODAL_KEY)}-modal`,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("form", {
						id: FORM_ID,
						novalidate: "",
						onSubmit: withModifiers(onSubmit, ["prevent"])
					}, [createBaseVNode("div", null, [isPending.value ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nText_default), { color: "text-base" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("folders.delete.confirm.message")), 1)]),
						_: 1
					})])) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.content)
					}, [createBaseVNode("div", null, [createVNode(unref(N8nText_default), { color: "text-base" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(folderContentWarningMessage.value), 1)]),
						_: 1
					})]), createVNode(unref(RadioGroup_default), {
						modelValue: operation.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => operation.value = $event)
					}, {
						default: withCtx(() => [createVNode(unref(RadioGroupItem_default), {
							value: "transfer",
							"data-test-id": "transfer-content-radio"
						}, {
							label: withCtx(() => [currentProjectName.value ? (openBlock(), createBlock(unref(N8nText_default), { key: 0 }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("folders.transfer.action", { interpolate: { projectName: currentProjectName.value } })), 1)]),
								_: 1
							})) : (openBlock(), createBlock(unref(N8nText_default), {
								key: 1,
								color: "text-dark"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("folders.transfer.action.noProject")), 1)]),
								_: 1
							}))]),
							content: withCtx(() => [operation.value === "transfer" ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(N8nText_default), { color: "text-dark" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("folders.transfer.selectFolder")), 1)]),
								_: 1
							}), unref(projectsStore).currentProject ? (openBlock(), createBlock(MoveToFolderDropdown_default, {
								key: 0,
								"selected-location": selectedFolder.value,
								"selected-project-id": unref(projectsStore).currentProject?.id,
								"current-project-id": unref(projectsStore).currentProject?.id,
								"current-folder-id": props.activeId,
								"parent-folder-id": folderToDelete.value?.parentFolder,
								"onLocation:selected": onFolderSelected
							}, null, 8, [
								"selected-location",
								"selected-project-id",
								"current-project-id",
								"current-folder-id",
								"parent-folder-id"
							])) : createCommentVNode("", true)])) : createCommentVNode("", true)]),
							_: 1
						}), createVNode(unref(RadioGroupItem_default), {
							value: "delete",
							"data-test-id": "delete-content-radio"
						}, {
							label: withCtx(() => [createVNode(unref(N8nText_default), { color: "text-dark" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("folders.delete.action")), 1)]),
								_: 1
							})]),
							content: withCtx(() => [operation.value === "delete" ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(unref(N8nInputLabel_default), { label: unref(i18n).baseText("folders.delete.confirmation.message", { interpolate: { folderName: folderToDelete.value?.name ?? "" } }) }, {
								default: withCtx(() => [createVNode(unref(Input_default), {
									modelValue: deleteConfirmText.value,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => deleteConfirmText.value = $event),
									"data-test-id": "delete-data-input",
									placeholder: unref(i18n).baseText("folders.delete.typeToConfirm", { interpolate: { folderName: folderToDelete.value?.name ?? "" } })
								}, null, 8, ["modelValue", "placeholder"])]),
								_: 1
							}, 8, ["label"])])) : createCommentVNode("", true)]),
							_: 1
						})]),
						_: 1
					}, 8, ["modelValue"])], 2))])], 32)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						type: "submit",
						form: FORM_ID,
						loading: loading.value,
						disabled: !enabled.value,
						label: unref(i18n).baseText("generic.delete"),
						float: "right",
						"data-test-id": "confirm-delete-folder-button"
					}, null, 8, [
						"loading",
						"disabled",
						"label"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"data-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_1e4o6_1",
	innerContent: "_innerContent_1e4o6_5",
	"folder-select-item": "_folder-select-item_1e4o6_9"
} }]]);
export { DeleteFolderModal_default as default };
