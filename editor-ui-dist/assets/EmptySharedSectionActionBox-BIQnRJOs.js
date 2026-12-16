import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Ro as useRouter, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { $I as N8nEmptyState_default, IE as VIEWS, gR as useI18n } from "./app-CZfoQdN6.js";
// src/features/core/folders/components/EmptySharedSectionActionBox.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/core/folders/components/EmptySharedSectionActionBox.vue
var EmptySharedSectionActionBox_default = /* @__PURE__ */ defineComponent({
	__name: "EmptySharedSectionActionBox",
	props: {
		personalProject: {},
		resourceType: { default: "workflows" }
	},
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const props = __props;
		const heading = computed(() => {
			return i18n.baseText("workflows.empty.shared-with-me", { interpolate: { resource: i18n.baseText(`generic.${props.resourceType === "workflows" ? "workflow" : "credential"}`).toLowerCase() } });
		});
		const onPersonalLinkClick = (event) => {
			event.preventDefault();
			router.push({
				name: VIEWS.PROJECTS_WORKFLOWS,
				params: { projectId: props.personalProject.id }
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nEmptyState_default), {
				"data-test-id": "empty-shared-action-box",
				heading: heading.value,
				description: unref(i18n).baseText("workflows.empty.shared-with-me.link"),
				onDescriptionClick: onPersonalLinkClick
			}, null, 8, ["heading", "description"]);
		};
	}
});
export { EmptySharedSectionActionBox_default as t };
