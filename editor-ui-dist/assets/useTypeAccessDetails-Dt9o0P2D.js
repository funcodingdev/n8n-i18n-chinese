import { Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, If as resolveDynamicComponent, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bf as mergeModels, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, nf as computed, np as markRaw, of as createElementBlock, op as ref, pp as toValue, rf as createBaseVNode, sf as createSlots, sp as shallowReactive, uf as createVNode, vo as defineStore, xf as mergeProps } from "./vendor-DVQduz7e.js";
import { BI as N8nAnimatedHeight_default, CD as useToast, CI as Dialog_default, Cx as get, EL as N8nNodeIcon_default, Gh as buildCredentialTypeIndex, Jh as getRelatedTypes, KA as policyActionSchema, Kh as getCredentialRelatedTypes, Lo as singleFlight, OC as TELEMETRY_EVENT, OD as useTelemetry, PR as DropdownMenu_default, QR as Input_default, Sx as use, VN as getNodeOperations, XI as Tabs_default, XL as N8nOption_default, YL as N8nSelect_default, Yg as POLICY_KINDS, Yh as ANY_CREDENTIAL_NODE_TYPES, Yu as sortByProperty, _v as useLatestFetch, bI as DialogFooter_default, dR as N8nCount_default, dz as N8nIcon_default, e_ as RESTRICT_REVIEW_STORE_ID, fg as usePolicyAdminAccess, fz as _plugin_vue_export_helper_default, lF as isINodePropertyOptions, lg as TELEMETRY_POLICY_KIND, lz as N8nButton_default, n_ as SET_BY_LABEL_KEY, nz as N8nTooltip_default, oR as N8nPagination_default, qO as ResponseError, rR as N8nEmptyState_default, sg as N8nDataTableServer_default, sz as N8nText_default, tx as typeDescriptions, uz as N8nSpinner_default, xI as DialogBody_default, xz as useI18n, yI as AlertDialog_default } from "./app-B14ub3uy.js";
import { t as createDeferredPromise } from "./deferred-promise-BZwLnjU3.js";
import { a as PolicySelectionBar_default, i as nodeTypeIcon, n as useAppliedTheme, o as ACCESS_ICON, s as ACCESS_LABEL_KEY } from "./useTypeDecorations-D8sj1k48.js";
// ../../modules/type-availability-policies/frontend/src/policy-access/usePendingTypeAccess.ts
init_reactivity_esm_bundler();
/**
* The picks that an admin made and the server has not confirmed yet. A save returns the access of
* the version that it saved, so a pick shows until its save settles.
*/
function usePendingTypeAccess() {
	const pending = shallowReactive(/* @__PURE__ */ new Map());
	/** Shows `access` for the type until the save settles. */
	function start(typeName, access) {
		const change = { access };
		pending.set(typeName, change);
		return change;
	}
	/** Drops the changes of a settled save, so the rows show the server value. */
	function settle(changes) {
		for (const [name, change] of changes) if (pending.get(name) === change) pending.delete(name);
	}
	/**
	* A save that still runs can fail, so its access does not count as the current access. A change
	* to the shown access still saves while this is `true`.
	*/
	const isUnsaved = (typeName) => pending.has(typeName);
	return {
		pending,
		start,
		settle,
		isUnsaved,
		clear: () => pending.clear()
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/policyAccessState.ts
init_reactivity_esm_bundler();
function toTypeAccessSnapshot(version, types) {
	return {
		version,
		types: new Map(types.map((type) => [type.name, type]))
	};
}
var isConflict = (error) => error instanceof ResponseError && error.httpStatusCode === 409;
/**
* Loads, reads and saves the policy of one scope. Saves of one kind run one at a time, and a
* conflict reloads the policy. Call it inside a store, because it holds state.
*/
function usePolicyAccessState(source) {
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
	let epoch = 0;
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
	/**
	* `false` when a failed read left the access older than the policy. Old access misses the rules of
	* the newer policy, so a reader that must not act on it checks it.
	*/
	const isCurrent = (kind) => typeAccess[kind]?.version === policies[kind]?.version;
	const pendingAccess = markRaw({
		node: usePendingTypeAccess(),
		credential: usePendingTypeAccess()
	});
	const accessReadFailed = {
		node: false,
		credential: false
	};
	/**
	* Reads the access of the types. Only the latest read of a kind stores its answer or returns its
	* error, so a late answer to an older read changes nothing. Returns the read error, or `null`.
	*/
	async function loadTypeAccess(kind) {
		const isLatest = accessReads[kind].next();
		accessLoading[kind] = true;
		try {
			const access = await source.readAccess(kind);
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
	/**
	* Stores the access that a save returned, and ends the reads that still run, so an older answer
	* does not replace it.
	*/
	function acceptWrittenAccess(kind, access) {
		const newest = Math.max(typeAccess[kind]?.version ?? -1, policies[kind]?.version ?? -1);
		if (access.version < newest) return;
		accessReads[kind].invalidate();
		typeAccess[kind] = access;
		accessLoading[kind] = false;
		accessReadFailed[kind] = false;
	}
	function accept(kind, policy) {
		const current = policies[kind];
		if (current && policy.version < current.version) return;
		policies[kind] = policy;
		if (current && policy.version > current.version) {
			notEditable[kind] = false;
			source.onPolicyChanged?.(kind);
		}
	}
	/**
	* Reads the access of the types again when it is older than the policy, because the server
	* evaluates the rules, or when the last read failed. Returns the read error, or `null`.
	*/
	async function syncTypeAccess(kind) {
		if (!policies[kind]) return null;
		if (isCurrent(kind) && !accessReadFailed[kind]) return null;
		return await loadTypeAccess(kind);
	}
	async function loadKind(kind) {
		const request = ++loadRequests[kind];
		const requestEpoch = epoch;
		loadStates[kind] = "loading";
		try {
			const policy = await source.readPolicy(kind);
			if (requestEpoch !== epoch) return {
				error: null,
				accessError: null
			};
			accept(kind, policy);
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
	/**
	* Reads the access of each kind again when it is missing, older than the policy, or its last read
	* failed. A kind whose policy or access read still runs is left out, because that read is the
	* current one. Returns the read errors.
	*/
	async function loadAccess(kinds) {
		const idle = kinds.filter((kind) => !accessLoading[kind] && loadStates[kind] !== "loading");
		return (await Promise.all(idle.map(async (kind) => await syncTypeAccess(kind)))).filter((error) => error !== null);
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
		if (result.status !== "changed") return result;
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
		const saveEpoch = epoch;
		try {
			const { policy, access } = await source.writeAccess(kind, changes, current.version);
			if (saveEpoch !== epoch) return { status: "dropped" };
			accept(kind, policy);
			acceptWrittenAccess(kind, access);
			return {
				status: "saved",
				version: policy.version,
				warnings: policy.warnings
			};
		} catch (error) {
			if (saveEpoch !== epoch) return { status: "dropped" };
			if (!isConflict(error)) return {
				status: "failed",
				error
			};
			return await resolveConflict(kind, current.version, error, saveEpoch);
		}
	}
	async function resolveConflict(kind, sentVersion, error, saveEpoch) {
		let latest;
		try {
			latest = await source.readPolicy(kind);
		} catch {
			return saveEpoch === epoch ? {
				status: "failed",
				error
			} : { status: "dropped" };
		}
		if (saveEpoch !== epoch) return { status: "dropped" };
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
	/** Forgets the policy and the access of the old scope, for a source that now serves another one. */
	function reset() {
		epoch++;
		for (const kind of POLICY_KINDS) {
			policies[kind] = null;
			typeAccess[kind] = null;
			loadStates[kind] = "idle";
			notEditable[kind] = false;
			accessLoading[kind] = false;
			accessReadFailed[kind] = false;
			pendingAccess[kind].clear();
			generations[kind]++;
			loadRequests[kind]++;
			accessReads[kind].next();
		}
	}
	return {
		policies,
		loadStates,
		notEditable,
		typeAccess,
		accessLoading,
		pendingAccess,
		isCurrent,
		load,
		loadAccess,
		setAccess,
		reset
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/useTypeUsage.ts
init_reactivity_esm_bundler();
var NO_USAGE = {
	uses: 0,
	workflows: 0,
	activeWorkflows: 0,
	projects: 0
};
/**
* The usage counts of one type kind for a policy page, of the instance or of one project. A type with no entry has no
* usage. `usageOf` returns `null` until the counts load, or when they do not load, so that the
* usage cells and lines show no value.
*/
function useTypeUsage(fetchUsage) {
	const usage = shallowRef(null);
	const load = singleFlight(async () => {
		try {
			usage.value = await fetchUsage();
		} catch {
			usage.value = null;
		}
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
/** Reads the usage counts of each kind that has none yet, for example after a failed read. */
async function loadMissingUsage(usage, kinds) {
	await Promise.all(kinds.filter((kind) => !usage[kind].isLoaded()).map(async (kind) => await usage[kind].load()));
}
// ../../modules/type-availability-policies/frontend/src/policy-access/usePolicyAccess.ts
init_reactivity_esm_bundler();
/**
* Loads and saves the policy of one scope, and tells the admin when a call did not go through.
* The texts keep their `instancePolicy` keys: both scopes show the same messages.
*/
function usePolicyAccess(store, kinds) {
	const toast = useToast();
	const i18n = useI18n();
	async function load() {
		const { errors: [error], accessErrors: [accessError] } = await store.load(toValue(kinds));
		if (error !== void 0) toast.showError(error, i18n.baseText("typeAvailabilityPolicies.instancePolicy.loadError"));
		if (accessError !== void 0) showAccessError(accessError);
	}
	/** Reads the access of the types again, for example after an earlier read failed. */
	async function loadAccess() {
		const [error] = await store.loadAccess(toValue(kinds));
		if (error !== void 0) showAccessError(error);
	}
	function showAccessError(error) {
		toast.showError(error, i18n.baseText("typeAvailabilityPolicies.instancePolicy.accessLoadError"));
	}
	/**
	* Gives every type in `typeNames` the same access in one write, so either all of them apply or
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
		if (result.status === "changed" && result.accessError !== void 0) showAccessError(result.accessError);
		return result;
	}
	return {
		load,
		loadAccess,
		setAccessMany
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/accessOptions.ts
var RESTRICTED_BY_DEFAULT_KEY = "typeAvailabilityPolicies.access.restrictedByDefault";
var INSTANCE_ACCESS_OPTIONS = [
	{
		access: "allow",
		label: ACCESS_LABEL_KEY.allow,
		description: "typeAvailabilityPolicies.access.description.allow"
	},
	{
		access: "delegate",
		label: ACCESS_LABEL_KEY.delegate,
		description: "typeAvailabilityPolicies.access.description.delegate"
	},
	{
		access: "deny",
		label: ACCESS_LABEL_KEY.deny,
		description: "typeAvailabilityPolicies.access.description.deny"
	}
];
var PROJECT_ACCESS_OPTIONS = [{
	access: "allow",
	label: ACCESS_LABEL_KEY.allow
}, {
	access: "deny",
	label: ACCESS_LABEL_KEY.deny
}];
/** For a type that the instance leaves to projects: it is restricted until the project allows it. */
var OPT_IN_ACCESS_OPTIONS = [{
	access: "allow",
	label: ACCESS_LABEL_KEY.allow
}, {
	access: "deny",
	label: RESTRICTED_BY_DEFAULT_KEY
}];
/** The label of an access in the options of a row, so a row and its menu name it the same way. */
function accessLabelKey(options, access) {
	return options.find((option) => option.access === access)?.label ?? ACCESS_LABEL_KEY[access];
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
// ../../modules/type-availability-policies/frontend/src/policy-access/restrict-review/restrict-review.store.ts
init_reactivity_esm_bundler();
/**
* The review before an admin restricts a type that is in use. One review shows at a time on the
* page. A store saves wiring provide/inject through the tabs and the access dialogs, so the page
* calls `cancelAll` when it closes.
*/
var useRestrictReviewStore = defineStore(RESTRICT_REVIEW_STORE_ID, () => {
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
	* Starts a restriction of a type. Reads the usage again and resolves `true` when no workflow uses
	* the type or the admin confirms the review. A later change of the same type, for example to
	* Allowed while the counts load (see `supersede`), makes this review resolve `false`.
	*/
	async function reviewChange(source, kind, access, name, label) {
		return await confirmRestrict(source, kind, [{
			name,
			label,
			id: startChange(kind, name, true)
		}], ([type]) => {
			request.value = {
				kind,
				access,
				...type
			};
		});
	}
	/**
	* Asks once before the admin restricts several types, with the same rules as `reviewChange`. The
	* review lists only the types that workflows may use. `total` counts every type that the save
	* changes, which can include types that need no review. A later change of one of the types
	* makes it resolve `false`.
	*/
	async function reviewBulkRestrict(source, kind, access, types, total) {
		return await confirmRestrict(source, kind, types.map((type) => ({
			...type,
			id: startChange(kind, type.name, true)
		})), (items) => {
			bulkRequest.value = {
				kind,
				access,
				items,
				total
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
	async function confirmRestrict(source, kind, changes, open) {
		const isLatestChange = ({ name, id }) => latestChange.get(`${kind}:${name}`)?.id === id;
		const isLatest = () => changes.every(isLatestChange);
		const stopChecking = () => {
			for (const change of changes) if (isLatestChange(change)) latestChange.set(`${kind}:${change.name}`, {
				id: change.id,
				checking: false
			});
		};
		await source.loadUsage(kind);
		const inUse = changes.map(({ name, label }) => ({
			name,
			label,
			usage: source.usageOf(kind, name)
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
// ../../modules/type-availability-policies/frontend/src/policy-access/useTypeAccessChanges.ts
/** Changes the access of the types of one kind, for one row or for the selected rows. */
function useTypeAccessChanges(kind, options) {
	const restrictReview = useRestrictReviewStore();
	const { start, settle, isUnsaved } = options.pending;
	/**
	* Gives the types the same access in one save. Types that cannot change here, or that already
	* have the access, are left out. A change that takes an allowed type away from workflows saves
	* only when `review` approves it. Returns how many types the save changed, or `null` when
	* nothing saved.
	*/
	async function applyChange(selected, access, review) {
		if (options.actions && !options.actions.includes(access)) return null;
		const editable = selected.flatMap((type) => {
			const row = options.rowOf(type.name);
			return row?.editable ? [{
				type,
				current: row.access
			}] : [];
		});
		const needsReview = ({ current }) => access === "deny" || access === "delegate" && current === "allow";
		restrictReview.supersede(kind, editable.filter((entry) => !needsReview(entry)).map(({ type }) => type.name));
		const toChange = editable.filter(({ type, current }) => current !== access || isUnsaved(type.name));
		if (toChange.length === 0) return null;
		const toReview = toChange.filter(needsReview).map(({ type }) => type);
		if (access !== "allow" && toReview.length > 0 && !await review(toReview, access, toChange.length)) return null;
		const names = toChange.map(({ type }) => type.name);
		const changes = names.map((name) => [name, start(name, access)]);
		const result = await options.save(names, access);
		settle(changes);
		return result.status === "saved" ? names.length : null;
	}
	/** `label` names the type in the review that asks before a type in use is restricted. */
	async function changeAccess(typeName, access, label) {
		await applyChange([{
			name: typeName,
			label
		}], access, async ([type], reviewed) => await restrictReview.reviewChange(options.usage, kind, reviewed, type.name, type.label));
	}
	/** A bulk change that needs a review asks once for all the selected types in use. */
	async function changeAccessMany(selected, access) {
		const count = await applyChange(selected, access, async (toReview, reviewed, total) => await restrictReview.reviewBulkRestrict(options.usage, kind, reviewed, toReview, total));
		if (count === null) return false;
		options.onBulkSaved?.(access, count);
		return true;
	}
	const isChecking = (typeName) => restrictReview.isChecking(kind, typeName);
	return {
		isChecking,
		changeAccess,
		changeAccessMany
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/useBulkSelection.ts
init_reactivity_esm_bundler();
/**
* The selection of a table and the bulk change of its rows. `changeMany` returns `true` when the
* save went through. One selection for each use of the composable, so a selection stays in its tab.
*/
function useBulkSelection(changeMany) {
	const selection = ref([]);
	const bulkBusy = ref(false);
	/** Runs a bulk change of the selected rows and takes the saved ones out of the selection. */
	async function bulkChange(selected, access) {
		bulkBusy.value = true;
		try {
			if (!await changeMany(selected, access)) return;
			const saved = new Set(selected.map(({ name }) => name));
			selection.value = selection.value.filter((name) => !saved.has(name));
		} finally {
			bulkBusy.value = false;
		}
	}
	return {
		selection,
		bulkBusy,
		bulkChange
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/ProjectPoliciesCell.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$2 = [
	"aria-label",
	"title",
	"data-test-id"
];
var ProjectPoliciesCell_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPoliciesCell",
	props: {
		typeName: {},
		typeLabel: {},
		access: {},
		restrictedBy: {},
		projectCount: {}
	},
	emits: ["open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const label = computed(() => {
			const projects = props.restrictedBy;
			if (!projects || props.access === "deny") return null;
			if (projects.length === 0) return props.access === "delegate" && props.projectCount > 0 ? i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.cell.none") : null;
			if (projects.length === 1) return i18n.baseText("typeAvailabilityPolicies.instancePolicy.projects.cell.one", { interpolate: { project: projects[0].name } });
			const key = projects.length === props.projectCount ? "typeAvailabilityPolicies.instancePolicy.projects.cell.all" : "typeAvailabilityPolicies.instancePolicy.projects.cell.some";
			return i18n.baseText(key, { interpolate: { count: String(projects.length) } });
		});
		return (_ctx, _cache) => {
			return label.value ? (openBlock(), createElementBlock("button", {
				key: 0,
				type: "button",
				class: normalizeClass(_ctx.$style.trigger),
				"aria-haspopup": "dialog",
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.projects.cell.ariaLabel", { interpolate: {
					name: __props.typeLabel,
					label: label.value
				} }),
				title: label.value,
				"data-test-id": `instance-policy-projects-${__props.typeName}`,
				onClick: _cache[0] || (_cache[0] = withModifiers(($event) => emit("open"), ["stop"]))
			}, toDisplayString(label.value), 11, _hoisted_1$2)) : (openBlock(), createBlock(unref(N8nText_default), {
				key: 1,
				"data-test-id": `instance-policy-projects-${__props.typeName}`
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.noValue")), 1)]),
				_: 1
			}, 8, ["data-test-id"]));
		};
	}
}), [["__cssModules", { "$style": { trigger: "_trigger_1a7f3_7" } }]]);
// ../../modules/type-availability-policies/frontend/src/policy-access/TypeAccessTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$1 = ["aria-label"];
var _hoisted_2 = [
	"data-test-id",
	"data-type-name",
	"onClick"
];
var _hoisted_3 = ["tabindex", "data-test-id"];
var TypeAccessTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeAccessTable",
	props: /*@__PURE__*/ mergeModels({
		rows: {},
		loading: { type: Boolean },
		kind: {},
		bulkBusy: {
			type: Boolean,
			default: false
		},
		selectable: {
			type: Boolean,
			default: true
		},
		showSource: { type: Boolean },
		usageColumns: { default: () => [
			"uses",
			"workflows",
			"activeWorkflows"
		] },
		showSetBy: {
			type: Boolean,
			default: false
		},
		showProjectPolicies: {
			type: Boolean,
			default: false
		},
		projectCount: { default: 0 }
	}, {
		"selection": { default: () => [] },
		"selectionModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"change",
		"bulkChange",
		"open",
		"openProjects"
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
		const USAGE_COLUMNS = [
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
		const KIND_TEXT_KEY = {
			node: {
				search: "typeAvailabilityPolicies.instancePolicy.table.search.node",
				noMatch: "typeAvailabilityPolicies.instancePolicy.table.noMatch.node",
				itemNoun: "typeAvailabilityPolicies.policyAccess.table.itemNoun.node"
			},
			credential: {
				search: "typeAvailabilityPolicies.instancePolicy.table.search.credential",
				noMatch: "typeAvailabilityPolicies.instancePolicy.table.noMatch.credential",
				itemNoun: "typeAvailabilityPolicies.policyAccess.table.itemNoun.credential"
			}
		};
		const SET_BY_ORDER = [
			"instance",
			"project",
			"lockedByInstance"
		];
		const SET_BY_FILTERS = SET_BY_ORDER.filter((setBy) => setBy !== "instance");
		const SET_BY_FILTER_LABEL_KEY = {
			project: "typeAvailabilityPolicies.policyAccess.table.filter.project",
			lockedByInstance: "typeAvailabilityPolicies.policyAccess.table.filter.lockedByInstance"
		};
		const search = ref("");
		const accessFilter = ref("all");
		const sourceFilter = ref("all");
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
		const projectsHeader = () => ({
			title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.projects"),
			key: "restrictedBy",
			width: 230,
			disableSort: true
		});
		const shownUsageColumns = computed(() => USAGE_COLUMNS.filter((column) => props.usageColumns.includes(column.key)));
		const headers = computed(() => [
			{
				title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.name"),
				key: "displayName",
				minWidth: 200
			},
			{
				title: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.access"),
				key: "access",
				width: props.showSetBy ? 200 : 136
			},
			...props.showSetBy ? [{
				title: i18n.baseText("typeAvailabilityPolicies.policyAccess.table.setBy"),
				key: "setBy",
				value: (row) => row.setBy ? i18n.baseText(SET_BY_LABEL_KEY[row.setBy]) : void 0,
				width: 160
			}] : [],
			...props.showProjectPolicies ? [projectsHeader()] : [],
			...shownUsageColumns.value.map((column) => ({
				title: i18n.baseText(column.title),
				key: column.key,
				value: (row) => row.usage?.[column.key].toString() ?? i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.noValue"),
				width: 92
			}))
		]);
		/**
		* A type that is not allowed outright in the scope of the table shows muted, as in the design. On
		* the instance page, that is a type that is restricted or that projects decide. On a project page,
		* it is a type that is restricted in that project, by the project or by the instance.
		*/
		function isMuted(row) {
			return row.access !== "allow";
		}
		function isUsageKey(id) {
			return USAGE_COLUMNS.some((column) => column.key === id);
		}
		const collator = new Intl.Collator();
		const byName = (a, b) => collator.compare(a.displayName, b.displayName);
		function compareRows(id, direction) {
			if (id === "access") return (a, b) => direction * (ACCESS_ORDER.indexOf(a.access) - ACCESS_ORDER.indexOf(b.access)) || byName(a, b);
			if (id === "setBy") {
				const rank = (row) => row.setBy ? SET_BY_ORDER.indexOf(row.setBy) : -1;
				return (a, b) => direction * (rank(a) - rank(b)) || byName(a, b);
			}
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
		const listedRows = computed(() => search.value.trim() ? searchedRows.value : searchedRows.value.filter((row) => row.community?.installed !== false));
		const SOURCE_ORDER = [
			"all",
			"builtIn",
			"community"
		];
		const SOURCE_LABEL_KEY = {
			builtIn: "typeAvailabilityPolicies.instancePolicy.table.filter.source.builtIn",
			community: "typeAvailabilityPolicies.instancePolicy.table.filter.source.community"
		};
		const PROJECT_ACCESS_FILTERS = [
			"allow",
			"deny",
			"byDefault"
		];
		const filterOptions = computed(() => ["all", ...props.showSetBy ? [...PROJECT_ACCESS_FILTERS, ...SET_BY_FILTERS] : ACCESS_ORDER]);
		const allLabel = () => i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.all");
		function filterLabel(filter) {
			if (filter === "all") return allLabel();
			if (filter === "project" || filter === "lockedByInstance") return i18n.baseText(SET_BY_FILTER_LABEL_KEY[filter]);
			if (filter === "byDefault") return i18n.baseText(RESTRICTED_BY_DEFAULT_KEY);
			return i18n.baseText(ACCESS_LABEL_KEY[filter]);
		}
		const isRestrictedByDefault = (row) => accessLabelKey(row.options, row.access) === RESTRICTED_BY_DEFAULT_KEY;
		const matchesAccess = (row, filter) => filter === "all" || row.setBy === filter || (isRestrictedByDefault(row) ? filter === "byDefault" : row.access === filter);
		const matchesSource = (row, source) => source === "all" || source === "community" === (row.community !== void 0);
		const countRows = (access, source) => listedRows.value.filter((row) => matchesAccess(row, access) && matchesSource(row, source)).length;
		const filteredRows = computed(() => listedRows.value.filter((row) => matchesAccess(row, accessFilter.value) && matchesSource(row, sourceFilter.value)));
		function optionLabel(label, count) {
			return i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.option", { interpolate: {
				label,
				count
			} });
		}
		const filterItems = computed(() => {
			const accessItems = [];
			for (const access of filterOptions.value) {
				const count = countRows(access, sourceFilter.value);
				accessItems.push({
					id: `access:${access}`,
					label: optionLabel(filterLabel(access), count),
					checked: accessFilter.value === access
				});
			}
			if (!props.showSource) return accessItems;
			return [
				{
					id: "header:access",
					label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.section.access"),
					header: true
				},
				...accessItems,
				{
					id: "header:source",
					label: i18n.baseText("typeAvailabilityPolicies.instancePolicy.table.filter.section.source"),
					header: true,
					divided: true
				},
				...SOURCE_ORDER.map((source) => ({
					id: `source:${source}`,
					label: optionLabel(source === "all" ? allLabel() : i18n.baseText(SOURCE_LABEL_KEY[source]), countRows(accessFilter.value, source)),
					checked: sourceFilter.value === source
				}))
			];
		});
		const filterSummary = computed(() => {
			const choices = [accessFilter.value === "all" ? void 0 : filterLabel(accessFilter.value), sourceFilter.value === "all" ? void 0 : i18n.baseText(SOURCE_LABEL_KEY[sourceFilter.value])].filter((choice) => choice !== void 0);
			return optionLabel(choices.length > 0 ? choices.join(" · ") : allLabel(), filteredRows.value.length);
		});
		function isAccessFilter(value) {
			return filterOptions.value.some((option) => option === value);
		}
		function isSourceFilter(value) {
			return SOURCE_ORDER.some((source) => source === value);
		}
		function onFilterSelect(id) {
			const [section, value] = id.split(":");
			if (section === "access" && isAccessFilter(value)) accessFilter.value = value;
			if (section === "source" && props.showSource && isSourceFilter(value)) sourceFilter.value = value;
		}
		const noMatch = computed(() => props.rows.length > 0 && filteredRows.value.length === 0);
		const searchInput = useTemplateRef("searchInput");
		function clearSearchAndFilter() {
			search.value = "";
			accessFilter.value = "all";
			sourceFilter.value = "all";
			searchInput.value?.focus();
		}
		const pageRows = computed(() => filteredRows.value.slice(page.value * itemsPerPage.value, (page.value + 1) * itemsPerPage.value));
		watch([
			search,
			accessFilter,
			sourceFilter,
			sortBy,
			itemsPerPage
		], () => {
			page.value = 0;
		});
		watch(() => filteredRows.value.length, (count) => {
			page.value = Math.min(page.value, Math.max(0, Math.ceil(count / itemsPerPage.value) - 1));
		});
		const root = useTemplateRef("root");
		const dataTable = useTemplateRef("dataTable");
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
			root.value?.querySelector("[data-filter-trigger]")?.focus();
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
		const selectableRows = computed(() => filteredRows.value.filter((row) => row.editable));
		const allSelected = computed(() => {
			const selected = new Set(selection.value);
			return selectableRows.value.every((row) => selected.has(row.name));
		});
		/** Adds the shown rows of every page to the selection. The hidden selected rows stay. */
		function selectAll() {
			selection.value = [.../* @__PURE__ */ new Set([...selection.value, ...selectableRows.value.map((row) => row.name)])];
		}
		const itemNoun = computed(() => ({
			one: i18n.baseText(KIND_TEXT_KEY[props.kind].itemNoun, { adjustToNumber: 1 }),
			other: i18n.baseText(KIND_TEXT_KEY[props.kind].itemNoun, { adjustToNumber: 2 })
		}));
		const rowLabel = (row) => row.displayName;
		const canRestrict = computed(() => selectedRows.value.some((row) => row.access !== "deny"));
		const canAllow = computed(() => selectedRows.value.some((row) => row.access !== "allow"));
		const offersDelegate = (row) => row.options.some((option) => option.access === "delegate");
		const showDelegate = computed(() => props.rows.some(offersDelegate));
		const canDelegate = computed(() => selectedRows.value.some((row) => offersDelegate(row) && row.access !== "delegate"));
		const lockedTooltip = (row) => i18n.baseText(row.blockedAllow ? "typeAvailabilityPolicies.policyAccess.table.lockedTooltip.blockedAllow" : "typeAvailabilityPolicies.policyAccess.table.lockedTooltip");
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
			if (!dataTable.value?.focusPageCheckbox()) focusFilter();
		}
		watch(() => selection.value.length, async (count) => {
			if (count > 0 || !root.value?.contains(document.activeElement)) return;
			const focused = document.activeElement;
			await nextTick();
			if (focused && !focused.isConnected) focusSelectAll();
		}, { flush: "pre" });
		const accessMenus = /* @__PURE__ */ new WeakMap();
		function accessMenuItems(options, current) {
			const byCurrent = accessMenus.get(options) ?? /* @__PURE__ */ new Map();
			accessMenus.set(options, byCurrent);
			const cached = byCurrent.get(current);
			if (cached) return cached;
			const items = options.map(({ access, label, description }) => ({
				id: access,
				label: i18n.baseText(label),
				checked: access === current,
				data: { description: description && i18n.baseText(description) }
			}));
			byCurrent.set(current, items);
			return items;
		}
		function onRowClick(_event, { item }) {
			emit("open", item.name);
		}
		async function onAccessChange(row, access) {
			if (access === row.access && !row.checking) return;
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
						placeholder: unref(i18n).baseText(KIND_TEXT_KEY[__props.kind].search),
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
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.filter) }, [createVNode(unref(DropdownMenu_default), {
						items: filterItems.value,
						placement: "bottom-end",
						"extra-popper-class": _ctx.$style.filterMenu,
						onSelect: onFilterSelect
					}, {
						trigger: withCtx(() => [createBaseVNode("button", {
							type: "button",
							class: normalizeClass(_ctx.$style.filterTrigger),
							"aria-label": unref(i18n).baseText(__props.showSource ? "typeAvailabilityPolicies.instancePolicy.table.filter.labelWithSource" : "typeAvailabilityPolicies.instancePolicy.table.filter.label"),
							"data-filter-trigger": "",
							"data-test-id": "instance-policy-access-filter"
						}, [
							createVNode(unref(N8nIcon_default), {
								icon: "funnel",
								size: "small"
							}),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.filterSummary) }, toDisplayString(filterSummary.value), 3),
							createVNode(unref(N8nIcon_default), {
								icon: "chevron-down",
								size: "small"
							})
						], 10, _hoisted_1$1)]),
						_: 1
					}, 8, ["items", "extra-popper-class"])], 2)
				], 2),
				createVNode(unref(N8nDataTableServer_default), {
					ref_key: "dataTable",
					ref: dataTable,
					"sort-by": sortBy.value,
					"onUpdate:sortBy": _cache[2] || (_cache[2] = ($event) => sortBy.value = $event),
					headers: headers.value,
					items: pageRows.value,
					"items-length": filteredRows.value.length,
					loading: __props.loading && !noMatch.value,
					"item-value": "name",
					"pin-columns": 1,
					pagination: false,
					"show-select": __props.selectable,
					selection: selection.value,
					"onUpdate:selection": _cache[3] || (_cache[3] = ($event) => selection.value = $event),
					"item-selectable": "editable",
					"row-label": rowLabel,
					"select-all-count": selectableRows.value.length,
					"all-selected": allSelected.value,
					"item-noun": itemNoun.value,
					"select-all-data-attr": "instance-policy-select-all",
					onSelectAll: selectAll,
					"data-test-id": "instance-policy-table",
					"row-props": { class: _ctx.$style.row },
					"onClick:row": onRowClick
				}, createSlots({
					[`item.displayName`]: withCtx(({ item }) => [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.name),
						"data-test-id": `instance-policy-open-${item.name}`,
						"data-type-name": item.name,
						onClick: withModifiers(($event) => emit("open", item.name), ["stop"])
					}, [createVNode(unref(N8nNodeIcon_default), mergeProps(item.icon, {
						size: 20,
						class: [_ctx.$style.nameIcon, { [_ctx.$style.nameIconMuted]: isMuted(item) }]
					}), null, 16, ["class"]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.nameLabel) }, [createVNode(unref(N8nText_default), {
						color: isMuted(item) ? "text-light" : "text-dark",
						bold: "",
						class: normalizeClass(_ctx.$style.nameText),
						"data-test-id": `instance-policy-name-${item.name}`
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.displayName), 1)]),
						_: 2
					}, 1032, [
						"color",
						"class",
						"data-test-id"
					]), item.community ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "xsmall",
						color: "text-light",
						class: normalizeClass(_ctx.$style.nameText),
						"data-test-id": `instance-policy-community-${item.name}`
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(item.community.installed ? "typeAvailabilityPolicies.instancePolicy.table.communityNode" : "typeAvailabilityPolicies.instancePolicy.table.communityNode.notInstalled")), 1)]),
						_: 2
					}, 1032, ["class", "data-test-id"])) : createCommentVNode("", true)], 2)], 10, _hoisted_2)]),
					[`item.access`]: withCtx(({ item }) => [item.editable ? (openBlock(), createBlock(unref(DropdownMenu_default), {
						key: 0,
						items: accessMenuItems(item.options, item.access),
						placement: "bottom-start",
						"data-test-id": `instance-policy-access-${item.name}`,
						onSelect: (access) => onAccessChange(item, access)
					}, {
						trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "ghost",
							size: "small",
							"data-access-of": item.name,
							"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.table.access.ariaLabel", { interpolate: { name: item.displayName } }),
							onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
						}, {
							default: withCtx(() => [
								item.checking ? (openBlock(), createBlock(unref(N8nSpinner_default), {
									key: 0,
									type: "dots",
									size: "small",
									"data-test-id": `instance-policy-access-checking-${item.name}`
								}, null, 8, ["data-test-id"])) : (openBlock(), createBlock(unref(N8nIcon_default), mergeProps({ key: 1 }, unref(ACCESS_ICON)[item.access], { size: "small" }), null, 16)),
								createTextVNode(" " + toDisplayString(unref(i18n).baseText(unref(accessLabelKey)(item.options, item.access))) + " ", 1),
								createVNode(unref(N8nIcon_default), {
									icon: "chevron-down",
									size: "small"
								})
							]),
							_: 2
						}, 1032, ["data-access-of", "aria-label"])]),
						"item-leading": withCtx(({ item: menuItem, ui }) => [createVNode(unref(N8nIcon_default), mergeProps(unref(ACCESS_ICON)[menuItem.id], { class: ui.class }), null, 16, ["class"])]),
						"item-label": withCtx(({ item: menuItem, ui }) => [createBaseVNode("span", { class: normalizeClass([ui.class, _ctx.$style.accessOption]) }, [createVNode(unref(N8nText_default), {
							size: "medium",
							color: "text-dark",
							"data-test-id": "access-menu-label"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(menuItem.label), 1)]),
							_: 2
						}, 1024), menuItem.data?.description ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(menuItem.data.description), 1)]),
							_: 2
						}, 1024)) : createCommentVNode("", true)], 2)]),
						_: 2
					}, 1032, [
						"items",
						"data-test-id",
						"onSelect"
					])) : (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 1,
						"as-child": "",
						disabled: item.setBy !== "lockedByInstance"
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(lockedTooltip(item)), 1)]),
						default: withCtx(() => [createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.readOnly),
							tabindex: item.setBy === "lockedByInstance" ? 0 : void 0,
							"data-test-id": `instance-policy-access-${item.name}`
						}, [createVNode(unref(N8nIcon_default), mergeProps(unref(ACCESS_ICON)[item.access], { size: "small" }), null, 16), createVNode(unref(N8nText_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(accessLabelKey)(item.options, item.access))), 1)]),
							_: 2
						}, 1024)], 10, _hoisted_3)]),
						_: 2
					}, 1032, ["disabled"]))]),
					[`item.setBy`]: withCtx(({ item }) => [item.setBy ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(SET_BY_LABEL_KEY)[item.setBy])), 1)]),
						_: 2
					}, 1024)) : createCommentVNode("", true)]),
					[`item.restrictedBy`]: withCtx(({ item }) => [createVNode(ProjectPoliciesCell_default, {
						"type-name": item.name,
						"type-label": item.displayName,
						access: item.access,
						"restricted-by": item.restrictedBy,
						"project-count": __props.projectCount,
						onOpen: ($event) => emit("openProjects", item.name, item.displayName)
					}, null, 8, [
						"type-name",
						"type-label",
						"access",
						"restricted-by",
						"project-count",
						"onOpen"
					])]),
					_: 2
				}, [noMatch.value ? {
					name: "cover",
					fn: withCtx(() => [createVNode(unref(N8nEmptyState_default), {
						size: "small",
						description: unref(i18n).baseText(KIND_TEXT_KEY[__props.kind].noMatch),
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
					"show-select",
					"selection",
					"select-all-count",
					"all-selected",
					"item-noun",
					"row-props"
				]),
				filteredRows.value.length > PAGE_SIZES[0] ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.footer)
				}, [createVNode(unref(N8nPagination_default), {
					"items-per-page": itemsPerPage.value,
					"onUpdate:itemsPerPage": _cache[4] || (_cache[4] = ($event) => itemsPerPage.value = $event),
					page: page.value + 1,
					"page-sizes": PAGE_SIZES,
					total: filteredRows.value.length,
					"show-total": false,
					"onUpdate:page": _cache[5] || (_cache[5] = (value) => page.value = value - 1)
				}, null, 8, [
					"items-per-page",
					"page",
					"total"
				])], 2)) : createCommentVNode("", true),
				__props.selectable ? (openBlock(), createBlock(PolicySelectionBar_default, {
					key: 1,
					count: selectedRows.value.length,
					"can-restrict": canRestrict.value,
					"can-allow": canAllow.value,
					"show-delegate": showDelegate.value,
					"can-delegate": canDelegate.value,
					busy: __props.bulkBusy,
					onRestrict: _cache[6] || (_cache[6] = ($event) => onBulkChange("deny")),
					onDelegate: _cache[7] || (_cache[7] = ($event) => onBulkChange("delegate")),
					onAllow: _cache[8] || (_cache[8] = ($event) => onBulkChange("allow")),
					onClear: _cache[9] || (_cache[9] = ($event) => selection.value = [])
				}, null, 8, [
					"count",
					"can-restrict",
					"can-allow",
					"show-delegate",
					"can-delegate",
					"busy"
				])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	table: "_table_164c8_11",
	controls: "_controls_164c8_17",
	search: "_search_164c8_23",
	filter: "_filter_164c8_29",
	filterTrigger: "_filterTrigger_164c8_33",
	filterMenu: "_filterMenu_164c8_81",
	filterSummary: "_filterSummary_164c8_86",
	row: "_row_164c8_95",
	name: "_name_164c8_99",
	readOnly: "_readOnly_164c8_100",
	accessOption: "_accessOption_164c8_106",
	nameIcon: "_nameIcon_164c8_133",
	nameIconMuted: "_nameIconMuted_164c8_137",
	nameLabel: "_nameLabel_164c8_142",
	nameText: "_nameText_164c8_148",
	footer: "_footer_164c8_154"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/TypeAccessSelect.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var TypeAccessSelect_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeAccessSelect",
	props: {
		modelValue: {},
		options: {},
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
		const valueIcon = computed(() => __props.modelValue ? ACCESS_ICON[__props.modelValue] : void 0);
		function onChange(value) {
			const action = policyActionSchema.safeParse(value);
			if (action.success && action.data !== __props.modelValue) emit("update:modelValue", action.data);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nSelect_default), {
				key: __props.loading || valueIcon.value ? "prefixed" : "plain",
				"model-value": __props.modelValue,
				disabled: __props.disabled || __props.modelValue === void 0,
				teleported: false,
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.access.ariaLabel", { interpolate: { name: __props.label } }),
				size: "small",
				class: normalizeClass([_ctx.$style.select, { [_ctx.$style.disabled]: __props.disabled }]),
				"data-test-id": "type-access-select",
				"onUpdate:modelValue": onChange
			}, createSlots({
				default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (option) => {
					return openBlock(), createBlock(unref(N8nOption_default), {
						key: option.access,
						value: option.access,
						label: unref(i18n).baseText(option.label),
						class: normalizeClass({ [_ctx.$style.described]: option.description })
					}, {
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.option) }, [createVNode(unref(N8nIcon_default), {
							icon: unref(ACCESS_ICON)[option.access].icon,
							color: unref(ACCESS_ICON)[option.access].color,
							size: "small"
						}, null, 8, ["icon", "color"]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.text) }, [createTextVNode(toDisplayString(unref(i18n).baseText(option.label)) + " ", 1), option.description ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(option.description)), 1)]),
							_: 2
						}, 1024)) : createCommentVNode("", true)], 2)], 2)]),
						_: 2
					}, 1032, [
						"value",
						"label",
						"class"
					]);
				}), 128))]),
				_: 2
			}, [__props.loading || valueIcon.value ? {
				name: "prefix",
				fn: withCtx(() => [__props.loading ? (openBlock(), createBlock(unref(N8nSpinner_default), {
					key: 0,
					type: "dots",
					size: "small",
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
	select: "_select_1albs_1",
	disabled: "_disabled_1albs_6",
	option: "_option_1albs_12",
	text: "_text_1albs_18",
	described: "_described_1albs_24"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/TypeAccessSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["tabindex"];
var SECTION_LIMIT = 6;
var TypeAccessSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TypeAccessSection",
	props: {
		scope: {},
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
		const { accessOf, isLocked, optionsOf, setByOf, isChecking, canManage, usageOf, setAccess } = __props.scope;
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
				usage: usage ? usageText(usage) : void 0,
				setBy: setByOf(__props.kind, item.name)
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
						item.icon ? (openBlock(), createBlock(unref(N8nNodeIcon_default), mergeProps({
							key: 0,
							ref_for: true
						}, item.icon, { size: __props.iconSize }), null, 16, ["size"])) : __props.kind === "node" && NodeTypeIcon.value ? (openBlock(), createBlock(resolveDynamicComponent(NodeTypeIcon.value), {
							key: 1,
							"node-type": __props.nodeTypeOf(item.name),
							size: __props.iconSize
						}, null, 8, ["node-type", "size"])) : __props.kind === "credential" && CredentialTypeIcon.value ? (openBlock(), createBlock(resolveDynamicComponent(CredentialTypeIcon.value), {
							key: 2,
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
						unref(canManage)(__props.kind) ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [item.setBy ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-base",
							class: normalizeClass(_ctx.$style.setBy),
							"data-test-id": "type-access-item-set-by"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(SET_BY_LABEL_KEY)[item.setBy])), 1)]),
							_: 2
						}, 1032, ["class"])) : createCommentVNode("", true), createVNode(unref(N8nTooltip_default), {
							"as-child": "",
							disabled: item.setBy !== "lockedByInstance"
						}, {
							content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.policyAccess.table.lockedTooltip")), 1)]),
							default: withCtx(() => [createBaseVNode("div", { tabindex: item.setBy === "lockedByInstance" ? 0 : void 0 }, [createVNode(TypeAccessSelect_default, {
								"model-value": unref(accessOf)(__props.kind, item.name),
								options: unref(optionsOf)(__props.kind, item.name),
								label: item.label,
								disabled: unref(isLocked)(__props.kind, item.name),
								loading: unref(isChecking)(__props.kind, item.name),
								"onUpdate:modelValue": (action) => unref(setAccess)(__props.kind, item.name, action, item.label)
							}, null, 8, [
								"model-value",
								"options",
								"label",
								"disabled",
								"loading",
								"onUpdate:modelValue"
							])], 8, _hoisted_1)]),
							_: 2
						}, 1032, ["disabled"])], 64)) : createCommentVNode("", true)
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
	section: "_section_21yxh_1",
	list: "_list_21yxh_7",
	item: "_item_21yxh_15",
	name: "_name_21yxh_25",
	setBy: "_setBy_21yxh_30",
	more: "_more_21yxh_34"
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
// ../../modules/type-availability-policies/frontend/src/policy-access/communityNode.ts
function catalogNodeOf(type) {
	return type?.community?.installed === false ? type.community : void 0;
}
function catalogNodeIcon(node, theme) {
	return nodeTypeIcon(node, theme, "");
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
function useRelatedTypeIndex(scope) {
	const i18n = useI18n();
	const toast = useToast();
	const typeDescriptions$1 = use(typeDescriptions);
	const theme = useAppliedTheme();
	const typesLoaded = ref(false);
	onMounted(async () => {
		scope.reload();
		try {
			await typeDescriptions$1.load();
			typesLoaded.value = true;
		} catch (error) {
			toast.showError(error, i18n.baseText("typeAvailabilityPolicies.accessDialog.loadError"));
		}
	});
	const index = computed(() => indexOf(typeDescriptions$1.nodeTypes()));
	const nodeTypeOf = (name) => index.value.latestNodeTypes.get(name);
	const nodeLabel = (name) => nodeTypeOf(name)?.displayName ?? scope.catalogNodeOf(name)?.displayName ?? name;
	const catalogIconOf = (name) => {
		const catalogNode = scope.catalogNodeOf(name);
		return catalogNode ? catalogNodeIcon(catalogNode, theme.value) : void 0;
	};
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
		catalogIconOf,
		nodeLabel,
		credentialLabel,
		toSections
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/useTypeAccessDialogText.ts
init_runtime_core_esm_bundler();
var TITLE_KEY = {
	instance: {
		node: "typeAvailabilityPolicies.nodeDialog.title",
		credential: "typeAvailabilityPolicies.credentialDialog.title"
	},
	project: {
		node: "typeAvailabilityPolicies.projectPolicy.nodeDialog.title",
		credential: "typeAvailabilityPolicies.projectPolicy.credentialDialog.title"
	}
};
/**
* The title of an access dialog, and the note that names the project whose policy it changes.
* Without a project, the dialog changes the instance policy and has no note.
*/
function useTypeAccessDialogText(kind, typeName, projectName) {
	const i18n = useI18n();
	return {
		title: computed(() => {
			const project = projectName();
			return project === void 0 ? i18n.baseText(TITLE_KEY.instance[kind], { interpolate: { name: typeName() } }) : i18n.baseText(TITLE_KEY.project[kind], { interpolate: {
				name: typeName(),
				project
			} });
		}),
		projectNote: computed(() => {
			const project = projectName();
			return project === void 0 ? void 0 : i18n.baseText("typeAvailabilityPolicies.projectPolicy.accessDialog.description", { interpolate: { project } });
		})
	};
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/CredentialTypeAccessDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var CredentialTypeAccessDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CredentialTypeAccessDialog",
	props: /*@__PURE__*/ mergeModels({
		credentialType: {},
		scope: {},
		projectName: {}
	}, {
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
		const { typesLoaded, index, nodeTypeOf, credentialLabel, toSections } = useRelatedTypeIndex(__props.scope);
		const credentialName = computed(() => credentialLabel(__props.credentialType));
		const { title, projectNote } = useTypeAccessDialogText("credential", () => credentialName.value, () => __props.projectName);
		const sections = computed(() => toSections(getCredentialRelatedTypes(__props.credentialType, index.value)));
		const descriptionKey = computed(() => sections.value.some((section) => section.kind === "credential") ? "typeAvailabilityPolicies.accessDialog.related.description" : "typeAvailabilityPolicies.credentialDialog.related.nodesOnly");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				header: unref(title),
				size: "xlarge",
				"data-test-id": "credential-type-access-dialog",
				onOpenAutoFocus: unref(focusDialogContent)
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						unref(projectNote) ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p",
							size: "small",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(projectNote)), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						createVNode(TypeAccessSection_default, {
							scope: __props.scope,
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
							"scope",
							"heading",
							"items",
							"node-type-of"
						]),
						unref(typesLoaded) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(N8nText_default), {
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
								scope: __props.scope,
								key: `${__props.credentialType}:${section.kind}`,
								kind: section.kind,
								heading: section.heading,
								items: section.items,
								"node-type-of": unref(nodeTypeOf),
								"data-test-id": `credential-type-access-related-${section.kind}`
							}, null, 8, [
								"scope",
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
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/NodeActionsSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var NodeActionsSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeActionsSection",
	props: {
		groups: {},
		nodeName: {},
		access: {},
		options: {},
		notice: {}
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return __props.groups.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				tag: "p",
				size: "small",
				color: "text-dark"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.notice ?? unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.actions.empty", { interpolate: { name: __props.nodeName } })), 1)]),
				_: 1
			})) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.groups)
			}, [createVNode(unref(N8nText_default), {
				tag: "p",
				size: "small",
				color: "text-dark"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.notice ?? unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.actions.description")), 1)]),
				_: 1
			}), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.groups, (group, index) => {
				return openBlock(), createElementBlock("section", {
					key: group.heading ?? index,
					"data-test-id": "node-actions-group"
				}, [group.heading ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					tag: "p",
					size: "small",
					color: "text-light",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(group.heading), 1)]),
					_: 2
				}, 1024)) : createCommentVNode("", true), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.list) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.actions, (action) => {
					return openBlock(), createElementBlock("li", {
						key: action.key,
						class: normalizeClass(_ctx.$style.item)
					}, [createVNode(unref(N8nText_default), {
						tag: "p",
						size: "medium",
						color: "text-dark",
						class: normalizeClass(_ctx.$style.name)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(action.label), 1)]),
						_: 2
					}, 1032, ["class"]), createVNode(TypeAccessSelect_default, {
						"model-value": __props.access,
						options: __props.options,
						label: action.label,
						disabled: "",
						"data-test-id": "node-action-access"
					}, null, 8, [
						"model-value",
						"options",
						"label"
					])], 2);
				}), 128))], 2)]);
			}), 128))], 2));
		};
	}
}), [["__cssModules", { "$style": {
	groups: "_groups_ze9rz_1",
	list: "_list_ze9rz_7",
	item: "_item_ze9rz_15",
	name: "_name_ze9rz_25"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/nodeActions.ts
var CUSTOM_API_CALL_KEY = "__CUSTOM_API_CALL__";
var isRealOption = (option) => ![
	"*",
	"",
	" "
].includes(option.name) && option.value !== CUSTOM_API_CALL_KEY;
/**
* Lists the actions of a node, grouped by resource, from its resource and operation properties.
* It covers the common node shapes. A node without an operation property has no actions.
*/
function getNodeActions(node) {
	const seen = /* @__PURE__ */ new Set();
	return getNodeOperations(node).groups.flatMap(({ resource, operation }) => {
		const actions = (operation.options ?? []).filter(isINodePropertyOptions).filter(isRealOption).map((option) => resource ? {
			key: `${String(resource.value)}:${String(option.value)}`,
			label: option.action ?? `${resource.name} ${option.name}`
		} : {
			key: String(option.value),
			label: option.action ?? option.name
		}).filter(({ key }) => !seen.has(key) && seen.add(key));
		return actions.length > 0 ? [{
			heading: resource?.name,
			actions
		}] : [];
	});
}
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/NodeTypeAccessDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ACTIONS_TAB = "actions";
var RELATED_TAB = "related";
var NodeTypeAccessDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeTypeAccessDialog",
	props: /*@__PURE__*/ mergeModels({
		nodeType: {},
		scope: {},
		projectName: {}
	}, {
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
		const { typesLoaded, index, nodeTypeOf, catalogIconOf, nodeLabel, toSections } = useRelatedTypeIndex(__props.scope);
		const nodeName = computed(() => nodeLabel(__props.nodeType));
		const { title, projectNote } = useTypeAccessDialogText("node", () => nodeName.value, () => __props.projectName);
		const actionsNotice = computed(() => __props.projectName !== void 0 && __props.scope.isLocked("node", __props.nodeType) ? i18n.baseText("typeAvailabilityPolicies.projectPolicy.nodeDialog.actions.lockedByInstance", { interpolate: { name: nodeName.value } }) : void 0);
		const sections = computed(() => toSections(getRelatedTypes(__props.nodeType, index.value)));
		const actionGroups = computed(() => {
			const node = nodeTypeOf(__props.nodeType);
			return node ? getNodeActions(node) : [];
		});
		const actionCount = computed(() => actionGroups.value.reduce((count, group) => count + group.actions.length, 0));
		const relatedCount = computed(() => sections.value.reduce((count, section) => count + section.items.length, 0));
		const tabs = computed(() => [{
			value: ACTIONS_TAB,
			label: i18n.baseText("typeAvailabilityPolicies.nodeDialog.actionsTab")
		}, {
			value: RELATED_TAB,
			label: i18n.baseText("typeAvailabilityPolicies.nodeDialog.relatedTab")
		}]);
		const activeTab = ref(ACTIONS_TAB);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
				header: unref(title),
				size: "xlarge",
				"data-test-id": "node-type-access-dialog",
				onOpenAutoFocus: unref(focusDialogContent)
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						unref(projectNote) ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p",
							size: "small",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(projectNote)), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						createVNode(TypeAccessSection_default, {
							scope: __props.scope,
							kind: "node",
							heading: unref(i18n).baseText("typeAvailabilityPolicies.nodeDialog.node"),
							items: [{
								name: __props.nodeType,
								label: nodeName.value,
								icon: unref(catalogIconOf)(__props.nodeType)
							}],
							"node-type-of": unref(nodeTypeOf),
							"icon-size": 24,
							"data-test-id": "node-type-access-node"
						}, null, 8, [
							"scope",
							"heading",
							"items",
							"node-type-of"
						]),
						createVNode(unref(Tabs_default), {
							modelValue: activeTab.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
							class: normalizeClass(_ctx.$style.tabs),
							options: tabs.value,
							style: {
								"--n8n-tabs--height": "var(--height--lg)",
								"--n8n-tabs--tab--gap": "var(--spacing--3xs)"
							}
						}, {
							trailing: withCtx(({ option }) => [unref(typesLoaded) ? (openBlock(), createBlock(unref(N8nCount_default), {
								key: 0,
								count: option.value === ACTIONS_TAB ? actionCount.value : relatedCount.value
							}, null, 8, ["count"])) : createCommentVNode("", true)]),
							content: withCtx(() => [createVNode(unref(N8nAnimatedHeight_default), null, {
								default: withCtx(() => [unref(typesLoaded) && activeTab.value === ACTIONS_TAB ? (openBlock(), createBlock(NodeActionsSection_default, {
									key: 0,
									groups: actionGroups.value,
									"node-name": nodeName.value,
									access: __props.scope.accessOf("node", __props.nodeType),
									options: __props.scope.optionsOf("node", __props.nodeType),
									notice: actionsNotice.value,
									"data-test-id": "node-type-access-actions"
								}, null, 8, [
									"groups",
									"node-name",
									"access",
									"options",
									"notice"
								])) : unref(typesLoaded) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [unref(ANY_CREDENTIAL_NODE_TYPES).has(__props.nodeType) && __props.scope.canManage("credential") ? (openBlock(), createBlock(unref(N8nText_default), {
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
										scope: __props.scope,
										key: `${__props.nodeType}:${section.kind}`,
										kind: section.kind,
										heading: section.heading,
										items: section.items,
										"node-type-of": unref(nodeTypeOf),
										"data-test-id": `node-type-access-related-${section.kind}`
									}, null, 8, [
										"scope",
										"kind",
										"heading",
										"items",
										"node-type-of",
										"data-test-id"
									]);
								}), 128))], 64))], 64)) : createCommentVNode("", true)]),
								_: 1
							})]),
							_: 1
						}, 8, [
							"modelValue",
							"class",
							"options"
						])
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						"data-test-id": "node-type-access-done",
						onClick: _cache[1] || (_cache[1] = ($event) => open.value = false)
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
}), [["__cssModules", { "$style": {
	body: "_body_7ozb2_1",
	tabs: "_tabs_7ozb2_5"
} }]]);
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/TypeAccessDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/instance-policy/access-dialog/TypeAccessDialog.vue
var TypeAccessDialog_default = /* @__PURE__ */ defineComponent({
	__name: "TypeAccessDialog",
	props: /*@__PURE__*/ mergeModels({
		kind: {},
		name: {},
		useScope: { type: Function },
		projectName: {}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const scope = __props.useScope();
		return (_ctx, _cache) => {
			return __props.kind === "node" ? (openBlock(), createBlock(NodeTypeAccessDialog_default, {
				key: 0,
				open: open.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				"node-type": __props.name,
				scope: unref(scope),
				"project-name": __props.projectName
			}, null, 8, [
				"open",
				"node-type",
				"scope",
				"project-name"
			])) : (openBlock(), createBlock(CredentialTypeAccessDialog_default, {
				key: 1,
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				"credential-type": __props.name,
				scope: unref(scope),
				"project-name": __props.projectName
			}, null, 8, [
				"open",
				"credential-type",
				"scope",
				"project-name"
			]));
		};
	}
});
// ../../modules/type-availability-policies/frontend/src/policy-access/useTypeAccessScope.ts
/**
* The access dialogs' view of a policy page, made from the rows of its tabs. A dialog changes
* access as the table does, so it reviews, saves and reports a change in the same way.
*/
function useTypeAccessScope(accessByKind, source, state) {
	const { manageableKinds } = usePolicyAdminAccess();
	const rowOf = (kind, name) => accessByKind[kind].rowOf(name);
	const shownRowOf = (kind, name) => state.isCurrent(kind) || state.pendingAccess[kind].pending.has(name) ? rowOf(kind, name) : void 0;
	return {
		accessOf: (kind, name) => shownRowOf(kind, name)?.access,
		setByOf: (kind, name) => shownRowOf(kind, name)?.setBy,
		isLocked: (kind, name) => state.isCurrent(kind) && rowOf(kind, name)?.editable === false,
		optionsOf: (kind, name) => rowOf(kind, name)?.options ?? PROJECT_ACCESS_OPTIONS,
		isChecking: (kind, name) => rowOf(kind, name)?.checking ?? false,
		canManage: (kind) => manageableKinds.value.includes(kind),
		setAccess: async (kind, name, action, label) => await accessByKind[kind].changeAccess(name, action, label),
		...source
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/restrict-review/RestrictReviewDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var RestrictReviewDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RestrictReviewDialog",
	props: {
		scope: {},
		projectName: {},
		stacked: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const review = useRestrictReviewStore();
		const RESTRICT_DESCRIPTION_KEY = {
			instance: {
				node: {
					known: "typeAvailabilityPolicies.restrictReview.description.node",
					unknown: "typeAvailabilityPolicies.restrictReview.descriptionUsageUnknown.node"
				},
				credential: {
					known: "typeAvailabilityPolicies.restrictReview.description.credential",
					unknown: "typeAvailabilityPolicies.restrictReview.descriptionUsageUnknown.credential"
				}
			},
			project: {
				node: {
					known: "typeAvailabilityPolicies.restrictReview.project.description.node",
					unknown: "typeAvailabilityPolicies.restrictReview.project.descriptionUsageUnknown.node"
				},
				credential: {
					known: "typeAvailabilityPolicies.restrictReview.project.description.credential",
					unknown: "typeAvailabilityPolicies.restrictReview.project.descriptionUsageUnknown.credential"
				}
			}
		};
		const DELEGATE_DESCRIPTION_KEY = {
			node: {
				known: "typeAvailabilityPolicies.restrictReview.delegate.description.node",
				unknown: "typeAvailabilityPolicies.restrictReview.delegate.descriptionUsageUnknown.node"
			},
			credential: {
				known: "typeAvailabilityPolicies.restrictReview.delegate.description.credential",
				unknown: "typeAvailabilityPolicies.restrictReview.delegate.descriptionUsageUnknown.credential"
			}
		};
		const PROJECT_BULK_TITLE_KEY = {
			node: "typeAvailabilityPolicies.restrictReview.project.bulk.title.node",
			credential: "typeAvailabilityPolicies.restrictReview.project.bulk.title.credential"
		};
		const CONSEQUENCE_KEY = {
			instance: "typeAvailabilityPolicies.restrictReview.consequence",
			project: "typeAvailabilityPolicies.restrictReview.project.consequence"
		};
		const REVIEW_KEY = {
			deny: {
				title: "typeAvailabilityPolicies.restrictReview.title",
				bulkTitle: {
					node: "typeAvailabilityPolicies.restrictReview.bulk.title.node",
					credential: "typeAvailabilityPolicies.restrictReview.bulk.title.credential"
				},
				bulkDescription: {
					node: "typeAvailabilityPolicies.restrictReview.bulk.description.node",
					credential: "typeAvailabilityPolicies.restrictReview.bulk.description.credential"
				},
				confirm: "typeAvailabilityPolicies.restrictReview.confirm",
				bulkConfirm: "typeAvailabilityPolicies.restrictReview.bulk.confirm"
			},
			delegate: {
				title: "typeAvailabilityPolicies.restrictReview.delegate.title",
				bulkTitle: {
					node: "typeAvailabilityPolicies.restrictReview.delegate.bulk.title.node",
					credential: "typeAvailabilityPolicies.restrictReview.delegate.bulk.title.credential"
				},
				bulkDescription: {
					node: "typeAvailabilityPolicies.restrictReview.delegate.bulk.description.node",
					credential: "typeAvailabilityPolicies.restrictReview.delegate.bulk.description.credential"
				},
				confirm: "typeAvailabilityPolicies.restrictReview.delegate.confirm",
				bulkConfirm: "typeAvailabilityPolicies.restrictReview.delegate.bulk.confirm"
			}
		};
		const descriptionKeys = (access, kind) => access === "delegate" ? DELEGATE_DESCRIPTION_KEY[kind] : RESTRICT_DESCRIPTION_KEY[__props.scope][kind];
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
		/**
		* One line for each type of a bulk review. The counts are not added together: the usage counts the
		* distinct workflows of each type, so a sum would count a workflow that uses several of them twice.
		*/
		const bulkItemLines = (items) => items.map(({ label, usage }) => usage ? i18n.baseText("typeAvailabilityPolicies.restrictReview.bulk.item", { interpolate: {
			name: label,
			uses: usesText(usage),
			active: activeText(usage)
		} }) : i18n.baseText("typeAvailabilityPolicies.restrictReview.bulk.itemUsageUnknown", { interpolate: { name: label } }));
		function projectBulkDescription(total, known) {
			if (known === total) return i18n.baseText("typeAvailabilityPolicies.restrictReview.project.bulk.description.all", { adjustToNumber: total });
			if (known === 0) return i18n.baseText("typeAvailabilityPolicies.restrictReview.project.bulk.description.unknown", { adjustToNumber: total });
			return i18n.baseText("typeAvailabilityPolicies.restrictReview.project.bulk.description.some", {
				adjustToNumber: known,
				interpolate: { affected: String(known) }
			});
		}
		/**
		* The review of a bulk restriction on a project page, with the counts of this project only.
		* `known` is how many of the selected types have counts that loaded.
		*/
		function projectBulkContent(bulk, known) {
			return {
				bulk: true,
				title: i18n.baseText(PROJECT_BULK_TITLE_KEY[bulk.kind], {
					adjustToNumber: bulk.total,
					interpolate: {
						count: String(bulk.total),
						project: __props.projectName ?? ""
					}
				}),
				description: projectBulkDescription(bulk.total, known),
				lines: known === 0 ? [] : bulkItemLines(bulk.items),
				actionLabel: i18n.baseText("typeAvailabilityPolicies.restrictReview.confirm")
			};
		}
		/**
		* The review of a bulk change on the instance page. A type whose counts did not load gets its
		* own line, but it does not count as `used`.
		*/
		function instanceBulkContent(bulk, used) {
			return {
				bulk: true,
				title: i18n.baseText(REVIEW_KEY[bulk.access].bulkTitle[bulk.kind], {
					adjustToNumber: bulk.total,
					interpolate: { count: String(bulk.total) }
				}),
				description: i18n.baseText(REVIEW_KEY[bulk.access].bulkDescription[bulk.kind], {
					adjustToNumber: used,
					interpolate: {
						affected: String(used),
						total: String(bulk.total)
					}
				}),
				lines: bulkItemLines(bulk.items),
				actionLabel: i18n.baseText(REVIEW_KEY[bulk.access].bulkConfirm, { interpolate: { count: String(bulk.total) } })
			};
		}
		/** What the open review shows, or `null` when no review is open. */
		const content = computed(() => {
			const bulk = review.bulkRequest;
			if (bulk) {
				const known = bulk.items.filter(({ usage }) => usage !== null).length;
				return __props.scope === "project" ? projectBulkContent(bulk, known) : instanceBulkContent(bulk, known);
			}
			const single = review.request;
			if (!single) return null;
			return {
				bulk: false,
				title: i18n.baseText(REVIEW_KEY[single.access].title, { interpolate: { name: single.label } }),
				description: i18n.baseText(descriptionKeys(single.access, single.kind)[single.usage ? "known" : "unknown"]),
				lines: single.usage ? [usesText(single.usage), activeText(single.usage)] : [],
				actionLabel: i18n.baseText(REVIEW_KEY[single.access].confirm)
			};
		});
		function answer(confirmed) {
			const request = review.request;
			if (request) telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_REVIEWED_TYPE_RESTRICTION, {
				kind: TELEMETRY_POLICY_KIND[request.kind],
				scope: __props.scope,
				type_name: request.name,
				access: request.access,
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
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(CONSEQUENCE_KEY[__props.scope])), 1)]),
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
// ../../modules/type-availability-policies/frontend/src/policy-access/useTypeAccessDetails.ts
init_runtime_core_esm_bundler();
/**
* The tab and the open access dialog of a policy page. Both live in the query, as
* `?tab=<kind>&details=<type name>`, so a link can open them.
*/
function useTypeAccessDetails({ typeAccess, returnFocus, telemetryScope }) {
	const telemetry = useTelemetry();
	const route = useRoute();
	const router = useRouter();
	const { manageableKinds } = usePolicyAdminAccess();
	const restrictReview = useRestrictReviewStore();
	function queryWithoutDetails() {
		const { details: _closed, ...query } = route.query;
		return query;
	}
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
	let detailsOpenedFromTable;
	function openDetails(name) {
		detailsOpenedFromTable = name;
		router.replace({ query: {
			...route.query,
			tab: activeTab.value,
			details: name
		} });
	}
	let closedType;
	function closeDetails() {
		closedType = details.value?.name;
		router.replace({ query: queryWithoutDetails() });
	}
	function onDialogCloseAutoFocus(event) {
		event.preventDefault();
		returnFocus(closedType);
	}
	const accessBeforeVisit = { ...typeAccess };
	const readThisVisit = (kind) => typeAccess[kind] !== accessBeforeVisit[kind] ? typeAccess[kind] : null;
	const detailsTypeUnknown = computed(() => {
		if (!details.value) return false;
		const access = readThisVisit(details.value.kind);
		return !!access && !access.types.has(details.value.name);
	});
	let trackedDetails;
	watch(() => {
		if (!details.value) return void 0;
		const { kind, name } = details.value;
		return {
			kind,
			name,
			entry: readThisVisit(kind)?.types.get(name)
		};
	}, (opened) => {
		if (!opened) {
			trackedDetails = void 0;
			detailsOpenedFromTable = void 0;
			return;
		}
		const key = `${opened.kind}:${opened.name}`;
		if (key === trackedDetails || !opened.entry) return;
		trackedDetails = key;
		telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_OPENED_TYPE_ACCESS_DIALOG, {
			kind: TELEMETRY_POLICY_KIND[opened.kind],
			type_name: opened.name,
			source: detailsOpenedFromTable === opened.name ? "table" : "link",
			current_access: opened.entry.access,
			...telemetryScope()
		});
		detailsOpenedFromTable = void 0;
	}, { immediate: true });
	watch(detailsTypeUnknown, (unknown) => {
		if (unknown) closeDetails();
	}, { immediate: true });
	watch(() => details.value && `${details.value.kind}:${details.value.name}`, (next, previous) => {
		if (previous && next !== previous) restrictReview.cancelAll();
	});
	return {
		activeTab,
		details,
		openDetails,
		closeDetails,
		onDialogCloseAutoFocus
	};
}
export { toTypeAccessSnapshot as _, catalogNodeIcon as a, useBulkSelection as c, INSTANCE_ACCESS_OPTIONS as d, OPT_IN_ACCESS_OPTIONS as f, useTypeUsage as g, loadMissingUsage as h, TypeAccessDialog_default as i, useTypeAccessChanges as l, usePolicyAccess as m, RestrictReviewDialog_default as n, catalogNodeOf as o, PROJECT_ACCESS_OPTIONS as p, useTypeAccessScope as r, TypeAccessTable_default as s, useTypeAccessDetails as t, useRestrictReviewStore as u, usePolicyAccessState as v };
