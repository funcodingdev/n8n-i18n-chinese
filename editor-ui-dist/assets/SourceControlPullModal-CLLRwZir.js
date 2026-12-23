import { Af as openBlock, Cf as onBeforeMount, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Pf as resolveComponent, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, l as script, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, u as script$1, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Bh as PolicyViolationList_default, CD as useToast, CI as Dialog_default, Gb as SOURCE_CONTROL_PULL_RESULT_MODAL_KEY, HL as N8nHoverCard_default, LL as N8nInfoTip_default, LR as N8nBadge_default, MD as useSettingsStore, OD as useTelemetry, OL as NewBadge_default, RI as N8nScrollArea_default, TI as DialogHeader_default, TL as N8nNotice_default, TN as shouldAutoPublishWorkflow, Wb as SOURCE_CONTROL_PULL_MODAL_KEY, XA as SOURCE_CONTROL_FILE_TYPE, XL as N8nOption_default, YL as N8nSelect_default, Y_ as useProjectsStore, Yp as usePolicyViolationLabels, ZL as N8nLink_default, bI as DialogFooter_default, bm as useLoadingService, cz as N8nIconButton_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, nv as useSourceControlStore, nz as N8nTooltip_default, sz as N8nText_default, wD as VIEWS, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, yR as N8nCallout_default, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as sourceControlEventBus } from "./sourceControl.eventBus-BPLrSUCO.js";
import { n as useSourceControlFileList, t as useWorkflowTreeRows } from "./useWorkflowTreeRows-BA3Xcob6.js";
import { a as getPullPriorityByStatus, c as getStatusTheme, f as notifyUserAboutPullWorkFolderOutcome, l as isBlockedByPolicy, r as formatSourceControlUpdatedAt, s as getStatusText, u as isPolicyCheckFailed } from "./sourceControl.utils-DV3kg0n4.js";
// src/features/integrations/sourceControl.ee/components/SourceControlPullModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = { style: {
	"display": "flex",
	"flex": "1"
} };
var _hoisted_2 = ["data-test-id", "onClick"];
var _hoisted_3 = { style: {
	"flex": "1",
	"overflow": "hidden"
} };
var _hoisted_4 = ["onClick"];
var _hoisted_5 = { key: 2 };
var _hoisted_6 = {
	key: 1,
	class: "mb-xs"
};
var SourceControlPullModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "SourceControlPullModal",
	props: { data: {} },
	setup(__props) {
		const props = __props;
		const telemetry = useTelemetry();
		const loadingService = useLoadingService();
		const toast = useToast();
		const i18n = useI18n();
		const sourceControlStore = useSourceControlStore();
		const projectsStore = useProjectsStore();
		const route = useRoute();
		const router = useRouter();
		const settingsStore = useSettingsStore();
		const uiStore = useUIStore();
		const { labelOf: policyViolationLabelOf } = usePolicyViolationLabels();
		const isWorkflowDiffsEnabled = computed(() => settingsStore.settings.enterprise.workflowDiffs);
		const status = ref(props.data.status || []);
		const isLoading = ref(false);
		const autoPublish = ref("none");
		const autoPublishOptions = computed(() => {
			const hasPublishedWorkflows = status.value.filter((f) => f.type === SOURCE_CONTROL_FILE_TYPE.workflow).some((w) => w.isLocalPublished && w.status !== "created");
			return [
				{
					label: i18n.baseText("settings.sourceControl.modals.pull.autoPublish.options.off"),
					description: i18n.baseText("settings.sourceControl.modals.pull.autoPublish.options.off.description"),
					value: "none"
				},
				{
					label: i18n.baseText("settings.sourceControl.modals.pull.autoPublish.options.published"),
					description: i18n.baseText("settings.sourceControl.modals.pull.autoPublish.options.published.description"),
					value: "published",
					disabled: !hasPublishedWorkflows
				},
				{
					label: i18n.baseText("settings.sourceControl.modals.pull.autoPublish.options.on"),
					description: i18n.baseText("settings.sourceControl.modals.pull.autoPublish.options.on.description"),
					value: "all"
				}
			];
		});
		const hasModifiedWorkflows = computed(() => {
			return status.value.some((f) => f.type === SOURCE_CONTROL_FILE_TYPE.workflow && f.status === "modified" && !isBlockedByPolicy(f));
		});
		const hasModifiedCredentials = computed(() => {
			return status.value.some((f) => f.type === SOURCE_CONTROL_FILE_TYPE.credential && f.status === "modified");
		});
		async function loadSourceControlStatus() {
			if (isLoading.value) return;
			isLoading.value = true;
			loadingService.startLoading();
			loadingService.setLoadingText(i18n.baseText("settings.sourceControl.loading.checkingForChanges"));
			try {
				const freshStatus = await sourceControlStore.getAggregatedStatus({
					direction: "pull",
					preferLocalVersion: false,
					verbose: false
				});
				status.value = freshStatus || [];
				if (status.value.length === 0) {
					toast.showMessage({
						title: i18n.baseText("settings.sourceControl.pull.upToDate.description"),
						type: "success"
					});
					close();
				}
			} catch (error) {
				toast.showError(error, "Error");
				close();
			} finally {
				isLoading.value = false;
				loadingService.stopLoading();
				loadingService.setLoadingText(i18n.baseText("genericHelpers.loading"));
			}
		}
		onBeforeMount(() => {
			projectsStore.getAvailableProjects();
		});
		const activeTab = ref(SOURCE_CONTROL_FILE_TYPE.workflow);
		const groupedFilesByType = computed(() => {
			const grouped = {};
			status.value.forEach((file) => {
				if (!grouped[file.type]) grouped[file.type] = [];
				grouped[file.type].push(file);
			});
			return grouped;
		});
		const baseSortedWorkflows = useSourceControlFileList({
			files: computed(() => groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.workflow] || []),
			sortBy: [
				({ folderPath }) => folderPath?.join("/") ?? "",
				({ status }) => getPullPriorityByStatus(status),
				"updatedAt"
			],
			sortOrder: [
				"asc",
				"asc",
				"desc"
			]
		});
		const sortedWorkflows = computed(() => baseSortedWorkflows.value.map((file) => ({
			...file,
			willBeAutoPublished: file.type === SOURCE_CONTROL_FILE_TYPE.workflow && file.status !== "deleted" && !isBlockedByPolicy(file) && shouldAutoPublishWorkflow({
				isNewWorkflow: file.status === "created",
				isLocalPublished: file.isLocalPublished ?? false,
				isRemoteArchived: file.isRemoteArchived ?? false,
				autoPublish: autoPublish.value
			})
		})));
		const pullableWorkflows = computed(() => sortedWorkflows.value.filter((file) => !isBlockedByPolicy(file)));
		const { visibleWorkflowRows, isFolderCollapsed, toggleFolderCollapse } = useWorkflowTreeRows(pullableWorkflows);
		const sortedCredentials = useSourceControlFileList({
			files: computed(() => groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.credential] || []),
			sortBy: [({ status }) => getPullPriorityByStatus(status), "updatedAt"],
			sortOrder: ["asc", "desc"]
		});
		const sortedDataTables = useSourceControlFileList({
			files: computed(() => groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.datatable] || []),
			sortBy: [({ status }) => getPullPriorityByStatus(status), "updatedAt"],
			sortOrder: ["asc", "desc"]
		});
		const conflictedDataTables = computed(() => {
			return sortedDataTables.value.filter((dt) => {
				return dt.conflict === true && dt.status === "modified";
			});
		});
		const hasDataTableConflicts = computed(() => conflictedDataTables.value.length > 0);
		const dataTableWarningMessage = computed(() => {
			if (!hasDataTableConflicts.value) return "";
			return i18n.baseText("settings.sourceControl.modals.pull.dataTablesWarning", { interpolate: { count: conflictedDataTables.value.length } });
		});
		const policyBlockedCount = computed(() => status.value.filter(isBlockedByPolicy).length);
		const policyCheckFailedCount = computed(() => status.value.filter(isPolicyCheckFailed).length);
		const LISTED_TYPES = [
			SOURCE_CONTROL_FILE_TYPE.workflow,
			SOURCE_CONTROL_FILE_TYPE.credential,
			SOURCE_CONTROL_FILE_TYPE.datatable
		];
		/** Counts only the items listed in the tabs, so the number matches what the user sees. */
		const pullableListedCount = computed(() => status.value.filter((file) => LISTED_TYPES.includes(file.type) && !isBlockedByPolicy(file)).length);
		const activeDataSourceFiltered = computed(() => {
			if (activeTab.value === SOURCE_CONTROL_FILE_TYPE.workflow) return sortedWorkflows.value;
			if (activeTab.value === SOURCE_CONTROL_FILE_TYPE.credential) return sortedCredentials.value;
			if (activeTab.value === SOURCE_CONTROL_FILE_TYPE.datatable) return sortedDataTables.value;
			return [];
		});
		const toFileRow = (file) => ({
			id: `file:${file.id}`,
			type: "file",
			file,
			depth: 0
		});
		/** Blocked items go in their own group at the end, so they read as left out of the pull. */
		const activeRows = computed(() => {
			const files = activeDataSourceFiltered.value;
			const blocked = files.filter(isBlockedByPolicy);
			const pullableRows = activeTab.value === SOURCE_CONTROL_FILE_TYPE.workflow ? visibleWorkflowRows.value : files.filter((file) => !isBlockedByPolicy(file)).map(toFileRow);
			if (blocked.length === 0) return pullableRows;
			return [
				...pullableRows,
				{
					id: "policy-blocked-group",
					type: "policyGroup",
					count: blocked.length,
					depth: 0
				},
				...blocked.map(toFileRow)
			];
		});
		const filtersNoResultText = computed(() => {
			if (activeTab.value === SOURCE_CONTROL_FILE_TYPE.workflow) return i18n.baseText("workflows.noResults");
			if (activeTab.value === SOURCE_CONTROL_FILE_TYPE.credential) return i18n.baseText("credentials.noResults");
			if (activeTab.value === SOURCE_CONTROL_FILE_TYPE.datatable) return i18n.baseText("dataTables.noResults");
			return i18n.baseText("workflows.noResults");
		});
		const tabs = computed(() => {
			return [
				{
					label: i18n.baseText("settings.sourceControl.modals.tabs.workflows"),
					value: SOURCE_CONTROL_FILE_TYPE.workflow,
					total: groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.workflow]?.length || 0
				},
				{
					label: i18n.baseText("settings.sourceControl.modals.tabs.credentials"),
					value: SOURCE_CONTROL_FILE_TYPE.credential,
					total: groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.credential]?.length || 0
				},
				{
					label: i18n.baseText("settings.sourceControl.modals.tabs.dataTables"),
					value: SOURCE_CONTROL_FILE_TYPE.datatable,
					total: groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.datatable]?.length || 0
				}
			];
		});
		const otherFiles = computed(() => {
			const others = [];
			const variables = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.variables];
			if (variables) others.push.apply(others, variables);
			const tags = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.tags];
			if (tags) others.push.apply(others, tags);
			const folders = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.folders];
			if (folders) others.push.apply(others, folders);
			const projects = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.project];
			if (projects) others.push.apply(others, projects);
			return others;
		});
		const hasNothingToPull = computed(() => policyBlockedCount.value > 0 && pullableListedCount.value === 0 && !otherFiles.value.length);
		const pullButtonLabel = computed(() => {
			const showCount = policyBlockedCount.value > 0 && pullableListedCount.value > 0;
			const count = pullableListedCount.value;
			if (hasModifiedWorkflows.value) return showCount ? i18n.baseText("settings.sourceControl.modals.pull.buttons.saveCount", {
				adjustToNumber: count,
				interpolate: { count: `${count}` }
			}) : i18n.baseText("settings.sourceControl.modals.pull.buttons.save");
			return showCount ? i18n.baseText("settings.sourceControl.modals.pull.buttons.pullCount", {
				adjustToNumber: count,
				interpolate: { count: `${count}` }
			}) : i18n.baseText("settings.sourceControl.modals.pull.buttons.pull");
		});
		const otherFilesText = computed(() => {
			const parts = [];
			const variables = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.variables];
			if (variables?.length) parts.push(`Variables (${variables.length})`);
			const tags = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.tags];
			if (tags?.length) parts.push(`Tags (${tags.length})`);
			const folders = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.folders];
			if (folders?.length) parts.push(`Folders (${folders.length})`);
			const projects = groupedFilesByType.value[SOURCE_CONTROL_FILE_TYPE.project];
			if (projects?.length) parts.push(`Projects (${projects.length})`);
			return parts.join(", ");
		});
		function getTransferText(file) {
			const localProject = file.owner?.projectName ?? "";
			return file.transferTo === null ? i18n.baseText("settings.sourceControl.modals.pull.moveToPersonal", { interpolate: { localProject } }) : i18n.baseText("settings.sourceControl.modals.pull.moveOwner", { interpolate: {
				localProject,
				incomingProject: file.transferTo ?? ""
			} });
		}
		function close() {
			uiStore.closeModal(SOURCE_CONTROL_PULL_MODAL_KEY);
			router.back();
		}
		const modalOpen = computed(() => uiStore.modalsById[SOURCE_CONTROL_PULL_MODAL_KEY]?.open === true);
		function closeDialog() {
			close();
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		async function pullWorkfolder() {
			loadingService.startLoading(i18n.baseText("settings.sourceControl.loading.checkingForChanges"));
			const workflowsToAutoPublish = sortedWorkflows.value.filter((w) => w.willBeAutoPublished);
			try {
				const pullStatus = await sourceControlStore.pullWorkfolder(true, autoPublish.value);
				await notifyUserAboutPullWorkFolderOutcome(pullStatus, toast, router);
				sourceControlEventBus.emit("pull");
				if (workflowsToAutoPublish.length > 0) {
					const workflowResults = pullStatus.filter((file) => file.type === SOURCE_CONTROL_FILE_TYPE.workflow && !isBlockedByPolicy(file) && workflowsToAutoPublish.some((w) => w.id === file.id));
					if (workflowResults.length > 0) uiStore.openModalWithData({
						name: SOURCE_CONTROL_PULL_RESULT_MODAL_KEY,
						data: { workflows: workflowResults }
					});
				}
			} catch (error) {
				toast.showError(error, "Error");
			} finally {
				loadingService.stopLoading();
				close();
			}
		}
		function renderUpdatedAt(file) {
			return formatSourceControlUpdatedAt(file.updatedAt);
		}
		function openDiffModal(id) {
			telemetry.track("User clicks compare workflows", {
				workflow_id: id,
				context: "source_control_pull"
			});
			router.push({ query: {
				...route.query,
				diff: id,
				direction: "pull"
			} });
		}
		onMounted(() => {
			if (!props.data.status || props.data.status.length === 0) loadSourceControlStatus();
		});
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return !isLoading.value ? (openBlock(), createBlock(unref(Dialog_default), {
				key: 0,
				open: modalOpen.value,
				size: "2xlarge",
				"container-class": _ctx.$style.fixedHeight,
				"data-test-id": `${unref(SOURCE_CONTROL_PULL_MODAL_KEY)}-modal`,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), { class: normalizeClass(_ctx.$style.dialogHeader) }, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.title")), 1)]),
							_: 1
						}), createBaseVNode("div", { class: normalizeClass([[_ctx.$style.filtersRow], "mt-xs"]) }, [createVNode(unref(N8nText_default), { tag: "div" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.description")) + " ", 1), createVNode(unref(N8nLink_default), { to: unref(i18n).baseText("settings.sourceControl.docs.using.pushPull.url") }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.push.description.learnMore")), 1)]),
								_: 1
							}, 8, ["to"])]),
							_: 1
						})], 2)]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [
							policyBlockedCount.value > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 0,
								theme: "warning",
								class: "mb-xs",
								"data-test-id": "source-control-pull-policy-callout"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.policyBlockedCallout", {
									adjustToNumber: policyBlockedCount.value,
									interpolate: { count: `${policyBlockedCount.value}` }
								})), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							policyCheckFailedCount.value > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 1,
								theme: "warning",
								class: "mb-xs",
								"data-test-id": "source-control-pull-policy-check-failed-callout"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.policyCheckFailedCallout", {
									adjustToNumber: policyCheckFailedCount.value,
									interpolate: { count: `${policyCheckFailedCount.value}` }
								})), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.autoPublishSection) }, [createVNode(unref(N8nText_default), {
								tag: "div",
								bold: "",
								size: "medium",
								color: "text-dark"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.autoPublish.title")), 1)]),
								_: 1
							}), createVNode(unref(N8nSelect_default), {
								modelValue: autoPublish.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => autoPublish.value = $event),
								size: "medium",
								class: normalizeClass(_ctx.$style.select),
								"data-test-id": "auto-publish-select"
							}, {
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(autoPublishOptions.value, (option) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: option.value,
										value: option.value,
										label: option.label,
										disabled: option.disabled
									}, {
										default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.listOption) }, [createVNode(unref(N8nText_default), { bold: "" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(option.label), 1)]),
											_: 2
										}, 1024), option.description ? (openBlock(), createBlock(unref(N8nText_default), {
											key: 0,
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(option.description), 1)]),
											_: 2
										}, 1024)) : createCommentVNode("", true)], 2)]),
										_: 2
									}, 1032, [
										"value",
										"label",
										"disabled"
									]);
								}), 128))]),
								_: 1
							}, 8, ["modelValue", "class"])], 2),
							createBaseVNode("div", _hoisted_1, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tabs) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (tab) => {
								return openBlock(), createElementBlock("button", {
									key: tab.value,
									type: "button",
									class: normalizeClass([_ctx.$style.tab, { [_ctx.$style.tabActive]: activeTab.value === tab.value }]),
									"data-test-id": `source-control-pull-modal-tab-${tab.value}`,
									onClick: ($event) => activeTab.value = tab.value
								}, [createBaseVNode("div", null, toDisplayString(tab.label), 1), createVNode(unref(N8nText_default), {
									tag: "div",
									color: "text-light"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.itemCount", {
										adjustToNumber: tab.total,
										interpolate: { count: `${tab.total}` }
									})), 1)]),
									_: 2
								}, 1024)], 10, _hoisted_2);
							}), 128))], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.listColumn) }, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.table]) }, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.tableHeader]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerTitle) }, [createVNode(unref(N8nText_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.tableHeader.title")), 1)]),
								_: 1
							})], 2)], 2), createBaseVNode("div", _hoisted_3, [!activeDataSourceFiltered.value.length ? (openBlock(), createBlock(unref(N8nInfoTip_default), {
								key: 0,
								class: "p-xs",
								bold: false
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(filtersNoResultText.value), 1)]),
								_: 1
							})) : createCommentVNode("", true), activeRows.value.length ? (openBlock(), createBlock(unref(script$1), {
								key: 1,
								class: normalizeClass([_ctx.$style.scroller]),
								items: activeRows.value,
								"min-item-size": 57,
								"item-class": "scrollerItem"
							}, {
								default: withCtx(({ item: row, active, index }) => [createVNode(unref(script), {
									item: row,
									active,
									"size-dependencies": [
										row.type,
										row.type === "file" ? row.file.name : row.type === "folder" ? row.name : row.count,
										row.id,
										row.depth,
										row.type === "file" ? row.file.transferTo : void 0
									],
									"data-index": index
								}, {
									default: withCtx(() => [row.type === "folder" ? (openBlock(), createElementBlock("div", {
										key: 0,
										class: normalizeClass([_ctx.$style.folderRow, { [_ctx.$style.rowNoBorder]: index === activeRows.value.length - 1 }]),
										style: normalizeStyle({ paddingLeft: `${16 + row.depth * 16}px` }),
										"data-test-id": "source-control-pull-modal-folder-row"
									}, [createVNode(unref(N8nText_default), {
										tag: "span",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(row.name), 1)]),
										_: 2
									}, 1024), createBaseVNode("button", {
										type: "button",
										class: normalizeClass(_ctx.$style.folderToggle),
										"data-test-id": "source-control-pull-modal-folder-toggle",
										onClick: withModifiers(($event) => unref(toggleFolderCollapse)(row.id), ["stop"]),
										onMousedown: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"])),
										onPointerdown: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
									}, [createVNode(unref(N8nIcon_default), {
										icon: unref(isFolderCollapsed)(row.id) ? "chevron-right" : "chevron-down",
										color: "text-light",
										size: "small"
									}, null, 8, ["icon"])], 42, _hoisted_4)], 6)) : row.type === "policyGroup" ? (openBlock(), createElementBlock("div", {
										key: 1,
										class: normalizeClass(_ctx.$style.policyGroupRow),
										"data-test-id": "source-control-pull-policy-group"
									}, [createVNode(unref(N8nText_default), {
										tag: "span",
										size: "small",
										bold: "",
										color: "text-dark"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.policyBlockedGroup", { interpolate: { count: `${row.count}` } })), 1)]),
										_: 2
									}, 1024)], 2)) : (openBlock(), createElementBlock("div", {
										key: 2,
										class: normalizeClass([_ctx.$style.listItem, { [_ctx.$style.rowNoBorder]: index === activeRows.value.length - 1 }]),
										"data-test-id": "pull-modal-item"
									}, [createBaseVNode("div", {
										class: normalizeClass([_ctx.$style.itemContent]),
										style: normalizeStyle({ paddingLeft: `${row.depth * 16}px` })
									}, [
										createVNode(unref(N8nText_default), {
											tag: "div",
											bold: "",
											color: unref(isBlockedByPolicy)(row.file) ? "text-light" : "text-dark",
											class: normalizeClass([_ctx.$style.listItemName])
										}, {
											default: withCtx(() => [row.file.type === unref(SOURCE_CONTROL_FILE_TYPE).credential ? (openBlock(), createBlock(_component_RouterLink, {
												key: 0,
												target: "_blank",
												rel: "noopener noreferrer",
												to: {
													name: unref(VIEWS).CREDENTIALS,
													params: { credentialId: row.file.id }
												}
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(row.file.name), 1)]),
												_: 2
											}, 1032, ["to"])) : row.file.type === unref(SOURCE_CONTROL_FILE_TYPE).workflow ? (openBlock(), createBlock(_component_RouterLink, {
												key: 1,
												target: "_blank",
												rel: "noopener noreferrer",
												to: {
													name: unref(VIEWS).WORKFLOW,
													params: { workflowId: row.file.id }
												}
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(row.file.name), 1)]),
												_: 2
											}, 1032, ["to"])) : (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(row.file.name), 1))]),
											_: 2
										}, 1032, ["color", "class"]),
										createBaseVNode("div", { class: normalizeClass(_ctx.$style.statusLine) }, [
											row.file.updatedAt ? (openBlock(), createBlock(unref(N8nText_default), {
												key: 0,
												color: "text-light",
												size: "small"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(renderUpdatedAt(row.file)), 1)]),
												_: 2
											}, 1024)) : createCommentVNode("", true),
											row.file.willBeAutoPublished ? (openBlock(), createBlock(unref(N8nText_default), {
												key: 1,
												color: "success",
												size: "small",
												bold: ""
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.autoPublishing")), 1)]),
												_: 1
											})) : createCommentVNode("", true),
											row.file.isRemoteArchived ? (openBlock(), createBlock(unref(N8nText_default), {
												key: 2,
												color: "warning",
												size: "small",
												bold: ""
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.willBeArchived")), 1)]),
												_: 1
											})) : createCommentVNode("", true)
										], 2),
										row.file.transferTo !== void 0 && !unref(isBlockedByPolicy)(row.file) ? (openBlock(), createBlock(unref(N8nText_default), {
											key: 0,
											color: "text-light",
											step: "2xs"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(getTransferText(row.file)), 1)]),
											_: 2
										}, 1024)) : createCommentVNode("", true)
									], 6), createBaseVNode("span", { class: normalizeClass([_ctx.$style.badges]) }, [
										unref(isBlockedByPolicy)(row.file) ? (openBlock(), createBlock(unref(N8nHoverCard_default), {
											key: 0,
											side: "top",
											"open-delay": 200,
											"max-width": "320px"
										}, {
											trigger: withCtx(() => [createVNode(unref(N8nBadge_default), {
												variant: "warning",
												size: "xsmall",
												"data-test-id": "source-control-pull-policy-blocked"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.policyBlocked")), 1)]),
												_: 1
											})]),
											content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.policyCard) }, [createVNode(unref(N8nText_default), {
												tag: "p",
												size: "small",
												color: "text-dark"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.policyBlocked.tooltip")), 1)]),
												_: 1
											}), createVNode(unref(PolicyViolationList_default), {
												violations: row.file.contentImportPolicy?.violations ?? [],
												"label-of": unref(policyViolationLabelOf)
											}, null, 8, ["violations", "label-of"])], 2)]),
											_: 2
										}, 1024)) : createCommentVNode("", true),
										row.file.status === "created" ? (openBlock(), createBlock(unref(NewBadge_default), {
											key: 1,
											text: unref(getStatusText)(row.file.status),
											size: "xsmall"
										}, null, 8, ["text"])) : (openBlock(), createBlock(unref(N8nBadge_default), {
											key: 2,
											variant: unref(getStatusTheme)(row.file.status),
											size: "xsmall"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(getStatusText)(row.file.status)), 1)]),
											_: 2
										}, 1032, ["variant"])),
										isWorkflowDiffsEnabled.value ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [row.file.type === unref(SOURCE_CONTROL_FILE_TYPE).workflow && row.file.status === "modified" ? (openBlock(), createBlock(unref(N8nTooltip_default), {
											key: 0,
											content: unref(i18n).baseText("workflowDiff.compare"),
											placement: "top"
										}, {
											default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
												variant: "outline",
												icon: "file-diff",
												onClick: ($event) => openDiffModal(row.file.id)
											}, null, 8, ["onClick"])]),
											_: 2
										}, 1032, ["content"])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
									], 2)], 2))]),
									_: 2
								}, 1032, [
									"item",
									"active",
									"size-dependencies",
									"data-index"
								])]),
								_: 1
							}, 8, ["class", "items"])) : createCommentVNode("", true)])], 2)], 2)])
						]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), { class: normalizeClass(_ctx.$style.dialogFooter) }, {
						default: withCtx(() => [
							hasModifiedCredentials.value ? (openBlock(), createBlock(unref(N8nNotice_default), {
								key: 0,
								compact: false,
								class: "mt-0"
							}, {
								default: withCtx(() => [createVNode(unref(N8nText_default), { size: "small" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.modifiedCredentialsNotice")), 1)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							otherFiles.value.length ? (openBlock(), createElementBlock("div", _hoisted_6, [createVNode(unref(N8nText_default), {
								bold: "",
								size: "medium"
							}, {
								default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Additional changes to be pulled:", -1)])]),
								_: 1
							}), createVNode(unref(N8nText_default), { size: "small" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(otherFilesText.value), 1)]),
								_: 1
							})])) : createCommentVNode("", true),
							hasDataTableConflicts.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 2,
								theme: "warning",
								class: normalizeClass([_ctx.$style.dataTableWarning, "mb-xs"])
							}, {
								default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.warningContent) }, [createBaseVNode("div", null, toDisplayString(dataTableWarningMessage.value), 1), createVNode(unref(N8nScrollArea_default), {
									"max-height": "10vh",
									type: "auto"
								}, {
									default: withCtx(() => [createBaseVNode("ul", { class: normalizeClass(_ctx.$style.dataTableList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(conflictedDataTables.value, (table) => {
										return openBlock(), createElementBlock("li", {
											key: table.id,
											"data-test-id": "pull-modal-conflicting-data-table"
										}, toDisplayString(table.name), 1);
									}), 128))], 2)]),
									_: 1
								})], 2)]),
								_: 1
							}, 8, ["class"])) : createCommentVNode("", true),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
								variant: "outline",
								class: "mr-2xs",
								onClick: close
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pull.buttons.cancel")), 1)]),
								_: 1
							}), createVNode(unref(N8nButton_default), {
								variant: "solid",
								"data-test-id": "force-pull",
								disabled: hasNothingToPull.value,
								onClick: pullWorkfolder
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(pullButtonLabel.value), 1)]),
								_: 1
							}, 8, ["disabled"])], 2)
						]),
						_: 1
					}, 8, ["class"])
				]),
				_: 1
			}, 8, [
				"open",
				"container-class",
				"data-test-id"
			])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	fixedHeight: "_fixedHeight_1mqef_1",
	dialogHeader: "_dialogHeader_1mqef_6",
	dialogFooter: "_dialogFooter_1mqef_12",
	filtersRow: "_filtersRow_1mqef_17",
	filters: "_filters_1mqef_17",
	headerTitle: "_headerTitle_1mqef_30",
	filtersApplied: "_filtersApplied_1mqef_36",
	scroller: "_scroller_1mqef_40",
	listItem: "_listItem_1mqef_46",
	folderRow: "_folderRow_1mqef_56",
	folderToggle: "_folderToggle_1mqef_63",
	itemContent: "_itemContent_1mqef_76",
	listItemName: "_listItemName_1mqef_81",
	badges: "_badges_1mqef_98",
	footer: "_footer_1mqef_105",
	dataTableWarning: "_dataTableWarning_1mqef_111",
	warningContent: "_warningContent_1mqef_116",
	dataTableList: "_dataTableList_1mqef_122",
	listColumn: "_listColumn_1mqef_134",
	table: "_table_1mqef_139",
	tableHeader: "_tableHeader_1mqef_149",
	tabs: "_tabs_1mqef_155",
	tab: "_tab_1mqef_139",
	tabActive: "_tabActive_1mqef_183",
	autoPublishSection: "_autoPublishSection_1mqef_188",
	select: "_select_1mqef_196",
	statusLine: "_statusLine_1mqef_200",
	listOption: "_listOption_1mqef_206",
	rowNoBorder: "_rowNoBorder_1mqef_215",
	policyGroupRow: "_policyGroupRow_1mqef_219",
	policyCard: "_policyCard_1mqef_225"
} }]]);
export { SourceControlPullModal_default as default };
