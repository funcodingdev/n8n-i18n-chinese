import { $f as ref, Gf as init_reactivity_esm_bundler, Yd as computed, Zf as reactive, bf as onMounted, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, HE as useUsersStore, Kr as getErrorMessage, dP as getResourcePermissions } from "./app-CZfoQdN6.js";
import { l as getPromotionSettings } from "./promotions.api-3oQfYwj9.js";
import { n as connectPromotionCheckout } from "./promotionsSettings.api-D3eOxyZk.js";
// ../../modules/promotions/frontend/src/composables/usePromotionCheckout.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** The API does not store connect errors, so they live until the page reloads. */
var connectErrors = reactive(/* @__PURE__ */ new Map());
function usePromotionCheckout() {
	const rootStore = useRootStore();
	const usersStore = useUsersStore();
	const permissions = computed(() => getResourcePermissions(usersStore.currentUser?.globalScopes).promotions);
	const canConnect = computed(() => !!permissions.value.manageEnvironments);
	async function connect(environmentId) {
		try {
			await connectPromotionCheckout(rootStore.publicApiContext, environmentId);
			connectErrors.delete(environmentId);
			return true;
		} catch (error) {
			connectErrors.set(environmentId, getErrorMessage(error));
			return false;
		}
	}
	return {
		connectErrors,
		permissions,
		canConnect,
		connect
	};
}
// ../../modules/promotions/frontend/src/composables/usePromotionRequireApproval.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Whether the "Require approval" instance setting sends every promote to a new branch.
* Undefined until the setting loads, and after a failed load, so the page never guesses.
*/
function usePromotionRequireApproval() {
	const rootStore = useRootStore();
	const isAlwaysRequired = ref();
	onMounted(async () => {
		try {
			const settings = await getPromotionSettings(rootStore.publicApiContext);
			isAlwaysRequired.value = settings.requireApproval === "alwaysRequired";
		} catch {}
	});
	return { isAlwaysRequired };
}
export { usePromotionCheckout as n, usePromotionRequireApproval as t };
