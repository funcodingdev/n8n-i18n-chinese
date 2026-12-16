import { $d as createElementBlock, $f as ref, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, Zf as reactive, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, jd as I18nT, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { GI as N8nSelect_default, JI as N8nInputLabel_default, KI as N8nOption_default, Lb as DEFAULT_PROJECT_ICON, O_ as useRBACStore, PE as useToast, SF as Dialog_default, UI as N8nFormInput_default, ZL as N8nTooltip_default, bF as DialogBody_default, gR as useI18n, iO as ResponseError, iR as N8nButton_default, nR as N8nText_default, pL as N8nCallout_default, sR as _plugin_vue_export_helper_default, v_ as useProjectsStore, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
import { t as ProjectIcon_default } from "./ProjectIcon-DePAxaTM.js";
import { t as useCollectionsStore } from "./collections.store-DhhgyV_1.js";
// src/features/settings/context/components/CollectionModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { key: 0 };
var _hoisted_2 = { key: 1 };
var CollectionModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionModal",
	props: {
		open: { type: Boolean },
		collection: {},
		descriptionOnly: { type: Boolean }
	},
	emits: [
		"update:open",
		"saved",
		"created"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { showError, showMessage } = useToast();
		const projectsStore = useProjectsStore();
		const collectionsStore = useCollectionsStore();
		const PERSONAL_ICON = {
			type: "icon",
			value: "user"
		};
		const form = reactive({
			name: "",
			description: "",
			projectId: ""
		});
		const nameValid = ref(false);
		const descriptionValid = ref(false);
		/** The required errors show once the user tries to submit, not while they fill the form. */
		const submitted = ref(false);
		/** A name the server refused, such as a taken name. Typing a new name clears it. */
		const serverNameError = ref("");
		const saving = ref(false);
		/** A save reports back only while its opening is current, so it never closes a newer dialog. */
		let openToken = 0;
		const nameRules = [{
			name: "MAX_LENGTH",
			config: { maximum: 128 }
		}];
		const descriptionRules = [{
			name: "MAX_LENGTH",
			config: { maximum: 512 }
		}];
		function canCreateIn(scopes) {
			return scopes?.includes("agent:update") === true;
		}
		const projectOptions = computed(() => {
			const options = [];
			const personal = projectsStore.personalProject;
			if (personal && canCreateIn(personal.scopes)) options.push({
				id: personal.id,
				label: i18n.baseText("settings.context.collections.modal.project.personal"),
				icon: PERSONAL_ICON
			});
			for (const project of projectsStore.myProjects) {
				if (project.type !== "team" || !canCreateIn(project.scopes)) continue;
				options.push({
					id: project.id,
					label: project.name ?? project.id,
					icon: project.icon ?? DEFAULT_PROJECT_ICON
				});
			}
			return options;
		});
		const selectedProjectIcon = computed(() => projectOptions.value.find((option) => option.id === form.projectId)?.icon ?? DEFAULT_PROJECT_ICON);
		watch(projectOptions, (options) => {
			if (!options.some((option) => option.id === form.projectId)) form.projectId = options[0]?.id ?? "";
		}, { immediate: true });
		const isEdit = computed(() => Boolean(props.collection));
		const isDescriptionOnly = computed(() => props.descriptionOnly === true);
		const header = computed(() => {
			if (isDescriptionOnly.value) return props.collection?.name ?? i18n.baseText("settings.context.collections.modal.edit.title");
			return i18n.baseText(isEdit.value ? "settings.context.collections.modal.edit.title" : "settings.context.collections.modal.title");
		});
		const isValid = computed(() => (isDescriptionOnly.value || nameValid.value) && descriptionValid.value && (isEdit.value || form.projectId !== ""));
		const trimmedName = computed(() => form.name.trim());
		const trimmedDescription = computed(() => form.description.trim());
		/** The fields that differ from the saved collection, so a save sends only those. */
		function changesTo(current) {
			const changes = {};
			if (trimmedName.value !== current.name) changes.name = trimmedName.value;
			if (trimmedDescription.value !== current.description) changes.description = trimmedDescription.value;
			return changes;
		}
		const hasChanges = computed(() => {
			const current = props.collection;
			if (!current) return false;
			return Object.keys(changesTo(current)).length > 0;
		});
		const canSubmit = computed(() => !isEdit.value || hasChanges.value);
		function isNameTakenError(error) {
			return error instanceof ResponseError && error.httpStatusCode === 409;
		}
		watch(() => [form.name, form.projectId], () => {
			serverNameError.value = "";
		});
		function resetForm() {
			form.name = props.collection?.name ?? "";
			form.description = props.collection?.description ?? "";
			form.projectId = projectOptions.value[0]?.id ?? "";
			submitted.value = false;
			serverNameError.value = "";
		}
		function closeModal() {
			emit("update:open", false);
		}
		async function saveCollection(editing) {
			if (editing) return await collectionsStore.updateCollection(editing.homeProject.id, editing.id, changesTo(editing));
			return await collectionsStore.createCollection(form.projectId, {
				name: trimmedName.value,
				description: trimmedDescription.value
			});
		}
		async function handleSubmit() {
			if (!canSubmit.value) return;
			submitted.value = true;
			if (!isValid.value || saving.value) return;
			const token = openToken;
			const editing = props.collection ?? null;
			saving.value = true;
			try {
				const collection = await saveCollection(editing);
				emit("saved", collection);
				if (token === openToken) {
					if (editing) closeModal();
					else emit("created", collection);
				}
				const successKey = editing ? "settings.context.collections.edit.success" : "settings.context.collections.create.success";
				showMessage({
					title: i18n.baseText(successKey, { interpolate: { name: collection.name } }),
					type: "success"
				});
			} catch (error) {
				if (token === openToken && isNameTakenError(error)) {
					serverNameError.value = i18n.baseText("settings.context.collections.modal.name.taken");
					return;
				}
				const errorKey = editing ? "settings.context.collections.error.update" : "settings.context.collections.error.create";
				showError(error, i18n.baseText(errorKey));
			} finally {
				saving.value = false;
			}
		}
		watch(() => props.open, (open) => {
			if (!open) return;
			openToken += 1;
			resetForm();
			if (!isEdit.value) projectsStore.getMyProjects();
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				header: header.value,
				"disable-outside-pointer-events": true,
				"data-test-id": "collection-modal",
				"onUpdate:open": _cache[5] || (_cache[5] = ($event) => emit("update:open", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.form) }, {
					default: withCtx(() => [
						!isDescriptionOnly.value ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nFormInput_default), {
							modelValue: form.name,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.name = $event),
							name: "collection-name",
							"focus-initially": "",
							required: "",
							label: unref(i18n).baseText("settings.context.collections.modal.name.label"),
							placeholder: unref(i18n).baseText("settings.context.collections.modal.name.placeholder"),
							maxlength: unref(128),
							"validate-on-blur": false,
							"show-validation-warnings": submitted.value,
							"validation-rules": nameRules,
							"data-test-id": "collection-name-input",
							onValidate: _cache[1] || (_cache[1] = (value) => nameValid.value = value),
							onEnter: handleSubmit
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder",
							"maxlength",
							"show-validation-warnings"
						]), serverNameError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							class: normalizeClass(_ctx.$style.hint),
							tag: "p",
							size: "small",
							color: "danger",
							"data-test-id": "collection-name-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(serverNameError.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)])) : createCommentVNode("", true),
						createBaseVNode("div", null, [createVNode(unref(N8nFormInput_default), {
							modelValue: form.description,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.description = $event),
							name: "collection-description",
							type: "textarea",
							"focus-initially": isDescriptionOnly.value,
							required: "",
							label: unref(i18n).baseText("settings.context.collections.modal.description.label"),
							placeholder: unref(i18n).baseText("settings.context.collections.modal.description.placeholder"),
							autosize: {
								minRows: 2,
								maxRows: 6
							},
							maxlength: unref(512),
							"validate-on-blur": false,
							"show-validation-warnings": submitted.value,
							"validation-rules": descriptionRules,
							"data-test-id": "collection-description-input",
							onValidate: _cache[3] || (_cache[3] = (value) => descriptionValid.value = value)
						}, null, 8, [
							"modelValue",
							"focus-initially",
							"label",
							"placeholder",
							"maxlength",
							"show-validation-warnings"
						]), createBaseVNode("div", { class: normalizeClass([_ctx.$style.hint, _ctx.$style.descriptionHint]) }, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.modal.description.hint")), 1)]),
							_: 1
						}), createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.counter),
							size: "small",
							color: "text-light",
							"data-test-id": "collection-description-counter"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(form.description.length) + " / " + toDisplayString(unref(512)), 1)]),
							_: 1
						}, 8, ["class"])], 2)]),
						!isEdit.value ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("settings.context.collections.modal.project.label"),
							color: "text-dark"
						}, {
							default: withCtx(() => [createVNode(unref(N8nSelect_default), {
								modelValue: form.projectId,
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.projectId = $event),
								size: "large",
								filterable: "",
								"no-match-text": unref(i18n).baseText("settings.context.collections.modal.project.noMatch"),
								teleported: false,
								"data-test-id": "collection-project-select"
							}, {
								prefix: withCtx(() => [createVNode(ProjectIcon_default, {
									icon: selectedProjectIcon.value,
									size: "mini",
									"border-less": ""
								}, null, 8, ["icon"])]),
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(projectOptions.value, (option) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: option.id,
										value: option.id,
										label: option.label
									}, {
										default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.option) }, [createVNode(ProjectIcon_default, {
											icon: option.icon,
											size: "mini",
											"border-less": ""
										}, null, 8, ["icon"]), createBaseVNode("span", null, toDisplayString(option.label), 1)], 2)]),
										_: 2
									}, 1032, ["value", "label"]);
								}), 128))]),
								_: 1
							}, 8, ["modelValue", "no-match-text"])]),
							_: 1
						}, 8, ["label"]), createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.hint),
							tag: "p",
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.modal.project.hint")), 1)]),
							_: 1
						}, 8, ["class"])])) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						label: unref(i18n).baseText("settings.context.collections.modal.cancel"),
						"data-test-id": "collection-modal-cancel",
						onClick: closeModal
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						loading: saving.value,
						disabled: !canSubmit.value,
						label: unref(i18n).baseText(isEdit.value ? "settings.context.collections.modal.edit.submit" : "settings.context.collections.modal.submit"),
						"data-test-id": "collection-modal-submit",
						onClick: handleSubmit
					}, null, 8, [
						"loading",
						"disabled",
						"label"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_1pnis_1",
	hint: "_hint_1pnis_7",
	descriptionHint: "_descriptionHint_1pnis_11",
	counter: "_counter_1pnis_17",
	option: "_option_1pnis_22"
} }]]);
// src/features/settings/context/components/DeleteCollectionDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
/** Above this number, the agent names move from the warning text to a tooltip on the count. */
var MAX_INLINE_AGENT_NAMES = 5;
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
		function joinAgentNames(list) {
			const names = list.map((agent) => agent.name);
			return new Intl.ListFormat(i18n.locale, {
				type: "unit",
				style: "short"
			}).format(names);
		}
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
						default: withCtx(() => [matchingAgents.value && agentCount.value > MAX_INLINE_AGENT_NAMES ? (openBlock(), createBlock(unref(I18nT), {
							key: 0,
							keypath: "settings.context.collections.delete.agentsTooltip",
							scope: "global"
						}, {
							agents: withCtx(() => [createVNode(unref(N8nTooltip_default), {
								"as-child": "",
								placement: "top"
							}, {
								content: withCtx(() => [createBaseVNode("ul", {
									class: normalizeClass(_ctx.$style.agentsList),
									"data-test-id": "collection-delete-agents-list"
								}, [(openBlock(true), createElementBlock(Fragment, null, renderList(matchingAgents.value ?? [], (agent, index) => {
									return openBlock(), createElementBlock("li", { key: agent.id }, [createTextVNode(toDisplayString(agent.name), 1), index < agentCount.value - 1 ? (openBlock(), createElementBlock("span", {
										key: 0,
										class: normalizeClass(_ctx.$style.srOnly)
									}, ", ", 2)) : createCommentVNode("", true)]);
								}), 128))], 2)]),
								default: withCtx(() => [createBaseVNode("span", {
									tabindex: "0",
									class: normalizeClass(_ctx.$style.agentsTrigger),
									"data-test-id": "collection-delete-agents-trigger"
								}, toDisplayString(unref(i18n).baseText("settings.context.collections.delete.agentsTooltip.count", { interpolate: { count: agentCount.value } })), 3)]),
								_: 1
							})]),
							_: 1
						})) : matchingAgents.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.agentsNamed", {
							interpolate: {
								count: agentCount.value,
								names: joinAgentNames(matchingAgents.value)
							},
							adjustToNumber: agentCount.value
						})), 1)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.agents", {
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
	body: "_body_16wgr_3",
	agentsWarning: "_agentsWarning_16wgr_7",
	agentsTrigger: "_agentsTrigger_16wgr_11",
	srOnly: "_srOnly_16wgr_18",
	agentsList: "_agentsList_16wgr_28"
} }]]);
// src/features/settings/context/composables/useCollectionPermissions.ts
/** The one rule for who can rename, describe or delete a collection. */
function useCollectionPermissions() {
	const projectsStore = useProjectsStore();
	const rbacStore = useRBACStore();
	const updateScope = "agent:update";
	function projectScopes(projectId) {
		const personal = projectsStore.personalProject;
		if (personal?.id === projectId) return personal.scopes;
		return projectsStore.myProjects.find((project) => project.id === projectId)?.scopes;
	}
	function canChange(collection) {
		if (rbacStore.hasScope(updateScope)) return true;
		return projectScopes(collection.homeProject.id)?.includes(updateScope) === true;
	}
	return { canChange };
}
export { DeleteCollectionDialog_default as n, CollectionModal_default as r, useCollectionPermissions as t };
