import { Ad as useDebounceFn, Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bf as mergeModels, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $_ as updateWorkflowReviewInstanceSettings, Ad as useWorkflowReviewsFeature, CC as getDebounceTime, CD as useToast, ND as useRootStore, QL as N8nInputLabel_default, QR as Input_default, Q_ as getWorkflowReviewInstanceSettings, Qb as DEFAULT_PROJECT_ICON, SL as SettingsLayout_default, TL as N8nNotice_default, _v as useLatestFetch, dD as DEBOUNCE_TIME, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, nz as N8nTooltip_default, sR as Select_default, sg as N8nDataTableServer_default, sz as N8nText_default, wD as VIEWS, xL as SettingsPageHeader_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as ResourceFiltersDropdown_default } from "./ResourceFiltersDropdown-CjaOV4Lr.js";
import { t as ProjectIcon_default } from "./ProjectIcon-BUnfcpZC.js";
// src/features/settings/security/ReviewPolicyProjectsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ReviewPolicyProjectsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ReviewPolicyProjectsTable",
	props: /*@__PURE__*/ mergeModels({
		projects: {},
		itemsLength: {},
		loading: { type: Boolean },
		readOnly: { type: Boolean },
		lockedReason: {},
		savingIds: {}
	}, {
		"tableOptions": { default: () => ({
			page: 0,
			itemsPerPage: 10,
			sortBy: []
		}) },
		"tableOptionsModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["update:options", "update:required"], ["update:tableOptions"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const tableOptions = useModel(__props, "tableOptions");
		const i18n = useI18n();
		const headers = computed(() => [{
			title: i18n.baseText("generic.project"),
			key: "name",
			disableSort: true
		}, {
			title: i18n.baseText("settings.reviewPolicy.projects.column.approval"),
			key: "requiredByInstance",
			disableSort: true
		}]);
		const approvalOptions = computed(() => [{
			value: "notRequired",
			label: i18n.baseText("settings.reviewPolicy.projects.option.notRequired"),
			icon: {
				type: "icon",
				value: "lock-unlocked"
			}
		}, {
			value: "required",
			label: i18n.baseText("settings.reviewPolicy.projects.option.required"),
			icon: {
				type: "icon",
				value: "lock"
			}
		}]);
		function approvalOf(project) {
			return props.lockedReason !== void 0 || project.requiredByInstance ? "required" : "notRequired";
		}
		function showsProjectAdminHint(project) {
			return props.lockedReason === void 0 && !project.requiredByInstance && project.requiredByProject;
		}
		function onApproval(project, value) {
			const required = value === "required";
			if (required === project.requiredByInstance) return;
			emit("update:required", project.id, required);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nDataTableServer_default), {
				page: tableOptions.value.page,
				"onUpdate:page": _cache[0] || (_cache[0] = ($event) => tableOptions.value.page = $event),
				"items-per-page": tableOptions.value.itemsPerPage,
				"onUpdate:itemsPerPage": _cache[1] || (_cache[1] = ($event) => tableOptions.value.itemsPerPage = $event),
				headers: headers.value,
				items: __props.projects,
				"items-length": __props.itemsLength,
				loading: __props.loading,
				"page-sizes": [
					10,
					25,
					50
				],
				"item-value": "id",
				"onUpdate:options": _cache[2] || (_cache[2] = ($event) => emit("update:options", $event))
			}, createSlots({
				[`item.name`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.project) }, [createVNode(ProjectIcon_default, {
					icon: item.icon ?? unref(DEFAULT_PROJECT_ICON),
					size: "small"
				}, null, 8, ["icon"]), createVNode(unref(N8nText_default), null, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
					_: 2
				}, 1024)], 2)]),
				[`item.requiredByInstance`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.approval) }, [createVNode(unref(N8nTooltip_default), {
					disabled: __props.lockedReason === void 0,
					placement: "top"
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(__props.lockedReason), 1)]),
					default: withCtx(() => [createBaseVNode("span", { class: normalizeClass({ [_ctx.$style.lockedControl]: __props.lockedReason !== void 0 }) }, [createVNode(unref(Select_default), {
						class: normalizeClass(_ctx.$style.inlineTrigger),
						"model-value": approvalOf(item),
						items: approvalOptions.value,
						size: "small",
						variant: "ghost",
						disabled: __props.readOnly || __props.lockedReason !== void 0 || __props.savingIds.has(item.id),
						"aria-label": unref(i18n).baseText("settings.reviewPolicy.projects.approvalFor", { interpolate: { project: item.name } }),
						"data-test-id": `review-policy-project-approval-${item.id}`,
						"data-attr": "review-policy-project-approval-select",
						"onUpdate:modelValue": ($event) => onApproval(item, $event)
					}, null, 8, [
						"class",
						"model-value",
						"items",
						"disabled",
						"aria-label",
						"data-test-id",
						"onUpdate:modelValue"
					])], 2)]),
					_: 2
				}, 1032, ["disabled"]), showsProjectAdminHint(item) ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.reviewPolicy.projects.requiredByProjectAdmin")), 1)]),
					_: 1
				})) : createCommentVNode("", true)], 2)]),
				_: 2
			}, [_ctx.$slots.empty ? {
				name: "cover",
				fn: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.empty) }, [renderSlot(_ctx.$slots, "empty")], 2)]),
				key: "0"
			} : void 0]), 1032, [
				"page",
				"items-per-page",
				"headers",
				"items",
				"items-length",
				"loading"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	project: "_project_tjdsy_2",
	approval: "_approval_tjdsy_3",
	inlineTrigger: "_inlineTrigger_tjdsy_11",
	empty: "_empty_tjdsy_17",
	lockedControl: "_lockedControl_tjdsy_24"
} }]]);
// src/features/settings/security/WorkflowReviewInstanceSettingsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PAGE_SIZE = 10;
var WorkflowReviewInstanceSettingsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowReviewInstanceSettingsView",
	setup(__props) {
		const FILTER_KEYS = ["approval"];
		const i18n = useI18n();
		const router = useRouter();
		const rootStore = useRootStore();
		const { showToast, showError } = useToast();
		const { isInstanceApprovalRequired } = useWorkflowReviewsFeature();
		const projects = ref([]);
		const count = ref(0);
		const managedByEnv = ref(false);
		const loading = ref(true);
		const loadFailed = ref(false);
		const savingIds = ref(/* @__PURE__ */ new Set());
		const search = ref("");
		const filters = ref({ approval: "" });
		const tableOptions = ref({
			page: 0,
			itemsPerPage: PAGE_SIZE,
			sortBy: []
		});
		/** Whether the shown page was loaded with a search term or a filter. */
		const loadedFiltered = ref(false);
		const approvalFilterOptions = computed(() => [{
			value: "notRequired",
			label: i18n.baseText("settings.reviewPolicy.projects.option.notRequired"),
			icon: {
				type: "icon",
				value: "lock-unlocked"
			}
		}, {
			value: "required",
			label: i18n.baseText("settings.reviewPolicy.projects.option.required"),
			icon: {
				type: "icon",
				value: "lock"
			}
		}]);
		const lockedReason = computed(() => isInstanceApprovalRequired.value ? i18n.baseText("settings.security.workflowReviews.instanceSettings.lockedByAlwaysRequired", { interpolate: { option: i18n.baseText("settings.security.workflowReviews.requireApproval.option.always") } }) : void 0);
		function requiredByInstanceQuery(approval) {
			return approval === "" ? {} : { requiredByInstance: approval === "required" };
		}
		const { next: nextLoad } = useLatestFetch();
		/**
		* `keepRowsOnError` is only for a reload with the query of the rows on screen (after a save).
		* A failed page, search or filter change must not keep rows of another query.
		*/
		async function load({ keepRowsOnError = false } = {}) {
			const isLatest = nextLoad();
			const { page = 0, itemsPerPage = PAGE_SIZE } = tableOptions.value;
			const term = search.value.trim();
			loading.value = true;
			try {
				const result = await getWorkflowReviewInstanceSettings(rootStore.restApiContext, {
					skip: page * itemsPerPage,
					take: itemsPerPage,
					...term ? { search: term } : {},
					...requiredByInstanceQuery(filters.value.approval)
				});
				if (!isLatest()) return;
				const lastPage = Math.max(0, Math.ceil(result.count / itemsPerPage) - 1);
				if (page > lastPage) {
					tableOptions.value = {
						...tableOptions.value,
						page: lastPage
					};
					await load();
					return;
				}
				projects.value = result.data;
				count.value = result.count;
				managedByEnv.value = result.managedByEnv;
				loadedFiltered.value = term !== "" || filters.value.approval !== "";
				loadFailed.value = false;
			} catch (error) {
				if (!isLatest()) return;
				if (keepRowsOnError) showError(error, i18n.baseText("settings.security.workflowReviews.instanceSettings.loadError"));
				else loadFailed.value = true;
			} finally {
				if (isLatest()) loading.value = false;
			}
		}
		async function onOptionsUpdate(options) {
			tableOptions.value = options;
			await load();
		}
		/** A new search or filter starts at the first page. */
		async function resetPage() {
			tableOptions.value = {
				...tableOptions.value,
				page: 0
			};
			await load();
		}
		const onSearch = useDebounceFn(resetPage, getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH));
		async function onApprovalFilter(value) {
			filters.value = { approval: value === "required" || value === "notRequired" ? value : "" };
			await resetPage();
		}
		async function resetFilters() {
			filters.value = { approval: "" };
			await resetPage();
		}
		function setRequiredByInstance(projectId, requiredByInstance) {
			projects.value = projects.value.map((project) => project.id === projectId ? {
				...project,
				requiredByInstance
			} : project);
		}
		function setSaving(projectId, saving) {
			const next = new Set(savingIds.value);
			if (saving) next.add(projectId);
			else next.delete(projectId);
			savingIds.value = next;
		}
		async function onRequired(projectId, required) {
			const previous = projects.value.find((project) => project.id === projectId)?.requiredByInstance;
			if (previous === void 0) return;
			setRequiredByInstance(projectId, required);
			setSaving(projectId, true);
			try {
				setRequiredByInstance(projectId, (await updateWorkflowReviewInstanceSettings(rootStore.restApiContext, projectId, { requiredByInstance: required })).requiredByInstance);
				load({ keepRowsOnError: true });
				showToast({
					type: "success",
					title: i18n.baseText("settings.security.workflowReviews.requireApproval.success"),
					message: ""
				});
			} catch (error) {
				setRequiredByInstance(projectId, previous);
				showError(error, i18n.baseText("settings.security.workflowReviews.error"));
			} finally {
				setSaving(projectId, false);
			}
		}
		function goBack() {
			router.push({ name: VIEWS.SECURITY_SETTINGS });
		}
		onMounted(load);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"full-width": "",
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.security"),
				"data-test-id": "workflow-review-instance-settings-view",
				onBack: goBack
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.security.workflowReviews.instanceSettings.page.title"),
						description: unref(i18n).baseText("settings.security.workflowReviews.instanceSettings.page.description"),
						"show-docs-link": false
					}, null, 8, ["title", "description"]),
					managedByEnv.value ? (openBlock(), createBlock(unref(N8nNotice_default), {
						key: 0,
						content: unref(i18n).baseText("settings.security.managedByEnv"),
						"data-test-id": "workflow-review-instance-settings-managed-by-env-notice"
					}, null, 8, ["content"])) : createCommentVNode("", true),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [createVNode(unref(Input_default), {
						modelValue: search.value,
						"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => search.value = $event), unref(onSearch)],
						class: normalizeClass(_ctx.$style.search),
						placeholder: unref(i18n).baseText("settings.security.workflowReviews.instanceSettings.search"),
						clearable: "",
						"data-test-id": "workflow-review-instance-settings-search"
					}, {
						prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
						_: 1
					}, 8, [
						"modelValue",
						"class",
						"placeholder",
						"onUpdate:modelValue"
					]), createVNode(ResourceFiltersDropdown_default, {
						"model-value": filters.value,
						keys: FILTER_KEYS,
						reset: resetFilters,
						shareable: false,
						"just-icon": ""
					}, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.filter) }, [createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("settings.reviewPolicy.projects.column.approval"),
							bold: false,
							size: "small",
							color: "text-base"
						}, null, 8, ["label"]), createVNode(unref(Select_default), {
							"model-value": filters.value.approval || void 0,
							items: approvalFilterOptions.value,
							size: "medium",
							clearable: "",
							placeholder: unref(i18n).baseText("settings.security.workflowReviews.instanceSettings.filter.all"),
							"data-test-id": "workflow-review-instance-settings-filter-approval",
							"onUpdate:modelValue": onApprovalFilter
						}, null, 8, [
							"model-value",
							"items",
							"placeholder"
						])], 2)]),
						_: 1
					}, 8, ["model-value"])], 2),
					loadFailed.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						color: "text-light",
						"data-test-id": "workflow-review-instance-settings-load-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.security.workflowReviews.instanceSettings.loadError")), 1)]),
						_: 1
					})) : (openBlock(), createBlock(ReviewPolicyProjectsTable_default, {
						key: 2,
						"table-options": tableOptions.value,
						"onUpdate:tableOptions": _cache[1] || (_cache[1] = ($event) => tableOptions.value = $event),
						projects: projects.value,
						"items-length": count.value,
						loading: loading.value,
						"read-only": managedByEnv.value,
						"locked-reason": lockedReason.value,
						"saving-ids": savingIds.value,
						"onUpdate:options": onOptionsUpdate,
						"onUpdate:required": onRequired
					}, createSlots({ _: 2 }, [!loading.value && count.value === 0 ? {
						name: "empty",
						fn: withCtx(() => [createVNode(unref(N8nText_default), {
							color: "text-light",
							"data-test-id": "workflow-review-instance-settings-empty"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(loadedFiltered.value ? "settings.security.workflowReviews.instanceSettings.noMatch" : "settings.security.workflowReviews.instanceSettings.empty")), 1)]),
							_: 1
						})]),
						key: "0"
					} : void 0]), 1032, [
						"table-options",
						"projects",
						"items-length",
						"loading",
						"read-only",
						"locked-reason",
						"saving-ids"
					]))
				]),
				_: 1
			}, 8, ["class", "back-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_w7zah_2",
	toolbar: "_toolbar_w7zah_10",
	search: "_search_w7zah_20",
	filter: "_filter_w7zah_26"
} }]]);
export { WorkflowReviewInstanceSettingsView_default as default };
