import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Yd as vShow, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, nf as computed, of as createElementBlock, op as ref, qf as withDirectives, rf as createBaseVNode, rp as onScopeDispose, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { CD as useToast, EO as createPublicCredential, MD as useSettingsStore, ND as useRootStore, Sx as use, UM as getResourcePermissions, av as useRBACStore, ax as projectPermissions, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, ix as resourceEditors, lz as N8nButton_default, nO as createPublicProject, nz as N8nTooltip_default, ox as projectContext, qO as ResponseError, rO as getProject, sz as N8nText_default, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { c as isWarningDependency, n as usePromotionPreviewLabels, t as PromotionWorkflowLinks_default } from "./PromotionWorkflowLinks-CVIPiJX_.js";
import { n as PROMOTE_STATUS_STYLES, t as PROMOTE_GROUP_STATUS } from "./promotionDependencyStatus-Br3MDbkv.js";
import { a as resourceIcon } from "./promotionPreview.tree-Uj7y_Xvt.js";
// ../../modules/promotions/frontend/src/composables/usePromotionBindingCreation.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function usePromotionBindingCreation(result, onProjectCreated) {
	const rootStore = useRootStore();
	const editors = use(resourceEditors);
	const projectContext$1 = use(projectContext);
	const rbacStore = useRBACStore();
	const i18n = useI18n();
	const settingsStore = useSettingsStore();
	const toast = useToast();
	const createdProjects = shallowRef(/* @__PURE__ */ new Map());
	const knownProjectIds = /* @__PURE__ */ new Set();
	let check = result.check;
	function updateCheck(value) {
		check = value;
		for (const project of value.missingProjects) knownProjectIds.delete(project.id);
	}
	let active = false;
	let disposed = false;
	let finish;
	async function loadProject(id) {
		const project = await getProject(rootStore.restApiContext, id);
		await projectContext$1.getMyProjects();
		return project;
	}
	async function ensureProject(id, resource) {
		const missing = check.missingProjects.find((project) => project.id === id);
		if (missing && !knownProjectIds.has(id)) try {
			const project = await createPublicProject(rootStore.publicApiContext, missing);
			knownProjectIds.add(id);
			const metadata = {
				id: project.id,
				name: project.name
			};
			createdProjects.value = new Map(createdProjects.value).set(project.id, metadata);
			onProjectCreated(metadata);
		} catch (error) {
			if (error instanceof ResponseError && error.httpStatusCode && error.httpStatusCode < 500 && error.httpStatusCode !== 409) throw error;
		}
		const project = await loadProject(id);
		knownProjectIds.add(id);
		if (project.type !== "team" || !getResourcePermissions(project.scopes)[resource].create) throw new Error(i18n.baseText("promotions.bindings.destinationDenied"));
		return project;
	}
	function bindingProject(binding) {
		if (binding.kind === "credential") return binding.ownerProject;
		return binding.scope.kind === "project" ? binding.scope.project : void 0;
	}
	/** A project role often cannot create the binding, for example a credential of another project. */
	function canCreate(binding) {
		const project = bindingProject(binding);
		if (!project) return rbacStore.hasScope("variable:create");
		const scope = binding.kind === "credential" ? "credential:create" : "projectVariable:create";
		return use(projectPermissions).scopesFor(project.id).includes(scope);
	}
	async function prepareDestination(project) {
		if (!project) return {};
		const missing = check.missingProjects.find((item) => item.id === project.id);
		if (!missing || knownProjectIds.has(project.id)) return { destination: {
			kind: "resolved",
			project: await loadProject(project.id)
		} };
		return {
			destination: {
				kind: "pending",
				id: project.id,
				name: missing.name,
				permissions: { create: projectContext$1.hasTeamProjectQuota() && rbacStore.hasScope("project:create") }
			},
			notice: () => {
				const created = createdProjects.value.get(project.id);
				return i18n.baseText(created ? "promotions.bindings.projectSetup.retained" : "promotions.bindings.projectSetup.beforeSave", { interpolate: { projectName: created?.name ?? missing.name } });
			}
		};
	}
	async function assertEditorAvailable(binding) {
		if (binding.kind === "credential") {
			if (!await editors.hasCredentialType(binding.credentialType)) throw new Error(i18n.baseText("credentialEdit.typeUnavailable"));
			return;
		}
		if (!settingsStore.isEnterpriseFeatureEnabled.variables) throw new Error(i18n.baseText("promotions.bindings.variablesUnavailable"));
		await editors.loadVariables();
	}
	function openCredentialEditor(binding, setup, session) {
		editors.openCredentialEditor(binding.credentialType, {
			...setup,
			initialName: binding.name,
			initialData: binding.expressionData,
			appendToBody: true,
			hideAskAssistant: true,
			usageScope: "project",
			onInitializeError: session.fail,
			createCredential: async (details, projectId) => {
				session.checkActive();
				await ensureProject(projectId, "credential");
				session.checkActive();
				const credential = await createPublicCredential(rootStore.publicApiContext, {
					id: binding.sourceId,
					name: details.name,
					description: details.description,
					type: binding.credentialType,
					data: details.data ?? {},
					projectId,
					isResolvable: false
				});
				session.checkActive();
				session.save({
					kind: "credential",
					sourceId: binding.sourceId,
					id: credential.id,
					name: credential.name,
					credentialType: credential.type,
					projectId
				});
				return credential.id;
			}
		});
	}
	function openVariableEditor(binding, setup, session) {
		const project = bindingProject(binding);
		const options = {
			...setup,
			initialValues: {
				key: binding.name,
				value: ""
			},
			fixedKey: true,
			projectId: project?.id ?? null,
			allowOnProtectedInstance: true,
			appendToBody: true,
			onCreate: async (values) => {
				session.checkActive();
				if (project) await ensureProject(project.id, "projectVariable");
				session.checkActive();
				const variable = await editors.createVariable({
					key: binding.name,
					value: values.value,
					projectId: project?.id ?? null
				});
				session.checkActive();
				session.save({
					kind: "variable",
					id: variable.id,
					name: variable.key,
					scope: variable.project ? {
						kind: "project",
						project: variable.project
					} : { kind: "global" }
				});
				return variable;
			}
		};
		editors.openVariableEditor(options);
	}
	const createBinding = async (binding) => {
		if (active || disposed) throw new Error(i18n.baseText("promotions.bindings.editorBusy"));
		active = true;
		try {
			const setup = await prepareDestination(bindingProject(binding));
			await assertEditorAvailable(binding);
			if (disposed) return null;
			const editor = binding.kind;
			if (editors.isEditorOpen(editor)) throw new Error(i18n.baseText("promotions.bindings.editorBusy"));
			return await new Promise((resolve, reject) => {
				let saved = null;
				let settled = false;
				let stopWatching;
				const settle = (error) => {
					if (settled) return;
					settled = true;
					stopWatching?.();
					finish = void 0;
					if (error) reject(error);
					else resolve(saved);
				};
				finish = () => {
					settle();
					editors.closeEditor(editor);
				};
				const session = {
					checkActive: () => {
						if (settled || disposed) throw new Error(i18n.baseText("promotions.bindings.editorClosed"));
					},
					save: (value) => {
						saved = value;
					},
					fail: (error) => {
						if (settled || disposed) return;
						settle(error);
						editors.closeEditor(editor);
					}
				};
				try {
					if (binding.kind === "credential") openCredentialEditor(binding, setup, session);
					else openVariableEditor(binding, setup, session);
					stopWatching = watch(() => editors.isEditorOpen(editor), (open) => {
						if (!open) settle();
					});
				} catch (error) {
					settle(error);
				}
			});
		} catch (error) {
			toast.showError(error, i18n.baseText("promotions.bindings.error.setup"));
			throw error;
		} finally {
			active = false;
		}
	};
	onScopeDispose(() => {
		disposed = true;
		finish?.();
	});
	return {
		canCreate,
		createBinding,
		updateCheck,
		createdProjects: computed(() => Array.from(createdProjects.value.values()))
	};
}
// ../../modules/promotions/frontend/src/composables/usePromotionBindings.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function promotionBindingKey(binding) {
	if (binding.kind === "credential") return JSON.stringify([binding.kind, binding.sourceId]);
	return JSON.stringify([
		binding.kind,
		binding.name,
		binding.scope.kind,
		binding.scope.kind === "project" ? binding.scope.project.id : null
	]);
}
var isDestructiveChange = (conflict) => conflict.code === "destructive-change";
var isProjectDeletion = (conflict) => conflict.code === "project-deletion";
var isHardConflict = (conflict) => !isDestructiveChange(conflict) && !isProjectDeletion(conflict);
function matchesCreation(binding, created) {
	if (!created.id || promotionBindingKey(binding) !== promotionBindingKey(created)) return false;
	if (binding.kind === "credential" && created.kind === "credential") return created.id === binding.sourceId && created.credentialType === binding.credentialType && created.projectId === binding.ownerProject.id;
	return binding.kind === "variable" && created.kind === "variable";
}
/**
* The missing bindings of an Apply check, which users create from the Issues tab. A created
* binding stays in the table as resolved while later checks of the same commit come in.
*/
function usePromotionBindings() {
	const originalResult = shallowRef();
	const check = shallowRef();
	const knownBindings = shallowRef(/* @__PURE__ */ new Map());
	const missingKeys = shallowRef(/* @__PURE__ */ new Set());
	const accessByKey = shallowRef(/* @__PURE__ */ new Map());
	const isCreating = ref(false);
	const error = shallowRef(null);
	let session = 0;
	function statusOf(key, projectId) {
		if (missingKeys.value.has(key)) return "missing";
		if (accessByKey.value.get(key)?.has(projectId)) return "access";
		return "resolved";
	}
	/** One row for each missing binding of the session. A created binding stays as resolved. */
	const rows = computed(() => Array.from(knownBindings.value, ([key, binding]) => ({
		key,
		binding,
		status: statusOf(key, binding.consumers[0]?.project.id ?? (binding.kind === "credential" ? binding.ownerProject.id : ""))
	})));
	const destructiveChanges = computed(() => check.value?.conflicts.filter(isDestructiveChange) ?? []);
	const hardConflicts = computed(() => check.value?.conflicts.filter(isHardConflict) ?? []);
	const isBusy = computed(() => isCreating.value);
	function reconcile(result) {
		check.value = result.check;
		const next = new Map(knownBindings.value);
		for (const binding of result.check.missingBindings) next.set(promotionBindingKey(binding), binding);
		knownBindings.value = next;
		missingKeys.value = new Set(result.check.missingBindings.map(promotionBindingKey));
		accessByKey.value = new Map(result.check.accessRequirements.map((access) => [JSON.stringify([access.kind, access.sourceId]), new Set(access.consumers.map((consumer) => consumer.project.id))]));
	}
	function start(result) {
		session++;
		originalResult.value = result;
		knownBindings.value = /* @__PURE__ */ new Map();
		isCreating.value = false;
		error.value = null;
		reconcile(result);
	}
	function end() {
		session++;
		originalResult.value = void 0;
	}
	async function createBinding(key, create) {
		const binding = knownBindings.value.get(key);
		if (!originalResult.value || !binding || !missingKeys.value.has(key) || isBusy.value) return;
		const currentSession = session;
		isCreating.value = true;
		error.value = null;
		try {
			const created = await create(binding);
			if (currentSession !== session || !created) return;
			if (!matchesCreation(binding, created)) {
				error.value = { kind: "creationMismatch" };
				return;
			}
			const next = new Set(missingKeys.value);
			next.delete(key);
			missingKeys.value = next;
		} catch {} finally {
			if (currentSession === session) isCreating.value = false;
		}
	}
	return {
		check,
		rows,
		destructiveChanges,
		hardConflicts,
		isBusy,
		error,
		start,
		reconcile,
		end,
		createBinding
	};
}
// ../../modules/promotions/frontend/src/components/preview/PromotionBlockers.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["aria-expanded", "onClick"];
var _hoisted_2 = { scope: "col" };
var _hoisted_3 = { scope: "col" };
var _hoisted_4 = { scope: "col" };
var _hoisted_5 = { scope: "col" };
var _hoisted_6 = ["aria-label"];
var _hoisted_7 = ["data-blocker-key"];
var _hoisted_8 = { "aria-live": "polite" };
var _hoisted_9 = ["aria-label"];
var _hoisted_10 = ["aria-expanded"];
var _hoisted_11 = { scope: "col" };
var _hoisted_12 = { scope: "col" };
var _hoisted_13 = { scope: "col" };
var _hoisted_14 = { scope: "col" };
var _hoisted_15 = { scope: "col" };
var _hoisted_16 = { scope: "col" };
var _hoisted_17 = { scope: "col" };
var _hoisted_18 = { scope: "col" };
var missingOnSourceText = "promotions.preview.blockers.missingOnSource";
var PromotionBlockers_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionBlockers",
	props: {
		check: {},
		missingDependencies: { default: () => [] },
		dependencyWarnings: { default: () => [] },
		busy: { type: Boolean },
		intro: {},
		outsideDescription: {},
		plainWorkflowNames: { type: Boolean }
	},
	emits: ["refresh", "inspect"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const labels = usePromotionPreviewLabels();
		const asBlockedResult = ({ environmentId, git, movedWorkflows, movedFolders, ...check }) => ({
			status: "blocked",
			environmentId,
			git,
			check
		});
		const bindings = usePromotionBindings();
		const creation = props.check ? usePromotionBindingCreation(asBlockedResult(props.check), () => {}) : void 0;
		let sessionCommit;
		watch(() => props.check, (check) => {
			if (!check || !creation) return;
			const result = asBlockedResult(check);
			creation.updateCheck(result.check);
			if (sessionCommit === check.git.commitSha) {
				bindings.reconcile(result);
				return;
			}
			sessionCommit = check.git.commitSha;
			bindings.start(result);
		}, { immediate: true });
		onBeforeUnmount(bindings.end);
		const usedBy = (consumers) => consumers.flatMap(({ workflows }) => workflows.map(({ id, name }) => ({
			key: `workflow:${id}`,
			name
		})));
		const WARNING_STYLE = {
			tone: "warning",
			icon: "circle-alert"
		};
		const STATUS_STYLES = {
			resolved: {
				tone: "success",
				icon: "circle-check"
			},
			...PROMOTE_STATUS_STYLES
		};
		const status = (key) => ({
			label: i18n.baseText(`promotions.preview.blockers.status.${key}`),
			...STATUS_STYLES[key] ?? WARNING_STYLE
		});
		const conflictRow = (conflict, index) => {
			if (conflict.code === "moved") return movedRow(conflict.kind, conflict);
			if (conflict.code === "folder-forbidden") return {
				key: `conflict:${index}`,
				icon: resourceIcon("folder"),
				name: conflict.name,
				type: "folder",
				usedBy: usedBy(conflict.consumers),
				status: status("conflict"),
				detail: i18n.baseText(`promotions.bindings.conflicts.folder-forbidden.${conflict.reason}`)
			};
			const row = {
				key: `conflict:${index}`,
				status: status("conflict"),
				detail: i18n.baseText(`promotions.bindings.conflicts.${conflict.code}`)
			};
			if (conflict.kind === "project") return {
				...row,
				icon: resourceIcon("project"),
				name: conflict.project.name,
				type: "project",
				usedBy: "workflows" in conflict ? conflict.workflows.map(({ id, name }) => ({
					key: `workflow:${id}`,
					name
				})) : []
			};
			if (conflict.kind === "workflow") {
				const workflows = usedBy(conflict.consumers);
				return {
					...row,
					icon: resourceIcon("workflow"),
					name: workflows.map(({ name }) => name).join(", "),
					type: "workflow",
					usedBy: workflows
				};
			}
			if (conflict.kind === "data-table" || conflict.kind === "tag") {
				const type = conflict.kind === "tag" ? "tag" : "dataTable";
				return {
					...row,
					detail: conflict.kind === "tag" ? i18n.baseText(`promotions.bindings.conflicts.tag-conflict.${conflict.reason}`) : i18n.baseText(`promotions.bindings.conflicts.data-table-conflict.${conflict.reason}`),
					icon: resourceIcon(type),
					name: conflict.name ?? conflict.id ?? i18n.baseText(`promotions.preview.blockers.type.${type}`),
					type,
					usedBy: usedBy(conflict.consumers)
				};
			}
			return {
				...row,
				icon: resourceIcon(conflict.kind),
				name: conflict.name,
				type: conflict.kind,
				usedBy: usedBy(conflict.consumers)
			};
		};
		function movedRow(type, move) {
			return {
				key: `moved:${type}:${move.id}`,
				icon: resourceIcon(type),
				name: move.name,
				type,
				usedBy: [],
				status: status("moved"),
				detail: labels.moveDetail(type, move)
			};
		}
		const blockerRows = computed(() => {
			if (!props.check) return [];
			const { accessRequirements, movedWorkflows, movedFolders } = props.check;
			return [
				...bindings.rows.value.map(({ key, binding, status: bindingStatus }) => {
					const missing = bindingStatus === "missing";
					const canCreate = missing && creation?.canCreate(binding) === true;
					return {
						key,
						icon: resourceIcon(binding.kind),
						name: binding.name,
						type: binding.kind,
						usedBy: usedBy(binding.consumers),
						status: status(bindingStatus === "resolved" ? "resolved" : "missing"),
						createLabel: canCreate ? i18n.baseText(`promotions.preview.blockers.create.${binding.kind}`) : void 0,
						detail: missing && !canCreate ? i18n.baseText(`promotions.preview.blockers.createDenied.${binding.kind}`) : void 0
					};
				}),
				...accessRequirements.map((access) => ({
					key: `access:${access.sourceId}`,
					icon: resourceIcon("credential"),
					name: access.name,
					type: "credential",
					usedBy: usedBy(access.consumers),
					status: status("access"),
					detail: i18n.baseText("promotions.preview.blockers.access")
				})),
				...bindings.hardConflicts.value.map(conflictRow),
				...movedWorkflows.map((move) => movedRow("workflow", move)),
				...movedFolders.map((move) => movedRow("folder", move))
			];
		});
		/** The sections of the missing dependencies, in the order that the page shows them. */
		const DEPENDENCY_SECTIONS = [
			{
				group: "other-project",
				id: "otherProject",
				status: PROMOTE_GROUP_STATUS["other-project"],
				reason: "promotions.preview.blockers.disabled.otherProject"
			},
			{
				group: "outside-access",
				id: "outsideAccess",
				status: PROMOTE_GROUP_STATUS["outside-access"],
				reason: "promotions.preview.blockers.disabled.outside.promote"
			},
			{
				group: "personal",
				id: "notPromoted",
				status: PROMOTE_GROUP_STATUS.personal,
				reason: "promotions.preview.blockers.disabled.personal"
			}
		];
		function dependencyDescription(id, dependencies) {
			if (id === "otherProject") return i18n.baseText("promotions.preview.blockers.section.otherProject.description");
			if (id === "outsideAccess") {
				if (props.outsideDescription !== void 0) return props.outsideDescription;
				return i18n.baseText(props.check ? "promotions.preview.blockers.section.outsideAccess.description" : "promotions.preview.blockers.section.outsideAccess.description.promote");
			}
			if (dependencies.some(({ accessible }) => !accessible)) return i18n.baseText("promotions.preview.blockers.section.notPromoted.description.noAccess");
			return i18n.baseText(dependencies.every(({ kind }) => kind === "credential") ? "promotions.preview.blockers.section.notPromoted.description" : "promotions.preview.blockers.section.notPromoted.description.mixed");
		}
		/** Why the workflows cannot use a sub-workflow or an error workflow on this instance after an Apply. */
		const WORKFLOW_DETAILS = {
			"not-on-instance": "promotions.preview.blockers.workflow.notOnInstance",
			archived: "promotions.preview.blockers.workflow.archived",
			"caller-policy": "promotions.preview.blockers.workflow.callerPolicy"
		};
		/**
		* With `target-selected`, the Apply itself archives or deletes the workflow. The text tells what
		* the Apply does, because the workflow is not in that state yet.
		*/
		const WORKFLOW_DETAILS_BY_APPLY = {
			"not-on-instance": "promotions.preview.blockers.workflow.notOnInstance.byApply",
			archived: "promotions.preview.blockers.workflow.archived.byApply"
		};
		function workflowDetail({ kind, reason, condition }) {
			const detail = kind === "workflow" ? WORKFLOW_DETAILS[reason] : void 0;
			const detailByApply = condition === "target-selected" ? WORKFLOW_DETAILS_BY_APPLY[reason] : void 0;
			return detail && i18n.baseText(detailByApply ?? detail);
		}
		const otherProjectDetail = ({ group, project }) => group === "other-project" && project ? i18n.baseText("promotions.preview.blockers.disabled.otherProject.named", { interpolate: { project: project.name } }) : void 0;
		function dependencyRow(dependency, sectionId) {
			return {
				key: [
					sectionId,
					dependency.kind,
					dependency.id ?? dependency.name,
					dependency.reason,
					dependency.condition ?? ""
				].join(":"),
				icon: resourceIcon(dependency.kind),
				name: dependency.name,
				type: dependency.kind,
				usedBy: usedBy(dependency.consumers),
				detail: workflowDetail(dependency) ?? otherProjectDetail(dependency)
			};
		}
		const typeInSentence = (kind) => ({ type: i18n.baseText(`promotions.preview.blockers.type.${kind}`).toLowerCase() });
		function includeAction({ kind, group, accessible, project }, reason) {
			const promoteReason = group === "personal" && !accessible ? "promotions.preview.blockers.disabled.personal.noAccess" : group === "other-project" && project ? "promotions.preview.blockers.disabled.otherProject.named" : reason;
			return {
				label: i18n.baseText("promotions.preview.blockers.include"),
				reason: i18n.baseText(promoteReason, { interpolate: {
					...typeInSentence(kind),
					project: project?.name ?? ""
				} })
			};
		}
		/**
		* Apply: why the workflows cannot use a sub-workflow or an error workflow of "Outside your
		* access". The user cannot change the workflow, so no text asks the user to.
		*/
		const OUTSIDE_WORKFLOW_DETAILS = {
			"not-on-instance": "promotions.preview.blockers.workflow.notOnInstance",
			archived: "promotions.preview.blockers.workflow.archived.noAccess",
			"caller-policy": "promotions.preview.blockers.workflow.callerPolicy.noAccess"
		};
		function outsideAccessOnApply({ kind, reason }) {
			if (reason === "not-shared" || reason === "incompatible-usage-scope") return {
				status: status("outside"),
				detail: i18n.baseText("promotions.preview.blockers.credential.notUsable")
			};
			const detailKey = kind === "workflow" ? OUTSIDE_WORKFLOW_DETAILS[reason] : void 0;
			const detail = detailKey && i18n.baseText(detailKey);
			if (reason === "archived" || reason === "caller-policy") return {
				status: status("outside"),
				detail
			};
			return {
				status: status("outside"),
				detail,
				disabledAction: {
					label: i18n.baseText(`promotions.preview.blockers.create.${kind}`),
					reason: i18n.baseText("promotions.preview.blockers.disabled.outside.apply", { interpolate: typeInSentence(kind) })
				}
			};
		}
		/**
		* Apply: a dependency outside the access of the user that stops the Apply. Someone with access
		* must resolve it before the Apply can continue, so its row is in "Needs your action".
		*/
		const stopsApply = ({ group, blocking }) => !!props.check && group === "outside-access" && blocking;
		const needsActionRows = computed(() => [...blockerRows.value, ...props.missingDependencies.filter(stopsApply).map((dependency) => ({
			...dependencyRow(dependency, "blockers"),
			...outsideAccessOnApply(dependency)
		}))]);
		const sections = computed(() => [{
			id: "blockers",
			title: i18n.baseText("promotions.preview.blockers.section.blockers", { interpolate: { count: String(needsActionRows.value.length) } }),
			description: needsActionRows.value.some(({ createLabel }) => createLabel !== void 0) ? i18n.baseText("promotions.preview.blockers.section.blockers.description") : void 0,
			rows: needsActionRows.value
		}, ...DEPENDENCY_SECTIONS.map((section) => {
			const dependencies = props.missingDependencies.filter((dependency) => dependency.group === section.group && !stopsApply(dependency));
			return {
				id: section.id,
				title: i18n.baseText(`promotions.preview.blockers.section.${section.id}`, { interpolate: { count: String(dependencies.length) } }),
				description: dependencyDescription(section.id, dependencies),
				rows: dependencies.map((dependency) => ({
					...dependencyRow(dependency, section.id),
					...props.check ? outsideAccessOnApply(dependency) : {
						status: status(section.status),
						disabledAction: includeAction(dependency, section.reason)
					}
				}))
			};
		})].filter(({ rows }) => rows.length > 0));
		const unresolvedCount = computed(() => props.check ? blockerRows.value.filter((row) => row.status.tone === "warning").length + props.missingDependencies.filter(({ blocking }) => blocking).length : 0);
		function removedColumns(changes) {
			return changes.flatMap((change) => change.kind === "remove-column" || change.kind === "change-column-type" ? change.column : []).join(", ");
		}
		const shadowedVariables = computed(() => (props.check?.warnings ?? []).flatMap((warning) => warning.code === "variable-shadowed" ? [warning] : []));
		const unusableWorkflows = computed(() => props.missingDependencies.filter(isWarningDependency));
		const dependencyWarningGroups = computed(() => [{
			id: "missingOnSource",
			text: missingOnSourceText,
			rows: props.dependencyWarnings.map(({ kind, id, name, consumers }) => ({
				key: `${kind}:${id ?? name}`,
				icon: resourceIcon(kind),
				name,
				type: kind,
				usedBy: usedBy(consumers),
				detail: i18n.baseText(`${missingOnSourceText}.${kind}`)
			}))
		}, {
			id: "unusableWorkflows",
			text: "promotions.preview.blockers.unusableWorkflows",
			rows: unusableWorkflows.value.map((dependency) => dependencyRow(dependency, "warnings"))
		}].filter(({ rows }) => rows.length > 0));
		const warningCount = computed(() => bindings.destructiveChanges.value.length + shadowedVariables.value.length + props.dependencyWarnings.length + unusableWorkflows.value.length);
		const open = ref({
			blockers: true,
			otherProject: true,
			outsideAccess: true,
			notPromoted: true,
			warnings: true
		});
		async function create(key) {
			if (!creation) return;
			await bindings.createBinding(key, creation.createBinding);
			if (bindings.rows.value.some((row) => row.key === key && row.status === "resolved")) emit("refresh");
		}
		const isCreateDisabled = computed(() => props.busy || bindings.isBusy.value);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.blockers),
				"data-test-id": "promotion-preview-blockers"
			}, [
				renderSlot(_ctx.$slots, "default"),
				createVNode(unref(N8nText_default), {
					tag: "p",
					color: "text-base"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.intro ?? unref(i18n).baseText(__props.check ? "promotions.preview.blockers.intro" : "promotions.preview.blockers.intro.promote")), 1)]),
					_: 1
				}),
				__props.check && unresolvedCount.value === 0 && __props.missingDependencies.length === unusableWorkflows.value.length ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 0,
					theme: "success",
					slim: "",
					role: "status",
					"data-test-id": "promotion-preview-blockers-status"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.blockers.none")), 1)]),
					_: 1
				})) : !__props.check && __props.missingDependencies.length === 0 && warningCount.value === 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 1,
					theme: "success",
					slim: "",
					role: "status",
					"data-test-id": "promotion-preview-blockers-status"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.blockers.none.promote")), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				unref(bindings).error.value?.kind === "creationMismatch" ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 2,
					theme: "danger"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.bindings.error.creationMismatch")), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(sections.value, (section) => {
					return openBlock(), createElementBlock("section", {
						key: section.id,
						class: normalizeClass(_ctx.$style.section),
						"data-test-id": "promotion-preview-blockers-section"
					}, [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.sectionHeader),
						"aria-expanded": open.value[section.id],
						onClick: ($event) => open.value[section.id] = !open.value[section.id]
					}, [createVNode(unref(N8nIcon_default), {
						icon: open.value[section.id] ? "chevron-down" : "chevron-right",
						size: "small"
					}, null, 8, ["icon"]), createVNode(unref(N8nText_default), {
						tag: "h2",
						step: "md"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(section.title), 1)]),
						_: 2
					}, 1024)], 10, _hoisted_1), withDirectives(createBaseVNode("div", null, [section.description ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "p",
						color: "text-base",
						class: normalizeClass(_ctx.$style.description)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(section.description), 1)]),
						_: 2
					}, 1032, ["class"])) : createCommentVNode("", true), createBaseVNode("table", {
						class: normalizeClass([_ctx.$style.table, _ctx.$style.fixedColumns]),
						"data-test-id": "promotion-preview-blockers-table"
					}, [
						createBaseVNode("colgroup", null, [
							createBaseVNode("col", { class: normalizeClass(_ctx.$style.nameColumn) }, null, 2),
							_cache[5] || (_cache[5] = createBaseVNode("col", null, null, -1)),
							createBaseVNode("col", { class: normalizeClass(_ctx.$style.typeColumn) }, null, 2),
							createBaseVNode("col", { class: normalizeClass(_ctx.$style.statusColumn) }, null, 2),
							createBaseVNode("col", { class: normalizeClass(_ctx.$style.actionColumn) }, null, 2)
						]),
						createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							createBaseVNode("th", _hoisted_2, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.name")), 1),
							createBaseVNode("th", _hoisted_3, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.usedBy")), 1),
							createBaseVNode("th", _hoisted_4, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.type")), 1),
							createBaseVNode("th", _hoisted_5, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.status")), 1),
							createBaseVNode("th", {
								scope: "col",
								"aria-label": unref(i18n).baseText("promotions.preview.blockers.column.action")
							}, null, 8, _hoisted_6)
						])]),
						createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(section.rows, (row) => {
							return openBlock(), createElementBlock("tr", {
								key: row.key,
								"data-test-id": "promotion-preview-blocker-row",
								"data-blocker-key": row.key
							}, [
								createBaseVNode("td", null, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.name) }, [createVNode(unref(N8nIcon_default), {
									icon: row.icon,
									size: "small",
									class: normalizeClass(_ctx.$style.icon)
								}, null, 8, ["icon", "class"]), createVNode(unref(N8nText_default), {
									step: "xs",
									color: "text-dark"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(row.name), 1)]),
									_: 2
								}, 1024)], 2), row.detail ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									tag: "p",
									step: "2xs",
									color: "text-light",
									class: normalizeClass(_ctx.$style.detail)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(row.detail), 1)]),
									_: 2
								}, 1032, ["class"])) : createCommentVNode("", true)]),
								createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
									step: "2xs",
									color: "text-light"
								}, {
									default: withCtx(() => [createVNode(PromotionWorkflowLinks_default, {
										workflows: row.usedBy,
										list: "",
										plain: __props.plainWorkflowNames,
										onInspect: _cache[0] || (_cache[0] = ($event) => emit("inspect", $event))
									}, null, 8, ["workflows", "plain"])]),
									_: 2
								}, 1024)]),
								createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
									step: "xs",
									color: "text-base"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`promotions.preview.blockers.type.${row.type}`)), 1)]),
									_: 2
								}, 1024)]),
								createBaseVNode("td", _hoisted_8, [createVNode(unref(N8nText_default), {
									size: "medium",
									class: normalizeClass([_ctx.$style.status, _ctx.$style[row.status.tone]])
								}, {
									default: withCtx(() => [createVNode(unref(N8nIcon_default), {
										icon: row.status.icon,
										size: "small"
									}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(row.status.label), 1)]),
									_: 2
								}, 1032, ["class"])]),
								createBaseVNode("td", { class: normalizeClass(_ctx.$style.action) }, [row.createLabel ? (openBlock(), createBlock(unref(N8nButton_default), {
									key: 0,
									variant: "outline",
									size: "small",
									class: normalizeClass(_ctx.$style.createAction),
									disabled: isCreateDisabled.value,
									"data-test-id": "promotion-preview-blocker-create",
									onClick: ($event) => create(row.key)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(row.createLabel), 1)]),
									_: 2
								}, 1032, [
									"class",
									"disabled",
									"onClick"
								])) : row.disabledAction ? (openBlock(), createBlock(unref(N8nTooltip_default), {
									key: 1,
									placement: "left",
									"as-child": ""
								}, {
									content: withCtx(() => [createTextVNode(toDisplayString(row.disabledAction.reason), 1)]),
									default: withCtx(() => [createBaseVNode("span", {
										tabindex: "0",
										role: "group",
										class: normalizeClass(_ctx.$style.disabledAction),
										"aria-label": `${row.disabledAction.label}. ${row.disabledAction.reason}`,
										"data-test-id": "promotion-preview-blocker-disabled-action"
									}, [createVNode(unref(N8nButton_default), {
										variant: "outline",
										size: "small",
										disabled: ""
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(row.disabledAction.label), 1)]),
										_: 2
									}, 1024)], 10, _hoisted_9)]),
									_: 2
								}, 1024)) : createCommentVNode("", true)], 2)
							], 8, _hoisted_7);
						}), 128))])
					], 2)], 512), [[vShow, open.value[section.id]]])], 2);
				}), 128)),
				warningCount.value > 0 ? (openBlock(), createElementBlock("section", {
					key: 3,
					class: normalizeClass(_ctx.$style.section)
				}, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(_ctx.$style.sectionHeader),
					"aria-expanded": open.value.warnings,
					onClick: _cache[1] || (_cache[1] = ($event) => open.value.warnings = !open.value.warnings)
				}, [createVNode(unref(N8nIcon_default), {
					icon: open.value.warnings ? "chevron-down" : "chevron-right",
					size: "small"
				}, null, 8, ["icon"]), createVNode(unref(N8nText_default), {
					tag: "h2",
					step: "md"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.blockers.section.warnings", {
						adjustToNumber: warningCount.value,
						interpolate: { count: String(warningCount.value) }
					})), 1)]),
					_: 1
				})], 10, _hoisted_10), withDirectives(createBaseVNode("div", { class: normalizeClass(_ctx.$style.groups) }, [
					unref(bindings).destructiveChanges.value.length > 0 ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.group)
					}, [createVNode(unref(N8nCallout_default), {
						theme: "warning",
						class: normalizeClass(_ctx.$style.callout)
					}, {
						default: withCtx(() => [createVNode(unref(N8nText_default), {
							bold: "",
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.blockers.destructive.title")), 1)]),
							_: 1
						}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("promotions.bindings.destructive.confirmDescription", { adjustToNumber: unref(bindings).destructiveChanges.value.length })), 1)]),
						_: 1
					}, 8, ["class"]), createBaseVNode("table", { class: normalizeClass(_ctx.$style.table) }, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
						createBaseVNode("th", _hoisted_11, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.dataTable")), 1),
						createBaseVNode("th", _hoisted_12, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.usedBy")), 1),
						createBaseVNode("th", _hoisted_13, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.columns")), 1)
					])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(bindings).destructiveChanges.value, (table) => {
						return openBlock(), createElementBlock("tr", { key: table.id }, [
							createBaseVNode("td", null, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.name) }, [createVNode(unref(N8nIcon_default), {
								icon: unref(resourceIcon)("dataTable"),
								size: "small",
								class: normalizeClass(_ctx.$style.icon)
							}, null, 8, ["icon", "class"]), createVNode(unref(N8nText_default), {
								step: "xs",
								color: "text-dark"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(table.name), 1)]),
								_: 2
							}, 1024)], 2)]),
							createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
								step: "2xs",
								color: "text-light"
							}, {
								default: withCtx(() => [createVNode(PromotionWorkflowLinks_default, {
									workflows: usedBy(table.consumers),
									list: "",
									plain: __props.plainWorkflowNames,
									onInspect: _cache[2] || (_cache[2] = ($event) => emit("inspect", $event))
								}, null, 8, ["workflows", "plain"])]),
								_: 2
							}, 1024)]),
							createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
								step: "xs",
								color: "text-base"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(removedColumns(table.changes)), 1)]),
								_: 2
							}, 1024)])
						]);
					}), 128))])], 2)], 2)) : createCommentVNode("", true),
					shadowedVariables.value.length > 0 ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.group)
					}, [createVNode(unref(N8nCallout_default), {
						theme: "info",
						class: normalizeClass(_ctx.$style.callout)
					}, {
						default: withCtx(() => [createVNode(unref(N8nText_default), {
							bold: "",
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.blockers.shadowed.title")), 1)]),
							_: 1
						}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("promotions.preview.blockers.shadowed.description")), 1)]),
						_: 1
					}, 8, ["class"]), createBaseVNode("table", { class: normalizeClass(_ctx.$style.table) }, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th", _hoisted_14, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.variable")), 1), createBaseVNode("th", _hoisted_15, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.usedBy")), 1)])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(shadowedVariables.value, (warning) => {
						return openBlock(), createElementBlock("tr", { key: warning.name }, [createBaseVNode("td", null, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.name) }, [createVNode(unref(N8nIcon_default), {
							icon: unref(resourceIcon)("variable"),
							size: "small",
							class: normalizeClass(_ctx.$style.icon)
						}, null, 8, ["icon", "class"]), createVNode(unref(N8nText_default), {
							step: "xs",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(warning.name), 1)]),
							_: 2
						}, 1024)], 2)]), createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
							step: "2xs",
							color: "text-light"
						}, {
							default: withCtx(() => [createVNode(PromotionWorkflowLinks_default, {
								workflows: usedBy(warning.consumers),
								plain: __props.plainWorkflowNames,
								onInspect: _cache[3] || (_cache[3] = ($event) => emit("inspect", $event))
							}, null, 8, ["workflows", "plain"])]),
							_: 2
						}, 1024)])]);
					}), 128))])], 2)], 2)) : createCommentVNode("", true),
					(openBlock(true), createElementBlock(Fragment, null, renderList(dependencyWarningGroups.value, (group) => {
						return openBlock(), createElementBlock("div", {
							key: group.id,
							class: normalizeClass(_ctx.$style.group)
						}, [createVNode(unref(N8nCallout_default), {
							theme: "warning",
							class: normalizeClass(_ctx.$style.callout)
						}, {
							default: withCtx(() => [createVNode(unref(N8nText_default), {
								bold: "",
								tag: "p"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`${group.text}.title`)), 1)]),
								_: 2
							}, 1024), createTextVNode(" " + toDisplayString(unref(i18n).baseText(`${group.text}.description`)), 1)]),
							_: 2
						}, 1032, ["class"]), createBaseVNode("table", { class: normalizeClass(_ctx.$style.table) }, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							createBaseVNode("th", _hoisted_16, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.name")), 1),
							createBaseVNode("th", _hoisted_17, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.usedBy")), 1),
							createBaseVNode("th", _hoisted_18, toDisplayString(unref(i18n).baseText("promotions.preview.blockers.column.type")), 1)
						])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.rows, (row) => {
							return openBlock(), createElementBlock("tr", {
								key: row.key,
								"data-test-id": "promotion-preview-dependency-warning"
							}, [
								createBaseVNode("td", null, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.name) }, [createVNode(unref(N8nIcon_default), {
									icon: row.icon,
									size: "small",
									class: normalizeClass(_ctx.$style.icon)
								}, null, 8, ["icon", "class"]), createVNode(unref(N8nText_default), {
									step: "xs",
									color: "text-dark"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(row.name), 1)]),
									_: 2
								}, 1024)], 2), row.detail ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									tag: "p",
									step: "2xs",
									color: "text-light",
									class: normalizeClass(_ctx.$style.detail)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(row.detail), 1)]),
									_: 2
								}, 1032, ["class"])) : createCommentVNode("", true)]),
								createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
									step: "2xs",
									color: "text-light"
								}, {
									default: withCtx(() => [createVNode(PromotionWorkflowLinks_default, {
										workflows: row.usedBy,
										list: "",
										plain: __props.plainWorkflowNames,
										onInspect: _cache[4] || (_cache[4] = ($event) => emit("inspect", $event))
									}, null, 8, ["workflows", "plain"])]),
									_: 2
								}, 1024)]),
								createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
									step: "xs",
									color: "text-base"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`promotions.preview.blockers.type.${row.type}`)), 1)]),
									_: 2
								}, 1024)])
							]);
						}), 128))])], 2)], 2);
					}), 128))
				], 2), [[vShow, open.value.warnings]])], 2)) : createCommentVNode("", true),
				unresolvedCount.value > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 4,
					tag: "p",
					step: "xs",
					color: "text-base",
					role: "status",
					"data-test-id": "promotion-preview-blockers-status"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("promotions.preview.blockers.unresolved", {
						adjustToNumber: unresolvedCount.value,
						interpolate: { count: String(unresolvedCount.value) }
					})), 1)]),
					_: 1
				})) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	blockers: "_blockers_1xthp_1",
	section: "_section_1xthp_9",
	sectionHeader: "_sectionHeader_1xthp_15",
	groups: "_groups_1xthp_31",
	group: "_group_1xthp_31",
	table: "_table_1xthp_44",
	callout: "_callout_1xthp_50",
	action: "_action_1xthp_81",
	fixedColumns: "_fixedColumns_1xthp_86",
	nameColumn: "_nameColumn_1xthp_90",
	typeColumn: "_typeColumn_1xthp_94",
	statusColumn: "_statusColumn_1xthp_99",
	actionColumn: "_actionColumn_1xthp_103",
	name: "_name_1xthp_90",
	icon: "_icon_1xthp_113",
	detail: "_detail_1xthp_118",
	status: "_status_1xthp_99",
	description: "_description_1xthp_129",
	neutral: "_neutral_1xthp_133",
	warning: "_warning_1xthp_137",
	success: "_success_1xthp_141",
	disabledAction: "_disabledAction_1xthp_149",
	createAction: "_createAction_1xthp_154"
} }]]);
export { PromotionBlockers_default as t };
