import { $d as nextTick, Bd as createTextVNode, Cf as withCtx, Dd as withKeys, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Od as withModifiers, Pd as createBaseVNode, Po as RouterLink, Rd as createSlots, Ud as defineComponent, Vd as createVNode, Vo as useRoute, bd as init_runtime_dom_esm_bundler, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pf as resolveDynamicComponent, pp as normalizeClass, sf as openBlock, vp as toDisplayString, xf as watch, yf as useTemplateRef } from "./vendor-BmMVt6si.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { $ as MCP_SERVER_VIEW, $M as mcpServerSlugInput, $v as projectPermissions, A as createMcpServer, A_ as AGENT_BUILDER_VIEW, CI as N8nButton_default, DT as VIEWS, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, IT as useRootStore, J as getMcpServerPermissions, JE as ResponseError, NT as useUsersStore, P as getMcpServer, PF as N8nCard_default, QM as mcpServerSlugFromName, RF as N8nCallout_default, SF as N8nEmptyState_default, SI as N8nIconButton_default, TI as N8nIcon_default, TT as useToast, WN as DialogFooter_default, XF as N8nActionToggle_default, Y as BUILT_IN_MCP_BANNER_CALLOUT, _F as N8nInputLabel_default, eI as DropdownMenu_default, et as MCP_SETTINGS_ROUTE, fI as Input_default, gI as N8nTooltip_default, gy as get, hy as use, jT as useTelemetry, jx as useDebounce, k as checkMcpServerSlug, mT as DEBOUNCE_TIME, q as useCreateMcpServerDialog, qM as MCP_SERVER_DESCRIPTION_MAX_LENGTH, qN as Dialog_default, rI as N8nBadge_default, xI as N8nText_default, z as listMcpServers } from "./app-l3tm443v.js";
import { t as useMcpServerUrl } from "./useMcpServerUrl-D5QKOdyz.js";
// ../../modules/mcp-servers/frontend/src/components/BuiltInMcpBanner.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var BuiltInMcpBanner_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "BuiltInMcpBanner",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const usersStore = useUsersStore();
		const dismissedLocally = ref(false);
		const visible = computed(() => !dismissedLocally.value && !usersStore.isCalloutDismissed("mcpServersBuiltInBanner"));
		function openSettings() {
			router.push({ name: MCP_SETTINGS_ROUTE });
		}
		function dismiss() {
			dismissedLocally.value = true;
			usersStore.setCalloutDismissed(BUILT_IN_MCP_BANNER_CALLOUT);
			usersStore.updateUserSettings({ dismissedCallouts: {
				...usersStore.currentUser?.settings?.dismissedCallouts,
				[BUILT_IN_MCP_BANNER_CALLOUT]: true
			} }).catch(() => {});
		}
		return (_ctx, _cache) => {
			return visible.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
				key: 0,
				theme: "secondary",
				icon: "mcp",
				"data-test-id": "builtin-mcp-banner"
			}, {
				trailingContent: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.trailing) }, [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "small",
					label: unref(i18n).baseText("mcpServers.builtInBanner.action"),
					"data-test-id": "builtin-mcp-banner-action",
					"data-attr": "mcp-servers-builtin-banner-action",
					onClick: openSettings
				}, null, 8, ["label"]), createVNode(unref(N8nIconButton_default), {
					icon: "x",
					variant: "ghost",
					size: "xsmall",
					"aria-label": unref(i18n).baseText("generic.dismiss"),
					"data-test-id": "builtin-mcp-banner-dismiss",
					"data-attr": "mcp-servers-builtin-banner-dismiss",
					onClick: dismiss
				}, null, 8, ["aria-label"])], 2)]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.builtInBanner.text")) + " ", 1)]),
				_: 1
			})) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { trailing: "_trailing_45nof_1" } }]]);
// ../../modules/mcp-servers/frontend/src/components/CreateMcpServerDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var CreateMcpServerDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CreateMcpServerDialog",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const rootStore = useRootStore();
		const toast = useToast();
		const { debounce } = useDebounce();
		const latestCheck = useLatestFetch();
		const dialog = useCreateMcpServerDialog();
		const { serverUrl } = useMcpServerUrl();
		const projectPermissions$2 = use(projectPermissions);
		const ProjectFilter = computed(() => get("project-filter"));
		const nameInput = useTemplateRef("nameInput");
		const pickedProject = ref(null);
		const name = ref("");
		const slug = ref("");
		const slugEdited = ref(false);
		const description = ref("");
		const availability = ref(null);
		const slugCheckFailed = ref(false);
		const saving = ref(false);
		/** On a project page the project is fixed. On Overview the builder picks it. */
		const projectId = computed(() => dialog.state.projectId ?? pickedProject.value?.id);
		const canCreateInProject = computed(() => projectId.value !== void 0 && getMcpServerPermissions(projectId.value).canCreate);
		const finalSlug = computed(() => mcpServerSlugFromName(slug.value));
		const slugError = computed(() => {
			if (name.value.trim() !== "" && finalSlug.value === "") return i18n.baseText("mcpServers.create.url.empty");
			if (availability.value?.reason === "taken") return i18n.baseText("mcpServers.create.url.taken");
			if (availability.value?.reason === "reserved") return i18n.baseText("mcpServers.create.url.reserved");
			return null;
		});
		const canSubmit = computed(() => name.value.trim() !== "" && canCreateInProject.value && (availability.value?.available === true || slugCheckFailed.value) && !saving.value);
		watch(() => dialog.state.open, (open) => {
			if (!open) return;
			pickedProject.value = dialog.state.projectId ? null : { id: projectPermissions$2.defaultProjectId?.() ?? "" };
			name.value = "";
			slug.value = "";
			slugEdited.value = false;
			description.value = "";
			availability.value = null;
			slugCheckFailed.value = false;
		}, { immediate: true });
		watch(() => route.fullPath, () => {
			if (dialog.state.open) dialog.close();
		});
		watch(name, (value) => {
			if (!slugEdited.value) slug.value = mcpServerSlugFromName(value);
		});
		async function onSlugInput(value) {
			if (value === slug.value) return;
			slugEdited.value = true;
			const cleaned = mcpServerSlugInput(value);
			if (cleaned === slug.value) {
				slug.value = value;
				await nextTick();
			}
			slug.value = cleaned;
		}
		async function checkSlug() {
			const isLatest = latestCheck.next();
			const value = finalSlug.value;
			const id = projectId.value;
			if (!value || !id || !canCreateInProject.value) return;
			try {
				const result = await checkMcpServerSlug(rootStore.restApiContext, id, value);
				if (isLatest()) availability.value = result;
			} catch {
				if (isLatest()) slugCheckFailed.value = true;
			}
		}
		const checkSlugDebounced = debounce(checkSlug, {
			debounceTime: DEBOUNCE_TIME.INPUT.VALIDATION,
			trailing: true
		});
		watch([finalSlug, projectId], async () => {
			latestCheck.invalidate();
			availability.value = null;
			slugCheckFailed.value = false;
			await checkSlugDebounced();
		});
		function onOpenAutoFocus(event) {
			event.preventDefault();
			nameInput.value?.focus();
		}
		async function onCreate() {
			const id = projectId.value;
			if (!canSubmit.value || !id) return;
			saving.value = true;
			try {
				const server = await createMcpServer(rootStore.restApiContext, id, {
					name: name.value.trim(),
					slug: finalSlug.value,
					description: description.value.trim()
				});
				dialog.close();
				toast.showMessage({
					type: "success",
					title: i18n.baseText("mcpServers.create.success", { interpolate: { name: server.name } })
				});
				await router.push({
					name: MCP_SERVER_VIEW,
					params: {
						projectId: server.projectId,
						serverId: server.id
					}
				});
			} catch (error) {
				if (error instanceof ResponseError && error.httpStatusCode === 409) availability.value = {
					available: false,
					reason: "taken"
				};
				else toast.showError(error, i18n.baseText("mcpServers.create.error"));
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: unref(dialog).state.open,
				header: unref(i18n).baseText("mcpServers.create.title"),
				"aria-description": unref(i18n).baseText("mcpServers.create.ariaDescription"),
				size: "medium",
				"data-test-id": "create-mcp-server-dialog",
				"onUpdate:open": _cache[4] || (_cache[4] = (open) => !open && unref(dialog).close()),
				onOpenAutoFocus
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.form) }, {
					default: withCtx(() => [
						!unref(dialog).state.projectId ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
							key: 0,
							label: unref(i18n).baseText("mcpServers.create.project"),
							bold: false,
							size: "small"
						}, {
							default: withCtx(() => [ProjectFilter.value ? (openBlock(), createBlock(resolveDynamicComponent(ProjectFilter.value), {
								key: 0,
								modelValue: pickedProject.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => pickedProject.value = $event),
								size: "medium",
								"data-test-id": "create-mcp-server-project"
							}, null, 8, ["modelValue"])) : createCommentVNode("", true)]),
							_: 1
						}, 8, ["label"])) : createCommentVNode("", true),
						projectId.value && !canCreateInProject.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.helper),
							"data-test-id": "create-mcp-server-project-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.create.project.noPermission")), 1)]),
							_: 1
						}, 8, ["class"])) : !unref(dialog).state.projectId ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.helper)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.create.project.hint")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("mcpServers.create.name"),
							bold: false,
							size: "small",
							"input-name": "create-mcp-server-name",
							class: normalizeClass(_ctx.$style.field)
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								id: "create-mcp-server-name",
								ref_key: "nameInput",
								ref: nameInput,
								modelValue: name.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => name.value = $event),
								placeholder: unref(i18n).baseText("mcpServers.create.name.placeholder"),
								maxlength: unref(128),
								"data-test-id": "create-mcp-server-name",
								onKeydown: withKeys(onCreate, ["enter"])
							}, null, 8, [
								"modelValue",
								"placeholder",
								"maxlength"
							])]),
							_: 1
						}, 8, ["label", "class"]),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("mcpServers.create.url"),
							bold: false,
							size: "small",
							"input-name": "create-mcp-server-slug",
							class: normalizeClass(_ctx.$style.field)
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								id: "create-mcp-server-slug",
								"model-value": slug.value,
								placeholder: unref(i18n).baseText("mcpServers.create.url.placeholder"),
								maxlength: unref(64),
								"data-test-id": "create-mcp-server-slug",
								"onUpdate:modelValue": onSlugInput,
								onKeydown: withKeys(onCreate, ["enter"])
							}, null, 8, [
								"model-value",
								"placeholder",
								"maxlength"
							])]),
							_: 1
						}, 8, ["label", "class"]),
						createBaseVNode("code", {
							class: normalizeClass(_ctx.$style.url),
							"data-test-id": "create-mcp-server-url"
						}, toDisplayString(unref(serverUrl)(finalSlug.value || unref(i18n).baseText("mcpServers.create.url.placeholder"))), 3),
						slugError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 3,
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.helper),
							"data-test-id": "create-mcp-server-slug-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(slugError.value), 1)]),
							_: 1
						}, 8, ["class"])) : slugCheckFailed.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 4,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.helper),
							"data-test-id": "create-mcp-server-slug-unchecked"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.create.url.checkFailed")), 1)]),
							_: 1
						}, 8, ["class"])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 5,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.helper)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.create.url.hint")), 1)]),
							_: 1
						}, 8, ["class"])),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("mcpServers.create.descriptionField"),
							bold: false,
							size: "small",
							"input-name": "create-mcp-server-description",
							class: normalizeClass(_ctx.$style.field)
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								id: "create-mcp-server-description",
								modelValue: description.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => description.value = $event),
								type: "textarea",
								rows: 3,
								maxlength: unref(MCP_SERVER_DESCRIPTION_MAX_LENGTH),
								placeholder: unref(i18n).baseText("mcpServers.create.descriptionField.placeholder"),
								"data-test-id": "create-mcp-server-description"
							}, null, 8, [
								"modelValue",
								"maxlength",
								"placeholder"
							])]),
							_: 1
						}, 8, ["label", "class"]),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.helper)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.create.descriptionField.hint")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						label: unref(i18n).baseText("generic.cancel"),
						onClick: _cache[3] || (_cache[3] = ($event) => unref(dialog).close())
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						variant: "solid",
						label: unref(i18n).baseText("mcpServers.create.submit"),
						disabled: !canSubmit.value,
						loading: saving.value,
						"data-test-id": "create-mcp-server-submit",
						onClick: onCreate
					}, null, 8, [
						"label",
						"disabled",
						"loading"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"aria-description"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_yc9ju_1",
	field: "_field_yc9ju_7",
	helper: "_helper_yc9ju_11",
	url: "_url_yc9ju_15"
} }]]);
// ../../modules/mcp-servers/frontend/src/composables/useMcpServerItemsMenu.ts
var KIND_CONFIG = {
	node: {
		icon: "wrench",
		labelKey: "mcpServers.card.items.group.node"
	},
	workflow: {
		icon: "workflow",
		labelKey: "mcpServers.card.items.group.workflow"
	},
	agent: {
		icon: "bot",
		labelKey: "mcpServers.card.items.group.agent"
	},
	skill: {
		icon: "book-open",
		labelKey: "mcpServers.card.items.group.skill"
	}
};
var DISPLAY_ORDER = [
	"node",
	"workflow",
	"agent",
	"skill"
];
/** Building blocks for the MCP server card items dropdown, mirroring `useDependencyMenu`. */
function useMcpServerItemsMenu() {
	const i18n = useI18n();
	const router = useRouter();
	/** Menu items grouped by kind, with a disabled header per group. Item ids are `<kind>:<id>`. */
	function buildItemMenuItems(tools, query = "") {
		if (tools.length === 0) return [];
		const normalizedQuery = query.toLowerCase().trim();
		const filtered = normalizedQuery ? tools.filter((tool) => tool.toolName.toLowerCase().includes(normalizedQuery)) : tools;
		const groups = {
			node: [],
			workflow: [],
			agent: [],
			skill: []
		};
		for (const tool of filtered) groups[tool.kind].push(tool);
		const items = [];
		for (const kind of DISPLAY_ORDER) {
			const groupTools = groups[kind];
			if (groupTools.length === 0) continue;
			const config = KIND_CONFIG[kind];
			items.push({
				id: `header-${kind}`,
				label: i18n.baseText(config.labelKey),
				icon: {
					type: "icon",
					value: config.icon
				},
				disabled: true,
				divided: items.length > 0
			});
			for (const tool of groupTools) items.push({
				id: `${tool.kind}:${tool.id}`,
				label: tool.toolName
			});
		}
		return items;
	}
	/** Resolves a menu item id (`<kind>:<id>`) back to its tool summary. */
	function resolveItemMenuId(tools, value) {
		const [kind, id] = value.split(":");
		if (!kind || !id) return void 0;
		return tools.find((tool) => tool.kind === kind && tool.id === id);
	}
	/**
	* Opens the target of a server item. Workflows and agents open in a new tab; node tools and
	* skills open the server page with their modal deep-linked in the query string.
	*/
	function openServerItem(server, item) {
		switch (item.kind) {
			case "workflow":
				if (item.targetId) {
					const { href } = router.resolve({
						name: VIEWS.WORKFLOW,
						params: { workflowId: item.targetId }
					});
					window.open(href, "_blank", "noopener,noreferrer");
				}
				break;
			case "agent":
				if (item.targetId) {
					const { href } = router.resolve({
						name: AGENT_BUILDER_VIEW,
						params: {
							projectId: server.projectId,
							agentId: item.targetId
						}
					});
					window.open(href, "_blank", "noopener,noreferrer");
				}
				break;
			case "node":
				router.push({
					name: MCP_SERVER_VIEW,
					params: {
						projectId: server.projectId,
						serverId: server.id
					},
					query: { tool: item.toolName }
				});
				break;
			case "skill": router.push({
				name: MCP_SERVER_VIEW,
				params: {
					projectId: server.projectId,
					serverId: server.id
				},
				query: { skill: item.toolName }
			});
		}
	}
	return {
		buildItemMenuItems,
		resolveItemMenuId,
		openServerItem
	};
}
// ../../modules/mcp-servers/frontend/src/components/McpServerItemsPill.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MIN_ITEMS_FOR_SEARCH = 6;
var TELEMETRY_SOURCE = "mcp_server_card";
var McpServerItemsPill_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerItemsPill",
	props: {
		server: {},
		dataTestId: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const toast = useToast();
		const rootStore = useRootStore();
		const { buildItemMenuItems, resolveItemMenuId, openServerItem } = useMcpServerItemsMenu();
		const items = ref([]);
		const loading = ref(false);
		const searchTerm = ref("");
		const showSearch = computed(() => items.value.length >= MIN_ITEMS_FOR_SEARCH);
		const menuItems = computed(() => buildItemMenuItems(items.value, searchTerm.value));
		const tooltipText = computed(() => i18n.baseText("mcpServers.card.items.tooltip"));
		function onSelect(value) {
			const item = resolveItemMenuId(items.value, value);
			if (!item) return;
			telemetry.track("User clicked dependency pill item", {
				source: TELEMETRY_SOURCE,
				dependency_type: item.kind,
				dependency_count: props.server.toolCount
			});
			openServerItem(props.server, item);
		}
		function onSearch(term) {
			searchTerm.value = term;
		}
		async function loadItems() {
			if (loading.value) return;
			loading.value = true;
			try {
				const detail = await getMcpServer(rootStore.restApiContext, props.server.projectId, props.server.id);
				items.value = detail.tools;
			} catch (error) {
				toast.showError(error, i18n.baseText("mcpServers.server.load.error"));
			} finally {
				loading.value = false;
			}
		}
		async function onDropdownToggle(open) {
			if (!open) {
				searchTerm.value = "";
				return;
			}
			telemetry.track("User opened dependency pill", {
				source: TELEMETRY_SOURCE,
				dependency_count: props.server.toolCount
			});
			await loadItems();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DropdownMenu_default), {
				items: menuItems.value,
				placement: "bottom-start",
				loading: loading.value,
				"loading-item-count": 1,
				searchable: showSearch.value,
				"search-placeholder": unref(i18n).baseText("mcpServers.card.items.searchPlaceholder"),
				"max-height": 280,
				"data-test-id": __props.dataTestId,
				onSelect,
				onSearch,
				"onUpdate:modelValue": onDropdownToggle
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nTooltip_default), {
					content: tooltipText.value,
					placement: "top",
					"as-child": ""
				}, {
					default: withCtx(() => [createVNode(unref(N8nBadge_default), {
						variant: "outline",
						clickable: ""
					}, {
						leading: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "graph-12",
							size: "small",
							class: normalizeClass(_ctx.$style.icon)
						}, null, 8, ["class"])]),
						default: withCtx(() => [createTextVNode(" " + toDisplayString(__props.server.toolCount), 1)]),
						_: 1
					})]),
					_: 1
				}, 8, ["content"])]),
				_: 1
			}, 8, [
				"items",
				"loading",
				"searchable",
				"search-placeholder",
				"data-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": { icon: "_icon_g8giz_2" } }]]);
// ../../modules/mcp-servers/frontend/src/components/McpServerCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = { key: 2 };
var McpServerCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerCard",
	props: {
		server: {},
		to: {}
	},
	emits: [
		"open",
		"copyShareLink",
		"copyUrl"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const actions = computed(() => [
			{
				value: "open",
				label: i18n.baseText("mcpServers.actions.open")
			},
			{
				value: "copy-share-link",
				label: i18n.baseText("mcpServers.actions.copyShareLink")
			},
			{
				value: "copy-url",
				label: i18n.baseText("mcpServers.actions.copyUrl")
			}
		]);
		const connectionsLabel = computed(() => {
			const count = props.server.connectionCount;
			if (count === null) return "";
			return count === 0 ? i18n.baseText("mcpServers.card.notShared") : i18n.baseText("mcpServers.card.connected", { interpolate: { count: String(count) } });
		});
		function onAction(action) {
			if (action === "open") emit("open");
			if (action === "copy-share-link") emit("copyShareLink");
			if (action === "copy-url") emit("copyUrl");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(RouterLink), {
				to: __props.to,
				class: normalizeClass(_ctx.$style.link),
				"data-test-id": "mcp-server-card-link"
			}, {
				default: withCtx(() => [createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.card),
					"data-test-id": "mcp-server-card"
				}, {
					header: withCtx(() => [createVNode(unref(N8nText_default), {
						tag: "h2",
						bold: "",
						class: normalizeClass(_ctx.$style.name),
						"data-test-id": "mcp-server-card-name"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.server.name), 1)]),
						_: 1
					}, 8, ["class"]), createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.actions),
						onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop", "prevent"]))
					}, [createVNode(unref(N8nActionToggle_default), {
						actions: actions.value,
						"aria-label": unref(i18n).baseText("mcpServers.server.menu"),
						placement: "bottom-end",
						"data-test-id": "mcp-server-card-actions",
						onAction
					}, null, 8, ["actions", "aria-label"])], 2)]),
					footer: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerRow) }, [__props.server.toolCount !== null && __props.server.toolCount > 0 ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.pill),
						onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop", "prevent"]))
					}, [createVNode(McpServerItemsPill_default, {
						server: {
							...__props.server,
							toolCount: __props.server.toolCount
						},
						"data-test-id": "mcp-server-card-items-pill"
					}, null, 8, ["server"])], 2)) : __props.server.toolCount === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "xsmall",
						color: "text-light",
						"data-test-id": "mcp-server-card-empty"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.card.empty")), 1)]),
						_: 1
					})) : (openBlock(), createElementBlock("span", _hoisted_1)), connectionsLabel.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 3,
						size: "xsmall",
						color: "text-light",
						"data-test-id": "mcp-server-card-connections"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(connectionsLabel.value), 1)]),
						_: 1
					})) : createCommentVNode("", true)], 2)], 2)]),
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light",
						class: normalizeClass(_ctx.$style.description)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.server.description || unref(i18n).baseText("mcpServers.card.noDescription")), 1)]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["to", "class"]);
		};
	}
}), [["__cssModules", { "$style": {
	link: "_link_l5lsy_1",
	card: "_card_l5lsy_8",
	name: "_name_l5lsy_15",
	actions: "_actions_l5lsy_23",
	pill: "_pill_l5lsy_24",
	description: "_description_l5lsy_28",
	footer: "_footer_l5lsy_36",
	footerRow: "_footerRow_l5lsy_44"
} }]]);
// ../../modules/mcp-servers/frontend/src/views/McpServersListView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var McpServersListView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServersListView",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const rootStore = useRootStore();
		const toast = useToast();
		const latestFetch = useLatestFetch();
		const createDialog = useCreateMcpServerDialog();
		const { copyServerUrl, copyShareLink } = useMcpServerUrl();
		const projectPermissions$1 = use(projectPermissions);
		const ResourcesListLayout = computed(() => get("resources-list-layout"));
		const ProjectHeader = computed(() => get("project-header"));
		const servers = ref([]);
		const loading = ref(true);
		const search = ref("");
		const searchTerm = computed(() => search.value.trim().toLowerCase());
		/** The project of the shown list. `null` before the first load. On Overview it is `undefined`. */
		let listedProjectId = null;
		const projectId = computed(() => typeof route.params.projectId === "string" ? route.params.projectId : void 0);
		/** On Overview, the dialog lets the builder pick a project, so a create right in any project is enough. */
		const canCreate = computed(() => {
			const id = projectId.value ?? projectPermissions$1.defaultProjectId?.();
			return id !== void 0 && getMcpServerPermissions(id).canCreate;
		});
		const filteredServers = computed(() => {
			const term = searchTerm.value;
			return term ? servers.value.filter((server) => server.name.toLowerCase().includes(term)) : servers.value;
		});
		const emptyStateIcon = {
			type: "cards",
			center: "mcp",
			sides: ["workflow", "plug"],
			animated: false
		};
		async function initialize() {
			const isLatest = latestFetch.next();
			if (projectId.value !== listedProjectId) {
				listedProjectId = projectId.value;
				servers.value = [];
				search.value = "";
			}
			loading.value = servers.value.length === 0;
			try {
				const result = await listMcpServers(rootStore.restApiContext, projectId.value);
				if (!isLatest()) return;
				servers.value = result;
			} catch (error) {
				if (!isLatest()) return;
				toast.showError(error, i18n.baseText("mcpServers.list.error"));
			}
			loading.value = false;
		}
		function serverRoute(server) {
			return {
				name: MCP_SERVER_VIEW,
				params: {
					projectId: server.projectId,
					serverId: server.id
				}
			};
		}
		function openServer(server) {
			router.push(serverRoute(server));
		}
		return (_ctx, _cache) => {
			return ResourcesListLayout.value ? (openBlock(), createBlock(resolveDynamicComponent(ResourcesListLayout.value), {
				key: 0,
				"resource-key": "mcpServers",
				"tab-key": "mcpServers",
				type: "list-full",
				resources: [],
				initialize,
				loading: loading.value,
				disabled: false,
				"has-empty-state": servers.value.length === 0,
				shareable: false,
				"ui-config": {
					searchEnabled: false,
					showFiltersDropdown: false,
					sortEnabled: false
				}
			}, {
				header: withCtx(() => [
					ProjectHeader.value ? (openBlock(), createBlock(resolveDynamicComponent(ProjectHeader.value), {
						key: 0,
						"main-button": "mcpServer"
					})) : createCommentVNode("", true),
					createVNode(BuiltInMcpBanner_default, { class: normalizeClass(_ctx.$style.banner) }, null, 8, ["class"]),
					createVNode(CreateMcpServerDialog_default)
				]),
				empty: withCtx(() => [createVNode(unref(N8nEmptyState_default), {
					icon: emptyStateIcon,
					heading: unref(i18n).baseText("mcpServers.empty.heading"),
					description: unref(i18n).baseText("mcpServers.empty.description"),
					"data-test-id": "mcp-servers-empty-state"
				}, createSlots({ _: 2 }, [canCreate.value ? {
					name: "additionalContent",
					fn: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						size: "large",
						label: unref(i18n).baseText("mcpServers.create.button"),
						"data-test-id": "mcp-servers-empty-create",
						onClick: _cache[0] || (_cache[0] = ($event) => unref(createDialog).open(projectId.value))
					}, null, 8, ["label"])]),
					key: "0"
				} : void 0]), 1032, ["heading", "description"])]),
				preamble: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.page) }, [
					createVNode(unref(Input_default), {
						modelValue: search.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => search.value = $event),
						class: normalizeClass(_ctx.$style.search),
						placeholder: unref(i18n).baseText("mcpServers.list.search"),
						size: "medium",
						clearable: "",
						"data-test-id": "mcp-servers-search"
					}, {
						prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
						_: 1
					}, 8, [
						"modelValue",
						"class",
						"placeholder"
					]),
					createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.grid),
						"data-test-id": "mcp-servers-grid"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredServers.value, (server) => {
						return openBlock(), createBlock(McpServerCard_default, {
							key: server.id,
							server,
							to: serverRoute(server),
							onOpen: ($event) => openServer(server),
							onCopyShareLink: ($event) => unref(copyShareLink)(server),
							onCopyUrl: ($event) => unref(copyServerUrl)(server)
						}, null, 8, [
							"server",
							"to",
							"onOpen",
							"onCopyShareLink",
							"onCopyUrl"
						]);
					}), 128))], 2),
					filteredServers.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						color: "text-light",
						"data-test-id": "mcp-servers-no-results"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.list.noResults")), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)]),
				_: 1
			}, 8, ["loading", "has-empty-state"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	banner: "_banner_1238g_113",
	page: "_page_1238g_117",
	search: "_search_1238g_123",
	grid: "_grid_1238g_132"
} }]]);
export { McpServersListView_default as default };
