import { i as isContainer } from "./promotionPreview.tree-Uj7y_Xvt.js";
// ../../modules/promotions/frontend/src/promotionPreview.selection.ts
var initialSelectionState = {
	mode: "default",
	selected: /* @__PURE__ */ new Set()
};
var noKeys = /* @__PURE__ */ new Set();
function addTo(map, key, value) {
	const list = map.get(key);
	if (!list) map.set(key, [value]);
	else if (!list.includes(value)) list.push(value);
}
function buildSelectionGraph(preview, direction) {
	const resources = new Map(preview.resources.map((resource) => [resource.key, resource]));
	const outsideAccess = new Set((preview.check?.missingDependencies ?? []).filter(({ kind, group, blocking }) => kind === "credential" && group === "outside-access" && !blocking).map(({ id }) => `credential:${id}`));
	const requires = /* @__PURE__ */ new Map();
	const requiredBy = /* @__PURE__ */ new Map();
	const calls = /* @__PURE__ */ new Map();
	const calledBy = /* @__PURE__ */ new Map();
	for (const { workflowKey, resourceKey, included } of preview.dependencies) {
		if (!resources.has(workflowKey) || !resources.has(resourceKey)) continue;
		if (included) {
			if (!outsideAccess.has(resourceKey)) addTo(requires, workflowKey, resourceKey);
			addTo(requiredBy, resourceKey, workflowKey);
		} else {
			addTo(calls, workflowKey, resourceKey);
			addTo(calledBy, resourceKey, workflowKey);
		}
	}
	return {
		direction,
		resources,
		requires,
		requiredBy,
		outsideAccess,
		calls,
		calledBy
	};
}
function canSelect(graph, key) {
	return graph.resources.get(key)?.selectable === true;
}
function selectableKeys(graph) {
	return [...graph.resources.values()].filter((resource) => resource.selectable).map((resource) => resource.key);
}
/** The selectable resources that users can add now. */
function availableKeys(graph, disabled = noKeys) {
	return selectableKeys(graph).filter((key) => !disabled.has(key));
}
/** Projects and folders above the resource, nearest first. */
function ancestorsOf(graph, key) {
	const ancestors = [];
	const seen = /* @__PURE__ */ new Set([key]);
	let parentKey = graph.resources.get(key)?.parentKey ?? null;
	while (parentKey !== null && !seen.has(parentKey) && graph.resources.has(parentKey)) {
		ancestors.push(parentKey);
		seen.add(parentKey);
		parentKey = graph.resources.get(parentKey)?.parentKey ?? null;
	}
	return ancestors;
}
/** Resources that `key` needs, directly or through other required resources. */
function requiredClosure(graph, key) {
	const reached = [];
	const seen = /* @__PURE__ */ new Set([key]);
	const queue = [key];
	for (let index = 0; index < queue.length; index++) for (const next of graph.requires.get(queue[index]) ?? []) {
		if (seen.has(next)) continue;
		seen.add(next);
		reached.push(next);
		queue.push(next);
	}
	return reached;
}
function resolveInclusion(graph, selected) {
	const reasons = /* @__PURE__ */ new Map();
	const required = /* @__PURE__ */ new Map();
	const containers = /* @__PURE__ */ new Map();
	const called = /* @__PURE__ */ new Map();
	for (const key of selected) {
		if (!graph.resources.has(key)) continue;
		reasons.set(key, { kind: "selected" });
		for (const dependency of requiredClosure(graph, key)) addTo(required, dependency, key);
		for (const ancestor of ancestorsOf(graph, key)) if (graph.resources.get(ancestor)?.change !== "unchanged") addTo(containers, ancestor, key);
		for (const reference of graph.calls.get(key) ?? []) addTo(called, reference, key);
	}
	for (const [key, by] of required) if (!reasons.has(key)) reasons.set(key, {
		kind: "required",
		by
	});
	for (const [key, by] of containers) if (!reasons.has(key)) reasons.set(key, {
		kind: "container",
		by
	});
	for (const [key, by] of called) if (!reasons.has(key)) reasons.set(key, {
		kind: "calledOnly",
		by
	});
	return {
		included: new Set([...reasons].filter(([, reason]) => reason.kind !== "calledOnly").map(([key]) => key)),
		reasons,
		requiredBy: required
	};
}
/** Included resources that the operation changes. */
function includedChangeCount(graph, { included }) {
	return [...included].filter((key) => graph.resources.get(key)?.change !== "unchanged").length;
}
/** The included changes when every selectable resource is selected. */
function totalChangeCount(graph) {
	return includedChangeCount(graph, resolveInclusion(graph, new Set(selectableKeys(graph))));
}
function toggleSelection(state, graph, key, disabled = noKeys) {
	if (!canSelect(graph, key)) return state;
	const selected = new Set(state.selected);
	if (selected.has(key)) selected.delete(key);
	else if (disabled.has(key)) return state;
	else selected.add(key);
	return {
		mode: "custom",
		selected
	};
}
/**
* The selectable resources inside a project or folder, at any depth. Credentials have their own
* group, so the checkbox of a project neither shows nor toggles them.
*/
function selectableDescendants(graph, containerKey) {
	return selectableKeys(graph).filter((key) => graph.resources.get(key)?.type !== "credential" && ancestorsOf(graph, key).includes(containerKey));
}
/** What the checkbox of a project or folder selects: the container itself and everything in it. */
function containerKeys(graph, containerKey) {
	const descendants = selectableDescendants(graph, containerKey);
	return canSelect(graph, containerKey) ? [containerKey, ...descendants] : descendants;
}
/**
* A project or folder shows the state of itself and the selectable resources inside it. A
* disabled resource counts only while it is selected, because users cannot add it.
*/
function containerCheckState(graph, selected, containerKey, disabled = noKeys) {
	const keys = containerKeys(graph, containerKey).filter((key) => !disabled.has(key) || selected.has(key));
	const count = keys.filter((key) => selected.has(key)).length;
	if (count === 0) return "unchecked";
	return count === keys.length ? "checked" : "indeterminate";
}
/**
* The checkbox of a resource in the tree and on its change card. Workflows toggle themselves,
* projects and folders toggle themselves and everything inside them, and dependencies stay
* read-only: they are checked while a selected workflow needs them.
*/
function selectionCheck(graph, resource, state) {
	const { selected, inclusion, disabled, locked } = state;
	if (isContainer(resource)) {
		const check = containerCheckState(graph, selected, resource.key, disabled);
		const canAdd = containerKeys(graph, resource.key).some((key) => !disabled.has(key));
		return {
			checked: check === "checked",
			indeterminate: check === "indeterminate",
			disabled: locked || !canAdd && check === "unchecked"
		};
	}
	if (resource.selectable && inclusion.requiredBy.has(resource.key)) return {
		checked: true,
		indeterminate: false,
		disabled: true
	};
	if (resource.selectable) {
		const checked = selected.has(resource.key);
		return {
			checked,
			indeterminate: false,
			disabled: locked || !checked && disabled.has(resource.key)
		};
	}
	return {
		checked: inclusion.included.has(resource.key),
		indeterminate: false,
		disabled: true
	};
}
/**
* Selects a project or folder and every resource inside it that users can add, or clears them
* all when those are selected.
*/
function toggleContainer(state, graph, containerKey, disabled = noKeys) {
	const keys = containerKeys(graph, containerKey);
	const available = keys.filter((key) => !disabled.has(key));
	const selected = new Set(state.selected);
	if (available.every((key) => selected.has(key))) for (const key of keys) selected.delete(key);
	else for (const key of available) selected.add(key);
	return {
		mode: "custom",
		selected
	};
}
/** The members of a group that a header click can add or clear. A locked resource is left out. */
function availableMembers(graph, inclusion, members, disabled) {
	return members.filter((key) => canSelect(graph, key) && !disabled.has(key) && !inclusion.requiredBy.has(key));
}
/**
* What the header of a group shows. `members` are the resources that the group counts. Users can
* toggle a group only when it holds a resource that they can select.
*/
function groupCheck(graph, inclusion, members, disabled = noKeys) {
	const included = members.filter((key) => inclusion.included.has(key)).length;
	const state = included === 0 ? "unchecked" : included === members.length ? "checked" : "indeterminate";
	const canToggle = availableMembers(graph, inclusion, members, disabled).length > 0;
	return {
		state,
		included,
		total: members.length,
		canToggle
	};
}
/**
* Selects every resource of the group that users can add, or clears the group when all of them
* are included. A resource that a selected resource needs is locked, so the header leaves it alone
* and it keeps its own selection.
*/
function toggleGroup(state, graph, inclusion, members, disabled = noKeys) {
	const available = availableMembers(graph, inclusion, members, disabled);
	if (available.length === 0) return state;
	const selected = new Set(state.selected);
	if (available.every((key) => inclusion.included.has(key))) for (const key of available) selected.delete(key);
	else for (const key of available) selected.add(key);
	return {
		mode: "custom",
		selected
	};
}
/** Adds every resource that users can add. Selected disabled resources stay selected. */
function selectAll(state, graph, disabled = noKeys) {
	const kept = [...state.selected].filter((key) => canSelect(graph, key));
	return {
		mode: "custom",
		selected: /* @__PURE__ */ new Set([...kept, ...availableKeys(graph, disabled)])
	};
}
function clearSelection() {
	return {
		mode: "custom",
		selected: /* @__PURE__ */ new Set()
	};
}
/**
* Applies a newly loaded preview. A default selection follows the preview: it holds every changed
* resource that users can add, and keeps a selected resource that became disabled, so the page
* never removes a selected workflow on its own. A custom selection keeps the keys that are still
* selectable and reports the others.
*/
function applyPreview(state, graph, disabled = noKeys) {
	if (state.mode === "default") {
		const carriesChange = (key) => (graph.requires.get(key) ?? []).some((dependencyKey) => {
			const dependency = graph.resources.get(dependencyKey);
			return dependency !== void 0 && dependency.change !== "unchanged" && !dependency.selectable;
		});
		const selected = selectableKeys(graph).filter((key) => state.selected.has(key) || !disabled.has(key) && (graph.resources.get(key)?.change !== "unchanged" || carriesChange(key)));
		return {
			state: {
				mode: "default",
				selected: new Set(selected)
			},
			dropped: []
		};
	}
	const kept = [...state.selected].filter((key) => canSelect(graph, key));
	const dropped = [...state.selected].filter((key) => !canSelect(graph, key));
	return {
		state: {
			mode: "custom",
			selected: new Set(kept)
		},
		dropped
	};
}
export { groupCheck as a, resolveInclusion as c, selectionCheck as d, toggleContainer as f, totalChangeCount as h, clearSelection as i, selectAll as l, toggleSelection as m, availableKeys as n, includedChangeCount as o, toggleGroup as p, buildSelectionGraph as r, initialSelectionState as s, applyPreview as t, selectableKeys as u };
