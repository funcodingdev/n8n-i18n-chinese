import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Lo as useRoute, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { n as ProjectSelfHealingSection_default } from "./src-CmW3wWbq.js";
import { t as PageViewLayout_default } from "./PageViewLayout-DHRvRkp4.js";
import { t as ResourcesListSkeleton_default } from "./ResourcesListSkeleton-D4uE-hFM.js";
import { t as ProjectHeader_default } from "./ProjectHeader-C6jzH9ie.js";
import { v_ as useProjectsStore } from "./app-CZfoQdN6.js";
// src/features/collaboration/projects/views/PersonalSelfHealingView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/collaboration/projects/views/PersonalSelfHealingView.vue
var PersonalSelfHealingView_default = /* @__PURE__ */ defineComponent({
	__name: "PersonalSelfHealingView",
	setup(__props) {
		const route = useRoute();
		const projectsStore = useProjectsStore();
		const projectId = computed(() => {
			const id = projectsStore.currentProject?.id;
			return id && id === route.params.projectId ? id : void 0;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(PageViewLayout_default, null, {
				header: withCtx(() => [createVNode(ProjectHeader_default, { "main-button": "selfHealing" })]),
				default: withCtx(() => [projectId.value ? (openBlock(), createBlock(unref(ProjectSelfHealingSection_default), {
					key: 0,
					"project-id": projectId.value,
					variant: "personalTab"
				}, {
					loading: withCtx(() => [createVNode(ResourcesListSkeleton_default)]),
					_: 1
				}, 8, ["project-id"])) : (openBlock(), createBlock(ResourcesListSkeleton_default, { key: 1 }))]),
				_: 1
			});
		};
	}
});
export { PersonalSelfHealingView_default as default };
