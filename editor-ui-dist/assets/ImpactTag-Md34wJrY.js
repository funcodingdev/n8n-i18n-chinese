import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { FI as useI18n, rI as N8nBadge_default } from "./app-l3tm443v.js";
// src/features/settings/migrationReport/constants.ts
/** General breaking-changes docs for the target major version. */
var BREAKING_CHANGES_DOCUMENTATION_URL = "https://docs.n8n.io/changelog/v30-breaking-changes";
/** The target version as users read it, for example `3.0.0`. */
var TARGET_VERSION_DISPLAY = `2.0.0`;
// src/features/settings/migrationReport/components/ImpactTag.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
// src/features/settings/migrationReport/components/ImpactTag.vue
var ImpactTag_default = /* @__PURE__ */ defineComponent({
	name: "ImpactTag",
	__name: "ImpactTag",
	props: { impact: {} },
	setup(__props) {
		const i18n = useI18n();
		const labels = computed(() => ({
			upgradeBlocked: i18n.baseText("settings.migrationReport.impact.upgradeBlocked"),
			executionsFail: i18n.baseText("settings.migrationReport.impact.executionsFail"),
			executionsMightFail: i18n.baseText("settings.migrationReport.impact.executionsMightFail"),
			behaviorChanges: i18n.baseText("settings.migrationReport.impact.behaviorChanges"),
			capabilityRemoved: i18n.baseText("settings.migrationReport.impact.capabilityRemoved")
		}));
		const badgeVariants = {
			upgradeBlocked: "danger",
			executionsFail: "danger",
			executionsMightFail: "warning",
			behaviorChanges: "warning",
			capabilityRemoved: "outline"
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nBadge_default), {
				variant: badgeVariants[__props.impact],
				"data-test-id": "migration-rule-impact-tag"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(labels.value[__props.impact]), 1)]),
				_: 1
			}, 8, ["variant"]);
		};
	}
});
export { BREAKING_CHANGES_DOCUMENTATION_URL as n, TARGET_VERSION_DISPLAY as r, ImpactTag_default as t };
