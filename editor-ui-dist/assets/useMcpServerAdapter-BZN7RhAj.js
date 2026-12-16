import { xa as v4 } from "./vendor-CJkLxfgM.js";
import { HM as getNodeParameters } from "./app-CZfoQdN6.js";
// src/features/agents/composables/useMcpServerAdapter.ts
var MCP_REGISTRY_NODE_PREFIX = "@n8n/mcp-registry.";
var HTTP_STREAMABLE_TRANSPORT = "httpStreamable";
function pickLatestVersion(version) {
	if (Array.isArray(version)) return [...version].sort((a, b) => b - a)[0] ?? 1;
	return version;
}
function toNodeTransport(transport) {
	return transport === "sse" ? "sse" : HTTP_STREAMABLE_TRANSPORT;
}
function toServerTransport(transport) {
	return transport === "sse" ? "sse" : "streamableHttp";
}
function toNumber(value) {
	return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
}
function toStringValue(value) {
	return typeof value === "string" && value.length > 0 ? value : void 0;
}
function slugify(value) {
	return value.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "mcp-server";
}
/**
* Materializes the node type's default parameter values at its latest version.
* Several node properties are declared multiple times under the same name, each
* gated to a different `@version` range (e.g. the MCP `serverTransport` default
* is `sse` on v1.1 but `httpStreamable` from v1.2 on); `getNodeParameters`
* resolves which declaration applies. `returnNoneDisplayed` keeps defaults of
* parameters hidden behind other conditions (e.g. `sseEndpoint`).
*/
function resolveDefaultParameters(nodeType) {
	return getNodeParameters(nodeType.properties, {}, true, true, { typeVersion: pickLatestVersion(nodeType.version) }, nodeType) ?? {};
}
function resolveDefaultTimeout(nodeType) {
	const optionsProperty = nodeType.properties.find((property) => property.name === "options");
	if (!optionsProperty || optionsProperty.type !== "collection" || !Array.isArray(optionsProperty.options)) return;
	return toNumber(optionsProperty.options.find((option) => option.name === "timeout")?.default);
}
/**
* Maps an MCP `authentication` option value to the n8n credential type name
* that the node registers under `node.credentials`. The two do not always
* match: `bearerAuth` uses the `httpBearerAuth` credential type, etc.
* OAuth2 variants use their own name as-is (e.g. `mcpOAuth2Api`).
*/
var AUTHENTICATION_TO_CREDENTIAL_TYPE = {
	bearerAuth: "httpBearerAuth",
	headerAuth: "httpHeaderAuth",
	multipleHeadersAuth: "httpMultipleHeadersAuth",
	mcpOAuth2Api: "mcpOAuth2Api",
	none: "none"
};
var CREDENTIAL_TYPE_TO_AUTHENTICATION = {
	httpBearerAuth: "bearerAuth",
	httpHeaderAuth: "headerAuth",
	httpMultipleHeadersAuth: "multipleHeadersAuth",
	mcpOAuth2Api: "mcpOAuth2Api",
	none: "none"
};
function authenticationToCredentialType(authentication) {
	return AUTHENTICATION_TO_CREDENTIAL_TYPE[authentication] ?? authentication;
}
function resolveCredentialType(credentials) {
	if (!credentials) return void 0;
	return Object.entries(credentials).find(([, value]) => toStringValue(value.id))?.[0];
}
function resolveCredentialId(credentials) {
	if (!credentials) return void 0;
	return Object.entries(credentials).map(([, value]) => value.id).find((id) => typeof id === "string" && id.length > 0);
}
function resolveAuthenticationFromNode(node) {
	const authentication = toStringValue(node.parameters.authentication);
	if (authentication && !isMcpRegistryNodeType(node.type)) return authentication;
	const credentialType = resolveCredentialType(node.credentials);
	if (credentialType) return CREDENTIAL_TYPE_TO_AUTHENTICATION[credentialType] ?? credentialType;
	return "none";
}
function isMcpRegistryNodeType(nodeTypeName) {
	return nodeTypeName.startsWith(MCP_REGISTRY_NODE_PREFIX);
}
function isMcpClientNodeType(nodeTypeName) {
	return nodeTypeName === "@n8n/n8n-nodes-langchain.mcpClientTool" || nodeTypeName === "mcpClientTool";
}
function resolveMetadata(nodeTypeName, original) {
	const metadata = { ...original?.metadata ?? {} };
	if (isMcpRegistryNodeType(nodeTypeName)) metadata.nodeTypeName = nodeTypeName;
	else delete metadata.nodeTypeName;
	return Object.keys(metadata).length > 0 ? metadata : void 0;
}
function resolveDefaultAuthentication(nodeType, defaults) {
	const authentication = toStringValue(defaults.authentication);
	if (authentication) return authentication;
	const credentialType = nodeType.credentials?.[0]?.name;
	if (typeof credentialType === "string" && credentialType.length > 0) return credentialType;
	return "none";
}
function isMcpRelatedNodeType(nodeTypeName) {
	return isMcpClientNodeType(nodeTypeName) || isMcpRegistryNodeType(nodeTypeName);
}
function defaultAgentMcpToolPermissions(supportsApproval = true) {
	return { categories: {
		read: "always_allow",
		write: supportsApproval ? "require_approval" : "always_allow"
	} };
}
function nodeTypeToNewMcpServer(nodeType, supportsApproval = true) {
	const defaults = resolveDefaultParameters(nodeType);
	const endpointUrl = toStringValue(defaults.endpointUrl) ?? toStringValue(defaults.sseEndpoint) ?? "";
	const authentication = resolveDefaultAuthentication(nodeType, defaults);
	const serverTransport = defaults.serverTransport;
	const metadata = isMcpRegistryNodeType(nodeType.name) ? { nodeTypeName: nodeType.name } : void 0;
	return {
		name: slugify(nodeType.displayName.replace(/\s+tool$/i, "")),
		url: endpointUrl,
		transport: toServerTransport(serverTransport),
		authentication,
		connectionTimeoutMs: resolveDefaultTimeout(nodeType),
		metadata,
		toolPermissions: defaultAgentMcpToolPermissions(supportsApproval)
	};
}
function resolveAuthenticationParameterFromCredentialType(credentialType, nodeTypeDescription) {
	const showCondition = (nodeTypeDescription.credentials?.find((credential) => credential.name === credentialType))?.displayOptions?.show?.authentication?.[0];
	return showCondition ? showCondition : void 0;
}
function mcpServerToNode(server, nodeTypeDescription) {
	const credentialType = authenticationToCredentialType(server.authentication);
	const credentials = credentialType && server.credential ? { [credentialType]: {
		id: server.credential,
		name: server.credential
	} } : void 0;
	const options = server.connectionTimeoutMs ? { timeout: server.connectionTimeoutMs } : {};
	const authentication = isMcpRegistryNodeType(nodeTypeDescription.name) ? resolveAuthenticationParameterFromCredentialType(server.authentication, nodeTypeDescription) : server.authentication;
	return {
		id: v4(),
		name: server.name,
		type: nodeTypeDescription.name,
		typeVersion: pickLatestVersion(nodeTypeDescription.version),
		parameters: {
			endpointUrl: server.url,
			serverTransport: toNodeTransport(server.transport),
			authentication,
			options
		},
		credentials,
		position: [0, 0]
	};
}
function nodeToMcpServer(node, original) {
	const endpointUrl = toStringValue(node.parameters.endpointUrl) ?? toStringValue(node.parameters.sseEndpoint) ?? original?.url ?? "";
	const credential = resolveCredentialId(node.credentials);
	const authentication = resolveAuthenticationFromNode(node);
	const timeout = toNumber(node.parameters.options?.timeout);
	return {
		name: node.name,
		url: endpointUrl,
		transport: toServerTransport(node.parameters.serverTransport),
		authentication,
		credential,
		description: original?.description,
		toolPermissions: original?.toolPermissions ?? defaultAgentMcpToolPermissions(),
		connectionTimeoutMs: timeout,
		metadata: resolveMetadata(node.type, original)
	};
}
export { nodeToMcpServer as a, mcpServerToNode as i, isMcpRegistryNodeType as n, nodeTypeToNewMcpServer as o, isMcpRelatedNodeType as r, defaultAgentMcpToolPermissions as t };
