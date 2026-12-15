import { Bh as useWorkflowsListStore, DN as STORES, Dg as setWorkflowSharedWith, FT as useSettingsStore, IT as useRootStore, PI as i18n, fg as splitName, iT as EnterpriseEditionFeature } from "./app-l3tm443v.js";
import { Jd as init_runtime_core_esm_bundler, Nd as computed, eo as defineStore } from "./vendor-BmMVt6si.js";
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
