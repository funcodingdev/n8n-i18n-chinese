import { Gi as v4, _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
import { MD as useSettingsStore, NP as HUMAN_REVIEW_MODULE, xz as useI18n } from "./app-f9PnIkQ4.js";
import { n as resolveAgentValidationIssueMessageKey, t as getAgentValidationIssueInterpolation } from "./agentValidationIssueMessages-d5qdArNQ.js";
// src/features/agents/composables/useAgentCapabilityIssueMessages.ts
function useAgentCapabilityIssueMessages(getValidationIssues) {
	const i18n = useI18n();
	function issueMessage(issue) {
		return i18n.baseText(resolveAgentValidationIssueMessageKey(issue), { interpolate: getAgentValidationIssueInterpolation(issue) });
	}
	function issueMessages(issues) {
		return [...new Set(issues.map(issueMessage))];
	}
	function groupIssueMessages(kind, keyOf, include = () => true) {
		const byKey = /* @__PURE__ */ new Map();
		for (const issue of getValidationIssues()) {
			if (issue.capability.kind !== kind || !include(issue)) continue;
			const key = keyOf(issue);
			if (key === void 0) continue;
			const existing = byKey.get(key);
			if (existing) existing.push(issue);
			else byKey.set(key, [issue]);
		}
		return new Map([...byKey].map(([key, issues]) => [key, issueMessages(issues)]));
	}
	return { groupIssueMessages };
}
// src/features/agents/composables/useAgentToolRefAdapter.ts
/**
* Two-way adapter between the agent's persisted tool shape (`AgentJsonToolRef`
* with `type: 'node'`) and the richer `INode` shape that the NDV parameter
* form and Chat Hub's ToolListItem component both operate on.
*
* The agent config stores node tools as a flat ref:
*   { type: 'node', name, description, node: { nodeType, nodeTypeVersion,
*     nodeParameters, credentials }, requireApproval }
*
* Rendering a row in the tools list only needs `INode.type`, `typeVersion`,
* `name`, and — for the settings/config panel — `parameters` and
* `credentials`.
*/
function pickLatestVersion(version) {
	if (Array.isArray(version)) return [...version].sort((a, b) => b - a)[0] ?? 1;
	return version;
}
/**
* Convert the config's credential map to `INodeCredentials` for rendering,
* carrying the n8n Connect managed marker through.
*/
function toINodeCredentials(credentials) {
	if (!credentials) return void 0;
	const out = {};
	for (const [credType, value] of Object.entries(credentials)) out[credType] = "__aiGatewayManaged" in value ? {
		id: null,
		name: value.name,
		__aiGatewayManaged: true
	} : {
		id: value.id,
		name: value.name
	};
	return out;
}
/**
* Convert `INodeCredentials` back to the config shape. Drops entries whose
* credential is not yet persisted (null id), except n8n Connect managed slots.
*/
function toConfigCredentials(credentials) {
	if (!credentials) return void 0;
	const out = {};
	for (const [credType, value] of Object.entries(credentials)) {
		if (value.__aiGatewayManaged) {
			out[credType] = {
				id: null,
				name: value.name,
				__aiGatewayManaged: true
			};
			continue;
		}
		if (value.id === null) continue;
		out[credType] = {
			id: value.id,
			name: value.name
		};
	}
	return Object.keys(out).length > 0 ? out : void 0;
}
/** Shape a node-type `AgentJsonToolRef` as an `INode` for list rendering. */
function toolRefToNode(ref) {
	if (ref.type !== "node" || !ref.node) return null;
	return {
		id: v4(),
		name: ref.name ?? ref.node.nodeType,
		type: ref.node.nodeType,
		typeVersion: ref.node.nodeTypeVersion,
		parameters: ref.node.nodeParameters ?? {},
		credentials: toINodeCredentials(ref.node.credentials),
		position: [0, 0]
	};
}
/** Build a new `AgentJsonToolRef` for a node type the user just connected. */
function nodeTypeToNewToolRef(nodeType) {
	const version = pickLatestVersion(nodeType.version);
	return {
		type: "node",
		name: nodeType.displayName.replace(/ Tool$/, ""),
		node: {
			nodeType: nodeType.name,
			nodeTypeVersion: version,
			nodeParameters: {}
		}
	};
}
/**
* Merge edits made to an `INode` back into the original ref (preserving extra
* fields).
*/
function updateToolRefFromNode(original, node) {
	if (original.type !== "node" || !original.node) return original;
	return {
		...original,
		name: node.name,
		node: {
			...original.node,
			nodeType: node.type,
			nodeTypeVersion: node.typeVersion,
			nodeParameters: node.parameters,
			credentials: toConfigCredentials(node.credentials)
		}
	};
}
/**
* Build a new `AgentJsonToolRef` of type `workflow` from the user's chosen
* workflow. The id is the stable lookup key; the name remains display data and
* the fallback for legacy refs.
*/
function workflowToNewToolRef(workflow) {
	return {
		type: "workflow",
		workflowId: workflow.id,
		workflow: workflow.name,
		name: workflow.name,
		description: workflow.description ?? "",
		allOutputs: false
	};
}
/**
* Collect the display names of every tool in the list, optionally excluding
* the one currently being edited. Feeds the config form's name-uniqueness
* check from both the sidebar gear path and the tools-modal connect / gear
* paths so they stay in sync.
*/
function getExistingToolNames(tools, exclude) {
	return tools.filter((t) => t !== exclude && t.type !== "custom" && Boolean(t.name)).map((t) => t.name);
}
/** Merge edits from the workflow config form back into the ref. */
function updateWorkflowToolRef(original, edits) {
	if (original.type !== "workflow") return original;
	const next = {
		...original,
		name: edits.name,
		description: edits.description,
		allOutputs: edits.allOutputs,
		workflow: edits.workflow,
		...edits.workflowId !== void 0 ? { workflowId: edits.workflowId } : {}
	};
	if ("inputs" in edits) {
		if (edits.inputs && Object.keys(edits.inputs).length > 0) next.inputs = edits.inputs;
		else delete next.inputs;
	}
	return next;
}
// src/features/agents/utils/hitlConfiguration.ts
function hitlToolKey(tool) {
	const id = tool.type === "custom" ? tool.id : tool.type === "workflow" ? tool.name ?? tool.workflow : tool.name;
	return `tool:${tool.type}:${id}`;
}
function hitlMcpServerKey(name) {
	return `mcp:${name}`;
}
/** Keys of every tool and MCP server that a review can attach to. */
function hitlToolKeys(config) {
	return [...(config?.tools ?? []).map(hitlToolKey), ...(config?.mcpServers ?? []).map((server) => hitlMcpServerKey(server.name))];
}
function hitlConfigurationToolKeys(config, id) {
	if (!id) return [];
	return [...(config?.tools ?? []).flatMap((tool) => tool.approvalRoute?.type === "configuration" && tool.approvalRoute.configurationIds.includes(id) ? [hitlToolKey(tool)] : []), ...(config?.mcpServers ?? []).flatMap((server) => server.approvalRoute?.type === "configuration" && server.approvalRoute.configurationIds.includes(id) ? [hitlMcpServerKey(server.name)] : [])];
}
/** A review route applies to an MCP server only when one of its permissions requires approval. */
function mcpPermissionsRequireApproval(permissions) {
	return !!permissions && [...Object.values(permissions.categories), ...Object.values(permissions.tools ?? {})].includes("require_approval");
}
function enableMcpApproval(permissions) {
	if (permissions && mcpPermissionsRequireApproval(permissions)) return permissions;
	return {
		categories: {
			read: permissions?.categories.read === "blocked" ? "blocked" : "require_approval",
			write: permissions?.categories.write === "blocked" ? "blocked" : "require_approval"
		},
		...permissions?.tools && { tools: Object.fromEntries(Object.entries(permissions.tools).map(([name, permission]) => [name, permission === "blocked" ? "blocked" : "require_approval"])) }
	};
}
function hitlConfigurationUpdates(config, configuration, toolKeys) {
	const updates = { hitlConfigurations: [...(config?.hitlConfigurations ?? []).filter((entry) => entry.id !== configuration.id), configuration] };
	if (!toolKeys) return updates;
	const selected = new Set(toolKeys);
	updates.tools = config?.tools?.map((tool) => {
		const attached = selected.has(hitlToolKey(tool));
		const approvalRoute = updateReviewRoute(tool.approvalRoute, configuration.id, attached);
		return approvalRoute === tool.approvalRoute && (!attached || tool.requireApproval) ? tool : {
			...tool,
			...attached ? { requireApproval: true } : {},
			approvalRoute
		};
	});
	updates.mcpServers = config?.mcpServers?.map((server) => {
		const attached = selected.has(hitlMcpServerKey(server.name));
		const approvalRoute = updateReviewRoute(server.approvalRoute, configuration.id, attached);
		return approvalRoute === server.approvalRoute && !attached ? server : {
			...server,
			approvalRoute,
			...attached ? { toolPermissions: enableMcpApproval(server.toolPermissions) } : {}
		};
	});
	return updates;
}
/** Attach at the end, or remove only this review. Other reviews keep their order. */
function updateReviewRoute(route, id, attached) {
	const ids = route?.type === "configuration" ? route.configurationIds : [];
	if (ids.includes(id) === attached) return route;
	const configurationIds = attached ? [...ids, id] : ids.filter((value) => value !== id);
	return configurationIds.length ? {
		type: "configuration",
		configurationIds
	} : void 0;
}
// src/features/agents/composables/useAgentApprovalDestinationsEnabled.ts
init_runtime_core_esm_bundler();
function useAgentApprovalDestinationsEnabled() {
	const settingsStore = useSettingsStore();
	return computed(() => settingsStore.isAgentModuleActive(HUMAN_REVIEW_MODULE));
}
export { hitlToolKey as a, getExistingToolNames as c, updateToolRefFromNode as d, updateWorkflowToolRef as f, hitlMcpServerKey as i, nodeTypeToNewToolRef as l, useAgentCapabilityIssueMessages as m, hitlConfigurationToolKeys as n, hitlToolKeys as o, workflowToNewToolRef as p, hitlConfigurationUpdates as r, updateReviewRoute as s, useAgentApprovalDestinationsEnabled as t, toolRefToNode as u };
