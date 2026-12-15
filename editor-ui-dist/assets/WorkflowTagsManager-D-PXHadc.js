import { Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, kf as init_reactivity_esm_bundler, sf as openBlock } from "./vendor-BmMVt6si.js";
import { FI as useI18n, Fh as useTagsStore, TT as useToast, yy as TAGS_MANAGER_MODAL_KEY } from "./app-l3tm443v.js";
import { t as TagsManager_default } from "./TagsManager-CzL9A11U.js";
import { n as useTagPermissions } from "./useTagPermissions-CwtB4rn3.js";
// src/features/shared/tags/components/TagsManager/WorkflowTagsManager.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/shared/tags/components/TagsManager/WorkflowTagsManager.vue
var WorkflowTagsManager_default = /* @__PURE__ */ defineComponent({
	__name: "WorkflowTagsManager",
	setup(__props) {
		const i18n = useI18n();
		const { showError, showMessage } = useToast();
		const tagsStore = useTagsStore();
		const { canCreate, canUpdate, canDelete } = useTagPermissions();
		const tags = computed(() => tagsStore.allTags);
		const isLoading = computed(() => tagsStore.isLoading);
		async function fetchTags() {
			try {
				await tagsStore.fetchAll({
					force: true,
					withUsageCount: true
				});
			} catch (error) {
				showError(error, i18n.baseText("tagsManager.showError.onFetch.title"), { message: i18n.baseText("tagsManager.showError.onFetch.message") });
			}
		}
		async function createTag(name) {
			try {
				return await tagsStore.create(name);
			} catch (error) {
				const escapedName = escape(name);
				showError(error, i18n.baseText("tagsManager.showError.onCreate.title"), { message: i18n.baseText("tagsManager.showError.onCreate.message", { interpolate: { escapedName } }) + ":" });
				throw error;
			}
		}
		async function updateTag(id, name) {
			try {
				const updatedTag = await tagsStore.rename({
					id,
					name
				});
				showMessage({
					title: i18n.baseText("tagsManager.showMessage.onUpdate.title"),
					type: "success"
				});
				return updatedTag;
			} catch (error) {
				const escapedName = escape(name);
				showError(error, i18n.baseText("tagsManager.showError.onUpdate.title"), { message: i18n.baseText("tagsManager.showError.onUpdate.message", { interpolate: { escapedName } }) + ":" });
				throw error;
			}
		}
		async function deleteTag(id) {
			try {
				const deleted = await tagsStore.deleteTagById(id);
				if (!deleted) throw new Error(i18n.baseText("tagsManager.couldNotDeleteTag"));
				showMessage({
					title: i18n.baseText("tagsManager.showMessage.onDelete.title"),
					type: "success"
				});
				return deleted;
			} catch (error) {
				const tag = tagsStore.tagsById[id];
				const escapedName = escape(tag?.name || "");
				showError(error, i18n.baseText("tagsManager.showError.onDelete.title"), { message: i18n.baseText("tagsManager.showError.onDelete.message", { interpolate: { escapedName } }) + ":" });
				throw error;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TagsManager_default, {
				"modal-key": unref(TAGS_MANAGER_MODAL_KEY),
				tags: tags.value,
				"is-loading": isLoading.value,
				"can-create": unref(canCreate),
				"can-update": unref(canUpdate),
				"can-delete": unref(canDelete),
				"on-fetch-tags": fetchTags,
				"on-create-tag": createTag,
				"on-update-tag": updateTag,
				"on-delete-tag": deleteTag
			}, null, 8, [
				"modal-key",
				"tags",
				"is-loading",
				"can-create",
				"can-update",
				"can-delete"
			]);
		};
	}
});
export { WorkflowTagsManager_default as default };
