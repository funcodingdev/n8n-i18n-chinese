import { Wo as useRouter } from "./vendor-DVQduz7e.js";
import { Lu as APP_DETAIL_VIEW, Mp as DATA_TABLE_VIEW, _u as MCP_SERVER_VIEW, _y as AGENT_BUILDER_VIEW, gy as AGENTS_LIST_VIEW, jp as DATA_TABLE_DETAILS, nl as skillNavigationQuery, pu as MCP_SERVERS_LIST_VIEW, wD as VIEWS } from "./app-f9PnIkQ4.js";
// src/features/ai/shared/components/ChatMarkdown/ChatResourceLink.utils.ts
var resourceIcons = {
	workflow: "workflow",
	credential: "key",
	"data-table": "table",
	agent: "bot",
	assistant: "message-circle",
	skill: "graduation-cap",
	app: "app-window",
	"mcp-server": "mcp"
};
var INTERNAL_ROUTE_PATTERNS = [
	{
		pattern: /^\/workflow\/([a-zA-Z0-9]+)/,
		type: "workflow"
	},
	{
		pattern: /^\/(?:home\/)?credentials(?:\/|$)/,
		type: "credential"
	},
	{
		pattern: /^\/(?:home\/)?data-?tables(?:\/|$)/,
		type: "data-table"
	},
	{
		pattern: /^\/home\/agents(?:\/|$)/,
		type: "agent"
	},
	{
		pattern: /^\/home\/mcp-servers(?:\/|$)/,
		type: "mcp-server"
	},
	{
		pattern: /^\/projects\/[^/]+\/credentials(?:\/|$)/,
		type: "credential"
	},
	{
		pattern: /^\/projects\/[^/]+\/datatables(?:\/|$)/,
		type: "data-table"
	},
	{
		pattern: /^\/projects\/[^/]+\/agents(?:\/|$)/,
		type: "agent"
	},
	{
		pattern: /^\/projects\/[^/]+\/apps(?:\/|$)/,
		type: "app"
	},
	{
		pattern: /^\/projects\/[^/]+\/mcp-servers(?:\/|$)/,
		type: "mcp-server"
	}
];
/**
* A resource that an app path points to, with its project when the path has one. Only
* the root path of a resource counts: a sub-page, such as a workflow execution, keeps
* its own link.
*/
function parseResourceRoute(pathname) {
	const workflow = /^\/workflow\/([a-zA-Z0-9]+)\/?$/.exec(pathname);
	if (workflow) return {
		type: "workflow",
		id: workflow[1]
	};
	const projectResource = /^\/projects\/([^/]+)\/(datatables|agents|apps|mcp-servers)\/([^/]+)\/?$/.exec(pathname);
	if (!projectResource) return void 0;
	const [, projectId, segment, id] = projectResource;
	const type = {
		datatables: "data-table",
		agents: "agent",
		apps: "app",
		"mcp-servers": "mcp-server"
	}[segment];
	return type ? {
		type,
		id: decodeResourceId(id),
		projectId
	} : void 0;
}
function getResourceLinkIcon(href, origin = window.location.origin) {
	try {
		const url = new URL(href, origin);
		if (url.protocol !== "http:" && url.protocol !== "https:") return void 0;
		if (url.hostname !== new URL(origin).hostname) return void 0;
		for (const [path, type] of [
			["/workflow", "workflow"],
			["/assistant", "assistant"],
			["/agents", "agent"]
		]) if (`${url.pathname}/`.includes(`${path}/`)) return resourceIcons[type];
	} catch {
		return;
	}
}
function getSameOriginUrl(href) {
	if (!(href.startsWith("/") && !href.startsWith("//")) && !/^[a-z][a-z\d+.-]*:/i.test(href)) return void 0;
	try {
		const url = new URL(href, window.location.origin);
		return url.origin === window.location.origin ? url : void 0;
	} catch {
		return;
	}
}
function decodeResourceId(value) {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}
function buildResourceUrl(type, id, projectId) {
	const encodedId = encodeURIComponent(id);
	if (projectId) {
		if (type === "data-table") return `/projects/${projectId}/datatables/${encodedId}`;
		if (type === "credential") return `/projects/${projectId}/credentials/${encodedId}`;
		if (type === "agent") return `/projects/${projectId}/agents/${encodedId}`;
		if (type === "mcp-server") return `/projects/${projectId}/mcp-servers/${encodedId}`;
	}
	if (type === "workflow") return `/workflow/${encodedId}`;
	if (type === "credential") return `/home/credentials/${encodedId}`;
	if (type === "data-table") return "/home/datatables";
	if (type === "agent") return "/home/agents";
	if (type === "mcp-server") return "/home/mcp-servers";
	return "#";
}
// src/features/ai/instanceAi/artifactLinks.ts
var ARTIFACT_LINK_TYPES = [
	"workflow",
	"credential",
	"data-table",
	"agent",
	"skill",
	"app",
	"mcp-server"
];
function isArtifactLinkType(value) {
	return ARTIFACT_LINK_TYPES.some((type) => type === value);
}
/**
* The named route of a resource. Without a project, a data table or an agent
* falls back to its list, and an app has no route.
*/
function artifactRoute(type, id, projectId) {
	switch (type) {
		case "workflow": return {
			name: VIEWS.WORKFLOW,
			params: { workflowId: id }
		};
		case "credential": return projectId ? {
			name: VIEWS.PROJECTS_CREDENTIALS,
			params: {
				projectId,
				credentialId: id
			}
		} : {
			name: VIEWS.CREDENTIALS,
			params: { credentialId: id }
		};
		case "data-table": return projectId ? {
			name: DATA_TABLE_DETAILS,
			params: {
				projectId,
				id
			}
		} : { name: DATA_TABLE_VIEW };
		case "agent": return projectId ? {
			name: AGENT_BUILDER_VIEW,
			params: {
				projectId,
				agentId: id
			}
		} : { name: AGENTS_LIST_VIEW };
		case "skill": return {
			name: VIEWS.SETTINGS_CONTEXT_SKILLS,
			query: {
				...skillNavigationQuery("assistant_artifact"),
				skillId: id
			}
		};
		case "app": return projectId ? {
			name: APP_DETAIL_VIEW,
			params: {
				projectId,
				appId: id
			}
		} : void 0;
		case "mcp-server": return projectId ? {
			name: MCP_SERVER_VIEW,
			params: {
				projectId,
				serverId: id
			}
		} : { name: MCP_SERVERS_LIST_VIEW };
	}
}
function useArtifactLinks() {
	const router = useRouter();
	function artifactHref(type, id, projectId) {
		const route = artifactRoute(type, id, projectId);
		return route ? router.resolve(route).href : void 0;
	}
	function artifactUrl(type, id, projectId) {
		const href = artifactHref(type, id, projectId);
		return href ? new URL(href, window.location.origin).toString() : void 0;
	}
	function openArtifactInNewTab(type, id, projectId) {
		const href = artifactHref(type, id, projectId);
		if (!href) return false;
		window.open(href, "_blank", "noopener");
		return true;
	}
	/**
	* Adds the router base and keeps the path, query and fragment as written.
	* Returns `#` when the result is not an app path on this origin.
	*/
	function routerPathHref(fullPath) {
		if (!fullPath.startsWith("/")) return "#";
		const href = router.options.history.createHref(fullPath);
		return getSameOriginUrl(href) ? href : "#";
	}
	/**
	* Removes the router base once, so the link matches the app routes. A base
	* that is also an app route segment, such as `/workflow/`, is not supported
	* for links that leave out the base.
	*/
	function toRouterPath(href) {
		const url = getSameOriginUrl(href);
		if (!url) return void 0;
		const base = router.options.history.base;
		const pathname = base !== "" && (url.pathname === base || url.pathname.startsWith(`${base}/`)) ? url.pathname.slice(base.length) || "/" : url.pathname;
		return {
			pathname,
			fullPath: `${pathname}${url.search}${url.hash}`
		};
	}
	return {
		artifactHref,
		artifactUrl,
		openArtifactInNewTab,
		routerPathHref,
		toRouterPath
	};
}
export { buildResourceUrl as a, getSameOriginUrl as c, INTERNAL_ROUTE_PATTERNS as i, parseResourceRoute as l, isArtifactLinkType as n, decodeResourceId as o, useArtifactLinks as r, getResourceLinkIcon as s, artifactRoute as t, resourceIcons as u };
