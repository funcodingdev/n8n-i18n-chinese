import { Lg as fetchProjectPolicies, ND as useRootStore } from "./app-f9PnIkQ4.js";
import { Qf as init_reactivity_esm_bundler, lp as shallowRef } from "./vendor-DVQduz7e.js";
// ../../modules/type-availability-policies/frontend/src/composables/useProjectPolicies.ts
init_reactivity_esm_bundler();
/**
* `projects` stays `null` until a read succeeds. `load` returns `false` when the latest read failed.
* A read that a newer one replaced never reports a failure: the newer read decides.
*/
function useProjectPolicies() {
	const rootStore = useRootStore();
	const projects = shallowRef(null);
	const instance = shallowRef(null);
	let latestLoad = 0;
	async function load() {
		const thisLoad = ++latestLoad;
		try {
			const response = await fetchProjectPolicies(rootStore.restApiContext);
			if (thisLoad === latestLoad) {
				projects.value = response.projects;
				instance.value = response.instance;
			}
			return true;
		} catch {
			return thisLoad !== latestLoad;
		}
	}
	return {
		projects,
		instance,
		load
	};
}
export { useProjectPolicies as t };
