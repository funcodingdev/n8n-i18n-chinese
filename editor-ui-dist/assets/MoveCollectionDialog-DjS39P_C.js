import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { CD as useToast, CI as Dialog_default, K_ as splitName, SI as DialogDescription_default, TI as DialogHeader_default, Y_ as useProjectsStore, ZL as N8nLink_default, _v as useLatestFetch, _y as AGENT_BUILDER_VIEW, av as useRBACStore, bI as DialogFooter_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, nz as N8nTooltip_default, qO as ResponseError, q_ as useAvailableProjectSearch, sz as N8nText_default, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { t as ProjectSharing_default } from "./ProjectSharing-XyCEFqX4.js";
import { n as useCollectionsStore } from "./useIsKnowledgeSandboxConfigured-Lvgx3cZR.js";
// src/features/settings/context/components/CollectionAgentNames.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var _hoisted_2 = ["data-test-id"];
var _hoisted_3 = ["href", "data-test-id"];
/** Above this number, the agent names move from the text to a tooltip on the count. */
var MAX_INLINE_AGENT_NAMES = 5;
var CollectionAgentNames_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionAgentNames",
	props: {
		agents: {},
		namedKey: {},
		tooltipKey: {},
		interpolate: {},
		testIdPrefix: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		function agentHref(agent) {
			return router.resolve({
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: agent.projectId,
					agentId: agent.id
				}
			}).href;
		}
		const nameParts = computed(() => {
			let index = 0;
			return new Intl.ListFormat(i18n.locale, {
				type: "unit",
				style: "short"
			}).formatToParts(props.agents.map((agent) => agent.name)).map((part) => part.type === "element" ? { agent: props.agents[index++] } : { literal: part.value });
		});
		return (_ctx, _cache) => {
			return props.agents.length > MAX_INLINE_AGENT_NAMES ? (openBlock(), createBlock(unref(I18nT), {
				key: 0,
				keypath: props.tooltipKey,
				scope: "global"
			}, createSlots({
				agents: withCtx(() => [createVNode(unref(N8nTooltip_default), {
					"as-child": "",
					placement: "top"
				}, {
					content: withCtx(() => [createBaseVNode("ul", {
						class: normalizeClass(_ctx.$style.list),
						"data-test-id": `${props.testIdPrefix}-list`
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(props.agents, (agent, index) => {
						return openBlock(), createElementBlock("li", { key: agent.id }, [createBaseVNode("a", {
							href: agentHref(agent),
							target: "_blank",
							rel: "noopener",
							class: normalizeClass(_ctx.$style.tooltipLink),
							"data-test-id": `${props.testIdPrefix}-link`
						}, toDisplayString(agent.name), 11, _hoisted_3), index < props.agents.length - 1 ? (openBlock(), createElementBlock("span", {
							key: 0,
							class: normalizeClass(_ctx.$style.srOnly)
						}, ", ", 2)) : createCommentVNode("", true)]);
					}), 128))], 10, _hoisted_2)]),
					default: withCtx(() => [createBaseVNode("span", {
						tabindex: "0",
						class: normalizeClass(_ctx.$style.trigger),
						"data-test-id": `${props.testIdPrefix}-trigger`
					}, toDisplayString(unref(i18n).baseText("settings.context.collections.agentsCount", { interpolate: { count: props.agents.length } })), 11, _hoisted_1)]),
					_: 1
				})]),
				_: 2
			}, [renderList(props.interpolate ?? {}, (value, name) => {
				return {
					name,
					fn: withCtx(() => [createTextVNode(toDisplayString(value), 1)])
				};
			})]), 1032, ["keypath"])) : (openBlock(), createBlock(unref(I18nT), {
				key: 1,
				keypath: props.namedKey,
				plural: props.agents.length,
				scope: "global"
			}, createSlots({
				count: withCtx(() => [createTextVNode(toDisplayString(props.agents.length), 1)]),
				names: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(nameParts.value, (part, index) => {
					return openBlock(), createElementBlock(Fragment, { key: index }, ["agent" in part ? (openBlock(), createBlock(unref(N8nLink_default), {
						key: 0,
						to: agentHref(part.agent),
						"new-window": "",
						size: "small",
						"data-test-id": `${props.testIdPrefix}-link`
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(part.agent.name), 1)]),
						_: 2
					}, 1032, ["to", "data-test-id"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(part.literal), 1)], 64))], 64);
				}), 128))]),
				_: 2
			}, [renderList(props.interpolate ?? {}, (value, name) => {
				return {
					name,
					fn: withCtx(() => [createTextVNode(toDisplayString(value), 1)])
				};
			})]), 1032, ["keypath", "plural"]));
		};
	}
}), [["__cssModules", { "$style": {
	trigger: "_trigger_9pjeg_7",
	tooltipLink: "_tooltipLink_9pjeg_14",
	srOnly: "_srOnly_9pjeg_19",
	list: "_list_9pjeg_29"
} }]]);
// src/features/settings/context/components/DeleteCollectionDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var DeleteCollectionDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "DeleteCollectionDialog",
	props: {
		collection: {},
		agents: {}
	},
	emits: ["close", "deleted"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { showError, showMessage } = useToast();
		const collectionsStore = useCollectionsStore();
		const deleting = ref(false);
		const loadedAgents = ref(null);
		const agents = computed(() => props.agents ?? loadedAgents.value);
		const agentCount = computed(() => props.collection.agentCount);
		const matchingAgents = computed(() => agents.value?.length === agentCount.value ? agents.value : null);
		async function loadAgents() {
			if (agentCount.value === 0 || props.agents) return;
			try {
				loadedAgents.value = await collectionsStore.listCollectionAgents(props.collection.homeProject.id, props.collection.id);
			} catch {}
		}
		onMounted(loadAgents);
		function close() {
			if (deleting.value) return;
			emit("close");
		}
		function onOpenChange(open) {
			if (!open) close();
		}
		async function deleteCollection() {
			if (deleting.value) return;
			const collection = props.collection;
			deleting.value = true;
			try {
				await collectionsStore.deleteCollection(collection.homeProject.id, collection.id);
				showMessage({
					title: i18n.baseText("settings.context.collections.delete.success", { interpolate: { name: collection.name } }),
					type: "success"
				});
				emit("deleted", collection);
			} catch (error) {
				showError(error, i18n.baseText("settings.context.collections.error.delete"));
			} finally {
				deleting.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				header: unref(i18n).baseText("settings.context.collections.delete.title", { interpolate: { name: __props.collection.name } }),
				"data-test-id": "collection-delete-dialog",
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), { tag: "p" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.message")), 1)]),
						_: 1
					}), agentCount.value > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "warning",
						class: normalizeClass(_ctx.$style.agentsWarning),
						"data-test-id": "collection-delete-agents-warning"
					}, {
						default: withCtx(() => [matchingAgents.value ? (openBlock(), createBlock(CollectionAgentNames_default, {
							key: 0,
							agents: matchingAgents.value,
							"named-key": "settings.context.collections.delete.agentsNamed",
							"tooltip-key": "settings.context.collections.delete.agentsTooltip",
							"test-id-prefix": "collection-delete-agents"
						}, null, 8, ["agents"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.agents", {
							interpolate: { count: agentCount.value },
							adjustToNumber: agentCount.value
						})), 1)], 64))]),
						_: 1
					}, 8, ["class"])) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						tag: "p",
						"data-test-id": "collection-delete-no-agents"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.noAgents")), 1)]),
						_: 1
					}))]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						disabled: deleting.value,
						label: unref(i18n).baseText("settings.context.collections.delete.cancel"),
						"data-test-id": "collection-delete-cancel",
						onClick: close
					}, null, 8, ["disabled", "label"]), createVNode(unref(N8nButton_default), {
						variant: "destructive",
						loading: deleting.value,
						label: unref(i18n).baseText("settings.context.collections.delete.confirm"),
						"data-test-id": "collection-delete-confirm",
						onClick: deleteCollection
					}, null, 8, ["loading", "label"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_12rsh_1",
	agentsWarning: "_agentsWarning_12rsh_5"
} }]]);
// src/features/settings/context/components/MoveCollectionDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MoveCollectionDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MoveCollectionDialog",
	props: { collection: {} },
	emits: ["close", "moved"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { showError, showMessage } = useToast();
		const projectsStore = useProjectsStore();
		const collectionsStore = useCollectionsStore();
		const rbacStore = useRBACStore();
		const previewFetch = useLatestFetch();
		const destination = ref(null);
		const preview = ref(null);
		const checking = ref(false);
		const moving = ref(false);
		const destinationProjectId = computed(() => destination.value?.id ?? "");
		/** A personal project is named `First Last <email>`; the owner is the name part. */
		function projectLabel(project) {
			if (project.type !== "personal") return project.name ?? project.id;
			const { name, email } = splitName(project.name ?? "");
			return name ?? email ?? project.name ?? project.id;
		}
		const destinationLabel = computed(() => destination.value ? projectLabel(destination.value) : "");
		const homeProjectLabel = computed(() => projectLabel(props.collection.homeProject));
		const isInTeamProject = computed(() => props.collection.homeProject.type === "team");
		async function reloadMyProjects() {
			try {
				await projectsStore.getMyProjects();
			} catch {}
		}
		const myProjectsLoaded = reloadMyProjects();
		const searchProjects = useAvailableProjectSearch();
		async function searchDestinations(query) {
			if (!projectsStore.globalProjectPermissions.list) await myProjectsLoaded;
			return await searchProjects(query);
		}
		/**
		* The server needs `agent:update` in the destination. A project from the search of
		* a user who can list all projects has no scopes, so the global scope decides.
		*/
		function canMoveTo(project) {
			if (project.id === props.collection.homeProject.id) return false;
			return project.scopes ? project.scopes.includes("agent:update") : rbacStore.hasScope("agent:update");
		}
		const canMove = computed(() => preview.value !== null && !preview.value.nameInUse && !checking.value && !moving.value && destinationProjectId.value !== "");
		async function loadPreview(projectId) {
			const isLatest = previewFetch.next();
			preview.value = null;
			if (!projectId) {
				checking.value = false;
				return;
			}
			checking.value = true;
			try {
				const result = await collectionsStore.getMovePreview(props.collection.homeProject.id, props.collection.id, projectId);
				if (isLatest()) preview.value = result;
			} catch (error) {
				if (isLatest()) showError(error, i18n.baseText("settings.context.collections.move.error.preview"));
			} finally {
				if (isLatest()) checking.value = false;
			}
		}
		watch(destinationProjectId, (projectId) => {
			loadPreview(projectId);
		});
		onBeforeUnmount(() => {
			previewFetch.invalidate();
		});
		function close() {
			if (moving.value) return;
			emit("close");
		}
		function onOpenChange(open) {
			if (!open) close();
		}
		async function move() {
			if (!canMove.value || !preview.value) return;
			const collection = props.collection;
			const label = destinationLabel.value;
			moving.value = true;
			try {
				const moved = await collectionsStore.moveCollection(collection.homeProject.id, collection.id, destinationProjectId.value);
				showMessage({
					title: i18n.baseText("settings.context.collections.move.success", { interpolate: {
						name: collection.name,
						project: label
					} }),
					type: "success"
				});
				emit("moved", moved);
			} catch (error) {
				if (error instanceof ResponseError && error.httpStatusCode === 409) {
					preview.value = {
						...preview.value,
						nameInUse: true
					};
					return;
				}
				showError(error, i18n.baseText("settings.context.collections.move.error"));
			} finally {
				moving.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				size: "medium",
				"data-test-id": "collection-move-dialog",
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.move.title")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
						default: withCtx(() => [
							createVNode(unref(DialogDescription_default), { "data-test-id": "collection-move-current" }, {
								default: withCtx(() => [createVNode(unref(I18nT), {
									keypath: "projects.move.resource.modal.message",
									scope: "global"
								}, createSlots({
									resourceName: withCtx(() => [createBaseVNode("strong", null, toDisplayString(__props.collection.name), 1)]),
									_: 2
								}, [isInTeamProject.value ? {
									name: "inTeamProject",
									fn: withCtx(() => [createVNode(unref(I18nT), {
										keypath: "projects.move.resource.modal.message.team",
										scope: "global"
									}, {
										resourceHomeProjectName: withCtx(() => [createBaseVNode("strong", null, toDisplayString(homeProjectLabel.value), 1)]),
										_: 1
									})]),
									key: "0"
								} : {
									name: "inPersonalProject",
									fn: withCtx(() => [createVNode(unref(I18nT), {
										keypath: "projects.move.resource.modal.message.personal",
										scope: "global"
									}, {
										resourceHomeProjectName: withCtx(() => [createBaseVNode("strong", null, toDisplayString(homeProjectLabel.value), 1)]),
										_: 1
									})]),
									key: "1"
								}]), 1024)]),
								_: 1
							}),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createVNode(ProjectSharing_default, {
								modelValue: destination.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => destination.value = $event),
								"search-fn": searchDestinations,
								"filter-fn": canMoveTo,
								readonly: moving.value,
								placeholder: unref(i18n).baseText("projects.move.resource.modal.selectPlaceholder"),
								"empty-options-text": unref(i18n).baseText("settings.context.collections.move.destination.none"),
								"data-test-id": "collection-move-destination"
							}, null, 8, [
								"modelValue",
								"readonly",
								"placeholder",
								"empty-options-text"
							]), preview.value?.nameInUse ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								role: "alert",
								tag: "p",
								size: "small",
								color: "danger",
								"data-test-id": "collection-move-name-in-use"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.move.nameInUse", { interpolate: {
									name: __props.collection.name,
									project: destinationLabel.value
								} })), 1)]),
								_: 1
							})) : createCommentVNode("", true)], 2),
							checking.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								role: "status",
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.move.checking")), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							preview.value && preview.value.agents.length > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 1,
								theme: "warning",
								class: normalizeClass(_ctx.$style.agentsWarning),
								"data-test-id": "collection-move-agents-warning"
							}, {
								default: withCtx(() => [createVNode(CollectionAgentNames_default, {
									agents: preview.value.agents,
									"named-key": "settings.context.collections.move.agentsNamed",
									"tooltip-key": "settings.context.collections.move.agentsTooltip",
									interpolate: { project: destinationLabel.value },
									"test-id-prefix": "collection-move-agents"
								}, null, 8, ["agents", "interpolate"])]),
								_: 1
							}, 8, ["class"])) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							disabled: moving.value,
							label: unref(i18n).baseText("settings.context.collections.move.cancel"),
							"data-test-id": "collection-move-cancel",
							onClick: close
						}, null, 8, ["disabled", "label"]), createVNode(unref(N8nButton_default), {
							disabled: !canMove.value,
							loading: moving.value,
							label: unref(i18n).baseText("settings.context.collections.move.confirm"),
							"data-test-id": "collection-move-confirm",
							"data-attr": "collection-move-confirm",
							onClick: move
						}, null, 8, [
							"disabled",
							"loading",
							"label"
						])]),
						_: 1
					})
				]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1pvj3_1",
	field: "_field_1pvj3_5",
	agentsWarning: "_agentsWarning_1pvj3_11"
} }]]);
export { DeleteCollectionDialog_default as n, MoveCollectionDialog_default as t };
