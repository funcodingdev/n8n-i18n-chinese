import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Xd as withKeys, _f as init_runtime_core_esm_bundler, ad as useMutationObserver, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lp as shallowRef, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sd as usePreferredDark, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Ag as fetchCredentialTypeSummaries, CL as N8nSelectedItemsInfo_default, ND as useRootStore, Pg as fetchNodeTypeSummaries, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, xz as useI18n } from "./app-B14ub3uy.js";
// ../../modules/type-availability-policies/frontend/src/policy-access/accessDisplay.ts
/** The label of each access, as the instance policy table and its dialogs show it. */
var ACCESS_LABEL_KEY = {
	allow: "typeAvailabilityPolicies.instancePolicy.table.access.allow",
	deny: "typeAvailabilityPolicies.instancePolicy.table.access.deny",
	delegate: "typeAvailabilityPolicies.instancePolicy.table.access.delegate"
};
/** The props of `N8nIcon` for each access. */
var ACCESS_ICON = {
	allow: {
		icon: "check",
		color: "success"
	},
	deny: {
		icon: "lock",
		color: "danger"
	},
	delegate: {
		icon: "lock-unlocked",
		color: "secondary"
	}
};
// ../../modules/type-availability-policies/frontend/src/components/PolicySelectionBar.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var PolicySelectionBar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PolicySelectionBar",
	props: {
		count: {},
		canRestrict: {
			type: Boolean,
			default: true
		},
		canAllow: {
			type: Boolean,
			default: true
		},
		showDelegate: {
			type: Boolean,
			default: false
		},
		canDelegate: {
			type: Boolean,
			default: true
		},
		busy: { type: Boolean }
	},
	emits: [
		"restrict",
		"delegate",
		"allow",
		"clear"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const announcement = ref("");
		watch(() => props.count, (count, previous) => {
			if (count > 0) announcement.value = i18n.baseText("typeAvailabilityPolicies.instancePolicy.bulk.announce", {
				adjustToNumber: count,
				interpolate: { count: String(count) }
			});
			else if (previous > 0) announcement.value = i18n.baseText("typeAvailabilityPolicies.instancePolicy.bulk.cleared");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.root),
				onKeydown: _cache[4] || (_cache[4] = withKeys(($event) => emit("clear"), ["esc"]))
			}, [createBaseVNode("span", {
				role: "status",
				"aria-live": "polite",
				"aria-atomic": "true",
				class: normalizeClass(_ctx.$style.status),
				"data-test-id": "policy-bulk-status"
			}, toDisplayString(announcement.value), 3), createVNode(unref(N8nSelectedItemsInfo_default), {
				role: "group",
				"aria-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.toolbarLabel"),
				class: normalizeClass(_ctx.$style.bar),
				"selected-count": __props.count,
				onClearSelection: _cache[3] || (_cache[3] = ($event) => emit("clear"))
			}, {
				actions: withCtx(() => [
					renderSlot(_ctx.$slots, "actions"),
					!_ctx.$slots.actions ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "outline",
						disabled: !__props.canRestrict || __props.busy,
						"focusable-when-disabled": "",
						"data-test-id": "policy-bulk-restrict",
						"data-attr": "policy-bulk-restrict",
						label: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.restrict"),
						onClick: _cache[0] || (_cache[0] = ($event) => emit("restrict"))
					}, null, 8, ["disabled", "label"])) : createCommentVNode("", true),
					!_ctx.$slots.actions && __props.showDelegate ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 1,
						variant: "outline",
						disabled: !__props.canDelegate || __props.busy,
						"focusable-when-disabled": "",
						"data-test-id": "policy-bulk-delegate",
						"data-attr": "policy-bulk-delegate",
						label: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.delegate"),
						onClick: _cache[1] || (_cache[1] = ($event) => emit("delegate"))
					}, null, 8, ["disabled", "label"])) : createCommentVNode("", true),
					!_ctx.$slots.actions ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 2,
						variant: "outline",
						disabled: !__props.canAllow || __props.busy,
						"focusable-when-disabled": "",
						"data-test-id": "policy-bulk-allow",
						"data-attr": "policy-bulk-allow",
						label: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.bulk.allow"),
						onClick: _cache[2] || (_cache[2] = ($event) => emit("allow"))
					}, null, 8, ["disabled", "label"])) : createCommentVNode("", true)
				]),
				_: 3
			}, 8, [
				"aria-label",
				"class",
				"selected-count"
			])], 34);
		};
	}
}), [["__cssModules", { "$style": {
	root: "_root_xv7th_1",
	status: "_status_xv7th_10",
	bar: "_bar_xv7th_20"
} }]]);
// ../../modules/type-availability-policies/frontend/src/policy-access/typeIcon.ts
var ABSOLUTE_URL = /^(https?:)?\/\//;
function themed(value, theme) {
	return typeof value === "object" ? value[theme] : value;
}
/**
* Follows the editor's icon resolution, which a module cannot import. Returns `fallback` for an icon
* this module cannot draw, and `undefined` when the type has no icon of its own.
*/
function typeIcon(type, theme, baseUrl, fallback) {
	const iconUrl = themed(type.iconUrl, theme);
	if (iconUrl) return {
		type: "file",
		src: ABSOLUTE_URL.test(iconUrl) ? iconUrl : baseUrl + iconUrl
	};
	const icon = themed(type.icon, theme);
	const color = type.iconColor ? `var(--node--icon--color--${type.iconColor})` : void 0;
	if (icon?.startsWith("fa:")) return {
		type: "icon",
		name: icon.slice(3),
		color
	};
	if (icon?.startsWith("node:")) return icon.includes(".") ? fallback : {
		type: "icon",
		name: icon,
		color
	};
}
// ../../modules/type-availability-policies/frontend/src/policy-access/credentialTypeIcon.ts
/** For a type with no icon this module can resolve, for example one that names a node type. */
var FALLBACK_TYPE_ICON = {
	type: "icon",
	name: "key-round"
};
/** Follows the editor's `CredentialIcon`, which a module cannot import. */
function credentialTypeIcon(types, name, theme, baseUrl, visited = /* @__PURE__ */ new Set()) {
	const type = types.get(name);
	if (!type || visited.has(name)) return void 0;
	visited.add(name);
	const ownIcon = typeIcon(type, theme, baseUrl, FALLBACK_TYPE_ICON);
	if (ownIcon) return ownIcon;
	for (const parent of type.extends ?? []) {
		const parentIcon = credentialTypeIcon(types, parent, theme, baseUrl, visited);
		if (parentIcon) return parentIcon;
	}
}
// ../../modules/type-availability-policies/frontend/src/policy-access/nodeTypeIcon.ts
var FALLBACK_NODE_TYPE_ICON = {
	type: "icon",
	name: "box"
};
function nodeTypeIcon(summary, theme, baseUrl) {
	return typeIcon(summary, theme, baseUrl, FALLBACK_NODE_TYPE_ICON) ?? FALLBACK_NODE_TYPE_ICON;
}
// ../../modules/type-availability-policies/frontend/src/composables/useAppliedTheme.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The theme the editor shows. The editor sets `data-theme` on the body, or removes it to follow
* the system. A module cannot read the editor's UI store, so it reads the same signal.
*/
function useAppliedTheme() {
	const prefersDark = usePreferredDark();
	const bodyTheme = ref(document.body.getAttribute("data-theme"));
	useMutationObserver(document.body, () => {
		bodyTheme.value = document.body.getAttribute("data-theme");
	}, {
		attributes: true,
		attributeFilter: ["data-theme"]
	});
	return computed(() => {
		if (bodyTheme.value === "dark" || bodyTheme.value === "light") return bodyTheme.value;
		return prefersDark.value ? "dark" : "light";
	});
}
// ../../modules/type-availability-policies/frontend/src/policy-access/useTypeDecorations.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The display names and icons of the types of one kind, looked up by type name. A type without a
* summary shows its name and a generic icon. Call `load` when the tab opens.
*
* `ready` is false until the summaries of node types load, so that the rows do not show type names
* first. Credential types never wait: their rows show at once and the names follow.
*/
function useTypeDecorations(kind) {
	const rootStore = useRootStore();
	const theme = useAppliedTheme();
	const nodeSummaries = shallowRef(null);
	const credentialSummaries = shallowRef(/* @__PURE__ */ new Map());
	const ready = computed(() => kind === "credential" || nodeSummaries.value !== null);
	const decorations = computed(() => {
		const byName = /* @__PURE__ */ new Map();
		if (kind === "node") for (const [name, summary] of nodeSummaries.value ?? []) byName.set(name, {
			displayName: summary.displayName,
			icon: nodeTypeIcon(summary, theme.value, rootStore.baseUrl)
		});
		else for (const [name, summary] of credentialSummaries.value) byName.set(name, {
			displayName: summary.displayName,
			icon: credentialTypeIcon(credentialSummaries.value, name, theme.value, rootStore.baseUrl) ?? FALLBACK_TYPE_ICON
		});
		return byName;
	});
	const fallbackIcon = kind === "node" ? FALLBACK_NODE_TYPE_ICON : FALLBACK_TYPE_ICON;
	function decorationOf(name) {
		return decorations.value.get(name) ?? {
			displayName: name,
			icon: fallbackIcon
		};
	}
	async function load() {
		try {
			if (kind === "node") nodeSummaries.value = await fetchNodeTypeSummaries(rootStore.baseUrl);
			else credentialSummaries.value = await fetchCredentialTypeSummaries(rootStore.baseUrl);
		} catch {
			if (kind === "node") nodeSummaries.value = /* @__PURE__ */ new Map();
		}
	}
	return {
		ready,
		decorationOf,
		load
	};
}
export { PolicySelectionBar_default as a, nodeTypeIcon as i, useAppliedTheme as n, ACCESS_ICON as o, FALLBACK_NODE_TYPE_ICON as r, ACCESS_LABEL_KEY as s, useTypeDecorations as t };
