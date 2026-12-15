import { Jd as init_runtime_core_esm_bundler, Nd as computed } from "./vendor-BmMVt6si.js";
import { Ay as DEFAULT_PROJECT_ICON, FI as useI18n, HN as isIconOrEmoji, hg as useProjectsStore } from "./app-l3tm443v.js";
// src/features/agents/composables/useAgentProjectBreadcrumb.ts
init_runtime_core_esm_bundler();
function useAgentProjectBreadcrumb(projectId) {
	const projectsStore = useProjectsStore();
	const i18n = useI18n();
	const isPersonalProject = computed(() => projectsStore.personalProject?.id === projectId.value);
	const project = computed(() => {
		if (isPersonalProject.value) return projectsStore.personalProject;
		if (projectsStore.currentProject?.id === projectId.value) return projectsStore.currentProject;
		return projectsStore.myProjects.find((item) => item.id === projectId.value);
	});
	return {
		projectName: computed(() => isPersonalProject.value ? i18n.baseText("projects.menu.personal") : project.value?.name ?? null),
		projectIcon: computed(() => {
			if (isPersonalProject.value) return {
				type: "icon",
				value: "user"
			};
			return isIconOrEmoji(project.value?.icon) ? project.value.icon : DEFAULT_PROJECT_ICON;
		})
	};
}
export { useAgentProjectBreadcrumb as t };
