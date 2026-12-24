import { B_ as canConfigureSelfHealing, G_ as selfHealingLocation, H as selfHealingResultLocation, OC as TELEMETRY_EVENT, OD as useTelemetry, W_ as isSelfHealingEnabled, Y_ as useProjectsStore, at as PERSONAL_SELF_HEALING_CONFIGURATION_VIEW, ct as SELF_HEALING_CONFIG_QUERY, et as INBOX_VIEW, st as SELF_HEALING_CONFIGURATION_VIEW } from "./app-f9PnIkQ4.js";
import { Bo as isNavigationFailure, Fo as NavigationFailureType, Wo as useRouter, _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
// src/features/shared/selfHealing/useSelfHealingEntry.ts
init_runtime_core_esm_bundler();
/** Each workflow ID is a separate query value, so an ID that contains a comma stays whole. */
function buildPrefillQuery(prefill = {}) {
	const query = {};
	if (prefill.scope) query[SELF_HEALING_CONFIG_QUERY.SCOPE] = prefill.scope;
	if (prefill.workflowIds?.length) query[SELF_HEALING_CONFIG_QUERY.WORKFLOW_IDS] = [...new Set(prefill.workflowIds)];
	if (prefill.includeSubWorkflows !== void 0) query[SELF_HEALING_CONFIG_QUERY.INCLUDE_SUB_WORKFLOWS] = String(prefill.includeSubWorkflows);
	return query;
}
function configurationLocation(project, configurationId, query = {}) {
	return {
		name: selfHealingLocation(project) === "personalTab" ? PERSONAL_SELF_HEALING_CONFIGURATION_VIEW : SELF_HEALING_CONFIGURATION_VIEW,
		params: {
			projectId: project.id,
			configurationId
		},
		...Object.keys(query).length > 0 ? { query } : {}
	};
}
function useSelfHealingEntry() {
	const router = useRouter();
	const telemetry = useTelemetry();
	const projectsStore = useProjectsStore();
	const isEnabled = computed(() => isSelfHealingEnabled());
	function resolveProject(input) {
		if (!input) return void 0;
		const given = typeof input === "string" ? { id: input } : input;
		if (!given.id) return void 0;
		const current = projectsStore.currentProject?.id === given.id ? projectsStore.currentProject : void 0;
		const personal = projectsStore.personalProject?.id === given.id ? projectsStore.personalProject : void 0;
		const myProject = projectsStore.myProjects.find(({ id }) => id === given.id);
		const type = given.type ?? current?.type ?? personal?.type ?? myProject?.type;
		if (!type) return void 0;
		return {
			id: given.id,
			type,
			role: given.role ?? myProject?.role,
			scopes: given.scopes ?? current?.scopes ?? myProject?.scopes ?? personal?.scopes,
			relations: given.relations ?? current?.relations ?? personal?.relations
		};
	}
	function canConfigure(project) {
		return canConfigureSelfHealing(resolveProject(project));
	}
	function getNewConfigurationLocation(project, prefill) {
		const resolved = resolveProject(project);
		return resolved ? configurationLocation(resolved, "new", buildPrefillQuery(prefill)) : null;
	}
	function getConfigurationLocation(project, configurationId) {
		const resolved = resolveProject(project);
		return resolved ? configurationLocation(resolved, String(configurationId)) : null;
	}
	function getInboxFixLocation(target) {
		return target ? selfHealingResultLocation(target) : { name: INBOX_VIEW };
	}
	function trackEntry(input) {
		telemetry.track(TELEMETRY_EVENT.SELF_HEALING.USER_CLICKED_SELF_HEALING_ENTRY_POINT, {
			source: input.source,
			action: input.action,
			...input.projectId ? { project_id: input.projectId } : {},
			...input.workflowId ? { workflow_id: input.workflowId } : {},
			...input.executionId ? { execution_id: input.executionId } : {},
			...input.configurationId !== void 0 ? { configuration_id: input.configurationId } : {},
			...input.resultId ? { result_id: input.resultId } : {}
		});
	}
	/** Returns false when a guard stops or supersedes the navigation. */
	async function navigate(location) {
		const failure = await router.push(location);
		return !isNavigationFailure(failure, NavigationFailureType.aborted) && !isNavigationFailure(failure, NavigationFailureType.cancelled);
	}
	async function openNewConfiguration(options) {
		const resolved = resolveProject(options.project);
		if (!resolved || !canConfigureSelfHealing(resolved)) return false;
		trackEntry({
			source: options.source,
			action: "create_configuration",
			projectId: resolved.id,
			workflowId: options.workflowId ?? options.prefill?.workflowIds?.[0],
			executionId: options.executionId
		});
		return await navigate(configurationLocation(resolved, "new", buildPrefillQuery(options.prefill)));
	}
	async function openConfiguration(options) {
		const resolved = resolveProject(options.project);
		if (!resolved || !canConfigureSelfHealing(resolved)) return false;
		trackEntry({
			source: options.source,
			action: "edit_configuration",
			projectId: resolved.id,
			configurationId: options.configurationId,
			workflowId: options.workflowId,
			executionId: options.executionId
		});
		return await navigate(configurationLocation(resolved, String(options.configurationId)));
	}
	async function openInboxFix(options) {
		trackEntry({
			source: options.source,
			action: "view_fix",
			projectId: options.projectId ?? options.target?.projectId,
			workflowId: options.workflowId ?? options.target?.workflowId,
			executionId: options.executionId,
			resultId: options.target?.resultId
		});
		return await navigate(getInboxFixLocation(options.target));
	}
	return {
		isEnabled,
		canConfigure,
		getNewConfigurationLocation,
		getConfigurationLocation,
		getInboxFixLocation,
		trackEntry,
		openNewConfiguration,
		openConfiguration,
		openInboxFix
	};
}
export { useSelfHealingEntry as t };
