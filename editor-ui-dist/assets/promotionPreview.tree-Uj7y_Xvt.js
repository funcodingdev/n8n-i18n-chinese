// ../../modules/promotions/frontend/src/promotionPreview.tree.ts
/** The groups of a dependency that a Promote does not carry, and that the tree shows as locked. */
var LOCKED_GROUPS = /* @__PURE__ */ new Set([
	"personal",
	"outside-access",
	"other-project"
]);
/**
* Sub-workflows come first, next to the workflows. The others follow the project tabs:
* credentials, variables, data tables. Tags come last.
*/
var GROUP_ORDER = [
	"subWorkflow",
	"credential",
	"variable",
	"dataTable",
	"tag"
];
var RESOURCE_ICONS = {
	project: "layers",
	folder: "folder",
	workflow: "workflow",
	credential: "key-round",
	dataTable: "table",
	variable: "variable",
	tag: "tags"
};
function resourceIcon(type) {
	return RESOURCE_ICONS[type];
}
/** Projects and folders hold other resources. */
var isContainer = (resource) => resource.type === "project" || resource.type === "folder";
/** Projects and folders without a change only give structure. They get no change card. */
function hasCard(resource) {
	return !isContainer(resource) || resource.change !== "unchanged";
}
/** The dependency group of a resource, or `null` when it belongs to the project hierarchy. */
function groupOf(resource) {
	switch (resource.type) {
		case "project":
		case "folder": return null;
		case "workflow": return resource.parentKey === null ? "subWorkflow" : null;
		default: return resource.type;
	}
}
function byFolderThenName(a, b) {
	return Number(b.type === "folder") - Number(a.type === "folder") || a.name.localeCompare(b.name) || a.key.localeCompare(b.key);
}
function toItem(resource, children, locked) {
	return {
		id: resource.key,
		label: resource.name,
		icon: resourceIcon(resource.type),
		kind: "resource",
		...children && children.length > 0 ? { children } : {},
		...locked ? { locked } : {}
	};
}
/** A credential that the Promote cannot carry. It has no resource, so the tree adds a row for it. */
function lockedCredentialItem(dependency) {
	const { kind, group, accessible, project } = dependency;
	return {
		id: `locked:credential:${dependency.id ?? dependency.name}`,
		label: dependency.name,
		icon: resourceIcon("credential"),
		kind: "resource",
		locked: {
			kind,
			group,
			accessible,
			...project ? { project } : {}
		}
	};
}
function hierarchyItems(resources) {
	const keys = new Set(resources.map((resource) => resource.key));
	const childrenOf = /* @__PURE__ */ new Map();
	for (const resource of resources) {
		const parentKey = resource.parentKey !== null && keys.has(resource.parentKey) ? resource.parentKey : null;
		const siblings = childrenOf.get(parentKey) ?? [];
		siblings.push(resource);
		childrenOf.set(parentKey, siblings);
	}
	const build = (parentKey) => (childrenOf.get(parentKey) ?? []).sort(byFolderThenName).map((resource) => toItem(resource, build(resource.key)));
	return build(null);
}
function changedWithParents(resources) {
	const byKey = new Map(resources.map((resource) => [resource.key, resource]));
	const kept = /* @__PURE__ */ new Set();
	for (const resource of resources) {
		if (resource.change === "unchanged") continue;
		let current = resource;
		while (current && !kept.has(current.key)) {
			kept.add(current.key);
			current = current.parentKey === null ? void 0 : byKey.get(current.parentKey);
		}
	}
	return resources.filter(({ key }) => kept.has(key));
}
/**
* The workflows of other projects, as locked rows. One that belongs to a project that the user may
* know is under a row with the name of the project. The others share one row, "Other projects",
* which comes last. The tree never shows an owner.
*/
function outsideWorkflowRows(resources, dependencies, known, otherProjectsLabel) {
	const dependencyOf = new Map(dependencies.flatMap((entry) => entry.kind === "workflow" && entry.id ? [[`workflow:${entry.id}`, entry]] : []));
	const outside = [...resources.map((resource) => {
		const entry = dependencyOf.get(resource.key);
		return {
			item: toItem(resource, void 0, entry ? {
				kind: entry.kind,
				group: entry.group,
				accessible: entry.accessible,
				project: entry.project
			} : {
				kind: "workflow",
				group: "outside-access",
				accessible: false
			}),
			project: entry?.project
		};
	}), ...dependencies.filter((entry) => entry.kind === "workflow" && LOCKED_GROUPS.has(entry.group) && !(entry.id && known.has(`workflow:${entry.id}`))).map((entry) => ({
		item: {
			id: `locked:workflow:${entry.id ?? entry.name}`,
			label: entry.name,
			icon: resourceIcon("workflow"),
			kind: "resource",
			locked: {
				kind: entry.kind,
				group: entry.group,
				accessible: entry.accessible,
				...entry.project ? { project: entry.project } : {}
			}
		},
		project: entry.project
	}))];
	if (outside.length === 0) return [];
	const byProject = /* @__PURE__ */ new Map();
	const others = [];
	for (const { item, project } of outside) {
		if (!project) {
			others.push(item);
			continue;
		}
		const entry = byProject.get(project.id) ?? {
			name: project.name,
			items: []
		};
		entry.items.push(item);
		byProject.set(project.id, entry);
	}
	const byLabel = (a, b) => a.label.localeCompare(b.label);
	const row = (id, label, items, plain = "project") => ({
		id: `locked-project:${id}`,
		label,
		icon: resourceIcon("project"),
		kind: "resource",
		plain,
		children: items.sort(byLabel)
	});
	return [...[...byProject].sort(([, a], [, b]) => a.name.localeCompare(b.name)).map(([id, { name, items }]) => row(id, name, items)), ...others.length > 0 ? [row("other", otherProjectsLabel, others, "otherProjects")] : []];
}
function buildPreviewTree(preview, labels, dependencies = []) {
	const listedWorkflows = new Set(dependencies.flatMap((entry) => entry.kind === "workflow" && entry.id ? [`workflow:${entry.id}`] : []));
	const hierarchy = [];
	const outsideResources = [];
	const groups = /* @__PURE__ */ new Map();
	for (const resource of preview.resources) {
		const group = groupOf(resource);
		if (group === null) hierarchy.push(resource);
		else if (group === "subWorkflow" && listedWorkflows.has(resource.key)) outsideResources.push(resource);
		else {
			const members = groups.get(group) ?? [];
			members.push(resource);
			groups.set(group, members);
		}
	}
	const sections = [];
	const known = new Set(preview.resources.map(({ key }) => key));
	const outsideRows = outsideWorkflowRows(outsideResources, dependencies, known, labels.otherProjects);
	if (hierarchy.some(({ type }) => type === "workflow")) sections.push({
		id: "section:workflows",
		label: labels.workflows,
		kind: "section",
		children: [...hierarchyItems(hierarchy), ...outsideRows],
		memberKeys: hierarchy.filter(({ type }) => type === "workflow").map(({ key }) => key)
	});
	else sections.push(...hierarchyItems(changedWithParents(hierarchy)), ...outsideRows);
	const lockedCredentials = dependencies.filter((entry) => entry.kind === "credential" && LOCKED_GROUPS.has(entry.group) && !(entry.id && known.has(`credential:${entry.id}`))).sort((a, b) => a.name.localeCompare(b.name)).map(lockedCredentialItem);
	for (const group of GROUP_ORDER) {
		const members = groups.get(group) ?? [];
		const locked = group === "credential" ? lockedCredentials : [];
		if (members.length === 0 && locked.length === 0) continue;
		sections.push({
			id: `group:${group}`,
			label: labels.group(group),
			kind: "section",
			children: [...[...members].sort(byFolderThenName).map((resource) => toItem(resource)), ...locked],
			memberKeys: members.map(({ key }) => key)
		});
	}
	return sections;
}
/** The order of the change cards. It follows the tree, so the tree and the cards agree. */
function cardOrder(items, resources) {
	return flattenPreviewTree(items).map(({ item }) => item).filter((item) => {
		const resource = resources.get(item.id);
		return item.kind === "resource" && resource !== void 0 && hasCard(resource);
	}).map((item) => item.id);
}
/** The rows of the tree, top to bottom. */
function flattenPreviewTree(items, indent = 0) {
	return items.flatMap((item) => [{
		item,
		indent
	}, ...item.children ? flattenPreviewTree(item.children, item.kind === "resource" ? indent + 1 : indent) : []]);
}
export { resourceIcon as a, isContainer as i, cardOrder as n, flattenPreviewTree as r, buildPreviewTree as t };
