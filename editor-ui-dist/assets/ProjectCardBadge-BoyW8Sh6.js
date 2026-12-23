import { Af as openBlock, Cp as init_shared_esm_bundler, Ff as resolveDirective, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Pf as resolveComponent, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, qf as withDirectives, rf as createBaseVNode, uf as createVNode, xf as mergeProps } from "./vendor-DVQduz7e.js";
import { K_ as splitName, LR as N8nBadge_default, cR as isIconOrEmoji, eO as ProjectTypes, fz as _plugin_vue_export_helper_default, nz as N8nTooltip_default, wD as VIEWS, xz as useI18n, z_ as ResourceType } from "./app-B14ub3uy.js";
import { t as ProjectIcon_default } from "./ProjectIcon-BZDR2ifL.js";
// src/features/collaboration/projects/components/ProjectCardBadge.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ProjectCardBadge_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectCardBadge",
	props: {
		resource: {},
		resourceType: {},
		resourceTypeLabel: {},
		personalProject: {},
		showBadgeBorder: {
			type: Boolean,
			default: true
		},
		global: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const homeProject = computed(() => {
			if (props.resource.resourceType === "dataTable" || props.resource.resourceType === "agent") return props.resource.project;
			return props.resource.homeProject;
		});
		const i18n = useI18n();
		const isShared = computed(() => {
			return "sharedWithProjects" in props.resource && props.resource.sharedWithProjects?.length;
		});
		const projectState = computed(() => {
			if (!homeProject.value || props.personalProject && homeProject.value?.id === props.personalProject.id) {
				if (isShared.value) return "shared-owned";
				return "owned";
			} else if (homeProject.value?.type !== ProjectTypes.Team) {
				if (isShared.value) return "shared-personal";
				return "personal";
			} else if (homeProject.value?.type === ProjectTypes.Team) {
				if (isShared.value) return "shared-team";
				return "team";
			}
			return "unknown";
		});
		const numberOfMembersInHomeTeamProject = computed(() => "sharedWithProjects" in props.resource ? props.resource.sharedWithProjects?.length ?? 0 : 0);
		const badgeText = computed(() => {
			if (projectState.value === "owned" || projectState.value === "shared-owned") return i18n.baseText("projects.menu.personal");
			else {
				const { name, email } = splitName(homeProject.value?.name ?? "");
				return name ?? email ?? "";
			}
		});
		const badgeIcon = computed(() => {
			switch (projectState.value) {
				case "owned":
				case "shared-owned":
				case "personal":
				case "shared-personal": return {
					type: "icon",
					value: "user"
				};
				case "team":
				case "shared-team": return homeProject.value && "icon" in homeProject.value && isIconOrEmoji(homeProject.value.icon) ? homeProject.value.icon : {
					type: "icon",
					value: "layers"
				};
				default: return {
					type: "icon",
					value: "layers"
				};
			}
		});
		const badgeTooltip = computed(() => {
			switch (projectState.value) {
				case "shared-owned": return i18n.baseText("projects.badge.tooltip.sharedOwned", { interpolate: {
					resourceTypeLabel: props.resourceTypeLabel,
					count: numberOfMembersInHomeTeamProject.value
				} });
				case "shared-personal": return i18n.baseText("projects.badge.tooltip.sharedPersonal", { interpolate: {
					resourceTypeLabel: props.resourceTypeLabel,
					name: badgeText.value,
					count: numberOfMembersInHomeTeamProject.value
				} });
				case "personal": return i18n.baseText("projects.badge.tooltip.personal", { interpolate: {
					resourceTypeLabel: props.resourceTypeLabel,
					name: badgeText.value
				} });
				case "team": return i18n.baseText("projects.badge.tooltip.team", { interpolate: {
					resourceTypeLabel: props.resourceTypeLabel,
					name: badgeText.value
				} });
				case "shared-team": return i18n.baseText("projects.badge.tooltip.sharedTeam", { interpolate: {
					resourceTypeLabel: props.resourceTypeLabel,
					name: badgeText.value,
					count: numberOfMembersInHomeTeamProject.value
				} });
				default: return "";
			}
		});
		const projectLocation = computed(() => {
			if (projectState.value !== "personal" && projectState.value !== "shared-personal" && homeProject.value?.id && props.resourceType === ResourceType.Workflow) return {
				name: VIEWS.PROJECTS_WORKFLOWS,
				params: { projectId: homeProject.value?.id }
			};
			return null;
		});
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			const _directive_n8n_truncate = resolveDirective("n8n-truncate");
			return openBlock(), createElementBlock("div", mergeProps({ class: _ctx.$style.wrapper }, _ctx.$attrs), [
				badgeText.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					disabled: !badgeTooltip.value || numberOfMembersInHomeTeamProject.value !== 0,
					placement: "top"
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(badgeTooltip.value), 1)]),
					default: withCtx(() => [createVNode(unref(N8nBadge_default), {
						class: normalizeClass([
							_ctx.$style.badge,
							_ctx.$style.projectBadge,
							projectLocation.value && _ctx.$style.link
						]),
						variant: __props.showBadgeBorder ? "outline" : "ghost",
						"data-test-id": "card-badge"
					}, {
						default: withCtx(() => [
							createVNode(ProjectIcon_default, {
								icon: badgeIcon.value,
								"border-less": true,
								size: "mini"
							}, null, 8, ["icon"]),
							projectLocation.value ? (openBlock(), createBlock(_component_RouterLink, {
								key: 0,
								to: projectLocation.value
							}, {
								default: withCtx(() => [withDirectives(createBaseVNode("span", { class: normalizeClass(_ctx.$style.nowrap) }, null, 2), [[
									_directive_n8n_truncate,
									badgeText.value,
									"20"
								]])]),
								_: 1
							}, 8, ["to"])) : withDirectives((openBlock(), createElementBlock("span", {
								key: 1,
								class: normalizeClass(_ctx.$style.nowrap)
							}, null, 2)), [[
								_directive_n8n_truncate,
								badgeText.value,
								"20"
							]]),
							renderSlot(_ctx.$slots, "default")
						]),
						_: 3
					}, 8, ["class", "variant"])]),
					_: 3
				}, 8, ["disabled"])) : createCommentVNode("", true),
				__props.global ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 1,
					placement: "top"
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("projects.badge.tooltip.global", { interpolate: { resourceTypeLabel: props.resourceTypeLabel } })), 1)]),
					default: withCtx(() => [createVNode(unref(N8nBadge_default), {
						variant: "outline",
						"data-test-id": "credential-global-badge"
					}, {
						leading: withCtx(() => [createVNode(ProjectIcon_default, {
							icon: {
								type: "icon",
								value: "globe"
							},
							"border-less": true,
							size: "mini"
						})]),
						default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("projects.badge.global")), 1)]),
						_: 1
					})]),
					_: 1
				})) : createCommentVNode("", true),
				numberOfMembersInHomeTeamProject.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 2,
					disabled: !badgeTooltip.value || numberOfMembersInHomeTeamProject.value === 0,
					placement: "top"
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(badgeTooltip.value), 1)]),
					default: withCtx(() => [createVNode(unref(N8nBadge_default), {
						variant: "outline",
						"data-test-id": "card-count-badge"
					}, {
						default: withCtx(() => [createTextVNode(" +" + toDisplayString(numberOfMembersInHomeTeamProject.value), 1)]),
						_: 1
					})]),
					_: 1
				}, 8, ["disabled"])) : createCommentVNode("", true)
			], 16);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_1m04n_1",
	badge: "_badge_1m04n_8",
	projectBadge: "_projectBadge_1m04n_18",
	link: "_link_1m04n_25",
	nowrap: "_nowrap_1m04n_29"
} }]]);
export { ProjectCardBadge_default as t };
