import { $d as createElementBlock, $f as ref, Ao as RouterLink, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kf as resolveDynamicComponent, kp as normalizeClass, mf as mergeProps, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, HE as useUsersStore, IE as VIEWS, ML as N8nBadge_default, ZL as N8nTooltip_default, dP as getResourcePermissions, f as promotionEventBus, fD as ProjectTypes, gR as useI18n, oR as N8nIcon_default, ob as projectContext, pb as environmentsSettings, sR as _plugin_vue_export_helper_default, xb as tryUse, yt as PROMOTION_PREVIEW_VIEWS } from "./app-CZfoQdN6.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { a as getPromotionPreview } from "./promotions.api-3oQfYwj9.js";
import { n as isPreviewNotConfigured } from "./promotionErrors-yWFyRK9g.js";
import { h as totalChangeCount, r as buildSelectionGraph } from "./promotionPreview.selection-BDmyDVhf.js";
// ../../modules/promotions/frontend/src/composables/usePromotionChangeCount.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Delay the first spinner so a fast answer shows no flash. A direction without an environment
* usually answers within this time. A real count reads the branch and usually takes longer.
*/
var SPINNER_DELAY_MS = 300;
/** How many changes the preview lists for a project in one direction, while `enabled` holds. */
function usePromotionChangeCount(projectId, direction, enabled) {
	const rootStore = useRootStore();
	const { next } = useLatestFetch();
	/** All changed resources that the preview page can include. */
	const changeCount = ref(0);
	const loading = ref(false);
	/** True when the last check failed, so the badge can show the failure. */
	const failed = ref(false);
	/** Set when an open review already holds the changes. The preview then lists none. */
	const blocker = ref(null);
	/**
	* `null` until the first answer for the project. `true` when the project has no environment
	* for the direction. A refetch keeps the last answer, so a badge does not flash.
	*/
	const missing = ref(null);
	/** True when the first answer for the project takes longer than the spinner delay. */
	const slow = ref(false);
	/** Whether the badge shows: once the direction has an environment, or while a slow first check runs. */
	const visible = computed(() => missing.value === false || slow.value);
	/** The name of the environment that the preview reads. */
	const environmentName = ref(null);
	async function fetchCount() {
		const isLatest = next();
		const requestedProjectId = projectId.value;
		changeCount.value = 0;
		failed.value = false;
		loading.value = false;
		blocker.value = null;
		if (!enabled.value || !requestedProjectId) return;
		loading.value = true;
		const spinnerTimer = missing.value === null ? setTimeout(() => {
			if (isLatest()) slow.value = true;
		}, SPINNER_DELAY_MS) : void 0;
		try {
			const preview = await getPromotionPreview(rootStore.publicApiContext, requestedProjectId, direction);
			if (!isLatest()) return;
			changeCount.value = totalChangeCount(buildSelectionGraph(preview, direction));
			blocker.value = preview.blocker ?? null;
			environmentName.value = preview.environment.name;
			missing.value = false;
		} catch (error) {
			if (!isLatest()) return;
			missing.value = isPreviewNotConfigured(error);
			failed.value = !missing.value;
		} finally {
			clearTimeout(spinnerTimer);
			if (isLatest()) {
				loading.value = false;
				slow.value = false;
			}
		}
	}
	watch([projectId, enabled], async () => {
		missing.value = null;
		slow.value = false;
		await fetchCount();
	}, { immediate: true });
	return {
		changeCount,
		loading,
		failed,
		blocker,
		visible,
		environmentName,
		refetch: fetchCount
	};
}
// ../../modules/promotions/frontend/src/components/PromotionPreviewBadges.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["aria-label", "data-test-id"];
var PromotionPreviewBadges_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionPreviewBadges",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const usersStore = useUsersStore();
		const projectContext$1 = tryUse(projectContext);
		const environmentsSettings$1 = tryUse(environmentsSettings);
		const isPromotionsEnabled = computed(() => environmentsSettings$1?.isPromotionsEnabled() ?? false);
		const currentProject = computed(() => projectContext$1?.currentProject() ?? null);
		const currentProjectId = computed(() => currentProject.value?.id);
		const isTeamProject = computed(() => currentProject.value?.type === ProjectTypes.Team);
		const projectPermissions = computed(() => getResourcePermissions(currentProject.value?.scopes));
		const instancePromotionsPermissions = computed(() => getResourcePermissions(usersStore.currentUser?.globalScopes).promotions);
		const canPreviewChanges = computed(() => isTeamProject.value && isPromotionsEnabled.value && !!projectPermissions.value.project.export);
		const canPreviewPromote = computed(() => canPreviewChanges.value && !!projectPermissions.value.promotions.promote);
		const canPreviewApply = computed(() => canPreviewChanges.value && !!instancePromotionsPermissions.value.apply);
		const promote = usePromotionChangeCount(currentProjectId, "promote", canPreviewPromote);
		const apply = usePromotionChangeCount(currentProjectId, "apply", canPreviewApply);
		async function onPromotionApplied({ projectId, project }) {
			if (project && projectContext$1?.currentProjectId() === projectId) projectContext$1.setCurrentProject(project);
			await Promise.all([promote.refetch(), apply.refetch()]);
		}
		async function onPromoted({ projectId }) {
			if (projectContext$1?.currentProjectId() !== projectId) return;
			await promote.refetch();
		}
		async function onProjectRemoved({ projectId }) {
			if (projectContext$1?.currentProjectId() !== projectId) return;
			await router.replace({ name: VIEWS.HOMEPAGE });
		}
		onMounted(() => {
			promotionEventBus.on("applied", onPromotionApplied);
			promotionEventBus.on("promoted", onPromoted);
			promotionEventBus.on("projectRemoved", onProjectRemoved);
		});
		onBeforeUnmount(() => {
			promotionEventBus.off("applied", onPromotionApplied);
			promotionEventBus.off("promoted", onPromoted);
			promotionEventBus.off("projectRemoved", onProjectRemoved);
		});
		const ICONS = {
			apply: "arrow-down",
			promote: "arrow-up"
		};
		const badges = computed(() => {
			const projectId = currentProjectId.value;
			if (!projectId) return [];
			return [{
				direction: "apply",
				enabled: canPreviewApply.value,
				changes: apply
			}, {
				direction: "promote",
				enabled: canPreviewPromote.value,
				changes: promote
			}].filter(({ enabled, changes }) => enabled && changes.visible.value).map(({ direction, changes }) => {
				const blocked = !!changes.blocker.value;
				const disabled = changes.loading.value || blocked || !changes.failed.value && changes.changeCount.value === 0;
				let anchor = "link";
				if (blocked) anchor = "blocked";
				else if (disabled) anchor = "static";
				return {
					direction,
					loading: changes.loading.value,
					failed: changes.failed.value,
					blocked,
					anchor,
					changeCount: changes.changeCount.value,
					disabled,
					label: changes.loading.value ? i18n.baseText(`promotions.preview.badge.loading.${direction}`) : changes.failed.value ? i18n.baseText(`promotions.preview.badge.failed.${direction}`) : changes.blocker.value ? i18n.baseText("promotions.preview.badge.blocked.promote") : changes.changeCount.value === 0 ? i18n.baseText(`promotions.preview.badge.empty.${direction}`) : i18n.baseText(`promotions.preview.badge.${direction}`, {
						adjustToNumber: changes.changeCount.value,
						interpolate: {
							count: String(changes.changeCount.value),
							environment: changes.environmentName.value ?? ""
						}
					}),
					to: {
						name: PROMOTION_PREVIEW_VIEWS[direction],
						params: { projectId }
					}
				};
			});
		});
		return (_ctx, _cache) => {
			return badges.value.length > 0 ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.badges),
				"data-test-id": "promotion-preview-badges"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(badges.value, (badge) => {
				return openBlock(), createBlock(unref(N8nTooltip_default), {
					key: `${badge.direction}-${badge.anchor}`,
					disabled: badge.loading,
					"as-child": ""
				}, {
					content: withCtx(() => [createBaseVNode("span", null, toDisplayString(badge.label), 1)]),
					default: withCtx(() => [badge.blocked ? (openBlock(), createElementBlock("span", {
						key: 0,
						role: "button",
						tabindex: "0",
						"aria-disabled": "true",
						"aria-label": badge.label,
						class: normalizeClass([_ctx.$style.link, _ctx.$style.blocked]),
						"data-test-id": `promotion-preview-badge-${badge.direction}`
					}, [createVNode(unref(N8nBadge_default), {
						class: normalizeClass(_ctx.$style.inert),
						variant: "subtle",
						size: "xsmall",
						"leading-icon": ICONS[badge.direction],
						clickable: "",
						disabled: "",
						"aria-hidden": "true"
					}, null, 8, ["class", "leading-icon"])], 10, _hoisted_1)) : (openBlock(), createBlock(resolveDynamicComponent(badge.disabled ? "span" : unref(RouterLink)), mergeProps({
						key: 1,
						ref_for: true
					}, badge.disabled ? {} : { to: badge.to }, {
						role: badge.loading ? "status" : void 0,
						"aria-label": badge.label,
						"aria-busy": badge.loading || void 0,
						"aria-disabled": badge.disabled || void 0,
						class: [_ctx.$style.link, { [_ctx.$style.disabled]: badge.disabled }],
						"data-test-id": `promotion-preview-badge-${badge.direction}`
					}), {
						default: withCtx(() => [createVNode(unref(N8nBadge_default), {
							variant: badge.failed ? "warning" : "subtle",
							size: "xsmall",
							"leading-icon": ICONS[badge.direction]
						}, {
							default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.count) }, [badge.loading ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 0,
								icon: "loader-circle",
								size: "small",
								spin: ""
							})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(badge.failed ? "?" : badge.changeCount), 1)], 64))], 2)]),
							_: 2
						}, 1032, ["variant", "leading-icon"])]),
						_: 2
					}, 1040, [
						"role",
						"aria-label",
						"aria-busy",
						"aria-disabled",
						"class",
						"data-test-id"
					]))]),
					_: 2
				}, 1032, ["disabled"]);
			}), 128))], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	badges: "_badges_18sd6_1",
	count: "_count_18sd6_7",
	link: "_link_18sd6_16",
	disabled: "_disabled_18sd6_26",
	blocked: "_blocked_18sd6_33",
	inert: "_inert_18sd6_38"
} }]]);
export { PromotionPreviewBadges_default as default };
