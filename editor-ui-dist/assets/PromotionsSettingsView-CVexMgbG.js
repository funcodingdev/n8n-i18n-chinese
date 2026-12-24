import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Ad as useDebounceFn, Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, Yi as require_isEqual, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, ip as reactive, lf as createTextVNode, lp as shallowRef, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $L as Checkbox_default, $M as PROJECT_ADMIN_ROLE_SLUG, AD as useUsersStore, C as ENVIRONMENTS_PLAN_DOCS_URL, CC as getDebounceTime, CD as useToast, CI as Dialog_default, D as PROMOTIONS_ENVIRONMENT_EDIT_VIEW, E as PROMOTIONS_ENVIRONMENT_ADD_VIEW, FI as N8nUserSelect_default, FL as Item_default, JL as N8nSwitch_default, Jm as useDocumentTitle, LA as supportsPromotionReviews, MD as useSettingsStore, N as PROMOTION_INSTANCE_APPLY_VIEW, NA as promotionDirectionSchema, ND as useRootStore, SL as SettingsLayout_default, Sx as use, T as PROJECT_ACCESS_SETTINGS_ON_ENVIRONMENTS_PAGE, TI as DialogHeader_default, ZL as N8nLink_default, _L as SettingsRowConfigure_default, _v as useLatestFetch, av as useRBACStore, bI as DialogFooter_default, bL as SettingsRow_default, cz as N8nIconButton_default, dD as DEBOUNCE_TIME, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, ig as useRolesStore, jA as UpdatePromotionSettingsDto, jR as N8nActionDropdown_default, kL as PreviewBadge_default, lz as N8nButton_default, mL as SettingsSection_default, mr as getErrorMessage, nO as createPublicProject, nz as N8nTooltip_default, ox as projectContext, px as environmentsSettings, qO as ResponseError, rR as N8nEmptyState_default, sR as Select_default, sz as N8nText_default, tO as addProjectMembers, uz as N8nSpinner_default, vI as Loading_default, vL as SettingsEnableRow_default, wD as VIEWS, wI as DialogTitle_default, xI as DialogBody_default, xL as SettingsPageHeader_default, xz as useI18n, yI as AlertDialog_default, yL as EnterpriseReadinessBadge_default, yR as N8nCallout_default } from "./app-f9PnIkQ4.js";
import { n as usePromotionCheckout, t as usePromotionReviewPolicy } from "./usePromotionReviewPolicy-SoTMUimO.js";
import { l as promotionProviderIcon, o as promotionDirectionIcon, s as promotionEnvironmentBranch } from "./promotionsSettings.utils-oE3_ohpb.js";
import { n as PromotionUnresolvedSummary_default, r as usePromotionUnresolvedSummary, t as PromotionCommitMessageField_default } from "./PromotionCommitMessageField-WXv3cePQ.js";
import { n as promoteSuccessToast } from "./promotionResult-BFamrXct.js";
import { c as fetchMissingPromotionProjects, d as fetchPromotionEnvironment, f as fetchPromotionEnvironments, g as promotePackage, l as fetchPromoteCheck } from "./promotionsSettings.api-CqaC4r-g.js";
import { r as promoteGroupStatus } from "./promotionDependencyStatus-Br3MDbkv.js";
import { a as resourceIcon } from "./promotionPreview.tree-Uj7y_Xvt.js";
import { d as updatePromotionSettings, l as getPromotionSettings } from "./promotions.api-oawEGcFy.js";
import { t as usePromotionEnvironmentRemoval } from "./usePromotionEnvironmentRemoval-VBCLz_Zh.js";
import { t as isProjectEnvironmentsAvailable } from "./promotionProjectEnvironments-CQikoytP.js";
// ../../modules/promotions/frontend/src/components/PromotionMissingDependencyList.vue?vue&type=script&setup=true&lang.ts
var import_isEqual = /* @__PURE__ */ __toESM(require_isEqual(), 1);
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
/**
* What an instance Promote leaves unresolved, as a short list for its dialog. A row shows the
* name, the type and the workflows that use the dependency. It shows no owner and no project.
* That dialog has no Issues tab, so a row also shows the status of the Issues tab for its group.
*/
var NAMED_WORKFLOWS = 2;
var PromotionMissingDependencyList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionMissingDependencyList",
	props: { dependencies: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const statusLabel = (key) => i18n.baseText(`promotions.preview.blockers.status.${key}`);
		const statuses = computed(() => props.dependencies.map((dependency) => {
			if (!("group" in dependency)) return void 0;
			const status = promoteGroupStatus(dependency.group);
			if (!status) return void 0;
			const keys = status.key === "personal" && !dependency.accessible ? [status.key, "outside"] : [status.key];
			return {
				...status,
				label: keys.map(statusLabel).join(" · ")
			};
		}));
		const rowKey = (dependency) => [
			dependency.kind,
			dependency.id ?? dependency.name,
			"reason" in dependency ? dependency.reason : dependency.code,
			"condition" in dependency ? dependency.condition ?? "" : ""
		].join(":");
		/** A row names this many workflows. It counts the others. */
		function summary({ kind, consumers }) {
			const type = i18n.baseText(`promotions.preview.blockers.type.${kind}`);
			const usedBy = consumers.flatMap(({ workflows }) => workflows.map(({ name }) => name));
			const names = usedBy.slice(0, NAMED_WORKFLOWS).join(", ");
			const more = usedBy.length - NAMED_WORKFLOWS;
			return more > 0 ? i18n.baseText("promotions.missingDependencies.usedByMore", { interpolate: {
				type,
				names,
				count: String(more)
			} }) : i18n.baseText("promotions.missingDependencies.usedBy", { interpolate: {
				type,
				names
			} });
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("ul", {
				class: normalizeClass(_ctx.$style.list),
				"data-test-id": "promotion-missing-dependency-list"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.dependencies, (dependency, index) => {
				return openBlock(), createElementBlock("li", {
					key: rowKey(dependency),
					class: normalizeClass(_ctx.$style.row),
					"data-test-id": "promotion-missing-dependency"
				}, [
					createVNode(unref(N8nIcon_default), {
						icon: unref(resourceIcon)(dependency.kind),
						size: "small",
						class: normalizeClass(_ctx.$style.icon)
					}, null, 8, ["icon", "class"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.text) }, [createVNode(unref(N8nText_default), {
						step: "xs",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(dependency.name), 1)]),
						_: 2
					}, 1024), createVNode(unref(N8nText_default), {
						step: "2xs",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(summary(dependency)), 1)]),
						_: 2
					}, 1024)], 2),
					statuses.value[index] ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						step: "2xs",
						class: normalizeClass([_ctx.$style.status, _ctx.$style[statuses.value[index].tone]]),
						"data-test-id": "promotion-missing-dependency-status"
					}, {
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: statuses.value[index].icon,
							size: "small"
						}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(statuses.value[index].label), 1)]),
						_: 2
					}, 1032, ["class"])) : createCommentVNode("", true)
				], 2);
			}), 128))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	list: "_list_1v7uk_1",
	row: "_row_1v7uk_11",
	icon: "_icon_1v7uk_21",
	text: "_text_1v7uk_27",
	status: "_status_1v7uk_33",
	neutral: "_neutral_1v7uk_43",
	warning: "_warning_1v7uk_47"
} }]]);
// ../../modules/promotions/frontend/src/components/PromoteInstanceDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$3 = {
	key: 1,
	role: "status"
};
var PromoteInstanceDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromoteInstanceDialog",
	props: {
		open: { type: Boolean },
		environmentId: {},
		environmentName: {},
		createBranchOnPromotion: { type: Boolean },
		providerType: {}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const { isAlwaysRequired, isReviewsOff, isProjectEnvironmentsOn } = usePromotionReviewPolicy();
		const commitMessage = ref("");
		const isSubmitting = ref(false);
		const messageField = useTemplateRef("messageField");
		/** A Promote that found unconfirmed dependencies reports the lists, but no revision. */
		const check = ref(null);
		const isChecking = ref(false);
		const listChanged = ref(false);
		let generation = 0;
		/** Reads the check again. Without an answer, the dialog shows `fallback`. */
		async function loadCheck(fallback = null) {
			const current = ++generation;
			isChecking.value = true;
			let loaded = fallback;
			try {
				loaded = await fetchPromoteCheck(rootStore.publicApiContext, props.environmentId);
			} catch {}
			if (current !== generation) return;
			check.value = loaded;
			isChecking.value = false;
		}
		watch(() => props.open, async (open) => {
			if (!open) return;
			listChanged.value = false;
			await loadCheck();
		}, { immediate: true });
		const reviewed = computed(() => isChecking.value ? null : check.value);
		const unresolved = computed(() => reviewed.value?.missingDependencies ?? []);
		const warnings = computed(() => reviewed.value?.warnings ?? []);
		const { lead, rows } = usePromotionUnresolvedSummary(() => unresolved.value, "promote");
		const dialogTitle = computed(() => i18n.baseText("settings.promotions.promote.dialog.title", { interpolate: { environment: props.environmentName } }));
		const createsBranch = computed(() => {
			if (isReviewsOff.value === true) return false;
			if (!props.createBranchOnPromotion && !supportsPromotionReviews(props.providerType)) return false;
			if (isReviewsOff.value === void 0) return void 0;
			return props.createBranchOnPromotion || isAlwaysRequired.value;
		});
		const bodyText = computed(() => {
			if (createsBranch.value === void 0) return i18n.baseText("settings.promotions.promote.dialog.body.remote", { interpolate: { environment: props.environmentName } });
			if (props.providerType === "gitlab" && createsBranch.value) return i18n.baseText("settings.promotions.promote.dialog.body.mergeRequest", { interpolate: { environment: props.environmentName } });
			return createsBranch.value ? i18n.baseText("settings.promotions.promote.dialog.body.newBranch", { interpolate: { environment: props.environmentName } }) : i18n.baseText("settings.promotions.promote.dialog.body.toBranch", { interpolate: { environment: props.environmentName } });
		});
		const introText = computed(() => {
			const parts = unresolved.value.length === 0 ? [bodyText.value] : [];
			if (isProjectEnvironmentsOn.value === true) parts.push(i18n.baseText("settings.promotions.promote.dialog.body.ownEnvironments"));
			return parts.join(" ");
		});
		const ariaDescription = computed(() => unresolved.value.length > 0 ? `${bodyText.value} ${lead.value}` : bodyText.value);
		function close() {
			emit("update:open", false);
		}
		function onOpenChange(value) {
			if (value || isSubmitting.value) return;
			close();
		}
		function onOpenAutoFocus(event) {
			event.preventDefault();
			nextTick(() => messageField.value?.focus());
		}
		/**
		* The confirmation of the list that the dialog shows, with the revision of its check. `null` when
		* the dialog now shows a different list. The user must see that list first.
		*/
		async function confirmShownList() {
			const shown = unresolved.value;
			if (shown.length === 0) return {};
			let revision = reviewed.value?.revision;
			if (!revision) {
				const current = ++generation;
				const loaded = await fetchPromoteCheck(rootStore.publicApiContext, props.environmentId);
				if (current !== generation) return null;
				check.value = loaded;
				if (!(0, import_isEqual.default)(loaded.missingDependencies, shown)) return null;
				revision = loaded.revision;
			}
			return {
				confirmMissingDependencies: true,
				expectedPreviewRevision: revision
			};
		}
		async function submit() {
			if (isSubmitting.value) return;
			const message = commitMessage.value.trim();
			isSubmitting.value = true;
			try {
				const confirmation = await confirmShownList();
				if (!confirmation) return;
				const answer = await promotePackage(rootStore.publicApiContext, props.environmentId, {
					...message && { commitMessage: message },
					...confirmation
				});
				if (answer.status === "promoted") {
					close();
					toast.showMessage(promoteSuccessToast(i18n, answer, i18n.baseText("settings.promotions.promote.dialog.result.title"), props.environmentName));
					return;
				}
				listChanged.value = true;
				await loadCheck(answer.status === "missing-dependencies" ? {
					missingDependencies: answer.missingDependencies,
					warnings: answer.dependencyWarnings
				} : null);
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.promotions.promote.toast.error"));
			} finally {
				isSubmitting.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: "medium",
				"aria-description": ariaDescription.value,
				"data-test-id": "promote-instance-dialog",
				onOpenAutoFocus,
				"onUpdate:open": onOpenChange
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
							id: "promote-instance-form",
							class: normalizeClass(_ctx.$style.body),
							onSubmit: withModifiers(submit, ["prevent"])
						}, [
							introText.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								color: "text-base"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(introText.value), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							isChecking.value || listChanged.value || unresolved.value.length + warnings.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_1$3, [isChecking.value ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: normalizeClass(_ctx.$style.checking),
								"data-test-id": "promote-check-loading"
							}, [createVNode(unref(N8nSpinner_default), {
								type: "dots",
								size: "small"
							}), createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.promote.dialog.missing.checking")), 1)]),
								_: 1
							})], 2)) : (openBlock(), createElementBlock("div", {
								key: 1,
								class: normalizeClass(_ctx.$style.missing),
								"data-test-id": "promote-missing-dependencies"
							}, [
								listChanged.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "warning",
									slim: "",
									"data-test-id": "promote-missing-changed"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.promote.dialog.missing.changed")), 1)]),
									_: 1
								})) : createCommentVNode("", true),
								unresolved.value.length > 0 ? (openBlock(), createBlock(PromotionUnresolvedSummary_default, {
									key: 1,
									lead: unref(lead),
									rows: unref(rows)
								}, null, 8, ["lead", "rows"])) : createCommentVNode("", true),
								warnings.value.length > 0 ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [createVNode(unref(N8nText_default), { color: "text-base" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.promote.dialog.missing.warnings")), 1)]),
									_: 1
								}), createVNode(PromotionMissingDependencyList_default, { dependencies: warnings.value }, null, 8, ["dependencies"])], 64)) : createCommentVNode("", true)
							], 2))])) : createCommentVNode("", true),
							createVNode(PromotionCommitMessageField_default, {
								ref_key: "messageField",
								ref: messageField,
								modelValue: commitMessage.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => commitMessage.value = $event),
								disabled: isSubmitting.value
							}, null, 8, ["modelValue", "disabled"])
						], 34)]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							type: "button",
							variant: "outline",
							disabled: isSubmitting.value,
							"data-test-id": "promote-cancel-button",
							onClick: close
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
							type: "submit",
							form: "promote-instance-form",
							disabled: isSubmitting.value,
							loading: isSubmitting.value,
							"data-test-id": "promote-confirm-button"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.promote.dialog.confirm")), 1)]),
							_: 1
						}, 8, ["disabled", "loading"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open", "aria-description"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_bpp7u_1",
	checking: "_checking_bpp7u_7",
	missing: "_missing_bpp7u_14"
} }]]);
// ../../modules/promotions/frontend/src/components/PromotionMissingProjectsDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$2 = { scope: "col" };
var _hoisted_2$1 = {
	key: 0,
	scope: "col"
};
var _hoisted_3 = ["data-test-id"];
var _hoisted_4 = { key: 0 };
var PromotionMissingProjectsDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionMissingProjectsDialog",
	props: {
		open: { type: Boolean },
		environmentName: {},
		projects: {}
	},
	emits: ["update:open", "changed"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const projectContext$1 = use(projectContext);
		const rolesStore = useRolesStore();
		const usersStore = useUsersStore();
		const { next: nextSearch } = useLatestFetch();
		const selected = reactive(/* @__PURE__ */ new Set());
		const states = reactive(/* @__PURE__ */ new Map());
		/** The user picked as project admin, by project ID. */
		const admins = reactive(/* @__PURE__ */ new Map());
		const isSubmitting = ref(false);
		const searchResults = ref([]);
		const isLoadingUsers = ref(false);
		const description = computed(() => i18n.baseText("settings.promotions.missingProjects.dialog.description", { interpolate: { environment: props.environmentName } }));
		const canAssignAdmin = computed(() => rolesStore.processedProjectRoles.some(({ slug, licensed }) => slug === "project:admin" && licensed));
		const userOptions = computed(() => {
			const picked = [...admins.values()].flatMap((id) => usersStore.usersById[id] ?? []);
			return [...new Map([...picked, ...searchResults.value].map((user) => [user.id, user])).values()];
		});
		const isDone = (id) => {
			const status = states.get(id)?.status;
			return status === "created" || status === "already-exists";
		};
		const hasProject = (id) => {
			const status = states.get(id)?.status;
			return status === "created" || status === "already-exists" || status === "admin-failed";
		};
		const isFailed = (id) => {
			const status = states.get(id)?.status;
			return status === "failed" || status === "admin-failed";
		};
		const statusLine = (id) => {
			const state = states.get(id);
			switch (state?.status) {
				case "created": return {
					color: "success",
					text: i18n.baseText("settings.promotions.missingProjects.status.created")
				};
				case "already-exists": return {
					color: "text-light",
					text: i18n.baseText("settings.promotions.missingProjects.status.alreadyExists")
				};
				case "admin-failed": return {
					color: "danger",
					text: i18n.baseText("settings.promotions.missingProjects.status.adminFailed", { interpolate: { error: state.message } })
				};
				case "failed": return {
					color: "danger",
					text: state.message
				};
				default: return;
			}
		};
		const selectable = computed(() => props.projects.filter(({ id }) => !isDone(id)));
		const allState = computed(() => {
			if (selected.size === 0) return "unchecked";
			return selected.size === selectable.value.length ? "checked" : "indeterminate";
		});
		const isRetry = computed(() => selected.size > 0 && [...selected].every(isFailed));
		const submitLabel = computed(() => {
			if (selected.size === 0) return i18n.baseText("settings.promotions.missingProjects.button");
			return i18n.baseText(isRetry.value ? "settings.promotions.missingProjects.dialog.retry" : "settings.promotions.missingProjects.button.count", {
				adjustToNumber: selected.size,
				interpolate: { count: String(selected.size) }
			});
		});
		function toggle(id) {
			if (selected.has(id)) selected.delete(id);
			else selected.add(id);
		}
		function toggleAll() {
			if (allState.value === "checked") selected.clear();
			else for (const { id } of selectable.value) selected.add(id);
		}
		function setAdmin(projectId, userId) {
			if (userId) {
				admins.set(projectId, userId);
				selected.add(projectId);
			} else admins.delete(projectId);
		}
		async function searchUsers(query) {
			const isLatest = nextSearch();
			isLoadingUsers.value = true;
			try {
				const fullText = query.trim();
				const users = await usersStore.fetchUsers({ filter: fullText ? { fullText } : void 0 });
				if (isLatest()) searchResults.value = users;
			} catch (error) {
				if (isLatest()) toast.showError(error, i18n.baseText("settings.promotions.missingProjects.dialog.usersError"));
			} finally {
				if (isLatest()) isLoadingUsers.value = false;
			}
		}
		const debouncedSearchUsers = useDebounceFn(searchUsers, getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH));
		onMounted(async () => {
			if (canAssignAdmin.value) await searchUsers("");
		});
		function close() {
			emit("update:open", false);
			if ([...states.keys()].some(hasProject)) emit("changed");
		}
		function onOpenChange(value) {
			if (value || isSubmitting.value) return;
			close();
		}
		async function create(project) {
			try {
				await createPublicProject(rootStore.publicApiContext, project);
				return { status: "created" };
			} catch (error) {
				if (error instanceof ResponseError && error.httpStatusCode === 409) return { status: "already-exists" };
				return {
					status: "failed",
					message: getErrorMessage(error)
				};
			}
		}
		async function assignAdmin(projectId) {
			const userId = admins.get(projectId);
			if (!userId) return { status: "created" };
			try {
				await addProjectMembers(rootStore.restApiContext, projectId, [{
					userId,
					role: PROJECT_ADMIN_ROLE_SLUG
				}]);
				return { status: "created" };
			} catch (error) {
				return {
					status: "admin-failed",
					message: getErrorMessage(error)
				};
			}
		}
		async function refreshProjects() {
			try {
				await Promise.all([projectContext$1.getMyProjects(), projectContext$1.getProjectsCount()]);
			} catch {}
		}
		async function submit() {
			if (isSubmitting.value || selected.size === 0) return;
			isSubmitting.value = true;
			let created = 0;
			for (const project of props.projects.filter(({ id }) => selected.has(id))) {
				const isNew = states.get(project.id)?.status !== "admin-failed";
				states.set(project.id, { status: "creating" });
				let state = { status: "created" };
				if (isNew) {
					state = await create(project);
					if (state.status === "created") created++;
				}
				if (state.status === "created") state = await assignAdmin(project.id);
				states.set(project.id, state);
				if (isDone(project.id)) selected.delete(project.id);
			}
			isSubmitting.value = false;
			if (created) await refreshProjects();
			if ([...states.keys()].some(isFailed)) return;
			if (created) toast.showMessage({
				title: i18n.baseText("settings.promotions.missingProjects.toast.created", {
					adjustToNumber: created,
					interpolate: { count: String(created) }
				}),
				type: "success"
			});
			close();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: "xlarge",
				"aria-description": description.value,
				"data-test-id": "promotion-missing-projects-dialog",
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.missingProjects.dialog.title")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("form", {
							id: "promotion-missing-projects-form",
							class: normalizeClass(_ctx.$style.form),
							onSubmit: withModifiers(submit, ["prevent"])
						}, [createVNode(unref(N8nText_default), { color: "text-base" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(description.value), 1)]),
							_: 1
						}), createBaseVNode("table", { class: normalizeClass(_ctx.$style.table) }, [
							createBaseVNode("colgroup", null, [
								_cache[0] || (_cache[0] = createBaseVNode("col", null, null, -1)),
								_cache[1] || (_cache[1] = createBaseVNode("col", null, null, -1)),
								canAssignAdmin.value ? (openBlock(), createElementBlock("col", {
									key: 0,
									class: normalizeClass(_ctx.$style.adminColumn)
								}, null, 2)) : createCommentVNode("", true)
							]),
							createBaseVNode("thead", null, [createBaseVNode("tr", null, [
								createBaseVNode("th", null, [createVNode(unref(Checkbox_default), {
									"model-value": allState.value === "checked",
									indeterminate: allState.value === "indeterminate",
									disabled: isSubmitting.value || selectable.value.length === 0,
									"aria-label": unref(i18n).baseText("settings.promotions.missingProjects.dialog.selectAll"),
									"data-test-id": "promotion-missing-projects-select-all",
									"onUpdate:modelValue": toggleAll
								}, null, 8, [
									"model-value",
									"indeterminate",
									"disabled",
									"aria-label"
								])]),
								createBaseVNode("th", _hoisted_1$2, toDisplayString(unref(i18n).baseText("settings.promotions.missingProjects.dialog.project")), 1),
								canAssignAdmin.value ? (openBlock(), createElementBlock("th", _hoisted_2$1, toDisplayString(unref(i18n).baseText("settings.promotions.missingProjects.dialog.admin")), 1)) : createCommentVNode("", true)
							])]),
							createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.projects, (project) => {
								return openBlock(), createElementBlock("tr", {
									key: project.id,
									"data-test-id": `promotion-missing-project-${project.id}`
								}, [
									createBaseVNode("td", null, [!isDone(project.id) ? (openBlock(), createBlock(unref(Checkbox_default), {
										key: 0,
										"model-value": selected.has(project.id),
										disabled: isSubmitting.value,
										"aria-label": project.name,
										"onUpdate:modelValue": ($event) => toggle(project.id)
									}, null, 8, [
										"model-value",
										"disabled",
										"aria-label",
										"onUpdate:modelValue"
									])) : createCommentVNode("", true)]),
									createBaseVNode("td", null, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.project) }, [hasProject(project.id) ? (openBlock(), createBlock(unref(N8nLink_default), {
										key: 0,
										to: {
											name: unref(VIEWS).PROJECTS_WORKFLOWS,
											params: { projectId: project.id }
										}
									}, {
										default: withCtx(() => [createVNode(unref(N8nText_default), { bold: "" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(project.name), 1)]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1032, ["to"])) : (openBlock(), createBlock(unref(N8nText_default), {
										key: 1,
										bold: "",
										color: "text-dark"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(project.name), 1)]),
										_: 2
									}, 1024)), states.get(project.id)?.status === "creating" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
										key: 2,
										type: "dots",
										size: "small"
									})) : createCommentVNode("", true)], 2), statusLine(project.id) ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 0,
										class: normalizeClass(_ctx.$style.status),
										size: "small",
										color: statusLine(project.id)?.color,
										"data-test-id": "promotion-missing-project-status"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(statusLine(project.id)?.text), 1)]),
										_: 2
									}, 1032, ["class", "color"])) : createCommentVNode("", true)]),
									canAssignAdmin.value ? (openBlock(), createElementBlock("td", _hoisted_4, [createVNode(unref(N8nUserSelect_default), {
										"model-value": admins.get(project.id) ?? "",
										users: userOptions.value,
										"current-user-id": unref(usersStore).currentUser?.id,
										placeholder: unref(i18n).baseText("settings.promotions.missingProjects.dialog.adminPlaceholder"),
										disabled: isSubmitting.value || isDone(project.id),
										loading: isLoadingUsers.value,
										"remote-method": unref(debouncedSearchUsers),
										teleported: false,
										"aria-label": unref(i18n).baseText("settings.promotions.missingProjects.dialog.adminLabel", { interpolate: { project: project.name } }),
										size: "medium",
										remote: "",
										"show-avatar": "",
										clearable: "",
										"data-test-id": "promotion-missing-project-admin",
										"onUpdate:modelValue": (userId) => setAdmin(project.id, userId)
									}, null, 8, [
										"model-value",
										"users",
										"current-user-id",
										"placeholder",
										"disabled",
										"loading",
										"remote-method",
										"aria-label",
										"onUpdate:modelValue"
									])])) : createCommentVNode("", true)
								], 8, _hoisted_3);
							}), 128))])
						], 2)], 34)]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							type: "button",
							variant: "outline",
							disabled: isSubmitting.value,
							"data-test-id": "promotion-missing-projects-cancel",
							onClick: close
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
							type: "submit",
							form: "promotion-missing-projects-form",
							loading: isSubmitting.value,
							disabled: selected.size === 0,
							"data-test-id": "promotion-missing-projects-create"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(submitLabel.value), 1)]),
							_: 1
						}, 8, ["loading", "disabled"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open", "aria-description"]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_mwkvu_1",
	table: "_table_mwkvu_7",
	adminColumn: "_adminColumn_mwkvu_36",
	project: "_project_mwkvu_40",
	status: "_status_mwkvu_46"
} }]]);
// ../../modules/promotions/frontend/src/components/PromotionMissingProjectsButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PromotionMissingProjectsButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionMissingProjectsButton",
	props: {
		environmentId: {},
		environmentName: {},
		busy: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const rbacStore = useRBACStore();
		const { next: nextLoad } = useLatestFetch();
		const projects = shallowRef();
		const loadError = ref();
		const dialogOpen = ref(false);
		const count = computed(() => projects.value?.length ?? 0);
		const tooltip = computed(() => {
			const interpolate = {
				environment: props.environmentName,
				count: String(count.value)
			};
			if (loadError.value !== void 0) return i18n.baseText("settings.promotions.missingProjects.tooltip.error", { interpolate: {
				...interpolate,
				error: loadError.value
			} });
			if (projects.value === void 0) return void 0;
			return count.value ? i18n.baseText("settings.promotions.missingProjects.tooltip.missing", {
				adjustToNumber: count.value,
				interpolate
			}) : i18n.baseText("settings.promotions.missingProjects.tooltip.none", { interpolate });
		});
		async function load() {
			const isLatestLoad = nextLoad();
			projects.value = void 0;
			loadError.value = void 0;
			try {
				const { data } = await fetchMissingPromotionProjects(rootStore.publicApiContext, props.environmentId);
				if (isLatestLoad()) projects.value = data;
			} catch (error) {
				if (isLatestLoad()) loadError.value = getErrorMessage(error);
			}
		}
		watch(() => props.environmentId, load, { immediate: true });
		async function onClick() {
			if (loadError.value !== void 0) await load();
			if (count.value) dialogOpen.value = true;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.root) }, [createVNode(unref(N8nTooltip_default), {
				content: tooltip.value,
				disabled: !tooltip.value,
				"show-after": unref(500)
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "small",
					disabled: __props.busy || !count.value && loadError.value === void 0 || !unref(rbacStore).hasScope("project:create"),
					"data-test-id": "promotion-missing-projects-button",
					onClick
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(count.value ? unref(i18n).baseText("settings.promotions.missingProjects.button.count", {
						adjustToNumber: count.value,
						interpolate: { count: String(count.value) }
					}) : unref(i18n).baseText("settings.promotions.missingProjects.button")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				_: 1
			}, 8, [
				"content",
				"disabled",
				"show-after"
			]), dialogOpen.value && projects.value ? (openBlock(), createBlock(PromotionMissingProjectsDialog_default, {
				key: 0,
				open: dialogOpen.value,
				"environment-name": __props.environmentName,
				projects: projects.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => dialogOpen.value = $event),
				onChanged: load
			}, null, 8, [
				"open",
				"environment-name",
				"projects"
			])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": { root: "_root_17li2_1" } }]]);
// ../../modules/promotions/frontend/src/components/PromotionEnvironmentCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = { "data-test-id": "promotion-environment-menu" };
var PromotionEnvironmentCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionEnvironmentCard",
	props: {
		environment: {},
		busy: {},
		connectError: {},
		canConnect: { type: Boolean }
	},
	emits: [
		"connect",
		"edit",
		"remove"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const { permissions } = usePromotionCheckout();
		const dialogOpen = ref(false);
		const branch = computed(() => promotionEnvironmentBranch(props.environment));
		const canRun = computed(() => props.environment.direction === "apply" ? !!permissions.value.apply : !!permissions.value.promote);
		const actions = computed(() => [
			{
				label: i18n.baseText("generic.edit"),
				id: "edit"
			},
			...props.canConnect ? [{
				label: i18n.baseText("settings.promotions.environment.testConnection"),
				id: "connect"
			}] : [],
			{
				label: i18n.baseText("settings.promotions.environment.remove"),
				id: "remove",
				variant: "destructive",
				divided: true
			}
		]);
		async function run() {
			if (props.environment.direction === "apply") {
				await router.push({ name: PROMOTION_INSTANCE_APPLY_VIEW });
				return;
			}
			dialogOpen.value = true;
		}
		function onAction(action) {
			if (action === "edit") emit("edit");
			else if (action === "connect") emit("connect");
			else emit("remove");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.card) }, [
				createVNode(unref(Item_default), null, {
					content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, [createVNode(unref(N8nIcon_default), {
						icon: unref(promotionDirectionIcon)[__props.environment.direction],
						color: "text-dark",
						size: "small"
					}, null, 8, ["icon"]), createVNode(unref(N8nText_default), {
						bold: "",
						step: "sm",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.promotions.environments.${__props.environment.direction}.title`)), 1)]),
						_: 1
					})], 2)]),
					actions: withCtx(() => [createBaseVNode("span", _hoisted_1$1, [createVNode(unref(N8nActionDropdown_default), {
						items: actions.value,
						disabled: !!__props.busy,
						placement: "bottom-end",
						onSelect: onAction
					}, {
						activator: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							variant: "ghost",
							icon: "ellipsis",
							size: "small",
							disabled: !!__props.busy,
							"aria-label": unref(i18n).baseText("settings.promotions.environment.menu")
						}, null, 8, ["disabled", "aria-label"])]),
						_: 1
					}, 8, ["items", "disabled"])])]),
					_: 1
				}),
				createVNode(unref(Item_default), null, {
					content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.details) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.providerIcon) }, [createVNode(unref(N8nIcon_default), {
						icon: unref(promotionProviderIcon)[__props.environment.provider.type],
						color: "text-dark",
						size: "xlarge"
					}, null, 8, ["icon"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.description) }, [
						createVNode(unref(N8nText_default), {
							bold: "",
							step: "sm",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.environment.name), 1)]),
							_: 1
						}),
						createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.remote),
							step: "sm",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.environment.remoteSummary", { interpolate: {
								type: unref(i18n).baseText(`settings.promotions.providers.type.${__props.environment.provider.type}`),
								remoteUrl: __props.environment.remote.remoteUrl,
								branch: branch.value
							} })), 1)]),
							_: 1
						}, 8, ["class"]),
						__props.busy === "connect" ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							role: "status",
							class: normalizeClass(_ctx.$style.connectState),
							step: "sm",
							color: "text-light",
							"data-test-id": "promotion-environment-connecting"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.environment.testingConnection")), 1)]),
							_: 1
						}, 8, ["class"])) : __props.connectError ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							role: "alert",
							class: normalizeClass(_ctx.$style.connectState),
							step: "sm",
							color: "danger",
							"data-test-id": "promotion-environment-connect-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.connectError), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 2)], 2)]),
					_: 1
				}),
				createVNode(unref(Item_default), { class: normalizeClass(_ctx.$style.actionsRow) }, {
					actions: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [
						__props.connectError && __props.canConnect ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "outline",
							size: "small",
							loading: __props.busy === "connect",
							disabled: __props.busy === "remove",
							"data-test-id": "promotion-environment-retry",
							onClick: _cache[0] || (_cache[0] = ($event) => emit("connect"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
							_: 1
						}, 8, ["loading", "disabled"])) : createCommentVNode("", true),
						__props.environment.direction === "apply" ? (openBlock(), createBlock(PromotionMissingProjectsButton_default, {
							key: 1,
							"environment-id": __props.environment.id,
							"environment-name": __props.environment.name,
							busy: !!__props.busy
						}, null, 8, [
							"environment-id",
							"environment-name",
							"busy"
						])) : createCommentVNode("", true),
						canRun.value ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 2,
							size: "small",
							disabled: !!__props.busy,
							"data-test-id": `${__props.environment.direction}-instance-button`,
							onClick: run
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.promotions.${__props.environment.direction}.button`)), 1)]),
							_: 1
						}, 8, ["disabled", "data-test-id"])) : createCommentVNode("", true)
					], 2)]),
					_: 1
				}, 8, ["class"]),
				dialogOpen.value && __props.environment.direction === "promote" ? (openBlock(), createBlock(PromoteInstanceDialog_default, {
					key: 0,
					open: dialogOpen.value,
					"environment-id": __props.environment.id,
					"environment-name": __props.environment.name,
					"create-branch-on-promotion": __props.environment.settings.createBranchOnPromotion,
					"provider-type": __props.environment.provider.type,
					"onUpdate:open": _cache[1] || (_cache[1] = ($event) => dialogOpen.value = $event)
				}, null, 8, [
					"open",
					"environment-id",
					"environment-name",
					"create-branch-on-promotion",
					"provider-type"
				])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_1qtsp_1",
	heading: "_heading_1qtsp_6",
	details: "_details_1qtsp_12",
	providerIcon: "_providerIcon_1qtsp_19",
	description: "_description_1qtsp_29",
	remote: "_remote_1qtsp_35",
	connectState: "_connectState_1qtsp_39",
	actionsRow: "_actionsRow_1qtsp_43",
	actions: "_actions_1qtsp_43"
} }]]);
// ../../modules/promotions/frontend/src/components/PromotionProjectEnvironmentsRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/promotions/frontend/src/components/PromotionProjectEnvironmentsRow.vue
var PromotionProjectEnvironmentsRow_default = /* @__PURE__ */ defineComponent({
	__name: "PromotionProjectEnvironmentsRow",
	props: {
		"enabled": {
			type: Boolean,
			default: false
		},
		"enabledModifiers": {}
	},
	emits: ["update:enabled"],
	setup(__props) {
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const enabled = useModel(__props, "enabled");
		const busy = ref(true);
		onMounted(async () => {
			try {
				enabled.value = (await getPromotionSettings(rootStore.publicApiContext)).projectEnvironments;
				busy.value = false;
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.promotions.projectEnvironments.toast.error.load"), { message: i18n.baseText("settings.promotions.projectEnvironments.toast.error.description") });
			}
		});
		async function save(value) {
			busy.value = true;
			try {
				enabled.value = (await updatePromotionSettings(rootStore.publicApiContext, { projectEnvironments: value })).projectEnvironments;
				toast.showMessage({
					title: i18n.baseText("settings.promotions.projectAccess.toast.saved"),
					type: "success"
				});
			} catch (error) {
				enabled.value = await getPromotionSettings(rootStore.publicApiContext).then((settings) => settings.projectEnvironments).catch(() => enabled.value);
				if (error instanceof ResponseError && error.httpStatusCode === 409) {
					toast.showMessage({
						title: i18n.baseText("settings.promotions.projectEnvironments.toast.error.disable"),
						type: "error",
						duration: 0
					});
					return;
				}
				toast.showError(error, i18n.baseText("settings.promotions.projectEnvironments.toast.error.save"), { message: i18n.baseText("settings.promotions.projectEnvironments.toast.error.description") });
			} finally {
				busy.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsEnableRow_default), {
				title: unref(i18n).baseText("settings.promotions.projectEnvironments.title"),
				description: unref(i18n).baseText("settings.promotions.projectEnvironments.description"),
				enabled: enabled.value,
				disabled: busy.value,
				"switch-test-id": "promotion-project-environments-switch",
				"onUpdate:enabled": save
			}, null, 8, [
				"title",
				"description",
				"enabled",
				"disabled"
			]);
		};
	}
});
// ../../modules/promotions/frontend/src/components/PromotionReviewsSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PromotionReviewsSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionReviewsSection",
	setup(__props) {
		const i18n = useI18n();
		const { showToast, showError } = useToast();
		const rootStore = useRootStore();
		const values = ref();
		const isSaving = ref(false);
		const showDisableDialog = ref(false);
		const hasGenericGitPromote = ref(false);
		const disabled = computed(() => !values.value || isSaving.value);
		const enabled = computed(() => values.value?.reviewsEnabled === true);
		const requireApprovalOptions = computed(() => [{
			value: "whenConfigured",
			label: i18n.baseText("settings.promotions.reviews.requireApproval.option.whenConfigured"),
			icon: {
				type: "icon",
				value: "lock-unlocked"
			}
		}, {
			value: "alwaysRequired",
			label: i18n.baseText("settings.promotions.reviews.requireApproval.option.alwaysRequired"),
			icon: {
				type: "icon",
				value: "lock"
			}
		}]);
		onMounted(async () => {
			fetchPromotionEnvironments(rootStore.publicApiContext, { direction: "promote" }).then((environments) => {
				hasGenericGitPromote.value = environments.some((environment) => environment.provider.type === "git");
			}).catch(() => {});
			try {
				values.value = await getPromotionSettings(rootStore.publicApiContext);
			} catch (error) {
				showError(error, i18n.baseText("settings.promotions.reviews.loadError"));
			}
		});
		async function persist(change, successTitle) {
			if (!values.value) return;
			const previous = values.value;
			values.value = {
				...previous,
				...change
			};
			isSaving.value = true;
			try {
				values.value = await updatePromotionSettings(rootStore.publicApiContext, change);
				showToast({
					type: "success",
					title: successTitle,
					message: ""
				});
			} catch (error) {
				values.value = await getPromotionSettings(rootStore.publicApiContext).catch(() => previous);
				showError(error, i18n.baseText("settings.promotions.reviews.error"));
			} finally {
				isSaving.value = false;
			}
		}
		function onToggle(value) {
			if (!value) {
				showDisableDialog.value = true;
				return;
			}
			persist({ reviewsEnabled: true }, i18n.baseText("settings.promotions.reviews.success.enabled"));
		}
		function confirmDisable() {
			showDisableDialog.value = false;
			persist({ reviewsEnabled: false }, i18n.baseText("settings.promotions.reviews.success.disabled"));
		}
		function onRequireApproval(selected) {
			if (selected !== "whenConfigured" && selected !== "alwaysRequired") return;
			if (selected === values.value?.requireApproval) return;
			persist({ requireApproval: selected }, i18n.baseText("settings.promotions.reviews.requireApproval.success"));
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createVNode(unref(SettingsRowGroup_default), null, {
				default: withCtx(() => [createVNode(unref(SettingsRow_default), null, {
					info: withCtx(() => [
						createVNode(unref(N8nText_default), { bold: true }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.reviews.enable.title")) + " ", 1), createVNode(unref(PreviewBadge_default), {
								class: "ml-4xs",
								"data-test-id": "promotion-reviews-preview-badge"
							})]),
							_: 1
						}),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.reviews.enable.description")), 1)]),
							_: 1
						}),
						enabled.value && hasGenericGitPromote.value ? (openBlock(), createElementBlock("span", {
							key: 0,
							class: normalizeClass(_ctx.$style.notice),
							"data-test-id": "promotion-reviews-generic-git-notice"
						}, [createVNode(unref(N8nIcon_default), {
							icon: "triangle-alert",
							color: "warning",
							size: "small"
						}), createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.reviews.genericGit.notSupported")), 1)]),
							_: 1
						})], 2)) : createCommentVNode("", true)
					]),
					action: withCtx(() => [createVNode(unref(N8nSwitch_default), {
						"model-value": enabled.value,
						size: "large",
						disabled: disabled.value,
						"aria-label": unref(i18n).baseText("settings.promotions.reviews.enable.title"),
						"data-test-id": "promotion-reviews-toggle",
						"data-attr": "promotion-reviews-toggle",
						"onUpdate:modelValue": onToggle
					}, null, 8, [
						"model-value",
						"disabled",
						"aria-label"
					])]),
					_: 1
				}), enabled.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
					key: 0,
					title: unref(i18n).baseText("settings.promotions.reviews.requireApproval.title"),
					"data-test-id": "promotion-reviews-require-approval-row"
				}, {
					action: withCtx(() => [createVNode(unref(Select_default), {
						"model-value": values.value?.requireApproval,
						items: requireApprovalOptions.value,
						size: "medium",
						disabled: disabled.value,
						"aria-label": unref(i18n).baseText("settings.promotions.reviews.requireApproval.title"),
						"data-test-id": "promotion-reviews-require-approval-select",
						"data-attr": "promotion-reviews-require-approval-select",
						"onUpdate:modelValue": onRequireApproval
					}, null, 8, [
						"model-value",
						"items",
						"disabled",
						"aria-label"
					])]),
					_: 1
				}, 8, ["title"])) : createCommentVNode("", true)]),
				_: 1
			}), createVNode(unref(AlertDialog_default), {
				open: showDisableDialog.value,
				title: unref(i18n).baseText("settings.promotions.reviews.confirmDisable.headline"),
				description: unref(i18n).baseText("settings.promotions.reviews.confirmDisable.message"),
				"action-label": unref(i18n).baseText("settings.promotions.reviews.confirmDisable.action"),
				"cancel-label": unref(i18n).baseText("generic.cancel"),
				"action-variant": "destructive",
				onAction: confirmDisable,
				onCancel: _cache[0] || (_cache[0] = ($event) => showDisableDialog.value = false),
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => showDisableDialog.value = $event)
			}, null, 8, [
				"open",
				"title",
				"description",
				"action-label",
				"cancel-label"
			])]);
		};
	}
}), [["__cssModules", { "$style": { notice: "_notice_xhef5_1" } }]]);
// ../../modules/promotions/frontend/src/components/PromotionSettingsRows.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/promotions/frontend/src/components/PromotionSettingsRows.vue
var PromotionSettingsRows_default = /* @__PURE__ */ defineComponent({
	__name: "PromotionSettingsRows",
	props: { settings: {} },
	setup(__props) {
		const props = __props;
		const SETTING_TEXT = {
			whoCanPromote: {
				title: "settings.promotions.projectAccess.whoCanPromote.title",
				description: "settings.promotions.projectAccess.whoCanPromote.description"
			},
			whoCanApprove: {
				title: "settings.promotions.projectAccess.whoCanApprove.title",
				description: "settings.promotions.projectAccess.whoCanApprove.description"
			},
			whoCanApply: {
				title: "settings.promotions.projectAccess.whoCanApply.title",
				description: "settings.promotions.projectAccess.whoCanApply.description"
			}
		};
		const ACCESS_LABEL = {
			instanceAdmins: "settings.promotions.projectAccess.option.instanceAdmins",
			projectAdmins: "settings.promotions.projectAccess.option.projectAdmins",
			projectAdminsAndEditors: "settings.promotions.projectAccess.option.projectAdminsAndEditors"
		};
		const OPTION_LABEL = {
			whoCanPromote: ACCESS_LABEL,
			whoCanApprove: ACCESS_LABEL,
			whoCanApply: ACCESS_LABEL
		};
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const values = ref();
		const saving = ref(false);
		const disabled = computed(() => !values.value || saving.value);
		const optionsOf = (setting) => Object.entries(OPTION_LABEL[setting]).map(([value, label]) => ({
			value,
			label: i18n.baseText(label)
		}));
		onMounted(async () => {
			try {
				values.value = await getPromotionSettings(rootStore.publicApiContext);
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.promotions.projectAccess.toast.error.load"), { message: i18n.baseText("settings.promotions.projectAccess.toast.error.description") });
			}
		});
		async function save(setting, selected) {
			if (!values.value || selected === void 0 || selected === values.value[setting]) return;
			const parsed = UpdatePromotionSettingsDto.safeParse({ [setting]: selected });
			if (!parsed.success) return;
			const change = parsed.data;
			const previous = values.value;
			values.value = {
				...previous,
				...change
			};
			saving.value = true;
			try {
				values.value = await updatePromotionSettings(rootStore.publicApiContext, change);
				toast.showMessage({
					title: i18n.baseText("settings.promotions.projectAccess.toast.saved"),
					type: "success"
				});
			} catch (error) {
				values.value = await getPromotionSettings(rootStore.publicApiContext).catch(() => previous);
				toast.showError(error, i18n.baseText("settings.promotions.projectAccess.toast.error.save"), { message: i18n.baseText("settings.promotions.projectAccess.toast.error.description") });
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsRowGroup_default), null, {
				default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(props.settings, (setting) => {
					return openBlock(), createBlock(unref(SettingsRow_default), {
						key: setting,
						title: unref(i18n).baseText(SETTING_TEXT[setting].title),
						description: unref(i18n).baseText(SETTING_TEXT[setting].description)
					}, {
						action: withCtx(() => [createVNode(unref(Select_default), {
							"model-value": values.value?.[setting],
							items: optionsOf(setting),
							size: "medium",
							disabled: disabled.value,
							"aria-label": unref(i18n).baseText(SETTING_TEXT[setting].title),
							"data-test-id": `promotion-setting-${setting}`,
							"onUpdate:modelValue": (selected) => save(setting, selected)
						}, null, 8, [
							"model-value",
							"items",
							"disabled",
							"aria-label",
							"data-test-id",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1032, ["title", "description"]);
				}), 128))]),
				_: 1
			});
		};
	}
});
// ../../modules/promotions/frontend/src/composables/useInstanceProtection.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The protected instance setting on the Environments v2 page. It lives in the source control
* preferences, so this is the one place to change when the setting moves to its own endpoint.
*/
function useInstanceProtection() {
	const i18n = useI18n();
	const toast = useToast();
	const environmentsSettings$1 = use(environmentsSettings);
	const busy = ref(true);
	const isProtected = computed(() => environmentsSettings$1.isProtected());
	async function load() {
		try {
			await environmentsSettings$1.loadPreferences();
			busy.value = false;
		} catch (error) {
			toast.showError(error, i18n.baseText("settings.promotions.protected.toast.error.load"), { message: i18n.baseText("settings.promotions.protected.toast.error.description") });
		}
	}
	async function set(value) {
		busy.value = true;
		try {
			await environmentsSettings$1.setProtected(value);
			toast.showMessage({
				title: i18n.baseText("settings.sourceControl.saved.title"),
				type: "success"
			});
		} catch (error) {
			toast.showError(error, i18n.baseText("settings.promotions.protected.toast.error.save"), { message: i18n.baseText("settings.promotions.protected.toast.error.description") });
		} finally {
			busy.value = false;
		}
	}
	return {
		busy,
		isProtected,
		load,
		set
	};
}
// ../../modules/promotions/frontend/src/views/PromotionsSettingsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { style: {
	display: "flex",
	alignItems: "center",
	gap: "var(--spacing--2xs)"
} };
var _hoisted_2 = ["disabled"];
var PromotionsSettingsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionsSettingsView",
	setup(__props) {
		const i18n = useI18n();
		const toast = useToast();
		const router = useRouter();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const canManageSettings = useRBACStore().hasScope("promotions:manageEnvironments");
		const showProjectAccess = PROJECT_ACCESS_SETTINGS_ON_ENVIRONMENTS_PAGE.length > 0 && canManageSettings;
		const showProjectEnvironments = computed(isProjectEnvironmentsAvailable);
		const projectEnvironmentsEnabled = ref(false);
		const documentTitle = useDocumentTitle({ releaseChannel: settingsStore.settings.releaseChannel });
		const { next: nextLoad } = useLatestFetch();
		const { connectErrors, canConnect, connect } = usePromotionCheckout();
		const { removeEnvironment } = usePromotionEnvironmentRemoval();
		const { busy: switchBusy, canSwitchBack, switchTo: switchEnvironmentsVersion } = use(environmentsSettings).useVersionSwitch();
		const { busy: protectionBusy, isProtected, load: loadProtection, set: setProtected } = useInstanceProtection();
		const environments = ref({});
		const isInitialLoading = ref(true);
		const loadError = ref(false);
		const busy = reactive(/* @__PURE__ */ new Map());
		const addButtons = {};
		async function load() {
			const isLatestLoad = nextLoad();
			loadError.value = false;
			try {
				const context = rootStore.publicApiContext;
				const summaries = await fetchPromotionEnvironments(context, { scope: "instance" });
				const details = await Promise.all(summaries.map(async ({ id }) => await fetchPromotionEnvironment(context, id)));
				if (!isLatestLoad()) return;
				environments.value = Object.fromEntries(details.map((detail) => [detail.direction, detail]));
			} catch (error) {
				if (!isLatestLoad()) return;
				loadError.value = true;
				toast.showError(error, i18n.baseText("settings.promotions.environments.error.title"));
			} finally {
				if (isLatestLoad()) isInitialLoading.value = false;
			}
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.promotions.title"));
			await Promise.all([load(), loadProtection()]);
		});
		async function testConnection(environment) {
			busy.set(environment.id, "connect");
			if (await connect(environment.id)) toast.showMessage({
				title: i18n.baseText("settings.promotions.environment.toast.connected", { interpolate: { name: environment.name } }),
				type: "success"
			});
			busy.delete(environment.id);
		}
		async function remove(environment) {
			if (!await removeEnvironment(environment, () => busy.set(environment.id, "remove"))) {
				busy.delete(environment.id);
				return;
			}
			connectErrors.delete(environment.id);
			await load();
			busy.delete(environment.id);
			toast.showMessage({
				title: i18n.baseText("settings.promotions.environment.toast.removed", { interpolate: { name: environment.name } }),
				type: "success"
			});
			await nextTick();
			const addButton = addButtons[environment.direction];
			if (addButton && "$el" in addButton && addButton.$el instanceof HTMLElement) addButton.$el.focus();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), { class: normalizeClass(_ctx.$style.layout) }, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.promotions.title"),
						description: unref(i18n).baseText("settings.promotions.description"),
						"docs-url": unref(ENVIRONMENTS_PLAN_DOCS_URL)
					}, {
						titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), {
							size: "xsmall",
							"data-test-id": "promotions-preview-badge"
						}), unref(settingsStore).isEnterprisePlan ? (openBlock(), createBlock(unref(EnterpriseReadinessBadge_default), {
							key: 0,
							size: "xsmall",
							"data-test-id": "promotions-enterprise-readiness-badge"
						})) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"title",
						"description",
						"docs-url"
					]),
					createVNode(unref(SettingsSection_default), { title: unref(i18n).baseText("settings.promotions.environments.title") }, {
						default: withCtx(() => [isInitialLoading.value ? (openBlock(), createBlock(unref(Loading_default), {
							key: 0,
							rows: 2,
							"shrink-last": false
						})) : loadError.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
							key: 1,
							heading: unref(i18n).baseText("settings.promotions.environments.error.title"),
							description: unref(i18n).baseText("settings.promotions.environments.error.description"),
							"button-text": unref(i18n).baseText("generic.retry"),
							"data-test-id": "promotion-environments-load-error",
							"onClick:button": load
						}, null, 8, [
							"heading",
							"description",
							"button-text"
						])) : (openBlock(), createBlock(unref(SettingsRowGroup_default), { key: 2 }, {
							default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.columns) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(promotionDirectionSchema).options, (direction) => {
								return openBlock(), createElementBlock(Fragment, { key: direction }, [environments.value[direction] ? (openBlock(), createBlock(PromotionEnvironmentCard_default, {
									key: environments.value[direction].id,
									class: normalizeClass(_ctx.$style.column),
									environment: environments.value[direction],
									busy: busy.get(environments.value[direction].id),
									"connect-error": unref(connectErrors).get(environments.value[direction].id),
									"can-connect": unref(canConnect),
									"data-test-id": `promotion-environment-card-${direction}`,
									onConnect: ($event) => testConnection(environments.value[direction]),
									onEdit: ($event) => unref(router).push({
										name: unref(PROMOTIONS_ENVIRONMENT_EDIT_VIEW),
										params: { environmentId: environments.value[direction].id }
									}),
									onRemove: ($event) => remove(environments.value[direction])
								}, null, 8, [
									"class",
									"environment",
									"busy",
									"connect-error",
									"can-connect",
									"data-test-id",
									"onConnect",
									"onEdit",
									"onRemove"
								])) : (openBlock(), createElementBlock("div", {
									key: 1,
									class: normalizeClass([_ctx.$style.column, _ctx.$style.emptyColumn])
								}, [createVNode(unref(SettingsRow_default), { "show-divider": false }, {
									info: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(N8nIcon_default), {
										icon: unref(promotionDirectionIcon)[direction],
										color: "text-dark",
										size: "small"
									}, null, 8, ["icon"]), createVNode(unref(N8nText_default), {
										bold: "",
										size: "medium",
										color: "text-dark"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.promotions.environments.${direction}.title`)), 1)]),
										_: 2
									}, 1024)])]),
									_: 2
								}, 1024), createBaseVNode("div", { class: normalizeClass(_ctx.$style.empty) }, [createVNode(unref(N8nButton_default), {
									ref_for: true,
									ref: (button) => addButtons[direction] = button,
									variant: "outline",
									icon: "plus",
									"data-test-id": `promotion-environment-add-${direction}`,
									onClick: ($event) => unref(router).push({
										name: unref(PROMOTIONS_ENVIRONMENT_ADD_VIEW),
										params: { direction }
									})
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.environments.add")), 1)]),
									_: 1
								}, 8, ["data-test-id", "onClick"])], 2)], 2))], 64);
							}), 128))], 2)]),
							_: 1
						})), createVNode(unref(SettingsRowGroup_default), null, {
							default: withCtx(() => [createVNode(unref(SettingsRow_default), {
								title: unref(i18n).baseText("settings.sourceControl.protected.bold"),
								description: unref(i18n).baseText("settings.promotions.protected.description")
							}, {
								action: withCtx(() => [createVNode(unref(N8nSwitch_default), {
									"model-value": unref(isProtected),
									disabled: unref(protectionBusy),
									"aria-label": unref(i18n).baseText("settings.sourceControl.protected.bold"),
									"data-test-id": "promotion-protected-instance-switch",
									"onUpdate:modelValue": unref(setProtected)
								}, null, 8, [
									"model-value",
									"disabled",
									"aria-label",
									"onUpdate:modelValue"
								])]),
								_: 1
							}, 8, ["title", "description"]), showProjectEnvironments.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(PromotionProjectEnvironmentsRow_default, {
								enabled: projectEnvironmentsEnabled.value,
								"onUpdate:enabled": _cache[0] || (_cache[0] = ($event) => projectEnvironmentsEnabled.value = $event)
							}, null, 8, ["enabled"]), projectEnvironmentsEnabled.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
								key: 0,
								clickable: "",
								title: unref(i18n).baseText("settings.promotions.projectEnvironments.title"),
								description: unref(i18n).baseText("settings.promotions.projectEnvironments.viewAll.description"),
								"data-test-id": "promotion-project-environments-row",
								"data-attr": "promotion-project-environments-row",
								onClick: _cache[1] || (_cache[1] = ($event) => unref(router).push({ name: unref("PromotionsProjectEnvironments") }))
							}, {
								action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: unref(i18n).baseText("settings.promotions.projectEnvironments.viewAll.action") }, null, 8, ["value"])]),
								_: 1
							}, 8, ["title", "description"])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)]),
							_: 1
						})]),
						_: 1
					}, 8, ["title"]),
					unref(canManageSettings) ? (openBlock(), createBlock(unref(SettingsSection_default), {
						key: 0,
						title: unref(i18n).baseText("settings.promotions.reviews.title"),
						"data-test-id": "promotion-reviews-section"
					}, {
						default: withCtx(() => [createVNode(PromotionReviewsSection_default)]),
						_: 1
					}, 8, ["title"])) : createCommentVNode("", true),
					unref(showProjectAccess) ? (openBlock(), createBlock(unref(SettingsSection_default), {
						key: 1,
						title: unref(i18n).baseText("settings.promotions.projectAccess.title"),
						description: unref(i18n).baseText("settings.promotions.projectAccess.description"),
						"data-test-id": "promotion-project-access-section"
					}, {
						default: withCtx(() => [createVNode(PromotionSettingsRows_default, { settings: unref(PROJECT_ACCESS_SETTINGS_ON_ENVIRONMENTS_PAGE) }, null, 8, ["settings"])]),
						_: 1
					}, 8, ["title", "description"])) : createCommentVNode("", true),
					unref(canSwitchBack) ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 2,
						tag: "p",
						size: "small",
						color: "text-light",
						class: "mt-2xl",
						"data-test-id": "promotions-switch-back"
					}, {
						default: withCtx(() => [createVNode(unref(I18nT), {
							keypath: "settings.promotions.switchBack.text",
							tag: "span",
							scope: "global"
						}, {
							action: withCtx(() => [createBaseVNode("button", {
								type: "button",
								class: normalizeClass(_ctx.$style.switchBack),
								disabled: unref(switchBusy),
								"data-test-id": "promotions-switch-to-v1",
								onClick: _cache[2] || (_cache[2] = ($event) => unref(switchEnvironmentsVersion)("v1"))
							}, toDisplayString(unref(i18n).baseText("settings.promotions.switchBack.button")), 11, _hoisted_2)]),
							_: 1
						})]),
						_: 1
					})) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_oyb88_1",
	columns: "_columns_oyb88_6",
	column: "_column_oyb88_6",
	switchBack: "_switchBack_oyb88_30",
	emptyColumn: "_emptyColumn_oyb88_40",
	empty: "_empty_oyb88_40"
} }]]);
export { PromotionsSettingsView_default as default };
