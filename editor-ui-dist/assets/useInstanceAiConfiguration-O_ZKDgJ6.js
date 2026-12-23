import { _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
import { Ya as useInstanceAiSettingsStore, gj as deriveInstanceAiSetupState } from "./app-B14ub3uy.js";
// src/features/ai/instanceAi/instanceAiConfiguration.ts
var SEARCH_STATE_BY_SOURCE = {
	ui: "set",
	env: "env",
	disabled: "disabled",
	none: "notset"
};
function deriveInstanceAiConfiguration(settings, modelCredentials, serviceCredentials) {
	const state = settings ? deriveInstanceAiSetupState(settings) : null;
	const modelCredential = modelCredentials.find((credential) => credential.id === settings?.modelCredentialId);
	const searchCredential = serviceCredentials.find((credential) => credential.id === settings?.searchCredentialId);
	const modelConfigured = state !== null && state.modelSource !== "none";
	const sandboxConfigured = state !== null && state.sandboxSource !== "none";
	const searchState = state ? SEARCH_STATE_BY_SOURCE[state.webSearchSource] : "notset";
	return {
		modelCredential,
		modelConfigured,
		sandboxCredentialId: state?.sandboxCredentialId ?? null,
		sandboxConfigured,
		searchCredential,
		searchState,
		setupCompleted: state?.setupCompleted ?? false,
		hasSetupProgress: modelConfigured || sandboxConfigured || searchState !== "notset"
	};
}
// src/features/ai/instanceAi/composables/useInstanceAiConfiguration.ts
init_runtime_core_esm_bundler();
function useInstanceAiConfiguration() {
	const store = useInstanceAiSettingsStore();
	const configuration = computed(() => deriveInstanceAiConfiguration(store.settings, store.instanceModelCredentials, store.serviceCredentials));
	return {
		modelCredential: computed(() => configuration.value.modelCredential),
		modelConfigured: computed(() => configuration.value.modelConfigured),
		sandboxCredentialId: computed(() => configuration.value.sandboxCredentialId),
		sandboxConfigured: computed(() => configuration.value.sandboxConfigured),
		searchCredential: computed(() => configuration.value.searchCredential),
		searchState: computed(() => configuration.value.searchState),
		setupCompleted: computed(() => configuration.value.setupCompleted),
		hasSetupProgress: computed(() => configuration.value.hasSetupProgress)
	};
}
export { useInstanceAiConfiguration as t };
