import { _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
import { t as useUsageStore } from "./usage.store-D192buEn.js";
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
