import { Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, nf as computed, op as ref, vo as defineStore } from "./vendor-DVQduz7e.js";
import { MD as useSettingsStore, ND as useRootStore, XO as makeRestApiRequest } from "./app-f9PnIkQ4.js";
// src/features/shared/knowledge/collections.api.ts
/** The collections of every project where the user can read agents, newest first. */
async function fetchCollections(context) {
	return await makeRestApiRequest(context, "GET", "/knowledge/collections");
}
/** The collections that the project owns, by name, in the shape of an agent's list with none used. */
async function fetchProjectCollections(context, projectId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections`);
}
async function createCollection(context, projectId, payload) {
	return await makeRestApiRequest(context, "POST", `/projects/${projectId}/knowledge/collections`, payload);
}
/** A field that is not in the payload keeps its current value. */
async function updateCollection(context, projectId, collectionId, payload) {
	return await makeRestApiRequest(context, "PATCH", `/projects/${projectId}/knowledge/collections/${collectionId}`, payload);
}
async function deleteCollection(context, projectId, collectionId) {
	return await makeRestApiRequest(context, "DELETE", `/projects/${projectId}/knowledge/collections/${collectionId}`);
}
async function getCollectionTransferPreview(context, projectId, collectionId, destinationProjectId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections/${collectionId}/transfer-preview`, { destinationProjectId });
}
async function transferCollection(context, projectId, collectionId, destinationProjectId) {
	return await makeRestApiRequest(context, "PUT", `/projects/${projectId}/knowledge/collections/${collectionId}/transfer`, { destinationProjectId });
}
async function getCollection(context, projectId, collectionId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections/${collectionId}`);
}
async function listCollectionFiles(context, projectId, collectionId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections/${collectionId}/files`);
}
async function uploadCollectionFiles(context, projectId, collectionId, files) {
	const formData = new FormData();
	for (const file of files) formData.append("files", file);
	return await makeRestApiRequest(context, "POST", `/projects/${projectId}/knowledge/collections/${collectionId}/files`, formData);
}
/** The new file gets a new id. */
async function replaceCollectionFile(context, projectId, collectionId, fileId, file) {
	const formData = new FormData();
	formData.append("files", file);
	return await makeRestApiRequest(context, "PUT", `/projects/${projectId}/knowledge/collections/${collectionId}/files/${fileId}`, formData);
}
async function getCollectionFileContent(context, projectId, collectionId, fileId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections/${collectionId}/files/${fileId}/content`);
}
async function deleteCollectionFile(context, projectId, collectionId, fileId) {
	await makeRestApiRequest(context, "DELETE", `/projects/${projectId}/knowledge/collections/${collectionId}/files/${fileId}`);
}
async function listCollectionAgents(context, projectId, collectionId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections/${collectionId}/agents`);
}
// src/features/shared/knowledge/collections.store.ts
init_reactivity_esm_bundler();
/** The knowledge collections in Settings > Context > Collections. */
var useCollectionsStore = defineStore("contextCollections", () => {
	const rootStore = useRootStore();
	const collections = ref([]);
	const count = ref(0);
	const loading = ref(false);
	let latestRead = 0;
	async function fetchCollections$1() {
		const read = ++latestRead;
		loading.value = true;
		try {
			const response = await fetchCollections(rootStore.restApiContext);
			if (read === latestRead) {
				collections.value = response.data;
				count.value = response.count;
			}
			return response;
		} catch (error) {
			if (read === latestRead) throw error;
			return;
		} finally {
			if (read === latestRead) loading.value = false;
		}
	}
	async function createCollection$1(projectId, payload) {
		return await createCollection(rootStore.restApiContext, projectId, payload);
	}
	async function updateCollection$1(projectId, collectionId, payload) {
		return await updateCollection(rootStore.restApiContext, projectId, collectionId, payload);
	}
	async function deleteCollection$1(projectId, collectionId) {
		await deleteCollection(rootStore.restApiContext, projectId, collectionId);
	}
	async function getMovePreview(projectId, collectionId, destinationProjectId) {
		return await getCollectionTransferPreview(rootStore.restApiContext, projectId, collectionId, destinationProjectId);
	}
	/** Puts the moved collection in the list in place, so its row shows the new project. */
	async function moveCollection(projectId, collectionId, destinationProjectId) {
		const moved = await transferCollection(rootStore.restApiContext, projectId, collectionId, destinationProjectId);
		collections.value = collections.value.map((collection) => collection.id === moved.id ? moved : collection);
		if (loading.value) fetchCollections$1().catch(() => {});
		return moved;
	}
	async function getCollection$1(projectId, collectionId) {
		return await getCollection(rootStore.restApiContext, projectId, collectionId);
	}
	async function listCollectionFiles$1(projectId, collectionId) {
		return await listCollectionFiles(rootStore.restApiContext, projectId, collectionId);
	}
	async function uploadCollectionFiles$1(projectId, collectionId, files) {
		return await uploadCollectionFiles(rootStore.restApiContext, projectId, collectionId, files);
	}
	async function replaceCollectionFile$1(projectId, collectionId, fileId, file) {
		return await replaceCollectionFile(rootStore.restApiContext, projectId, collectionId, fileId, file);
	}
	async function getCollectionFileContent$1(projectId, collectionId, fileId) {
		return await getCollectionFileContent(rootStore.restApiContext, projectId, collectionId, fileId);
	}
	async function deleteCollectionFile$1(projectId, collectionId, fileId) {
		await deleteCollectionFile(rootStore.restApiContext, projectId, collectionId, fileId);
	}
	async function listCollectionAgents$1(projectId, collectionId) {
		return await listCollectionAgents(rootStore.restApiContext, projectId, collectionId);
	}
	return {
		collections,
		count,
		loading,
		fetchCollections: fetchCollections$1,
		createCollection: createCollection$1,
		updateCollection: updateCollection$1,
		deleteCollection: deleteCollection$1,
		getMovePreview,
		moveCollection,
		getCollection: getCollection$1,
		listCollectionFiles: listCollectionFiles$1,
		uploadCollectionFiles: uploadCollectionFiles$1,
		replaceCollectionFile: replaceCollectionFile$1,
		getCollectionFileContent: getCollectionFileContent$1,
		deleteCollectionFile: deleteCollectionFile$1,
		listCollectionAgents: listCollectionAgents$1
	};
});
// src/features/shared/knowledge/useIsKnowledgeSandboxConfigured.ts
init_runtime_core_esm_bundler();
function useIsKnowledgeSandboxConfigured() {
	const settingsStore = useSettingsStore();
	return computed(() => settingsStore.moduleSettings.knowledge?.sandboxConfigured === true);
}
export { useCollectionsStore as n, fetchProjectCollections as r, useIsKnowledgeSandboxConfigured as t };
