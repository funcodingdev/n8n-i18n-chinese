import { Df as onMounted, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ip as reactive, nf as computed, op as ref } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, MA as toPromotionReviewPolicy, ND as useRootStore, UM as getResourcePermissions, mr as getErrorMessage } from "./app-B14ub3uy.js";
import { l as getPromotionSettings } from "./promotions.api-LuT6Apcw.js";
import { n as connectPromotionCheckout } from "./promotionsSettings.api-Bq6hN8dQ.js";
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
// ../../modules/promotions/frontend/src/composables/usePromotionReviewPolicy.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The instance review policy that the server applies on every promote. Undefined until the
* settings load, and after a failed load, so the page never guesses.
*/
function usePromotionReviewPolicy() {
	const rootStore = useRootStore();
	const policy = ref();
	const projectEnvironments = ref();
	onMounted(async () => {
		try {
			const settings = await getPromotionSettings(rootStore.publicApiContext);
			policy.value = toPromotionReviewPolicy(settings);
			projectEnvironments.value = settings.projectEnvironments;
		} catch {}
	});
	return {
		isAlwaysRequired: computed(() => policy.value === void 0 ? void 0 : policy.value === "alwaysRequired"),
		isReviewsOff: computed(() => policy.value === void 0 ? void 0 : policy.value === "off"),
		isProjectEnvironmentsOn: computed(() => projectEnvironments.value)
	};
}
export { usePromotionCheckout as n, usePromotionReviewPolicy as t };
