import { GE as useRootStore, sg as fetchProjectPolicies } from "./app-CZfoQdN6.js";
import { Gf as init_reactivity_esm_bundler, np as shallowRef } from "./vendor-CJkLxfgM.js";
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
