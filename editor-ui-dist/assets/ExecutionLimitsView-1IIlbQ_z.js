import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Wo as useRouter, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Jm as useDocumentTitle, MD as useSettingsStore, SL as SettingsLayout_default, fz as _plugin_vue_export_helper_default, wD as VIEWS, xL as SettingsPageHeader_default, xz as useI18n } from "./app-f9PnIkQ4.js";
// ../../modules/execution-limits/frontend/src/views/ExecutionLimitsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ExecutionLimitsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ExecutionLimitsView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const settingsStore = useSettingsStore();
		const documentTitle = useDocumentTitle({ releaseChannel: settingsStore.settings.releaseChannel });
		function onBack() {
			router.push({ name: VIEWS.SECURITY_SETTINGS });
		}
		onMounted(() => {
			documentTitle.set(i18n.baseText("executionLimits.page.title"));
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.security"),
				class: normalizeClass(_ctx.$style.layout),
				onBack
			}, {
				default: withCtx(() => [createVNode(unref(SettingsPageHeader_default), {
					title: unref(i18n).baseText("executionLimits.page.title"),
					description: unref(i18n).baseText("executionLimits.page.description"),
					"show-docs-link": false
				}, null, 8, ["title", "description"])]),
				_: 1
			}, 8, ["back-label", "class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_1u06y_1" } }]]);
export { ExecutionLimitsView_default as default };
