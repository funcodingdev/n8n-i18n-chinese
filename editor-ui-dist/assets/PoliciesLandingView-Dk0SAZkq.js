import { Bd as createTextVNode, Bf as shallowRef, Cf as withCtx, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, Zd as mergeModels, _f as useModel, ep as init_shared_esm_bundler, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, vp as toDisplayString, xf as watch } from "./vendor-BmMVt6si.js";
import { BP as SettingsRow_default, CF as N8nHeading_default, CI as N8nButton_default, DT as VIEWS, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, Gm as usePolicyAdminAccess, HP as SettingsPageHeader_default, IP as SettingsRowGroup_default, IT as useRootStore, JE as ResponseError, LP as SettingsRowConfigure_default, Mp as useDocumentTitle, PI as i18n, PP as SettingsSection_default, RF as N8nCallout_default, SF as N8nEmptyState_default, TI as N8nIcon_default, TT as useToast, UP as SettingsLayout_default, WN as DialogFooter_default, ZP as PreviewBadge_default, _F as N8nInputLabel_default, gI as N8nTooltip_default, gP as N8nTimeAgo_default, gh as INSTANCE_POLICY_DOCS_URL, hF as N8nOption_default, mF as N8nSelect_default, qN as Dialog_default, sh as createProjectPolicy, uh as fetchInstanceAccess, vh as INSTANCE_POLICY_VIEW, xI as N8nText_default, xh as PROJECT_POLICY_VIEW } from "./app-l3tm443v.js";
import { t as useProjectPolicies } from "./useProjectPolicies-DGJXRxyv.js";
// ../../modules/type-availability-policies/frontend/src/components/ProjectPolicyIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ProjectPolicyIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPolicyIcon",
	props: {
		icon: { default: null },
		size: { default: "medium" }
	},
	setup(__props) {
		const iconSizes = {
			small: "medium",
			medium: "large"
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				class: normalizeClass([_ctx.$style.icon, _ctx.$style[__props.size]]),
				"aria-hidden": "true",
				"data-test-id": "project-policy-icon"
			}, [__props.icon?.type === "emoji" ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.emoji)
			}, toDisplayString(__props.icon.value), 3)) : (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 1,
				icon: __props.icon?.value ?? "layers",
				color: __props.icon?.color ?? "text-base",
				size: iconSizes[__props.size]
			}, null, 8, [
				"icon",
				"color",
				"size"
			]))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	icon: "_icon_g63my_1",
	small: "_small_g63my_8",
	emoji: "_emoji_g63my_12",
	medium: "_medium_g63my_16"
} }]]);
// ../../modules/type-availability-policies/frontend/src/policies-landing/AddProjectPolicyDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AddProjectPolicyDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AddProjectPolicyDialog",
	props: /*@__PURE__*/ mergeModels({ projects: {} }, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["listChanged"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const toast = useToast();
		const rootStore = useRootStore();
		const projectId = ref();
		const saving = ref(false);
		const error = ref();
		const picked = computed(() => __props.projects.find((project) => project.projectId === projectId.value));
		watch(open, (isOpen) => {
			if (!isOpen) return;
			projectId.value = void 0;
			error.value = void 0;
		});
		async function onAdd() {
			const project = picked.value;
			if (!project) return;
			saving.value = true;
			error.value = void 0;
			try {
				await createProjectPolicy(rootStore.restApiContext, project.projectId);
			} catch (e) {
				error.value = e instanceof Error ? e.message : String(e);
				if (e instanceof ResponseError && e.httpStatusCode === 409) {
					projectId.value = void 0;
					emit("listChanged");
				}
				return;
			} finally {
				saving.value = false;
			}
			emit("listChanged");
			toast.showMessage({
				type: "success",
				title: i18n.baseText("typeAvailabilityPolicies.addProjectPolicy.success.title", { interpolate: { name: project.name } }),
				message: i18n.baseText("typeAvailabilityPolicies.addProjectPolicy.success.message")
			});
			if (!open.value) return;
			open.value = false;
			router.push({
				name: PROJECT_POLICY_VIEW,
				params: { teamProjectId: project.projectId }
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
				header: unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.title"),
				"aria-description": unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.ariaDescription"),
				size: "medium",
				"data-test-id": "add-project-policy-dialog"
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createVNode(unref(N8nText_default), {
							tag: "p",
							size: "small",
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.description")), 1)]),
							_: 1
						}),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.project"),
							bold: false,
							size: "small"
						}, {
							default: withCtx(() => [createVNode(unref(N8nSelect_default), {
								modelValue: projectId.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => projectId.value = $event),
								placeholder: unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.placeholder"),
								teleported: false,
								"data-test-id": "add-project-policy-select"
							}, {
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.projects, (project) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: project.projectId,
										value: project.projectId,
										label: project.name
									}, {
										default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.option) }, [createVNode(ProjectPolicyIcon_default, {
											icon: project.icon,
											size: "small"
										}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(project.name), 1)], 2)]),
										_: 2
									}, 1032, ["value", "label"]);
								}), 128))]),
								_: 1
							}, 8, ["modelValue", "placeholder"])]),
							_: 1
						}, 8, ["label"]),
						createVNode(unref(N8nText_default), {
							tag: "p",
							size: "xsmall",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.teamOnly")), 1)]),
							_: 1
						}),
						error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							theme: "danger",
							"data-test-id": "add-project-policy-error"
						}, {
							default: withCtx(() => [createVNode(unref(N8nText_default), {
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.error")), 1)]),
								_: 1
							}), createVNode(unref(N8nText_default), {
								tag: "p",
								size: "small"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(error.value), 1)]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						onClick: _cache[1] || (_cache[1] = ($event) => open.value = false)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
						_: 1
					}), createVNode(unref(N8nButton_default), {
						variant: "solid",
						disabled: !picked.value,
						loading: saving.value,
						"data-test-id": "add-project-policy-submit",
						onClick: onAdd
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.submit")), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"aria-description"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_137fl_1",
	option: "_option_137fl_7"
} }]]);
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
	const optedIn = typeList(project, "optedIn");
	const parts = [];
	if (restricted) parts.push(i18n.baseText("typeAvailabilityPolicies.landing.projects.summary.restricts", { interpolate: { types: restricted } }));
	if (optedIn) parts.push(i18n.baseText("typeAvailabilityPolicies.landing.projects.summary.optedIn", { interpolate: { types: optedIn } }));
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
				title: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nHeading_default), {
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
						title: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.all"),
						description: unref(i18n).baseText("typeAvailabilityPolicies.landing.projects.allCount", {
							adjustToNumber: __props.projects.length,
							interpolate: {
								count: withPolicy.value.length,
								total: __props.projects.length
							}
						}),
						"data-test-id": "policies-landing-all-projects-row"
					}, null, 8, ["title", "description"])]),
					_: 1
				})], 64)), createVNode(AddProjectPolicyDialog_default, {
					open: dialogOpen.value,
					"onUpdate:open": _cache[2] || (_cache[2] = ($event) => dialogOpen.value = $event),
					projects: withoutPolicy.value,
					onListChanged: _cache[3] || (_cache[3] = ($event) => emit("reload"))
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
var PoliciesLandingView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PoliciesLandingView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const { entryRouteName } = usePolicyAdminAccess();
		const { counts, load: loadCounts } = useInstancePolicyCounts();
		const { projects, load: loadProjects } = useProjectPolicies();
		const countsText = computed(() => {
			const loaded = counts.value;
			if (!loaded) return null;
			return ["node", "credential"].map((kind) => {
				const { restricted, optIn, total } = loaded[kind];
				const suffix = optIn > 0 ? "CountWithOptIn" : "Count";
				return i18n.baseText(`typeAvailabilityPolicies.landing.${kind}${suffix}`, {
					adjustToNumber: total,
					interpolate: {
						restricted,
						optIn,
						total
					}
				});
			}).join(" · ");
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
			loadProjects();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				"show-back": "",
				"back-label": unref(i18n).baseText("typeAvailabilityPolicies.backToPolicies"),
				class: normalizeClass(_ctx.$style.layout),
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
					unref(projects) ? (openBlock(), createBlock(ProjectPoliciesSection_default, {
						key: 0,
						projects: unref(projects),
						onReload: unref(loadProjects)
					}, null, 8, ["projects", "onReload"])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["back-label", "class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_12pr6_1" } }]]);
export { PoliciesLandingView_default as default };
