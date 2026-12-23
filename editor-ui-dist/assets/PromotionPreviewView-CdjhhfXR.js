import { Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Yd as vShow, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bf as mergeModels, dp as toRef, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, nf as computed, of as createElementBlock, op as ref, qf as withDirectives, rf as createBaseVNode, sf as createSlots, uf as createVNode, xf as mergeProps, zf as useId } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, CD as useToast, CI as Dialog_default, IR as N8nLoading_default, Jm as useDocumentTitle, M as PROMOTIONS_SETTINGS_VIEW, MD as useSettingsStore, N as PROMOTION_INSTANCE_APPLY_VIEW, ND as useRootStore, P as PROMOTION_PREVIEW_VIEWS, RA as parsePromotionsWorkflowsMovedCrossProjectMeta, Sx as use, TI as DialogHeader_default, UM as getResourcePermissions, XI as Tabs_default, ZL as N8nLink_default, _v as useLatestFetch, aL as useResizablePanel, ag as useMessage, av as useRBACStore, bI as DialogFooter_default, dR as N8nCount_default, dz as N8nIcon_default, et as INBOX_VIEW, fz as _plugin_vue_export_helper_default, iL as N8nResizeWrapper_default, j as PROMOTIONS_SETTINGS_SCOPES, lz as N8nButton_default, nz as N8nTooltip_default, ox as projectContext, qO as ResponseError, rO as getProject, rR as N8nEmptyState_default, sz as N8nText_default, u as promotionEventBus, wD as VIEWS, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { t as PromotionBlockers_default } from "./PromotionBlockers-CI4nOjDC.js";
import { n as PromotionChangeCards_default, r as usePromotionResourceDetails, t as PromotionResourceTree_default } from "./PromotionResourceTree-BMx4kpXG.js";
import { n as PromotionUnresolvedSummary_default, r as usePromotionUnresolvedSummary, t as PromotionCommitMessageField_default } from "./PromotionCommitMessageField-Bye9aIF6.js";
import { n as isPreviewNotConfigured, t as isLockedError } from "./promotionErrors-Biw0UKm8.js";
import { a as getPromotionPreview, i as getPromotionEnvironmentDetails, n as continueApplyProjectSelection, o as getPromotionResourceDetails, r as getPromotionEnvironmentChanges, t as applyProjectSelection, u as promoteProjectSelection } from "./promotions.api-LuT6Apcw.js";
import { f as fetchPromotionEnvironments, r as continueApplyPromotion, t as applyPromotion } from "./promotionsSettings.api-Bq6hN8dQ.js";
import { i as withFolderNotes, n as promoteSuccessToast, r as stillMissingNote } from "./promotionResult-BFamrXct.js";
import { c as resolveInclusion, f as toggleContainer, h as totalChangeCount, i as clearSelection, l as selectAll, m as toggleSelection, n as availableKeys, o as includedChangeCount, p as toggleGroup, r as buildSelectionGraph, s as initialSelectionState, t as applyPreview, u as selectableKeys } from "./promotionPreview.selection-BLG4sOrY.js";
import { a as indexBlockers, c as isWarningDependency, d as listOnlyDependencies, f as scopeCheck, g as touchesDestructiveChange, h as toOperationRequest, i as crossProjectMoveBlockers, l as listBlockers, m as scopeToSelection, o as indexByWorkflow, p as scopeNonBlockingToSelection, s as isBlocking, u as listDependencyBlockers } from "./PromotionWorkflowLinks-CVIPiJX_.js";
import { n as defaultActiveWorkflow, r as hasWorkflowDiff } from "./PromotionWorkflowSideLabel-rUy06xfo.js";
import { n as cardOrder, t as buildPreviewTree } from "./promotionPreview.tree-Uj7y_Xvt.js";
// ../../modules/promotions/frontend/src/components/preview/PromotionReviewBlocker.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/promotions/frontend/src/components/preview/PromotionReviewBlocker.vue
var PromotionReviewBlocker_default = /* @__PURE__ */ defineComponent({
	__name: "PromotionReviewBlocker",
	props: { canReadReview: { type: Boolean } },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const settingsStore = useSettingsStore();
		const canOpenInbox = computed(() => settingsStore.settings.inbox?.enabled === true && props.canReadReview);
		async function openInbox() {
			await router.push({ name: INBOX_VIEW });
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nEmptyState_default), {
				icon: {
					type: "icon",
					value: "git-branch"
				},
				heading: unref(i18n).baseText("promotions.reviewBlocker.title"),
				description: unref(i18n).baseText(canOpenInbox.value ? "promotions.reviewBlocker.description" : "promotions.reviewBlocker.noAccess"),
				"button-text": canOpenInbox.value ? unref(i18n).baseText("promotions.reviewBlocker.link") : void 0,
				"data-test-id": "promotion-review-blocker",
				"onClick:button": openInbox
			}, null, 8, [
				"heading",
				"description",
				"button-text"
			]);
		};
	}
});
// ../../modules/promotions/frontend/src/components/ApplyUnresolvedDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// ../../modules/promotions/frontend/src/components/ApplyUnresolvedDialog.vue
var ApplyUnresolvedDialog_default = /* @__PURE__ */ defineComponent({
	__name: "ApplyUnresolvedDialog",
	props: {
		dependencies: {},
		changeCount: {}
	},
	emits: ["confirm", "cancel"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { lead, rows } = usePromotionUnresolvedSummary(() => props.dependencies, "apply");
		const counted = (key) => i18n.baseText(key, {
			adjustToNumber: props.changeCount,
			interpolate: { count: String(props.changeCount) }
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				size: "medium",
				"aria-description": unref(lead),
				"data-test-id": "apply-unresolved-dialog",
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => emit("cancel"))
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(counted("promotions.unresolved.title.apply")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createVNode(PromotionUnresolvedSummary_default, {
							lead: unref(lead),
							rows: unref(rows)
						}, null, 8, ["lead", "rows"])]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							type: "button",
							variant: "outline",
							"data-test-id": "apply-unresolved-cancel",
							onClick: _cache[0] || (_cache[0] = ($event) => emit("cancel"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}), createVNode(unref(N8nButton_default), {
							type: "button",
							"data-test-id": "apply-unresolved-confirm",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("confirm"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(counted("promotions.preview.submit.apply")), 1)]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["aria-description"]);
		};
	}
});
// ../../modules/promotions/frontend/src/components/PromoteSelectionDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var PromoteSelectionDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromoteSelectionDialog",
	props: /*@__PURE__*/ mergeModels({
		open: { type: Boolean },
		changeCount: {},
		environmentName: {},
		createBranchOnPromotion: { type: Boolean },
		providerType: {},
		unresolved: { default: () => [] }
	}, {
		"commitMessage": { default: "" },
		"commitMessageModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["update:open", "confirm"], ["update:commitMessage"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const commitMessage = useModel(__props, "commitMessage");
		const i18n = useI18n();
		const messageField = useTemplateRef("messageField");
		const hasUnresolved = computed(() => props.unresolved.length > 0);
		const { lead, rows } = usePromotionUnresolvedSummary(() => props.unresolved, "promote");
		const dialogTitle = computed(() => i18n.baseText("promotions.preview.promote.dialog.title", {
			adjustToNumber: props.changeCount,
			interpolate: {
				count: String(props.changeCount),
				environment: props.environmentName
			}
		}));
		const confirmLabel = computed(() => hasUnresolved.value ? i18n.baseText("promotions.preview.submit.promote", {
			adjustToNumber: props.changeCount,
			interpolate: { count: String(props.changeCount) }
		}) : i18n.baseText("promotions.preview.promote.dialog.confirm"));
		const bodyText = computed(() => {
			if (props.providerType === "gitlab" && props.createBranchOnPromotion) return i18n.baseText("promotions.preview.promote.dialog.body.mergeRequest", { interpolate: { environment: props.environmentName } });
			return props.createBranchOnPromotion ? i18n.baseText("promotions.preview.promote.dialog.body.newBranch", { interpolate: { environment: props.environmentName } }) : i18n.baseText("promotions.preview.promote.dialog.body.toBranch", { interpolate: { environment: props.environmentName } });
		});
		function onOpenAutoFocus(event) {
			event.preventDefault();
			nextTick(() => messageField.value?.focus());
		}
		function submit() {
			emit("confirm", commitMessage.value.trim() || void 0);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: "medium",
				"aria-description": hasUnresolved.value ? `${bodyText.value} ${unref(lead)}` : bodyText.value,
				"data-test-id": "promote-selection-dialog",
				onOpenAutoFocus,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => emit("update:open", $event))
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(dialogTitle.value), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("form", {
							id: "promote-selection-form",
							class: normalizeClass([_ctx.$style.body, hasUnresolved.value && _ctx.$style.withUnresolved]),
							onSubmit: withModifiers(submit, ["prevent"])
						}, [hasUnresolved.value ? (openBlock(), createBlock(PromotionUnresolvedSummary_default, {
							key: 0,
							lead: unref(lead),
							rows: unref(rows)
						}, null, 8, ["lead", "rows"])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(bodyText.value), 1)]),
							_: 1
						})), createVNode(PromotionCommitMessageField_default, {
							ref_key: "messageField",
							ref: messageField,
							modelValue: commitMessage.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => commitMessage.value = $event)
						}, null, 8, ["modelValue"])], 34)]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							type: "button",
							variant: "outline",
							"data-test-id": "promote-cancel-button",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("update:open", false))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}), createVNode(unref(N8nButton_default), {
							type: "submit",
							form: "promote-selection-form",
							"data-test-id": "promote-confirm-button"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(confirmLabel.value), 1)]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open", "aria-description"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1qjki_1",
	withUnresolved: "_withUnresolved_1qjki_7"
} }]]);
// ../../modules/promotions/frontend/src/composables/usePromotionAppliedState.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The text of the empty preview. A created binding can be the last change of an Apply, so the
* empty preview then says that the Apply is done. The count holds only for the branch commit it
* was made on.
*/
function usePromotionAppliedState({ direction, commitSha }) {
	const i18n = useI18n();
	const createdBindings = ref(0);
	const bindingsCommitSha = ref(null);
	const isApplied = computed(() => direction.value === "apply" && createdBindings.value > 0 && commitSha.value === bindingsCommitSha.value);
	const emptyState = computed(() => {
		if (!isApplied.value) return {
			heading: i18n.baseText(`promotions.preview.state.empty.${direction.value}.title`),
			description: i18n.baseText("promotions.preview.state.empty.description"),
			testId: "promotion-preview-empty"
		};
		const count = createdBindings.value;
		return {
			heading: i18n.baseText("promotions.preview.state.applied.title"),
			description: i18n.baseText("promotions.preview.state.applied.description", {
				adjustToNumber: count,
				interpolate: { count: String(count) }
			}),
			testId: "promotion-preview-applied"
		};
	});
	/** Counts a created binding. A binding on another branch commit starts a new count. */
	function recordBinding() {
		if (commitSha.value !== bindingsCommitSha.value) createdBindings.value = 0;
		bindingsCommitSha.value = commitSha.value;
		createdBindings.value++;
	}
	function reset() {
		createdBindings.value = 0;
		bindingsCommitSha.value = null;
	}
	return {
		isApplied,
		emptyState,
		recordBinding,
		reset
	};
}
// ../../modules/promotions/frontend/src/promoteErrorMessage.ts
function resolveWorkflowTitles(workflowIds, resources) {
	const nameById = new Map(resources.flatMap(({ type, id, name }) => type === "workflow" ? [[id, name]] : []));
	return workflowIds.map((id) => nameById.get(id) ?? id).join(", ");
}
/** User-facing promote failure text; undefined falls back to the API error message. */
function getPromoteErrorMessage(error, resources, i18n) {
	if (!(error instanceof ResponseError)) return;
	const movedMeta = parsePromotionsWorkflowsMovedCrossProjectMeta(error.meta);
	if (movedMeta) return i18n.baseText("promotions.operation.promoteError.workflowsMovedCrossProject", { interpolate: { workflows: resolveWorkflowTitles(movedMeta.workflowIds, resources) } });
}
// ../../modules/promotions/frontend/src/composables/usePromotionOutcome.ts
/** The toasts and events after a promote or an apply. */
function usePromotionOutcome() {
	const i18n = useI18n();
	const toast = useToast();
	const rootStore = useRootStore();
	const projectContext$2 = use(projectContext);
	const usersStore = useUsersStore();
	function showPromoted(projectId, result, environmentName) {
		promotionEventBus.emit("promoted", { projectId });
		toast.showMessage(promoteSuccessToast(i18n, result, i18n.baseText("promotions.operation.toast.success.title"), environmentName));
	}
	function showApplied(result) {
		const { workflows, projects } = result.counts;
		const notPublished = workflows.publishing.failed + workflows.publishing.blocked;
		const interpolate = {
			created: String(workflows.created),
			updated: String(workflows.updated),
			archived: String(workflows.archived),
			deleted: String(workflows.deleted),
			notPublished: String(notPublished)
		};
		const workflowSummary = i18n.baseText(notPublished ? "promotions.operation.incoming.applied.messageNotPublished" : "promotions.operation.incoming.applied.message", { interpolate });
		const workflowsChanged = workflows.created + workflows.updated + workflows.archived + workflows.deleted + notPublished > 0;
		const notes = [
			withFolderNotes(i18n, workflowsChanged ? workflowSummary : "", result.counts),
			projects.updated > 0 ? i18n.baseText("promotions.applied.projectUpdated") : "",
			stillMissingNote(i18n, result)
		].filter(Boolean);
		toast.showMessage({
			title: i18n.baseText("promotions.operation.incoming.applied.title"),
			message: notes.length > 0 ? notes.join(" ") : workflowSummary,
			type: notPublished ? "warning" : "success"
		});
	}
	function showInstanceApplied(result) {
		const { projects, workflows } = result.counts;
		const notPublished = workflows.publishing.failed + workflows.publishing.blocked;
		const interpolate = {
			projectsCreated: String(projects.created),
			projectsDeleted: String(projects.deleted),
			created: String(workflows.created),
			updated: String(workflows.updated),
			archived: String(workflows.archived),
			deleted: String(workflows.deleted),
			notPublished: String(notPublished)
		};
		const summary = withFolderNotes(i18n, i18n.baseText(notPublished ? "settings.promotions.apply.toast.success.messageNotPublished" : "settings.promotions.apply.toast.success.message", { interpolate }), result.counts);
		toast.showMessage({
			title: i18n.baseText("settings.promotions.apply.toast.success.title"),
			message: [summary, stillMissingNote(i18n, result)].filter(Boolean).join(" "),
			type: notPublished ? "warning" : "success"
		});
	}
	async function refreshProjects() {
		try {
			await Promise.all([
				projectContext$2.getMyProjects(),
				projectContext$2.getProjectsCount(),
				...getResourcePermissions(usersStore.currentUser?.globalScopes).project.list ? [projectContext$2.getAllProjects()] : []
			]);
		} catch {}
	}
	async function announceApplied(projectId) {
		try {
			const project = await getProject(rootStore.restApiContext, projectId);
			promotionEventBus.emit("applied", {
				projectId,
				project
			});
		} catch (error) {
			if (error instanceof ResponseError && error.httpStatusCode === 404) {
				toast.showMessage({
					title: i18n.baseText("promotions.applied.projectRemoved"),
					type: "info"
				});
				promotionEventBus.emit("projectRemoved", { projectId });
				return;
			}
			promotionEventBus.emit("applied", { projectId });
		}
	}
	return {
		showPromoted,
		showApplied,
		showInstanceApplied,
		refreshProjects,
		announceApplied
	};
}
// ../../modules/promotions/frontend/src/composables/usePromotionOperation.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function errorKind(cause) {
	const status = cause instanceof ResponseError ? cause.httpStatusCode : void 0;
	if (status === void 0 || status >= 500) return "uncertain";
	return status === 409 || status === 422 ? "conflict" : "rejected";
}
/**
* What the user confirmed, for Continue. Project deletions, destructive data table changes and
* unresolved dependencies need it. `undefined` when the Apply needs no confirmation.
*/
function confirmationsOf({ confirmDestructiveChanges, confirmMissingDependencies, deletedProjects = [] }) {
	const destructive = confirmDestructiveChanges || deletedProjects.length > 0;
	if (!destructive && !confirmMissingDependencies) return void 0;
	return {
		...destructive && { confirmDestructiveChanges: true },
		...confirmMissingDependencies && { confirmMissingDependencies: true }
	};
}
/**
* Runs the promote or the apply of the preview page, and handles its result. Without a project,
* it applies the whole instance.
*/
function usePromotionOperation(projectId, direction, { preview, check, refresh, confirmUnresolved }) {
	const i18n = useI18n();
	const rootStore = useRootStore();
	const router = useRouter();
	const message = useMessage();
	const outcome = usePromotionOutcome();
	const phase = ref("idle");
	/** True from the click to the result. The selection does not change in that time. */
	const isBusy = computed(() => phase.value !== "idle");
	const notice = ref(null);
	const error = shallowRef(null);
	async function confirmApply({ confirmDestructiveChanges, confirmMissingDependencies, deletedProjects = [] }) {
		if (confirmMissingDependencies) {
			if (!await confirmUnresolved()) return false;
			if (!confirmDestructiveChanges && deletedProjects.length === 0) return true;
		}
		if (deletedProjects.length > 0) {
			const deletion = i18n.baseText("promotions.preview.confirmProjectDeletion.message", {
				adjustToNumber: deletedProjects.length,
				interpolate: { projects: deletedProjects.map((name) => `"${name}"`).join(", ") }
			});
			return await message.confirm([
				deletion,
				confirmDestructiveChanges && i18n.baseText("promotions.preview.confirmProjectDeletion.dataTables"),
				i18n.baseText("promotions.preview.confirmProjectDeletion.ownEnvironments")
			].filter(Boolean).join(" "), i18n.baseText("promotions.preview.confirmProjectDeletion.title"), {
				type: "warning",
				confirmButtonText: i18n.baseText("promotions.preview.confirmProjectDeletion.confirm"),
				cancelButtonText: i18n.baseText("generic.cancel")
			}) === "confirm";
		}
		return (confirmDestructiveChanges ? await message.confirm(i18n.baseText("promotions.preview.confirmDestructive.message"), i18n.baseText("promotions.preview.confirmDestructive.title"), {
			type: "warning",
			confirmButtonText: i18n.baseText("promotions.bindings.applyDataTableChanges"),
			cancelButtonText: i18n.baseText("generic.cancel")
		}) : await message.confirm(projectId.value === void 0 ? i18n.baseText("promotions.preview.confirmInstance.message") : i18n.baseText("promotions.operation.incoming.confirmSelected.message"), projectId.value === void 0 ? i18n.baseText("promotions.preview.confirmInstance.title") : i18n.baseText("promotions.operation.incoming.confirmSelected.title"), {
			type: "warning",
			confirmButtonText: i18n.baseText("promotions.operation.incoming.confirmSelected.confirmButtonText"),
			cancelButtonText: i18n.baseText("promotions.operation.close")
		})) === "confirm";
	}
	async function leave() {
		const id = projectId.value;
		const page = id === void 0 ? PROMOTION_INSTANCE_APPLY_VIEW : PROMOTION_PREVIEW_VIEWS[direction.value];
		if (router.currentRoute.value.name !== page) return;
		await router.replace(id === void 0 ? { name: PROMOTIONS_SETTINGS_VIEW } : {
			name: VIEWS.PROJECTS_WORKFLOWS,
			params: { projectId: id }
		});
	}
	async function promote(id, { workflowIds, folderIds, credentialIds, commitMessage, confirmMissingDependencies }) {
		const environmentName = preview.value?.environment.name;
		const result = await promoteProjectSelection(rootStore.publicApiContext, id, {
			workflowIds,
			folderIds,
			credentialIds,
			...commitMessage && { commitMessage },
			expectedPreviewRevision: preview.value?.revision,
			...confirmMissingDependencies && { confirmMissingDependencies: true }
		});
		if (result.status !== "promoted") {
			notice.value = result.status === "missing-dependencies" ? "missingDependencies" : "projectChanged";
			await refresh();
			return;
		}
		outcome.showPromoted(id, result, environmentName);
		await leave();
	}
	async function reportUnapplied(status) {
		notice.value = {
			"source-changed": "sourceChanged",
			"preview-changed": "instanceChanged",
			blocked: "newBlockers"
		}[status];
		await refresh();
	}
	async function applyProject(id, request, source) {
		const expected = {
			workflowIds: request.workflowIds,
			folderIds: request.folderIds,
			credentialIds: request.credentialIds,
			expectedSource: {
				environmentId: source.environmentId,
				...source.git
			},
			expectedPreviewRevision: preview.value?.revision
		};
		const confirmations = confirmationsOf(request);
		const result = confirmations ? await continueApplyProjectSelection(rootStore.publicApiContext, id, {
			...expected,
			...confirmations
		}) : await applyProjectSelection(rootStore.publicApiContext, id, expected);
		if (result.status === "applied") {
			outcome.showApplied(result);
			await leave();
			await outcome.announceApplied(id);
			return;
		}
		await reportUnapplied(result.status);
	}
	async function applyInstance(request, source) {
		const expected = {
			expectedSource: {
				environmentId: source.environmentId,
				...source.git
			},
			expectedPreviewRevision: preview.value?.revision
		};
		const confirmations = confirmationsOf(request);
		const result = confirmations ? await continueApplyPromotion(rootStore.publicApiContext, source.environmentId, {
			...expected,
			...confirmations
		}) : await applyPromotion(rootStore.publicApiContext, source.environmentId, expected);
		if (result.status === "applied") {
			outcome.showInstanceApplied(result);
			await leave();
			await outcome.refreshProjects();
			return;
		}
		await reportUnapplied(result.status);
	}
	async function submit(request) {
		if (isBusy.value) return;
		const source = check.value;
		if (direction.value === "apply" && !source) return;
		phase.value = "confirming";
		try {
			if (direction.value === "apply" && !await confirmApply(request)) return;
			phase.value = "running";
			notice.value = null;
			error.value = null;
			const id = projectId.value;
			if (direction.value === "promote") {
				if (id !== void 0) await promote(id, request);
			} else if (source) {
				if (id === void 0) await applyInstance(request, source);
				else await applyProject(id, request, source);
			}
		} catch (cause) {
			const kind = errorKind(cause);
			const explained = direction.value === "promote" ? getPromoteErrorMessage(cause, preview.value?.resources ?? [], i18n) : void 0;
			error.value = explained ? {
				message: explained,
				kind: "explained"
			} : {
				message: isLockedError(cause) ? i18n.baseText("promotions.bindings.error.locked") : cause instanceof Error ? cause.message : String(cause),
				kind
			};
			if (kind !== "rejected") await refresh();
			if (kind === "uncertain" && projectId.value === void 0) await outcome.refreshProjects();
		} finally {
			phase.value = "idle";
		}
	}
	return {
		isBusy,
		isRunning: computed(() => phase.value === "running"),
		notice,
		error,
		submit
	};
}
// ../../modules/promotions/frontend/src/composables/usePromotionPreview.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Loads the preview of one project and direction for the preview page. Without a project, it
* loads the Apply of the whole instance. On Apply, the preview also holds the blockers, so both
* describe the same source.
*/
function usePromotionPreview(projectId, direction) {
	const rootStore = useRootStore();
	const { next } = useLatestFetch();
	const state = ref("loading");
	const preview = shallowRef(null);
	const refreshing = ref(false);
	/** True when a refresh failed. The page keeps the last preview and says so. */
	const refreshFailed = ref(false);
	const errorMessage = ref(null);
	const lastRefreshedAt = ref(null);
	/** The Apply check. `null` on Promote, and when the branch has no commit yet. */
	const check = computed(() => {
		const result = preview.value;
		return result?.check && result.commitSha ? {
			environmentId: result.source.environmentId,
			git: {
				commitSha: result.commitSha,
				branchName: result.source.branchName
			},
			...result.check
		} : null;
	});
	const graph = computed(() => preview.value ? buildSelectionGraph(preview.value, direction.value) : null);
	/** The environment and branch that the preview reads. */
	const source = computed(() => preview.value?.source ?? null);
	/** How that environment presents itself: its name, provider and branch setting. */
	const environment = computed(() => preview.value?.environment ?? null);
	async function load() {
		const isLatest = next();
		const requested = {
			projectId: projectId.value,
			direction: direction.value
		};
		if (!preview.value) state.value = "loading";
		refreshing.value = true;
		refreshFailed.value = false;
		errorMessage.value = null;
		try {
			let result;
			if (requested.projectId === void 0) {
				const environments = await fetchPromotionEnvironments(rootStore.publicApiContext, { scope: "instance" });
				if (!isLatest()) return;
				const environment = environments.find(({ direction }) => direction === requested.direction);
				if (!environment) {
					preview.value = null;
					state.value = "disconnected";
					return;
				}
				result = await getPromotionEnvironmentChanges(rootStore.publicApiContext, environment.id);
			} else result = await getPromotionPreview(rootStore.publicApiContext, requested.projectId, requested.direction);
			if (!isLatest()) return;
			preview.value = result;
			lastRefreshedAt.value = /* @__PURE__ */ new Date();
			state.value = result.blocker ? "blocked" : result.resources.length === 0 ? "empty" : "ready";
		} catch (error) {
			if (!isLatest()) return;
			if (error instanceof ResponseError && error.httpStatusCode === 400) errorMessage.value = error.message;
			if (isPreviewNotConfigured(error)) {
				preview.value = null;
				state.value = "disconnected";
			} else if (state.value === "ready") refreshFailed.value = true;
			else {
				preview.value = null;
				state.value = "error";
			}
		} finally {
			if (isLatest()) refreshing.value = false;
		}
	}
	watch([projectId, direction], async () => {
		preview.value = null;
		lastRefreshedAt.value = null;
		await load();
	}, { immediate: true });
	return {
		state,
		preview,
		check,
		graph,
		source,
		environment,
		refreshing,
		refreshFailed,
		errorMessage,
		lastRefreshedAt,
		refresh: load
	};
}
// ../../modules/promotions/frontend/src/composables/usePromotionSelection.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var noInclusion = {
	included: /* @__PURE__ */ new Set(),
	reasons: /* @__PURE__ */ new Map(),
	requiredBy: /* @__PURE__ */ new Map()
};
/**
* The selection on the preview page. `disabled` holds the blocked workflows. The selection does
* not change while `locked`, for example while the operation runs.
*/
function usePromotionSelection(graph, { disabled, locked }) {
	const selection = ref(initialSelectionState);
	/** Selected keys that the last refresh no longer lists, so the page can say why they left. */
	const dropped = ref([]);
	watch([graph, disabled], ([current, currentDisabled]) => {
		if (!current) {
			selection.value = initialSelectionState;
			dropped.value = [];
			return;
		}
		const result = applyPreview(selection.value, current, currentDisabled);
		selection.value = result.state;
		dropped.value = result.dropped;
	}, { immediate: true });
	const selected = computed(() => selection.value.selected);
	const inclusion = computed(() => graph.value ? resolveInclusion(graph.value, selected.value) : noInclusion);
	function update(change) {
		if (graph.value && !locked.value) selection.value = change(graph.value);
	}
	return {
		selected,
		inclusion,
		dropped,
		toggle: (key) => update((current) => toggleSelection(selection.value, current, key, disabled.value)),
		toggleAllInside: (containerKey) => update((current) => toggleContainer(selection.value, current, containerKey, disabled.value)),
		toggleGroup: (members) => update((current) => toggleGroup(selection.value, current, inclusion.value, members, disabled.value)),
		selectAll: () => update((current) => selectAll(selection.value, current, disabled.value)),
		clear: () => update(() => clearSelection())
	};
}
// ../../modules/promotions/frontend/src/views/PromotionPreviewView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var PromotionPreviewView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionPreviewView",
	props: {
		projectId: {},
		direction: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const projectContext$1 = use(projectContext);
		const rbacStore = useRBACStore();
		const rootStore = useRootStore();
		const documentTitle = useDocumentTitle({ releaseChannel: useSettingsStore().settings.releaseChannel });
		const projectId = toRef(props, "projectId");
		const direction = toRef(props, "direction");
		const isInstance = computed(() => props.projectId === void 0);
		const { state, preview, check, graph, source, environment, refreshing, refreshFailed, errorMessage, refresh } = usePromotionPreview(projectId, direction);
		const scopedCheck = computed(() => {
			if (!check.value || !graph.value) return null;
			return isInstance.value ? check.value : scopeCheck(check.value, graph.value);
		});
		const selectableResourceKeys = computed(() => graph.value ? selectableKeys(graph.value) : []);
		const selectedKeys = shallowRef(/* @__PURE__ */ new Set());
		const missingDependencies = computed(() => {
			if (props.direction === "promote") return scopeToSelection(preview.value?.missingDependencies ?? [], selectedKeys.value);
			const listed = listOnlyDependencies(scopedCheck.value?.missingDependencies ?? [], selectedKeys.value);
			return isInstance.value ? listed : scopeNonBlockingToSelection(listed, selectedKeys.value);
		});
		const blockerList = computed(() => [...scopedCheck.value ? [...listBlockers(scopedCheck.value, selectableResourceKeys.value), ...listDependencyBlockers(missingDependencies.value)] : [], ...props.direction === "promote" && graph.value ? crossProjectMoveBlockers(graph.value) : []]);
		const blockers = computed(() => indexBlockers(blockerList.value));
		const unresolvedAnswer = shallowRef(null);
		const confirmUnresolved = async () => await new Promise((resolve) => {
			unresolvedAnswer.value = (confirmed) => {
				unresolvedAnswer.value = null;
				resolve(confirmed);
			};
		});
		const operation = usePromotionOperation(projectId, direction, {
			preview,
			check,
			refresh,
			confirmUnresolved
		});
		const selection = usePromotionSelection(graph, {
			disabled: computed((previous) => {
				const { blocked } = blockers.value;
				return previous?.size === blocked.size && [...blocked].every((key) => previous.has(key)) ? previous : blocked;
			}),
			locked: operation.isBusy
		});
		watch(selection.selected, (keys) => {
			selectedKeys.value = keys;
		}, {
			immediate: true,
			flush: "sync"
		});
		const unresolved = computed(() => props.direction === "promote" ? missingDependencies.value : missingDependencies.value.filter(({ blocking }) => !blocking));
		const dependencyWarnings = computed(() => scopeToSelection(preview.value?.warnings ?? [], selection.selected.value));
		const missingDependenciesByWorkflow = computed(() => indexByWorkflow(missingDependencies.value));
		const activeWorkflowKey = ref();
		const details = usePromotionResourceDetails(async (keys) => {
			const request = {
				commitSha: preview.value?.commitSha ?? null,
				keys
			};
			return props.projectId === void 0 ? await getPromotionEnvironmentDetails(rootStore.publicApiContext, source.value?.environmentId ?? "", request) : await getPromotionResourceDetails(rootStore.publicApiContext, props.projectId, props.direction, request);
		}, preview, graph, activeWorkflowKey);
		const projectName = computed(() => {
			if (props.projectId === void 0) return void 0;
			return projectContext$1.currentProject()?.id === props.projectId ? projectContext$1.currentProject()?.name : preview.value?.resources.find((resource) => resource.type === "project" && resource.id === props.projectId)?.name;
		});
		const title = computed(() => {
			if (!environment.value) return i18n.baseText(`promotions.preview.title.${props.direction}`);
			return i18n.baseText(projectName.value ? `promotions.preview.title.project.${props.direction}` : `settings.promotions.${props.direction}.dialog.title`, { interpolate: {
				project: projectName.value ?? "",
				environment: environment.value.name
			} });
		});
		watch(title, (value) => documentTitle.set(value), { immediate: true });
		const tree = computed(() => preview.value ? buildPreviewTree(preview.value, {
			workflows: i18n.baseText("promotions.preview.tree.section.workflows"),
			otherProjects: i18n.baseText("promotions.preview.tree.otherProjects"),
			group: (group) => i18n.baseText(`promotions.preview.tree.group.${group}`)
		}, props.direction === "promote" ? preview.value.missingDependencies ?? [] : []) : []);
		const order = computed(() => graph.value ? cardOrder(tree.value, graph.value.resources) : []);
		const inspectedKey = computed(() => typeof route.query.resource === "string" ? route.query.resource : void 0);
		const cards = ref();
		const hasDiff = (key) => {
			const resource = graph.value?.resources.get(key);
			return !!resource && hasWorkflowDiff(resource);
		};
		watch(order, (keys, previous = []) => {
			const key = activeWorkflowKey.value;
			if (key ? keys.includes(key) && hasDiff(key) : previous.length > 0) return;
			activeWorkflowKey.value = graph.value ? defaultActiveWorkflow(keys, graph.value.resources, inspectedKey.value) : void 0;
		}, { immediate: true });
		watch(inspectedKey, (key) => {
			if (key && hasDiff(key)) activeWorkflowKey.value = key;
		});
		async function inspect(key) {
			if (hasDiff(key)) activeWorkflowKey.value = key;
			if (key === inspectedKey.value) {
				await cards.value?.scrollToCard(key);
				return;
			}
			await router.replace({ query: {
				...route.query,
				resource: key
			} });
		}
		const canOpenSettings = computed(() => rbacStore.hasScope([...PROMOTIONS_SETTINGS_SCOPES], {}, { mode: "allOf" }));
		const backRoute = computed(() => props.projectId === void 0 ? { name: PROMOTIONS_SETTINGS_VIEW } : {
			name: VIEWS.PROJECTS_WORKFLOWS,
			params: { projectId: props.projectId }
		});
		const backLabel = computed(() => i18n.baseText("promotions.preview.back", { interpolate: { project: isInstance.value ? i18n.baseText("settings.promotions.title") : projectContext$1.currentProject()?.name ?? "" } }));
		const totalChanges = computed(() => {
			if (!graph.value) return 0;
			if (!isInstance.value) return totalChangeCount(graph.value);
			return [...graph.value.resources.values()].filter(({ change }) => change !== "unchanged").length;
		});
		const includedChanges = computed(() => graph.value ? includedChangeCount(graph.value, selection.inclusion.value) : 0);
		const request = computed(() => {
			if (isInstance.value) return {
				workflowIds: [],
				folderIds: [],
				credentialIds: [],
				confirmDestructiveChanges: blockerList.value.some(({ kind }) => kind === "destructive"),
				confirmMissingDependencies: unresolved.value.length > 0,
				deletedProjects: (check.value?.conflicts ?? []).flatMap((conflict) => conflict.code === "project-deletion" ? conflict.project.name : [])
			};
			return {
				...graph.value ? toOperationRequest(graph.value, selection.selected.value) : {
					workflowIds: [],
					folderIds: [],
					credentialIds: []
				},
				confirmDestructiveChanges: touchesDestructiveChange(blockers.value, selection.selected.value),
				confirmMissingDependencies: unresolved.value.length > 0
			};
		});
		const isDestructive = computed(() => request.value.confirmDestructiveChanges || !!request.value.deletedProjects?.length);
		const hasSelectedBlocked = computed(() => [...selection.selected.value].some((key) => blockers.value.blocked.has(key)));
		const submitBlockedReason = computed(() => {
			const movedFolders = scopedCheck.value?.movedFolders ?? [];
			if (movedFolders.length > 0) return i18n.baseText("promotions.preview.submit.folderMoved", {
				adjustToNumber: movedFolders.length,
				interpolate: { folders: movedFolders.map(({ name }) => `"${name}"`).join(", ") }
			});
			if (isInstance.value) return blockerList.value.some(isBlocking) ? i18n.baseText("promotions.preview.submit.blockedInstance") : void 0;
			if (!hasSelectedBlocked.value) return void 0;
			return i18n.baseText(props.direction === "promote" ? "promotions.preview.submit.blockedPromote" : "promotions.preview.submit.blocked");
		});
		const actionableChanges = computed(() => {
			if (!graph.value || scopedCheck.value?.movedFolders.length) return 0;
			if (isInstance.value) return totalChanges.value;
			const actionable = new Set([...selection.selected.value].filter((key) => !blockers.value.blocked.has(key)));
			return includedChangeCount(graph.value, resolveInclusion(graph.value, actionable));
		});
		const availableChanges = computed(() => {
			if (!graph.value || scopedCheck.value?.movedFolders.length) return 0;
			if (isInstance.value) return totalChanges.value;
			const available = new Set(availableKeys(graph.value, blockers.value.blocked));
			return includedChangeCount(graph.value, resolveInclusion(graph.value, available));
		});
		const submitBlockedReasonId = useId();
		const submitDescribedByAttrs = computed(() => submitBlockedReason.value && !operation.error.value ? { "aria-describedby": submitBlockedReasonId } : {});
		const submitTooltip = computed(() => {
			if (!submitBlockedReason.value) {
				if (state.value !== "ready" || actionableChanges.value !== 0) return void 0;
				if (isInstance.value || totalChanges.value === 0) return i18n.baseText(`promotions.preview.badge.empty.${props.direction}`);
				if (availableChanges.value === 0) return i18n.baseText(`promotions.preview.submit.blockedTooltip.${props.direction}`);
				return i18n.baseText(`promotions.preview.submit.selectTooltip.${props.direction}`);
			}
			return props.direction === "apply" && !scopedCheck.value?.movedFolders.length ? i18n.baseText("promotions.preview.submit.blockedTooltip.apply") : submitBlockedReason.value;
		});
		const hasSubmittableChanges = computed(() => state.value === "ready" && !submitBlockedReason.value && actionableChanges.value > 0 && (props.direction === "promote" || !!check.value));
		const canSubmit = computed(() => hasSubmittableChanges.value && !refreshing.value && !operation.isBusy.value);
		const submitLabel = computed(() => i18n.baseText(`promotions.preview.submit.${props.direction}`, {
			adjustToNumber: actionableChanges.value,
			interpolate: { count: String(actionableChanges.value) }
		}));
		const promoteDialogOpen = ref(false);
		const promoteCommitMessage = ref("");
		const appliedState = usePromotionAppliedState({
			direction,
			commitSha: computed(() => preview.value?.commitSha ?? null)
		});
		async function onBindingCreated() {
			appliedState.recordBinding();
			await refresh();
		}
		watch([projectId, direction], () => {
			promoteCommitMessage.value = "";
			promoteDialogOpen.value = false;
			unresolvedAnswer.value?.(false);
			appliedState.reset();
		});
		async function onSubmit() {
			if (props.direction === "promote") {
				promoteDialogOpen.value = true;
				return;
			}
			await operation.submit(request.value);
		}
		async function onPromoteConfirm(commitMessage) {
			promoteDialogOpen.value = false;
			await operation.submit({
				...request.value,
				commitMessage
			});
		}
		const activeTab = ref("changes");
		const blockerCount = computed(() => props.direction === "apply" ? blockerList.value.filter(isBlocking).length + missingDependencies.value.filter((entry) => !entry.blocking && !isWarningDependency(entry)).length : missingDependencies.value.length);
		const showBlockersTab = computed(() => {
			if (state.value !== "ready") return false;
			return props.direction === "apply" ? !!scopedCheck.value : true;
		});
		watch(showBlockersTab, (show) => {
			if (!show) activeTab.value = "changes";
		});
		const tabs = computed(() => [{
			value: "changes",
			label: i18n.baseText("promotions.preview.tab.changes")
		}, ...showBlockersTab.value ? [{
			value: "blockers",
			label: i18n.baseText("promotions.preview.tab.blockers")
		}] : []]);
		function showBlockers() {
			if (showBlockersTab.value) activeTab.value = "blockers";
		}
		async function inspectFromBlockers(key) {
			activeTab.value = "changes";
			await nextTick();
			await inspect(key);
		}
		watch(operation.notice, (notice) => {
			if (notice === "newBlockers") activeTab.value = "blockers";
		});
		const panes = ref(null);
		const treeResizer = useResizablePanel({
			container: panes,
			width: {
				localStorageKey: "N8N_PROMOTION_PREVIEW_TREE_WIDTH",
				defaultSize: (size) => Math.min(Math.max(size * .24, 240), 340),
				minSize: 240,
				maxSize: (size) => Math.min(size * .5, 640),
				snap: true
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.page),
				"data-test-id": "promotion-preview-page"
			}, [
				createBaseVNode("header", { class: normalizeClass(_ctx.$style.header) }, [
					createVNode(unref(N8nLink_default), {
						to: backRoute.value,
						theme: "text",
						size: "small",
						"data-test-id": "promotion-preview-back"
					}, {
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.back) }, [createVNode(unref(N8nIcon_default), {
							icon: "arrow-left",
							size: "small"
						}), createTextVNode(toDisplayString(backLabel.value), 1)], 2)]),
						_: 1
					}, 8, ["to"]),
					createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.titleRow),
						"data-test-id": "promotion-preview-title-row"
					}, [createVNode(unref(N8nText_default), {
						tag: "h1",
						step: "xl",
						class: normalizeClass(_ctx.$style.title)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(title.value), 1)]),
						_: 1
					}, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						icon: "refresh-cw",
						loading: unref(refreshing),
						disabled: unref(operation).isBusy.value,
						"data-test-id": "promotion-preview-refresh",
						onClick: unref(refresh)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.refresh")), 1)]),
						_: 1
					}, 8, [
						"loading",
						"disabled",
						"onClick"
					]), createVNode(unref(N8nTooltip_default), {
						disabled: !submitTooltip.value,
						placement: "bottom",
						"as-child": ""
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(submitTooltip.value), 1)]),
						default: withCtx(() => [createVNode(unref(N8nButton_default), mergeProps(submitDescribedByAttrs.value, {
							variant: isDestructive.value ? "destructive" : "brand",
							size: "small",
							disabled: !canSubmit.value,
							"focusable-when-disabled": !!submitTooltip.value,
							loading: unref(operation).isRunning.value,
							"data-test-id": "promotion-preview-submit",
							onClick: onSubmit
						}), {
							default: withCtx(() => [createTextVNode(toDisplayString(submitLabel.value), 1)]),
							_: 1
						}, 16, [
							"variant",
							"disabled",
							"focusable-when-disabled",
							"loading"
						])]),
						_: 1
					}, 8, ["disabled"])], 2)], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.tabRow) }, [createVNode(unref(Tabs_default), {
						modelValue: activeTab.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
						options: tabs.value,
						class: normalizeClass(_ctx.$style.tabs),
						"data-test-id": "promotion-preview-tabs"
					}, {
						trailing: withCtx(({ option }) => [option.value === "changes" && unref(graph) ? (openBlock(), createBlock(unref(N8nCount_default), {
							key: 0,
							count: totalChanges.value
						}, null, 8, ["count"])) : option.value === "blockers" ? (openBlock(), createBlock(unref(N8nCount_default), {
							key: 1,
							count: blockerCount.value
						}, null, 8, ["count"])) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"modelValue",
						"options",
						"class"
					])], 2)
				], 2),
				unref(state) === "loading" ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.state),
					"data-test-id": "promotion-preview-loading"
				}, [createVNode(unref(N8nLoading_default), { rows: 6 })], 2)) : unref(state) === "disconnected" ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 1,
					class: normalizeClass(_ctx.$style.state),
					icon: {
						type: "icon",
						value: "git-branch"
					},
					heading: unref(i18n).baseText(`promotions.preview.state.disconnected.${direction.value}.title`),
					description: unref(i18n).baseText(canOpenSettings.value ? "promotions.preview.state.disconnected.admin" : "promotions.preview.state.disconnected.member"),
					"button-text": canOpenSettings.value ? unref(i18n).baseText("promotions.preview.state.disconnected.action") : void 0,
					"data-test-id": "promotion-preview-disconnected",
					"onClick:button": _cache[1] || (_cache[1] = ($event) => unref(router).push({ name: unref("PromotionsSettings") }))
				}, null, 8, [
					"class",
					"heading",
					"description",
					"button-text"
				])) : unref(state) === "error" ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 2,
					class: normalizeClass(_ctx.$style.state),
					icon: {
						type: "icon",
						value: "circle-alert"
					},
					heading: unref(i18n).baseText("promotions.preview.state.error"),
					description: unref(errorMessage) ?? void 0,
					"button-text": unref(i18n).baseText("promotions.preview.state.retry"),
					"data-test-id": "promotion-preview-error",
					"onClick:button": unref(refresh)
				}, {
					description: withCtx(() => [createTextVNode(toDisplayString(unref(errorMessage)), 1)]),
					_: 1
				}, 8, [
					"class",
					"heading",
					"description",
					"button-text",
					"onClick:button"
				])) : unref(state) === "blocked" ? (openBlock(), createBlock(PromotionReviewBlocker_default, {
					key: 3,
					class: normalizeClass(_ctx.$style.state),
					"can-read-review": unref(preview)?.blocker?.viewerCanRead === true
				}, null, 8, ["class", "can-read-review"])) : unref(state) === "empty" ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 4,
					class: normalizeClass(_ctx.$style.state),
					icon: {
						type: "icon",
						value: "check"
					},
					heading: unref(appliedState).emptyState.value.heading,
					description: unref(appliedState).emptyState.value.description,
					"data-test-id": unref(appliedState).emptyState.value.testId
				}, null, 8, [
					"class",
					"heading",
					"description",
					"data-test-id"
				])) : unref(graph) ? (openBlock(), createElementBlock(Fragment, { key: 5 }, [
					unref(operation).error.value || unref(operation).notice.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.operationNotices)
					}, [unref(operation).error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "danger",
						"data-test-id": "promotion-preview-operation-error"
					}, {
						default: withCtx(() => [createVNode(unref(N8nText_default), { bold: "" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`promotions.preview.error.${direction.value}`)), 1)]),
							_: 1
						}), createTextVNode(" " + toDisplayString(unref(operation).error.value.message) + " " + toDisplayString(unref(i18n).baseText(`promotions.preview.error.${unref(operation).error.value.kind}`)), 1)]),
						_: 1
					})) : createCommentVNode("", true), unref(operation).notice.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 1,
						theme: "warning",
						slim: "",
						"data-test-id": "promotion-preview-operation-notice"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`promotions.preview.notice.${unref(operation).notice.value}`)), 1)]),
						_: 1
					})) : createCommentVNode("", true)], 2)) : createCommentVNode("", true),
					withDirectives(createBaseVNode("div", {
						ref_key: "panes",
						ref: panes,
						class: normalizeClass(_ctx.$style.panes)
					}, [createVNode(unref(N8nResizeWrapper_default), {
						class: normalizeClass(_ctx.$style.tree),
						style: normalizeStyle({ width: `${unref(treeResizer).width.value}px` }),
						resizer: unref(treeResizer),
						"supported-directions": ["right"]
					}, {
						default: withCtx(() => [createVNode(PromotionResourceTree_default, {
							tree: tree.value,
							graph: unref(graph),
							selected: unref(selection).selected.value,
							inclusion: unref(selection).inclusion.value,
							"inspected-key": inspectedKey.value,
							disabled: blockers.value.blocked,
							locked: unref(operation).isBusy.value,
							direction: direction.value,
							blockers: blockers.value,
							"missing-dependencies": missingDependenciesByWorkflow.value,
							selectable: !isInstance.value,
							onShowBlockers: showBlockers,
							onToggle: unref(selection).toggle,
							onToggleContainer: unref(selection).toggleAllInside,
							onToggleGroup: unref(selection).toggleGroup,
							onSelectAll: unref(selection).selectAll,
							onClear: unref(selection).clear,
							onInspect: inspect
						}, null, 8, [
							"tree",
							"graph",
							"selected",
							"inclusion",
							"inspected-key",
							"disabled",
							"locked",
							"direction",
							"blockers",
							"missing-dependencies",
							"selectable",
							"onToggle",
							"onToggleContainer",
							"onToggleGroup",
							"onSelectAll",
							"onClear"
						])]),
						_: 1
					}, 8, [
						"class",
						"style",
						"resizer"
					]), createBaseVNode("section", { class: normalizeClass(_ctx.$style.cards) }, [
						submitBlockedReason.value && !unref(operation).error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							id: unref(submitBlockedReasonId),
							theme: "warning",
							slim: "",
							"data-test-id": "promotion-preview-submit-blocked"
						}, createSlots({
							default: withCtx(() => [createTextVNode(toDisplayString(submitBlockedReason.value) + " ", 1)]),
							_: 2
						}, [showBlockersTab.value && direction.value === "apply" ? {
							name: "trailingContent",
							fn: withCtx(() => [createVNode(unref(N8nButton_default), {
								variant: "outline",
								size: "small",
								onClick: _cache[2] || (_cache[2] = ($event) => activeTab.value = "blockers")
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.card.viewBlockers")), 1)]),
								_: 1
							})]),
							key: "0"
						} : void 0]), 1032, ["id"])) : createCommentVNode("", true),
						unref(refreshFailed) ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 1,
							theme: "warning",
							slim: "",
							"data-test-id": "promotion-preview-refresh-failed"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.refreshFailed")) + " " + toDisplayString(unref(errorMessage)), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						unref(selection).dropped.value.length > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 2,
							theme: "info",
							slim: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.dropped", {
								adjustToNumber: unref(selection).dropped.value.length,
								interpolate: { count: String(unref(selection).dropped.value.length) }
							})), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						createVNode(PromotionChangeCards_default, {
							ref_key: "cards",
							ref: cards,
							"active-workflow": activeWorkflowKey.value,
							"onUpdate:activeWorkflow": _cache[3] || (_cache[3] = ($event) => activeWorkflowKey.value = $event),
							order: order.value,
							graph: unref(graph),
							direction: direction.value,
							selected: unref(selection).selected.value,
							inclusion: unref(selection).inclusion.value,
							disabled: blockers.value.blocked,
							locked: unref(operation).isBusy.value,
							entries: unref(details).entries.value,
							"inspected-key": inspectedKey.value,
							blockers: blockers.value,
							selectable: !isInstance.value,
							onRetry: unref(details).retry,
							onRefresh: unref(refresh),
							onInspect: inspect,
							onToggle: unref(selection).toggle,
							onToggleContainer: unref(selection).toggleAllInside
						}, null, 8, [
							"active-workflow",
							"order",
							"graph",
							"direction",
							"selected",
							"inclusion",
							"disabled",
							"locked",
							"entries",
							"inspected-key",
							"blockers",
							"selectable",
							"onRetry",
							"onRefresh",
							"onToggle",
							"onToggleContainer"
						])
					], 2)], 2), [[vShow, activeTab.value === "changes"]]),
					showBlockersTab.value ? withDirectives((openBlock(), createBlock(PromotionBlockers_default, {
						key: direction.value,
						class: normalizeClass(_ctx.$style.blockers),
						check: scopedCheck.value,
						"missing-dependencies": missingDependencies.value,
						"dependency-warnings": dependencyWarnings.value,
						busy: unref(operation).isBusy.value,
						onRefresh: onBindingCreated,
						onInspect: inspectFromBlockers
					}, {
						default: withCtx(() => [submitBlockedReason.value && !unref(operation).error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							theme: "warning",
							slim: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(submitBlockedReason.value), 1)]),
							_: 1
						})) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"class",
						"check",
						"missing-dependencies",
						"dependency-warnings",
						"busy"
					])), [[vShow, activeTab.value === "blockers"]]) : createCommentVNode("", true)
				], 64)) : createCommentVNode("", true),
				promoteDialogOpen.value && unref(environment) ? (openBlock(), createBlock(PromoteSelectionDialog_default, {
					key: 6,
					open: promoteDialogOpen.value,
					"onUpdate:open": _cache[4] || (_cache[4] = ($event) => promoteDialogOpen.value = $event),
					"commit-message": promoteCommitMessage.value,
					"onUpdate:commitMessage": _cache[5] || (_cache[5] = ($event) => promoteCommitMessage.value = $event),
					"change-count": includedChanges.value,
					"environment-name": unref(environment).name,
					"create-branch-on-promotion": unref(environment).createBranchOnPromotion ?? false,
					"provider-type": unref(environment).providerType,
					unresolved: unresolved.value,
					onConfirm: onPromoteConfirm
				}, null, 8, [
					"open",
					"commit-message",
					"change-count",
					"environment-name",
					"create-branch-on-promotion",
					"provider-type",
					"unresolved"
				])) : createCommentVNode("", true),
				unresolvedAnswer.value ? (openBlock(), createBlock(ApplyUnresolvedDialog_default, {
					key: 7,
					dependencies: unresolved.value,
					"change-count": actionableChanges.value,
					onConfirm: _cache[6] || (_cache[6] = ($event) => unresolvedAnswer.value?.(true)),
					onCancel: _cache[7] || (_cache[7] = ($event) => unresolvedAnswer.value?.(false))
				}, null, 8, ["dependencies", "change-count"])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	page: "_page_x2ie7_1",
	header: "_header_x2ie7_9",
	titleRow: "_titleRow_x2ie7_19",
	title: "_title_x2ie7_19",
	back: "_back_x2ie7_34",
	tabRow: "_tabRow_x2ie7_40",
	tabs: "_tabs_x2ie7_48",
	actions: "_actions_x2ie7_63",
	state: "_state_x2ie7_70",
	operationNotices: "_operationNotices_x2ie7_75",
	blockers: "_blockers_x2ie7_82",
	panes: "_panes_x2ie7_87",
	tree: "_tree_x2ie7_93",
	cards: "_cards_x2ie7_100"
} }]]);
export { PromotionPreviewView_default as default };
