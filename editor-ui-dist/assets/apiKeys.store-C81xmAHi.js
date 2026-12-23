import { Af as openBlock, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, nf as computed, op as ref, vo as defineStore } from "./vendor-DVQduz7e.js";
import { GO as rotateApiKey, HO as deleteApiKey, KO as updateApiKey, ND as useRootStore, UO as getApiKeyScopes, VO as createApiKey, WO as getApiKeys, rI as STORES, xz as useI18n, yI as AlertDialog_default } from "./app-B14ub3uy.js";
// ../../modules/api-keys/frontend/src/apiKeys.utils.ts
/** Full name when any part is set, otherwise the email. */
function getApiKeyOwnerDisplayName(owner) {
	return [owner.firstName, owner.lastName].filter(Boolean).join(" ").trim() || owner.email || "";
}
function isApiKeyExpired(apiKey) {
	return apiKey.expiresAt !== null && apiKey.expiresAt <= Math.floor(Date.now() / 1e3);
}
// ../../modules/api-keys/frontend/src/components/RevokeApiKeyConfirmModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/api-keys/frontend/src/components/RevokeApiKeyConfirmModal.vue
var RevokeApiKeyConfirmModal_default = /* @__PURE__ */ defineComponent({
	__name: "RevokeApiKeyConfirmModal",
	props: {
		apiKey: {},
		open: { type: Boolean },
		loading: { type: Boolean },
		revokingForOther: { type: Boolean }
	},
	emits: [
		"update:open",
		"confirm",
		"cancel"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const title = computed(() => props.apiKey ? i18n.baseText("settings.api.revoke.title", { interpolate: { label: props.apiKey.label } }) : "");
		const description = computed(() => {
			if (!props.apiKey) return "";
			if (props.revokingForOther) {
				const owner = props.apiKey.owner;
				const ownerName = owner ? getApiKeyOwnerDisplayName(owner) : "";
				return i18n.baseText("settings.api.revoke.description.other", { interpolate: { ownerName } });
			}
			return i18n.baseText("settings.api.revoke.description.own");
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(AlertDialog_default), {
				open: __props.open,
				title: title.value,
				description: description.value,
				"action-label": unref(i18n).baseText("settings.api.revoke.button"),
				"cancel-label": unref(i18n).baseText("generic.cancel"),
				"action-variant": "destructive",
				loading: __props.loading,
				size: "medium",
				"data-test-id": "api-key-revoke-confirm",
				onAction: _cache[0] || (_cache[0] = ($event) => emit("confirm")),
				onCancel: _cache[1] || (_cache[1] = ($event) => emit("cancel")),
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => emit("update:open", $event))
			}, null, 8, [
				"open",
				"title",
				"description",
				"action-label",
				"cancel-label",
				"loading"
			]);
		};
	}
});
// ../../modules/api-keys/frontend/src/apiKeys.store.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var DEFAULT_PAGE_SIZE = 10;
var initialTableOptions = () => ({
	page: 0,
	itemsPerPage: DEFAULT_PAGE_SIZE,
	sortBy: []
});
var useApiKeysStore = defineStore(STORES.API_KEYS, () => {
	const apiKeys = ref([]);
	const ownership = ref("mine");
	const labelFilter = ref("");
	const ownerIds = ref(null);
	const owners = ref([]);
	const mineCount = ref(0);
	const allCount = ref(0);
	const totalMineCount = ref(0);
	const totalAllCount = ref(0);
	const tableOptions = ref(initialTableOptions());
	const availableScopes = ref([]);
	const apiKeysCount = computed(() => ownership.value === "mine" ? mineCount.value : allCount.value);
	const totalCountForOwnership = computed(() => ownership.value === "mine" ? totalMineCount.value : totalAllCount.value);
	const hasAnyKeys = computed(() => totalAllCount.value > 0);
	const rootStore = useRootStore();
	const apiKeysById = computed(() => {
		return apiKeys.value.reduce((acc, apiKey) => {
			acc[apiKey.id] = apiKey;
			return acc;
		}, {});
	});
	const getApiKeyAvailableScopes = async () => {
		availableScopes.value = await getApiKeyScopes(rootStore.restApiContext);
		return availableScopes.value;
	};
	const fetchApiKeys = async () => {
		const opts = tableOptions.value;
		const [sort] = opts.sortBy;
		const sortBy = sort ? `${sort.id}:${sort.desc ? "desc" : "asc"}` : void 0;
		const trimmed = labelFilter.value.trim();
		const response = await getApiKeys(rootStore.restApiContext, {
			take: opts.itemsPerPage,
			skip: Math.max(0, opts.page) * opts.itemsPerPage,
			ownership: ownership.value,
			...trimmed ? { label: trimmed } : {},
			...ownerIds.value?.length ? { ownerIds: ownerIds.value } : {},
			...sortBy ? { sortBy } : {}
		});
		apiKeys.value = response.items;
		owners.value = response.owners;
		mineCount.value = response.counts.mine;
		allCount.value = response.counts.all;
		totalMineCount.value = response.totals.mine;
		totalAllCount.value = response.totals.all;
		return response;
	};
	const setOwnership = async (newOwnership) => {
		if (ownership.value === newOwnership) return;
		ownership.value = newOwnership;
		ownerIds.value = null;
		tableOptions.value.page = 0;
		await fetchApiKeys();
	};
	const setOwnerFilter = async (selected) => {
		const next = selected.length === owners.value.length ? null : selected;
		const current = ownerIds.value;
		if (current === null && next === null || Array.isArray(current) && Array.isArray(next) && current.length === next.length && next.every((id) => current.includes(id))) return;
		ownerIds.value = next;
		tableOptions.value.page = 0;
		await fetchApiKeys();
	};
	const setLabelFilter = async (newFilter) => {
		if (labelFilter.value === newFilter) return;
		labelFilter.value = newFilter;
		tableOptions.value.page = 0;
		await fetchApiKeys();
	};
	const applyTableOptions = async () => {
		await fetchApiKeys();
	};
	const createApiKey$1 = async (payload) => {
		const newApiKey = await createApiKey(rootStore.restApiContext, payload);
		labelFilter.value = "";
		tableOptions.value.page = 0;
		await fetchApiKeys();
		return newApiKey;
	};
	const deleteApiKey$1 = async (id) => {
		await deleteApiKey(rootStore.restApiContext, id);
		const remaining = apiKeysCount.value - 1;
		const lastPage = Math.max(0, Math.ceil(remaining / tableOptions.value.itemsPerPage) - 1);
		if (tableOptions.value.page > lastPage) tableOptions.value.page = lastPage;
		await fetchApiKeys();
	};
	const updateApiKey$1 = async (id, payload) => {
		await updateApiKey(rootStore.restApiContext, id, payload);
		await fetchApiKeys();
	};
	const rotateApiKey$1 = async (id) => {
		const rotatedApiKey = await rotateApiKey(rootStore.restApiContext, id);
		await fetchApiKeys();
		return rotatedApiKey;
	};
	const $reset = () => {
		apiKeys.value = [];
		ownership.value = "mine";
		labelFilter.value = "";
		ownerIds.value = null;
		owners.value = [];
		mineCount.value = 0;
		allCount.value = 0;
		totalMineCount.value = 0;
		totalAllCount.value = 0;
		tableOptions.value = initialTableOptions();
	};
	return {
		fetchApiKeys,
		setOwnership,
		setLabelFilter,
		setOwnerFilter,
		applyTableOptions,
		createApiKey: createApiKey$1,
		deleteApiKey: deleteApiKey$1,
		updateApiKey: updateApiKey$1,
		rotateApiKey: rotateApiKey$1,
		getApiKeyAvailableScopes,
		apiKeysById,
		apiKeys,
		apiKeysCount,
		totalCountForOwnership,
		ownership,
		labelFilter,
		ownerIds,
		owners,
		mineCount,
		allCount,
		totalMineCount,
		totalAllCount,
		hasAnyKeys,
		tableOptions,
		availableScopes,
		$reset
	};
});
export { isApiKeyExpired as i, RevokeApiKeyConfirmModal_default as n, getApiKeyOwnerDisplayName as r, useApiKeysStore as t };
