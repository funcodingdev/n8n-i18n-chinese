import { $d as createElementBlock, $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Lo as useRoute, Ro as useRouter, Yd as computed, af as defineComponent, bf as onMounted, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, IE as VIEWS, PE as useToast, Sb as use, gR as useI18n, gu as PROJECT_APPS, iO as ResponseError, sR as _plugin_vue_export_helper_default, tu as getApp, vb as createAppAssistantHandoff } from "./app-CZfoQdN6.js";
import { t as AppView_default } from "./AppView-Sah4uSeG.js";
// ../../modules/apps/frontend/src/views/AppDetailView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = {
	key: 1,
	"data-test-id": "app-assistant-handoff"
};
var AppDetailView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppDetailView",
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const rootStore = useRootStore();
		const toast = useToast();
		const i18n = useI18n();
		const assistant = use(createAppAssistantHandoff)();
		const projectId = computed(() => String(route.params.projectId));
		const appId = computed(() => String(route.params.appId));
		const showEditor = ref(!assistant.available.value);
		const section = computed({
			get: () => typeof route.query.section === "string" ? route.query.section : "preview",
			set: (value) => {
				router.replace({ query: {
					...route.query,
					section: value === "preview" ? void 0 : value
				} });
			}
		});
		onMounted(async () => {
			if (showEditor.value) return;
			const originRoute = router.currentRoute.value;
			let app;
			try {
				app = await getApp(rootStore.restApiContext, projectId.value, appId.value);
			} catch (error) {
				if (router.currentRoute.value !== originRoute) return;
				if (error instanceof ResponseError) {
					if (error.httpStatusCode === 404) {
						await router.replace({
							name: PROJECT_APPS,
							params: { projectId: projectId.value }
						});
						return;
					}
					if (error.httpStatusCode === 403) {
						await router.replace({
							name: VIEWS.PROJECTS_WORKFLOWS,
							params: { projectId: projectId.value }
						});
						return;
					}
				}
				toast.showError(error, i18n.baseText("apps.detail.loadError"));
				await router.replace({
					name: PROJECT_APPS,
					params: { projectId: projectId.value }
				});
				return;
			}
			if (router.currentRoute.value !== originRoute) return;
			if (!await assistant.openApp({
				projectId: projectId.value,
				appId: appId.value,
				appName: app.name
			}) && router.currentRoute.value === originRoute) showEditor.value = true;
		});
		function onDeleted() {
			router.push({
				name: PROJECT_APPS,
				params: { projectId: projectId.value }
			});
		}
		return (_ctx, _cache) => {
			return showEditor.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.page)
			}, [createVNode(AppView_default, {
				section: section.value,
				"onUpdate:section": _cache[0] || (_cache[0] = ($event) => section.value = $event),
				"project-id": projectId.value,
				"app-id": appId.value,
				onDeleted
			}, null, 8, [
				"section",
				"project-id",
				"app-id"
			])], 2)) : (openBlock(), createElementBlock("div", _hoisted_1));
		};
	}
}), [["__cssModules", { "$style": { page: "_page_dz58o_1" } }]]);
export { AppDetailView_default as default };
