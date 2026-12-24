import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Mf as renderList, Qd as Fragment, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, lf as createTextVNode, nf as computed, of as createElementBlock } from "./vendor-DVQduz7e.js";
import { fz as _plugin_vue_export_helper_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { i as isContainer } from "./promotionPreview.tree-Uj7y_Xvt.js";
// ../../modules/promotions/frontend/src/promotionOperation.ts
/**
* What users selected. The server adds the project, the dependencies and the folders above, so
* a selection of only the project sends no ids.
*/
function toOperationRequest(graph, selected) {
	const workflowIds = /* @__PURE__ */ new Set();
	const folderIds = /* @__PURE__ */ new Set();
	const credentialIds = /* @__PURE__ */ new Set();
	for (const key of selected) {
		const resource = graph.resources.get(key);
		if (resource?.type === "workflow") workflowIds.add(resource.id);
		if (resource?.type === "folder") folderIds.add(resource.id);
		if (resource?.type === "credential" && resource.selectable) credentialIds.add(resource.id);
	}
	return {
		workflowIds: [...workflowIds].sort(),
		folderIds: [...folderIds].sort(),
		credentialIds: [...credentialIds].sort()
	};
}
var isBlocking = ({ kind }) => kind !== "destructive" && kind !== "warning";
var workflowKey = (id) => `workflow:${id}`;
var credentialKey = (id) => `credential:${id}`;
function variableKey(name, scope) {
	const encoded = encodeURIComponent(name);
	return scope.kind === "global" ? `variable:global:${encoded}` : `variable:project:${scope.project.id}:${encoded}`;
}
var consumerKeys = (consumers) => consumers.flatMap(({ workflows }) => workflows.map(({ id }) => workflowKey(id)));
/** Keeps the entries that a kept workflow uses, with only the kept workflows as their consumers. */
function scopeConsumers(entries, keep) {
	return entries.flatMap((entry) => {
		const consumers = entry.consumers.flatMap((consumer) => {
			const workflows = consumer.workflows.filter(({ id }) => keep(id));
			return workflows.length > 0 ? [{
				...consumer,
				workflows
			}] : [];
		});
		return consumers.length > 0 ? [{
			...entry,
			consumers
		}] : [];
	});
}
/**
* Keeps the missing dependencies and warnings of a Promote that a selected workflow uses. The
* preview lists them for every workflow of the project, and Promote sends only the selection.
*/
function scopeToSelection(entries, selected) {
	return scopeConsumers(entries, (id) => selected.has(workflowKey(id)));
}
/** The entries that each workflow uses, by workflow key. */
function indexByWorkflow(entries) {
	const byWorkflow = /* @__PURE__ */ new Map();
	for (const entry of entries) for (const key of consumerKeys(entry.consumers)) byWorkflow.set(key, [...byWorkflow.get(key) ?? [], entry]);
	return byWorkflow;
}
/**
* The missing dependencies of an Apply that the page lists and counts for one selection. This is
* the only place that decides it.
* - The other lists of the check already detail a credential or a variable that the user can
*   resolve, so those entries are left out.
* - An entry with a `condition` holds only when the selection includes its target workflow
*   (`target-selected`), or only when it does not (`target-not-selected`). Only the Apply preview
*   of a project sends a `condition`.
*
* The user accepts the ones that do not stop the Apply in its confirmation. The others are
* blockers: see `listDependencyBlockers`.
*/
var listOnlyDependencies = (missingDependencies, selected) => missingDependencies.filter(({ group, kind, condition, id }) => {
	if (group === "needs-action" && kind !== "workflow") return false;
	if (condition === void 0 || id === void 0) return true;
	return selected.has(workflowKey(id)) === (condition === "target-selected");
});
/** An entry of `listOnlyDependencies` that only warns. The Issues tab lists it under "Warnings". */
var isWarningDependency = ({ group }) => group === "needs-action";
/**
* The blockers of the missing dependencies that stop the Apply. `dependencies` is the list of
* `listOnlyDependencies`, so the blockers follow the selection as the Issues tab does. The user
* cannot resolve these dependencies on the page.
*/
var listDependencyBlockers = (dependencies) => dependencies.flatMap(({ blocking, kind, id, consumers }) => blocking ? [{
	kind: "outside",
	resourceKey: kind === "credential" && id !== void 0 ? `credential:${id}` : null,
	workflowKeys: consumerKeys(consumers)
}] : []);
/**
* Narrows the list of `listOnlyDependencies` to the selection of a project Apply. An entry that
* does not stop the Apply shows only for the selected workflows that use it. An entry that stops
* the Apply stays whole: its workflows cannot be selected, and the user must see why.
*/
var scopeNonBlockingToSelection = (dependencies, selected) => dependencies.flatMap((dependency) => dependency.blocking ? [dependency] : scopeToSelection([dependency], selected));
/**
* Keeps the blockers of workflows that the preview lists. The check also covers unchanged
* workflows, which users cannot select, so their blockers stop nothing on the page.
*/
function scopeCheck(check, graph) {
	const listed = (id) => graph.resources.has(workflowKey(id));
	const scope = (entries) => scopeConsumers(entries, listed);
	const scopeOrOwnRow = (entries, credentialId) => entries.flatMap((entry) => {
		if (entry.kind !== "credential" || entry.consumers.length > 0) return scope([entry]);
		return graph.resources.has(credentialKey(credentialId(entry))) ? [entry] : [];
	});
	return {
		...check,
		missingBindings: scopeOrOwnRow(check.missingBindings, (binding) => binding.kind === "credential" ? binding.sourceId : ""),
		accessRequirements: scope(check.accessRequirements),
		conflicts: check.conflicts.flatMap((conflict) => {
			if (conflict.code === "folder-forbidden") {
				const [scoped] = scope([conflict]);
				if (scoped) return [scoped];
				return graph.resources.has(`folder:${conflict.id}`) ? [{
					...conflict,
					consumers: []
				}] : [];
			}
			if ("consumers" in conflict) return scope([conflict]);
			if (conflict.code === "project-not-team") return conflict.workflows.some(({ id }) => listed(id)) ? [conflict] : [];
			return [conflict];
		}),
		warnings: scope(check.warnings),
		missingDependencies: scopeOrOwnRow(check.missingDependencies, ({ id }) => id ?? ""),
		movedWorkflows: check.movedWorkflows.filter(({ id }) => listed(id)),
		movedFolders: check.movedFolders
	};
}
/** The blockers of the check. A project-wide conflict blocks every key in `listedKeys`. */
function listBlockers({ missingBindings, accessRequirements, conflicts, warnings, movedWorkflows, movedFolders }, listedKeys) {
	const blockers = [];
	for (const binding of missingBindings) {
		const resourceKey = binding.kind === "credential" ? credentialKey(binding.sourceId) : variableKey(binding.name, binding.scope);
		blockers.push({
			kind: "missing",
			resourceKey,
			workflowKeys: binding.kind === "credential" && binding.consumers.length === 0 ? [resourceKey] : consumerKeys(binding.consumers)
		});
	}
	for (const access of accessRequirements) blockers.push({
		kind: "access",
		resourceKey: `credential:${access.sourceId}`,
		workflowKeys: consumerKeys(access.consumers)
	});
	for (const conflict of conflicts) {
		if (conflict.code === "moved") continue;
		if (conflict.code === "destructive-change") blockers.push({
			kind: "destructive",
			resourceKey: `dataTable:${conflict.id}`,
			workflowKeys: consumerKeys(conflict.consumers)
		});
		else if (conflict.code === "project-not-team") blockers.push({
			kind: "conflict",
			resourceKey: `project:${conflict.project.id}`,
			workflowKeys: conflict.workflows.map(({ id }) => workflowKey(id))
		});
		else if (conflict.code === "folder-forbidden") blockers.push({
			kind: "conflict",
			resourceKey: `folder:${conflict.id}`,
			workflowKeys: consumerKeys(conflict.consumers)
		});
		else if (conflict.kind === "credential") blockers.push({
			kind: "conflict",
			resourceKey: conflict.sourceId === null ? null : `credential:${conflict.sourceId}`,
			workflowKeys: consumerKeys(conflict.consumers)
		});
		else if (conflict.kind === "variable" || conflict.kind === "workflow") blockers.push({
			kind: "conflict",
			resourceKey: null,
			workflowKeys: consumerKeys(conflict.consumers)
		});
		else if (conflict.kind === "data-table" || conflict.kind === "tag") {
			const type = conflict.kind === "tag" ? "tag" : "dataTable";
			blockers.push({
				kind: "conflict",
				resourceKey: conflict.id === void 0 ? null : `${type}:${conflict.id}`,
				workflowKeys: consumerKeys(conflict.consumers)
			});
		} else if (conflict.code !== "project-deletion") blockers.push({
			kind: "conflict",
			resourceKey: `project:${conflict.project.id}`,
			workflowKeys: listedKeys
		});
	}
	for (const warning of warnings) {
		if (warning.code !== "variable-shadowed") continue;
		blockers.push({
			kind: "warning",
			resourceKey: variableKey(warning.name, warning.scope),
			workflowKeys: consumerKeys(warning.consumers)
		});
	}
	for (const { id } of movedWorkflows) blockers.push({
		kind: "moved",
		resourceKey: workflowKey(id),
		workflowKeys: [workflowKey(id)]
	});
	for (const { id } of movedFolders) blockers.push({
		kind: "moved",
		resourceKey: `folder:${id}`,
		workflowKeys: []
	});
	return blockers;
}
/** Workflows that moved between projects on this instance, in either direction. Promote refuses them. */
function crossProjectMoveBlockers(graph) {
	return [...graph.resources.values()].flatMap(({ key, movedToProject, movedFromProject }) => movedToProject || movedFromProject ? [{
		kind: "moved",
		resourceKey: key,
		workflowKeys: [key]
	}] : []);
}
function push(map, key, blocker) {
	const list = map.get(key);
	if (!list) map.set(key, [blocker]);
	else if (!list.includes(blocker)) list.push(blocker);
}
function indexBlockers(blockers) {
	const byWorkflow = /* @__PURE__ */ new Map();
	const byResource = /* @__PURE__ */ new Map();
	const blocked = /* @__PURE__ */ new Set();
	for (const blocker of blockers) {
		if (blocker.resourceKey !== null) push(byResource, blocker.resourceKey, blocker);
		for (const key of blocker.workflowKeys) {
			push(byWorkflow, key, blocker);
			if (isBlocking(blocker)) blocked.add(key);
		}
	}
	return {
		byWorkflow,
		byResource,
		blocked
	};
}
/** The blockers that a tree row or a card shows: a workflow shows what stops it. */
var blockersOf = (index, { key, type }) => type === "workflow" ? index.byWorkflow.get(key) : index.byResource.get(key);
/** True when the apply of these workflows removes data table values. */
function touchesDestructiveChange(index, keys) {
	for (const key of keys) if (index.byWorkflow.get(key)?.some(({ kind }) => kind === "destructive")) return true;
	return false;
}
// ../../modules/promotions/frontend/src/composables/usePromotionPreviewLabels.ts
var KEPT_BY_APPLY = /* @__PURE__ */ new Set(["credential", "variable"]);
var MOVED_DETAIL = {
	workflow: {
		existing: "promotions.preview.blockers.movedWorkflow",
		newProject: "promotions.preview.blockers.movedWorkflow.newProject"
	},
	folder: {
		existing: "promotions.preview.blockers.movedFolder",
		newProject: "promotions.preview.blockers.movedFolder.newProject"
	}
};
var isOutsideAccess = ({ group }) => group === "outside-access";
function usePromotionPreviewLabels() {
	const i18n = useI18n();
	function changeLabel(resource, direction) {
		switch (resource.change) {
			case "added": return direction === "apply" && KEPT_BY_APPLY.has(resource.type) ? i18n.baseText("promotions.preview.side.notOnInstance") : i18n.baseText("promotions.preview.change.added");
			case "archived": return i18n.baseText("promotions.preview.change.archived");
			case "deleted": return i18n.baseText("promotions.preview.change.deleted");
			case "modified":
				if (resource.previousParentKey !== void 0) return i18n.baseText("promotions.preview.change.moved");
				if (resource.previousId !== void 0) return i18n.baseText("promotions.preview.change.linked");
				if (resource.previousName !== void 0) return i18n.baseText("promotions.preview.change.renamed");
				return i18n.baseText("promotions.preview.change.modified");
			case "unchanged": return;
		}
	}
	function blockerMessage(resource, blockers = [], missing = []) {
		const blocking = blockers.filter(isBlocking);
		if (blocking.length === 0) return void 0;
		if (resource.type === "workflow") {
			if (resource.movedToProject) return i18n.baseText("promotions.preview.marker.movedOut", { interpolate: { project: resource.movedToProject.name ?? i18n.baseText("promotions.preview.personalProject") } });
			if (resource.movedFromProject) return i18n.baseText("promotions.preview.marker.movedIn", { interpolate: { project: resource.movedFromProject.name } });
			const needsAction = i18n.baseText("promotions.preview.marker.workflow", {
				adjustToNumber: blocking.length,
				interpolate: { count: String(blocking.length) }
			});
			const outside = missing.filter((entry) => !entry.blocking && isOutsideAccess(entry)).length;
			return outside > 0 ? `${needsAction} ${i18n.baseText("promotions.preview.marker.outsideAlso", {
				adjustToNumber: outside,
				interpolate: { count: String(outside) }
			})}` : needsAction;
		}
		const [first] = blocking;
		if (first.kind === "moved" && resource.type === "folder") return i18n.baseText("promotions.preview.marker.movedFolder");
		const count = new Set(blocking.flatMap(({ workflowKeys }) => workflowKeys).filter((key) => resource.type !== "credential" || key !== resource.key)).size;
		const options = {
			adjustToNumber: count,
			interpolate: { count: String(count) }
		};
		if (first.kind === "access" || first.kind === "outside") return i18n.baseText("promotions.preview.marker.access", options);
		if (first.kind === "missing" && resource.type === "credential" && count === 0) return i18n.baseText("promotions.preview.marker.missingCredentialUnused");
		if (first.kind === "missing" && resource.type === "credential") return i18n.baseText("promotions.preview.marker.missingCredential", options);
		if (first.kind === "missing" && resource.type === "variable") return i18n.baseText("promotions.preview.marker.missingVariable", options);
		return i18n.baseText("promotions.preview.marker.conflict", options);
	}
	function missingDependencyMarker(dependencies, direction) {
		const options = {
			adjustToNumber: dependencies.length,
			interpolate: { count: String(dependencies.length) }
		};
		if (dependencies.every((entry) => isOutsideAccess(entry) || direction === "promote" && entry.group === "personal" && !entry.accessible)) return i18n.baseText(`promotions.preview.marker.outside.${direction}`, options);
		if (direction === "promote") return i18n.baseText("promotions.preview.marker.notIncluded", options);
		return i18n.baseText(dependencies.every(({ reason }) => reason === "not-on-branch") ? "promotions.preview.marker.notOnBranch" : "promotions.preview.marker.notUsable", options);
	}
	function selectLabel(resource) {
		const interpolate = { name: resource.name };
		return isContainer(resource) ? i18n.baseText("promotions.preview.selectContainer", { interpolate }) : i18n.baseText("promotions.preview.select", { interpolate });
	}
	function moveDetail(type, move) {
		return i18n.baseText(MOVED_DETAIL[type][move.projectExists ? "existing" : "newProject"], { interpolate: {
			project: move.project.name,
			instanceProject: move.instanceProject.name ?? i18n.baseText("promotions.preview.personalProject")
		} });
	}
	/** Why users cannot select a locked row, on the lock of the row. */
	function lockedReason({ kind, group, accessible, project }) {
		const type = i18n.baseText(`promotions.preview.blockers.type.${kind}`).toLowerCase();
		let key = "promotions.preview.blockers.disabled.outside.promote";
		if (group === "personal") key = accessible ? "promotions.preview.blockers.disabled.personal" : "promotions.preview.blockers.disabled.personal.noAccess";
		else if (group === "other-project") key = project ? "promotions.preview.blockers.disabled.otherProject.named" : "promotions.preview.blockers.disabled.otherProject";
		return i18n.baseText(key, { interpolate: {
			type,
			project: project?.name ?? ""
		} });
	}
	return {
		changeLabel,
		blockerMessage,
		missingDependencyMarker,
		selectLabel,
		moveDetail,
		lockedReason
	};
}
// ../../modules/promotions/frontend/src/components/preview/PromotionWorkflowLinks.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = {
	key: 0,
	"data-test-id": "promotion-preview-workflow-name"
};
var _hoisted_2 = ["onClick"];
var _hoisted_3 = { key: 1 };
var _hoisted_4 = ["onClick"];
var PromotionWorkflowLinks_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionWorkflowLinks",
	props: {
		workflows: {},
		list: { type: Boolean },
		plain: { type: Boolean }
	},
	emits: ["inspect"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const parts = computed(() => {
			const names = new Map(props.workflows.map(({ key, name }) => [key, name]));
			return new Intl.ListFormat(i18n.locale, {
				style: "long",
				type: "conjunction"
			}).formatToParts(props.workflows.map(({ key }) => key)).map((part) => part.type === "element" ? {
				key: part.value,
				text: names.get(part.value) ?? part.value
			} : { text: part.value });
		});
		return (_ctx, _cache) => {
			return __props.list ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.list)
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.workflows, (workflow) => {
				return openBlock(), createElementBlock(Fragment, { key: workflow.key }, [__props.plain ? (openBlock(), createElementBlock("span", _hoisted_1, toDisplayString(workflow.name), 1)) : (openBlock(), createElementBlock("button", {
					key: 1,
					type: "button",
					class: normalizeClass(_ctx.$style.link),
					"data-test-id": "promotion-preview-workflow-link",
					onClick: ($event) => emit("inspect", workflow.key)
				}, toDisplayString(workflow.name), 11, _hoisted_2))], 64);
			}), 128))], 2)) : (openBlock(), createElementBlock("span", _hoisted_3, [(openBlock(true), createElementBlock(Fragment, null, renderList(parts.value, (part, index) => {
				return openBlock(), createElementBlock(Fragment, { key: index }, [part.key && !__props.plain ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: normalizeClass(_ctx.$style.link),
					"data-test-id": "promotion-preview-workflow-link",
					onClick: ($event) => part.key && emit("inspect", part.key)
				}, toDisplayString(part.text), 11, _hoisted_4)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(part.text), 1)], 64))], 64);
			}), 128))]));
		};
	}
}), [["__cssModules", { "$style": {
	list: "_list_10bqc_1",
	link: "_link_10bqc_9"
} }]]);
export { indexBlockers as a, isWarningDependency as c, listOnlyDependencies as d, scopeCheck as f, touchesDestructiveChange as g, toOperationRequest as h, crossProjectMoveBlockers as i, listBlockers as l, scopeToSelection as m, usePromotionPreviewLabels as n, indexByWorkflow as o, scopeNonBlockingToSelection as p, blockersOf as r, isBlocking as s, PromotionWorkflowLinks_default as t, listDependencyBlockers as u };
