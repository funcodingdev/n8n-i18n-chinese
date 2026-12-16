import { $d as createElementBlock, $f as ref, Ap as normalizeProps, Cf as openBlock, Ff as useTemplateRef, Gd as Fragment, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Jf as isRef, Lf as watch, Nf as useModel, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Wd as withModifiers, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, mf as mergeProps, nf as createTextVNode, np as shallowRef, pf as mergeModels, rf as createVNode, sf as guardReactiveProps, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $I as N8nEmptyState_default, $h as deleteProjectPolicy, Cg as PROJECT_POLICY_VIEW, GE as useRootStore, GF as N8nTimeAgo_default, Ih as usePolicyAdminAccess, ML as N8nBadge_default, PE as useToast, YI as Checkbox_default, ZL as N8nTooltip_default, _g as INSTANCE_POLICY_VIEW, bI as SettingsLayout_default, dF as Combobox_default, gF as Loading_default, gR as useI18n, iO as ResponseError, iR as N8nButton_default, jh as N8nDataTableServer_default, kL as DropdownMenu_default, nR as N8nText_default, ng as fetchInstanceAccess, oR as N8nIcon_default, pL as N8nCallout_default, qL as Input_default, rL as Select_default, sR as _plugin_vue_export_helper_default, vF as AlertDialog_default, vg as POLICIES_LANDING_VIEW, vm as useDocumentTitle, wI as N8nNodeIcon_default, yI as SettingsPageHeader_default } from "./app-CZfoQdN6.js";
import { a as PolicySelectionBar_default, o as ACCESS_ICON, r as FALLBACK_NODE_TYPE_ICON, s as ACCESS_LABEL_KEY, t as useTypeDecorations } from "./useTypeDecorations-9foTljbL.js";
import { t as matchesAllTerms } from "./matches-all-terms-Nc5YU0GC.js";
import { t as ProjectPolicyIcon_default } from "./ProjectPolicyIcon-JjHuqSit.js";
import { t as useTypeProjectAccess } from "./useTypeProjectAccess-BwCHMajw.js";
import { t as useProjectPolicies } from "./useProjectPolicies-2fkllXOx.js";
import { t as AddProjectPolicyDialog_default } from "./AddProjectPolicyDialog-e1neVQvM.js";
// ../../modules/type-availability-policies/frontend/src/project-policies-overview/PolicyCountsCell.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["aria-label"];
var PolicyCountsCell_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PolicyCountsCell",
	props: {
		allowed: {},
		restricted: {}
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				role: "img",
				class: normalizeClass(_ctx.$style.counts),
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.table.counts", { interpolate: {
					allowed: __props.allowed,
					restricted: __props.restricted
				} })
			}, [
				createVNode(unref(N8nIcon_default), {
					icon: "check",
					size: "small",
					color: "text-dark"
				}),
				createVNode(unref(N8nText_default), { color: "text-dark" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.allowed), 1)]),
					_: 1
				}),
				createBaseVNode("span", { class: normalizeClass(_ctx.$style.dot) }, "·", 2),
				createVNode(unref(N8nIcon_default), {
					icon: "lock",
					size: "small",
					color: "text-dark"
				}),
				createVNode(unref(N8nText_default), { color: "text-dark" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.restricted), 1)]),
					_: 1
				})
			], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": {
	counts: "_counts_1vqc1_1",
	dot: "_dot_1vqc1_7"
} }]]);
// ../../modules/type-availability-policies/frontend/src/project-policies-overview/TypeAccessCell.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var TypeAccessCell_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeAccessCell",
	props: {
		access: {},
		source: {}
	},
	setup(__props) {
		const i18n = useI18n();
		const SOURCE_LABEL_KEY = {
			"instance-lock": "typeAvailabilityPolicies.projectsOverview.typeAccess.source.instanceLock",
			project: "typeAvailabilityPolicies.projectsOverview.typeAccess.source.project",
			instance: "typeAvailabilityPolicies.projectsOverview.typeAccess.source.instance"
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				class: normalizeClass(_ctx.$style.cell),
				"data-test-id": "project-policies-type-access-cell"
			}, [!__props.access ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noValue")), 1)]),
				_: 1
			})) : (openBlock(), createElementBlock("span", {
				key: 1,
				class: normalizeClass(_ctx.$style.access)
			}, [createVNode(unref(N8nIcon_default), mergeProps(unref(ACCESS_ICON)[__props.access], { size: "medium" }), null, 16), createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-dark"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(ACCESS_LABEL_KEY)[__props.access])), 1)]),
				_: 1
			})], 2)), __props.access && __props.source ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 2,
				size: "xsmall",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(SOURCE_LABEL_KEY[__props.source])), 1)]),
				_: 1
			})) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	cell: "_cell_wf280_1",
	access: "_access_wf280_6"
} }]]);
// ../../modules/type-availability-policies/frontend/src/project-policies-overview/TypeAccessPicker.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var MAX_OPTIONS_PER_KIND = 50;
// ../../modules/type-availability-policies/frontend/src/project-policies-overview/TypeAccessPicker.vue
var TypeAccessPicker_default = /* @__PURE__ */ defineComponent({
	__name: "TypeAccessPicker",
	props: {
		"modelValue": { default: null },
		"modelModifiers": {}
	},
	emits: ["update:modelValue"],
	setup(__props) {
		const picked = useModel(__props, "modelValue");
		const i18n = useI18n();
		const rootStore = useRootStore();
		const decorations = {
			node: useTypeDecorations("node"),
			credential: useTypeDecorations("credential")
		};
		const names = shallowRef(null);
		const loading = ref(true);
		const searchTerm = ref("");
		const valueOf = (kind, name) => `${kind}:${name}`;
		const collator = new Intl.Collator();
		const options = computed(() => {
			const byKind = (kind) => (names.value?.[kind] ?? []).map((name) => ({
				kind,
				name,
				...decorations[kind].decorationOf(name),
				value: valueOf(kind, name)
			})).sort((a, b) => collator.compare(a.displayName, b.displayName));
			return {
				node: byKind("node"),
				credential: byKind("credential")
			};
		});
		const optionsByValue = computed(() => new Map([...options.value.node, ...options.value.credential].map((option) => [option.value, option])));
		const iconOf = (value) => optionsByValue.value.get(value)?.icon ?? FALLBACK_NODE_TYPE_ICON;
		const modelValue = computed(() => picked.value ? valueOf(picked.value.kind, picked.value.name) : "");
		const items = computed(() => {
			const query = searchTerm.value;
			const selected = optionsByValue.value.get(modelValue.value);
			const group = (kind, label) => {
				const shown = [];
				for (const option of options.value[kind]) {
					if (shown.length === MAX_OPTIONS_PER_KIND) break;
					if (matchesAllTerms(query, [option.displayName, option.name])) shown.push(option);
				}
				if (selected?.kind === kind && !shown.includes(selected)) shown.push(selected);
				const groupItems = shown.map(({ value, displayName }) => ({
					value,
					label: displayName,
					icon: "shield"
				}));
				return groupItems.length > 0 ? [{
					type: "group",
					label,
					items: groupItems
				}] : [];
			};
			return [...group("node", i18n.baseText("typeAvailabilityPolicies.projectsOverview.typeAccess.group.nodes")), ...group("credential", i18n.baseText("typeAvailabilityPolicies.projectsOverview.typeAccess.group.credentials"))];
		});
		function onOpenChange(open) {
			const pickedLabel = optionsByValue.value.get(modelValue.value)?.displayName;
			if (open && searchTerm.value === pickedLabel) searchTerm.value = "";
		}
		function onUpdate(value) {
			const option = typeof value === "string" ? optionsByValue.value.get(value) : void 0;
			picked.value = option ? {
				kind: option.kind,
				name: option.name,
				displayName: option.displayName
			} : null;
		}
		async function loadNames() {
			try {
				const [nodeAccess, credentialAccess] = await Promise.all([fetchInstanceAccess(rootStore.restApiContext, "node"), fetchInstanceAccess(rootStore.restApiContext, "credential")]);
				return {
					node: nodeAccess.types.map((type) => type.name),
					credential: credentialAccess.types.map((type) => type.name)
				};
			} catch {
				return null;
			}
		}
		onMounted(async () => {
			const [loadedNames] = await Promise.all([
				loadNames(),
				decorations.node.load(),
				decorations.credential.load()
			]);
			names.value = loadedNames;
			loading.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Combobox_default), {
				"model-value": modelValue.value,
				items: items.value,
				loading: loading.value,
				disabled: !loading.value && names.value === null,
				placeholder: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.typeAccess.placeholder"),
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.typeAccess.label"),
				size: "large",
				icon: "shield",
				"ignore-filter": "",
				clearable: "",
				"data-test-id": "project-policies-type-access",
				"onUpdate:modelValue": onUpdate,
				"onUpdate:searchTerm": _cache[0] || (_cache[0] = (value) => searchTerm.value = value),
				"onUpdate:open": onOpenChange
			}, {
				"item-leading": withCtx(({ item, ui }) => [createVNode(unref(N8nNodeIcon_default), mergeProps(iconOf(item.value), {
					size: 16,
					class: ui.class
				}), null, 16, ["class"])]),
				_: 1
			}, 8, [
				"model-value",
				"items",
				"loading",
				"disabled",
				"placeholder",
				"aria-label"
			]);
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/project-policies-overview/ProjectPoliciesTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = [
	"data-test-id",
	"data-project-id",
	"onClick"
];
var _hoisted_2 = { "data-test-id": "project-policies-set-by" };
var INSTANCE_ROW_ID = "instance";
var ProjectPoliciesTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPoliciesTable",
	props: /*@__PURE__*/ mergeModels({
		projects: {},
		instance: {},
		typeAccess: {}
	}, {
		"selection": { default: () => [] },
		"selectionModifiers": {},
		"selectedType": { default: null },
		"selectedTypeModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["edit", "delete"], ["update:selection", "update:selectedType"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		/** The ids of the selected projects. Only a project with its own policy can be selected. */
		const selection = useModel(__props, "selection");
		/** The type of the access column. The search and the filter of the projects do not change it. */
		const selectedType = useModel(__props, "selectedType");
		const i18n = useI18n();
		const rootStore = useRootStore();
		const search = ref("");
		const setByFilter = ref("all");
		const searchedProjects = computed(() => {
			const query = search.value.trim().toLowerCase();
			if (!query) return props.projects;
			return props.projects.filter((project) => project.name.toLowerCase().includes(query));
		});
		const filteredProjects = computed(() => {
			if (setByFilter.value === "all") return searchedProjects.value;
			const wantsPolicy = setByFilter.value === "project";
			return searchedProjects.value.filter((project) => project.hasPolicy === wantsPolicy);
		});
		watch([search, setByFilter], () => {
			const visible = new Set(filteredProjects.value.map((project) => project.projectId));
			const kept = selection.value.filter((id) => visible.has(id));
			if (kept.length !== selection.value.length) selection.value = kept;
		});
		const sortBy = ref([{
			id: "setBy",
			desc: false
		}]);
		const collator = new Intl.Collator();
		const sortedProjects = computed(() => {
			const [sort] = sortBy.value;
			const direction = sort?.desc ? -1 : 1;
			return [...filteredProjects.value].sort((a, b) => {
				const byName = collator.compare(a.name, b.name);
				const primary = sort?.id === "project" ? byName : Number(b.hasPolicy) - Number(a.hasPolicy);
				return direction * primary || byName;
			});
		});
		const rows = computed(() => [{
			id: INSTANCE_ROW_ID,
			project: null
		}, ...sortedProjects.value.map((project) => ({
			id: project.projectId,
			project
		}))]);
		const noMatch = computed(() => props.projects.length > 0 && filteredProjects.value.length === 0);
		const filterOptions = computed(() => {
			const total = searchedProjects.value.length;
			const withPolicy = searchedProjects.value.filter((project) => project.hasPolicy).length;
			return [
				[
					"all",
					"typeAvailabilityPolicies.landing.projects.all",
					total
				],
				[
					"project",
					"typeAvailabilityPolicies.projectsOverview.setBy.project",
					withPolicy
				],
				[
					"instance",
					"typeAvailabilityPolicies.projectsOverview.setBy.instance",
					total - withPolicy
				]
			].map(([value, labelKey, count]) => ({
				value,
				label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.option", { interpolate: {
					label: i18n.baseText(labelKey),
					count
				} })
			}));
		});
		function onFilterChange(value) {
			if (value === "all" || value === "project" || value === "instance") setByFilter.value = value;
		}
		const headers = computed(() => {
			const column = (key, width, sortable = false) => ({
				title: i18n.baseText(`typeAvailabilityPolicies.projectsOverview.table.${key}`),
				key,
				value: () => sortable ? "" : void 0,
				disableSort: !sortable,
				width
			});
			const blank = (key, width) => ({
				title: "",
				key,
				value: () => void 0,
				disableSort: true,
				width,
				resize: false
			});
			const typeAccessColumn = selectedType.value ? [{
				...blank("typeAccess", 220),
				title: i18n.baseText("typeAvailabilityPolicies.projectsOverview.typeAccess.column", { interpolate: { name: selectedType.value.displayName } })
			}] : [];
			return [
				blank("select", 40),
				{
					...column("project", void 0, true),
					minWidth: 340
				},
				column("setBy", 150, true),
				...typeAccessColumn,
				column("nodes", 180),
				column("credentials", 180),
				column("updated", 140),
				blank("actions", 56)
			];
		});
		/** The effective counts of a project, or the instance counts on the instance row. */
		function countsFor(item, kind) {
			return item.project ? item.project[kind].effective : props.instance[kind];
		}
		/** The access of the picked type in a project, or the instance access with no source. */
		function typeAccessOf(item) {
			if (!item.project) return { access: props.typeAccess?.instance };
			const entry = props.typeAccess?.projects.get(item.id);
			return {
				access: entry?.access,
				source: entry?.source
			};
		}
		const selectedIds = computed(() => new Set(selection.value));
		/** Adds the ids to the selection, or takes them out. The other selected ids stay. */
		function setSelected(ids, selected) {
			const changed = new Set(ids);
			selection.value = selected ? [.../* @__PURE__ */ new Set([...selection.value, ...ids])] : selection.value.filter((id) => !changed.has(id));
		}
		const selectableIds = computed(() => filteredProjects.value.filter((project) => project.hasPolicy).map((project) => project.projectId));
		const selectedCount = computed(() => selectableIds.value.filter((id) => selectedIds.value.has(id)).length);
		const allSelected = computed(() => selectableIds.value.length > 0 && selectedCount.value === selectableIds.value.length);
		const someSelected = computed(() => selectedCount.value > 0 && !allSelected.value);
		const selectRowLabel = (project) => i18n.baseText("typeAvailabilityPolicies.instancePolicy.bulk.selectRow", { interpolate: { name: project.name } });
		const editItem = {
			id: "edit",
			label: i18n.baseText("typeAvailabilityPolicies.projectsOverview.menu.edit")
		};
		const deleteItem = {
			id: "delete",
			label: i18n.baseText("typeAvailabilityPolicies.projectsOverview.menu.delete")
		};
		const instanceMenu = [editItem];
		const projectMenu = [editItem, deleteItem];
		const followsInstanceMenu = [editItem, {
			...deleteItem,
			disabled: true
		}];
		function menuItems(project) {
			if (!project) return instanceMenu;
			return project.hasPolicy ? projectMenu : followsInstanceMenu;
		}
		const instanceDescription = i18n.baseText("typeAvailabilityPolicies.projectsOverview.table.instanceDescription");
		const memberCount = ({ memberCount: count }) => i18n.baseText("typeAvailabilityPolicies.landing.projects.members", {
			adjustToNumber: count,
			interpolate: { count }
		});
		function onMenuSelect(project, action) {
			if (action === "edit") emit("edit", project);
			else if (project) emit("delete", project);
		}
		function onRowClick(_event, { item }) {
			emit("edit", item.project);
		}
		const searchInput = useTemplateRef("searchInput");
		function clearSearchAndFilter() {
			search.value = "";
			setByFilter.value = "all";
			searchInput.value?.focus();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.table) }, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.controls) }, [createVNode(unref(Input_default), {
					ref_key: "searchInput",
					ref: searchInput,
					modelValue: search.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => search.value = $event),
					placeholder: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.search.placeholder"),
					class: normalizeClass(_ctx.$style.search),
					size: "large",
					clearable: "",
					"data-test-id": "project-policies-search"
				}, {
					prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
					_: 1
				}, 8, [
					"modelValue",
					"placeholder",
					"class"
				]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.end) }, [createVNode(TypeAccessPicker_default, {
					modelValue: selectedType.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedType.value = $event),
					class: normalizeClass(_ctx.$style.picker)
				}, null, 8, ["modelValue", "class"]), createVNode(unref(Select_default), {
					"model-value": setByFilter.value,
					items: filterOptions.value,
					size: "large",
					icon: "funnel",
					align: "end",
					class: normalizeClass(_ctx.$style.filter),
					"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.filter.label"),
					"data-test-id": "project-policies-filter",
					"onUpdate:modelValue": onFilterChange
				}, null, 8, [
					"model-value",
					"items",
					"class",
					"aria-label"
				])], 2)], 2),
				createVNode(unref(N8nDataTableServer_default), {
					"sort-by": sortBy.value,
					"onUpdate:sortBy": _cache[5] || (_cache[5] = ($event) => sortBy.value = $event),
					headers: headers.value,
					items: rows.value,
					"items-length": rows.value.length,
					"item-value": "id",
					pagination: false,
					"data-test-id": "project-policies-table",
					"row-props": { class: _ctx.$style.row },
					"onClick:row": onRowClick
				}, {
					[`header.select`]: withCtx(() => [createVNode(unref(Checkbox_default), {
						"model-value": allSelected.value,
						indeterminate: someSelected.value,
						disabled: selectableIds.value.length === 0,
						"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.selectAll"),
						"onUpdate:modelValue": _cache[2] || (_cache[2] = (value) => setSelected(selectableIds.value, value))
					}, null, 8, [
						"model-value",
						"indeterminate",
						"disabled",
						"aria-label"
					])]),
					[`item.select`]: withCtx(({ item }) => [item.project?.hasPolicy ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.select),
						onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
					}, [createVNode(unref(Checkbox_default), {
						"model-value": selectedIds.value.has(item.id),
						"aria-label": selectRowLabel(item.project),
						"onUpdate:modelValue": (value) => setSelected([item.id], value)
					}, null, 8, [
						"model-value",
						"aria-label",
						"onUpdate:modelValue"
					])], 2)) : createCommentVNode("", true)]),
					[`item.project`]: withCtx(({ item }) => [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.name),
						"data-test-id": item.project ? "project-policies-open-project" : "project-policies-open-instance",
						"data-project-id": item.id,
						onClick: withModifiers(($event) => emit("edit", item.project), ["stop"])
					}, [item.project ? (openBlock(), createBlock(ProjectPolicyIcon_default, {
						key: 0,
						icon: item.project.icon
					}, null, 8, ["icon"])) : (openBlock(), createElementBlock("span", {
						key: 1,
						class: normalizeClass(_ctx.$style.instanceIcon),
						"aria-hidden": "true"
					}, [createVNode(unref(N8nIcon_default), {
						icon: "globe",
						color: "text-dark"
					})], 2)), createBaseVNode("span", { class: normalizeClass(_ctx.$style.nameStack) }, [createVNode(unref(N8nText_default), {
						color: "text-dark",
						bold: "",
						class: normalizeClass(_ctx.$style.nameText)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.project?.name ?? unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.title")), 1)]),
						_: 2
					}, 1032, ["class"]), createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.project ? memberCount(item.project) : unref(instanceDescription)), 1)]),
						_: 2
					}, 1024)], 2)], 10, _hoisted_1)]),
					[`item.setBy`]: withCtx(({ item }) => [createBaseVNode("div", _hoisted_2, [item.project?.hasPolicy ? (openBlock(), createBlock(unref(N8nBadge_default), {
						key: 0,
						variant: "outline",
						size: "small"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.setBy.project")), 1)]),
						_: 1
					})) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.setBy.instance")), 1)]),
						_: 1
					}))])]),
					[`item.typeAccess`]: withCtx(({ item }) => [__props.typeAccess ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [__props.typeAccess.state === "loading" ? (openBlock(), createBlock(unref(Loading_default), {
						key: 0,
						variant: "p",
						rows: 1
					})) : __props.typeAccess.state === "failed" && !item.project ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						color: "danger",
						"data-test-id": "project-policies-type-access-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.typeAccess.error")), 1)]),
						_: 1
					})) : (openBlock(), createBlock(TypeAccessCell_default, normalizeProps(mergeProps({ key: 2 }, typeAccessOf(item))), null, 16))], 64)) : createCommentVNode("", true)]),
					[`item.nodes`]: withCtx(({ item }) => [createVNode(PolicyCountsCell_default, normalizeProps(guardReactiveProps(countsFor(item, "node"))), null, 16)]),
					[`item.credentials`]: withCtx(({ item }) => [createVNode(PolicyCountsCell_default, normalizeProps(guardReactiveProps(countsFor(item, "credential"))), null, 16)]),
					[`item.updated`]: withCtx(({ item }) => [item.project?.updatedAt ? (openBlock(), createBlock(unref(N8nTimeAgo_default), {
						key: 0,
						date: item.project.updatedAt,
						locale: unref(rootStore).defaultLocale
					}, null, 8, ["date", "locale"])) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noValue")), 1)]),
						_: 1
					}))]),
					[`item.actions`]: withCtx(({ item }) => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.select),
						onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
					}, [createVNode(unref(DropdownMenu_default), {
						items: menuItems(item.project),
						placement: "bottom-end",
						onSelect: (action) => onMenuSelect(item.project, action)
					}, {
						trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "ghost",
							size: "small",
							icon: "ellipsis",
							"icon-only": "",
							"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.table.menuLabel", { interpolate: { name: item.project?.name ?? unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.title") } }),
							"data-test-id": "project-policies-menu-trigger"
						}, null, 8, ["aria-label"])]),
						"item-trailing": withCtx(({ item: menuItem }) => [menuItem.id === "delete" && menuItem.disabled ? (openBlock(), createBlock(unref(N8nTooltip_default), {
							key: 0,
							placement: "left"
						}, {
							content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.menu.deleteUnavailable")), 1)]),
							default: withCtx(() => [createVNode(unref(N8nIcon_default), {
								icon: "info",
								size: "small",
								color: "text-light"
							})]),
							_: 1
						})) : createCommentVNode("", true)]),
						_: 2
					}, 1032, ["items", "onSelect"])], 2)]),
					_: 2
				}, 1032, [
					"sort-by",
					"headers",
					"items",
					"items-length",
					"row-props"
				]),
				noMatch.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 0,
					size: "small",
					description: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.table.noMatch"),
					"button-text": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noMatch.clear"),
					"data-test-id": "project-policies-no-match",
					"onClick:button": clearSearchAndFilter
				}, null, 8, ["description", "button-text"])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	table: "_table_1d9la_3",
	controls: "_controls_1d9la_9",
	search: "_search_1d9la_15",
	end: "_end_1d9la_21",
	picker: "_picker_1d9la_28",
	filter: "_filter_1d9la_33",
	row: "_row_1d9la_38",
	select: "_select_1d9la_42",
	name: "_name_1d9la_48",
	nameStack: "_nameStack_1d9la_68",
	nameText: "_nameText_1d9la_74",
	instanceIcon: "_instanceIcon_1d9la_80"
} }]]);
// ../../modules/type-availability-policies/frontend/src/project-policies-overview/ProjectPoliciesOverviewView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ProjectPoliciesOverviewView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPoliciesOverviewView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const toast = useToast();
		const rootStore = useRootStore();
		const documentTitle = useDocumentTitle();
		const { entryRouteName, canManageProjectPolicies } = usePolicyAdminAccess();
		const canOpen = computed(() => entryRouteName.value === "TypeAvailabilityPoliciesView" && canManageProjectPolicies.value);
		const { projects, instance, load } = useProjectPolicies();
		const typeAccess = useTypeProjectAccess();
		const { picked: pickedType, column: typeAccessColumn } = typeAccess;
		const loading = ref(true);
		const selection = ref([]);
		const dialogOpen = ref(false);
		const dialogProjectId = ref();
		const withoutPolicy = computed(() => (projects.value ?? []).filter((p) => !p.hasPolicy));
		const canAdd = computed(() => withoutPolicy.value.length > 0);
		async function reload() {
			const [loaded] = await Promise.all([load(), typeAccess.refresh()]);
			loading.value = false;
			return loaded;
		}
		watch(projects, (list) => {
			if (!list || selection.value.length === 0) return;
			const deletable = new Set(list.filter((p) => p.hasPolicy).map((p) => p.projectId));
			const kept = selection.value.filter((id) => deletable.has(id));
			if (kept.length !== selection.value.length) selection.value = kept;
		});
		function onBack() {
			router.push({ name: POLICIES_LANDING_VIEW });
		}
		/** A project without a policy has no page to edit yet, so the admin starts one in the dialog. */
		function onEdit(project) {
			if (!project) router.push({ name: INSTANCE_POLICY_VIEW });
			else if (project.hasPolicy) router.push({
				name: PROJECT_POLICY_VIEW,
				params: { teamProjectId: project.projectId }
			});
			else {
				dialogProjectId.value = project.projectId;
				dialogOpen.value = true;
			}
		}
		function onAdd() {
			dialogProjectId.value = void 0;
			dialogOpen.value = true;
		}
		const pendingDelete = ref(null);
		const deleting = ref(false);
		const selectedProjects = computed(() => {
			const selected = new Set(selection.value);
			return (projects.value ?? []).filter((project) => selected.has(project.projectId));
		});
		function askToDelete(list, bulk) {
			if (deleting.value || list.length === 0) return;
			pendingDelete.value = {
				projects: list,
				bulk
			};
		}
		const t = (key, count, values = {}) => i18n.baseText(key, {
			adjustToNumber: count,
			interpolate: values
		});
		const confirmText = computed(() => {
			const pending = pendingDelete.value;
			if (!pending) return {
				title: "",
				message: "",
				action: ""
			};
			const count = pending.projects.length;
			const name = pending.projects[0].name;
			return {
				title: pending.bulk ? t("typeAvailabilityPolicies.projectsOverview.bulk.title", count, { count }) : t("typeAvailabilityPolicies.projectsOverview.delete.title", 1, { name }),
				message: t("typeAvailabilityPolicies.projectsOverview.confirm.message", count),
				action: t("typeAvailabilityPolicies.projectsOverview.confirm.action", count)
			};
		});
		function isStatus(error, status) {
			return error instanceof ResponseError && error.httpStatusCode === status;
		}
		async function confirmDelete() {
			const pending = pendingDelete.value;
			if (!pending || deleting.value) return;
			deleting.value = true;
			const results = await Promise.allSettled(pending.projects.map(async (project) => await deleteProjectPolicy(rootStore.restApiContext, project.projectId, {
				nodeTypesVersion: project.node.version,
				credentialTypesVersion: project.credential.version
			})));
			const failed = pending.projects.flatMap((project, index) => {
				const result = results[index];
				if (result.status === "fulfilled" || isStatus(result.reason, 404)) return [];
				return [{
					project,
					reason: result.reason
				}];
			});
			const deletedCount = pending.projects.length - failed.length;
			const failedIds = new Set(failed.map(({ project }) => project.projectId));
			const deletedIds = new Set(pending.projects.map(({ projectId }) => projectId).filter((id) => !failedIds.has(id)));
			selection.value = selection.value.filter((id) => !deletedIds.has(id));
			const reloaded = await reload();
			pendingDelete.value = null;
			deleting.value = false;
			if (deletedCount > 0) {
				toast.showMessage({
					type: "success",
					title: pending.bulk ? t("typeAvailabilityPolicies.projectsOverview.bulk.success", deletedCount, { count: deletedCount }) : t("typeAvailabilityPolicies.projectsOverview.delete.success", 1, { name: pending.projects[0].name }),
					message: pending.bulk ? t("typeAvailabilityPolicies.projectsOverview.bulk.successMessage") : void 0
				});
				if (!reloaded) toast.showMessage({
					type: "warning",
					title: t("typeAvailabilityPolicies.projectsOverview.reloadError"),
					message: t("typeAvailabilityPolicies.projectsOverview.reloadErrorMessage")
				});
			}
			if (failed.length > 0) {
				const [{ reason }] = failed;
				const names = failed.map(({ project }) => project.name).join(", ");
				const staleCount = failed.filter((result) => isStatus(result.reason, 409)).length;
				const stale = staleCount ? t("typeAvailabilityPolicies.projectsOverview.delete.stale", staleCount, { count: staleCount }) : "";
				toast.showMessage({
					type: "error",
					title: pending.bulk ? t("typeAvailabilityPolicies.projectsOverview.bulk.error", failed.length, { count: failed.length }) : t("typeAvailabilityPolicies.projectsOverview.delete.error"),
					message: pending.bulk ? [t("typeAvailabilityPolicies.projectsOverview.bulk.errorMessage", 1, { names }), stale].filter(Boolean).join(" ") : stale || (reason instanceof Error ? reason.message : String(reason))
				});
			}
		}
		function onConfirmOpenChange(open) {
			if (!open && !deleting.value) pendingDelete.value = null;
		}
		onMounted(() => {
			if (!canOpen.value) {
				router.replace({ name: entryRouteName.value });
				return;
			}
			documentTitle.set(i18n.baseText("typeAvailabilityPolicies.projectsOverview.title"));
			reload();
		});
		return (_ctx, _cache) => {
			return canOpen.value ? (openBlock(), createBlock(unref(SettingsLayout_default), {
				key: 0,
				"show-back": "",
				"full-width": "",
				"back-label": unref(i18n).baseText("typeAvailabilityPolicies.landing.title"),
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "project-policies-overview-view",
				onBack
			}, {
				default: withCtx(() => [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(SettingsPageHeader_default), {
						class: normalizeClass(_ctx.$style.headerText),
						title: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.title"),
						description: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.description"),
						"show-docs-link": false
					}, null, 8, [
						"class",
						"title",
						"description"
					]), unref(projects) ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 0,
						disabled: canAdd.value
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(unref(projects).length === 0 ? unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.noTeamProjects") : unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.allHavePolicy")), 1)]),
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							size: "large",
							icon: "plus",
							disabled: !canAdd.value,
							"data-test-id": "project-policies-add",
							onClick: onAdd
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.add")), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)], 2),
					unref(projects) && unref(instance) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(ProjectPoliciesTable_default, {
						selection: selection.value,
						"onUpdate:selection": _cache[0] || (_cache[0] = ($event) => selection.value = $event),
						"selected-type": unref(pickedType),
						"onUpdate:selectedType": _cache[1] || (_cache[1] = ($event) => isRef(pickedType) ? pickedType.value = $event : null),
						projects: unref(projects),
						instance: unref(instance),
						"type-access": unref(typeAccessColumn),
						onEdit,
						onDelete: _cache[2] || (_cache[2] = (project) => askToDelete([project], false))
					}, null, 8, [
						"selection",
						"selected-type",
						"projects",
						"instance",
						"type-access"
					]), createVNode(PolicySelectionBar_default, {
						count: selection.value.length,
						busy: deleting.value,
						onClear: _cache[4] || (_cache[4] = ($event) => selection.value = [])
					}, {
						actions: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							disabled: deleting.value,
							"focusable-when-disabled": "",
							"data-test-id": "project-policies-bulk-delete",
							"data-attr": "project-policies-bulk-delete",
							label: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.bulk.action"),
							onClick: _cache[3] || (_cache[3] = ($event) => askToDelete(selectedProjects.value, true))
						}, null, 8, ["disabled", "label"])]),
						_: 1
					}, 8, ["count", "busy"])], 64)) : !loading.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 1,
						theme: "danger",
						"data-test-id": "project-policies-load-error"
					}, {
						trailingContent: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							size: "small",
							onClick: reload
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
							_: 1
						})]),
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.loadError")) + " ", 1)]),
						_: 1
					})) : createCommentVNode("", true),
					createVNode(AddProjectPolicyDialog_default, {
						open: dialogOpen.value,
						"onUpdate:open": _cache[5] || (_cache[5] = ($event) => dialogOpen.value = $event),
						projects: withoutPolicy.value,
						"initial-project-id": dialogProjectId.value,
						onListChanged: reload
					}, null, 8, [
						"open",
						"projects",
						"initial-project-id"
					]),
					createVNode(unref(AlertDialog_default), {
						open: pendingDelete.value !== null,
						title: confirmText.value.title,
						description: confirmText.value.message,
						"action-label": confirmText.value.action,
						loading: deleting.value,
						"action-variant": "destructive",
						size: "medium",
						onAction: confirmDelete,
						"onUpdate:open": onConfirmOpenChange
					}, null, 8, [
						"open",
						"title",
						"description",
						"action-label",
						"loading"
					])
				]),
				_: 1
			}, 8, ["back-label", "class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_gha68_1",
	header: "_header_gha68_14",
	headerText: "_headerText_gha68_21"
} }]]);
export { ProjectPoliciesOverviewView_default as default };
