import { $f as ref, Gf as init_reactivity_esm_bundler, Qf as readonly, Yd as computed, np as shallowRef, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { jg as useCredentialsStore } from "./app-CZfoQdN6.js";
// src/features/credentials/composables/useCredentialTypesLoad.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Starts or joins the shared credential types load, and reports its state.
*
* Startup does not wait for the credential types. Use this composable in each place that needs
* them. The store shares one request between callers, so this never sends a second request.
* It uses no lifecycle hooks, so it also works inside other composables.
*/
function useCredentialTypesLoad() {
	const credentialsStore = useCredentialsStore();
	const isSettled = ref(false);
	const error = shallowRef();
	const load = (async () => {
		await credentialsStore.fetchCredentialTypes(false);
	})();
	const settled = load.then(() => {
		isSettled.value = true;
	}, (loadError) => {
		error.value = loadError;
		isSettled.value = true;
	});
	/** The store holds the credential types. */
	const isLoaded = computed(() => credentialsStore.allCredentialTypes.length > 0);
	return {
		isLoaded,
		isLoading: computed(() => !isLoaded.value && !isSettled.value),
		/** The error of the load that this instance joined, or `undefined`. */
		error: readonly(error),
		/** Resolves when the load succeeds. Rejects with the load error. */
		whenLoaded: async () => await load,
		/** Resolves when the load ends, also when it fails. Never rejects. */
		whenSettled: async () => await settled
	};
}
export { useCredentialTypesLoad as t };
