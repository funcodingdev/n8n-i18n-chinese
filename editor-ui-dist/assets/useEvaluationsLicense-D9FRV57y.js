import { Jd as init_runtime_core_esm_bundler, Nd as computed } from "./vendor-BmMVt6si.js";
import { t as useUsageStore } from "./usage.store-5HJnUmi3.js";
// src/features/ai/evaluation.ee/composables/useEvaluationsLicense.ts
init_runtime_core_esm_bundler();
var licensePromise = null;
function useEvaluationsLicense() {
	const usageStore = useUsageStore();
	const isLicensed = computed(() => usageStore.workflowsWithEvaluationsLimit !== 0);
	const isResolved = computed(() => usageStore.hasLoadedLicense);
	async function ensureLicenseLoaded() {
		if (!licensePromise) licensePromise = usageStore.getLicenseInfo().catch(() => {
			licensePromise = null;
		});
		await licensePromise;
	}
	return {
		isLicensed,
		isResolved,
		ensureLicenseLoaded
	};
}
export { useEvaluationsLicense as t };
