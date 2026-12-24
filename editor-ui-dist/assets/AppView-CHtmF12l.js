import { Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bf as mergeModels, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, pp as toValue, rf as createBaseVNode, rp as onScopeDispose, uf as createVNode, wf as onBeforeUnmount, xf as mergeProps, zf as useId } from "./vendor-DVQduz7e.js";
import { $F as appNameSchema, AD as useUsersStore, Au as restoreAppVersion, BL as IconTextButton_default, CD as useToast, CI as Dialog_default, Cu as getAppBindings, Du as listApps, Eu as listAppVersions, IR as N8nLoading_default, JF as appDataTablePermissionSchema, KF as appBindingKeySchema, LR as N8nBadge_default, Lu as APP_DETAIL_VIEW, MD as useSettingsStore, MI as N8nBreadcrumbs_default, Mu as unpublishApp, ND as useRootStore, Nu as updateApp, OC as TELEMETRY_EVENT, OD as useTelemetry, Ou as listBindableResources, PR as DropdownMenu_default, Pu as useSeenAppPreviewVersions, QF as appInspectorEventSchema, QL as N8nInputLabel_default, QR as Input_default, Ru as PROJECT_APPS, Su as getApp, TI as DialogHeader_default, Tu as getAppPublishPreview, XF as APP_INSPECTOR_MESSAGE_SOURCE, ZF as APP_PREVIEW_FRAME_PARAM, ZL as N8nLink_default, _v as useLatestFetch, ag as useMessage, bI as DialogFooter_default, bu as createAppPreview, bx as appsFeedbackFormUrl, cL as N8nSegmentControl_default, cR as isIconOrEmoji, cz as N8nIconButton_default, dD as DEBOUNCE_TIME, dz as N8nIcon_default, eI as appNamespaceSchema, fR as CopyInput_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, jR as N8nActionDropdown_default, jp as DATA_TABLE_DETAILS, ju as setAppBindings, kR as ContextMenu_default, ku as publishApp, lz as N8nButton_default, nI as appVersionNameSchema, nz as N8nTooltip_default, pL as N8nPopover_default, qF as appBindingSchema, qI as N8nTimeAgo_default, qO as ResponseError, rO as getProject, rR as N8nEmptyState_default, sz as N8nText_default, tI as appVersionDescriptionSchema, uz as N8nSpinner_default, wC as useDebounce, wD as VIEWS, wI as DialogTitle_default, wu as getAppBuild, xI as DialogBody_default, xx as tryUse, xy as AGENT_VIEW, xz as useI18n, yI as AlertDialog_default, yR as N8nCallout_default, zu as getAppPermissions } from "./app-f9PnIkQ4.js";
import { t as AppActions_default } from "./AppActions-1CDbPiLo.js";
// ../../modules/apps/frontend/src/composables/useAppVersions.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var POLL_INTERVAL_MS = 3e3;
function isBuilding(status) {
	return status === "queued" || status === "running";
}
function isBuilt(version) {
	return version.buildStatus === "succeeded" && version.bundleArtifactId !== null;
}
function getAppVersionLabel(version) {
	return version.label ?? version.id.slice(-8);
}
function useAppVersions(projectId, appId) {
	const i18n = useI18n();
	const toast = useToast();
	const rootStore = useRootStore();
	const latestFetch = useLatestFetch();
	const versions = ref([]);
	const loading = ref(false);
	const failed = ref(false);
	let pollTimer;
	const head = computed(() => versions.value[0] ?? null);
	const latestBuilt = computed(() => versions.value.find(isBuilt) ?? null);
	const building = computed(() => isBuilding(head.value?.buildStatus));
	function stopPolling() {
		clearTimeout(pollTimer);
		pollTimer = void 0;
	}
	function poll(id, versionId) {
		pollTimer = setTimeout(async () => {
			const isLatest = latestFetch.next();
			try {
				const build = await getAppBuild(rootStore.restApiContext, toValue(projectId), id, versionId);
				if (!isLatest()) return;
				if (isBuilding(build.status)) {
					poll(id, versionId);
					return;
				}
			} catch {
				if (!isLatest()) return;
			}
			await refresh();
		}, POLL_INTERVAL_MS);
	}
	async function refresh() {
		stopPolling();
		const isLatest = latestFetch.next();
		const id = toValue(appId);
		failed.value = false;
		if (!id) {
			versions.value = [];
			loading.value = false;
			return;
		}
		loading.value = true;
		try {
			const result = await listAppVersions(rootStore.restApiContext, toValue(projectId), id);
			if (!isLatest()) return;
			versions.value = result;
			const pending = result.find((version) => isBuilding(version.buildStatus));
			if (pending) poll(id, pending.id);
		} catch (error) {
			if (!isLatest()) return;
			failed.value = true;
			toast.showError(error, i18n.baseText("apps.versions.loadError"));
		} finally {
			if (isLatest()) loading.value = false;
		}
	}
	watch(() => toValue(appId), refresh, { immediate: true });
	onScopeDispose(() => {
		stopPolling();
		latestFetch.invalidate();
	});
	return {
		versions,
		head,
		latestBuilt,
		building,
		loading,
		failed,
		refresh
	};
}
// ../../modules/apps/frontend/src/components/publish/AppLinkField.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/apps/frontend/src/components/publish/AppLinkField.vue
var AppLinkField_default = /* @__PURE__ */ defineComponent({
	__name: "AppLinkField",
	props: { url: {} },
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nInputLabel_default), {
				label: unref(i18n).baseText("apps.link.label"),
				size: "small",
				color: "text-dark"
			}, {
				default: withCtx(() => [createVNode(unref(CopyInput_default), {
					label: unref(i18n).baseText("apps.link.label"),
					value: __props.url,
					size: "medium",
					"data-test-id": "app-link"
				}, null, 8, ["label", "value"])]),
				_: 1
			}, 8, ["label"]);
		};
	}
});
// ../../modules/apps/frontend/src/components/publish/AppProjectAccessNote.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PROJECT_MARKER = "\0";
var AppProjectAccessNote_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppProjectAccessNote",
	props: {
		projectId: {},
		publishing: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const projectName = ref("");
		const parts = computed(() => {
			if (!projectName.value) return { before: i18n.baseText(props.publishing ? "apps.publish.dialog.availability.projectFallback" : "apps.access.projectFallback") };
			const [before = "", after = ""] = i18n.baseText(props.publishing ? "apps.publish.dialog.availability.project" : "apps.access.project", { interpolate: { projectName: PROJECT_MARKER } }).split(PROJECT_MARKER);
			return {
				before,
				name: projectName.value,
				after
			};
		});
		onMounted(async () => {
			try {
				const project = await getProject(rootStore.restApiContext, props.projectId);
				projectName.value = project.type === "personal" ? i18n.baseText("projects.menu.personal") : project.name ?? "";
			} catch {
				projectName.value = "";
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nText_default), {
				tag: "p",
				size: "small",
				class: normalizeClass(_ctx.$style.note),
				"data-test-id": "app-project-access-note"
			}, {
				default: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "info",
					size: 12,
					class: normalizeClass(_ctx.$style.icon)
				}, null, 8, ["class"]), createBaseVNode("span", null, [
					createTextVNode(toDisplayString(parts.value.before), 1),
					parts.value.name ? (openBlock(), createElementBlock("strong", {
						key: 0,
						class: normalizeClass(_ctx.$style.projectName)
					}, toDisplayString(parts.value.name), 3)) : createCommentVNode("", true),
					createTextVNode(toDisplayString(parts.value.after), 1)
				])]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	note: "_note_1r3mx_1",
	icon: "_icon_1r3mx_8",
	projectName: "_projectName_1r3mx_12"
} }]]);
// ../../modules/apps/frontend/src/components/configure/connections/bindingKinds.ts
var BINDING_KIND_ORDER = [
	"workflow",
	"dataTable",
	"agent"
];
var BINDING_KINDS = {
	workflow: {
		icon: "workflow",
		label: "apps.configure.connections.workflows",
		addLabel: "apps.configure.connections.addWorkflow",
		openLabel: "apps.configure.connections.openWorkflow",
		noMatches: "apps.configure.connections.noMatches.workflow",
		removeMessage: "apps.configure.connections.removeConfirm.message.workflow",
		defaultPermissions: [],
		route: (_projectId, workflowId) => ({
			name: VIEWS.WORKFLOW,
			params: { workflowId }
		})
	},
	dataTable: {
		icon: "table",
		label: "apps.configure.connections.dataTables",
		addLabel: "apps.configure.connections.addDataTable",
		openLabel: "apps.configure.connections.openDataTable",
		noMatches: "apps.configure.connections.noMatches.dataTable",
		removeMessage: "apps.configure.connections.removeConfirm.message.dataTable",
		defaultPermissions: ["read"],
		route: (projectId, id) => ({
			name: DATA_TABLE_DETAILS,
			params: {
				projectId,
				id
			}
		})
	},
	agent: {
		icon: "robot",
		label: "apps.configure.connections.agents",
		addLabel: "apps.configure.connections.addAgent",
		openLabel: "apps.configure.connections.openAgent",
		noMatches: "apps.configure.connections.noMatches.agent",
		removeMessage: "apps.configure.connections.removeConfirm.message.agent",
		defaultPermissions: ["chat"],
		route: (projectId, agentId) => ({
			name: AGENT_VIEW,
			params: {
				projectId,
				agentId
			}
		})
	}
};
var DATA_TABLE_VERBS = {
	read: "apps.configure.connections.setup.verb.read",
	insert: "apps.configure.connections.setup.verb.insert",
	update: "apps.configure.connections.setup.verb.update",
	delete: "apps.configure.connections.setup.verb.delete"
};
function setupSentence(binding) {
	switch (binding.kind) {
		case "workflow": return {
			template: "apps.configure.connections.setup",
			actions: "apps.configure.connections.setup.workflow"
		};
		case "dataTable": return {
			template: "apps.configure.connections.setup.dataTable",
			actions: "apps.configure.connections.setup.dataTable.rows",
			verbs: appDataTablePermissionSchema.options.filter((permission) => binding.permissions.includes(permission)).map((permission) => DATA_TABLE_VERBS[permission])
		};
		case "agent": {
			const chat = binding.permissions.includes("chat");
			const history = binding.permissions.includes("history");
			return {
				template: "apps.configure.connections.setup",
				actions: chat && history ? "apps.configure.connections.setup.agent.chatAndHistory" : history ? "apps.configure.connections.setup.agent.history" : "apps.configure.connections.setup.agent.chat"
			};
		}
	}
}
var WARNING_LABELS = {
	resource_missing: "apps.configure.connections.warning.resource_missing",
	resource_unpublished: "apps.configure.connections.warning.resource_unpublished"
};
var UNPUBLISHED_LABELS = {
	workflow: "apps.configure.connections.warning.resource_unpublished.workflow",
	agent: "apps.configure.connections.warning.resource_unpublished.agent"
};
function warningLabel(code, kind) {
	return code === "resource_unpublished" && UNPUBLISHED_LABELS[kind] || WARNING_LABELS[code];
}
var RESOURCE_ID_FIELD = {
	workflow: "workflowId",
	dataTable: "dataTableId",
	agent: "agentId"
};
function resourceIdOf(binding) {
	switch (binding.kind) {
		case "workflow": return binding.workflowId;
		case "dataTable": return binding.dataTableId;
		case "agent": return binding.agentId;
	}
}
function createBinding(kind, key, resourceId, permissions) {
	return appBindingSchema.parse({
		kind,
		key,
		[RESOURCE_ID_FIELD[kind]]: resourceId,
		...kind !== "workflow" && { permissions }
	});
}
// ../../modules/apps/frontend/src/components/publish/AppPublishConnections.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$4 = ["data-test-id"];
var AppPublishConnections_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppPublishConnections",
	props: {
		theme: {},
		message: {},
		resources: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: __props.theme,
				class: normalizeClass(_ctx.$style.callout)
			}, {
				default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.message) }, toDisplayString(__props.message), 3), createBaseVNode("span", {
					class: normalizeClass(_ctx.$style.list),
					role: "list"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.resources, (resource) => {
					return openBlock(), createElementBlock("span", {
						key: resource.key,
						class: normalizeClass(_ctx.$style.item),
						role: "listitem",
						"data-test-id": `app-publish-connection-${resource.key}`
					}, [createVNode(unref(N8nIcon_default), {
						icon: unref(BINDING_KINDS)[resource.kind].icon,
						size: 14,
						class: normalizeClass(_ctx.$style.icon),
						"data-test-id": `app-publish-connection-${resource.key}-icon`
					}, null, 8, [
						"icon",
						"class",
						"data-test-id"
					]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.name) }, toDisplayString(resource.name), 3)], 10, _hoisted_1$4);
				}), 128))], 2)]),
				_: 1
			}, 8, ["theme", "class"]);
		};
	}
}), [["__cssModules", { "$style": {
	message: "_message_1ey0m_1",
	list: "_list_1ey0m_5",
	item: "_item_1ey0m_12",
	icon: "_icon_1ey0m_20",
	name: "_name_1ey0m_25"
} }]]);
// ../../modules/apps/frontend/src/components/publish/AppPublishDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppPublishDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppPublishDialog",
	props: /*@__PURE__*/ mergeModels({
		app: {},
		version: {}
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["updated"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const NAME_MAX_LENGTH = appVersionNameSchema.maxLength ?? 128;
		const DESCRIPTION_MAX_LENGTH = appVersionDescriptionSchema.maxLength ?? 2e3;
		const props = __props;
		const emit = __emit;
		const open = useModel(__props, "open");
		const i18n = useI18n();
		const rootStore = useRootStore();
		const label = ref("");
		const description = ref("");
		const busy = ref(false);
		const resources = ref([]);
		const resourcesLoadFailed = ref(false);
		const publishError = ref(null);
		const unpublished = computed(() => resources.value.filter(({ published }) => !published));
		const toPublish = computed(() => unpublished.value.filter(({ canPublish }) => canPublish));
		const skipped = computed(() => unpublished.value.filter(({ canPublish }) => !canPublish));
		const canPublish = computed(() => appVersionNameSchema.safeParse(label.value).success);
		let latestLoad = 0;
		async function loadResources() {
			const load = ++latestLoad;
			const versionId = props.version.id;
			resourcesLoadFailed.value = false;
			try {
				const preview = await getAppPublishPreview(rootStore.restApiContext, props.app.projectId, props.app.id, versionId);
				if (load === latestLoad) resources.value = preview.resources;
			} catch {
				if (load === latestLoad) {
					resources.value = [];
					resourcesLoadFailed.value = true;
				}
			}
		}
		function reset() {
			label.value = props.version.label ?? props.app.name;
			description.value = props.version.description ?? "";
			publishError.value = null;
			resources.value = [];
			loadResources();
		}
		async function publish() {
			busy.value = true;
			try {
				emit("updated", await publishApp(rootStore.restApiContext, props.app.projectId, props.app.id, {
					versionId: props.version.id,
					label: label.value,
					description: description.value,
					publishResources: true
				}));
				open.value = false;
			} catch (error) {
				publishError.value = error instanceof Error && error.message ? error.message : i18n.baseText("apps.publish.error");
				loadResources();
			} finally {
				busy.value = false;
			}
		}
		watch(open, (isOpen) => isOpen && reset(), { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => open.value = $event),
				size: "medium",
				header: unref(i18n).baseText("apps.publish.dialog.title"),
				"data-test-id": "app-publish-dialog"
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						toPublish.value.length > 0 ? (openBlock(), createBlock(AppPublishConnections_default, {
							key: 0,
							theme: "info",
							message: unref(i18n).baseText("apps.publish.dialog.connections.publish"),
							resources: toPublish.value,
							"data-test-id": "app-publish-connections"
						}, null, 8, ["message", "resources"])) : createCommentVNode("", true),
						skipped.value.length > 0 ? (openBlock(), createBlock(AppPublishConnections_default, {
							key: 1,
							theme: "warning",
							message: unref(i18n).baseText("apps.publish.dialog.connections.skipped"),
							resources: skipped.value,
							"data-test-id": "app-publish-connections-skipped"
						}, null, 8, ["message", "resources"])) : createCommentVNode("", true),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("apps.publish.dialog.name"),
							"input-name": "app-publish-name",
							required: "",
							size: "small",
							color: "text-dark"
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								id: "app-publish-name",
								modelValue: label.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => label.value = $event),
								maxlength: unref(NAME_MAX_LENGTH),
								disabled: busy.value,
								"data-test-id": "app-publish-name"
							}, null, 8, [
								"modelValue",
								"maxlength",
								"disabled"
							]), createVNode(unref(N8nText_default), {
								class: normalizeClass(_ctx.$style.counter),
								size: "xsmall",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(label.value.length) + "/" + toDisplayString(unref(NAME_MAX_LENGTH)), 1)]),
								_: 1
							}, 8, ["class"])]),
							_: 1
						}, 8, ["label"]),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("apps.publish.dialog.description"),
							"input-name": "app-publish-description",
							size: "small",
							color: "text-dark"
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								id: "app-publish-description",
								modelValue: description.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => description.value = $event),
								type: "textarea",
								rows: 4,
								maxlength: unref(DESCRIPTION_MAX_LENGTH),
								disabled: busy.value,
								"data-test-id": "app-publish-description"
							}, null, 8, [
								"modelValue",
								"maxlength",
								"disabled"
							])]),
							_: 1
						}, 8, ["label"]),
						__props.app.publishedUrl ? (openBlock(), createBlock(AppLinkField_default, {
							key: 2,
							url: __props.app.publishedUrl
						}, null, 8, ["url"])) : createCommentVNode("", true),
						resourcesLoadFailed.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 3,
							theme: "warning",
							"data-test-id": "app-publish-resources-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.publish.dialog.resources.loadError")), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						createVNode(AppProjectAccessNote_default, {
							"project-id": __props.app.projectId,
							publishing: "",
							class: normalizeClass(_ctx.$style.availability),
							"data-test-id": "app-publish-availability"
						}, null, 8, ["project-id", "class"]),
						publishError.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 4,
							theme: "danger",
							"data-test-id": "app-publish-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(publishError.value), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						label: unref(i18n).baseText("generic.cancel"),
						disabled: busy.value,
						onClick: _cache[2] || (_cache[2] = ($event) => open.value = false)
					}, null, 8, ["label", "disabled"]), createVNode(unref(N8nButton_default), {
						variant: "solid",
						label: unref(i18n).baseText("apps.publish.publish"),
						loading: busy.value,
						disabled: !canPublish.value,
						"data-test-id": "app-publish-dialog-confirm",
						onClick: publish
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_pygjk_1",
	availability: "_availability_pygjk_7",
	counter: "_counter_pygjk_12"
} }]]);
// ../../modules/apps/frontend/src/components/AppPublishButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppPublishButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppPublishButton",
	props: {
		app: {},
		version: {}
	},
	emits: ["updated", "showVersions"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const message = useMessage();
		const rootStore = useRootStore();
		const telemetry = useTelemetry();
		const busy = ref(false);
		const dialogOpen = ref(false);
		const canUpdate = computed(() => getAppPermissions(props.app.projectId).canUpdate);
		const isUpToDate = computed(() => props.version !== null && props.app.publishedVersionId === props.version.id);
		const menuItems = computed(() => {
			const items = [{
				id: "versions",
				label: i18n.baseText("apps.publish.viewVersions"),
				icon: "history"
			}, {
				id: "showCode",
				label: i18n.baseText("apps.publish.showCode"),
				icon: "code"
			}];
			if (!props.app.publishedUrl) return items;
			items.push({
				id: "open",
				label: i18n.baseText("apps.publish.openApp"),
				icon: "external-link"
			});
			if (canUpdate.value) items.push({
				id: "unpublish",
				label: i18n.baseText("apps.publish.unpublish"),
				icon: "eye-off",
				divided: true
			});
			return items;
		});
		async function unpublish() {
			if (await message.confirm(i18n.baseText("apps.publish.unpublishConfirm.message", { interpolate: { name: props.app.name } }), i18n.baseText("apps.publish.unpublishConfirm.title"), {
				confirmButtonText: i18n.baseText("apps.publish.unpublish"),
				cancelButtonText: i18n.baseText("generic.cancel"),
				type: "warning"
			}) !== "confirm") return;
			busy.value = true;
			try {
				emit("updated", await unpublishApp(rootStore.restApiContext, props.app.projectId, props.app.id));
			} catch (error) {
				toast.showError(error, i18n.baseText("apps.publish.unpublishError"));
			} finally {
				busy.value = false;
			}
		}
		function showCode() {
			telemetry.track(TELEMETRY_EVENT.APPS.USER_CLICKED_SHOW_APP_CODE, {
				app_id: props.app.id,
				project_id: props.app.projectId
			});
			toast.showMessage({
				type: "info",
				title: i18n.baseText("apps.showCode.comingSoon.title"),
				message: i18n.baseText("apps.showCode.comingSoon.message")
			});
		}
		async function onMenuSelect(action) {
			if (action === "showCode") {
				showCode();
				return;
			}
			if (action === "versions") {
				emit("showVersions");
				return;
			}
			const url = props.app.publishedUrl;
			if (!url) return;
			if (action === "open") window.open(url, "_blank", "noopener");
			else await unpublish();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.group),
				"data-test-id": "app-publish"
			}, [
				createVNode(unref(N8nButton_default), {
					class: normalizeClass([_ctx.$style.main, { [_ctx.$style.published]: isUpToDate.value }]),
					variant: "outline",
					loading: busy.value,
					disabled: !canUpdate.value || !__props.version || isUpToDate.value,
					"data-test-id": "app-publish-button",
					onClick: _cache[0] || (_cache[0] = ($event) => dialogOpen.value = true)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(isUpToDate.value ? "apps.publish.published" : "apps.publish.publish")), 1)]),
					_: 1
				}, 8, [
					"class",
					"loading",
					"disabled"
				]),
				createVNode(unref(N8nActionDropdown_default), {
					items: menuItems.value,
					disabled: busy.value || !__props.version,
					placement: "bottom-end",
					"data-test-id": "app-publish-menu",
					onSelect: onMenuSelect
				}, {
					activator: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						class: normalizeClass(_ctx.$style.toggle),
						variant: "outline",
						icon: "chevron-down",
						disabled: busy.value || !__props.version,
						"aria-label": unref(i18n).baseText("apps.publish.menuAriaLabel"),
						"data-test-id": "app-publish-menu-trigger"
					}, null, 8, [
						"class",
						"disabled",
						"aria-label"
					])]),
					_: 1
				}, 8, ["items", "disabled"]),
				__props.version ? (openBlock(), createBlock(AppPublishDialog_default, {
					key: 0,
					open: dialogOpen.value,
					"onUpdate:open": _cache[1] || (_cache[1] = ($event) => dialogOpen.value = $event),
					app: __props.app,
					version: __props.version,
					onUpdated: _cache[2] || (_cache[2] = ($event) => emit("updated", $event))
				}, null, 8, [
					"open",
					"app",
					"version"
				])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	group: "_group_1pnyl_1",
	main: "_main_1pnyl_4",
	toggle: "_toggle_1pnyl_8",
	published: "_published_1pnyl_14"
} }]]);
// ../../modules/apps/frontend/src/components/publish/AppSharePopover.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppSharePopover_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppSharePopover",
	props: {
		app: {},
		url: {}
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				side: "bottom",
				align: "end",
				width: "400px",
				"data-test-id": "app-share"
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					variant: "outline",
					icon: "link",
					"aria-label": unref(i18n).baseText("apps.share.ariaLabel"),
					"data-test-id": "app-share-trigger"
				}, null, 8, ["aria-label"])]),
				content: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "app-share-content"
				}, [
					createVNode(unref(N8nText_default), {
						tag: "h3",
						step: "md",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.app.name), 1)]),
						_: 1
					}),
					createVNode(AppLinkField_default, { url: __props.url }, null, 8, ["url"]),
					createVNode(AppProjectAccessNote_default, { "project-id": __props.app.projectId }, null, 8, ["project-id"])
				], 2)]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": { content: "_content_s7qgk_1" } }]]);
// ../../modules/apps/frontend/src/components/AppHeader.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var NO_OTHER_APPS = "__empty__";
var SWITCHER_MAX_APPS = 100;
var AppHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppHeader",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		app: {},
		publishableVersion: {},
		attentionCount: {}
	}, {
		"tab": { required: true },
		"tabModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"updated",
		"deleted",
		"showVersions"
	], ["update:tab"]),
	setup(__props, { emit: __emit }) {
		const PERSONAL_PROJECT_ICON = {
			type: "icon",
			value: "user"
		};
		const DEFAULT_PROJECT_ICON = {
			type: "icon",
			value: "layers"
		};
		function projectIcon(project) {
			return isIconOrEmoji(project?.icon) ? project.icon : DEFAULT_PROJECT_ICON;
		}
		const props = __props;
		const emit = __emit;
		const tab = useModel(__props, "tab");
		const i18n = useI18n();
		const router = useRouter();
		const rootStore = useRootStore();
		const latestProjectFetch = useLatestFetch();
		const latestAppsFetch = useLatestFetch();
		const project = ref(null);
		const projectApps = ref([]);
		const attentionText = computed(() => props.attentionCount > 0 ? i18n.baseText("apps.detail.tabs.configureAttention", {
			adjustToNumber: props.attentionCount,
			interpolate: { count: String(props.attentionCount) }
		}) : void 0);
		const tabOptions = computed(() => [{
			value: "preview",
			label: i18n.baseText("apps.detail.tabs.preview")
		}, {
			value: "configure",
			label: attentionText.value ? `${i18n.baseText("apps.detail.tabs.configure")}, ${attentionText.value}` : i18n.baseText("apps.detail.tabs.configure"),
			data: { text: i18n.baseText("apps.detail.tabs.configure") }
		}]);
		const appsRoute = computed(() => ({
			name: PROJECT_APPS,
			params: { projectId: props.projectId }
		}));
		const breadcrumbItems = computed(() => {
			const isPersonal = project.value?.type === "personal";
			return [{
				id: props.projectId,
				label: isPersonal ? i18n.baseText("projects.menu.personal") : project.value?.name ?? i18n.baseText("apps.detail.projectFallback"),
				icon: isPersonal ? PERSONAL_PROJECT_ICON : projectIcon(project.value),
				href: router.resolve(appsRoute.value).href
			}];
		});
		const switcherOptions = computed(() => {
			const others = projectApps.value.filter((projectApp) => projectApp.id !== props.app?.id);
			if (others.length === 0) return [{
				id: NO_OTHER_APPS,
				label: i18n.baseText("apps.detail.switcher.empty"),
				disabled: true
			}];
			return others.map((projectApp) => ({
				id: projectApp.id,
				label: projectApp.name
			}));
		});
		function onSwitcherSelect(appId) {
			if (appId === NO_OTHER_APPS) return;
			router.push({
				name: APP_DETAIL_VIEW,
				params: {
					projectId: props.projectId,
					appId
				}
			});
		}
		async function loadProject() {
			const isLatest = latestProjectFetch.next();
			try {
				const result = await getProject(rootStore.restApiContext, props.projectId);
				if (isLatest()) project.value = result;
			} catch {
				if (isLatest()) project.value = null;
			}
		}
		async function loadProjectApps() {
			const isLatest = latestAppsFetch.next();
			try {
				const { data } = await listApps(rootStore.restApiContext, props.projectId, {
					skip: 0,
					take: SWITCHER_MAX_APPS,
					sortBy: "name:asc"
				});
				if (isLatest()) projectApps.value = data;
			} catch {
				if (isLatest()) projectApps.value = [];
			}
		}
		watch(() => props.projectId, () => {
			loadProject();
			loadProjectApps();
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("header", {
				class: normalizeClass(_ctx.$style.header),
				"data-test-id": "app-header"
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.left) }, [createVNode(unref(N8nBreadcrumbs_default), {
					class: normalizeClass(_ctx.$style.breadcrumbs),
					items: breadcrumbItems.value,
					theme: "medium",
					onItemSelected: _cache[1] || (_cache[1] = ($event) => unref(router).push(appsRoute.value))
				}, {
					append: withCtx(() => [
						createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.separator),
							"aria-hidden": "true"
						}, "/", 2),
						createVNode(unref(DropdownMenu_default), {
							items: switcherOptions.value,
							placement: "bottom-start",
							"data-test-id": "app-header-switcher",
							onSelect: onSwitcherSelect
						}, {
							trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
								variant: "ghost",
								size: "small",
								class: normalizeClass(_ctx.$style.switcherButton),
								"aria-label": unref(i18n).baseText("apps.detail.switcher.ariaLabel")
							}, {
								default: withCtx(() => [createBaseVNode("span", {
									class: normalizeClass(_ctx.$style.appName),
									"data-test-id": "app-header-name"
								}, toDisplayString(__props.app?.name ?? "…"), 3), createVNode(unref(N8nIcon_default), {
									icon: "chevron-down",
									size: 12
								})]),
								_: 1
							}, 8, ["class", "aria-label"])]),
							_: 1
						}, 8, ["items"]),
						__props.app ? (openBlock(), createBlock(AppActions_default, {
							key: 0,
							app: __props.app,
							onDeleted: _cache[0] || (_cache[0] = ($event) => emit("deleted", $event))
						}, null, 8, ["app"])) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class", "items"])], 2),
				__props.app ? (openBlock(), createBlock(unref(N8nSegmentControl_default), {
					key: 0,
					modelValue: tab.value,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => tab.value = $event),
					options: tabOptions.value,
					class: normalizeClass(_ctx.$style.center),
					"data-test-id": "app-header-tabs"
				}, {
					option: withCtx((option) => [option.value === "configure" && attentionText.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 0,
						content: attentionText.value,
						placement: "bottom"
					}, {
						default: withCtx(() => [createBaseVNode("span", null, [createTextVNode(toDisplayString(option.data?.text) + " ", 1), createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.attentionDot),
							"data-test-id": "app-header-configure-attention"
						}, null, 2)])]),
						_: 2
					}, 1032, ["content"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(option.data?.text ?? option.label), 1)], 64))]),
					_: 1
				}, 8, [
					"modelValue",
					"options",
					"class"
				])) : createCommentVNode("", true),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.right) }, [__props.app?.publishedUrl ? (openBlock(), createBlock(AppSharePopover_default, {
					key: 0,
					app: __props.app,
					url: __props.app.publishedUrl
				}, null, 8, ["app", "url"])) : createCommentVNode("", true), __props.app ? (openBlock(), createBlock(AppPublishButton_default, {
					key: 1,
					app: __props.app,
					version: __props.publishableVersion,
					onUpdated: _cache[3] || (_cache[3] = ($event) => emit("updated", $event)),
					onShowVersions: _cache[4] || (_cache[4] = ($event) => emit("showVersions"))
				}, null, 8, ["app", "version"])) : createCommentVNode("", true)], 2)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_1as7u_1",
	separator: "_separator_1as7u_22",
	left: "_left_1as7u_26",
	right: "_right_1as7u_27",
	breadcrumbs: "_breadcrumbs_1as7u_39",
	center: "_center_1as7u_43",
	switcherButton: "_switcherButton_1as7u_60",
	appName: "_appName_1as7u_67",
	attentionDot: "_attentionDot_1as7u_77"
} }]]);
// ../../modules/apps/frontend/src/components/AppPreviewOptionMenu.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/apps/frontend/src/components/AppPreviewOptionMenu.vue
var AppPreviewOptionMenu_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "AppPreviewOptionMenu",
	props: /*@__PURE__*/ mergeModels({
		options: {},
		label: {},
		disabled: { type: Boolean }
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const selected = useModel(__props, "modelValue");
		const items = computed(() => props.options.map(({ value, label, icon }) => ({
			id: value,
			label,
			icon: {
				type: "icon",
				value: icon
			},
			checked: value === selected.value
		})));
		const selectedOption = computed(() => props.options.find(({ value }) => value === selected.value));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), { content: __props.label }, {
				default: withCtx(() => [createVNode(unref(DropdownMenu_default), mergeProps(_ctx.$attrs, {
					items: items.value,
					disabled: __props.disabled,
					placement: "bottom-start",
					onSelect: _cache[0] || (_cache[0] = ($event) => selected.value = $event)
				}), {
					trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						icon: selectedOption.value?.icon ?? __props.options[0].icon,
						variant: "ghost",
						size: "small",
						"aria-label": __props.label,
						disabled: __props.disabled
					}, null, 8, [
						"icon",
						"aria-label",
						"disabled"
					])]),
					_: 1
				}, 16, ["items", "disabled"])]),
				_: 1
			}, 8, ["content"]);
		};
	}
});
// ../../modules/apps/frontend/src/components/feedback/AppFeedbackLink.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppFeedbackLink_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppFeedbackLink",
	props: { app: {} },
	setup(__props) {
		const BINDING_COUNT_PARAMS = {
			workflow: "workflows",
			dataTable: "dataTables",
			agent: "agents"
		};
		const i18n = useI18n();
		const rootStore = useRootStore();
		const usersStore = useUsersStore();
		const readFormUrl = tryUse(appsFeedbackFormUrl);
		const formUrl = computed(() => {
			const value = readFormUrl?.();
			if (!value) return void 0;
			try {
				const url = new URL(value);
				return url.protocol === "https:" ? url : void 0;
			} catch {
				return;
			}
		});
		async function buildFormUrl(base) {
			const url = new URL(base);
			const params = url.searchParams;
			const user = usersStore.currentUser;
			params.set("source", "apps");
			if (user) params.set("userId", user.id);
			if (user?.email) params.set("email", user.email);
			params.set("instanceId", rootStore.instanceId);
			params.set("appId", __props.app.id);
			try {
				const { bindings } = await getAppBindings(rootStore.restApiContext, __props.app.projectId, __props.app.id);
				for (const param of Object.values(BINDING_COUNT_PARAMS)) params.set(param, "0");
				for (const { kind } of bindings) {
					const param = BINDING_COUNT_PARAMS[kind];
					params.set(param, String(Number(params.get(param)) + 1));
				}
			} catch {}
			return url.toString();
		}
		async function openForm() {
			if (!formUrl.value) return;
			const tab = window.open("about:blank", "_blank");
			if (!tab) return;
			tab.opener = null;
			tab.location.href = await buildFormUrl(formUrl.value);
		}
		return (_ctx, _cache) => {
			return formUrl.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.footer)
			}, [createVNode(unref(IconTextButton_default), {
				icon: "message-square",
				"aria-label": unref(i18n).baseText("apps.preview.feedback.ariaLabel"),
				"data-test-id": "app-preview-feedback",
				"data-attr": "app-preview-feedback",
				onClick: openForm
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.feedback")), 1)]),
				_: 1
			}, 8, ["aria-label"])], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { footer: "_footer_ee9oi_1" } }]]);
// ../../modules/apps/frontend/src/components/AppPreview.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$3 = ["src", "title"];
var GRANT_REFRESH_MS = 33e5;
var AppPreview_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppPreview",
	props: {
		projectId: {},
		app: {},
		versions: {},
		inspectable: { type: Boolean },
		elementSelected: { type: Boolean },
		assistantWorking: { type: Boolean }
	},
	emits: ["element-selected"],
	setup(__props, { emit: __emit }) {
		const SCREEN_SIZES = [
			"desktop",
			"tablet",
			"mobile"
		];
		const SCREEN_WIDTHS = {
			desktop: "100%",
			tablet: "768px",
			mobile: "375px"
		};
		const THEMES = ["light", "dark"];
		const OPTION_ICONS = {
			desktop: "monitor",
			tablet: "device-tablet",
			mobile: "device-mobile",
			light: "sun",
			dark: "moon"
		};
		function editorTheme() {
			const theme = document.body.dataset.theme;
			if (theme === "light" || theme === "dark") return theme;
			return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
		}
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const latestFetch = useLatestFetch();
		const { hasSeen, markSeen } = useSeenAppPreviewVersions();
		const { canPreview } = getAppPermissions(props.projectId);
		const { head, latestBuilt, building } = props.versions;
		const preview = ref(null);
		const frameSrc = ref();
		const granting = ref(false);
		const grantFailed = ref(false);
		const screenSize = ref("desktop");
		const theme = ref(editorTheme());
		const inspecting = ref(false);
		const frame = useTemplateRef("frame");
		let refreshTimer;
		const sizeOptions = computed(() => SCREEN_SIZES.map((value) => ({
			value,
			label: i18n.baseText(`apps.preview.size.${value}`),
			icon: OPTION_ICONS[value]
		})));
		const themeOptions = computed(() => THEMES.map((value) => ({
			value,
			label: i18n.baseText(`apps.preview.theme.${value}`),
			icon: OPTION_ICONS[value]
		})));
		const previewOrigin = computed(() => preview.value ? new URL(preview.value.url).origin : void 0);
		const loading = computed(() => props.versions.loading.value || granting.value);
		const failed = computed(() => props.versions.failed.value || grantFailed.value);
		const buildFailed = computed(() => head.value?.buildStatus === "failed");
		const awaitingRun = computed(() => !!latestBuilt.value && !canRun(latestBuilt.value));
		const firstBuild = computed(() => building.value || !!props.assistantWorking && !latestBuilt.value && !buildFailed.value);
		function canRun(version) {
			return canPreview && hasSeen(version.id);
		}
		async function grant(versionId) {
			return await createAppPreview(rootStore.restApiContext, props.projectId, props.app.id, versionId);
		}
		function toFrameUrl(url) {
			const frameUrl = new URL(url);
			frameUrl.searchParams.set(APP_PREVIEW_FRAME_PARAM, "1");
			return frameUrl.toString();
		}
		function showPreview(next) {
			clearTimeout(refreshTimer);
			preview.value = next;
			frameSrc.value = next?.frameUrl;
			if (next) refreshTimer = setTimeout(async () => await show(true), GRANT_REFRESH_MS);
		}
		async function show(force = false) {
			const version = latestBuilt.value;
			if (!force && version?.id === preview.value?.version.id) return;
			const isLatest = latestFetch.next();
			if (!version || !canRun(version)) {
				granting.value = false;
				grantFailed.value = false;
				showPreview(null);
				return;
			}
			granting.value = true;
			try {
				const { url, authorizeUrl } = await grant(version.id);
				if (!isLatest()) return;
				markSeen(version.id);
				showPreview({
					version,
					url,
					frameUrl: toFrameUrl(url),
					authorizeUrl
				});
				grantFailed.value = false;
			} catch (error) {
				if (!isLatest()) return;
				grantFailed.value = true;
				toast.showError(error, i18n.baseText("apps.preview.loadError"));
			} finally {
				if (isLatest()) granting.value = false;
			}
		}
		function run() {
			if (latestBuilt.value) markSeen(latestBuilt.value.id);
		}
		async function reload() {
			await props.versions.refresh();
			if (!props.versions.failed.value) await show(true);
		}
		async function openInNewTab() {
			const version = preview.value?.version;
			if (!version) return;
			const tab = window.open("about:blank", "_blank");
			if (!tab) return;
			tab.opener = null;
			try {
				tab.location.href = (await grant(version.id)).url;
			} catch (error) {
				tab.close();
				toast.showError(error, i18n.baseText("apps.preview.loadError"));
			}
		}
		function postInspectCommand(type) {
			if (!previewOrigin.value) return;
			frame.value?.contentWindow?.postMessage({
				source: APP_INSPECTOR_MESSAGE_SOURCE,
				type
			}, previewOrigin.value);
		}
		function setInspecting(value) {
			inspecting.value = value;
			postInspectCommand(value ? "inspect:enable" : "inspect:disable");
		}
		function onFrameLoad() {
			if (preview.value && frameSrc.value === preview.value.frameUrl) {
				frameSrc.value = preview.value.authorizeUrl;
				return;
			}
			if (inspecting.value) postInspectCommand("inspect:enable");
		}
		function onMessage(event) {
			if (!inspecting.value) return;
			if (event.source !== frame.value?.contentWindow || event.origin !== previewOrigin.value) return;
			const parsed = appInspectorEventSchema.safeParse(event.data);
			if (!parsed.success) return;
			inspecting.value = false;
			if (parsed.data.type === "inspect:selected") emit("element-selected", parsed.data.element);
		}
		function onKeyDown(event) {
			if (event.key === "Escape" && inspecting.value) setInspecting(false);
		}
		watch(() => props.elementSelected, (selected, wasSelected) => {
			if (wasSelected && !selected) postInspectCommand("inspect:clear");
		});
		onMounted(() => {
			window.addEventListener("message", onMessage);
			window.addEventListener("keydown", onKeyDown);
		});
		watch([() => latestBuilt.value?.id, awaitingRun], async () => await show(), { immediate: true });
		onBeforeUnmount(() => {
			window.removeEventListener("message", onMessage);
			window.removeEventListener("keydown", onKeyDown);
			clearTimeout(refreshTimer);
			latestFetch.invalidate();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.preview),
				"data-test-id": "app-preview"
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.left) }, [createVNode(AppPreviewOptionMenu_default, {
						modelValue: screenSize.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => screenSize.value = $event),
						options: sizeOptions.value,
						label: unref(i18n).baseText("apps.preview.size.label"),
						disabled: !preview.value,
						"data-test-id": "app-preview-size"
					}, null, 8, [
						"modelValue",
						"options",
						"label",
						"disabled"
					]), createVNode(AppPreviewOptionMenu_default, {
						modelValue: theme.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => theme.value = $event),
						options: themeOptions.value,
						label: unref(i18n).baseText("apps.preview.theme.label"),
						disabled: !preview.value,
						"data-test-id": "app-preview-theme"
					}, null, 8, [
						"modelValue",
						"options",
						"label",
						"disabled"
					])], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.center) }, [inspecting.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light",
						class: normalizeClass(_ctx.$style.hint),
						"data-test-id": "app-preview-inspect-hint"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.inspect.hint")), 1)]),
						_: 1
					}, 8, ["class"]), createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "xsmall",
						"data-test-id": "app-preview-inspect-cancel",
						onClick: _cache[2] || (_cache[2] = ($event) => setInspecting(false))
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
						_: 1
					})], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [unref(building) ? (openBlock(), createBlock(unref(N8nBadge_default), {
						key: 0,
						variant: "info",
						"data-test-id": "app-preview-status"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.building")), 1)]),
						_: 1
					})) : buildFailed.value ? (openBlock(), createBlock(unref(N8nBadge_default), {
						key: 1,
						variant: "danger",
						"data-test-id": "app-preview-status"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.buildFailed")), 1)]),
						_: 1
					})) : createCommentVNode("", true)], 64))], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.right) }, [
						__props.inspectable ? (openBlock(), createBlock(unref(N8nTooltip_default), {
							key: 0,
							content: unref(i18n).baseText("apps.preview.inspect.select")
						}, {
							default: withCtx(() => [createVNode(unref(N8nButton_default), {
								icon: "mouse-pointer",
								variant: "ghost",
								size: "small",
								class: normalizeClass({ [_ctx.$style.active]: inspecting.value }),
								"aria-pressed": inspecting.value,
								disabled: !preview.value,
								"data-test-id": "app-preview-select",
								onClick: _cache[3] || (_cache[3] = ($event) => setInspecting(!inspecting.value))
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.inspect.selectLabel")), 1)]),
								_: 1
							}, 8, [
								"class",
								"aria-pressed",
								"disabled"
							])]),
							_: 1
						}, 8, ["content"])) : createCommentVNode("", true),
						createVNode(unref(N8nTooltip_default), { content: unref(i18n).baseText("apps.preview.reload") }, {
							default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								icon: "refresh-cw",
								variant: "ghost",
								size: "small",
								class: normalizeClass(_ctx.$style.groupStart),
								"aria-label": unref(i18n).baseText("apps.preview.reload"),
								loading: loading.value,
								disabled: firstBuild.value && !preview.value && !failed.value,
								"data-test-id": "app-preview-reload",
								onClick: reload
							}, null, 8, [
								"class",
								"aria-label",
								"loading",
								"disabled"
							])]),
							_: 1
						}, 8, ["content"]),
						createVNode(unref(N8nTooltip_default), { content: unref(i18n).baseText("apps.preview.openInNewTab") }, {
							default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								icon: "external-link",
								variant: "ghost",
								size: "small",
								"aria-label": unref(i18n).baseText("apps.preview.openInNewTab"),
								disabled: !preview.value,
								"data-test-id": "app-preview-open",
								onClick: openInNewTab
							}, null, 8, ["aria-label", "disabled"])]),
							_: 1
						}, 8, ["content"])
					], 2)
				], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.stage) }, [loading.value && !preview.value && !failed.value ? (openBlock(), createBlock(unref(N8nLoading_default), {
					key: 0,
					loading: true,
					rows: 3,
					"data-test-id": "app-preview-loading"
				})) : failed.value && !preview.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 1,
					icon: {
						type: "icon",
						value: "triangle-alert"
					},
					heading: unref(i18n).baseText("apps.preview.error.heading"),
					description: unref(i18n).baseText("apps.preview.error.description"),
					"button-text": unref(i18n).baseText("apps.preview.error.reload"),
					"data-test-id": "app-preview-error",
					"onClick:button": reload
				}, null, 8, [
					"heading",
					"description",
					"button-text"
				])) : preview.value ? (openBlock(), createElementBlock("iframe", {
					key: preview.value.url,
					ref_key: "frame",
					ref: frame,
					src: frameSrc.value,
					title: unref(i18n).baseText("apps.preview.frameTitle", { interpolate: { name: __props.app.name } }),
					style: normalizeStyle({
						width: SCREEN_WIDTHS[screenSize.value],
						colorScheme: theme.value
					}),
					class: normalizeClass(_ctx.$style.frame),
					sandbox: "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads",
					"data-test-id": "app-preview-frame",
					onLoad: onFrameLoad
				}, null, 46, _hoisted_1$3)) : !unref(canPreview) ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 3,
					icon: {
						type: "icon",
						value: "lock"
					},
					heading: unref(i18n).baseText("apps.preview.noPermission.heading"),
					description: unref(i18n).baseText("apps.preview.noPermission.description"),
					"data-test-id": "app-preview-no-permission"
				}, null, 8, ["heading", "description"])) : awaitingRun.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 4,
					icon: {
						type: "icon",
						value: "circle-play"
					},
					heading: unref(i18n).baseText("apps.preview.confirm.heading", { interpolate: { name: __props.app.name } }),
					description: unref(i18n).baseText("apps.preview.confirm.description"),
					"button-text": unref(i18n).baseText("apps.preview.confirm.run"),
					"data-test-id": "app-preview-confirm",
					"onClick:button": run
				}, null, 8, [
					"heading",
					"description",
					"button-text"
				])) : firstBuild.value ? (openBlock(), createElementBlock("div", {
					key: 5,
					class: normalizeClass(_ctx.$style.firstBuild),
					role: "status",
					"data-test-id": "app-preview-first-build"
				}, [createVNode(unref(N8nSpinner_default), {
					type: "grid",
					size: "xlarge"
				}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.firstBuildText) }, [createVNode(unref(N8nText_default), {
					tag: "h2",
					step: "xl",
					align: "center"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.firstBuild.heading")), 1)]),
					_: 1
				}), createVNode(unref(N8nText_default), {
					color: "text-base",
					align: "center"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.firstBuild.description")), 1)]),
					_: 1
				})], 2)], 2)) : buildFailed.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 6,
					icon: {
						type: "icon",
						value: "triangle-alert"
					},
					heading: unref(i18n).baseText("apps.preview.buildFailedState.heading"),
					description: unref(i18n).baseText("apps.preview.buildFailedState.description"),
					"data-test-id": "app-preview-build-failed"
				}, null, 8, ["heading", "description"])) : (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 7,
					icon: {
						type: "icon",
						value: "app-window"
					},
					heading: unref(i18n).baseText("apps.preview.empty.heading"),
					description: unref(i18n).baseText("apps.preview.empty.description"),
					"data-test-id": "app-preview-empty"
				}, null, 8, ["heading", "description"]))], 2),
				createVNode(AppFeedbackLink_default, { app: __props.app }, null, 8, ["app"])
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	preview: "_preview_11oxg_1",
	toolbar: "_toolbar_11oxg_8",
	left: "_left_11oxg_16",
	center: "_center_11oxg_17",
	right: "_right_11oxg_18",
	active: "_active_11oxg_42",
	groupStart: "_groupStart_11oxg_46",
	hint: "_hint_11oxg_50",
	stage: "_stage_11oxg_57",
	firstBuild: "_firstBuild_11oxg_72",
	firstBuildText: "_firstBuildText_11oxg_80",
	frame: "_frame_11oxg_91"
} }]]);
// ../../modules/apps/frontend/src/components/configure/AppConfigureGeneral.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = ["aria-labelledby"];
var _hoisted_2$1 = ["title"];
var AppConfigureGeneral_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppConfigureGeneral",
	props: { app: {} },
	emits: ["updated"],
	setup(__props, { emit: __emit }) {
		const FIELDS = [{
			id: "name",
			schema: appNameSchema,
			maxLength: 128,
			label: "apps.configure.general.name",
			description: void 0,
			invalidText: "apps.configure.general.nameInvalid"
		}, {
			id: "namespace",
			schema: appNamespaceSchema,
			maxLength: 54,
			label: "apps.configure.general.namespace",
			description: "apps.configure.general.namespaceDescription",
			invalidText: "apps.configure.general.namespaceInvalid"
		}];
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const message = useMessage();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const headingId = useId();
		const fieldId = useId();
		const appUrl = computed(() => settingsStore.moduleSettings.apps?.appUrl);
		const form = ref({
			name: props.app.name,
			namespace: props.app.namespace
		});
		const saving = ref({});
		let pendingSave = Promise.resolve();
		const canUpdate = computed(() => getAppPermissions(props.app.projectId).canUpdate);
		const invalid = computed(() => new Set(FIELDS.filter(({ id, schema }) => !schema.safeParse(form.value[id]).success).map(({ id }) => id)));
		function reset(field) {
			form.value[field] = props.app[field];
		}
		async function confirmNamespaceChange() {
			if (!props.app.publishedUrl) return true;
			return await message.confirm(i18n.baseText("apps.configure.general.namespaceConfirm.message"), i18n.baseText("apps.configure.general.namespaceConfirm.title"), {
				confirmButtonText: i18n.baseText("apps.configure.general.namespaceConfirm.confirm"),
				cancelButtonText: i18n.baseText("generic.cancel"),
				type: "warning"
			}) === "confirm";
		}
		async function save(field, value) {
			try {
				if (field === "namespace" && !await confirmNamespaceChange()) {
					reset(field);
					return;
				}
				const changes = {};
				changes[field] = value;
				emit("updated", await updateApp(rootStore.restApiContext, props.app.projectId, props.app.id, changes));
			} catch (error) {
				toast.showError(error, i18n.baseText("apps.configure.general.saveError"));
			} finally {
				saving.value[field] = false;
			}
		}
		function commit(field) {
			const value = form.value[field].trim();
			if (saving.value[field] || invalid.value.has(field)) return;
			if (value === props.app[field]) {
				reset(field);
				return;
			}
			saving.value[field] = true;
			pendingSave = pendingSave.then(async () => await save(field, value));
		}
		function onKeydown(event, field) {
			if (event.key === "Escape") reset(field);
			if ((event.key === "Enter" || event.key === "Escape") && event.target instanceof HTMLElement) event.target.blur();
		}
		watch(() => props.app.name, () => reset("name"));
		watch(() => props.app.namespace, () => reset("namespace"));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.panel),
				"data-test-id": "app-configure-general"
			}, {
				default: withCtx(() => [createBaseVNode("section", {
					class: normalizeClass(_ctx.$style.body),
					"aria-labelledby": unref(headingId)
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nText_default), {
					id: unref(headingId),
					tag: "h2",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.general.title")), 1)]),
					_: 1
				}, 8, ["id"]), createVNode(unref(N8nText_default), {
					color: "text-light",
					class: normalizeClass(_ctx.$style.description)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.general.description")), 1)]),
					_: 1
				}, 8, ["class"])], 2), (openBlock(), createElementBlock(Fragment, null, renderList(FIELDS, (field) => {
					return createBaseVNode("div", {
						key: field.id,
						class: normalizeClass(_ctx.$style.field)
					}, [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.fieldHeader) }, [createVNode(unref(N8nText_default), {
							tag: "label",
							for: `${unref(fieldId)}-${field.id}`,
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(field.label)), 1)]),
							_: 2
						}, 1032, ["for"]), field.description ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(field.description)), 1)]),
							_: 2
						}, 1024)) : createCommentVNode("", true)], 2),
						createBaseVNode("div", { class: normalizeClass({ [_ctx.$style.url]: field.id === "namespace" && appUrl.value }) }, [
							field.id === "namespace" && appUrl.value ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass([_ctx.$style.urlPart, _ctx.$style.urlPrefix]),
								"data-test-id": "app-configure-namespace-prefix"
							}, toDisplayString(appUrl.value.prefix), 3)) : createCommentVNode("", true),
							createVNode(unref(Input_default), {
								id: `${unref(fieldId)}-${field.id}`,
								modelValue: form.value[field.id],
								"onUpdate:modelValue": ($event) => form.value[field.id] = $event,
								class: normalizeClass([_ctx.$style.input, { [_ctx.$style.invalid]: invalid.value.has(field.id) }]),
								size: "large",
								maxlength: field.maxLength,
								disabled: !canUpdate.value || saving.value[field.id],
								"data-test-id": `app-configure-${field.id}`,
								onBlur: ($event) => commit(field.id),
								onKeydown: ($event) => onKeydown($event, field.id)
							}, null, 8, [
								"id",
								"modelValue",
								"onUpdate:modelValue",
								"class",
								"maxlength",
								"disabled",
								"data-test-id",
								"onBlur",
								"onKeydown"
							]),
							field.id === "namespace" && appUrl.value ? (openBlock(), createElementBlock("span", {
								key: 1,
								class: normalizeClass([_ctx.$style.urlPart, _ctx.$style.urlSuffix]),
								title: appUrl.value.suffix,
								"data-test-id": "app-configure-namespace-suffix"
							}, toDisplayString(appUrl.value.suffix), 11, _hoisted_2$1)) : createCommentVNode("", true)
						], 2),
						invalid.value.has(field.id) ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							class: normalizeClass(_ctx.$style.error),
							"data-test-id": `app-configure-${field.id}-error`
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(field.invalidText)), 1)]),
							_: 2
						}, 1032, ["class", "data-test-id"])) : createCommentVNode("", true)
					], 2);
				}), 64))], 10, _hoisted_1$2)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	panel: "_panel_13uo1_2",
	body: "_body_13uo1_6",
	header: "_header_13uo1_13",
	fieldHeader: "_fieldHeader_13uo1_14",
	description: "_description_13uo1_20",
	field: "_field_13uo1_14",
	invalid: "_invalid_13uo1_31",
	input: "_input_13uo1_35",
	url: "_url_13uo1_40",
	urlPart: "_urlPart_13uo1_56",
	urlPrefix: "_urlPrefix_13uo1_69",
	urlSuffix: "_urlSuffix_13uo1_75",
	error: "_error_13uo1_86"
} }]]);
// ../../modules/apps/frontend/src/composables/useAppBindings.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function toAppBinding(binding) {
	return appBindingSchema.parse(binding);
}
function useAppBindings(app) {
	const i18n = useI18n();
	const toast = useToast();
	const rootStore = useRootStore();
	const bindings = ref([]);
	const warnings = ref([]);
	const loading = ref(false);
	const loaded = ref(false);
	let versionId = toValue(app).draftVersionId;
	let queue = Promise.resolve();
	async function enqueue(task) {
		const result = queue.then(task);
		queue = result.then(() => void 0, () => void 0);
		return await result;
	}
	const warningsByKey = computed(() => new Map(warnings.value.map((warning) => [warning.key, warning])));
	function apply(response) {
		versionId = response.versionId;
		bindings.value = response.bindings;
		warnings.value = response.warnings;
		loaded.value = true;
	}
	async function fetchBindings() {
		const { projectId, id } = toValue(app);
		loading.value = true;
		try {
			apply(await getAppBindings(rootStore.restApiContext, projectId, id));
			return true;
		} catch (error) {
			loaded.value = false;
			toast.showError(error, i18n.baseText("apps.configure.connections.loadError"));
			return false;
		} finally {
			loading.value = false;
		}
	}
	async function change(next) {
		const { projectId, id } = toValue(app);
		try {
			const response = await setAppBindings(rootStore.restApiContext, projectId, id, versionId, next);
			apply(response);
			return response;
		} catch (error) {
			toast.showError(error, i18n.baseText("apps.configure.connections.saveError"));
			if (error instanceof ResponseError && error.httpStatusCode === 409) await fetchBindings();
			return;
		}
	}
	async function load() {
		return await enqueue(fetchBindings);
	}
	async function save(update) {
		return await enqueue(async () => {
			if (!loaded.value && !await fetchBindings()) return void 0;
			return await change(update(bindings.value.map(toAppBinding)));
		});
	}
	return {
		bindings,
		warningsByKey,
		loading,
		loaded,
		load,
		save
	};
}
// ../../modules/apps/frontend/src/components/configure/connections/AppBindingChip.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppBindingChip_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppBindingChip",
	props: {
		binding: {},
		warning: {},
		canUpdate: { type: Boolean }
	},
	emits: ["open", "remove"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const config = computed(() => BINDING_KINDS[props.binding.kind]);
		const warningText = computed(() => props.warning ? i18n.baseText(warningLabel(props.warning.code, props.binding.kind)) : void 0);
		const menuItems = computed(() => [{
			type: "item",
			id: "remove",
			label: i18n.baseText("apps.configure.connections.remove"),
			icon: {
				type: "icon",
				value: "trash-2"
			},
			variant: "destructive"
		}]);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(ContextMenu_default), {
				items: menuItems.value,
				disabled: !__props.canUpdate,
				onSelect: _cache[1] || (_cache[1] = ($event) => emit("remove"))
			}, {
				trigger: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.trigger) }, [createVNode(unref(N8nTooltip_default), {
					content: warningText.value,
					disabled: !warningText.value,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "medium",
						class: normalizeClass([_ctx.$style.chip, { [_ctx.$style.warning]: __props.warning }]),
						"aria-description": warningText.value,
						"data-test-id": `app-binding-${__props.binding.key}`,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("open"))
					}, {
						default: withCtx(() => [
							createVNode(unref(N8nIcon_default), {
								icon: config.value.icon,
								size: 16,
								class: normalizeClass(_ctx.$style.icon)
							}, null, 8, ["icon", "class"]),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.name) }, toDisplayString(__props.binding.name), 3),
							warningText.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 0,
								icon: "triangle-alert",
								size: 14,
								class: normalizeClass(_ctx.$style.warningIcon),
								"data-test-id": `app-binding-${__props.binding.key}-warning`
							}, null, 8, ["class", "data-test-id"])) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, [
						"class",
						"aria-description",
						"data-test-id"
					])]),
					_: 1
				}, 8, ["content", "disabled"])], 2)]),
				_: 1
			}, 8, ["items", "disabled"]);
		};
	}
}), [["__cssModules", { "$style": {
	trigger: "_trigger_qrn9i_1",
	chip: "_chip_qrn9i_7",
	warning: "_warning_qrn9i_12",
	icon: "_icon_qrn9i_18",
	name: "_name_qrn9i_23",
	warningIcon: "_warningIcon_qrn9i_30"
} }]]);
// ../../modules/apps/frontend/src/components/configure/connections/AppBindingDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ACTIONS_MARKER = "\0";
var AppBindingDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppBindingDialog",
	props: {
		binding: {},
		projectId: {},
		warning: {},
		canUpdate: { type: Boolean }
	},
	emits: ["close", "remove"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const config = computed(() => BINDING_KINDS[props.binding.kind]);
		const warningText = computed(() => props.warning ? i18n.baseText(warningLabel(props.warning.code, props.binding.kind)) : void 0);
		const href = computed(() => "missing" in props.binding ? void 0 : router.resolve(config.value.route(props.projectId, resourceIdOf(props.binding))).fullPath);
		const sentence = computed(() => {
			const { template, actions, verbs } = setupSentence(props.binding);
			const list = verbs?.map((verb) => i18n.baseText(verb));
			const [before = "", after = ""] = i18n.baseText(template, { interpolate: { actions: ACTIONS_MARKER } }).split(ACTIONS_MARKER);
			return {
				before,
				actions: i18n.baseText(actions, list ? { interpolate: { verbs: new Intl.ListFormat(i18n.locale, { type: "conjunction" }).format(list) } } : void 0),
				after
			};
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: true,
				size: "medium",
				"data-test-id": `app-binding-${__props.binding.key}-details`,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => !$event && emit("close"))
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), { "as-child": "" }, {
							default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.title) }, [createVNode(unref(N8nIcon_default), {
								icon: config.value.icon,
								size: 20,
								class: normalizeClass(_ctx.$style.icon)
							}, null, 8, ["icon", "class"]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.name) }, toDisplayString(__props.binding.name), 3)], 2)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
						default: withCtx(() => [
							warningText.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 0,
								theme: "warning",
								"data-test-id": `app-binding-${__props.binding.key}-callout`
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(warningText.value), 1)]),
								_: 1
							}, 8, ["data-test-id"])) : createCommentVNode("", true),
							createVNode(unref(N8nText_default), {
								tag: "p",
								size: "medium",
								"data-test-id": `app-binding-${__props.binding.key}-setup`
							}, {
								default: withCtx(() => [
									createTextVNode(toDisplayString(sentence.value.before), 1),
									createBaseVNode("strong", { class: normalizeClass(_ctx.$style.actions) }, toDisplayString(sentence.value.actions), 3),
									createTextVNode(toDisplayString(sentence.value.after), 1)
								]),
								_: 1
							}, 8, ["data-test-id"]),
							href.value ? (openBlock(), createBlock(unref(N8nLink_default), {
								key: 1,
								to: href.value,
								"new-window": true,
								class: normalizeClass(_ctx.$style.open),
								"data-test-id": `app-binding-${__props.binding.key}-open`
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(config.value.openLabel)) + " ", 1), createVNode(unref(N8nIcon_default), {
									icon: "arrow-up-right",
									size: 14
								})]),
								_: 1
							}, 8, [
								"to",
								"class",
								"data-test-id"
							])) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), { class: normalizeClass(_ctx.$style.footer) }, {
						default: withCtx(() => [__props.canUpdate ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "ghost",
							icon: "trash-2",
							"data-test-id": `app-binding-${__props.binding.key}-remove`,
							onClick: _cache[0] || (_cache[0] = ($event) => emit("remove"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.connections.remove")), 1)]),
							_: 1
						}, 8, ["data-test-id"])) : createCommentVNode("", true), createVNode(unref(N8nButton_default), {
							variant: "outline",
							class: normalizeClass(_ctx.$style.close),
							onClick: _cache[1] || (_cache[1] = ($event) => emit("close"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.close")), 1)]),
							_: 1
						}, 8, ["class"])]),
						_: 1
					}, 8, ["class"])
				]),
				_: 1
			}, 8, ["data-test-id"]);
		};
	}
}), [["__cssModules", { "$style": {
	title: "_title_uhpbd_1",
	icon: "_icon_uhpbd_8",
	name: "_name_uhpbd_13",
	body: "_body_uhpbd_20",
	actions: "_actions_uhpbd_28",
	open: "_open_uhpbd_32",
	footer: "_footer_uhpbd_39",
	close: "_close_uhpbd_43"
} }]]);
// ../../modules/apps/frontend/src/components/configure/connections/AppBindingPicker.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["data-test-id"];
var AppBindingPicker_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppBindingPicker",
	props: {
		kind: {},
		projectId: {},
		boundIds: {},
		hasItems: { type: Boolean },
		addResource: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const { debounce } = useDebounce();
		const latestFetch = useLatestFetch();
		const open = ref(false);
		const loading = ref(false);
		const resources = ref([]);
		const resourceCount = ref(0);
		const search = ref("");
		const adding = ref(/* @__PURE__ */ new Set());
		const config = computed(() => BINDING_KINDS[props.kind]);
		const addLabel = computed(() => i18n.baseText(config.value.addLabel));
		const moreResults = computed(() => Math.max(0, resourceCount.value - resources.value.length));
		async function fetchResources(query) {
			const isLatest = latestFetch.next();
			loading.value = true;
			try {
				const result = await listBindableResources(rootStore.restApiContext, props.projectId, props.kind, query || void 0);
				if (!isLatest()) return;
				resources.value = result.data;
				resourceCount.value = result.count;
			} catch (error) {
				if (!isLatest()) return;
				toast.showError(error, i18n.baseText("apps.configure.connections.listError"));
				open.value = false;
			} finally {
				if (isLatest()) loading.value = false;
			}
		}
		const fetchResourcesDebounced = debounce(fetchResources, {
			debounceTime: DEBOUNCE_TIME.INPUT.SEARCH,
			trailing: true
		});
		function onSearch(value) {
			latestFetch.invalidate();
			loading.value = true;
			fetchResourcesDebounced(value.trim());
		}
		async function add(resource) {
			if (adding.value.has(resource.id)) return;
			adding.value.add(resource.id);
			try {
				await props.addResource(resource);
			} finally {
				adding.value.delete(resource.id);
			}
		}
		async function show() {
			open.value = true;
			search.value = "";
			resources.value = [];
			resourceCount.value = 0;
			await fetchResources("");
		}
		function onOpenChange(value) {
			open.value = value;
			if (value) return;
			fetchResourcesDebounced.cancel();
			latestFetch.invalidate();
			loading.value = false;
		}
		onScopeDispose(() => {
			fetchResourcesDebounced.cancel();
			latestFetch.invalidate();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass(_ctx.$style.root) }, [__props.hasItems ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				content: addLabel.value,
				placement: "top"
			}, {
				default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					icon: "plus",
					variant: "ghost",
					size: "medium",
					"aria-label": addLabel.value,
					"data-test-id": `app-binding-add-${__props.kind}`,
					onClick: show
				}, null, 8, ["aria-label", "data-test-id"])]),
				_: 1
			}, 8, ["content"])) : (openBlock(), createBlock(unref(N8nButton_default), {
				key: 1,
				icon: "plus",
				variant: "ghost",
				size: "medium",
				class: normalizeClass(_ctx.$style.emptyAdd),
				"data-test-id": `app-binding-add-${__props.kind}`,
				onClick: show
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(addLabel.value), 1)]),
				_: 1
			}, 8, ["class", "data-test-id"])), createVNode(unref(Dialog_default), {
				open: open.value,
				size: "medium",
				header: addLabel.value,
				"data-test-id": `app-binding-picker-${__props.kind}`,
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createVNode(unref(Input_default), {
							modelValue: search.value,
							"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => search.value = $event), onSearch],
							placeholder: unref(i18n).baseText("apps.configure.connections.search"),
							"aria-label": unref(i18n).baseText("apps.configure.connections.search"),
							"data-test-id": "app-binding-picker-search"
						}, {
							prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
							_: 1
						}, 8, [
							"modelValue",
							"placeholder",
							"aria-label"
						]),
						loading.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.connections.loading")), 1)]),
							_: 1
						})) : resources.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(search.value.trim() ? unref(i18n).baseText(config.value.noMatches) : unref(i18n).baseText("apps.configure.connections.empty")), 1)]),
							_: 1
						})) : (openBlock(), createElementBlock("ul", {
							key: 2,
							class: normalizeClass(_ctx.$style.list)
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(resources.value, (resource) => {
							return openBlock(), createElementBlock("li", {
								key: resource.id,
								class: normalizeClass(_ctx.$style.item),
								"data-test-id": `app-binding-picker-item-${resource.id}`
							}, [
								createVNode(unref(N8nIcon_default), {
									icon: config.value.icon,
									size: 16,
									class: normalizeClass(_ctx.$style.icon)
								}, null, 8, ["icon", "class"]),
								createVNode(unref(N8nText_default), {
									bold: "",
									class: normalizeClass(_ctx.$style.name)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(resource.name), 1)]),
									_: 2
								}, 1032, ["class"]),
								__props.boundIds.has(resource.id) ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									color: "text-light",
									class: normalizeClass(_ctx.$style.added),
									"data-test-id": `app-binding-picker-added-${resource.id}`
								}, {
									default: withCtx(() => [createVNode(unref(N8nIcon_default), {
										icon: "check",
										size: 14
									}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("apps.configure.connections.added")), 1)]),
									_: 1
								}, 8, ["class", "data-test-id"])) : (openBlock(), createBlock(unref(N8nButton_default), {
									key: 1,
									variant: "outline",
									size: "small",
									"data-test-id": `app-binding-picker-add-${resource.id}`,
									loading: adding.value.has(resource.id),
									onClick: ($event) => add(resource)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(addLabel.value), 1)]),
									_: 1
								}, 8, [
									"data-test-id",
									"loading",
									"onClick"
								]))
							], 10, _hoisted_1$1);
						}), 128))], 2)),
						!loading.value && moreResults.value > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 3,
							size: "small",
							color: "text-light",
							"data-test-id": "app-binding-picker-more-results"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.connections.moreResults", { interpolate: { count: moreResults.value } })), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, [
				"open",
				"header",
				"data-test-id"
			])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	root: "_root_1ihm2_1",
	emptyAdd: "_emptyAdd_1ihm2_6",
	body: "_body_1ihm2_14",
	list: "_list_1ihm2_20",
	item: "_item_1ihm2_29",
	icon: "_icon_1ihm2_36",
	name: "_name_1ihm2_41",
	added: "_added_1ihm2_49"
} }]]);
// ../../modules/apps/frontend/src/components/configure/connections/bindingKey.ts
var MAX_KEY_LENGTH = 64;
var KIND_PREFIX = {
	workflow: "workflow",
	dataTable: "table",
	agent: "agent"
};
function camelCase(name) {
	return name.normalize("NFD").replace(/\p{M}/gu, "").split(/[^a-zA-Z0-9]+/).filter(Boolean).map((word, index) => index === 0 ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1)).join("");
}
function deriveBindingKey(name, kind, takenKeys) {
	const taken = new Set(takenKeys);
	let base = camelCase(name);
	if (!/^[a-z]/.test(base)) base = KIND_PREFIX[kind] + base.charAt(0).toUpperCase() + base.slice(1);
	let key = base.slice(0, MAX_KEY_LENGTH);
	for (let suffix = 2; taken.has(key); suffix++) key = base.slice(0, MAX_KEY_LENGTH - String(suffix).length) + suffix;
	return appBindingKeySchema.parse(key);
}
// ../../modules/apps/frontend/src/components/configure/connections/AppConnectionsCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["aria-labelledby"];
var _hoisted_2 = ["data-test-id"];
var AppConnectionsCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppConnectionsCard",
	props: {
		app: {},
		versions: {}
	},
	emits: ["updated"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const headingId = useId();
		const { bindings, warningsByKey, loading, loaded, load, save } = useAppBindings(() => props.app);
		const openKey = ref();
		const removeTarget = ref();
		const removeOpen = ref(false);
		const openBinding = computed(() => bindings.value.find(({ key }) => key === openKey.value));
		const canUpdate = computed(() => getAppPermissions(props.app.projectId).canUpdate && loaded.value && !loading.value);
		const rows = computed(() => BINDING_KIND_ORDER.map((kind) => {
			const ofKind = bindings.value.filter((binding) => binding.kind === kind);
			return {
				kind,
				label: BINDING_KINDS[kind].label,
				bindings: ofKind,
				boundIds: new Set(ofKind.map(resourceIdOf))
			};
		}));
		async function persist(update) {
			const response = await save(update);
			if (!response) return;
			emit("updated", {
				...props.app,
				draftVersionId: response.versionId
			});
			await props.versions.refresh();
		}
		async function add(kind, resource) {
			await persist((current) => [...current, createBinding(kind, deriveBindingKey(resource.name, kind, current.map(({ key }) => key)), resource.id, BINDING_KINDS[kind].defaultPermissions)]);
		}
		function requestRemove(binding) {
			removeTarget.value = binding;
			removeOpen.value = true;
		}
		async function confirmRemove() {
			if (!removeOpen.value) return;
			removeOpen.value = false;
			const key = removeTarget.value?.key;
			if (!key) return;
			if (openKey.value === key) openKey.value = void 0;
			await persist((current) => current.filter((binding) => binding.key !== key));
		}
		onMounted(load);
		watch(() => props.app.publishedVersionId, async () => await load());
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.panel),
				"data-test-id": "app-configure-connections"
			}, {
				default: withCtx(() => [
					createBaseVNode("section", {
						class: normalizeClass(_ctx.$style.body),
						"aria-labelledby": unref(headingId)
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nText_default), {
						id: unref(headingId),
						tag: "h2",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.connections.title")), 1)]),
						_: 1
					}, 8, ["id"]), createVNode(unref(N8nText_default), {
						color: "text-light",
						class: normalizeClass(_ctx.$style.description)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.configure.connections.description")), 1)]),
						_: 1
					}, 8, ["class"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.rows) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
						return openBlock(), createElementBlock(Fragment, { key: row.kind }, [row.bindings.length > 0 || canUpdate.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.row),
							"data-test-id": `app-connections-${row.kind}`
						}, [row.bindings.length > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							bold: "",
							class: normalizeClass(_ctx.$style.label)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(row.label)), 1)]),
							_: 2
						}, 1032, ["class"])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.chips) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(row.bindings, (binding) => {
							return openBlock(), createBlock(AppBindingChip_default, {
								key: binding.key,
								binding,
								warning: unref(warningsByKey).get(binding.key),
								"can-update": canUpdate.value,
								onOpen: ($event) => openKey.value = binding.key,
								onRemove: ($event) => requestRemove(binding)
							}, null, 8, [
								"binding",
								"warning",
								"can-update",
								"onOpen",
								"onRemove"
							]);
						}), 128)), canUpdate.value ? (openBlock(), createBlock(AppBindingPicker_default, {
							key: 0,
							kind: row.kind,
							"project-id": __props.app.projectId,
							"bound-ids": row.boundIds,
							"has-items": row.bindings.length > 0,
							"add-resource": (resource) => add(row.kind, resource)
						}, null, 8, [
							"kind",
							"project-id",
							"bound-ids",
							"has-items",
							"add-resource"
						])) : createCommentVNode("", true)], 2)], 10, _hoisted_2)) : createCommentVNode("", true)], 64);
					}), 128))], 2)], 10, _hoisted_1),
					openBinding.value ? (openBlock(), createBlock(AppBindingDialog_default, {
						key: 0,
						binding: openBinding.value,
						"project-id": __props.app.projectId,
						warning: unref(warningsByKey).get(openBinding.value.key),
						"can-update": canUpdate.value,
						onClose: _cache[0] || (_cache[0] = ($event) => openKey.value = void 0),
						onRemove: _cache[1] || (_cache[1] = ($event) => requestRemove(openBinding.value))
					}, null, 8, [
						"binding",
						"project-id",
						"warning",
						"can-update"
					])) : createCommentVNode("", true),
					createVNode(unref(AlertDialog_default), {
						open: removeOpen.value,
						size: "medium",
						stacked: openBinding.value !== void 0,
						title: unref(i18n).baseText("apps.configure.connections.removeConfirm.title", { interpolate: { name: removeTarget.value?.name ?? "" } }),
						description: removeTarget.value && unref(i18n).baseText(unref(BINDING_KINDS)[removeTarget.value.kind].removeMessage),
						"action-label": unref(i18n).baseText("apps.configure.connections.removeConfirm.confirm"),
						"action-variant": "destructive",
						"cancel-label": unref(i18n).baseText("generic.cancel"),
						onAction: confirmRemove,
						"onUpdate:open": _cache[2] || (_cache[2] = ($event) => removeOpen.value = $event)
					}, null, 8, [
						"open",
						"stacked",
						"title",
						"description",
						"action-label",
						"cancel-label"
					])
				]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	panel: "_panel_1k17y_2",
	body: "_body_1k17y_6",
	header: "_header_1k17y_13",
	description: "_description_1k17y_19",
	rows: "_rows_1k17y_24",
	row: "_row_1k17y_24",
	label: "_label_1k17y_37",
	chips: "_chips_1k17y_43"
} }]]);
// ../../modules/apps/frontend/src/components/configure/AppConfigure.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var AppConfigure_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppConfigure",
	props: {
		app: {},
		versions: {}
	},
	emits: ["updated"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.page),
				"data-test-id": "app-view-configure"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.column) }, [createVNode(AppConfigureGeneral_default, {
				app: __props.app,
				onUpdated: _cache[0] || (_cache[0] = ($event) => emit("updated", $event))
			}, null, 8, ["app"]), createVNode(AppConnectionsCard_default, {
				app: __props.app,
				versions: __props.versions,
				onUpdated: _cache[1] || (_cache[1] = ($event) => emit("updated", $event))
			}, null, 8, ["app", "versions"])], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	page: "_page_1lfhf_3",
	column: "_column_1lfhf_10"
} }]]);
// ../../modules/apps/frontend/src/components/versions/AppVersionsPanel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppVersionsPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppVersionsPanel",
	props: {
		app: {},
		versions: {}
	},
	emits: [
		"updated",
		"restored",
		"close"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const { versions: list, loading, failed } = props.versions;
		const canUpdate = computed(() => getAppPermissions(props.app.projectId).canUpdate);
		const selected = ref(null);
		const publishOpen = ref(false);
		const restoring = ref(false);
		function isDraft(version) {
			return version.id === props.app.draftVersionId;
		}
		function publishDisabledReason(version) {
			if (!canUpdate.value) return i18n.baseText("apps.versions.noPermission");
			if (isBuilt(version)) return void 0;
			return i18n.baseText(isDraft(version) ? "apps.versions.notBuilt" : "apps.versions.notBuiltRestore");
		}
		function actions(version) {
			const items = [];
			if (version.id !== props.app.publishedVersionId) {
				const reason = publishDisabledReason(version);
				items.push({
					id: "publish",
					label: i18n.baseText("apps.versions.publish"),
					disabled: reason !== void 0,
					description: reason
				});
			}
			if (!isDraft(version)) items.push({
				id: "restore",
				label: i18n.baseText("apps.versions.restore"),
				disabled: !canUpdate.value || restoring.value,
				description: canUpdate.value ? void 0 : i18n.baseText("apps.versions.noPermission")
			});
			return items;
		}
		async function restore(version) {
			restoring.value = true;
			try {
				await restoreAppVersion(rootStore.restApiContext, props.app.projectId, props.app.id, version.id, { baseVersionId: props.app.draftVersionId });
				emit("restored");
			} catch (error) {
				toast.showError(error, i18n.baseText("apps.versions.restoreError"));
				if (error instanceof ResponseError && error.httpStatusCode === 409) emit("restored");
			} finally {
				restoring.value = false;
			}
		}
		async function onSelect(action, version) {
			if (!actions(version).some((item) => item.id === action && !item.disabled)) return;
			if (action === "restore") {
				await restore(version);
				return;
			}
			selected.value = version;
			publishOpen.value = true;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("aside", {
				class: normalizeClass(_ctx.$style.panel),
				"data-test-id": "app-versions-panel"
			}, [
				createBaseVNode("header", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nText_default), {
					bold: "",
					color: "text-dark"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.versions.title")), 1)]),
					_: 1
				}), createVNode(unref(N8nIconButton_default), {
					icon: "x",
					variant: "ghost",
					size: "small",
					"aria-label": unref(i18n).baseText("generic.close"),
					"data-test-id": "app-versions-close",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
				}, null, 8, ["aria-label"])], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [unref(loading) && !unref(list).length ? (openBlock(), createBlock(unref(N8nLoading_default), {
					key: 0,
					loading: true,
					rows: 3,
					"data-test-id": "app-versions-loading"
				})) : unref(failed) && !unref(list).length ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.error),
					"data-test-id": "app-versions-error"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.versions.loadError")), 1)]),
					_: 1
				}), createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "small",
					label: unref(i18n).baseText("generic.retry"),
					"data-test-id": "app-versions-retry",
					onClick: _cache[1] || (_cache[1] = ($event) => __props.versions.refresh())
				}, null, 8, ["label"])], 2)) : !unref(list).length ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					size: "small",
					color: "text-light",
					"data-test-id": "app-versions-empty"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.versions.empty")), 1)]),
					_: 1
				})) : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(unref(list), (version, index) => {
					return openBlock(), createElementBlock("div", {
						key: version.id,
						class: normalizeClass([_ctx.$style.row, { [_ctx.$style.current]: index === 0 }]),
						"data-test-id": "app-version-row"
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.text) }, [
						createVNode(unref(N8nText_default), { color: "text-dark" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(getAppVersionLabel)(version)), 1)]),
							_: 2
						}, 1024),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createVNode(unref(N8nTimeAgo_default), {
								date: version.createdAt,
								locale: unref(rootStore).defaultLocale
							}, null, 8, ["date", "locale"])]),
							_: 2
						}, 1024),
						version.id === __props.app.publishedVersionId ? (openBlock(), createBlock(unref(N8nBadge_default), {
							key: 0,
							class: normalizeClass(_ctx.$style.badge),
							variant: "success",
							"data-test-id": "app-version-published"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.publish.published")), 1)]),
							_: 1
						}, 8, ["class"])) : unref(isBuilding)(version.buildStatus) ? (openBlock(), createBlock(unref(N8nBadge_default), {
							key: 1,
							class: normalizeClass(_ctx.$style.badge),
							variant: "info",
							"data-test-id": "app-version-status"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.building")), 1)]),
							_: 1
						}, 8, ["class"])) : version.buildStatus === "failed" ? (openBlock(), createBlock(unref(N8nBadge_default), {
							key: 2,
							class: normalizeClass(_ctx.$style.badge),
							variant: "danger",
							"data-test-id": "app-version-status"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("apps.preview.buildFailed")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 2), actions(version).length ? (openBlock(), createBlock(unref(N8nActionDropdown_default), {
						key: 0,
						items: actions(version),
						placement: "bottom-end",
						"data-test-id": "app-version-actions",
						onSelect: ($event) => onSelect($event, version)
					}, {
						menuItem: withCtx((item) => [createVNode(unref(N8nTooltip_default), {
							content: item.description,
							disabled: !item.description,
							placement: "left"
						}, {
							default: withCtx(() => [createBaseVNode("span", null, toDisplayString(item.label), 1)]),
							_: 2
						}, 1032, ["content", "disabled"])]),
						activator: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							icon: "ellipsis",
							variant: "ghost",
							size: "small",
							"aria-label": unref(i18n).baseText("apps.versions.actions")
						}, null, 8, ["aria-label"])]),
						_: 1
					}, 8, ["items", "onSelect"])) : createCommentVNode("", true)], 2);
				}), 128))], 2),
				selected.value ? (openBlock(), createBlock(AppPublishDialog_default, {
					key: 0,
					open: publishOpen.value,
					"onUpdate:open": _cache[2] || (_cache[2] = ($event) => publishOpen.value = $event),
					app: __props.app,
					version: selected.value,
					onUpdated: _cache[3] || (_cache[3] = ($event) => emit("updated", $event))
				}, null, 8, [
					"open",
					"app",
					"version"
				])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	panel: "_panel_q8u70_1",
	header: "_header_q8u70_14",
	body: "_body_q8u70_22",
	row: "_row_q8u70_30",
	current: "_current_q8u70_38",
	text: "_text_q8u70_42",
	error: "_error_q8u70_50",
	badge: "_badge_q8u70_57"
} }]]);
// ../../modules/apps/frontend/src/components/AppView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AppView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppView",
	props: /*@__PURE__*/ mergeModels({
		projectId: {},
		appId: {},
		inspectable: { type: Boolean },
		elementSelected: { type: Boolean },
		assistantWorking: { type: Boolean }
	}, {
		"section": { default: "preview" },
		"sectionModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["deleted", "element-selected"], ["update:section"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const latestFetch = useLatestFetch();
		const latestAttentionFetch = useLatestFetch();
		const telemetry = useTelemetry();
		const app = ref(null);
		const loading = ref(true);
		const versionsOpen = ref(false);
		const versions = useAppVersions(() => props.projectId, () => app.value?.id);
		const section = useModel(__props, "section");
		const activeTab = computed({
			get: () => section.value === "configure" ? "configure" : "preview",
			set: (tab) => {
				section.value = tab;
			}
		});
		const attentionCount = ref(0);
		async function loadAttention() {
			const isLatest = latestAttentionFetch.next();
			if (!app.value) {
				attentionCount.value = 0;
				return;
			}
			try {
				const { warnings } = await getAppBindings(rootStore.restApiContext, app.value.projectId, app.value.id);
				if (isLatest()) attentionCount.value = new Set(warnings.map(({ key }) => key)).size;
			} catch {
				if (isLatest()) attentionCount.value = 0;
			}
		}
		watch(() => [
			app.value?.id,
			app.value?.draftVersionId,
			activeTab.value
		], loadAttention);
		async function loadApp(keepView = false) {
			const isLatest = latestFetch.next();
			if (!keepView) {
				app.value = null;
				loading.value = true;
			}
			try {
				const result = await getApp(rootStore.restApiContext, props.projectId, props.appId);
				if (!isLatest()) return;
				app.value = result;
				if (!keepView) telemetry.track(TELEMETRY_EVENT.APPS.USER_OPENED_APP_BUILDER, {
					app_id: result.id,
					project_id: result.projectId,
					is_published: result.publishedVersionId !== null
				});
			} catch (error) {
				if (!isLatest()) return;
				if (error instanceof ResponseError && error.httpStatusCode === 404) app.value = null;
				else toast.showError(error, i18n.baseText("apps.detail.loadError"));
			}
			loading.value = false;
		}
		async function refresh() {
			await loadApp(true);
			await versions.refresh();
		}
		function onAppUpdated(updated) {
			const publishChanged = updated.publishedVersionId !== app.value?.publishedVersionId;
			app.value = updated;
			if (publishChanged) versions.refresh();
		}
		watch(() => [props.projectId, props.appId], async () => {
			versionsOpen.value = false;
			await loadApp();
		}, { immediate: true });
		__expose({ refresh });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.view),
				"data-test-id": "app-view"
			}, [loading.value || app.value ? (openBlock(), createBlock(AppHeader_default, {
				key: 0,
				tab: activeTab.value,
				"onUpdate:tab": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
				"project-id": __props.projectId,
				app: app.value,
				"publishable-version": unref(versions).latestBuilt.value,
				"attention-count": attentionCount.value,
				onUpdated: onAppUpdated,
				onDeleted: _cache[1] || (_cache[1] = ($event) => emit("deleted", $event)),
				onShowVersions: _cache[2] || (_cache[2] = ($event) => versionsOpen.value = true)
			}, null, 8, [
				"tab",
				"project-id",
				"app",
				"publishable-version",
				"attention-count"
			])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.workspace) }, [createBaseVNode("main", { class: normalizeClass([_ctx.$style.content, {
				[_ctx.$style.flush]: app.value && activeTab.value === "preview",
				[_ctx.$style.unpadded]: app.value && activeTab.value === "configure"
			}]) }, [loading.value ? (openBlock(), createBlock(unref(N8nLoading_default), {
				key: 0,
				loading: true,
				rows: 3,
				"data-test-id": "app-view-loading"
			})) : !app.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 1,
				heading: unref(i18n).baseText("apps.detail.notFound.heading"),
				description: unref(i18n).baseText("apps.detail.notFound.description"),
				"data-test-id": "app-view-not-found"
			}, null, 8, ["heading", "description"])) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [activeTab.value === "preview" ? (openBlock(), createBlock(AppPreview_default, {
				key: 0,
				"project-id": __props.projectId,
				app: app.value,
				versions: unref(versions),
				inspectable: __props.inspectable,
				"element-selected": __props.elementSelected,
				"assistant-working": __props.assistantWorking,
				onElementSelected: _cache[3] || (_cache[3] = ($event) => emit("element-selected", $event))
			}, null, 8, [
				"project-id",
				"app",
				"versions",
				"inspectable",
				"element-selected",
				"assistant-working"
			])) : (openBlock(), createBlock(AppConfigure_default, {
				key: 1,
				app: app.value,
				versions: unref(versions),
				onUpdated: onAppUpdated
			}, null, 8, ["app", "versions"]))], 64))], 2), app.value && versionsOpen.value ? (openBlock(), createBlock(AppVersionsPanel_default, {
				key: 0,
				app: app.value,
				versions: unref(versions),
				onUpdated: onAppUpdated,
				onRestored: refresh,
				onClose: _cache[4] || (_cache[4] = ($event) => versionsOpen.value = false)
			}, null, 8, ["app", "versions"])) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	view: "_view_1jxld_1",
	workspace: "_workspace_1jxld_8",
	content: "_content_1jxld_17",
	flush: "_flush_1jxld_30",
	unpadded: "_unpadded_1jxld_36"
} }]]);
export { AppView_default as t };
