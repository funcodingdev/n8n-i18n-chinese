import { Lf as ref, eo as defineStore, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
import { IT as useRootStore, ZE as makeRestApiRequest } from "./app-l3tm443v.js";
// src/features/settings/context/collections.api.ts
/** The collections of every project where the user can read agents, newest first. */
async function fetchCollections(context) {
	return await makeRestApiRequest(context, "GET", "/knowledge/collections");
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
async function deleteCollectionFile(context, projectId, collectionId, fileId) {
	await makeRestApiRequest(context, "DELETE", `/projects/${projectId}/knowledge/collections/${collectionId}/files/${fileId}`);
}
async function listCollectionAgents(context, projectId, collectionId) {
	return await makeRestApiRequest(context, "GET", `/projects/${projectId}/knowledge/collections/${collectionId}/agents`);
}
// src/features/settings/context/collections.store.ts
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
	async function getCollection$1(projectId, collectionId) {
		return await getCollection(rootStore.restApiContext, projectId, collectionId);
	}
	async function listCollectionFiles$1(projectId, collectionId) {
		return await listCollectionFiles(rootStore.restApiContext, projectId, collectionId);
	}
	async function uploadCollectionFiles$1(projectId, collectionId, files) {
		return await uploadCollectionFiles(rootStore.restApiContext, projectId, collectionId, files);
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
		getCollection: getCollection$1,
		listCollectionFiles: listCollectionFiles$1,
		uploadCollectionFiles: uploadCollectionFiles$1,
		deleteCollectionFile: deleteCollectionFile$1,
		listCollectionAgents: listCollectionAgents$1
	};
});
export { useCollectionsStore as t };
