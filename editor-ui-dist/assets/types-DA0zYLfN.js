// src/features/shared/toolsConnection/types.ts
/**
* Renderer for `{ type: 'avatar' }` icon sources. The consumer that passes
* avatar items injects the component at its mount site.
*/
var TOOL_ICON_AVATAR_RENDERER_KEY = Symbol("tool-icon-avatar-renderer");
/** Whether a connection exists or is currently being established. */
function hasToolConnection(status) {
	return status !== "none";
}
/** Used when an item carries no explicit `category`. */
var CATEGORY_BY_KIND = {
	node: "app-action",
	workflow: "workflows",
	"mcp-server": "mcp",
	service: "built-in",
	agent: "agents",
	"data-store": "data",
	skill: "project",
	collection: "project"
};
var TOOL_CONNECTION_CREDENTIAL_ADAPTER_KEY = Symbol("tool-connection-credential-adapter");
var TOOL_CONNECTION_CREDITS_LABEL_KEY = Symbol("tool-connection-credits-label");
export { hasToolConnection as a, TOOL_ICON_AVATAR_RENDERER_KEY as i, TOOL_CONNECTION_CREDENTIAL_ADAPTER_KEY as n, TOOL_CONNECTION_CREDITS_LABEL_KEY as r, CATEGORY_BY_KIND as t };
