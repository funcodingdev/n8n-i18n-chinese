import { ZE as makeRestApiRequest } from "./app-l3tm443v.js";
// src/features/shared/toolsConnection/mcpRegistry.api.ts
async function fetchMcpRegistryCatalog(context) {
	return await makeRestApiRequest(context, "GET", "/mcp-registry/servers");
}
async function discoverMcpConnection(context, request) {
	return await makeRestApiRequest(context, "POST", "/mcp-registry/discover", request);
}
export { fetchMcpRegistryCatalog as n, discoverMcpConnection as t };
