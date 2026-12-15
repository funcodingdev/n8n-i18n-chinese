import { Ff as reactive, Jd as init_runtime_core_esm_bundler, Lf as ref, Nd as computed, if as onMounted, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
import { IT as useRootStore, NT as useUsersStore, iN as getResourcePermissions, kO as promotionProviderTypeCapabilities, zr as getErrorMessage } from "./app-l3tm443v.js";
import { l as getPromotionSettings } from "./promotions.api-hI1Imskr.js";
import { n as connectPromotionCheckout } from "./promotionsSettings.api-fmepAnlq.js";
// ../../modules/promotions/frontend/src/promotionsSettings.utils.ts
var promotionProviderIcon = {
	git: "git-branch",
	gitlab: "gitlab"
};
var promotionDirectionIcon = {
	apply: "arrow-down",
	promote: "arrow-up"
};
var promotionEnvironmentBranch = (environment) => environment.direction === "apply" ? environment.settings.branchName : environment.settings.baseBranchName;
var promotionEnvironmentDirectionFields = (direction, branch, createBranchOnPromotion) => direction === "apply" ? {
	direction,
	settings: {
		schemaVersion: 1,
		branchName: branch
	}
} : {
	direction,
	settings: {
		schemaVersion: 1,
		baseBranchName: branch,
		createBranchOnPromotion
	}
};
var isSamePromotionHostUrl = (current, next) => {
	try {
		return new URL(current).href.replace(/\/$/, "") === new URL(next).href.replace(/\/$/, "");
	} catch {
		return false;
	}
};
var emptyProviderForm = (type = "git") => ({
	name: "",
	type,
	baseUrl: "",
	authType: promotionProviderTypeCapabilities[type].authTypes[0],
	keyType: "ed25519",
	username: "",
	password: "",
	regenerateKey: false
});
var providerFormFrom = (provider) => ({
	...emptyProviderForm(),
	name: provider.name,
	type: provider.type,
	baseUrl: "baseUrl" in provider.config ? provider.config.baseUrl : "",
	authType: provider.authType,
	keyType: "keyType" in provider.config ? provider.config.keyType : "ed25519"
});
var buildProviderCreatePayload = (form) => ({
	name: form.name.trim(),
	type: form.type,
	...promotionProviderTypeCapabilities[form.type].hasHostApi && { config: {
		schemaVersion: 1,
		baseUrl: form.baseUrl.trim()
	} },
	auth: form.authType === "ssh-key" ? {
		authType: "ssh-key",
		keyType: form.keyType
	} : {
		authType: "token",
		...form.type === "git" && { username: form.username.trim() },
		password: form.password
	}
});
/** If credentials are absent, the API keeps them. SSH rotation keeps the key type. */
var buildProviderUpdatePayload = (form, current) => {
	const payload = {};
	const name = form.name.trim();
	if (name !== current.name) payload.name = name;
	if ("baseUrl" in current.config && !isSamePromotionHostUrl(current.config.baseUrl, form.baseUrl)) payload.config = {
		schemaVersion: 1,
		baseUrl: form.baseUrl.trim()
	};
	const username = form.username.trim();
	if (form.authType === "ssh-key" && form.regenerateKey) payload.auth = { authType: "ssh-key" };
	else if (form.authType === "token" && form.password && (current.type !== "git" || username)) payload.auth = {
		authType: "token",
		...current.type === "git" && { username },
		password: form.password
	};
	return payload;
};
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
export { emptyProviderForm as a, promotionEnvironmentBranch as c, providerFormFrom as d, buildProviderUpdatePayload as i, promotionEnvironmentDirectionFields as l, usePromotionCheckout as n, isSamePromotionHostUrl as o, buildProviderCreatePayload as r, promotionDirectionIcon as s, usePromotionRequireApproval as t, promotionProviderIcon as u };
