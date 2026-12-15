import { _ as transfer, v as wrap } from "./vendor-BmMVt6si.js";
// src/app/workers/coordinator/index.ts
/**
* Coordinator Module
*
* This module provides the main thread API to communicate with the
* SharedWorker coordinator that manages tab coordination and routes
* queries to the active data worker.
*/
var sharedWorker = new SharedWorker(new URL(
	/* @vite-ignore */
	"/%7B%7BBASE_PATH%7D%7D/assets/worker-DAquZzwe.js",
	"" + import.meta.url
), {
	type: "module",
	name: "n8n-coordinator"
});
sharedWorker.port.start();
var dataWorker = new Worker(new URL(
	/* @vite-ignore */
	"/%7B%7BBASE_PATH%7D%7D/assets/worker-DAnAjSmH.js",
	"" + import.meta.url
), {
	type: "module",
	name: "n8n-data"
});
var coordinator = wrap(sharedWorker.port);
var tabState = {
	tabId: null,
	isRegistered: false
};
/**
* Register this tab with the coordinator
* This should be called once when the app initializes
*/
async function registerTab() {
	if (tabState.isRegistered && tabState.tabId) return tabState.tabId;
	console.log("[Coordinator] Registering tab...");
	const channel = new MessageChannel();
	dataWorker.postMessage({
		type: "connect",
		port: channel.port1
	}, [channel.port1]);
	const newTabId = await coordinator.registerTab(transfer(channel.port2, [channel.port2]));
	tabState.tabId = newTabId;
	tabState.isRegistered = true;
	console.log(`[Coordinator] Registered as tab: ${newTabId}`);
	setupCleanupHandlers();
	return newTabId;
}
/**
* Unregister the current tab and reset state
*/
function unregisterCurrentTab() {
	if (tabState.tabId) {
		coordinator.unregisterTab(tabState.tabId).catch(console.error);
		tabState.isRegistered = false;
		tabState.tabId = null;
	}
}
/**
* Set up cleanup handlers for when the page unloads
*/
function setupCleanupHandlers() {
	window.addEventListener("beforeunload", unregisterCurrentTab);
	window.addEventListener("pagehide", unregisterCurrentTab);
	window.addEventListener("pageshow", (event) => {
		if (event.persisted && !tabState.isRegistered) {
			console.log("[Coordinator] Page restored from bfcache, re-registering...");
			registerTab().catch(console.error);
		}
	});
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible" && !tabState.isRegistered) {
			console.log("[Coordinator] Page became visible, re-registering...");
			registerTab().catch(console.error);
		}
	});
}
// src/app/workers/index.ts
/**
* Ensure the tab is registered before performing operations
*/
async function ensureRegistered() {
	await registerTab();
}
/**
* Initialize the database
* This will route to the active tab's data worker
*
* @param options.version - The current n8n version from settings
*/
async function initialize({ version }) {
	await ensureRegistered();
	await coordinator.initialize({ version });
}
/**
* Load node types from the server
*/
async function loadNodeTypes(baseUrl) {
	await ensureRegistered();
	await coordinator.loadNodeTypes(baseUrl);
}
/**
* Get all node types from the local database
*/
async function getAllNodeTypes() {
	await ensureRegistered();
	return await coordinator.getAllNodeTypes();
}
/**
* Get a single node type from the local database
*/
async function getNodeType(name, version) {
	await ensureRegistered();
	return await coordinator.getNodeType(name, version);
}
export { getAllNodeTypes, getNodeType, initialize, loadNodeTypes };
