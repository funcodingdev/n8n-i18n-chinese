import { Qf as init_reactivity_esm_bundler, Uo as useRoute, _f as init_runtime_core_esm_bundler, ip as reactive, nf as computed } from "./vendor-DVQduz7e.js";
import { B as isInboxRoute, wD as VIEWS } from "./app-f9PnIkQ4.js";
// src/features/collaboration/projects/composables/useProjectPages.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* This composable holds reusable logic that detects the current page type
*/
var useProjectPages = () => {
	const route = useRoute();
	const isProjectsSubPage = computed(() => route.params?.projectId !== void 0);
	const isOverviewSubPage = computed(() => route.params?.projectId === void 0);
	const isSharedSubPage = computed(() => route.name === VIEWS.SHARED_WITH_ME || route.name === VIEWS.SHARED_WORKFLOWS || route.name === VIEWS.SHARED_CREDENTIALS);
	const isWorkflowReviewsSubPage = computed(() => isInboxRoute(route));
	return reactive({
		isOverviewSubPage,
		isSharedSubPage,
		isProjectsSubPage,
		isWorkflowReviewsSubPage
	});
};
export { useProjectPages as t };
