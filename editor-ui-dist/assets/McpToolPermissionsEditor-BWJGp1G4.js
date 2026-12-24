import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { PR as DropdownMenu_default, XL as N8nOption_default, YL as N8nSelect_default, ag as useMessage, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, xz as useI18n, yR as N8nCallout_default } from "./app-f9PnIkQ4.js";
// src/features/shared/toolsConnection/McpConnectionStatusCallout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/shared/toolsConnection/McpConnectionStatusCallout.vue
var McpConnectionStatusCallout_default = /* @__PURE__ */ defineComponent({
	__name: "McpConnectionStatusCallout",
	props: { failureReason: {} },
	emits: ["reconnect", "retry"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const failureMessageKey = computed(() => {
			switch (props.failureReason) {
				case "authentication": return "tools.connection.failure.authentication";
				case "server_unavailable": return "tools.connection.failure.serverUnavailable";
				default: return "tools.connection.failure.unknown";
			}
		});
		const recoveryActionKey = computed(() => props.failureReason === "authentication" ? "tools.connection.action.reconnect" : "generic.retry");
		function recover() {
			if (props.failureReason === "authentication") emit("reconnect");
			else emit("retry");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: "danger",
				"data-test-id": "tools-connection-failure"
			}, {
				actions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "small",
					"data-test-id": "tools-connection-recovery",
					onClick: recover
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(recoveryActionKey.value)), 1)]),
					_: 1
				})]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(failureMessageKey.value)) + " ", 1)]),
				_: 1
			});
		};
	}
});
// src/features/shared/toolsConnection/McpDetailBody.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["href"];
var _hoisted_2$1 = { key: 1 };
var _hoisted_3$1 = {
	key: 2,
	"aria-hidden": "true"
};
var McpDetailBody_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpDetailBody",
	props: { item: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const usesAiGateway = computed(() => {
			const credentials = props.item.credentials ?? [];
			return credentials.some(({ aiGateway, credentialId }) => aiGateway && credentialId === "__AI_GATEWAY_MANAGED__") || credentials.length > 0 && credentials.every(({ aiGateway }) => aiGateway);
		});
		const hasPublisher = computed(() => usesAiGateway.value || Boolean(props.item.publisher));
		const hasMetadata = computed(() => hasPublisher.value || Boolean(props.item.version));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.identity) }, [createVNode(unref(N8nText_default), {
				class: normalizeClass(_ctx.$style.serverName),
				tag: "h3"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(usesAiGateway.value ? "tools.connection.detail.aiGatewayServer" : __props.item.isOfficial ? "tools.connection.detail.officialServer" : "tools.connection.detail.server", { interpolate: { service: __props.item.title } })), 1)]),
				_: 1
			}, 8, ["class"]), hasMetadata.value ? (openBlock(), createElementBlock("p", {
				key: 0,
				class: normalizeClass(_ctx.$style.metadata),
				"data-test-id": "tools-connection-detail-metadata"
			}, [
				usesAiGateway.value ? (openBlock(), createElementBlock("span", {
					key: 0,
					class: normalizeClass(_ctx.$style.publisher)
				}, toDisplayString(unref(i18n).baseText("tools.connection.detail.maintainedByN8n")), 3)) : __props.item.publisher ? (openBlock(), createElementBlock("span", {
					key: 1,
					class: normalizeClass(_ctx.$style.publisher)
				}, [createTextVNode(toDisplayString(unref(i18n).baseText("tools.connection.detail.publishedBy")) + " ", 1), __props.item.publisher.url ? (openBlock(), createElementBlock("a", {
					key: 0,
					href: __props.item.publisher.url,
					target: "_blank",
					rel: "noopener noreferrer",
					class: normalizeClass(_ctx.$style.metadataLink)
				}, toDisplayString(__props.item.publisher.name), 11, _hoisted_1$1)) : (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(__props.item.publisher.name), 1))], 2)) : createCommentVNode("", true),
				hasPublisher.value && __props.item.version ? (openBlock(), createElementBlock("span", _hoisted_3$1, "\xA0·\xA0")) : createCommentVNode("", true),
				__props.item.version ? (openBlock(), createElementBlock("span", {
					key: 3,
					class: normalizeClass(_ctx.$style.version)
				}, toDisplayString(unref(i18n).baseText("tools.connection.detail.versionValue", { interpolate: { version: __props.item.version } })), 3)) : createCommentVNode("", true)
			], 2)) : createCommentVNode("", true)], 2), __props.item.longDescription ? (openBlock(), createElementBlock("p", {
				key: 0,
				class: normalizeClass(_ctx.$style.description),
				"data-test-id": "tools-connection-detail-description"
			}, toDisplayString(__props.item.longDescription), 3)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_eqtqb_1",
	identity: "_identity_eqtqb_7",
	serverName: "_serverName_eqtqb_14",
	metadata: "_metadata_eqtqb_22",
	publisher: "_publisher_eqtqb_33",
	version: "_version_eqtqb_39",
	metadataLink: "_metadataLink_eqtqb_43",
	description: "_description_eqtqb_52"
} }]]);
// src/features/shared/toolsConnection/normalizeMcpToolKeys.ts
var STRICTNESS = {
	always_allow: 0,
	require_approval: 1,
	blocked: 2
};
var MAX_TOOL_NAME_LENGTH = 64;
function sanitizeToolKey(name) {
	let key = name.replace(/[^a-zA-Z0-9_-]+/g, "_");
	if (key.length > MAX_TOOL_NAME_LENGTH) key = key.slice(0, MAX_TOOL_NAME_LENGTH).replace(/[_-]+$/, "");
	return key;
}
/**
* The runtime applies per-tool permissions saved under the server-prefixed name
* (`<server>_<tool>`) as well as under the raw tool name. Move those onto the raw tool name so
* the editor shows, and can change, the permission that is in effect. When several keys apply
* to one tool the stricter permission is kept. An exact name belongs only to its listed tool.
* Keys that match no listed tool are kept as is.
*/
function normalizeMcpToolKeys(permissions, toolIds, serverName) {
	if (!serverName) return { ...permissions };
	const rawToolNames = new Set(toolIds);
	const next = { ...permissions };
	for (const id of toolIds) {
		const prefixed = `${serverName}_${id}`;
		const aliases = [.../* @__PURE__ */ new Set([prefixed, sanitizeToolKey(prefixed)])].filter((key) => !rawToolNames.has(key));
		const matched = [id, ...aliases].filter((key) => Object.hasOwn(permissions, key)).map((key) => permissions[key]);
		if (matched.length === 0) continue;
		for (const alias of aliases) delete next[alias];
		next[id] = matched.reduce((a, b) => STRICTNESS[a] >= STRICTNESS[b] ? a : b);
	}
	return next;
}
// src/features/shared/toolsConnection/PermissionDropdown.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
// src/features/shared/toolsConnection/PermissionDropdown.vue
var PermissionDropdown_default = /* @__PURE__ */ defineComponent({
	__name: "PermissionDropdown",
	props: {
		modelValue: {},
		custom: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		excludePermissions: { default: () => [] },
		dataTestId: { default: void 0 }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const open = ref(false);
		const permissions = [
			"always_allow",
			"require_approval",
			"blocked"
		];
		const labels = computed(() => ({
			always_allow: i18n.baseText("tools.connection.permissions.alwaysAllow"),
			require_approval: i18n.baseText("tools.connection.permissions.requireApproval"),
			blocked: i18n.baseText("tools.connection.permissions.blocked")
		}));
		const selectedLabel = computed(() => props.custom ? i18n.baseText("tools.connection.permissions.custom") : labels.value[props.modelValue]);
		const items = computed(() => permissions.filter((permission) => !props.excludePermissions.includes(permission)).map((id) => ({
			id,
			label: labels.value[id],
			checked: !props.custom && id === props.modelValue
		})));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DropdownMenu_default), {
				modelValue: open.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				items: items.value,
				disabled: __props.disabled,
				"data-test-id": __props.dataTestId,
				placement: "bottom-end",
				onSelect: _cache[1] || (_cache[1] = ($event) => emit("update:modelValue", $event))
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "small",
					disabled: __props.disabled
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(selectedLabel.value) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "chevron-down",
						size: "small"
					})]),
					_: 1
				}, 8, ["disabled"])]),
				_: 1
			}, 8, [
				"modelValue",
				"items",
				"disabled",
				"data-test-id"
			]);
		};
	}
});
// src/features/shared/toolsConnection/McpToolPermissionsEditor.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["data-disabled"];
var _hoisted_2 = ["data-disabled"];
var _hoisted_3 = ["data-test-id"];
var McpToolPermissionsEditor_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpToolPermissionsEditor",
	props: {
		actor: { default: "assistant" },
		availableTools: {},
		modelValue: {},
		serverTitle: {},
		serverName: {},
		status: {},
		excludePermissions: { default: () => [] }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const message = useMessage();
		const categories = ref({ ...props.modelValue.categories });
		const expandedCategories = ref({});
		function toDisplayedToolPermissions(tools) {
			return normalizeMcpToolKeys(tools ?? {}, props.availableTools.map((tool) => tool.id), props.serverName);
		}
		const toolPermissions = ref(toDisplayedToolPermissions(props.modelValue.tools));
		watch(() => [props.modelValue, props.availableTools], ([settings]) => {
			categories.value = { ...settings.categories };
			toolPermissions.value = toDisplayedToolPermissions(settings.tools);
		}, { deep: true });
		watch(() => props.status, (status) => {
			if (status !== "connected") expandedCategories.value = {};
		});
		const arePermissionsDisabled = computed(() => props.status !== "connected");
		const writeConfirmationDescriptionKey = computed(() => props.actor === "agent" ? "tools.connection.permissions.write.confirm.description.agent" : "tools.connection.permissions.write.confirm.description.assistant");
		const permissionOptions = computed(() => [
			{
				value: "always_allow",
				label: i18n.baseText("tools.connection.permissions.alwaysAllow")
			},
			{
				value: "require_approval",
				label: i18n.baseText("tools.connection.permissions.requireApproval")
			},
			{
				value: "blocked",
				label: i18n.baseText("tools.connection.permissions.blocked")
			}
		].filter((option) => !props.excludePermissions.includes(option.value)));
		const categoryContent = {
			read: {
				title: "tools.connection.permissions.read.title",
				description: "tools.connection.permissions.read.description"
			},
			write: {
				title: "tools.connection.permissions.write.title",
				description: "tools.connection.permissions.write.description"
			}
		};
		const groups = computed(() => ["read", "write"].map((category) => ({
			category,
			title: i18n.baseText(categoryContent[category].title),
			description: i18n.baseText(categoryContent[category].description),
			tools: props.availableTools.filter((tool) => (tool.category ?? "write") === category)
		})));
		function emitSettings() {
			emit("update:modelValue", {
				categories: { ...categories.value },
				...Object.keys(toolPermissions.value).length > 0 ? { tools: { ...toolPermissions.value } } : {}
			});
		}
		async function updateCategory(category, permission) {
			if (category === "write" && permission === "always_allow" && categories.value.write !== "always_allow") {
				const writeToolCount = props.availableTools.filter((tool) => (tool.category ?? "write") === "write").length;
				if (await message.confirm(i18n.baseText(writeConfirmationDescriptionKey.value, { interpolate: {
					server: props.serverTitle,
					count: writeToolCount
				} }), {
					title: i18n.baseText("tools.connection.permissions.write.confirm.title"),
					confirmButtonText: i18n.baseText("tools.connection.permissions.write.confirm.keepAsk"),
					cancelButtonText: i18n.baseText("tools.connection.permissions.write.confirm.allow")
				}) !== "cancel") return;
			}
			categories.value[category] = permission;
			const next = { ...toolPermissions.value };
			for (const tool of props.availableTools) if ((tool.category ?? "write") === category) delete next[tool.id];
			toolPermissions.value = next;
			emitSettings();
		}
		function updateTool(toolId, category, permission) {
			const next = { ...toolPermissions.value };
			if (permission === categories.value[category]) delete next[toolId];
			else next[toolId] = permission;
			toolPermissions.value = next;
			emitSettings();
		}
		function isPermission(value) {
			return value === "always_allow" || value === "require_approval" || value === "blocked";
		}
		function onToolChange(toolId, category, value) {
			if (isPermission(value)) updateTool(toolId, category, value);
		}
		function hasCategoryOverrides(category) {
			return props.availableTools.some((tool) => (tool.category ?? "write") === category && toolPermissions.value[tool.id] !== void 0);
		}
		function isExpanded(category) {
			return !arePermissionsDisabled.value && (expandedCategories.value[category] ?? (props.actor === "agent" && hasCategoryOverrides(category)));
		}
		function toggleCategory(category) {
			const expanded = !isExpanded(category);
			if (props.actor === "agent") expandedCategories.value[category] = expanded;
			else expandedCategories.value = { [category]: expanded };
		}
		function isCategoryDisabled(tools) {
			return arePermissionsDisabled.value || tools.length === 0;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createVNode(unref(N8nText_default), {
				class: normalizeClass(_ctx.$style.fieldLabel),
				tag: "h3",
				size: "medium",
				bold: ""
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("tools.connection.permissions.title")), 1)]),
				_: 1
			}, 8, ["class"])], 2), createBaseVNode("div", {
				class: normalizeClass([
					_ctx.$style.permissionGroups,
					{ [_ctx.$style.joined]: !!_ctx.$slots["after-permissions"] },
					{ [_ctx.$style.permissionGroupsDisabled]: arePermissionsDisabled.value }
				]),
				"data-disabled": arePermissionsDisabled.value || void 0
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
				return openBlock(), createElementBlock("div", {
					key: group.category,
					class: normalizeClass([_ctx.$style.permissionGroup, { [_ctx.$style.permissionGroupDisabled]: !arePermissionsDisabled.value && group.tools.length === 0 }]),
					"data-disabled": group.tools.length === 0 || void 0
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.groupHeader) }, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.groupSummary) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.groupTitle) }, [createVNode(unref(N8nText_default), { class: normalizeClass(_ctx.$style.groupTitleText) }, {
						default: withCtx(() => [createTextVNode(toDisplayString(group.title), 1)]),
						_: 2
					}, 1032, ["class"]), createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.countBadge),
						"data-test-id": `tools-connection-count-${group.category}`
					}, [createVNode(unref(N8nText_default), {
						size: "xsmall",
						bold: "",
						compact: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(arePermissionsDisabled.value ? "—" : group.tools.length), 1)]),
						_: 2
					}, 1024)], 10, _hoisted_3)], 2), createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(group.description), 1)]),
						_: 2
					}, 1024)], 2),
					createVNode(PermissionDropdown_default, {
						class: normalizeClass(_ctx.$style.permissionSelect),
						"model-value": categories.value[group.category],
						custom: hasCategoryOverrides(group.category),
						disabled: isCategoryDisabled(group.tools),
						"exclude-permissions": __props.excludePermissions,
						"data-test-id": `tools-connection-permission-${group.category}`,
						"onUpdate:modelValue": ($event) => updateCategory(group.category, $event)
					}, null, 8, [
						"class",
						"model-value",
						"custom",
						"disabled",
						"exclude-permissions",
						"data-test-id",
						"onUpdate:modelValue"
					]),
					createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						"icon-only": "",
						disabled: isCategoryDisabled(group.tools),
						"aria-label": group.title,
						"aria-expanded": isExpanded(group.category),
						onClick: ($event) => toggleCategory(group.category)
					}, {
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: isExpanded(group.category) ? "chevron-up" : "chevron-down",
							size: 16
						}, null, 8, ["icon"])]),
						_: 2
					}, 1032, [
						"disabled",
						"aria-label",
						"aria-expanded",
						"onClick"
					])
				], 2), isExpanded(group.category) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.toolList)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.tools, (tool) => {
					return openBlock(), createElementBlock("div", {
						key: tool.id,
						class: normalizeClass(_ctx.$style.toolRow)
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolSummary) }, [createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(tool.name), 1)]),
						_: 2
					}, 1024), tool.description ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						class: normalizeClass(_ctx.$style.toolDescription),
						title: tool.description,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(tool.description), 1)]),
						_: 2
					}, 1032, ["class", "title"])) : createCommentVNode("", true)], 2), createVNode(unref(N8nSelect_default), {
						class: normalizeClass(_ctx.$style.permissionSelect),
						"model-value": toolPermissions.value[tool.id] ?? categories.value[group.category],
						size: "small",
						disabled: arePermissionsDisabled.value,
						"onUpdate:modelValue": ($event) => onToolChange(tool.id, group.category, $event)
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(permissionOptions.value, (option) => {
							return openBlock(), createBlock(unref(N8nOption_default), {
								key: option.value,
								value: option.value,
								label: option.label
							}, null, 8, ["value", "label"]);
						}), 128))]),
						_: 1
					}, 8, [
						"class",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					])], 2);
				}), 128))], 2)) : createCommentVNode("", true)], 10, _hoisted_2);
			}), 128)), renderSlot(_ctx.$slots, "after-permissions", { disabled: arePermissionsDisabled.value })], 10, _hoisted_1)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_108ti_1",
	field: "_field_108ti_2",
	permissionGroups: "_permissionGroups_108ti_3",
	permissionGroup: "_permissionGroup_108ti_3",
	groupSummary: "_groupSummary_108ti_5",
	toolSummary: "_toolSummary_108ti_6",
	fieldLabel: "_fieldLabel_108ti_19",
	joined: "_joined_108ti_27",
	permissionGroupsDisabled: "_permissionGroupsDisabled_108ti_43",
	permissionGroupDisabled: "_permissionGroupDisabled_108ti_47",
	groupHeader: "_groupHeader_108ti_57",
	groupTitle: "_groupTitle_108ti_76",
	groupTitleText: "_groupTitleText_108ti_82",
	countBadge: "_countBadge_108ti_86",
	toolList: "_toolList_108ti_99",
	toolRow: "_toolRow_108ti_107",
	toolDescription: "_toolDescription_108ti_114",
	permissionSelect: "_permissionSelect_108ti_122"
} }]]);
export { McpDetailBody_default as n, McpConnectionStatusCallout_default as r, McpToolPermissionsEditor_default as t };
