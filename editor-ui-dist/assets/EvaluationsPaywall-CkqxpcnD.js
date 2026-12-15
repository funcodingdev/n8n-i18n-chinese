import { Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, kf as init_reactivity_esm_bundler, sf as openBlock } from "./vendor-BmMVt6si.js";
import { Dy as COMMUNITY_PLUS_ENROLLMENT_MODAL, FI as useI18n, FT as useSettingsStore, Nw as EVALUATIONS_WIZARD_SIDEPANEL_EXPERIMENT, SF as N8nEmptyState_default, Yv as useUIStore, kx as usePostHog } from "./app-l3tm443v.js";
// src/experiments/evaluationsWizardSidepanel/useEvaluationsWizardSidepanelExperiment.ts
init_runtime_core_esm_bundler();
function useEvaluationsWizardSidepanelExperiment() {
	const posthogStore = usePostHog();
	const settingsStore = useSettingsStore();
	return { isFeatureEnabled: computed(() => settingsStore.settings.evaluation?.configEvalsEnabled === true || posthogStore.getVariant(EVALUATIONS_WIZARD_SIDEPANEL_EXPERIMENT.name) === EVALUATIONS_WIZARD_SIDEPANEL_EXPERIMENT.variant) };
}
// src/features/ai/evaluation.ee/components/Paywall/EvaluationsPaywall.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/ai/evaluation.ee/components/Paywall/EvaluationsPaywall.vue
var EvaluationsPaywall_default = /* @__PURE__ */ defineComponent({
	__name: "EvaluationsPaywall",
	setup(__props) {
		const i18n = useI18n();
		const uiStore = useUIStore();
		const goToUpgrade = async () => {
			uiStore.openModalWithData({
				name: COMMUNITY_PLUS_ENROLLMENT_MODAL,
				data: { customHeading: void 0 }
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nEmptyState_default), {
				"data-test-id": "evaluations-unlicensed",
				heading: unref(i18n).baseText("evaluations.paywall.title"),
				description: unref(i18n).baseText("evaluations.paywall.description"),
				"button-text": unref(i18n).baseText("evaluations.paywall.cta"),
				onClick: goToUpgrade
			}, null, 8, [
				"heading",
				"description",
				"button-text"
			]);
		};
	}
});
export { useEvaluationsWizardSidepanelExperiment as n, EvaluationsPaywall_default as t };
