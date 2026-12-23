import { Qf as init_reactivity_esm_bundler, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, op as ref } from "./vendor-DVQduz7e.js";
import { Gu as getFolderPath, MD as useSettingsStore, ND as useRootStore, Sy as PROJECT_AGENTS } from "./app-B14ub3uy.js";
// src/features/agents/composables/useAgentFolderBreadcrumb.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
function useAgentFolderBreadcrumb(projectId, parentFolderId) {
	const rootStore = useRootStore();
	const settingsStore = useSettingsStore();
	const router = useRouter();
	const items = ref([]);
	watch([projectId, parentFolderId], async ([project, folderId], _, onCleanup) => {
		let current = true;
		onCleanup(() => {
			current = false;
		});
		items.value = [];
		if (!project || !folderId || !settingsStore.isFoldersFeatureEnabled) return;
		try {
			const tree = await getFolderPath(rootStore.restApiContext, project, folderId);
			const path = [];
			let node = tree[0];
			while (node) {
				path.push({
					id: node.id,
					label: node.name,
					href: router.resolve({
						name: PROJECT_AGENTS,
						params: { projectId: project },
						query: { folderId: node.id }
					}).href
				});
				node = node.children[0];
			}
			if (current) items.value = path;
		} catch {}
	}, { immediate: true });
	return items;
}
export { useAgentFolderBreadcrumb as t };
