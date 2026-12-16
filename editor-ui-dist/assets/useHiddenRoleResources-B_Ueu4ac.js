import { WE as useSettingsStore, mb as customMcpServersEnabled$1, xb as tryUse } from "./app-CZfoQdN6.js";
import { Yd as computed, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
// ../../modules/roles/frontend/src/composables/useHiddenRoleResources.ts
init_runtime_core_esm_bundler();
/** The shell reads the PostHog flag. No provider means that the feature is off. */
var customMcpServersEnabled = () => tryUse(customMcpServersEnabled$1)?.() === true;
/** The resource of a scope, for example `mcpServer` for `mcpServer:read`. */
var resourceOfScope = (scope) => scope.split(":")[0];
/** Drops the scopes of hidden resources. */
var withoutHiddenScopes = (scopes, hidden) => scopes.filter((scope) => !hidden.has(resourceOfScope(scope)));
/**
* The resources whose feature is off, so the role editors hide them. A new role and a preset
* must not get their scopes either: the admin cannot see them, and they apply as soon as the
* feature turns on. The permission counts leave them out too.
*/
function useHiddenRoleResources() {
	const settingsStore = useSettingsStore();
	return computed(() => {
		const hidden = /* @__PURE__ */ new Set();
		if (!settingsStore.isAppsEnabled) hidden.add("app");
		if (!settingsStore.isModuleActive("agents")) hidden.add("projectSkill");
		if (!settingsStore.isModuleActive("mcp-servers") || !customMcpServersEnabled()) hidden.add("mcpServer");
		return hidden;
	});
}
export { withoutHiddenScopes as n, useHiddenRoleResources as t };
