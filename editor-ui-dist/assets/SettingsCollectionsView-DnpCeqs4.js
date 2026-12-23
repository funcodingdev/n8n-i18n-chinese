import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, K_ as splitName, LR as N8nBadge_default, Qb as DEFAULT_PROJECT_ICON, SL as SettingsLayout_default, Td as useAgentTelemetry, Y_ as useProjectsStore, _v as useLatestFetch, fz as _plugin_vue_export_helper_default, gp as TimeAgo_default, jR as N8nActionDropdown_default, kL as PreviewBadge_default, lz as N8nButton_default, qm as useDocumentTitle, sg as N8nDataTableServer_default, sz as N8nText_default, wD as VIEWS, xL as SettingsPageHeader_default, xz as useI18n } from "./app-B14ub3uy.js";
import { n as useCollectionPermissions, t as CollectionModal_default } from "./CollectionModal-CLmDkMYi.js";
import { t as CollectionsSandboxCallout_default } from "./CollectionsSandboxCallout-DEQQdhOO.js";
import { t as ProjectIcon_default } from "./ProjectIcon-BZDR2ifL.js";
import { n as DeleteCollectionDialog_default, t as MoveCollectionDialog_default } from "./MoveCollectionDialog-DjS39P_C.js";
import { n as useCollectionsStore, t as useIsKnowledgeSandboxConfigured } from "./useIsKnowledgeSandboxConfigured-Lvgx3cZR.js";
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
		"move",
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
		const rowActions = computed(() => [
			{
				id: "edit",
				label: i18n.baseText("settings.context.collections.actions.edit")
			},
			{
				id: "move",
				label: i18n.baseText("settings.context.collections.actions.move")
			},
			{
				id: "delete",
				label: i18n.baseText("settings.context.collections.actions.delete"),
				variant: "destructive"
			}
		]);
		function onAction(collection, action) {
			if (action === "edit") emit("edit", collection);
			else if (action === "move") emit("move", collection);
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
					"data-test-id": "collection-row-actions",
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, [createVNode(unref(N8nActionDropdown_default), {
					items: rowActions.value,
					"aria-label": unref(i18n).baseText("node.moreActions"),
					placement: "bottom-end",
					modal: false,
					onSelect: (action) => onAction(item, action)
				}, null, 8, [
					"items",
					"aria-label",
					"onSelect"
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
		const { canCreate } = useCollectionPermissions();
		const sandboxConfigured = useIsKnowledgeSandboxConfigured();
		const agentTelemetry = useAgentTelemetry();
		const modalOpen = ref(false);
		/** The collection the dialog edits. None means the dialog creates one. */
		const editingCollection = ref(null);
		const deletingCollection = ref(null);
		const movingCollection = ref(null);
		const loadFailed = ref(false);
		const { next: nextLoad } = useLatestFetch();
		const showEmptyState = computed(() => !collectionsStore.loading && !loadFailed.value && collectionsStore.count === 0);
		/** Returns whether the list loaded. */
		async function load() {
			const isLatest = nextLoad();
			try {
				await collectionsStore.fetchCollections();
				if (isLatest()) loadFailed.value = false;
				return true;
			} catch (error) {
				if (!isLatest()) return false;
				loadFailed.value = true;
				showError(error, i18n.baseText("settings.context.collections.error.load"));
				return false;
			}
		}
		function openCreateModal() {
			agentTelemetry.trackStartedCreatingKnowledgeCollection({ source: "settings" });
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
					collectionProjectId: collection.homeProject.id,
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
		function openMoveDialog(collection) {
			movingCollection.value = collection;
		}
		function closeMoveDialog() {
			movingCollection.value = null;
		}
		async function goBack() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT });
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.context.collections.title"));
			if (await load()) agentTelemetry.trackViewedKnowledgeCollections({ collectionCount: collectionsStore.count });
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
					}, {
						titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), {
							size: "xsmall",
							"data-test-id": "collections-preview-badge"
						})]),
						_: 1
					}, 8, ["title", "description"]),
					!unref(sandboxConfigured) ? (openBlock(), createBlock(CollectionsSandboxCallout_default, { key: 0 })) : createCommentVNode("", true),
					unref(canCreate) ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.toolbar)
					}, [createVNode(unref(N8nButton_default), {
						label: unref(i18n).baseText("settings.context.collections.actions.create"),
						"data-test-id": "collections-create-button",
						onClick: openCreateModal
					}, null, 8, ["label"])], 2)) : createCommentVNode("", true),
					createVNode(CollectionsTable_default, {
						collections: unref(collectionsStore).collections,
						loading: unref(collectionsStore).loading,
						"show-empty": showEmptyState.value,
						onOpen: openCollection,
						onEdit: openEditModal,
						onMove: openMoveDialog,
						onDelete: openDeleteDialog
					}, {
						empty: withCtx(() => [createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.empty),
							"data-test-id": "collections-empty-state"
						}, [
							createVNode(unref(N8nText_default), {
								tag: "h2",
								step: "md",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.empty.title")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nText_default), { color: "text-light" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.empty.description")), 1)]),
								_: 1
							}),
							unref(canCreate) ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 0,
								label: unref(i18n).baseText("settings.context.collections.actions.create"),
								"data-test-id": "collections-empty-create-button",
								onClick: openCreateModal
							}, null, 8, ["label"])) : createCommentVNode("", true)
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
						"telemetry-source": { source: "settings" },
						onSaved: load,
						onCreated
					}, null, 8, ["open", "collection"]),
					deletingCollection.value ? (openBlock(), createBlock(DeleteCollectionDialog_default, {
						key: 2,
						collection: deletingCollection.value,
						onClose: closeDeleteDialog,
						onDeleted
					}, null, 8, ["collection"])) : createCommentVNode("", true),
					movingCollection.value ? (openBlock(), createBlock(MoveCollectionDialog_default, {
						key: 3,
						collection: movingCollection.value,
						onClose: closeMoveDialog,
						onMoved: closeMoveDialog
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
