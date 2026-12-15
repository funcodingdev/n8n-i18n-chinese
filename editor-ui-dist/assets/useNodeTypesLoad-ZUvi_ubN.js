import { Bf as shallowRef, If as readonly, Jd as init_runtime_core_esm_bundler, Lf as ref, Nd as computed, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
import { Yp as useNodeTypesStore } from "./app-l3tm443v.js";
// src/app/composables/useNodeTypesLoad.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Starts or joins the shared node types load, and reports its state.
*
* Startup does not wait for the node types. Use this composable in each place that needs them.
* The store shares one request between callers, so this never sends a second request.
* It uses no lifecycle hooks, so it also works inside other composables.
*/
function useNodeTypesLoad() {
	const nodeTypesStore = useNodeTypesStore();
	const isSettled = ref(false);
	const error = shallowRef();
	const load = (async () => {
		await nodeTypesStore.loadNodeTypesIfNotLoaded();
	})();
	const settled = load.then(() => {
		isSettled.value = true;
	}, (loadError) => {
		error.value = loadError;
		isSettled.value = true;
	});
	/** The store holds the node types. */
	const isLoaded = computed(() => nodeTypesStore.hasNodeTypes);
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
export { useNodeTypesLoad as t };
