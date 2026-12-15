import { Cf as withCtx, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, Vo as useRoute, ep as init_shared_esm_bundler, if as onMounted, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, xf as watch } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, Gm as usePolicyAdminAccess, HP as SettingsPageHeader_default, Mp as useDocumentTitle, UP as SettingsLayout_default, yh as POLICIES_LANDING_VIEW } from "./app-l3tm443v.js";
import { t as useProjectPolicies } from "./useProjectPolicies-DGJXRxyv.js";
// ../../modules/type-availability-policies/frontend/src/project-policy/ProjectPolicyView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ProjectPolicyView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectPolicyView",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const { entryRouteName } = usePolicyAdminAccess();
		const { projects, load } = useProjectPolicies();
		const project = computed(() => projects.value?.find((candidate) => candidate.projectId === route.params.teamProjectId));
		const title = computed(() => project.value ? i18n.baseText("typeAvailabilityPolicies.projectPolicy.title", { interpolate: { name: project.value.name } }) : "");
		watch(title, (value) => {
			if (value) documentTitle.set(value);
		});
		function onBack() {
			router.push({ name: POLICIES_LANDING_VIEW });
		}
		onMounted(() => {
			if (entryRouteName.value !== "TypeAvailabilityPoliciesView") {
				router.replace({ name: entryRouteName.value });
				return;
			}
			load();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				"show-back": "",
				"back-label": unref(i18n).baseText("typeAvailabilityPolicies.instancePolicy.back"),
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "project-policy-view",
				onBack
			}, {
				default: withCtx(() => [project.value ? (openBlock(), createBlock(unref(SettingsPageHeader_default), {
					key: 0,
					title: title.value,
					description: unref(i18n).baseText("typeAvailabilityPolicies.projectPolicy.description")
				}, null, 8, ["title", "description"])) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["back-label", "class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_12pr6_1" } }]]);
export { ProjectPolicyView_default as default };
