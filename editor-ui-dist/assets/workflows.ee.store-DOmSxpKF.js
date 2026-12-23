import { $E as EnterpriseEditionFeature, K_ as splitName, MD as useSettingsStore, ND as useRootStore, b_ as useWorkflowsListStore, bz as i18n, rI as STORES, sv as setWorkflowSharedWith } from "./app-B14ub3uy.js";
import { _f as init_runtime_core_esm_bundler, nf as computed, vo as defineStore } from "./vendor-DVQduz7e.js";
// src/app/stores/workflows.ee.store.ts
init_runtime_core_esm_bundler();
var useWorkflowsEEStore = defineStore(STORES.WORKFLOWS_EE, () => {
	const rootStore = useRootStore();
	const settingsStore = useSettingsStore();
	const workflowsListStore = useWorkflowsListStore();
	const getWorkflowOwnerName = computed(() => {
		return (workflowId, fallback = i18n.baseText("workflows.shareModal.info.sharee.fallback")) => {
			const workflow = workflowsListStore.getWorkflowById(workflowId);
			const { name, email } = splitName(workflow?.homeProject?.name ?? "");
			const trimmedName = name?.replace(/\s+/g, " ")?.trim();
			return trimmedName ? email ? `${trimmedName} (${email})` : trimmedName : email ?? fallback;
		};
	});
	const setWorkflowSharedWith$1 = (payload) => {
		workflowsListStore.updateWorkflowInCache(payload.workflowId, { sharedWithProjects: payload.sharedWithProjects });
	};
	const saveWorkflowSharedWith = async (payload) => {
		if (settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.Sharing]) {
			await setWorkflowSharedWith(rootStore.restApiContext, payload.workflowId, { shareWithIds: payload.sharedWithProjects.map((p) => p.id) });
			setWorkflowSharedWith$1(payload);
		}
	};
	return {
		getWorkflowOwnerName,
		setWorkflowSharedWith: setWorkflowSharedWith$1,
		saveWorkflowSharedWith
	};
});
export { useWorkflowsEEStore as t };
