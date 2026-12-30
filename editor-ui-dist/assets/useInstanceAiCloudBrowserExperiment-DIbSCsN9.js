import { _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-tN6vJpuL.js";
import { SC as usePostHog, jE as INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT } from "./app-Y61qQMgZ.js";
// src/experiments/instanceAiCloudBrowser/useInstanceAiCloudBrowserExperiment.ts
init_runtime_core_esm_bundler();
function useInstanceAiCloudBrowserExperiment() {
	const posthog = usePostHog();
	return { isEnabled: computed(() => posthog.isFeatureEnabled(INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT.name)) };
}
export { useInstanceAiCloudBrowserExperiment as t };
