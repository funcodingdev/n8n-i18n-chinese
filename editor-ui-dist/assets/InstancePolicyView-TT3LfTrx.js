import { $d as createElementBlock, $f as ref, Ao as RouterLink, Cf as openBlock, Ef as renderSlot, Ff as useTemplateRef, Gd as Fragment, Gf as init_reactivity_esm_bundler, Jf as isRef, Lf as watch, Nf as useModel, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, fo as defineStore, gp as init_shared_esm_bundler, kp as normalizeClass, ku as createReusableTemplate, mf as mergeProps, nf as createTextVNode, np as shallowRef, pf as mergeModels, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { BE as useTelemetry, Cg as PROJECT_POLICY_VIEW, DI as PreviewBadge_default, GE as useRootStore, HS as TELEMETRY_EVENT, IE as VIEWS, Ih as usePolicyAdminAccess, Nh as TELEMETRY_POLICY_KIND, SF as Dialog_default, Zh as useTypeAvailabilityPoliciesStore, _N as isCommunityPackageName, aI as N8nSegmentControl_default, ag as fetchNodeTypeUsage, bF as DialogBody_default, bI as SettingsLayout_default, bg as POLICY_TAB_LABEL_KEY, fg as fetchTypeProjectPolicies, gR as useI18n, gg as INSTANCE_POLICY_STORE_ID, hg as INSTANCE_POLICY_DOCS_URL, iR as N8nButton_default, nR as N8nText_default, ng as fetchInstanceAccess, oR as N8nIcon_default, os as singleFlight, pg as setInstanceTypeAccess, qL as Input_default, rg as fetchInstancePolicy, sR as _plugin_vue_export_helper_default, tL as TableBase_default, tg as fetchCredentialTypeUsage, vg as POLICIES_LANDING_VIEW, vm as useDocumentTitle, xF as DialogDescription_default, yF as DialogFooter_default, yI as SettingsPageHeader_default } from "./app-CZfoQdN6.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { a as catalogNodeIcon, c as useBulkSelection, d as usePolicyAccess, f as loadMissingUsage, h as usePolicyAccessState, i as TypeAccessDialog_default, l as useTypeAccessChanges, n as RestrictReviewDialog_default, o as catalogNodeOf, p as useTypeUsage, r as useTypeAccessScope, s as TypeAccessTable_default, t as useTypeAccessDetails, u as useRestrictReviewStore } from "./useTypeAccessDetails-C9mR-y2J.js";
import { n as useAppliedTheme, o as ACCESS_ICON, s as ACCESS_LABEL_KEY, t as useTypeDecorations } from "./useTypeDecorations-9foTljbL.js";
import { t as matchesAllTerms } from "./matches-all-terms-Nc5YU0GC.js";
import { t as ProjectPolicyIcon_default } from "./ProjectPolicyIcon-JjHuqSit.js";
import { t as useTypeProjectAccess } from "./useTypeProjectAccess-BwCHMajw.js";
// ../../modules/type-availability-policies/frontend/src/instance-policy/useTypeProjectPolicies.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var NO_PROJECTS = [];
/**
* The team projects that restrict each type of one kind, for the instance policy page.
* `restrictedByOf` returns `null` until the lists load, or when they do not load, so the cells show
* no value.
*/
function useTypeProjectPolicies(fetchLists) {
	const lists = shallowRef(null);
	const reads = useLatestFetch();
	let requested = false;
	async function read() {
		const isLatest = reads.next();
		try {
			const response = await fetchLists();
			if (isLatest()) lists.value = response;
		} catch {
			if (isLatest()) lists.value = null;
		}
	}
	const load = singleFlight(async () => {
		requested = true;
		await read();
	});
	/**
	* Reads the lists again after the instance policy changes. The server lists the projects that opt
	* in to a type only while the instance lets projects decide it. Without an earlier load, it reads
	* nothing, because the page may not have the scopes to read the lists.
	*/
	async function reload() {
		if (requested) await read();
	}
	function projectOf(projectId) {
		const projects = lists.value?.projects;
		return projects && Object.hasOwn(projects, projectId) ? projects[projectId] : void 0;
	}
	const resolved = computed(() => {
		if (lists.value === null) return null;
		const all = Object.values(lists.value.projects);
		const entries = Object.entries(lists.value.types);
		return {
			all,
			restrictedBy: new Map(entries.map(([typeName, entry]) => [typeName, entry.restrictedBy.flatMap((id) => projectOf(id) ?? [])])),
			notOptedIn: new Map(entries.flatMap(([typeName, entry]) => {
				if (entry.optedInBy.length === 0) return [];
				const optedIn = new Set(entry.optedInBy);
				return [[typeName, all.filter((project) => !optedIn.has(project.projectId))]];
			}))
		};
	});
	/**
	* In project name order. A type that projects decide is restricted in each project that does not
	* opt in to it. Otherwise only a project whose own policy denies the type restricts it.
	*/
	function restrictedByOf(typeName, access) {
		const value = resolved.value;
		if (value === null) return null;
		if (access === "delegate") return value.notOptedIn.get(typeName) ?? value.all;
		return value.restrictedBy.get(typeName) ?? NO_PROJECTS;
	}
	return {
		load,
		reload,
		restrictedByOf,
		projectOf,
		projectCount: computed(() => resolved.value?.all.length ?? 0)
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/instance-policy.store.ts
function toTypeAccess(response) {
	const types = /* @__PURE__ */ new Map();
	for (const type of response.types) types.set(type.name, isCommunityPackageName(type.name) ? {
		...type,
		community: { installed: true }
	} : type);
	for (const { displayName, icon, iconUrl, iconColor, ...type } of response.uninstalledCommunityTypes ?? []) types.set(type.name, {
		...type,
		community: {
			installed: false,
			displayName,
			icon,
			iconUrl,
			iconColor
		}
	});
	return {
		version: response.version,
		types
	};
}
var useInstancePolicyStore = defineStore(INSTANCE_POLICY_STORE_ID, () => {
	const rootStore = useRootStore();
	const typeAvailabilityStore = useTypeAvailabilityPoliciesStore();
	const accessQuery = (kind) => kind === "node" ? { includeUninstalledCommunityTypes: true } : void 0;
	const projectPolicies = {
		node: useTypeProjectPolicies(async () => await fetchTypeProjectPolicies(rootStore.restApiContext, "node")),
		credential: useTypeProjectPolicies(async () => await fetchTypeProjectPolicies(rootStore.restApiContext, "credential"))
	};
	const state = usePolicyAccessState({
		readPolicy: async (kind) => await fetchInstancePolicy(rootStore.restApiContext, kind),
		readAccess: async (kind) => toTypeAccess(await fetchInstanceAccess(rootStore.restApiContext, kind, accessQuery(kind))),
		onPolicyChanged: (kind) => {
			typeAvailabilityStore.reload();
			projectPolicies[kind].reload();
		},
		writeAccess: async (kind, changes, version) => {
			const { access, ...policy } = await setInstanceTypeAccess(rootStore.restApiContext, kind, {
				changes: [...changes],
				version
			}, accessQuery(kind));
			return {
				policy,
				access: toTypeAccess(access)
			};
		}
	});
	const usage = {
		node: useTypeUsage(async () => await fetchNodeTypeUsage(rootStore.restApiContext)),
		credential: useTypeUsage(async () => await fetchCredentialTypeUsage(rootStore.restApiContext))
	};
	const loadUsage = async (kind) => await usage[kind].load();
	const loadMissingUsage$1 = async (kinds) => await loadMissingUsage(usage, kinds);
	const usageOf = (kind, typeName) => usage[kind].usageOf(typeName);
	const loadProjectPolicies = async (kind) => await projectPolicies[kind].load();
	const restrictedByOf = (kind, typeName, access) => projectPolicies[kind].restrictedByOf(typeName, access);
	const projectOf = (kind, projectId) => projectPolicies[kind].projectOf(projectId);
	const projectCountOf = (kind) => projectPolicies[kind].projectCount.value;
	return {
		policies: state.policies,
		loadStates: state.loadStates,
		notEditable: state.notEditable,
		typeAccess: state.typeAccess,
		accessLoading: state.accessLoading,
		load: state.load,
		loadAccess: state.loadAccess,
		loadUsage,
		loadMissingUsage: loadMissingUsage$1,
		usageOf,
		loadProjectPolicies,
		restrictedByOf,
		projectOf,
		projectCountOf,
		setAccess: state.setAccess,
		pendingAccess: state.pendingAccess,
		isCurrent: state.isCurrent
	};
});
// ../../modules/type-availability-policies/frontend/src/instance-policy/useInstancePolicy.ts
function useInstancePolicy() {
	const store = useInstancePolicyStore();
	const { manageableKinds, canManageProjectPolicies } = usePolicyAdminAccess();
	const { load } = usePolicyAccess(store, manageableKinds);
	/** Reads the usage counts of each manageable kind that has none yet, for an access dialog. */
	async function loadMissingUsage() {
		await store.loadMissingUsage(manageableKinds.value);
	}
	/**
	* Reads the project lists of one kind. The server asks only for the scope of that kind, but the
	* Projects column shows only with both scopes: its dialog links to the project policy pages,
	* which need both. So without both scopes, it reads nothing.
	*/
	async function loadProjectPolicies(kind) {
		if (canManageProjectPolicies.value) await store.loadProjectPolicies(kind);
	}
	return {
		typeAccess: store.typeAccess,
		load,
		loadUsage: store.loadUsage,
		loadMissingUsage,
		usageOf: store.usageOf,
		canManageProjectPolicies,
		loadProjectPolicies,
		restrictedByOf: store.restrictedByOf,
		projectOf: store.projectOf,
		projectCountOf: store.projectCountOf
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/typeAccessRule.ts
/**
* False when a rule leaves the type open to project opt-in. The admin page sets only Allowed and
* Restricted, so it cannot change such a type without removing what that rule decides.
*/
function isTypeAccessEditable({ access, matchedRuleId }) {
	return !(access === "delegate" && matchedRuleId !== null);
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/useInstanceTypeAccess.ts
init_runtime_core_esm_bundler();
/**
* The access of every type of one kind under the instance policy, for a tab of the admin page and
* for the access dialogs. A tab adds its own bulk selection.
*/
function useInstanceTypeAccess(kind) {
	const instancePolicy = useInstancePolicyStore();
	const { loadAccess, setAccessMany } = usePolicyAccess(instancePolicy, [kind]);
	const { pending } = instancePolicy.pendingAccess[kind];
	const { isChecking, changeAccess, changeAccessMany } = useTypeAccessChanges(kind, {
		usage: instancePolicy,
		pending: instancePolicy.pendingAccess[kind],
		rowOf: (name) => rowOf(name),
		save: async (names, access) => await setAccessMany(kind, names, access)
	});
	const toRow = (type) => ({
		name: type.name,
		access: pending.get(type.name)?.access ?? type.access,
		matchedRuleId: type.matchedRuleId,
		editable: isTypeAccessEditable(type),
		checking: isChecking(type.name),
		community: type.community
	});
	const types = computed(() => Array.from(instancePolicy.typeAccess[kind]?.types.values() ?? [], toRow));
	const rowOf = (name) => {
		const type = instancePolicy.typeAccess[kind]?.types.get(name);
		return type && toRow(type);
	};
	const loading = computed(() => instancePolicy.accessLoading[kind] || instancePolicy.loadStates[kind] === "loading");
	onMounted(() => {
		loadAccess();
	});
	return {
		types,
		rowOf,
		loading,
		changeAccess,
		changeAccessMany
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/CredentialTypesTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/instance-policy/CredentialTypesTab.vue
var CredentialTypesTab_default = /* @__PURE__ */ defineComponent({
	__name: "CredentialTypesTab",
	emits: ["open", "openProjects"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const instancePolicy = useInstancePolicy();
		const { canManageProjectPolicies } = instancePolicy;
		const { types, loading, changeAccess, changeAccessMany } = useInstanceTypeAccess("credential");
		const { selection, bulkBusy, bulkChange } = useBulkSelection(changeAccessMany);
		const { decorationOf, load: loadDecorations } = useTypeDecorations("credential");
		const rows = computed(() => types.value.map((type) => ({
			...type,
			...decorationOf(type.name),
			usage: instancePolicy.usageOf("credential", type.name),
			restrictedBy: instancePolicy.restrictedByOf("credential", type.name, type.access)
		})));
		onMounted(async () => {
			await Promise.all([
				loadDecorations(),
				instancePolicy.loadUsage("credential"),
				instancePolicy.loadProjectPolicies("credential")
			]);
		});
		const table = useTemplateRef("table");
		__expose({ returnFocus: (name) => table.value?.returnFocus(name) });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TypeAccessTable_default, {
				ref_key: "table",
				ref: table,
				selection: unref(selection),
				"onUpdate:selection": _cache[0] || (_cache[0] = ($event) => isRef(selection) ? selection.value = $event : null),
				rows: rows.value,
				"bulk-busy": unref(bulkBusy),
				loading: unref(loading),
				"search-placeholder": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.search.credential"),
				"no-match-text": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noMatch.credential"),
				"show-project-policies": unref(canManageProjectPolicies),
				"project-count": unref(instancePolicy).projectCountOf("credential"),
				"data-test-id": "credential-types-tab",
				onChange: unref(changeAccess),
				onBulkChange: unref(bulkChange),
				onOpen: _cache[1] || (_cache[1] = (name) => emit("open", name)),
				onOpenProjects: _cache[2] || (_cache[2] = (name, label) => emit("openProjects", name, label))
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
				"show-project-policies",
				"project-count",
				"onChange",
				"onBulkChange"
			]);
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/instance-policy/useInstanceTypeAccessScope.ts
/** The access dialogs' view of the instance policy. */
function useInstanceTypeAccessScope() {
	const store = useInstancePolicyStore();
	const instancePolicy = useInstancePolicy();
	return useTypeAccessScope({
		node: useInstanceTypeAccess("node"),
		credential: useInstanceTypeAccess("credential")
	}, {
		usageOf: store.usageOf,
		catalogNodeOf: (name) => catalogNodeOf(store.typeAccess.node?.types.get(name)),
		reload: () => {
			instancePolicy.loadMissingUsage();
		}
	}, store);
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/NodeTypesTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/instance-policy/NodeTypesTab.vue
var NodeTypesTab_default = /* @__PURE__ */ defineComponent({
	__name: "NodeTypesTab",
	emits: ["open", "openProjects"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const instancePolicy = useInstancePolicy();
		const theme = useAppliedTheme();
		const { canManageProjectPolicies } = instancePolicy;
		const { types, loading, changeAccess, changeAccessMany } = useInstanceTypeAccess("node");
		const { selection, bulkBusy, bulkChange } = useBulkSelection(changeAccessMany);
		const { ready, decorationOf, load: loadDecorations } = useTypeDecorations("node");
		const catalogDecorations = computed(() => {
			const byName = /* @__PURE__ */ new Map();
			for (const type of instancePolicy.typeAccess.node?.types.values() ?? []) {
				const catalogNode = catalogNodeOf(type);
				if (!catalogNode) continue;
				byName.set(type.name, {
					displayName: catalogNode.displayName,
					icon: catalogNodeIcon(catalogNode, theme.value)
				});
			}
			return byName;
		});
		const rows = computed(() => ready.value ? types.value.map((type) => {
			const catalogDecoration = catalogDecorations.value.get(type.name);
			if (catalogDecoration) return {
				...type,
				...catalogDecoration,
				usage: null,
				restrictedBy: null
			};
			return {
				...type,
				...decorationOf(type.name),
				usage: instancePolicy.usageOf("node", type.name),
				restrictedBy: instancePolicy.restrictedByOf("node", type.name, type.access)
			};
		}) : []);
		onMounted(async () => {
			await Promise.all([
				loadDecorations(),
				instancePolicy.loadUsage("node"),
				instancePolicy.loadProjectPolicies("node")
			]);
		});
		const table = useTemplateRef("table");
		__expose({ returnFocus: (name) => table.value?.returnFocus(name) });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TypeAccessTable_default, {
				ref_key: "table",
				ref: table,
				selection: unref(selection),
				"onUpdate:selection": _cache[0] || (_cache[0] = ($event) => isRef(selection) ? selection.value = $event : null),
				rows: rows.value,
				"bulk-busy": unref(bulkBusy),
				loading: unref(loading) || !unref(ready),
				"search-placeholder": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.search.node"),
				"no-match-text": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noMatch.node"),
				"show-source": "",
				"show-project-policies": unref(canManageProjectPolicies),
				"project-count": unref(instancePolicy).projectCountOf("node"),
				"data-test-id": "node-types-tab",
				onChange: unref(changeAccess),
				onBulkChange: unref(bulkChange),
				onOpen: _cache[1] || (_cache[1] = (name) => emit("open", name)),
				onOpenProjects: _cache[2] || (_cache[2] = (name, label) => emit("openProjects", name, label))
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
				"show-project-policies",
				"project-count",
				"onChange",
				"onBulkChange"
			]);
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/instance-policy/TypeProjectsDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { scope: "col" };
var _hoisted_2 = ["data-test-id"];
var SEARCH_FROM = 8;
var TypeProjectsDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeProjectsDialog",
	props: /*@__PURE__*/ mergeModels({
		kind: {},
		typeName: {},
		typeLabel: {}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const props = __props;
		const open = useModel(__props, "open");
		const STATUS = {
			allow: {
				label: ACCESS_LABEL_KEY.allow,
				icon: ACCESS_ICON.allow
			},
			deny: {
				label: ACCESS_LABEL_KEY.deny,
				icon: ACCESS_ICON.deny
			},
			byDefault: {
				label: "typeAvailabilityPolicies.instancePolicy.projects.dialog.access.byDefault",
				icon: ACCESS_ICON.delegate
			}
		};
		const statusOf = ({ access, source }) => access === "deny" && source === "instance" ? "byDefault" : access;
		const TITLE_KEY = {
			node: "typeAvailabilityPolicies.instancePolicy.projects.dialog.title.node",
			credential: "typeAvailabilityPolicies.instancePolicy.projects.dialog.title.credential"
		};
		const i18n = useI18n();
		const instancePolicy = useInstancePolicy();
		const typeAccess = useTypeProjectAccess();
		const segment = ref("all");
		const search = ref("");
		typeAccess.picked.value = {
			kind: props.kind,
			name: props.typeName,
			displayName: props.typeLabel
		};
		const state = computed(() => typeAccess.column.value?.state ?? "loading");
		function retry() {
			typeAccess.refresh();
		}
		const collator = new Intl.Collator();
		const rows = computed(() => [...typeAccess.column.value?.projects.values() ?? []].flatMap((entry) => {
			const project = instancePolicy.projectOf(props.kind, entry.projectId);
			return project ? [{
				...project,
				access: entry.access,
				status: statusOf(entry)
			}] : [];
		}).sort((a, b) => Number(a.access === "allow") - Number(b.access === "allow") || collator.compare(a.name, b.name)));
		const restrictedCount = computed(() => rows.value.filter((row) => row.access === "deny").length);
		const allowedCount = computed(() => rows.value.length - restrictedCount.value);
		const instanceAccess = computed(() => typeAccess.column.value?.instance);
		const summary = computed(() => {
			const total = rows.value.length;
			if (instanceAccess.value === "deny") return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.summary.instance", {
				adjustToNumber: total,
				interpolate: { total: String(total) }
			});
			const restricted = restrictedCount.value;
			if (restricted === 0) return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.summary.none");
			const headline = restricted === total && total > 1 ? i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.summary.all", { interpolate: { total: String(total) } }) : i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.summary.some", {
				adjustToNumber: total,
				interpolate: {
					count: String(restricted),
					total: String(total)
				}
			});
			const others = allowedCount.value > 0 ? i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.others.allowed", {
				adjustToNumber: allowedCount.value,
				interpolate: { count: String(allowedCount.value) }
			}) : instanceAccess.value === "delegate" ? i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.others.noneAllowed") : null;
			if (others === null) return headline;
			return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.summary.withOthers", { interpolate: {
				headline,
				others
			} });
		});
		const segmentOption = (value, name, count) => ({
			value,
			label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.option", { interpolate: {
				label: name,
				count
			} }),
			data: {
				name,
				count
			}
		});
		const segmentOptions = computed(() => [
			segmentOption("all", i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.all"), rows.value.length),
			segmentOption("restricted", i18n.baseText(ACCESS_LABEL_KEY.deny), restrictedCount.value),
			segmentOption("allowed", i18n.baseText(ACCESS_LABEL_KEY.allow), allowedCount.value)
		]);
		const showSearch = computed(() => rows.value.length >= SEARCH_FROM);
		const visibleRows = computed(() => rows.value.filter((row) => (segment.value === "all" || segment.value === "restricted" === (row.access === "deny")) && matchesAllTerms(search.value, [row.name])));
		const emptyText = computed(() => {
			const query = search.value.trim();
			const name = props.typeLabel;
			if (query) return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.empty.search", { interpolate: { query } });
			if (rows.value.length === 0 || segment.value === "all") return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.empty.noProjects");
			if (segment.value === "restricted") return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.empty.restricted", { interpolate: { name } });
			return i18n.baseText(instanceAccess.value === "delegate" ? "typeAvailabilityPolicies.instancePolicy.projects.dialog.empty.allowed.delegate" : "typeAvailabilityPolicies.instancePolicy.projects.dialog.empty.allowed", { interpolate: { name } });
		});
		const personalNote = computed(() => i18n.baseText(instanceAccess.value === "allow" ? "typeAvailabilityPolicies.instancePolicy.projects.dialog.personal.allowed" : "typeAvailabilityPolicies.instancePolicy.projects.dialog.personal.restricted", { interpolate: { name: props.typeLabel } }));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => open.value = $event),
				header: unref(i18n).baseText(TITLE_KEY[__props.kind], { interpolate: { name: __props.typeLabel } }),
				size: "xlarge",
				"data-test-id": "type-projects-dialog"
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [state.value === "failed" ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "p",
						color: "danger",
						class: normalizeClass(_ctx.$style.failed),
						"data-test-id": "type-projects-load-failed"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.loadFailed")) + " ", 1), createVNode(unref(N8nButton_default), {
							variant: "ghost",
							size: "small",
							"data-test-id": "type-projects-retry",
							onClick: retry
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["class"])) : state.value === "loading" ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.loading),
						"data-test-id": "type-projects-loading"
					}, [createVNode(unref(N8nIcon_default), {
						icon: "loader-circle",
						spin: ""
					})], 2)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
						createVNode(unref(DialogDescription_default), { "data-test-id": "type-projects-summary" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(summary.value), 1)]),
							_: 1
						}),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [createVNode(unref(N8nSegmentControl_default), {
							modelValue: segment.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => segment.value = $event),
							options: segmentOptions.value,
							size: "xlarge",
							"data-test-id": "type-projects-segments"
						}, {
							option: withCtx(({ data }) => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.segment) }, [createTextVNode(toDisplayString(data?.name) + " ", 1), createBaseVNode("span", { class: normalizeClass(_ctx.$style.segmentCount) }, toDisplayString(data?.count), 3)], 2)]),
							_: 1
						}, 8, ["modelValue", "options"]), showSearch.value ? (openBlock(), createBlock(unref(Input_default), {
							key: 0,
							modelValue: search.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => search.value = $event),
							class: normalizeClass(_ctx.$style.search),
							size: "large",
							placeholder: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.projects.dialog.search"),
							clearable: "",
							"data-test-id": "type-projects-search"
						}, {
							prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
							_: 1
						}, 8, [
							"modelValue",
							"class",
							"placeholder"
						])) : createCommentVNode("", true)], 2),
						visibleRows.value.length > 0 ? (openBlock(), createBlock(unref(TableBase_default), {
							key: 0,
							"max-displayed-rows": 8
						}, {
							default: withCtx(() => [createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th", _hoisted_1, toDisplayString(unref(i18n).baseText("generic.project")), 1), createBaseVNode("th", {
								scope: "col",
								class: normalizeClass(_ctx.$style.accessColumn)
							}, toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.access")), 3)])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleRows.value, (row) => {
								return openBlock(), createElementBlock("tr", {
									key: row.projectId,
									"data-test-id": `type-projects-row-${row.projectId}`
								}, [createBaseVNode("td", null, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.project) }, [createVNode(ProjectPolicyIcon_default, {
									icon: row.icon,
									size: "small"
								}, null, 8, ["icon"]), createVNode(unref(RouterLink), {
									to: {
										name: unref(PROJECT_POLICY_VIEW),
										params: { teamProjectId: row.projectId }
									},
									class: normalizeClass(_ctx.$style.projectName),
									title: row.name
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(row.name), 1)]),
									_: 2
								}, 1032, [
									"to",
									"class",
									"title"
								])], 2)]), createBaseVNode("td", { class: normalizeClass(_ctx.$style.accessColumn) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.access) }, [createVNode(unref(N8nIcon_default), mergeProps({ ref_for: true }, STATUS[row.status].icon, { size: "small" }), null, 16), createVNode(unref(N8nText_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(STATUS[row.status].label)), 1)]),
									_: 2
								}, 1024)], 2)], 2)], 8, _hoisted_2);
							}), 128))])]),
							_: 1
						})) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							tag: "p",
							color: "text-light",
							role: "status",
							class: normalizeClass(_ctx.$style.empty),
							"data-test-id": "type-projects-empty"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(emptyText.value), 1)]),
							_: 1
						}, 8, ["class"])),
						createVNode(unref(N8nText_default), {
							tag: "p",
							size: "small",
							color: "text-light",
							"data-test-id": "type-projects-personal"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(personalNote.value), 1)]),
							_: 1
						})
					], 64))]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						"data-test-id": "type-projects-done",
						onClick: _cache[2] || (_cache[2] = ($event) => open.value = false)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.done")), 1)]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1j0he_1",
	failed: "_failed_1j0he_7",
	loading: "_loading_1j0he_13",
	toolbar: "_toolbar_1j0he_19",
	segment: "_segment_1j0he_25",
	segmentCount: "_segmentCount_1j0he_31",
	search: "_search_1j0he_37",
	accessColumn: "_accessColumn_1j0he_42",
	project: "_project_1j0he_48",
	access: "_access_1j0he_42",
	projectName: "_projectName_1j0he_56",
	empty: "_empty_1j0he_68"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/InstancePolicyView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var InstancePolicyView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "InstancePolicyView",
	setup(__props) {
		const i18n = useI18n();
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
		const tab = useTemplateRef("tab");
		const { activeTab, details, openDetails, closeDetails, onDialogCloseAutoFocus } = useTypeAccessDetails({
			typeAccess: instancePolicy.typeAccess,
			returnFocus: (name) => tab.value?.returnFocus(name),
			onOpened: ({ kind, name, source, access }) => {
				telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_OPENED_TYPE_ACCESS_DIALOG, {
					kind: TELEMETRY_POLICY_KIND[kind],
					type_name: name,
					source,
					current_access: access
				});
			}
		});
		const projectsOf = ref(null);
		function openProjects(name, label) {
			projectsOf.value = {
				name,
				label
			};
		}
		watch(activeTab, () => {
			projectsOf.value = null;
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
				"full-width": "",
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
							modelValue: unref(activeTab),
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(activeTab) ? activeTab.value = $event : null),
							options: tabOptions.value,
							size: "xlarge",
							"data-test-id": "instance-policy-tabs"
						}, null, 8, ["modelValue", "options"])]),
						_: 1
					}),
					unref(activeTab) === "credential" ? (openBlock(), createBlock(CredentialTypesTab_default, {
						key: 0,
						ref_key: "tab",
						ref: tab,
						onOpen: unref(openDetails),
						onOpenProjects: openProjects
					}, {
						"toolbar-start": withCtx(() => [createVNode(unref(ReuseTabs))]),
						_: 1
					}, 8, ["onOpen"])) : unref(activeTab) === "node" ? (openBlock(), createBlock(NodeTypesTab_default, {
						key: 1,
						ref_key: "tab",
						ref: tab,
						onOpen: unref(openDetails),
						onOpenProjects: openProjects
					}, {
						"toolbar-start": withCtx(() => [createVNode(unref(ReuseTabs))]),
						_: 1
					}, 8, ["onOpen"])) : createCommentVNode("", true),
					unref(details) ? (openBlock(), createBlock(TypeAccessDialog_default, {
						key: 2,
						open: "",
						kind: unref(details).kind,
						name: unref(details).name,
						"use-scope": unref(useInstanceTypeAccessScope),
						"onUpdate:open": unref(closeDetails),
						onCloseAutoFocus: unref(onDialogCloseAutoFocus)
					}, null, 8, [
						"kind",
						"name",
						"use-scope",
						"onUpdate:open",
						"onCloseAutoFocus"
					])) : createCommentVNode("", true),
					projectsOf.value && unref(activeTab) ? (openBlock(), createBlock(TypeProjectsDialog_default, {
						key: 3,
						open: "",
						kind: unref(activeTab),
						"type-name": projectsOf.value.name,
						"type-label": projectsOf.value.label,
						"onUpdate:open": _cache[1] || (_cache[1] = ($event) => projectsOf.value = null)
					}, null, 8, [
						"kind",
						"type-name",
						"type-label"
					])) : createCommentVNode("", true),
					createVNode(RestrictReviewDialog_default, {
						scope: "instance",
						stacked: !!unref(details)
					}, null, 8, ["stacked"])
				]),
				_: 1
			}, 8, ["back-label", "class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_d1sq1_1" } }]]);
export { InstancePolicyView_default as default };
