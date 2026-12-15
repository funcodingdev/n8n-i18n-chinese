import { IT as useRootStore, mh as fetchProjectPolicies } from "./app-l3tm443v.js";
import { Bf as shallowRef, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
// ../../modules/type-availability-policies/frontend/src/composables/useProjectPolicies.ts
init_reactivity_esm_bundler();
/** `projects` stays `null` until a read succeeds. */
function useProjectPolicies() {
	const rootStore = useRootStore();
	const projects = shallowRef(null);
	let latestLoad = 0;
	async function load() {
		const thisLoad = ++latestLoad;
		try {
			const { projects: list } = await fetchProjectPolicies(rootStore.restApiContext);
			if (thisLoad === latestLoad) projects.value = list;
		} catch {}
	}
	return {
		projects,
		load
	};
}
export { useProjectPolicies as t };
