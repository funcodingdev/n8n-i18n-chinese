import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, nf as computed, op as ref, rf as createBaseVNode, tp as isRef, uf as createVNode, vo as defineStore, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { Bg as fetchProjectTypeUsage, CD as useToast, Dg as useTypeAvailabilityPoliciesStore, Ig as fetchProjectAccess, Jg as POLICIES_LANDING_VIEW, Jm as useDocumentTitle, LR as N8nBadge_default, ND as useRootStore, Qg as PROJECT_POLICY_STORE_ID, Rg as fetchProjectPolicy, SL as SettingsLayout_default, Wg as setProjectTypeAccess, Xg as POLICY_TAB_LABEL_KEY, Yg as POLICY_KINDS, ag as useMessage, cL as N8nSegmentControl_default, fg as usePolicyAdminAccess, fz as _plugin_vue_export_helper_default, jR as N8nActionDropdown_default, kg as deleteProjectPolicy, qO as ResponseError, xL as SettingsPageHeader_default, xz as useI18n, yR as N8nCallout_default, zg as fetchProjectPolicyByKind } from "./app-B14ub3uy.js";
import { _ as toTypeAccessSnapshot, c as useBulkSelection, f as OPT_IN_ACCESS_OPTIONS, g as useTypeUsage, h as loadMissingUsage, i as TypeAccessDialog_default, l as useTypeAccessChanges, m as usePolicyAccess, n as RestrictReviewDialog_default, p as PROJECT_ACCESS_OPTIONS, r as useTypeAccessScope, s as TypeAccessTable_default, t as useTypeAccessDetails, u as useRestrictReviewStore, v as usePolicyAccessState } from "./useTypeAccessDetails-Dt9o0P2D.js";
import { t as useTypeDecorations } from "./useTypeDecorations-D8sj1k48.js";
import { t as useProjectPolicies } from "./useProjectPolicies-CwyLkQKj.js";
// ../../modules/type-availability-policies/frontend/src/project-policy/project-policy.store.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** A project policy never delegates a type: no scope is narrower than a project. */
function toProjectChanges(changes) {
	return changes.map(({ type, access }) => {
		if (access === "delegate") throw new Error("A project policy cannot delegate a type");
		return {
			type,
			access
		};
	});
}
var toProjectAccess = ({ projectVersion, types }) => toTypeAccessSnapshot(projectVersion, types);
/** The policy and the access of the types of one team project, for the page that shows it. */
var useProjectPolicyStore = defineStore(PROJECT_POLICY_STORE_ID, () => {
	const rootStore = useRootStore();
	const typeAvailabilityStore = useTypeAvailabilityPoliciesStore();
	const projectId = ref(null);
	function currentProjectId() {
		if (projectId.value === null) throw new Error("No project policy is open");
		return projectId.value;
	}
	const state = usePolicyAccessState({
		readPolicy: async (kind) => await fetchProjectPolicy(rootStore.restApiContext, currentProjectId(), kind),
		readAccess: async (kind) => toProjectAccess(await fetchProjectAccess(rootStore.restApiContext, kind, currentProjectId())),
		onPolicyChanged: () => {
			if (typeAvailabilityStore.requestedProjectId === projectId.value) typeAvailabilityStore.reload();
		},
		writeAccess: async (kind, changes, version) => {
			const { access, ...policy } = await setProjectTypeAccess(rootStore.restApiContext, kind, currentProjectId(), {
				changes: toProjectChanges(changes),
				version
			});
			return {
				policy,
				access: toProjectAccess(access)
			};
		}
	});
	const makeUsage = (id) => ({
		node: useTypeUsage(async () => await fetchProjectTypeUsage(rootStore.restApiContext, "node", id)),
		credential: useTypeUsage(async () => await fetchProjectTypeUsage(rootStore.restApiContext, "credential", id))
	});
	const usage = shallowRef(null);
	/** Reads the usage counts of the open project for one kind. */
	async function loadUsage(kind) {
		await usage.value?.[kind].load();
	}
	async function loadMissingUsage$1(kinds) {
		if (usage.value) await loadMissingUsage(usage.value, kinds);
	}
	/** `null` until the counts load, or when they do not load. */
	const usageOf = (kind, typeName) => usage.value?.[kind].usageOf(typeName) ?? null;
	/** Shows the policy of this project. Another project drops what the page held of the last one. */
	function open(id) {
		if (projectId.value === id) return;
		projectId.value = id;
		usage.value = makeUsage(id);
		state.reset();
	}
	const followsInstance = computed(() => POLICY_KINDS.every((kind) => state.policies[kind]?.rules.length === 0));
	/**
	* The ids of the project `allow` rules that cannot apply because the instance restricts what they
	* allow, one entry per rule: rules of two attached documents can share an id.
	*/
	const blockedAllowRuleIds = computed(() => {
		const idsOf = (kind) => (state.policies[kind]?.warnings ?? []).flatMap((warning) => warning.kind === "blockedByInstance" ? [warning.ruleId] : []);
		return {
			node: idsOf("node"),
			credential: idsOf("credential")
		};
	});
	return {
		policies: state.policies,
		loadStates: state.loadStates,
		notEditable: state.notEditable,
		typeAccess: state.typeAccess,
		accessLoading: state.accessLoading,
		load: state.load,
		loadAccess: state.loadAccess,
		setAccess: state.setAccess,
		loadUsage,
		loadMissingUsage: loadMissingUsage$1,
		usageOf,
		pendingAccess: state.pendingAccess,
		isCurrent: state.isCurrent,
		open,
		followsInstance,
		blockedAllowRuleIds
	};
});
// ../../modules/type-availability-policies/frontend/src/project-policy/typeAccessSetBy.ts
/** The instance leaves the type to projects. */
var isOptIn = ({ instanceAccess }) => instanceAccess === "delegate";
/** A project can only restrict more, so it cannot lift what the instance restricts. */
function isLockedByInstance(type) {
	return type.scope === "instance" && type.access === "deny" && !isOptIn(type);
}
/**
* The access that the admin can pick for the type in the project. A type that the instance leaves
* to projects is restricted by default, unless a rule of the project restricts it.
*/
function accessOptionsOf(type) {
	const restrictedByProject = type.access === "deny" && type.scope === "project";
	return isOptIn(type) && !restrictedByProject ? OPT_IN_ACCESS_OPTIONS : PROJECT_ACCESS_OPTIONS;
}
/**
* Who decides the access of a type in a project. `picked` is an access that the admin chose and
* the server has not confirmed yet. The server places a project rule when the other project
* rules, composed with the instance policy, give another verdict. The label guesses from the
* instance access alone until the server answers.
*/
function setByOf(type, picked) {
	if (picked !== void 0) return picked === "allow" === isOptIn(type) ? "project" : "instance";
	if (isLockedByInstance(type)) return "lockedByInstance";
	return type.scope === "project" ? "project" : "instance";
}
// ../../modules/type-availability-policies/frontend/src/project-policy/useProjectTypeAccess.ts
init_runtime_core_esm_bundler();
var PROJECT_ACTIONS = PROJECT_ACCESS_OPTIONS.map(({ access }) => access);
var BULK_SAVED_KEY = {
	allow: {
		node: "typeAvailabilityPolicies.projectPolicy.bulk.allowed.node",
		credential: "typeAvailabilityPolicies.projectPolicy.bulk.allowed.credential"
	},
	deny: {
		node: "typeAvailabilityPolicies.projectPolicy.bulk.restricted.node",
		credential: "typeAvailabilityPolicies.projectPolicy.bulk.restricted.credential"
	}
};
/**
* The access of every type of one kind in the open project, for a tab of the project page. A tab
* adds its own bulk selection.
*/
function useProjectTypeAccess(kind, projectName) {
	const i18n = useI18n();
	const toast = useToast();
	const store = useProjectPolicyStore();
	const { loadAccess, setAccessMany } = usePolicyAccess(store, [kind]);
	function showBulkSaved(access, count) {
		if (access === "delegate") return;
		toast.showMessage({
			type: "success",
			title: i18n.baseText(BULK_SAVED_KEY[access][kind], {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					project: projectName()
				}
			})
		});
	}
	const { pending } = store.pendingAccess[kind];
	const { isChecking, changeAccess, changeAccessMany } = useTypeAccessChanges(kind, {
		usage: store,
		pending: store.pendingAccess[kind],
		rowOf: (name) => rowOf(name),
		actions: PROJECT_ACTIONS,
		save: async (names, access) => await setAccessMany(kind, names, access),
		onBulkSaved: showBulkSaved
	});
	const toRow = (type) => {
		const pick = pending.get(type.name);
		return {
			name: type.name,
			access: pick?.access ?? type.access,
			matchedRuleId: type.matchedRuleId,
			editable: !isLockedByInstance(type),
			options: accessOptionsOf(type),
			checking: isChecking(type.name),
			setBy: setByOf(type, pick?.access),
			blockedAllow: type.blockedAllow
		};
	};
	const types = computed(() => Array.from(store.typeAccess[kind]?.types.values() ?? [], toRow));
	const rowOf = (name) => {
		const type = store.typeAccess[kind]?.types.get(name);
		return type && toRow(type);
	};
	const loading = computed(() => store.accessLoading[kind] || store.loadStates[kind] === "loading");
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
// ../../modules/type-availability-policies/frontend/src/project-policy/useProjectTypeAccessScope.ts
/** The access dialogs' view of the open project policy. `projectName` names the project in its texts. */
function useProjectTypeAccessScope(projectName) {
	const store = useProjectPolicyStore();
	const { manageableKinds } = usePolicyAdminAccess();
	return useTypeAccessScope({
		node: useProjectTypeAccess("node", projectName),
		credential: useProjectTypeAccess("credential", projectName)
	}, {
		usageOf: (kind, name) => store.usageOf(kind, name),
		catalogNodeOf: () => void 0,
		reload: () => {
			store.loadMissingUsage(manageableKinds.value);
		}
	}, store);
}
// ../../modules/type-availability-policies/frontend/src/project-policy/ProjectTypesTab.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/project-policy/ProjectTypesTab.vue
var ProjectTypesTab_default = /* @__PURE__ */ defineComponent({
	__name: "ProjectTypesTab",
	props: {
		kind: {},
		projectName: {}
	},
	emits: ["open"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const store = useProjectPolicyStore();
		const { types, loading, changeAccess, changeAccessMany } = useProjectTypeAccess(props.kind, () => props.projectName);
		const { selection, bulkBusy, bulkChange } = useBulkSelection(changeAccessMany);
		const { ready, decorationOf, load: loadDecorations } = useTypeDecorations(props.kind);
		const rows = computed(() => ready.value ? types.value.map((type) => ({
			...type,
			...decorationOf(type.name),
			usage: store.usageOf(props.kind, type.name)
		})) : []);
		onMounted(loadDecorations);
		const table = useTemplateRef("table");
		__expose({ returnFocus: (name) => table.value?.returnFocus(name) });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TypeAccessTable_default, {
				ref_key: "table",
				ref: table,
				selection: unref(selection),
				"onUpdate:selection": _cache[0] || (_cache[0] = ($event) => isRef(selection) ? selection.value = $event : null),
				rows: rows.value,
				kind: __props.kind,
				"bulk-busy": unref(bulkBusy),
				loading: unref(loading) || !unref(ready),
				"usage-columns": [
					"uses",
					"workflows",
					"activeWorkflows"
				],
				"show-set-by": "",
				"data-test-id": `project-${__props.kind}-types-tab`,
				onChange: unref(changeAccess),
				onBulkChange: unref(bulkChange),
				onOpen: _cache[1] || (_cache[1] = ($event) => emit("open", $event))
			}, {
				"toolbar-start": withCtx(() => [renderSlot(_ctx.$slots, "toolbar-start")]),
				_: 3
			}, 8, [
				"selection",
				"rows",
				"kind",
				"bulk-busy",
				"loading",
				"data-test-id",
				"onChange",
				"onBulkChange"
			]);
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/project-policy/ProjectPolicyView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ProjectPolicyView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPolicyView",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const toast = useToast();
		const message = useMessage();
		const rootStore = useRootStore();
		const { manageableKinds, entryRouteName, canManageProjectPolicies } = usePolicyAdminAccess();
		const canOpen = computed(() => canManageProjectPolicies.value);
		const { projects, load } = useProjectPolicies();
		const store = useProjectPolicyStore();
		const { load: loadPolicy } = usePolicyAccess(store, POLICY_KINDS);
		const restrictReview = useRestrictReviewStore();
		const projectId = computed(() => {
			const { teamProjectId } = route.params;
			return typeof teamProjectId === "string" ? teamProjectId : "";
		});
		const project = computed(() => projects.value?.find((candidate) => candidate.projectId === projectId.value));
		const projectName = computed(() => project.value?.name ?? i18n.baseText("typeAvailabilityPolicies.projectPolicy.thisProject"));
		const useAccessScope = () => useProjectTypeAccessScope(() => projectName.value);
		/** `null` until a read succeeds, which keeps the delete off. */
		const policies = shallowRef(null);
		const deleting = ref(false);
		const title = computed(() => project.value ? i18n.baseText("typeAvailabilityPolicies.projectPolicy.title", { interpolate: { name: project.value.name } }) : "");
		const pageActions = computed(() => {
			const hasPolicy = project.value?.hasPolicy === true;
			return [{
				label: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.action"),
				id: "delete",
				variant: "destructive",
				disabled: !hasPolicy || !policies.value || deleting.value,
				tooltip: hasPolicy ? void 0 : i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.noPolicy")
			}];
		});
		watch(title, (value) => {
			if (value) documentTitle.set(value);
		});
		const blockedAllowRuleCount = computed(() => manageableKinds.value.reduce((count, kind) => count + store.blockedAllowRuleIds[kind].length, 0));
		const tabOptions = computed(() => manageableKinds.value.map((kind) => ({
			value: kind,
			label: i18n.baseText(POLICY_TAB_LABEL_KEY[kind])
		})));
		const tab = useTemplateRef("tab");
		const { activeTab, details, openDetails, closeDetails, onDialogCloseAutoFocus } = useTypeAccessDetails({
			typeAccess: store.typeAccess,
			returnFocus: (name) => tab.value?.returnFocus(name),
			telemetryScope: () => ({
				scope: "project",
				project_id: projectId.value
			})
		});
		async function loadPolicies() {
			const readProjectId = projectId.value;
			try {
				const read = await fetchProjectPolicyByKind(rootStore.restApiContext, readProjectId);
				if (isStillOn(readProjectId)) policies.value = read;
			} catch (error) {
				if (isStillOn(readProjectId)) toast.showError(error, i18n.baseText("typeAvailabilityPolicies.projectPolicy.loadError"));
			}
		}
		function openProject() {
			store.open(projectId.value);
			loadPolicy();
			loadPolicies();
			for (const kind of manageableKinds.value) store.loadUsage(kind);
		}
		watch(projectId, () => {
			restrictReview.cancelAll();
			policies.value = null;
			if (entryRouteName.value === "TypeAvailabilityPoliciesView") openProject();
		});
		function openLandingPage() {
			router.push({ name: POLICIES_LANDING_VIEW });
		}
		watch(() => projects.value !== null && !project.value, (unknown) => {
			if (unknown) openLandingPage();
		});
		/**
		* A request that ends after the page moved to another project does not act on the page. An admin
		* who left the page while the delete ran stays where they went.
		*/
		function isStillOn(requestProjectId) {
			return projectId.value === requestProjectId;
		}
		async function onDeletePolicy() {
			const current = project.value;
			const read = policies.value;
			if (!current || !read) return;
			if (await message.confirm(i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.confirm.message", {
				adjustToNumber: read.node.rules.length + read.credential.rules.length,
				interpolate: { name: current.name }
			}), i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.confirm.title", { interpolate: { name: current.name } }), {
				confirmButtonText: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.action"),
				cancelButtonText: i18n.baseText("generic.cancel"),
				type: "warning"
			}) !== "confirm") return;
			deleting.value = true;
			try {
				await deleteProjectPolicy(rootStore.restApiContext, current.projectId, {
					nodeTypesVersion: read.node.version,
					credentialTypesVersion: read.credential.version
				});
			} catch (error) {
				onDeleteError(error, current.projectId);
				return;
			} finally {
				deleting.value = false;
			}
			toast.showMessage({
				type: "success",
				title: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.success.title", { interpolate: { name: current.name } }),
				message: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.success.message")
			});
			if (isStillOn(current.projectId)) openLandingPage();
		}
		function onDeleteError(error, deletedProjectId) {
			const status = error instanceof ResponseError ? error.httpStatusCode : void 0;
			if (status === 409) {
				toast.showMessage({
					type: "warning",
					title: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.changed.title"),
					message: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.changed.message")
				});
				if (!isStillOn(deletedProjectId)) return;
				policies.value = null;
				load();
				loadPolicy();
				loadPolicies();
				return;
			}
			if (status === 404) {
				toast.showMessage({
					type: "warning",
					title: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.notFound.title"),
					message: i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.notFound.message")
				});
				if (isStillOn(deletedProjectId)) openLandingPage();
				return;
			}
			toast.showError(error, i18n.baseText("typeAvailabilityPolicies.projectPolicy.delete.error"));
		}
		onBeforeUnmount(() => {
			restrictReview.cancelAll();
		});
		onMounted(() => {
			if (!canOpen.value) {
				router.replace({ name: entryRouteName.value });
				return;
			}
			openProject();
			load();
		});
		return (_ctx, _cache) => {
			return canOpen.value ? (openBlock(), createBlock(unref(SettingsLayout_default), {
				key: 0,
				"show-back": "",
				"full-width": "",
				"back-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.back"),
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "project-policy-view",
				onBack: openLandingPage
			}, {
				default: withCtx(() => [
					project.value ? (openBlock(), createBlock(unref(SettingsPageHeader_default), {
						key: 0,
						title: title.value,
						description: unref(i18n).baseText("typeAvailabilityPolicies.projectPolicy.description")
					}, {
						titleTrailing: withCtx(() => [unref(store).followsInstance ? (openBlock(), createBlock(unref(N8nBadge_default), {
							key: 0,
							variant: "subtle",
							"data-test-id": "project-policy-follows-instance"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectPolicy.followsInstance")), 1)]),
							_: 1
						})) : createCommentVNode("", true), createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.pageMenu),
							"data-test-id": "project-policy-menu"
						}, [createVNode(unref(N8nActionDropdown_default), {
							items: pageActions.value,
							"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.projectPolicy.menu"),
							placement: "bottom-end",
							onSelect: onDeletePolicy
						}, null, 8, ["items", "aria-label"])], 2)]),
						_: 1
					}, 8, ["title", "description"])) : createCommentVNode("", true),
					blockedAllowRuleCount.value > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 1,
						theme: "warning",
						"data-test-id": "project-policy-blocked-allow-callout"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.projectPolicy.blockedAllow", { adjustToNumber: blockedAllowRuleCount.value })), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					unref(activeTab) ? (openBlock(), createBlock(ProjectTypesTab_default, {
						key: `${projectId.value}:${unref(activeTab)}`,
						ref_key: "tab",
						ref: tab,
						kind: unref(activeTab),
						"project-name": projectName.value,
						onOpen: unref(openDetails)
					}, {
						"toolbar-start": withCtx(() => [createVNode(unref(N8nSegmentControl_default), {
							modelValue: unref(activeTab),
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(activeTab) ? activeTab.value = $event : null),
							options: tabOptions.value,
							size: "xlarge",
							"data-test-id": "project-policy-tabs"
						}, null, 8, ["modelValue", "options"])]),
						_: 1
					}, 8, [
						"kind",
						"project-name",
						"onOpen"
					])) : createCommentVNode("", true),
					unref(details) && project.value ? (openBlock(), createBlock(TypeAccessDialog_default, {
						key: 3,
						open: "",
						kind: unref(details).kind,
						name: unref(details).name,
						"project-name": project.value.name,
						"use-scope": useAccessScope,
						"onUpdate:open": unref(closeDetails),
						onCloseAutoFocus: unref(onDialogCloseAutoFocus)
					}, null, 8, [
						"kind",
						"name",
						"project-name",
						"onUpdate:open",
						"onCloseAutoFocus"
					])) : createCommentVNode("", true),
					createVNode(RestrictReviewDialog_default, {
						scope: "project",
						"project-name": projectName.value,
						stacked: !!unref(details)
					}, null, 8, ["project-name", "stacked"])
				]),
				_: 1
			}, 8, ["back-label", "class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_qed9e_1",
	pageMenu: "_pageMenu_qed9e_19"
} }]]);
export { ProjectPolicyView_default as default };
