import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Yd as vShow, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, qf as withDirectives, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { t as EnterpriseEdition_ee_default } from "./EnterpriseEdition.ee-DM2nH9zX.js";
import { $E as EnterpriseEditionFeature, CD as useToast, CI as Dialog_default, Fp as usePageRedirectionHelper, Gp as useWorkflowSaving, J_ as useRemoteProjectSearch, LL as N8nInfoTip_default, MD as useSettingsStore, Om as useWorkflowsStore, TT as WORKFLOW_SHARE_MODAL_KEY, UM as getResourcePermissions, Y_ as useProjectsStore, Zm as createWorkflowDocumentId, ag as useMessage, bI as DialogFooter_default, b_ as useWorkflowsListStore, eO as ProjectTypes, fz as _plugin_vue_export_helper_default, ig as useRolesStore, lz as N8nButton_default, rh as useWorkflowDocumentStore, s as telemetry, sz as N8nText_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { t as useWorkflowsEEStore } from "./workflows.ee.store-CcApxI4s.js";
import { t as ProjectSharing_default } from "./ProjectSharing-CS0ObFP8.js";
// src/features/workflows/components/WorkflowShareModal.ee.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var WorkflowShareModal_ee_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WorkflowShareModal.ee",
	props: { data: {} },
	setup(__props) {
		const { data } = __props;
		const workflowsStore = useWorkflowsStore();
		const workflowsListStore = useWorkflowsListStore();
		const settingsStore = useSettingsStore();
		const uiStore = useUIStore();
		const workflowsEEStore = useWorkflowsEEStore();
		const projectsStore = useProjectsStore();
		const rolesStore = useRolesStore();
		const toast = useToast();
		const message = useMessage();
		const pageRedirectionHelper = usePageRedirectionHelper();
		const i18n = useI18n();
		const router = useRouter();
		const route = useRoute();
		const workflowSaving = useWorkflowSaving({ router });
		const workflowDocumentStore = computed(() => useWorkflowDocumentStore(createWorkflowDocumentId(data.id)));
		const workflowListEntry = computed(() => workflowsListStore.workflowsById[data.id]);
		const workflowId = computed(() => data.id);
		const workflowName = computed(() => workflowListEntry.value?.name ?? workflowDocumentStore.value.name);
		const workflowHomeProject = computed(() => workflowListEntry.value?.homeProject ?? workflowDocumentStore.value.homeProject);
		const workflowScopes = computed(() => workflowListEntry.value?.scopes ?? workflowDocumentStore.value.scopes);
		const workflowSharedWithProjects = computed(() => workflowDocumentStore.value?.sharedWithProjects ?? workflowListEntry.value?.sharedWithProjects);
		const loading = ref(true);
		let initializationPromise;
		const isDirty = ref(false);
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_SHARE_MODAL_KEY]?.open === true);
		const sharedWithProjects = ref([...workflowSharedWithProjects.value ?? []]);
		const teamProject = ref(null);
		const isSharingEnabled = computed(() => settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.Sharing]);
		const isHomeTeamProject = computed(() => workflowHomeProject.value?.type === ProjectTypes.Team);
		const modalTitle = computed(() => {
			if (isHomeTeamProject.value) return i18n.baseText("workflows.shareModal.title.static", { interpolate: { projectName: workflowHomeProject.value?.name ?? "" } });
			return i18n.baseText(isSharingEnabled.value ? uiStore.contextBasedTranslationKeys.workflows.sharing.title : uiStore.contextBasedTranslationKeys.workflows.sharing.unavailable.title, { interpolate: { name: workflowName.value } });
		});
		const workflowPermissions = computed(() => {
			return getResourcePermissions(workflowScopes.value).workflow;
		});
		const isPersonalSpaceRestricted = computed(() => workflowHomeProject.value?.type === ProjectTypes.Personal && workflowHomeProject.value?.id === projectsStore.personalProject?.id && !workflowPermissions.value.share);
		const workflowOwnerName = computed(() => workflowsEEStore.getWorkflowOwnerName(`${workflowId.value}`));
		const searchFn = useRemoteProjectSearch({ type: ProjectTypes.Personal });
		const filterFn = (project) => project.type === ProjectTypes.Personal && project.id !== workflowHomeProject.value?.id;
		const numberOfMembersInHomeTeamProject = computed(() => teamProject.value?.relations.length ?? 0);
		const workflowRoleTranslations = computed(() => ({
			"workflow:editor": i18n.baseText("workflows.shareModal.role.editor"),
			"workflow:owner": ""
		}));
		const workflowRoles = computed(() => rolesStore.processedWorkflowRoles.map(({ slug, scopes, displayName, licensed, description, systemRole, roleType }) => ({
			slug,
			displayName: slug in workflowRoleTranslations.value ? workflowRoleTranslations.value[slug] : displayName,
			scopes,
			licensed,
			description,
			systemRole,
			roleType
		})));
		const trackTelemetry = (eventName, data) => {
			telemetry.track(eventName, {
				workflow_id: workflowId.value,
				...data
			});
		};
		const onProjectAdded = (project) => {
			trackTelemetry("User selected sharee to add", {
				project_id_sharer: workflowHomeProject.value?.id,
				project_id_sharee: project.id
			});
		};
		const onProjectRemoved = (project) => {
			trackTelemetry("User selected sharee to remove", {
				project_id_sharer: workflowHomeProject.value?.id,
				project_id_sharee: project.id
			});
		};
		const onSave = async () => {
			if (loading.value) return;
			loading.value = true;
			const saveWorkflowPromise = async () => {
				if (!workflowsStore.isWorkflowSaved[workflowId.value]) {
					const parentFolderId = route.query.folderId;
					const workflowId = await workflowSaving.saveAsNewWorkflow({ parentFolderId });
					if (!workflowId) throw new Error(i18n.baseText("workflows.shareModal.onSave.error.title"));
					return workflowId;
				} else return workflowId.value;
			};
			try {
				const workflowId = await saveWorkflowPromise();
				await workflowsEEStore.saveWorkflowSharedWith({
					workflowId,
					sharedWithProjects: sharedWithProjects.value
				});
				useWorkflowDocumentStore(createWorkflowDocumentId(workflowId)).setSharedWithProjects(sharedWithProjects.value);
				toast.showMessage({ title: i18n.baseText("workflows.shareModal.onSave.success.title") });
				isDirty.value = false;
				closeDialog();
			} catch (error) {
				toast.showError(error, i18n.baseText("workflows.shareModal.onSave.error.title"));
			} finally {
				loading.value = false;
			}
		};
		async function closeDialog() {
			if (uiStore.modalsById["workflowShare"]?.open !== true) return;
			if (await onCloseModal() === false) return;
			uiStore.closeModal(WORKFLOW_SHARE_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const onCloseModal = async () => {
			if (isDirty.value) {
				if (await message.confirm(i18n.baseText("workflows.shareModal.saveBeforeClose.message"), i18n.baseText("workflows.shareModal.saveBeforeClose.title"), {
					type: "warning",
					confirmButtonText: i18n.baseText("workflows.shareModal.saveBeforeClose.confirmButtonText"),
					cancelButtonText: i18n.baseText("workflows.shareModal.saveBeforeClose.cancelButtonText")
				}) === "confirm") {
					await initializationPromise;
					await onSave();
					return false;
				}
			}
			return true;
		};
		const goToUpgrade = () => {
			pageRedirectionHelper.goToUpgrade("workflow_sharing", "upgrade-workflow-sharing");
		};
		const initialize = async () => {
			if (isSharingEnabled.value) {
				if (workflowsStore.isWorkflowSaved[workflowId.value]) await workflowsListStore.fetchWorkflow(workflowId.value);
				if (isHomeTeamProject.value && workflowHomeProject.value) teamProject.value = await projectsStore.fetchProject(workflowHomeProject.value.id);
			}
			loading.value = false;
		};
		onMounted(async () => {
			initializationPromise = initialize();
			await initializationPromise;
		});
		watch(sharedWithProjects, () => {
			isDirty.value = true;
		}, { deep: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: modalTitle.value,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), {
					class: normalizeClass(_ctx.$style.body),
					"data-test-id": "workflowShare-modal"
				}, {
					default: withCtx(() => [!isSharingEnabled.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.container)
					}, [createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(uiStore).contextBasedTranslationKeys.workflows.sharing.unavailable.description.modal)), 1)]),
						_: 1
					})], 2)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [!workflowPermissions.value.share && !isHomeTeamProject.value && !isPersonalSpaceRestricted.value ? (openBlock(), createBlock(unref(N8nInfoTip_default), {
						key: 0,
						bold: false,
						class: "mb-s"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.shareModal.info.sharee", { interpolate: { workflowOwnerName: workflowOwnerName.value } })), 1)]),
						_: 1
					})) : createCommentVNode("", true), createVNode(EnterpriseEdition_ee_default, { features: [unref(EnterpriseEditionFeature).Sharing] }, {
						fallback: withCtx(() => [createVNode(unref(N8nText_default), null, {
							default: withCtx(() => [createVNode(unref(I18nT), {
								keypath: unref(uiStore).contextBasedTranslationKeys.workflows.sharing.unavailable.description.tooltip,
								tag: "span",
								scope: "global"
							}, {
								action: withCtx(() => [..._cache[1] || (_cache[1] = [])]),
								_: 1
							}, 8, ["keypath"])]),
							_: 1
						})]),
						default: withCtx(() => [createBaseVNode("div", null, [workflowHomeProject.value ? (openBlock(), createBlock(ProjectSharing_default, {
							key: 0,
							modelValue: sharedWithProjects.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => sharedWithProjects.value = $event),
							"home-project": workflowHomeProject.value,
							"search-fn": unref(searchFn),
							"filter-fn": filterFn,
							roles: workflowRoles.value,
							readonly: !workflowPermissions.value.share,
							static: isHomeTeamProject.value || !workflowPermissions.value.share,
							"disabled-tooltip": isPersonalSpaceRestricted.value ? unref(i18n).baseText("workflows.shareModal.info.personalSpaceRestricted") : void 0,
							placeholder: unref(i18n).baseText("workflows.shareModal.select.placeholder"),
							"empty-options-text": unref(i18n).baseText("workflows.shareModel.select.notFound"),
							onProjectAdded,
							onProjectRemoved
						}, null, 8, [
							"modelValue",
							"home-project",
							"search-fn",
							"roles",
							"readonly",
							"static",
							"disabled-tooltip",
							"placeholder",
							"empty-options-text"
						])) : createCommentVNode("", true), isHomeTeamProject.value ? (openBlock(), createBlock(unref(N8nInfoTip_default), {
							key: 1,
							bold: false,
							class: "mt-s"
						}, {
							default: withCtx(() => [createVNode(unref(I18nT), {
								keypath: "workflows.shareModal.info.members",
								tag: "span",
								scope: "global"
							}, {
								projectName: withCtx(() => [createTextVNode(toDisplayString(workflowHomeProject.value?.name), 1)]),
								members: withCtx(() => [createBaseVNode("strong", null, toDisplayString(unref(i18n).baseText("workflows.shareModal.info.members.number", {
									interpolate: { number: String(numberOfMembersInHomeTeamProject.value) },
									adjustToNumber: numberOfMembersInHomeTeamProject.value
								})), 1)]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true)])]),
						_: 1
					}, 8, ["features"])], 64))]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [!isSharingEnabled.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						onClick: goToUpgrade
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(uiStore).contextBasedTranslationKeys.workflows.sharing.unavailable.button)), 1)]),
						_: 1
					})) : (openBlock(), createBlock(EnterpriseEdition_ee_default, {
						key: 1,
						features: [unref(EnterpriseEditionFeature).Sharing]
					}, {
						default: withCtx(() => [withDirectives(createVNode(unref(N8nText_default), {
							color: "text-light",
							size: "small",
							class: "mr-xs"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.shareModal.changesHint")), 1)]),
							_: 1
						}, 512), [[vShow, isDirty.value]]), isHomeTeamProject.value ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "outline",
							onClick: closeDialog
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.close")), 1)]),
							_: 1
						})) : withDirectives((openBlock(), createBlock(unref(N8nButton_default), {
							key: 1,
							loading: loading.value,
							disabled: !isDirty.value,
							"data-test-id": "workflow-sharing-modal-save-button",
							onClick: onSave
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.shareModal.save")), 1)]),
							_: 1
						}, 8, ["loading", "disabled"])), [[vShow, workflowPermissions.value.share]])]),
						_: 1
					}, 8, ["features"]))]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { body: "_body_1au6m_1" } }]]);
export { WorkflowShareModal_ee_default as default };
