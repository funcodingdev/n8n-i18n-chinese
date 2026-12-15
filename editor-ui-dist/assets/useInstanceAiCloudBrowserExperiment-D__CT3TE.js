import { Jd as init_runtime_core_esm_bundler, Nd as computed } from "./vendor-BmMVt6si.js";
import { Fw as INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT, kx as usePostHog } from "./app-l3tm443v.js";
// src/experiments/instanceAiCloudBrowser/useInstanceAiCloudBrowserExperiment.ts
init_runtime_core_esm_bundler();
function useInstanceAiCloudBrowserExperiment() {
	const posthog = usePostHog();
	return { isEnabled: computed(() => posthog.isFeatureEnabled(INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT.name)) };
}
export { useInstanceAiCloudBrowserExperiment as t };
