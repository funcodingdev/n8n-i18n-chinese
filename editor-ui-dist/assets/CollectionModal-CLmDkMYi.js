import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, ip as reactive, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, CI as Dialog_default, QL as N8nInputLabel_default, Qb as DEFAULT_PROJECT_ICON, Td as useAgentTelemetry, XL as N8nOption_default, YL as N8nSelect_default, Y_ as useProjectsStore, av as useRBACStore, bI as DialogFooter_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, qL as N8nFormInput_default, qO as ResponseError, sz as N8nText_default, xI as DialogBody_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as ProjectIcon_default } from "./ProjectIcon-BZDR2ifL.js";
import { n as useCollectionsStore } from "./useIsKnowledgeSandboxConfigured-Lvgx3cZR.js";
// src/features/shared/knowledge/useCollectionPermissions.ts
init_runtime_core_esm_bundler();
/** The rules for who can create a collection, and who can rename, describe or delete one. */
function useCollectionPermissions() {
	const projectsStore = useProjectsStore();
	const rbacStore = useRBACStore();
	const updateScope = "agent:update";
	const hasUpdateScope = (scopes) => scopes?.includes(updateScope) === true;
	const creatableProjects = computed(() => {
		const personal = projectsStore.personalProject;
		const teams = projectsStore.myProjects.filter((project) => project.type === "team" && hasUpdateScope(project.scopes));
		return personal && hasUpdateScope(personal.scopes) ? [personal, ...teams] : teams;
	});
	const canCreate = computed(() => creatableProjects.value.length > 0);
	function canCreateIn(projectId) {
		return creatableProjects.value.some((project) => project.id === projectId);
	}
	function projectScopes(projectId) {
		const personal = projectsStore.personalProject;
		if (personal?.id === projectId) return personal.scopes;
		return projectsStore.myProjects.find((project) => project.id === projectId)?.scopes;
	}
	function canChange(collection) {
		if (rbacStore.hasScope(updateScope)) return true;
		return hasUpdateScope(projectScopes(collection.homeProject.id));
	}
	return {
		creatableProjects,
		canCreate,
		canCreateIn,
		canChange
	};
}
// src/features/shared/knowledge/CollectionModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { key: 0 };
var _hoisted_2 = { key: 1 };
var CollectionModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionModal",
	props: {
		open: { type: Boolean },
		collection: {},
		descriptionOnly: { type: Boolean },
		projectId: {},
		projectHint: {},
		stacked: { type: Boolean },
		telemetrySource: {}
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
		const { creatableProjects } = useCollectionPermissions();
		const agentTelemetry = useAgentTelemetry();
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
		const fixedProjectId = computed(() => props.collection ? void 0 : props.projectId);
		const projectOptions = computed(() => creatableProjects.value.map((project) => {
			if (project.type === "personal") return {
				id: project.id,
				label: i18n.baseText("settings.context.collections.modal.project.personal"),
				icon: PERSONAL_ICON
			};
			return {
				id: project.id,
				label: project.name ?? project.id,
				icon: project.icon ?? DEFAULT_PROJECT_ICON
			};
		}));
		const selectedProjectIcon = computed(() => projectOptions.value.find((option) => option.id === form.projectId)?.icon ?? DEFAULT_PROJECT_ICON);
		watch(projectOptions, (options) => {
			if (fixedProjectId.value) return;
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
			form.projectId = fixedProjectId.value ?? projectOptions.value[0]?.id ?? "";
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
			const telemetrySource = props.telemetrySource;
			saving.value = true;
			try {
				const collection = await saveCollection(editing);
				if (!editing && telemetrySource) agentTelemetry.trackCreatedKnowledgeCollection({
					collectionId: collection.id,
					projectId: collection.homeProject.id,
					...telemetrySource
				});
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
				stacked: __props.stacked,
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
								disabled: Boolean(fixedProjectId.value),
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
							}, 8, [
								"modelValue",
								"disabled",
								"no-match-text"
							])]),
							_: 1
						}, 8, ["label"]), createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.hint),
							tag: "p",
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.projectHint ?? unref(i18n).baseText("settings.context.collections.modal.project.hint")), 1)]),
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
			}, 8, [
				"open",
				"header",
				"stacked"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_1pnis_1",
	hint: "_hint_1pnis_7",
	descriptionHint: "_descriptionHint_1pnis_11",
	counter: "_counter_1pnis_17",
	option: "_option_1pnis_22"
} }]]);
export { useCollectionPermissions as n, CollectionModal_default as t };
