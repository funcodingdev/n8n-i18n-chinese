import { $d as nextTick, Bd as createTextVNode, Bf as shallowRef, Cf as withCtx, Dd as withKeys, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Lu as useMutationObserver, Mf as isRef, Nd as computed, Od as withModifiers, Pd as createBaseVNode, Qd as mergeProps, Rd as createSlots, Rf as shallowReactive, Ud as defineComponent, Vd as createVNode, Vo as useRoute, Zd as mergeModels, _f as useModel, bd as init_runtime_dom_esm_bundler, eo as defineStore, ep as init_shared_esm_bundler, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, mu as createReusableTemplate, pf as resolveDynamicComponent, pp as normalizeClass, sf as openBlock, tf as onBeforeUnmount, uf as renderSlot, vp as toDisplayString, xf as watch, yf as useTemplateRef, zu as usePreferredDark } from "./vendor-BmMVt6si.js";
import { Am as getCredentialRelatedTypes, CI as N8nButton_default, DF as Select_default, DT as VIEWS, EF as N8nPagination_default, EI as _plugin_vue_export_helper_default, Eo as singleFlight, FI as useI18n, Fx as TELEMETRY_EVENT, GN as DialogBody_default, Gm as usePolicyAdminAccess, HP as SettingsPageHeader_default, Hl as sortByProperty, IT as useRootStore, JE as ResponseError, Mm as getRelatedTypes, Mp as useDocumentTitle, Nm as ANY_CREDENTIAL_NODE_TYPES, SF as N8nEmptyState_default, Sh as RESTRICT_REVIEW_STORE_ID, TI as N8nIcon_default, TT as useToast, UN as AlertDialog_default, UP as SettingsLayout_default, WN as DialogFooter_default, WP as N8nSelectedItemsInfo_default, Xv as typeDescriptions, ZP as PreviewBadge_default, _h as INSTANCE_POLICY_STORE_ID, bh as POLICY_TAB_LABEL_KEY, ch as fetchCredentialTypeSummaries, dh as fetchInstancePolicy, eI as DropdownMenu_default, fI as Input_default, fh as fetchNodeTypeSummaries, gh as INSTANCE_POLICY_DOCS_URL, gy as get, hF as N8nOption_default, hh as setInstanceTypeAccess, hy as use, jT as useTelemetry, kP as N8nSegmentControl_default, km as buildCredentialTypeIndex, lh as fetchCredentialTypeUsage, mF as N8nSelect_default, oh as useTypeAvailabilityPoliciesStore, ph as fetchNodeTypeUsage, qN as Dialog_default, qP as N8nNodeIcon_default, tP as N8nDataTableServer_default, uh as fetchInstanceAccess, vF as Checkbox_default, xI as N8nText_default, yP as Tabs_default, yh as POLICIES_LANDING_VIEW, zO as policyActionSchema } from "./app-l3tm443v.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { t as createDeferredPromise } from "./deferred-promise-BZwLnjU3.js";
// ../../modules/type-availability-policies/frontend/src/instance-policy/typeIcon.ts
var ABSOLUTE_URL = /^(https?:)?\/\//;
function themed(value, theme) {
	return typeof value === "object" ? value[theme] : value;
}
/**
* Follows the editor's icon resolution, which a module cannot import. Returns `fallback` for an icon
* this module cannot draw, and `undefined` when the type has no icon of its own.
*/
function typeIcon(type, theme, baseUrl, fallback) {
	const iconUrl = themed(type.iconUrl, theme);
	if (iconUrl) return {
		type: "file",
		src: ABSOLUTE_URL.test(iconUrl) ? iconUrl : baseUrl + iconUrl
	};
	const icon = themed(type.icon, theme);
	const color = type.iconColor ? `var(--node--icon--color--${type.iconColor})` : void 0;
	if (icon?.startsWith("fa:")) return {
		type: "icon",
		name: icon.slice(3),
		color
	};
	if (icon?.startsWith("node:")) return icon.includes(".") ? fallback : {
		type: "icon",
		name: icon,
		color
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/credentialTypeIcon.ts
/** For a type with no icon this module can resolve, for example one that names a node type. */
var FALLBACK_TYPE_ICON = {
	type: "icon",
	name: "key-round"
};
/** Follows the editor's `CredentialIcon`, which a module cannot import. */
function credentialTypeIcon(types, name, theme, baseUrl, visited = /* @__PURE__ */ new Set()) {
	const type = types.get(name);
	if (!type || visited.has(name)) return void 0;
	visited.add(name);
	const ownIcon = typeIcon(type, theme, baseUrl, FALLBACK_TYPE_ICON);
	if (ownIcon) return ownIcon;
	for (const parent of type.extends ?? []) {
		const parentIcon = credentialTypeIcon(types, parent, theme, baseUrl, visited);
		if (parentIcon) return parentIcon;
	}
}
// ../../modules/type-availability-policies/frontend/src/components/PolicySelectionBar.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var PolicySelectionBar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PolicySelectionBar",
	props: {
		count: {},
		canRestrict: { type: Boolean },
		canAllow: { type: Boolean },
		busy: { type: Boolean }
	},
	emits: [
		"restrict",
		"allow",
		"clear"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const announcement = ref("");
		watch(() => props.count, (count, previous) => {
			if (count > 0) announcement.value = i18n.baseText("typeAvailabilityPolicies.instancePolicy.bulk.announce", {
				adjustToNumber: count,
				interpolate: { count: String(count) }
			});
			else if (previous > 0) announcement.value = i18n.baseText("typeAvailabilityPolicies.instancePolicy.bulk.cleared");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.root),
				onKeydown: _cache[3] || (_cache[3] = withKeys(($event) => emit("clear"), ["esc"]))
			}, [createBaseVNode("span", {
				role: "status",
				"aria-live": "polite",
				"aria-atomic": "true",
				class: normalizeClass(_ctx.$style.status),
				"data-test-id": "policy-bulk-status"
			}, toDisplayString(announcement.value), 3), createVNode(unref(N8nSelectedItemsInfo_default), {
				role: "group",
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.toolbarLabel"),
				class: normalizeClass(_ctx.$style.bar),
				"selected-count": __props.count,
				onClearSelection: _cache[2] || (_cache[2] = ($event) => emit("clear"))
			}, {
				actions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					disabled: !__props.canRestrict || __props.busy,
					"focusable-when-disabled": "",
					"data-test-id": "policy-bulk-restrict",
					"data-attr": "policy-bulk-restrict",
					label: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.restrict"),
					onClick: _cache[0] || (_cache[0] = ($event) => emit("restrict"))
				}, null, 8, ["disabled", "label"]), createVNode(unref(N8nButton_default), {
					variant: "outline",
					disabled: !__props.canAllow || __props.busy,
					"focusable-when-disabled": "",
					"data-test-id": "policy-bulk-allow",
					"data-attr": "policy-bulk-allow",
					label: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.allow"),
					onClick: _cache[1] || (_cache[1] = ($event) => emit("allow"))
				}, null, 8, ["disabled", "label"])]),
				_: 1
			}, 8, [
				"aria-label",
				"class",
				"selected-count"
			])], 34);
		};
	}
}), [["__cssModules", { "$style": {
	root: "_root_xv7th_1",
	status: "_status_xv7th_10",
	bar: "_bar_xv7th_20"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/InstancePolicyTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = [
	"data-test-id",
	"data-type-name",
	"onClick"
];
var _hoisted_2 = ["data-test-id"];
var InstancePolicyTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "InstancePolicyTable",
	props: /*@__PURE__*/ mergeModels({
		rows: {},
		loading: { type: Boolean },
		searchPlaceholder: {},
		noMatchText: {},
		bulkBusy: { type: Boolean }
	}, {
		"selection": { default: () => [] },
		"selectionModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"change",
		"bulkChange",
		"open"
	], ["update:selection"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		/**
		* The names of the selected types. It is kept when the page, the search or the filter changes, so
		* the bar counts the selected rows that are hidden too.
		*/
		const selection = useModel(__props, "selection");
		const i18n = useI18n();
		const ACCESS_LABEL_KEY = {
			allow: "typeAvailabilityPolicies.instancePolicy.table.access.allow",
			deny: "typeAvailabilityPolicies.instancePolicy.table.access.deny",
			delegate: "typeAvailabilityPolicies.instancePolicy.table.access.delegate"
		};
		const ACCESS_ICON = {
			allow: {
				icon: "check",
				color: "success"
			},
			deny: {
				icon: "lock",
				color: "danger"
			},
			delegate: {
				icon: "lock-unlocked",
				color: "secondary"
			}
		};
		const USAGE_COLUMNS = [
			{
				key: "projects",
				title: "typeAvailabilityPolicies.instancePolicy.table.projects"
			},
			{
				key: "uses",
				title: "typeAvailabilityPolicies.instancePolicy.table.uses"
			},
			{
				key: "workflows",
				title: "typeAvailabilityPolicies.instancePolicy.table.workflows"
			},
			{
				key: "activeWorkflows",
				title: "typeAvailabilityPolicies.instancePolicy.table.activeWorkflows"
			}
		];
		const ACCESS_ORDER = [
			"allow",
			"delegate",
			"deny"
		];
		const search = ref("");
		const accessFilter = ref("all");
		const sortBy = ref([{
			id: "displayName",
			desc: false
		}]);
		const page = ref(0);
		const PAGE_SIZES = [
			10,
			25,
			50,
			100
		];
		const itemsPerPage = ref(25);
		const headers = computed(() => [
			{
				title: "",
				key: "select",
				value: () => void 0,
				width: 40,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.name"),
				key: "displayName",
				minWidth: 200
			},
			{
				title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.access"),
				key: "access",
				width: 136
			},
			...USAGE_COLUMNS.map((column) => ({
				title: i18n.baseText(column.title),
				key: column.key,
				value: (row) => row.usage?.[column.key].toString() ?? i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.noValue"),
				width: 92
			}))
		]);
		function isUsageKey(id) {
			return USAGE_COLUMNS.some((column) => column.key === id);
		}
		const collator = new Intl.Collator();
		const byName = (a, b) => collator.compare(a.displayName, b.displayName);
		function compareRows(id, direction) {
			if (id === "access") return (a, b) => direction * (ACCESS_ORDER.indexOf(a.access) - ACCESS_ORDER.indexOf(b.access)) || byName(a, b);
			if (isUsageKey(id)) return (a, b) => {
				const aCount = a.usage?.[id];
				const bCount = b.usage?.[id];
				return Number(aCount === void 0) - Number(bCount === void 0) || direction * ((aCount ?? 0) - (bCount ?? 0)) || byName(a, b);
			};
			return (a, b) => direction * byName(a, b);
		}
		const sortedRows = computed(() => {
			const [sort] = sortBy.value;
			return [...props.rows].sort(compareRows(sort?.id, sort?.desc ? -1 : 1));
		});
		const searchedRows = computed(() => {
			const query = search.value.trim().toLowerCase();
			if (!query) return sortedRows.value;
			return sortedRows.value.filter((row) => row.displayName.toLowerCase().includes(query) || row.name.toLowerCase().includes(query));
		});
		const filterOptions = computed(() => {
			const count = (access) => searchedRows.value.filter((row) => row.access === access).length;
			const options = [{
				value: "all",
				label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.all", { interpolate: { count: searchedRows.value.length } })
			}];
			for (const access of ACCESS_ORDER) {
				const accessCount = count(access);
				if (access === "delegate" && accessCount === 0 && accessFilter.value !== "delegate") continue;
				options.push({
					value: access,
					label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.option", { interpolate: {
						label: i18n.baseText(ACCESS_LABEL_KEY[access]),
						count: accessCount
					} })
				});
			}
			return options;
		});
		function isAccessFilter(value) {
			return value === "all" || ACCESS_ORDER.some((access) => access === value);
		}
		function onFilterChange(value) {
			if (isAccessFilter(value)) accessFilter.value = value;
		}
		const filteredRows = computed(() => accessFilter.value === "all" ? searchedRows.value : searchedRows.value.filter((row) => row.access === accessFilter.value));
		const noMatch = computed(() => props.rows.length > 0 && filteredRows.value.length === 0);
		const searchInput = useTemplateRef("searchInput");
		function clearSearchAndFilter() {
			search.value = "";
			accessFilter.value = "all";
			searchInput.value?.focus();
		}
		const pageRows = computed(() => filteredRows.value.slice(page.value * itemsPerPage.value, (page.value + 1) * itemsPerPage.value));
		watch([
			search,
			accessFilter,
			sortBy,
			itemsPerPage
		], () => {
			page.value = 0;
		});
		watch(() => filteredRows.value.length, (count) => {
			page.value = Math.min(page.value, Math.max(0, Math.ceil(count / itemsPerPage.value) - 1));
		});
		const filter = useTemplateRef("filter");
		const root = useTemplateRef("root");
		/**
		* Puts the focus on the name button of a type. When its row is not on the page, the focus goes to the
		* access filter, which decides which rows the table shows.
		*/
		function returnFocus(name) {
			const button = [...root.value?.querySelectorAll("[data-type-name]") ?? []].find((element) => element.dataset.typeName === name);
			if (button) button.focus();
			else focusFilter();
		}
		function focusFilter() {
			filter.value?.focus();
		}
		watch(pageRows, async () => {
			const focused = document.activeElement;
			const focusedRow = focused instanceof HTMLElement ? focused.dataset.typeName ?? focused.dataset.accessOf : void 0;
			if (focusedRow === void 0) return;
			await nextTick();
			if (document.activeElement === document.body) returnFocus(focusedRow);
		}, { flush: "pre" });
		__expose({ returnFocus });
		const rowsByName = computed(() => new Map(props.rows.map((row) => [row.name, row])));
		const selectedRows = computed(() => selection.value.flatMap((name) => rowsByName.value.get(name) ?? []));
		watch(rowsByName, (rows) => {
			if (rows.size === 0) return;
			const kept = selection.value.filter((name) => rows.get(name)?.editable === true);
			if (kept.length !== selection.value.length) selection.value = kept;
		});
		const selectedNames = computed(() => new Set(selection.value));
		/** Adds the names to the selection, or takes them out. The other selected names stay. */
		function setSelected(names, selected) {
			if (selected) selection.value = [.../* @__PURE__ */ new Set([...selection.value, ...names])];
			else {
				const removed = new Set(names);
				selection.value = selection.value.filter((name) => !removed.has(name));
			}
		}
		const pageSelectableNames = computed(() => pageRows.value.filter((row) => row.editable).map((row) => row.name));
		const pageSelectedCount = computed(() => pageSelectableNames.value.filter((name) => selectedNames.value.has(name)).length);
		const pageAllSelected = computed(() => pageSelectableNames.value.length > 0 && pageSelectedCount.value === pageSelectableNames.value.length);
		const pageSomeSelected = computed(() => pageSelectedCount.value > 0 && !pageAllSelected.value);
		const selectableRows = computed(() => filteredRows.value.filter((row) => row.editable));
		const allSelected = computed(() => selectableRows.value.every((row) => selectedNames.value.has(row.name)));
		function selectAll() {
			setSelected(selectableRows.value.map((row) => row.name), true);
		}
		const canRestrict = computed(() => selectedRows.value.some((row) => row.access !== "deny"));
		const canAllow = computed(() => selectedRows.value.some((row) => row.access !== "allow"));
		const selectRowLabel = (row) => i18n.baseText("typeAvailabilityPolicies.instancePolicy.bulk.selectRow", { interpolate: { name: row.displayName } });
		function onBulkChange(access) {
			emit("bulkChange", selectedRows.value.map((row) => ({
				name: row.name,
				label: row.displayName
			})), access);
		}
		/**
		* The bar leaves the DOM with the selection, so the focus goes to the checkbox of the page. A
		* disabled checkbox cannot take the focus, so then it goes to the filter.
		*/
		function focusSelectAll() {
			const selectPage = root.value?.querySelector("[data-test-id=\"instance-policy-select-page\"]");
			if (selectPage && !selectPage.disabled) selectPage.focus();
			else focusFilter();
		}
		watch(() => selection.value.length, async (count) => {
			if (count > 0 || !root.value?.contains(document.activeElement)) return;
			const focused = document.activeElement;
			await nextTick();
			if (focused && !focused.isConnected) focusSelectAll();
		}, { flush: "pre" });
		function menuItems(current) {
			return ["allow", "deny"].map((access) => ({
				id: access,
				label: i18n.baseText(ACCESS_LABEL_KEY[access]),
				checked: access === current
			}));
		}
		const accessMenuItems = computed(() => ({
			allow: menuItems("allow"),
			deny: menuItems("deny"),
			delegate: menuItems("delegate")
		}));
		function onRowClick(_event, { item }) {
			emit("open", item.name);
		}
		async function onAccessChange(row, access) {
			if (access === row.access) return;
			emit("change", row.name, access, row.displayName);
			await nextTick();
			if (!pageRows.value.some(({ name }) => name === row.name)) focusFilter();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "root",
				ref: root,
				class: normalizeClass(_ctx.$style.table)
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.controls) }, [
					renderSlot(_ctx.$slots, "toolbar-start"),
					createVNode(unref(Input_default), {
						ref_key: "searchInput",
						ref: searchInput,
						modelValue: search.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => search.value = $event),
						placeholder: __props.searchPlaceholder,
						class: normalizeClass(_ctx.$style.search),
						size: "large",
						clearable: "",
						"data-test-id": "instance-policy-search"
					}, {
						prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
						_: 1
					}, 8, [
						"modelValue",
						"placeholder",
						"class"
					]),
					createVNode(unref(Select_default), {
						ref_key: "filter",
						ref: filter,
						"model-value": accessFilter.value,
						items: filterOptions.value,
						size: "large",
						icon: "funnel",
						align: "end",
						class: normalizeClass(_ctx.$style.filter),
						"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.filter.label"),
						"data-test-id": "instance-policy-access-filter",
						"onUpdate:modelValue": onFilterChange
					}, null, 8, [
						"model-value",
						"items",
						"class",
						"aria-label"
					])
				], 2),
				selectableRows.value.length > 0 ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.selectAllButton),
					variant: "ghost",
					size: "small",
					disabled: allSelected.value,
					"focusable-when-disabled": "",
					"data-test-id": "instance-policy-select-all",
					"data-attr": "instance-policy-select-all",
					label: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.selectAllPages", {
						adjustToNumber: selectableRows.value.length,
						interpolate: { count: String(selectableRows.value.length) }
					}),
					onClick: selectAll
				}, null, 8, [
					"class",
					"disabled",
					"label"
				])) : createCommentVNode("", true),
				createVNode(unref(N8nDataTableServer_default), {
					"sort-by": sortBy.value,
					"onUpdate:sortBy": _cache[4] || (_cache[4] = ($event) => sortBy.value = $event),
					headers: headers.value,
					items: pageRows.value,
					"items-length": filteredRows.value.length,
					loading: __props.loading && !noMatch.value,
					"item-value": "name",
					"pin-columns": 2,
					pagination: false,
					"data-test-id": "instance-policy-table",
					"row-props": { class: _ctx.$style.row },
					"onClick:row": onRowClick
				}, createSlots({
					[`header.select`]: withCtx(() => [createVNode(unref(Checkbox_default), {
						"model-value": pageAllSelected.value,
						indeterminate: pageSomeSelected.value,
						disabled: pageSelectableNames.value.length === 0,
						"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.selectPage"),
						"data-test-id": "instance-policy-select-page",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = (value) => setSelected(pageSelectableNames.value, value))
					}, null, 8, [
						"model-value",
						"indeterminate",
						"disabled",
						"aria-label"
					])]),
					[`item.select`]: withCtx(({ item }) => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.select),
						onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
					}, [createVNode(unref(Checkbox_default), {
						"model-value": selectedNames.value.has(item.name),
						disabled: !item.editable,
						"aria-label": selectRowLabel(item),
						"onUpdate:modelValue": (value) => setSelected([item.name], value)
					}, null, 8, [
						"model-value",
						"disabled",
						"aria-label",
						"onUpdate:modelValue"
					])], 2)]),
					[`item.displayName`]: withCtx(({ item }) => [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.name),
						"data-test-id": `instance-policy-open-${item.name}`,
						"data-type-name": item.name,
						onClick: withModifiers(($event) => emit("open", item.name), ["stop"])
					}, [createVNode(unref(N8nNodeIcon_default), mergeProps(item.icon, {
						size: 20,
						class: _ctx.$style.nameIcon
					}), null, 16, ["class"]), createVNode(unref(N8nText_default), {
						color: "text-dark",
						bold: "",
						class: normalizeClass(_ctx.$style.nameText)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.displayName), 1)]),
						_: 2
					}, 1032, ["class"])], 10, _hoisted_1)]),
					[`item.access`]: withCtx(({ item }) => [item.editable ? (openBlock(), createBlock(unref(DropdownMenu_default), {
						key: 0,
						items: accessMenuItems.value[item.access],
						placement: "bottom-start",
						"data-test-id": `instance-policy-access-${item.name}`,
						onSelect: (access) => onAccessChange(item, access)
					}, {
						trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "ghost",
							size: "small",
							"data-access-of": item.name,
							"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.access.ariaLabel", { interpolate: { name: item.displayName } }),
							onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
						}, {
							default: withCtx(() => [
								item.checking ? (openBlock(), createBlock(unref(N8nIcon_default), {
									key: 0,
									icon: "loader-circle",
									size: "small",
									spin: "",
									"data-test-id": `instance-policy-access-checking-${item.name}`
								}, null, 8, ["data-test-id"])) : (openBlock(), createBlock(unref(N8nIcon_default), mergeProps({ key: 1 }, ACCESS_ICON[item.access], { size: "small" }), null, 16)),
								createTextVNode(" " + toDisplayString(unref(i18n).baseText(ACCESS_LABEL_KEY[item.access])) + " ", 1),
								createVNode(unref(N8nIcon_default), {
									icon: "chevron-down",
									size: "small"
								})
							]),
							_: 2
						}, 1032, ["data-access-of", "aria-label"])]),
						"item-leading": withCtx(({ item: menuItem, ui }) => [createVNode(unref(N8nIcon_default), mergeProps(ACCESS_ICON[menuItem.id], { class: ui.class }), null, 16, ["class"])]),
						_: 2
					}, 1032, [
						"items",
						"data-test-id",
						"onSelect"
					])) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.readOnly),
						"data-test-id": `instance-policy-access-${item.name}`
					}, [createVNode(unref(N8nIcon_default), mergeProps(ACCESS_ICON[item.access], { size: "small" }), null, 16), createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(ACCESS_LABEL_KEY[item.access])), 1)]),
						_: 2
					}, 1024)], 10, _hoisted_2))]),
					_: 2
				}, [noMatch.value ? {
					name: "cover",
					fn: withCtx(() => [createVNode(unref(N8nEmptyState_default), {
						size: "small",
						description: __props.noMatchText,
						"button-text": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noMatch.clear"),
						"data-test-id": "instance-policy-no-match",
						"onClick:button": clearSearchAndFilter
					}, null, 8, ["description", "button-text"])]),
					key: "0"
				} : void 0]), 1032, [
					"sort-by",
					"headers",
					"items",
					"items-length",
					"loading",
					"row-props"
				]),
				filteredRows.value.length > PAGE_SIZES[0] ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.footer)
				}, [createVNode(unref(N8nPagination_default), {
					"items-per-page": itemsPerPage.value,
					"onUpdate:itemsPerPage": _cache[5] || (_cache[5] = ($event) => itemsPerPage.value = $event),
					page: page.value + 1,
					"page-sizes": PAGE_SIZES,
					total: filteredRows.value.length,
					"show-total": false,
					"onUpdate:page": _cache[6] || (_cache[6] = (value) => page.value = value - 1)
				}, null, 8, [
					"items-per-page",
					"page",
					"total"
				])], 2)) : createCommentVNode("", true),
				createVNode(PolicySelectionBar_default, {
					count: selectedRows.value.length,
					"can-restrict": canRestrict.value,
					"can-allow": canAllow.value,
					busy: __props.bulkBusy,
					onRestrict: _cache[7] || (_cache[7] = ($event) => onBulkChange("deny")),
					onAllow: _cache[8] || (_cache[8] = ($event) => onBulkChange("allow")),
					onClear: _cache[9] || (_cache[9] = ($event) => selection.value = [])
				}, null, 8, [
					"count",
					"can-restrict",
					"can-allow",
					"busy"
				])
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	table: "_table_13fex_3",
	controls: "_controls_13fex_9",
	search: "_search_13fex_15",
	filter: "_filter_13fex_21",
	selectAllButton: "_selectAllButton_13fex_27",
	row: "_row_13fex_31",
	select: "_select_13fex_27",
	name: "_name_13fex_41",
	readOnly: "_readOnly_13fex_42",
	nameIcon: "_nameIcon_13fex_65",
	nameText: "_nameText_13fex_69",
	footer: "_footer_13fex_75"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/useTypeUsage.ts
init_reactivity_esm_bundler();
var NO_USAGE = {
	uses: 0,
	workflows: 0,
	activeWorkflows: 0,
	projects: 0
};
/**
* The usage counts of one type kind for the instance policy page. A type with no entry has no
* usage. `usageOf` returns `null` until the counts load, or when they do not load, so that the
* usage cells and lines show no value.
*/
function useTypeUsage(fetchUsage) {
	const usage = shallowRef(null);
	const load = singleFlight(async () => {
		try {
			usage.value = await fetchUsage();
		} catch {}
	});
	function usageOf(typeName) {
		if (usage.value === null) return null;
		return Object.hasOwn(usage.value, typeName) ? usage.value[typeName] : NO_USAGE;
	}
	const isLoaded = () => usage.value !== null;
	return {
		load,
		usageOf,
		isLoaded
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/instance-policy.store.ts
init_reactivity_esm_bundler();
function toTypeAccess(response) {
	return {
		version: response.version,
		types: new Map(response.types.map((type) => [type.name, type]))
	};
}
var isConflict = (error) => error instanceof ResponseError && error.httpStatusCode === 409;
var useInstancePolicyStore = defineStore(INSTANCE_POLICY_STORE_ID, () => {
	const rootStore = useRootStore();
	const typeAvailabilityStore = useTypeAvailabilityPoliciesStore();
	const policies = shallowReactive({
		node: null,
		credential: null
	});
	const loadStates = shallowReactive({
		node: "idle",
		credential: "idle"
	});
	const notEditable = shallowReactive({
		node: false,
		credential: false
	});
	const saveQueues = {
		node: Promise.resolve(),
		credential: Promise.resolve()
	};
	const generations = {
		node: 0,
		credential: 0
	};
	const loadRequests = {
		node: 0,
		credential: 0
	};
	const accessReads = {
		node: useLatestFetch(),
		credential: useLatestFetch()
	};
	const typeAccess = shallowReactive({
		node: null,
		credential: null
	});
	const accessLoading = shallowReactive({
		node: false,
		credential: false
	});
	const accessReadFailed = {
		node: false,
		credential: false
	};
	const usage = {
		node: useTypeUsage(async () => await fetchNodeTypeUsage(rootStore.restApiContext)),
		credential: useTypeUsage(async () => await fetchCredentialTypeUsage(rootStore.restApiContext))
	};
	const loadUsage = async (kind) => await usage[kind].load();
	/** Reads the usage counts of each kind that has none yet, for example after a failed read. */
	async function loadMissingUsage(kinds) {
		await Promise.all(kinds.filter((kind) => !usage[kind].isLoaded()).map(async (kind) => await loadUsage(kind)));
	}
	const usageOf = (kind, typeName) => usage[kind].usageOf(typeName);
	/**
	* Reads the access of the types. Only the latest read of a kind stores its answer or returns its
	* error, so a late answer to an older read changes nothing. Returns the read error, or `null`.
	*/
	async function loadTypeAccess(kind) {
		const isLatest = accessReads[kind].next();
		accessLoading[kind] = true;
		try {
			const access = toTypeAccess(await fetchInstanceAccess(rootStore.restApiContext, kind));
			if (isLatest()) {
				typeAccess[kind] = access;
				accessReadFailed[kind] = false;
			}
			return null;
		} catch (error) {
			if (!isLatest()) return null;
			accessReadFailed[kind] = true;
			return error;
		} finally {
			if (isLatest()) accessLoading[kind] = false;
		}
	}
	function accept(kind, policy) {
		const current = policies[kind];
		if (current && policy.version < current.version) return;
		policies[kind] = policy;
		if (current && policy.version > current.version) {
			notEditable[kind] = false;
			typeAvailabilityStore.reload();
		}
	}
	/**
	* Reads the access of the types again when it is older than the policy, because the server
	* evaluates the rules, or when the last read failed. Returns the read error, or `null`.
	*/
	async function syncTypeAccess(kind) {
		const current = policies[kind];
		if (!current) return null;
		if (typeAccess[kind]?.version === current.version && !accessReadFailed[kind]) return null;
		return await loadTypeAccess(kind);
	}
	async function loadKind(kind) {
		const request = ++loadRequests[kind];
		loadStates[kind] = "loading";
		try {
			accept(kind, await fetchInstancePolicy(rootStore.restApiContext, kind));
			const accessError = await loadTypeAccess(kind);
			if (request !== loadRequests[kind]) return {
				error: null,
				accessError: null
			};
			loadStates[kind] = "loaded";
			return {
				error: null,
				accessError
			};
		} catch (error) {
			if (request !== loadRequests[kind]) return {
				error: null,
				accessError: null
			};
			loadStates[kind] = "failed";
			return {
				error,
				accessError: null
			};
		}
	}
	/**
	* Loads the policy of each kind. Returns the errors of the kinds that failed to load, and the
	* errors of the access reads of the kinds that loaded.
	*/
	async function load(kinds) {
		const results = await Promise.all(kinds.map(async (kind) => await loadKind(kind)));
		return {
			errors: results.flatMap(({ error }) => error === null ? [] : [error]),
			accessErrors: results.flatMap(({ accessError }) => accessError === null ? [] : [accessError])
		};
	}
	/** Reads the access of each kind again when it is missing, older than the policy, or its last read failed. Returns the read errors. */
	async function loadAccess(kinds) {
		return (await Promise.all(kinds.map(async (kind) => await syncTypeAccess(kind)))).filter((error) => error !== null);
	}
	/**
	* Gives each type in `changes` its access, in one write of the policy. The write sends the
	* version when it starts, after the earlier writes of the same kind, so that it builds on their
	* result. The server places the rules.
	*/
	async function setAccess(kind, changes) {
		const generation = generations[kind];
		const run = saveQueues[kind].then(async () => await runSave(kind, changes, generation));
		saveQueues[kind] = run.catch(() => void 0);
		const result = await run;
		if (result.status !== "saved" && result.status !== "changed") return result;
		const accessError = await syncTypeAccess(kind);
		return accessError === null ? result : {
			...result,
			accessError
		};
	}
	async function runSave(kind, changes, generation) {
		if (generation !== generations[kind]) return { status: "dropped" };
		if (notEditable[kind]) return {
			status: "notEditable",
			sent: false
		};
		const current = policies[kind];
		if (!current) return {
			status: "failed",
			error: /* @__PURE__ */ new Error(`The ${kind} policy is not loaded`)
		};
		try {
			const result = await setInstanceTypeAccess(rootStore.restApiContext, kind, {
				changes: [...changes],
				version: current.version
			});
			accept(kind, result);
			return {
				status: "saved",
				warnings: result.warnings
			};
		} catch (error) {
			if (!isConflict(error)) return {
				status: "failed",
				error
			};
			return await resolveConflict(kind, current.version, error);
		}
	}
	async function resolveConflict(kind, sentVersion, error) {
		let latest;
		try {
			latest = await fetchInstancePolicy(rootStore.restApiContext, kind);
		} catch {
			return {
				status: "failed",
				error
			};
		}
		if (latest.version === sentVersion) {
			notEditable[kind] = true;
			return {
				status: "notEditable",
				sent: true
			};
		}
		generations[kind]++;
		accept(kind, latest);
		return { status: "changed" };
	}
	return {
		policies,
		loadStates,
		notEditable,
		typeAccess,
		accessLoading,
		load,
		loadAccess,
		loadUsage,
		loadMissingUsage,
		usageOf,
		setAccess
	};
});
// ../../modules/type-availability-policies/frontend/src/instance-policy/useInstancePolicy.ts
function useInstancePolicy() {
	const store = useInstancePolicyStore();
	const toast = useToast();
	const i18n = useI18n();
	const { manageableKinds } = usePolicyAdminAccess();
	async function load() {
		const { errors: [error], accessErrors: [accessError] } = await store.load(manageableKinds.value);
		if (error !== void 0) toast.showError(error, i18n.baseText("typeAvailabilityPolicies.instancePolicy.loadError"));
		if (accessError !== void 0) showAccessError(accessError);
	}
	/** Reads the access of the types again, for example after an earlier read failed. */
	async function loadAccess() {
		const [error] = await store.loadAccess(manageableKinds.value);
		if (error !== void 0) showAccessError(error);
	}
	/** Reads the usage counts of each manageable kind that has none yet, for an access dialog. */
	async function loadMissingUsage() {
		await store.loadMissingUsage(manageableKinds.value);
	}
	function showAccessError(error) {
		toast.showError(error, i18n.baseText("typeAvailabilityPolicies.instancePolicy.accessLoadError"));
	}
	/**
	* Gives every type in `typeNames` the same access in one write, so either all of them change or
	* none does. Tells the admin when the write did not save.
	*/
	async function setAccessMany(kind, typeNames, action) {
		const result = await store.setAccess(kind, typeNames.map((type) => ({
			type,
			access: action
		})));
		if (result.status === "changed") toast.showMessage({
			type: "warning",
			title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.changed.title"),
			message: i18n.baseText("typeAvailabilityPolicies.instancePolicy.changed.message")
		});
		else if (result.status === "notEditable" && result.sent) toast.showMessage({
			type: "error",
			title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.saveError"),
			message: i18n.baseText("typeAvailabilityPolicies.instancePolicy.notEditable.message"),
			duration: 0
		});
		else if (result.status === "failed") toast.showError(result.error, i18n.baseText("typeAvailabilityPolicies.instancePolicy.saveError"));
		if ((result.status === "saved" || result.status === "changed") && result.accessError !== void 0) showAccessError(result.accessError);
		return result;
	}
	async function setAccess(kind, typeName, action) {
		return await setAccessMany(kind, [typeName], action);
	}
	return {
		policies: store.policies,
		loadStates: store.loadStates,
		notEditable: store.notEditable,
		typeAccess: store.typeAccess,
		accessLoading: store.accessLoading,
		load,
		loadAccess,
		loadUsage: store.loadUsage,
		loadMissingUsage,
		usageOf: store.usageOf,
		setAccess,
		setAccessMany
	};
}
// ../../@n8n/utils/src/run-serially.ts
/** Serialize work per key. A failed operation does not block later work. */
async function runSerially(pending, key, work) {
	const run = (pending.get(key) ?? Promise.resolve()).catch(() => {}).then(work);
	pending.set(key, run);
	try {
		return await run;
	} finally {
		if (pending.get(key) === run) pending.delete(key);
	}
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/restrict-review/restrict-review.store.ts
init_reactivity_esm_bundler();
/**
* The review before an admin restricts a type that is in use. One review shows at a time on the
* page. A store saves wiring provide/inject through the tabs and the access dialogs, so the page
* calls `cancelAll` when it closes.
*/
var useRestrictReviewStore = defineStore(RESTRICT_REVIEW_STORE_ID, () => {
	const instancePolicy = useInstancePolicyStore();
	const request = shallowRef(null);
	const bulkRequest = shallowRef(null);
	let answer;
	const latestChange = shallowReactive(/* @__PURE__ */ new Map());
	const turns = /* @__PURE__ */ new Map();
	/** `true` while a restriction of the type waits and its review is not open yet. */
	const isChecking = (kind, name) => latestChange.get(`${kind}:${name}`)?.checking === true;
	function resolve(confirmed) {
		const open = answer;
		answer = void 0;
		request.value = null;
		bulkRequest.value = null;
		open?.resolve(confirmed);
	}
	function cancelAll() {
		latestChange.clear();
		resolve(false);
	}
	/**
	* Starts a change of the access of a type. Returns `true` at once when the change does not
	* restrict. Otherwise reads the usage again and returns a promise that resolves `true` when no
	* workflow uses the type or the admin confirms the review. A later change of the same type, for
	* example to Allowed while the counts load, makes this review resolve `false`.
	*/
	function reviewChange(kind, name, access, label) {
		const id = startChange(kind, name, access === "deny");
		if (access !== "deny") return true;
		return confirmRestrict(kind, [{
			name,
			label,
			id
		}], ([type]) => {
			request.value = {
				kind,
				...type
			};
		});
	}
	/**
	* Asks once before the admin restricts several types, with the same rules as `reviewChange`. The
	* review lists only the types that workflows may use. A later change of one of the types makes
	* it resolve `false`.
	*/
	async function reviewBulkRestrict(kind, types) {
		return await confirmRestrict(kind, types.map((type) => ({
			...type,
			id: startChange(kind, type.name, true)
		})), (items) => {
			bulkRequest.value = {
				kind,
				items,
				total: types.length
			};
		});
	}
	/** Ends a restriction of each type that still waits for its review, because a newer change replaces it. */
	function supersede(kind, names) {
		for (const name of names) if (latestChange.has(`${kind}:${name}`)) startChange(kind, name, false);
	}
	function startChange(kind, name, checking) {
		const id = Symbol(`${kind}:${name}`);
		latestChange.set(`${kind}:${name}`, {
			id,
			checking
		});
		return id;
	}
	async function confirmRestrict(kind, changes, open) {
		const isLatestChange = ({ name, id }) => latestChange.get(`${kind}:${name}`)?.id === id;
		const isLatest = () => changes.every(isLatestChange);
		const stopChecking = () => {
			for (const change of changes) if (isLatestChange(change)) latestChange.set(`${kind}:${change.name}`, {
				id: change.id,
				checking: false
			});
		};
		await instancePolicy.loadUsage(kind);
		const inUse = changes.map(({ name, label }) => ({
			name,
			label,
			usage: instancePolicy.usageOf(kind, name)
		})).filter(({ usage }) => usage === null || usage.uses > 0);
		if (!isLatest() || inUse.length === 0) {
			stopChecking();
			return isLatest();
		}
		return await runSerially(turns, "review", async () => {
			stopChecking();
			if (!isLatest()) return false;
			open(inUse);
			answer = createDeferredPromise();
			return await answer.promise;
		}) && isLatest();
	}
	return {
		request,
		bulkRequest,
		isChecking,
		reviewChange,
		reviewBulkRestrict,
		supersede,
		resolve,
		cancelAll
	};
});
// ../../modules/type-availability-policies/frontend/src/instance-policy/typeAccessRule.ts
/**
* False when a rule leaves the type open to project opt-in. The admin page sets only Allowed and
* Restricted, so it cannot change such a type without removing what that rule decides.
*/
function isTypeAccessEditable({ access, matchedRuleId }) {
	return !(access === "delegate" && matchedRuleId !== null);
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/useInstanceTypeAccess.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** The access of every type of one kind under the instance policy, for a tab of the admin page. */
function useInstanceTypeAccess(kind) {
	const instancePolicy = useInstancePolicy();
	const restrictReview = useRestrictReviewStore();
	const pending = shallowReactive(/* @__PURE__ */ new Map());
	const types = computed(() => Array.from(instancePolicy.typeAccess[kind]?.types.values() ?? [], (type) => ({
		name: type.name,
		access: pending.get(type.name)?.access ?? type.access,
		matchedRuleId: type.matchedRuleId,
		editable: isTypeAccessEditable(type),
		checking: restrictReview.isChecking(kind, type.name)
	})));
	const loading = computed(() => instancePolicy.accessLoading[kind] || instancePolicy.loadStates[kind] === "loading");
	watch(() => instancePolicy.typeAccess[kind]?.version, (version) => {
		if (version === void 0) return;
		for (const [name, change] of pending) if (change.savedVersion !== void 0 && version >= change.savedVersion) pending.delete(name);
	});
	onMounted(() => {
		instancePolicy.loadAccess();
	});
	/** `label` names the type in the review that asks before a type in use is restricted. */
	async function changeAccess(typeName, access, label) {
		const approved = restrictReview.reviewChange(kind, typeName, access, label);
		if (approved !== true && !await approved) return;
		const change = { access };
		pending.set(typeName, change);
		const result = await instancePolicy.setAccess(kind, typeName, access);
		settle([[typeName, change]], result);
	}
	/**
	* Gives the selected types the same access in one save. Types that cannot change here, or that
	* already have the access, are left out. A restriction asks once for all the types in use.
	* Returns `true` when the save went through.
	*/
	async function changeAccessMany(selected, access) {
		const byName = new Map(types.value.map((type) => [type.name, type]));
		const editable = selected.flatMap((item) => {
			const type = byName.get(item.name);
			return type?.editable ? [{
				item,
				type
			}] : [];
		});
		if (access !== "deny") restrictReview.supersede(kind, editable.map(({ item }) => item.name));
		const toChange = editable.filter(({ item, type }) => {
			const change = pending.get(item.name);
			return type.access !== access || change !== void 0 && change.savedVersion === void 0;
		}).map(({ item }) => item);
		if (toChange.length === 0) return false;
		const names = toChange.map(({ name }) => name);
		if (access === "deny" && !await restrictReview.reviewBulkRestrict(kind, toChange)) return false;
		const changes = names.map((name) => {
			const change = { access };
			pending.set(name, change);
			return [name, change];
		});
		const result = await instancePolicy.setAccessMany(kind, names, access);
		settle(changes, result);
		return result.status === "saved";
	}
	/** Keeps a saved change until its version arrives, or drops it so the row shows the server value. */
	function settle(changes, result) {
		const savedVersion = instancePolicy.policies[kind]?.version;
		const accessVersion = instancePolicy.typeAccess[kind]?.version ?? -1;
		const keep = result.status === "saved" && savedVersion !== void 0 && accessVersion < savedVersion;
		for (const [name, change] of changes) {
			if (pending.get(name) !== change) continue;
			if (keep) change.savedVersion = savedVersion;
			else pending.delete(name);
		}
	}
	const selection = ref([]);
	const bulkBusy = ref(false);
	/** Runs a bulk change of the selected rows and takes the saved ones out of the selection. */
	async function bulkChange(selected, access) {
		bulkBusy.value = true;
		try {
			if (!await changeAccessMany(selected, access)) return;
			const saved = new Set(selected.map(({ name }) => name));
			selection.value = selection.value.filter((name) => !saved.has(name));
		} finally {
			bulkBusy.value = false;
		}
	}
	return {
		types,
		loading,
		changeAccess,
		changeAccessMany,
		selection,
		bulkBusy,
		bulkChange
	};
}
// ../../modules/type-availability-policies/frontend/src/composables/useAppliedTheme.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The theme the editor shows. The editor sets `data-theme` on the body, or removes it to follow
* the system. A module cannot read the editor's UI store, so it reads the same signal.
*/
function useAppliedTheme() {
	const prefersDark = usePreferredDark();
	const bodyTheme = ref(document.body.getAttribute("data-theme"));
	useMutationObserver(document.body, () => {
		bodyTheme.value = document.body.getAttribute("data-theme");
	}, {
		attributes: true,
		attributeFilter: ["data-theme"]
	});
	return computed(() => {
		if (bodyTheme.value === "dark" || bodyTheme.value === "light") return bodyTheme.value;
		return prefersDark.value ? "dark" : "light";
	});
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/CredentialTypesTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/instance-policy/CredentialTypesTab.vue
var CredentialTypesTab_default = /* @__PURE__ */ defineComponent({
	__name: "CredentialTypesTab",
	emits: ["open"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const theme = useAppliedTheme();
		const instancePolicy = useInstancePolicy();
		const { types, loading, changeAccess, selection, bulkBusy, bulkChange } = useInstanceTypeAccess("credential");
		const typeSummaries = shallowRef(/* @__PURE__ */ new Map());
		const decorations = computed(() => {
			const byName = /* @__PURE__ */ new Map();
			for (const [name, summary] of typeSummaries.value) byName.set(name, {
				displayName: summary.displayName,
				icon: credentialTypeIcon(typeSummaries.value, name, theme.value, rootStore.baseUrl) ?? FALLBACK_TYPE_ICON
			});
			return byName;
		});
		const rows = computed(() => types.value.map((type) => ({
			...type,
			...decorations.value.get(type.name) ?? {
				displayName: type.name,
				icon: FALLBACK_TYPE_ICON
			},
			usage: instancePolicy.usageOf("credential", type.name)
		})));
		async function loadSummaries() {
			try {
				typeSummaries.value = await fetchCredentialTypeSummaries(rootStore.baseUrl);
			} catch {}
		}
		onMounted(async () => {
			await Promise.all([loadSummaries(), instancePolicy.loadUsage("credential")]);
		});
		const table = useTemplateRef("table");
		__expose({ returnFocus: (name) => table.value?.returnFocus(name) });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(InstancePolicyTable_default, {
				ref_key: "table",
				ref: table,
				selection: unref(selection),
				"onUpdate:selection": _cache[0] || (_cache[0] = ($event) => isRef(selection) ? selection.value = $event : null),
				rows: rows.value,
				"bulk-busy": unref(bulkBusy),
				loading: unref(loading),
				"search-placeholder": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.search.credential"),
				"no-match-text": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noMatch.credential"),
				"data-test-id": "credential-types-tab",
				onChange: unref(changeAccess),
				onBulkChange: unref(bulkChange),
				onOpen: _cache[1] || (_cache[1] = (name) => emit("open", name))
			}, {
				"toolbar-start": withCtx(() => [renderSlot(_ctx.$slots, "toolbar-start")]),
				_: 3
			}, 8, [
				"selection",
				"rows",
				"bulk-busy",
				"loading",
				"search-placeholder",
				"no-match-text",
				"onChange",
				"onBulkChange"
			]);
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/TypeAccessSelect.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var TypeAccessSelect_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeAccessSelect",
	props: {
		modelValue: {},
		label: {},
		disabled: {
			type: Boolean,
			default: false
		},
		loading: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const ACCESS_LABEL_KEY = {
			allow: "typeAvailabilityPolicies.access.allow",
			deny: "typeAvailabilityPolicies.access.deny",
			delegate: "typeAvailabilityPolicies.access.delegate"
		};
		const ACCESS_ICON = {
			allow: {
				icon: "check",
				color: "success"
			},
			deny: {
				icon: "lock",
				color: "danger"
			}
		};
		const options = computed(() => __props.modelValue === "delegate" ? [
			"allow",
			"deny",
			"delegate"
		] : ["allow", "deny"]);
		const valueIcon = computed(() => __props.modelValue ? ACCESS_ICON[__props.modelValue] : void 0);
		function onChange(value) {
			const action = policyActionSchema.safeParse(value);
			if (action.success && action.data !== __props.modelValue) emit("update:modelValue", action.data);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nSelect_default), {
				"model-value": __props.modelValue,
				disabled: __props.disabled || __props.modelValue === void 0,
				teleported: false,
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.access.ariaLabel", { interpolate: { name: __props.label } }),
				size: "small",
				class: normalizeClass(_ctx.$style.select),
				"data-test-id": "type-access-select",
				"onUpdate:modelValue": onChange
			}, createSlots({
				default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(options.value, (action) => {
					return openBlock(), createBlock(unref(N8nOption_default), {
						key: action,
						value: action,
						label: unref(i18n).baseText(ACCESS_LABEL_KEY[action])
					}, {
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.option) }, [ACCESS_ICON[action] ? (openBlock(), createBlock(unref(N8nIcon_default), {
							key: 0,
							icon: ACCESS_ICON[action].icon,
							color: ACCESS_ICON[action].color,
							size: "small"
						}, null, 8, ["icon", "color"])) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(unref(i18n).baseText(ACCESS_LABEL_KEY[action])), 1)], 2)]),
						_: 2
					}, 1032, ["value", "label"]);
				}), 128))]),
				_: 2
			}, [__props.loading || valueIcon.value ? {
				name: "prefix",
				fn: withCtx(() => [__props.loading ? (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 0,
					icon: "loader-circle",
					size: "small",
					spin: "",
					"data-test-id": "type-access-select-loading"
				})) : valueIcon.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					icon: valueIcon.value.icon,
					color: valueIcon.value.color,
					size: "small",
					"data-test-id": "type-access-select-icon"
				}, null, 8, ["icon", "color"])) : createCommentVNode("", true)]),
				key: "0"
			} : void 0]), 1032, [
				"model-value",
				"disabled",
				"aria-label",
				"class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	select: "_select_ojlnv_1",
	option: "_option_ojlnv_6"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/useTypeAccessEdits.ts
init_reactivity_esm_bundler();
/** Reads and changes the access of single types for the access dialogs. */
function useTypeAccessEdits() {
	const { manageableKinds } = usePolicyAdminAccess();
	const instancePolicy = useInstancePolicy();
	const restrictReview = useRestrictReviewStore();
	const pending = shallowReactive(/* @__PURE__ */ new Map());
	const keyOf = (kind, name) => `${kind}:${name}`;
	function currentTypeAccess(kind) {
		const access = instancePolicy.typeAccess[kind];
		return access?.version === instancePolicy.policies[kind]?.version ? access : void 0;
	}
	function accessOf(kind, name) {
		return pending.get(keyOf(kind, name))?.action ?? currentTypeAccess(kind)?.types.get(name)?.access;
	}
	function isLocked(kind, name) {
		const type = currentTypeAccess(kind)?.types.get(name);
		return type !== void 0 && !isTypeAccessEditable(type);
	}
	const canManage = (kind) => manageableKinds.value.includes(kind);
	/** See `usageOf` in the instance policy store: `null` while the counts are not loaded. */
	const usageOf = (kind, name) => instancePolicy.usageOf(kind, name);
	/** `label` names the type in the review that asks before a type in use is restricted. */
	async function setAccess(kind, name, action, label) {
		const approved = restrictReview.reviewChange(kind, name, action, label);
		if (approved !== true && !await approved) return;
		const key = keyOf(kind, name);
		const change = { action };
		pending.set(key, change);
		try {
			await instancePolicy.setAccess(kind, name, action);
		} finally {
			if (pending.get(key) === change) pending.delete(key);
		}
	}
	return {
		accessOf,
		isLocked,
		isChecking: restrictReview.isChecking,
		canManage,
		usageOf,
		setAccess
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/TypeAccessSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var SECTION_LIMIT = 6;
var TypeAccessSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeAccessSection",
	props: {
		kind: {},
		heading: {},
		items: {},
		nodeTypeOf: { type: Function },
		iconSize: { default: 20 }
	},
	setup(__props) {
		/** The section shows this many items, then a button for the rest. */
		const i18n = useI18n();
		const NodeTypeIcon = computed(() => get("node-type-icon"));
		const CredentialTypeIcon = computed(() => get("credential-type-icon"));
		const { accessOf, isLocked, isChecking, canManage, usageOf, setAccess } = useTypeAccessEdits();
		const expanded = ref(false);
		/** The same counts as the Uses, Workflows and Active workflows columns of the policy table. */
		function usageText(usage) {
			if (usage.uses === 0) return i18n.baseText("typeAvailabilityPolicies.usage.none");
			return i18n.baseText("typeAvailabilityPolicies.usage.summary", { interpolate: {
				uses: i18n.baseText("typeAvailabilityPolicies.usage.times", {
					adjustToNumber: usage.uses,
					interpolate: { count: String(usage.uses) }
				}),
				workflows: i18n.baseText("typeAvailabilityPolicies.usage.workflows", {
					adjustToNumber: usage.workflows,
					interpolate: { count: String(usage.workflows) }
				}),
				active: String(usage.activeWorkflows)
			} });
		}
		const visibleItems = computed(() => (expanded.value ? __props.items : __props.items.slice(0, SECTION_LIMIT)).map((item) => {
			const usage = usageOf(__props.kind, item.name);
			return {
				...item,
				usage: usage ? usageText(usage) : void 0
			};
		}));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", { class: normalizeClass(_ctx.$style.section) }, [
				createVNode(unref(N8nText_default), {
					tag: "p",
					size: "small",
					color: "text-light",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
					_: 1
				}),
				createBaseVNode("ul", { class: normalizeClass(_ctx.$style.list) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleItems.value, (item) => {
					return openBlock(), createElementBlock("li", {
						key: item.name,
						class: normalizeClass(_ctx.$style.item),
						"data-test-id": "type-access-item"
					}, [
						__props.kind === "node" && NodeTypeIcon.value ? (openBlock(), createBlock(resolveDynamicComponent(NodeTypeIcon.value), {
							key: 0,
							"node-type": __props.nodeTypeOf(item.name),
							size: __props.iconSize
						}, null, 8, ["node-type", "size"])) : __props.kind === "credential" && CredentialTypeIcon.value ? (openBlock(), createBlock(resolveDynamicComponent(CredentialTypeIcon.value), {
							key: 1,
							"credential-type-name": item.name,
							size: __props.iconSize
						}, null, 8, ["credential-type-name", "size"])) : createCommentVNode("", true),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.name) }, [createVNode(unref(N8nText_default), {
							tag: "p",
							size: "medium",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
							_: 2
						}, 1024), item.usage ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p",
							size: "small",
							color: "text-light",
							"data-test-id": "type-access-item-usage"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(item.usage), 1)]),
							_: 2
						}, 1024)) : createCommentVNode("", true)], 2),
						unref(canManage)(__props.kind) ? (openBlock(), createBlock(TypeAccessSelect_default, {
							key: 2,
							"model-value": unref(accessOf)(__props.kind, item.name),
							label: item.label,
							disabled: unref(isLocked)(__props.kind, item.name),
							loading: unref(isChecking)(__props.kind, item.name),
							"onUpdate:modelValue": (action) => unref(setAccess)(__props.kind, item.name, action, item.label)
						}, null, 8, [
							"model-value",
							"label",
							"disabled",
							"loading",
							"onUpdate:modelValue"
						])) : createCommentVNode("", true)
					], 2);
				}), 128))], 2),
				!expanded.value && __props.items.length > SECTION_LIMIT ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					variant: "ghost",
					size: "small",
					class: normalizeClass(_ctx.$style.more),
					"data-test-id": "type-access-show-more",
					onClick: _cache[0] || (_cache[0] = ($event) => expanded.value = true)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.accessDialog.related.more", { interpolate: { count: String(__props.items.length - SECTION_LIMIT) } })), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	section: "_section_118s4_1",
	list: "_list_118s4_7",
	item: "_item_118s4_15",
	name: "_name_118s4_25",
	more: "_more_118s4_30"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/focusDialogContent.ts
/**
* Puts the focus on the dialog itself when it opens. By default the dialog focuses its first
* control, the Access select, and selects the text of it, which reads as a pending choice.
*/
function focusDialogContent(event) {
	event.preventDefault();
	if (event.target instanceof HTMLElement) event.target.focus();
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/useRelatedTypeIndex.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var indexByNodeTypes = /* @__PURE__ */ new WeakMap();
function indexOf(nodeTypes) {
	let index = indexByNodeTypes.get(nodeTypes);
	if (!index) {
		index = buildCredentialTypeIndex(nodeTypes);
		indexByNodeTypes.set(nodeTypes, index);
	}
	return index;
}
/**
* Loads the node and credential type descriptions and the access and usage of the types for an
* access dialog, and turns related types into the sections that the dialog shows.
*/
function useRelatedTypeIndex() {
	const i18n = useI18n();
	const toast = useToast();
	const typeDescriptions$1 = use(typeDescriptions);
	const instancePolicy = useInstancePolicy();
	const typesLoaded = ref(false);
	onMounted(async () => {
		instancePolicy.loadAccess();
		instancePolicy.loadMissingUsage();
		try {
			await typeDescriptions$1.load();
			typesLoaded.value = true;
		} catch (error) {
			toast.showError(error, i18n.baseText("typeAvailabilityPolicies.accessDialog.loadError"));
		}
	});
	const index = computed(() => indexOf(typeDescriptions$1.nodeTypes()));
	const nodeTypeOf = (name) => index.value.latestNodeTypes.get(name);
	const nodeLabel = (name) => nodeTypeOf(name)?.displayName ?? name;
	const credentialLabel = (name) => typeDescriptions$1.credentialTypeDisplayName(name) ?? name;
	/** One section for each kind that has related types, with its items in label order. */
	function toSections(related) {
		return [{
			kind: "node",
			heading: i18n.baseText("typeAvailabilityPolicies.accessDialog.related.nodes"),
			items: sortByProperty("label", related.nodeTypes.map((name) => ({
				name,
				label: nodeLabel(name)
			})))
		}, {
			kind: "credential",
			heading: i18n.baseText("typeAvailabilityPolicies.accessDialog.related.credentials"),
			items: sortByProperty("label", related.credentialTypes.map((name) => ({
				name,
				label: credentialLabel(name)
			})))
		}].filter((section) => section.items.length > 0);
	}
	return {
		typesLoaded,
		index,
		nodeTypeOf,
		nodeLabel,
		credentialLabel,
		toSections
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/CredentialTypeAccessDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var CredentialTypeAccessDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CredentialTypeAccessDialog",
	props: /*@__PURE__*/ mergeModels({ credentialType: {} }, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const i18n = useI18n();
		const { typesLoaded, index, nodeTypeOf, credentialLabel, toSections } = useRelatedTypeIndex();
		const credentialName = computed(() => credentialLabel(__props.credentialType));
		const sections = computed(() => toSections(getCredentialRelatedTypes(__props.credentialType, index.value)));
		const descriptionKey = computed(() => sections.value.some((section) => section.kind === "credential") ? "typeAvailabilityPolicies.accessDialog.related.description" : "typeAvailabilityPolicies.credentialDialog.related.nodesOnly");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				header: unref(i18n).baseText("typeAvailabilityPolicies.credentialDialog.title", { interpolate: { name: credentialName.value } }),
				size: "xlarge",
				"data-test-id": "credential-type-access-dialog",
				onOpenAutoFocus: unref(focusDialogContent)
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(TypeAccessSection_default, {
						kind: "credential",
						heading: unref(i18n).baseText("typeAvailabilityPolicies.credentialDialog.credential"),
						items: [{
							name: __props.credentialType,
							label: credentialName.value
						}],
						"node-type-of": unref(nodeTypeOf),
						"icon-size": 24,
						"data-test-id": "credential-type-access-credential"
					}, null, 8, [
						"heading",
						"items",
						"node-type-of"
					]), unref(typesLoaded) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nText_default), {
						tag: "h3",
						size: "medium",
						color: "text-dark",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.credentialDialog.related.heading")), 1)]),
						_: 1
					}), sections.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "p",
						size: "small",
						color: "text-dark",
						"data-test-id": "credential-type-access-empty"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.credentialDialog.related.empty", { interpolate: { name: credentialName.value } })), 1)]),
						_: 1
					})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(N8nText_default), {
						tag: "p",
						size: "small",
						color: "text-dark",
						"data-test-id": "credential-type-access-description"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(descriptionKey.value, { interpolate: { name: credentialName.value } })), 1)]),
						_: 1
					}), (openBlock(true), createElementBlock(Fragment, null, renderList(sections.value, (section) => {
						return openBlock(), createBlock(TypeAccessSection_default, {
							key: `${__props.credentialType}:${section.kind}`,
							kind: section.kind,
							heading: section.heading,
							items: section.items,
							"node-type-of": unref(nodeTypeOf),
							"data-test-id": `credential-type-access-related-${section.kind}`
						}, null, 8, [
							"kind",
							"heading",
							"items",
							"node-type-of",
							"data-test-id"
						]);
					}), 128))], 64))], 64)) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						"data-test-id": "credential-type-access-done",
						onClick: _cache[0] || (_cache[0] = ($event) => open.value = false)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.done")), 1)]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"onOpenAutoFocus"
			]);
		};
	}
}), [["__cssModules", { "$style": { body: "_body_143uo_1" } }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/NodeTypeAccessDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var RELATED_TAB = "related";
var NodeTypeAccessDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeTypeAccessDialog",
	props: /*@__PURE__*/ mergeModels({ nodeType: {} }, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const i18n = useI18n();
		const { typesLoaded, index, nodeTypeOf, nodeLabel, toSections } = useRelatedTypeIndex();
		const { canManage } = useTypeAccessEdits();
		const nodeName = computed(() => nodeLabel(__props.nodeType));
		const sections = computed(() => toSections(getRelatedTypes(__props.nodeType, index.value)));
		const relatedCount = computed(() => sections.value.reduce((count, section) => count + section.items.length, 0));
		const tabs = computed(() => [{
			value: RELATED_TAB,
			label: i18n.baseText("typeAvailabilityPolicies.nodeDialog.relatedTab"),
			tag: typesLoaded.value ? String(relatedCount.value) : void 0
		}]);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				header: unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.title", { interpolate: { name: nodeName.value } }),
				size: "xlarge",
				"data-test-id": "node-type-access-dialog",
				onOpenAutoFocus: unref(focusDialogContent)
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createVNode(TypeAccessSection_default, {
							kind: "node",
							heading: unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.node"),
							items: [{
								name: __props.nodeType,
								label: nodeName.value
							}],
							"node-type-of": unref(nodeTypeOf),
							"icon-size": 24,
							"data-test-id": "node-type-access-node"
						}, null, 8, [
							"heading",
							"items",
							"node-type-of"
						]),
						createVNode(unref(Tabs_default), {
							"model-value": RELATED_TAB,
							options: tabs.value
						}, null, 8, ["options"]),
						unref(typesLoaded) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [unref(ANY_CREDENTIAL_NODE_TYPES).has(__props.nodeType) && unref(canManage)("credential") ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p",
							size: "small",
							color: "text-dark",
							"data-test-id": "node-type-access-any-credential"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.related.anyCredential", { interpolate: { name: nodeName.value } })), 1)]),
							_: 1
						})) : sections.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							tag: "p",
							size: "small",
							color: "text-dark",
							"data-test-id": "node-type-access-empty"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.related.empty", { interpolate: { name: nodeName.value } })), 1)]),
							_: 1
						})) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createVNode(unref(N8nText_default), {
							tag: "p",
							size: "small",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.accessDialog.related.description", { interpolate: { name: nodeName.value } })), 1)]),
							_: 1
						}), (openBlock(true), createElementBlock(Fragment, null, renderList(sections.value, (section) => {
							return openBlock(), createBlock(TypeAccessSection_default, {
								key: `${__props.nodeType}:${section.kind}`,
								kind: section.kind,
								heading: section.heading,
								items: section.items,
								"node-type-of": unref(nodeTypeOf),
								"data-test-id": `node-type-access-related-${section.kind}`
							}, null, 8, [
								"kind",
								"heading",
								"items",
								"node-type-of",
								"data-test-id"
							]);
						}), 128))], 64))], 64)) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						"data-test-id": "node-type-access-done",
						onClick: _cache[0] || (_cache[0] = ($event) => open.value = false)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.done")), 1)]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"onOpenAutoFocus"
			]);
		};
	}
}), [["__cssModules", { "$style": { body: "_body_143uo_1" } }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/nodeTypeIcon.ts
var FALLBACK_NODE_TYPE_ICON = {
	type: "icon",
	name: "box"
};
function nodeTypeIcon(summary, theme, baseUrl) {
	return typeIcon(summary, theme, baseUrl, FALLBACK_NODE_TYPE_ICON) ?? FALLBACK_NODE_TYPE_ICON;
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/NodeTypesTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/instance-policy/NodeTypesTab.vue
var NodeTypesTab_default = /* @__PURE__ */ defineComponent({
	__name: "NodeTypesTab",
	emits: ["open"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const theme = useAppliedTheme();
		const instancePolicy = useInstancePolicy();
		const { types, loading, changeAccess, selection, bulkBusy, bulkChange } = useInstanceTypeAccess("node");
		const typeSummaries = shallowRef(null);
		const decorations = computed(() => {
			const byName = /* @__PURE__ */ new Map();
			for (const [name, summary] of typeSummaries.value ?? []) byName.set(name, {
				displayName: summary.displayName,
				icon: nodeTypeIcon(summary, theme.value, rootStore.baseUrl)
			});
			return byName;
		});
		const rows = computed(() => {
			if (!typeSummaries.value) return [];
			return types.value.map((type) => ({
				...type,
				...decorations.value.get(type.name) ?? {
					displayName: type.name,
					icon: FALLBACK_NODE_TYPE_ICON
				},
				usage: instancePolicy.usageOf("node", type.name)
			}));
		});
		async function loadSummaries() {
			try {
				typeSummaries.value = await fetchNodeTypeSummaries(rootStore.baseUrl);
			} catch {
				typeSummaries.value = /* @__PURE__ */ new Map();
			}
		}
		onMounted(async () => {
			await Promise.all([loadSummaries(), instancePolicy.loadUsage("node")]);
		});
		const table = useTemplateRef("table");
		__expose({ returnFocus: (name) => table.value?.returnFocus(name) });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(InstancePolicyTable_default, {
				ref_key: "table",
				ref: table,
				selection: unref(selection),
				"onUpdate:selection": _cache[0] || (_cache[0] = ($event) => isRef(selection) ? selection.value = $event : null),
				rows: rows.value,
				"bulk-busy": unref(bulkBusy),
				loading: unref(loading) || typeSummaries.value === null,
				"search-placeholder": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.search.node"),
				"no-match-text": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noMatch.node"),
				"data-test-id": "node-types-tab",
				onChange: unref(changeAccess),
				onBulkChange: unref(bulkChange),
				onOpen: _cache[1] || (_cache[1] = (name) => emit("open", name))
			}, {
				"toolbar-start": withCtx(() => [renderSlot(_ctx.$slots, "toolbar-start")]),
				_: 3
			}, 8, [
				"selection",
				"rows",
				"bulk-busy",
				"loading",
				"search-placeholder",
				"no-match-text",
				"onChange",
				"onBulkChange"
			]);
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/type-availability-policies.telemetry.ts
var TELEMETRY_POLICY_KIND = {
	node: "node-types",
	credential: "credential-types"
};
// ../../modules/type-availability-policies/frontend/src/instance-policy/restrict-review/RestrictReviewDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var RestrictReviewDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RestrictReviewDialog",
	props: { stacked: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const review = useRestrictReviewStore();
		const DESCRIPTION_KEY = {
			node: {
				known: "typeAvailabilityPolicies.restrictReview.description.node",
				unknown: "typeAvailabilityPolicies.restrictReview.descriptionUsageUnknown.node"
			},
			credential: {
				known: "typeAvailabilityPolicies.restrictReview.description.credential",
				unknown: "typeAvailabilityPolicies.restrictReview.descriptionUsageUnknown.credential"
			}
		};
		const BULK_KEY = {
			node: {
				title: "typeAvailabilityPolicies.restrictReview.bulk.title.node",
				description: "typeAvailabilityPolicies.restrictReview.bulk.description.node"
			},
			credential: {
				title: "typeAvailabilityPolicies.restrictReview.bulk.title.credential",
				description: "typeAvailabilityPolicies.restrictReview.bulk.description.credential"
			}
		};
		const usesText = (usage) => i18n.baseText("typeAvailabilityPolicies.restrictReview.uses", { interpolate: {
			uses: i18n.baseText("typeAvailabilityPolicies.restrictReview.usesCount", {
				adjustToNumber: usage.uses,
				interpolate: { count: String(usage.uses) }
			}),
			workflows: i18n.baseText("typeAvailabilityPolicies.usage.workflows", {
				adjustToNumber: usage.workflows,
				interpolate: { count: String(usage.workflows) }
			})
		} });
		const activeText = (usage) => i18n.baseText("typeAvailabilityPolicies.restrictReview.activeWorkflows", {
			adjustToNumber: usage.activeWorkflows,
			interpolate: { count: String(usage.activeWorkflows) }
		});
		/** What the open review shows, or `null` when no review is open. */
		const content = computed(() => {
			const bulk = review.bulkRequest;
			if (bulk) {
				const used = bulk.items.filter(({ usage }) => usage !== null).length;
				return {
					bulk: true,
					title: i18n.baseText(BULK_KEY[bulk.kind].title, {
						adjustToNumber: bulk.total,
						interpolate: { count: String(bulk.total) }
					}),
					description: i18n.baseText(BULK_KEY[bulk.kind].description, {
						adjustToNumber: used,
						interpolate: {
							affected: String(used),
							total: String(bulk.total)
						}
					}),
					lines: bulk.items.map(({ label, usage }) => usage ? i18n.baseText("typeAvailabilityPolicies.restrictReview.bulk.item", { interpolate: {
						name: label,
						uses: usesText(usage),
						active: activeText(usage)
					} }) : i18n.baseText("typeAvailabilityPolicies.restrictReview.bulk.itemUsageUnknown", { interpolate: { name: label } })),
					actionLabel: i18n.baseText("typeAvailabilityPolicies.restrictReview.bulk.confirm", { interpolate: { count: String(bulk.total) } })
				};
			}
			const single = review.request;
			if (!single) return null;
			return {
				bulk: false,
				title: i18n.baseText("typeAvailabilityPolicies.restrictReview.title", { interpolate: { name: single.label } }),
				description: i18n.baseText(DESCRIPTION_KEY[single.kind][single.usage ? "known" : "unknown"]),
				lines: single.usage ? [usesText(single.usage), activeText(single.usage)] : [],
				actionLabel: i18n.baseText("typeAvailabilityPolicies.restrictReview.confirm")
			};
		});
		function answer(confirmed) {
			const request = review.request;
			if (request) telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_REVIEWED_TYPE_RESTRICTION, {
				kind: TELEMETRY_POLICY_KIND[request.kind],
				type_name: request.name,
				decision: confirmed ? "confirm" : "cancel",
				use_count: request.usage?.uses ?? null,
				workflow_count: request.usage?.workflows ?? null,
				active_workflow_count: request.usage?.activeWorkflows ?? null
			});
			review.resolve(confirmed);
		}
		function onOpenChange(open) {
			if (!open) answer(false);
		}
		return (_ctx, _cache) => {
			return content.value ? (openBlock(), createBlock(unref(AlertDialog_default), {
				key: 0,
				open: "",
				title: content.value.title,
				description: content.value.description,
				"action-label": content.value.actionLabel,
				"cancel-label": unref(i18n).baseText("generic.cancel"),
				"action-variant": "destructive",
				stacked: __props.stacked,
				onAction: _cache[0] || (_cache[0] = ($event) => answer(true)),
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "restrict-review-dialog"
				}, [content.value.lines.length ? (openBlock(), createElementBlock("ul", {
					key: 0,
					class: normalizeClass([_ctx.$style.usage, { [_ctx.$style.bulk]: content.value.bulk }]),
					"data-test-id": "restrict-review-usage"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(content.value.lines, (line) => {
					return openBlock(), createElementBlock("li", { key: line }, [createVNode(unref(N8nText_default), {
						size: "medium",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(line), 1)]),
						_: 2
					}, 1024)]);
				}), 128))], 2)) : createCommentVNode("", true), createVNode(unref(N8nText_default), {
					tag: "p",
					size: "medium",
					color: "text-dark"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.restrictReview.consequence")), 1)]),
					_: 1
				})], 2)]),
				_: 1
			}, 8, [
				"title",
				"description",
				"action-label",
				"cancel-label",
				"stacked"
			])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_15oxc_1",
	usage: "_usage_15oxc_7",
	bulk: "_bulk_15oxc_14"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/InstancePolicyView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var InstancePolicyView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "InstancePolicyView",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const telemetry = useTelemetry();
		const { manageableKinds, entryRouteName } = usePolicyAdminAccess();
		const instancePolicy = useInstancePolicy();
		const restrictReview = useRestrictReviewStore();
		const [DefineTabs, ReuseTabs] = createReusableTemplate();
		const tabOptions = computed(() => manageableKinds.value.map((kind) => ({
			value: kind,
			label: i18n.baseText(POLICY_TAB_LABEL_KEY[kind])
		})));
		const activeTab = computed({
			get: () => {
				const requested = route.query.tab;
				return manageableKinds.value.find((kind) => kind === requested) ?? manageableKinds.value[0];
			},
			set: (tab) => {
				router.replace({ query: {
					...queryWithoutDetails(),
					tab
				} });
			}
		});
		const details = computed(() => {
			const { details: name, tab = "node" } = route.query;
			return typeof name === "string" && name && tab === activeTab.value ? {
				kind: activeTab.value,
				name
			} : void 0;
		});
		const tab = useTemplateRef("tab");
		function openDetails(name) {
			detailsOpenedFromTable = name;
			router.replace({ query: {
				...route.query,
				tab: activeTab.value,
				details: name
			} });
		}
		function queryWithoutDetails() {
			const { details: _closed, ...query } = route.query;
			return query;
		}
		let closedType;
		function closeDetails() {
			closedType = details.value?.name;
			router.replace({ query: queryWithoutDetails() });
		}
		function onDialogCloseAutoFocus(event) {
			event.preventDefault();
			tab.value?.returnFocus(closedType);
		}
		const accessBeforeVisit = { ...instancePolicy.typeAccess };
		const detailsTypeUnknown = computed(() => {
			if (!details.value) return false;
			const access = instancePolicy.typeAccess[details.value.kind];
			return !!access && access !== accessBeforeVisit[details.value.kind] && !access.types.has(details.value.name);
		});
		let detailsOpenedFromTable;
		let trackedDetails;
		watch(() => {
			if (!details.value) return void 0;
			const { kind, name } = details.value;
			const access = instancePolicy.typeAccess[kind];
			return {
				kind,
				name,
				entry: access !== accessBeforeVisit[kind] ? access?.types.get(name) : void 0
			};
		}, (opened) => {
			const key = opened && `${opened.kind}:${opened.name}`;
			if (key === trackedDetails) return;
			if (!opened) {
				trackedDetails = void 0;
				return;
			}
			if (!opened.entry) return;
			trackedDetails = key;
			telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_OPENED_TYPE_ACCESS_DIALOG, {
				kind: TELEMETRY_POLICY_KIND[opened.kind],
				type_name: opened.name,
				source: detailsOpenedFromTable === opened.name ? "table" : "link",
				current_access: opened.entry.access
			});
			detailsOpenedFromTable = void 0;
		}, { immediate: true });
		watch(detailsTypeUnknown, (unknown) => {
			if (unknown) closeDetails();
		}, { immediate: true });
		watch(() => details.value && `${details.value.kind}:${details.value.name}`, (next, previous) => {
			if (previous && next !== previous) restrictReview.cancelAll();
		});
		const back = computed(() => entryRouteName.value === "TypeAvailabilityPoliciesView" ? {
			name: POLICIES_LANDING_VIEW,
			label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.back")
		} : {
			name: VIEWS.SECURITY_SETTINGS,
			label: i18n.baseText("typeAvailabilityPolicies.backToPolicies")
		});
		function onBack() {
			router.push({ name: back.value.name });
		}
		onBeforeUnmount(() => {
			restrictReview.cancelAll();
		});
		onMounted(() => {
			documentTitle.set(i18n.baseText("typeAvailabilityPolicies.instancePolicy.title"));
			instancePolicy.load();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				"show-back": "",
				"back-label": back.value.label,
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "instance-policy-view",
				onBack
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.title"),
						description: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.description"),
						"docs-url": unref(INSTANCE_POLICY_DOCS_URL)
					}, {
						titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), {
							size: "xsmall",
							"data-test-id": "instance-policy-preview-badge"
						})]),
						_: 1
					}, 8, [
						"title",
						"description",
						"docs-url"
					]),
					createVNode(unref(DefineTabs), null, {
						default: withCtx(() => [createVNode(unref(N8nSegmentControl_default), {
							modelValue: activeTab.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
							options: tabOptions.value,
							size: "xlarge",
							"data-test-id": "instance-policy-tabs"
						}, null, 8, ["modelValue", "options"])]),
						_: 1
					}),
					activeTab.value === "credential" ? (openBlock(), createBlock(CredentialTypesTab_default, {
						key: 0,
						ref_key: "tab",
						ref: tab,
						onOpen: openDetails
					}, {
						"toolbar-start": withCtx(() => [createVNode(unref(ReuseTabs))]),
						_: 1
					}, 512)) : activeTab.value === "node" ? (openBlock(), createBlock(NodeTypesTab_default, {
						key: 1,
						ref_key: "tab",
						ref: tab,
						onOpen: openDetails
					}, {
						"toolbar-start": withCtx(() => [createVNode(unref(ReuseTabs))]),
						_: 1
					}, 512)) : createCommentVNode("", true),
					details.value?.kind === "node" ? (openBlock(), createBlock(NodeTypeAccessDialog_default, {
						key: 2,
						open: "",
						"node-type": details.value.name,
						"onUpdate:open": closeDetails,
						onCloseAutoFocus: onDialogCloseAutoFocus
					}, null, 8, ["node-type"])) : details.value?.kind === "credential" ? (openBlock(), createBlock(CredentialTypeAccessDialog_default, {
						key: 3,
						open: "",
						"credential-type": details.value.name,
						"onUpdate:open": closeDetails,
						onCloseAutoFocus: onDialogCloseAutoFocus
					}, null, 8, ["credential-type"])) : createCommentVNode("", true),
					createVNode(RestrictReviewDialog_default, { stacked: !!details.value }, null, 8, ["stacked"])
				]),
				_: 1
			}, 8, ["back-label", "class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_1oe0q_3" } }]]);
export { InstancePolicyView_default as default };
