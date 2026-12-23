import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $g as PROJECT_POLICY_VIEW, Gg as INSTANCE_POLICY_DOCS_URL, Jm as useDocumentTitle, Mg as fetchInstanceAccess, ND as useRootStore, OC as TELEMETRY_EVENT, OD as useTelemetry, SL as SettingsLayout_default, _L as SettingsRowConfigure_default, bL as SettingsRow_default, bz as i18n, dz as N8nIcon_default, fg as usePolicyAdminAccess, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, kL as PreviewBadge_default, lz as N8nButton_default, mL as SettingsSection_default, nz as N8nTooltip_default, qI as N8nTimeAgo_default, qg as INSTANCE_POLICY_VIEW, rR as N8nEmptyState_default, sz as N8nText_default, wD as VIEWS, xL as SettingsPageHeader_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as AddProjectPolicyDialog_default } from "./AddProjectPolicyDialog-CreO9MB2.js";
import { t as ProjectPolicyIcon_default } from "./ProjectPolicyIcon-gTYCaTb1.js";
import { t as useProjectPolicies } from "./useProjectPolicies-CwyLkQKj.js";
// ../../modules/type-availability-policies/frontend/src/policies-landing/projectPolicySummary.ts
function typeList(project, field) {
	const parts = ["node", "credential"].filter((kind) => project[kind][field] > 0).map((kind) => i18n.baseText(`typeAvailabilityPolicies.landing.projects.summary.${kind}Count`, {
		adjustToNumber: project[kind][field],
		interpolate: { count: project[kind][field] }
	}));
	if (parts.length < 2) return parts[0];
	return i18n.baseText("typeAvailabilityPolicies.landing.projects.summary.and", { interpolate: {
		first: parts[0],
		second: parts[1]
	} });
}
function projectPolicySummary(project) {
	const restricted = typeList(project, "restricted");
	const allowed = typeList(project, "optedIn");
	const parts = [];
	if (restricted) parts.push(i18n.baseText("typeAvailabilityPolicies.landing.projects.summary.restricts", { interpolate: { types: restricted } }));
	if (allowed) parts.push(i18n.baseText("typeAvailabilityPolicies.landing.projects.summary.allows", { interpolate: { types: allowed } }));
	return parts.length > 0 ? parts.join(" · ") : i18n.baseText("typeAvailabilityPolicies.landing.projects.summary.none");
}
// ../../modules/type-availability-policies/frontend/src/policies-landing/ProjectPoliciesSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MAX_PROJECT_CARDS = 4;
var ProjectPoliciesSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPoliciesSection",
	props: { projects: {} },
	emits: ["reload"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const rootStore = useRootStore();
		const telemetry = useTelemetry();
		const dialogOpen = ref(false);
		const emptyStateIcon = {
			type: "cards",
			center: "layers",
			sides: ["blocks", "key-round"],
			animated: false
		};
		const withPolicy = computed(() => __props.projects.filter((project) => project.hasPolicy).sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "")));
		const withoutPolicy = computed(() => __props.projects.filter((project) => !project.hasPolicy));
		const canAdd = computed(() => withoutPolicy.value.length > 0);
		function openProjectPolicy(projectId) {
			telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_OPENED_PROJECT_TYPE_AVAILABILITY_POLICY, {
				project_id: projectId,
				source: "card"
			});
			router.push({
				name: PROJECT_POLICY_VIEW,
				params: { teamProjectId: projectId }
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsSection_default), {
				description: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.description"),
				"data-test-id": "policies-landing-projects-section"
			}, {
				title: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nText_default), {
					tag: "h2",
					step: "md",
					color: "text-dark"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects")), 1)]),
					_: 1
				}), withPolicy.value.length > 0 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					disabled: canAdd.value
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.allHavePolicy")), 1)]),
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						icon: "plus",
						disabled: !canAdd.value,
						"data-test-id": "policies-landing-add-project-policy",
						onClick: _cache[0] || (_cache[0] = ($event) => dialogOpen.value = true)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.add")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					_: 1
				}, 8, ["disabled"])) : createCommentVNode("", true)], 2)]),
				default: withCtx(() => [withPolicy.value.length === 0 ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 0,
					icon: emptyStateIcon,
					heading: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.empty.heading"),
					description: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.empty.description"),
					"button-text": unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.add"),
					"button-variant": "outline",
					"button-icon": "plus",
					"button-disabled": !canAdd.value,
					"data-test-id": "policies-landing-projects-empty",
					"onClick:button": _cache[1] || (_cache[1] = ($event) => dialogOpen.value = true)
				}, {
					disabledButtonTooltip: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.noTeamProjects")), 1)]),
					_: 1
				}, 8, [
					"heading",
					"description",
					"button-text",
					"button-disabled"
				])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(SettingsRowGroup_default), null, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(withPolicy.value.slice(0, MAX_PROJECT_CARDS), (project) => {
						return openBlock(), createBlock(unref(SettingsRow_default), {
							key: project.projectId,
							clickable: "",
							title: project.name,
							"data-test-id": "policies-landing-project-row",
							onClick: ($event) => openProjectPolicy(project.projectId)
						}, {
							visual: withCtx(() => [createVNode(ProjectPolicyIcon_default, { icon: project.icon }, null, 8, ["icon"])]),
							info: withCtx(() => [
								createVNode(unref(N8nText_default), {
									bold: "",
									size: "medium",
									color: "text-dark"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(project.name), 1)]),
									_: 2
								}, 1024),
								createVNode(unref(N8nText_default), {
									size: "small",
									color: "text-light"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.members", {
										adjustToNumber: project.memberCount,
										interpolate: { count: project.memberCount }
									})) + " ", 1), project.updatedAt ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" · " + toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.updated")) + " ", 1), createVNode(unref(N8nTimeAgo_default), {
										date: project.updatedAt,
										locale: unref(rootStore).defaultLocale
									}, null, 8, ["date", "locale"])], 64)) : createCommentVNode("", true)]),
									_: 2
								}, 1024),
								createVNode(unref(N8nText_default), {
									size: "xsmall",
									color: "text-light",
									"data-test-id": "policies-landing-project-summary"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(projectPolicySummary)(project)), 1)]),
									_: 2
								}, 1024)
							]),
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: unref(i18n).baseText("generic.configure") }, null, 8, ["value"])]),
							_: 2
						}, 1032, ["title", "onClick"]);
					}), 128))]),
					_: 1
				}), createVNode(unref(SettingsRowGroup_default), null, {
					default: withCtx(() => [createVNode(unref(SettingsRow_default), {
						clickable: "",
						title: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.all"),
						description: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.allCount", {
							adjustToNumber: __props.projects.length,
							interpolate: {
								count: withPolicy.value.length,
								total: __props.projects.length
							}
						}),
						"data-test-id": "policies-landing-all-projects-row",
						onClick: _cache[2] || (_cache[2] = ($event) => unref(router).push({ name: unref("TypeAvailabilityProjectPoliciesView") }))
					}, {
						action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: unref(i18n).baseText("typeAvailabilityPolicies.projectsOverview.viewAll") }, null, 8, ["value"])]),
						_: 1
					}, 8, ["title", "description"])]),
					_: 1
				})], 64)), createVNode(AddProjectPolicyDialog_default, {
					open: dialogOpen.value,
					"onUpdate:open": _cache[3] || (_cache[3] = ($event) => dialogOpen.value = $event),
					projects: withoutPolicy.value,
					onListChanged: _cache[4] || (_cache[4] = ($event) => emit("reload"))
				}, null, 8, ["open", "projects"])]),
				_: 1
			}, 8, ["description"]);
		};
	}
}), [["__cssModules", { "$style": { header: "_header_1ggbp_1" } }]]);
// ../../modules/type-availability-policies/frontend/src/policies-landing/useInstancePolicyCounts.ts
init_reactivity_esm_bundler();
function countAccess(types) {
	return {
		restricted: types.filter((type) => type.access === "deny").length,
		optIn: types.filter((type) => type.access === "delegate").length,
		total: types.length
	};
}
/**
* How many types the instance policy restricts and opens to project opt-in. A project without a
* policy cannot use the opt-in types either, so the card names them next to the restricted ones.
*/
function useInstancePolicyCounts() {
	const rootStore = useRootStore();
	const counts = shallowRef(null);
	async function load() {
		try {
			const [nodeAccess, credentialAccess] = await Promise.all([fetchInstanceAccess(rootStore.restApiContext, "node"), fetchInstanceAccess(rootStore.restApiContext, "credential")]);
			counts.value = {
				node: countAccess(nodeAccess.types),
				credential: countAccess(credentialAccess.types)
			};
		} catch {}
	}
	return {
		counts,
		load
	};
}
// ../../modules/type-availability-policies/frontend/src/policies-landing/PoliciesLandingView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// ../../modules/type-availability-policies/frontend/src/policies-landing/PoliciesLandingView.vue
var PoliciesLandingView_default = /* @__PURE__ */ defineComponent({
	__name: "PoliciesLandingView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const { entryRouteName, canManageProjectPolicies } = usePolicyAdminAccess();
		const { counts, load: loadCounts } = useInstancePolicyCounts();
		const { projects, load: loadProjects } = useProjectPolicies();
		const countsText = computed(() => {
			const loaded = counts.value;
			if (!loaded) return null;
			const parts = ["node", "credential"].map((kind) => {
				const { restricted, total } = loaded[kind];
				return i18n.baseText(`typeAvailabilityPolicies.landing.${kind}Count`, {
					adjustToNumber: total,
					interpolate: {
						restricted,
						total
					}
				});
			});
			const projectsDecide = loaded.node.optIn + loaded.credential.optIn;
			if (projectsDecide > 0) parts.push(i18n.baseText("typeAvailabilityPolicies.landing.projectsDecide", { interpolate: { count: projectsDecide } }));
			return parts.join(" · ");
		});
		function onBack() {
			router.push({ name: VIEWS.SECURITY_SETTINGS });
		}
		function openInstancePolicy() {
			router.push({ name: INSTANCE_POLICY_VIEW });
		}
		onMounted(() => {
			if (entryRouteName.value !== "TypeAvailabilityPoliciesView") {
				router.replace({ name: entryRouteName.value });
				return;
			}
			documentTitle.set(i18n.baseText("typeAvailabilityPolicies.landing.title"));
			loadCounts();
			if (canManageProjectPolicies.value) loadProjects();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				"show-back": "",
				"back-label": unref(i18n).baseText("typeAvailabilityPolicies.backToPolicies"),
				"data-test-id": "policies-landing-view",
				onBack
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("typeAvailabilityPolicies.landing.title"),
						description: unref(i18n).baseText("typeAvailabilityPolicies.landing.description"),
						"docs-url": unref(INSTANCE_POLICY_DOCS_URL)
					}, {
						titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), {
							size: "xsmall",
							"data-test-id": "policies-landing-preview-badge"
						})]),
						_: 1
					}, 8, [
						"title",
						"description",
						"docs-url"
					]),
					createVNode(unref(SettingsSection_default), {
						title: unref(i18n).baseText("typeAvailabilityPolicies.landing.global"),
						"data-test-id": "policies-landing-global-section"
					}, {
						default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
							default: withCtx(() => [createVNode(unref(SettingsRow_default), {
								clickable: "",
								title: unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.title"),
								"data-test-id": "policies-landing-instance-row",
								"data-attr": "policies-landing-instance-row",
								onClick: openInstancePolicy
							}, {
								visual: withCtx(() => [createVNode(unref(N8nIcon_default), {
									icon: "globe",
									color: "text-dark"
								})]),
								info: withCtx(() => [
									createVNode(unref(N8nText_default), {
										bold: "",
										size: "medium",
										color: "text-dark"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.title")), 1)]),
										_: 1
									}),
									createVNode(unref(N8nText_default), {
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.description")), 1)]),
										_: 1
									}),
									countsText.value ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 0,
										size: "xsmall",
										color: "text-light",
										"data-test-id": "policies-landing-instance-counts"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(countsText.value), 1)]),
										_: 1
									})) : createCommentVNode("", true)
								]),
								action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: unref(i18n).baseText("generic.configure") }, null, 8, ["value"])]),
								_: 1
							}, 8, ["title"])]),
							_: 1
						})]),
						_: 1
					}, 8, ["title"]),
					unref(canManageProjectPolicies) && unref(projects) ? (openBlock(), createBlock(ProjectPoliciesSection_default, {
						key: 0,
						projects: unref(projects),
						onReload: unref(loadProjects)
					}, null, 8, ["projects", "onReload"])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["back-label"]);
		};
	}
});
export { PoliciesLandingView_default as default };
