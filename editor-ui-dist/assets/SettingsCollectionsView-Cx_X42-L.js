import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Od as withModifiers, Pd as createBaseVNode, Rd as createSlots, Ud as defineComponent, Vd as createVNode, bd as init_runtime_dom_esm_bundler, ep as init_shared_esm_bundler, if as onMounted, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, uf as renderSlot, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { Ay as DEFAULT_PROJECT_ICON, CF as N8nHeading_default, CI as N8nButton_default, DT as VIEWS, EI as _plugin_vue_export_helper_default, FI as useI18n, HP as SettingsPageHeader_default, TT as useToast, UP as SettingsLayout_default, XF as N8nActionToggle_default, fg as splitName, hg as useProjectsStore, if as TimeAgo_default, jp as useDocumentTitle, rI as N8nBadge_default, tP as N8nDataTableServer_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { n as DeleteCollectionDialog_default, r as CollectionModal_default, t as useCollectionPermissions } from "./useCollectionPermissions-CcTuZd8y.js";
import { t as ProjectIcon_default } from "./ProjectIcon-Bkri3WwC.js";
import { t as useCollectionsStore } from "./collections.store-Bb1ij5RZ.js";
// src/features/settings/context/components/CollectionsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = { "data-test-id": "collections-table" };
var _hoisted_2 = ["onClick"];
var CollectionsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionsTable",
	props: {
		collections: {},
		loading: { type: Boolean },
		showEmpty: { type: Boolean }
	},
	emits: [
		"open",
		"edit",
		"delete"
	],
	setup(__props, { emit: __emit }) {
		const PERSONAL_ICON = {
			type: "icon",
			value: "user"
		};
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const projectsStore = useProjectsStore();
		const { canChange } = useCollectionPermissions();
		const rowActions = computed(() => [{
			value: "edit",
			label: i18n.baseText("settings.context.collections.actions.edit")
		}, {
			value: "delete",
			label: i18n.baseText("settings.context.collections.actions.delete"),
			destructive: true
		}]);
		function onAction(collection, action) {
			if (action === "edit") emit("edit", collection);
			else emit("delete", collection);
		}
		function onRowClick(_event, payload) {
			emit("open", payload.item);
		}
		function projectLabel(project) {
			if (project.id === projectsStore.personalProject?.id) return i18n.baseText("settings.context.collections.project.personal");
			if (project.type === "personal") {
				const { name, email } = splitName(project.name);
				return name ?? email ?? project.name;
			}
			return project.name;
		}
		function projectIcon(project) {
			if (project.type === "personal") return PERSONAL_ICON;
			return projectsStore.myProjects.find((candidate) => candidate.id === project.id)?.icon ?? DEFAULT_PROJECT_ICON;
		}
		function fileCount(collection) {
			return i18n.baseText("settings.context.collections.fileCount", {
				interpolate: { count: collection.fileCount },
				adjustToNumber: collection.fileCount
			});
		}
		const headers = computed(() => [
			{
				title: i18n.baseText("settings.context.collections.columns.collection"),
				key: "name",
				width: 420,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.project"),
				key: "homeProject",
				width: 220,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.contents"),
				key: "fileCount",
				width: 130,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.agents"),
				key: "agentCount",
				width: 100,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.updatedAt"),
				key: "updatedAt",
				width: 130,
				disableSort: true,
				resize: false
			},
			{
				title: "",
				key: "actions",
				align: "end",
				width: 64,
				disableSort: true,
				resize: false,
				value: () => void 0
			}
		]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nDataTableServer_default), {
				headers: headers.value,
				items: props.collections,
				"items-length": props.collections.length,
				loading: props.loading,
				pagination: false,
				"row-props": { class: _ctx.$style.row },
				"onClick:row": onRowClick
			}, createSlots({
				[`item.name`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.collection) }, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(_ctx.$style.open),
					onClick: withModifiers(($event) => emit("open", item), ["stop"])
				}, [createVNode(unref(N8nText_default), {
					size: "medium",
					color: "text-dark",
					"data-test-id": "collection-name"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
					_: 2
				}, 1024)], 10, _hoisted_2), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.description),
					"data-test-id": "collection-description"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.description), 1)]),
					_: 2
				}, 1032, ["class"])], 2)]),
				[`item.homeProject`]: withCtx(({ item }) => [createVNode(unref(N8nBadge_default), {
					variant: "outline",
					class: normalizeClass(_ctx.$style.badge),
					"data-test-id": "collection-project"
				}, {
					leading: withCtx(() => [createVNode(ProjectIcon_default, {
						class: normalizeClass(_ctx.$style.icon),
						icon: projectIcon(item.homeProject),
						size: "mini",
						"border-less": ""
					}, null, 8, ["class", "icon"])]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(projectLabel(item.homeProject)), 1)]),
					_: 2
				}, 1032, ["class"])]),
				[`item.fileCount`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: item.fileCount === 0 ? "text-light" : "text-base",
					"data-test-id": "collection-contents"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(fileCount(item)), 1)]),
					_: 2
				}, 1032, ["color"])]),
				[`item.agentCount`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: item.agentCount === 0 ? "text-light" : "text-base",
					class: normalizeClass(_ctx.$style.number),
					"data-test-id": "collection-agents"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.agentCount === 0 ? "—" : item.agentCount), 1)]),
					_: 2
				}, 1032, ["color", "class"])]),
				[`item.updatedAt`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					"data-test-id": "collection-updated-at"
				}, {
					default: withCtx(() => [createVNode(TimeAgo_default, { date: item.updatedAt }, null, 8, ["date"])]),
					_: 2
				}, 1024)]),
				[`item.actions`]: withCtx(({ item }) => [unref(canChange)(item) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.actions),
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, [createVNode(unref(N8nActionToggle_default), {
					actions: rowActions.value,
					"aria-label": unref(i18n).baseText("node.moreActions"),
					"data-test-id": "collection-row-actions",
					onAction: (action) => onAction(item, action)
				}, null, 8, [
					"actions",
					"aria-label",
					"onAction"
				])], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [props.showEmpty ? {
				name: "cover",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "empty")]),
				key: "0"
			} : void 0]), 1032, [
				"headers",
				"items",
				"items-length",
				"loading",
				"row-props"
			])]);
		};
	}
}), [["__cssModules", { "$style": {
	collection: "_collection_pxrz8_1",
	open: "_open_pxrz8_9",
	description: "_description_pxrz8_19",
	badge: "_badge_pxrz8_29",
	icon: "_icon_pxrz8_37",
	number: "_number_pxrz8_41",
	actions: "_actions_pxrz8_45",
	row: "_row_pxrz8_50"
} }]]);
// src/features/settings/context/views/SettingsCollectionsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SettingsCollectionsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsCollectionsView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const collectionsStore = useCollectionsStore();
		const { showError } = useToast();
		const modalOpen = ref(false);
		/** The collection the dialog edits. None means the dialog creates one. */
		const editingCollection = ref(null);
		const deletingCollection = ref(null);
		const loadFailed = ref(false);
		const { next: nextLoad } = useLatestFetch();
		const showEmptyState = computed(() => !collectionsStore.loading && !loadFailed.value && collectionsStore.count === 0);
		async function load() {
			const isLatest = nextLoad();
			try {
				await collectionsStore.fetchCollections();
				if (isLatest()) loadFailed.value = false;
			} catch (error) {
				if (!isLatest()) return;
				loadFailed.value = true;
				showError(error, i18n.baseText("settings.context.collections.error.load"));
			}
		}
		function openCreateModal() {
			editingCollection.value = null;
			modalOpen.value = true;
		}
		function openEditModal(collection) {
			editingCollection.value = collection;
			modalOpen.value = true;
		}
		async function openCollection(collection) {
			await router.push({
				name: VIEWS.KNOWLEDGE_COLLECTION,
				params: {
					projectId: collection.homeProject.id,
					collectionId: collection.id
				}
			});
		}
		async function onCreated(collection) {
			modalOpen.value = false;
			await openCollection(collection);
		}
		function openDeleteDialog(collection) {
			deletingCollection.value = collection;
		}
		function closeDeleteDialog() {
			deletingCollection.value = null;
		}
		async function onDeleted() {
			closeDeleteDialog();
			await load();
		}
		async function goBack() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT });
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.context.collections.title"));
			await load();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"full-width": "",
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.context.collections.back"),
				"data-test-id": "settings-collections",
				onBack: goBack
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.context.collections.title"),
						description: unref(i18n).baseText("settings.context.collections.description"),
						"show-docs-link": false
					}, null, 8, ["title", "description"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [createVNode(unref(N8nButton_default), {
						label: unref(i18n).baseText("settings.context.collections.actions.create"),
						"data-test-id": "collections-create-button",
						onClick: openCreateModal
					}, null, 8, ["label"])], 2),
					createVNode(CollectionsTable_default, {
						collections: unref(collectionsStore).collections,
						loading: unref(collectionsStore).loading,
						"show-empty": showEmptyState.value,
						onOpen: openCollection,
						onEdit: openEditModal,
						onDelete: openDeleteDialog
					}, {
						empty: withCtx(() => [createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.empty),
							"data-test-id": "collections-empty-state"
						}, [
							createVNode(unref(N8nHeading_default), {
								tag: "h2",
								size: "medium",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.empty.title")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nText_default), { color: "text-light" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.empty.description")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nButton_default), {
								label: unref(i18n).baseText("settings.context.collections.actions.create"),
								"data-test-id": "collections-empty-create-button",
								onClick: openCreateModal
							}, null, 8, ["label"])
						], 2)]),
						_: 1
					}, 8, [
						"collections",
						"loading",
						"show-empty"
					]),
					createVNode(CollectionModal_default, {
						open: modalOpen.value,
						"onUpdate:open": _cache[0] || (_cache[0] = ($event) => modalOpen.value = $event),
						collection: editingCollection.value,
						onSaved: load,
						onCreated
					}, null, 8, ["open", "collection"]),
					deletingCollection.value ? (openBlock(), createBlock(DeleteCollectionDialog_default, {
						key: 0,
						collection: deletingCollection.value,
						onClose: closeDeleteDialog,
						onDeleted
					}, null, 8, ["collection"])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["class", "back-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_waqot_3",
	toolbar: "_toolbar_waqot_15",
	empty: "_empty_waqot_21"
} }]]);
export { SettingsCollectionsView_default as default };
