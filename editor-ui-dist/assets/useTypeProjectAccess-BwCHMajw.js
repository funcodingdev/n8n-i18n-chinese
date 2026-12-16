import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { GE as useRootStore, dg as fetchTypeProjectAccess } from "./app-CZfoQdN6.js";
import { Gf as init_reactivity_esm_bundler, Lf as watch, Yd as computed, np as shallowRef, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
// ../../modules/type-availability-policies/frontend/src/policy-access/useTypeProjectAccess.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** The access of the picked type in every team project. `column` is `null` while no type is picked. */
function useTypeProjectAccess() {
	const rootStore = useRootStore();
	const reads = useLatestFetch();
	const picked = shallowRef(null);
	const result = shallowRef(null);
	const failed = shallowRef(false);
	async function refresh() {
		const type = picked.value;
		if (!type) {
			reads.invalidate();
			return;
		}
		const isLatest = reads.next();
		failed.value = false;
		try {
			const response = await fetchTypeProjectAccess(rootStore.restApiContext, type.kind, type.name);
			if (!isLatest()) return;
			result.value = response;
			failed.value = false;
		} catch {
			if (!isLatest()) return;
			result.value = null;
			failed.value = true;
		}
	}
	watch(picked, () => {
		result.value = null;
		failed.value = false;
		refresh();
	});
	return {
		picked,
		column: computed(() => {
			if (!picked.value) return null;
			const response = result.value;
			return {
				state: response ? "loaded" : failed.value ? "failed" : "loading",
				instance: response?.instance.access,
				projects: new Map(response?.projects.map((project) => [project.projectId, project]))
			};
		}),
		refresh
	};
}
export { useTypeProjectAccess as t };
