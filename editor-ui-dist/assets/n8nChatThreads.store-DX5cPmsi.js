import { $f as ref, Gf as init_reactivity_esm_bundler, Yd as computed, fo as defineStore, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { $c as listN8nChatThreads, GE as useRootStore, PE as useToast, Pc as getN8nChatThread, ac as deleteN8nChatThread, hR as i18n, nF as STORES } from "./app-CZfoQdN6.js";
// src/features/agents/n8nChatPage/n8nChatThreads.store.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The user's own n8n Chat threads across every agent they can reach, for the sidebar's
* "recent chats" list. The "All chats" view's own cursor-paged list lives in
* {@link useMergedChatHistory}, not here, since only that view ever pages through it.
*/
var useAgentN8nChatThreadsStore = defineStore(STORES.AGENT_N8N_CHAT_THREADS, () => {
	const rootStore = useRootStore();
	const toast = useToast();
	const recentThreads = ref([]);
	const openedThreads = ref([]);
	/** Ids deleted this session, so every already-mounted list (recent, paged, merged) can
	* filter a row out without each one separately tracking and removing it. */
	const deletedThreadIds = ref(/* @__PURE__ */ new Set());
	/** Every known thread by id; a fresher `recentThreads` entry wins. Skips deleted threads,
	* so a list response that was already in flight cannot bring one back. */
	const threadsById = computed(() => new Map([...openedThreads.value, ...recentThreads.value].filter((thread) => !deletedThreadIds.value.has(thread.id)).map((thread) => [thread.id, thread])));
	/** Every known thread, newest `updatedAt` first — the single source for callers that
	* merge this store's threads into a recency-ordered list (the sidebar, the dropdown). */
	const knownThreads = computed(() => [...threadsById.value.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
	let requestVersion = 0;
	async function fetchRecent(limit) {
		const version = ++requestVersion;
		try {
			const result = await listN8nChatThreads(rootStore.restApiContext, { limit });
			if (version !== requestVersion) return;
			recentThreads.value = result.data;
		} catch (error) {
			if (version !== requestVersion) return;
			console.error("Failed to load n8n Chat threads", error);
		}
	}
	/**
	* Fetch a thread the store does not know yet, e.g. an older one opened
	* directly by URL, so the chat history button can still show its title.
	* Best-effort: a missing title must not break the page, so this swallows
	* every error instead of throwing.
	*/
	async function loadThread(threadId) {
		if (threadsById.value.has(threadId)) return;
		try {
			const thread = await getN8nChatThread(rootStore.restApiContext, threadId);
			if (threadsById.value.has(thread.id)) return;
			openedThreads.value.push(thread);
		} catch (error) {
			console.error("Failed to load n8n Chat thread", error);
		}
	}
	/**
	* Delete one of the user's own threads, like the preview chat deletes sessions.
	* Rename is out of scope — the preview chat has none either. Takes the thread itself,
	* not just its id, so a thread a pager loaded past the recent page can still delete.
	*/
	async function deleteThread(thread) {
		try {
			await deleteN8nChatThread(rootStore.restApiContext, thread.agent.projectId, thread.agent.id, thread.id);
		} catch (error) {
			toast.showError(error, i18n.baseText("agentSessions.showError.delete"));
			return false;
		}
		recentThreads.value = recentThreads.value.filter((t) => t.id !== thread.id);
		openedThreads.value = openedThreads.value.filter((t) => t.id !== thread.id);
		deletedThreadIds.value.add(thread.id);
		return true;
	}
	return {
		recentThreads,
		openedThreads,
		threadsById,
		knownThreads,
		deletedThreadIds,
		fetchRecent,
		loadThread,
		deleteThread
	};
});
export { useAgentN8nChatThreadsStore as t };
