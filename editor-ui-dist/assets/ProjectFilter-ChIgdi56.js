import { Af as openBlock, Bf as useModel, Cf as onBeforeMount, Cp as init_shared_esm_bundler, Ip as normalizeClass, Qf as init_reactivity_esm_bundler, Wf as watch, _f as init_runtime_core_esm_bundler, bf as mergeModels, ff as defineComponent, hp as unref, if as createBlock, op as ref } from "./vendor-DVQduz7e.js";
import { Y_ as useProjectsStore, eO as ProjectTypes, q_ as useAvailableProjectSearch, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as ProjectSharing_default } from "./ProjectSharing-CS0ObFP8.js";
// src/features/collaboration/projects/components/ProjectFilter.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/collaboration/projects/components/ProjectFilter.vue
var ProjectFilter_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ProjectFilter",
	props: /*@__PURE__*/ mergeModels({
		placeholder: {},
		size: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		/**
		* The slot contract is these props and the model — nothing else.
		*
		* Without this, an unknown attribute from a consumer falls through onto
		* `ProjectSharing` and can imitate the prop it misspelled: a `placeholder` typo
		* still reached the input as a bare attribute, so a broken contract rendered
		* correctly. `class` is forwarded explicitly because consumers style the picker
		* for their own layout.
		*/
		const model = useModel(__props, "modelValue");
		const i18n = useI18n();
		const projectsStore = useProjectsStore();
		const baseSearchFn = useAvailableProjectSearch();
		const PERSONAL_PROJECT_ICON = {
			type: "icon",
			value: "user"
		};
		const isOwnPersonalProject = (project) => project.type === ProjectTypes.Personal && project.id === projectsStore.personalProject?.id;
		const toDisplayProject = (project) => {
			if (!isOwnPersonalProject(project)) return project;
			const label = i18n.baseText("projects.menu.personal");
			if (project.name === label && project.icon?.type === "icon" && project.icon.value === "user") return project;
			return {
				...project,
				name: label,
				icon: PERSONAL_PROJECT_ICON
			};
		};
		const ownPersonalSource = () => {
			const personal = projectsStore.personalProject;
			if (!personal) return null;
			return projectsStore.myProjects.find((project) => project.id === personal.id) ?? {
				...personal,
				role: "project:personalOwner"
			};
		};
		const searchFn = async (query) => {
			const result = await baseSearchFn(query);
			const data = result.data.map(toDisplayProject);
			const trimmed = query.trim().toLowerCase();
			const rawPersonal = ownPersonalSource();
			if (rawPersonal && (trimmed === "" || i18n.baseText("projects.menu.personal").toLowerCase().includes(trimmed)) && !data.some((project) => project.id === rawPersonal.id)) {
				const rawName = (rawPersonal.name ?? "").toLowerCase();
				return {
					count: result.count > result.data.length && (trimmed === "" || rawName.includes(trimmed)) ? result.count : result.count + 1,
					data: [toDisplayProject(rawPersonal), ...data]
				};
			}
			return {
				...result,
				data
			};
		};
		const emailPattern = /^<([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})>$/;
		const filterFn = (project) => !!project.name && !emailPattern.test(project.name.trim());
		const selected = ref(null);
		/** The project the model's id refers to, if this caller can already see it. */
		const findProject = (id) => {
			const project = [
				...projectsStore.availableProjects,
				...projectsStore.myProjects,
				...projectsStore.personalProject ? [projectsStore.personalProject] : []
			].find((candidate) => candidate.id === id) ?? null;
			return project ? toDisplayProject(project) : null;
		};
		watch([model, () => projectsStore.personalProject?.id], ([value]) => {
			if (!value) {
				selected.value = null;
				return;
			}
			if (selected.value?.id === value.id) {
				const formatted = toDisplayProject(selected.value);
				if (formatted !== selected.value) selected.value = formatted;
				return;
			}
			selected.value = findProject(value.id);
		}, { immediate: true });
		watch(selected, (value) => {
			const next = value ? { id: value.id } : null;
			if (next?.id === model.value?.id) return;
			model.value = next;
		});
		onBeforeMount(async () => {
			if (!projectsStore.globalProjectPermissions.list) await projectsStore.getAvailableProjects();
			if (model.value && !selected.value) selected.value = findProject(model.value.id);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ProjectSharing_default, {
				modelValue: selected.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selected.value = $event),
				class: normalizeClass(_ctx.$attrs.class),
				"search-fn": searchFn,
				"filter-fn": filterFn,
				"team-projects-first": "",
				placeholder: __props.placeholder,
				"empty-options-text": unref(i18n).baseText("projects.sharing.noMatchingProjects"),
				size: __props.size,
				clearable: "",
				onClear: _cache[1] || (_cache[1] = ($event) => selected.value = null)
			}, null, 8, [
				"modelValue",
				"class",
				"placeholder",
				"empty-options-text",
				"size"
			]);
		};
	}
});
export { ProjectFilter_default as t };
