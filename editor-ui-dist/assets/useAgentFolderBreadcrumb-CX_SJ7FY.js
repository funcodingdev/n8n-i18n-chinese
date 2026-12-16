import { $f as ref, Gf as init_reactivity_esm_bundler, Lf as watch, Ro as useRouter, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { Cu as getFolderPath, GE as useRootStore, WE as useSettingsStore, zv as PROJECT_AGENTS } from "./app-CZfoQdN6.js";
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
