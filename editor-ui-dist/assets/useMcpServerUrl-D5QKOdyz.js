import { FI as useI18n, IT as useRootStore, Q as MCP_SERVER_SHARE_PATH, TT as useToast, Vi as useClipboard } from "./app-l3tm443v.js";
// ../../modules/mcp-servers/frontend/src/composables/useMcpServerUrl.ts
/** The server URL is `<instance>/mcp-servers/<slug>`. The slug never changes, so the URL never changes. */
function useMcpServerUrl() {
	const rootStore = useRootStore();
	const i18n = useI18n();
	const toast = useToast();
	const { copy } = useClipboard();
	const editorBase = () => rootStore.urlBaseEditor.replace(/\/+$/, "");
	function serverUrl(slug) {
		return `${editorBase()}/mcp-servers/${slug}`;
	}
	/** The page that tells a colleague how to add the server to an AI client. */
	function shareUrl(slug) {
		return `${editorBase()}${MCP_SERVER_SHARE_PATH}/${slug}`;
	}
	/** Each toast says who can connect, so the builder knows who can use the link. */
	async function copyServerUrl(server) {
		await copy(serverUrl(server.slug));
		showCopied(server, "mcpServers.copyUrl.toast.title");
	}
	async function copyShareLink(server) {
		await copy(shareUrl(server.slug));
		showCopied(server, "mcpServers.copyShareLink.toast.title");
	}
	function showCopied(server, title) {
		toast.showMessage({
			type: "success",
			title: i18n.baseText(title),
			message: server.project.type === "personal" ? i18n.baseText("mcpServers.copyUrl.toast.personalProject") : i18n.baseText("mcpServers.copyUrl.toast.teamProject", { interpolate: { project: server.project.name } })
		});
	}
	return {
		serverUrl,
		shareUrl,
		copyServerUrl,
		copyShareLink
	};
}
export { useMcpServerUrl as t };
