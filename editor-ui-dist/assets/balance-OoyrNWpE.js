import { Qf as init_reactivity_esm_bundler, Wf as watch, _f as init_runtime_core_esm_bundler, nf as computed, op as ref, vo as defineStore } from "./vendor-DVQduz7e.js";
import { AE as GATEWAY_CREDITS_TOP_UP_NUDGES_EXPERIMENT, OC as TELEMETRY_EVENT, OD as useTelemetry, SC as usePostHog, om as getExperimentTelemetryPayload, rI as STORES } from "./app-B14ub3uy.js";
// src/experiments/gatewayCreditsTopUpNudges/stores/gatewayCreditsTopUpNudges.store.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var useGatewayCreditsTopUpNudgesStore = defineStore(STORES.EXPERIMENT_GATEWAY_CREDITS_TOP_UP_NUDGES, () => {
	const posthogStore = usePostHog();
	const telemetry = useTelemetry();
	const exposedPlacements = /* @__PURE__ */ new Set();
	const pendingPlacements = /* @__PURE__ */ new Set();
	/** The chat card of each chat placement. */
	const chatNudges = ref({});
	const nudgedChats = /* @__PURE__ */ new Set();
	const experimentVariant = computed(() => {
		const variant = posthogStore.getVariant(GATEWAY_CREDITS_TOP_UP_NUDGES_EXPERIMENT.name);
		return variant === GATEWAY_CREDITS_TOP_UP_NUDGES_EXPERIMENT.control || variant === GATEWAY_CREDITS_TOP_UP_NUDGES_EXPERIMENT.variant ? variant : null;
	});
	const shouldShowNudges = computed(() => experimentVariant.value === GATEWAY_CREDITS_TOP_UP_NUDGES_EXPERIMENT.variant);
	/**
	* Call when a nudge applies, before the variant decides whether to show it,
	* so that the control group is counted too.
	*/
	function trackExposure(placement) {
		const variant = experimentVariant.value;
		if (exposedPlacements.has(placement)) return;
		if (!variant) {
			pendingPlacements.add(placement);
			return;
		}
		exposedPlacements.add(placement);
		telemetry.track(TELEMETRY_EVENT.CREDENTIALS.GATEWAY_CREDITS_TOP_UP_NUDGE_EXPOSED, getExperimentTelemetryPayload(GATEWAY_CREDITS_TOP_UP_NUDGES_EXPERIMENT, variant, { placement }));
	}
	watch(experimentVariant, () => {
		const placements = [...pendingPlacements];
		pendingPlacements.clear();
		placements.forEach(trackExposure);
	});
	/** False when the flag is off for the user or not loaded yet. */
	const isInExperiment = computed(() => experimentVariant.value !== null);
	function isChatNudgeClaimed(placement, chatKey) {
		return nudgedChats.has(`${placement}:${chatKey}`);
	}
	/** Marks the chat as nudged. Returns false when it already was. */
	function claimChatNudge(placement, chatKey) {
		if (isChatNudgeClaimed(placement, chatKey)) return false;
		nudgedChats.add(`${placement}:${chatKey}`);
		return true;
	}
	function setChatNudge(placement, nudge) {
		chatNudges.value = {
			...chatNudges.value,
			[placement]: nudge
		};
	}
	return {
		isInExperiment,
		shouldShowNudges,
		trackExposure,
		chatNudges,
		isChatNudgeClaimed,
		claimChatNudge,
		setChatNudge
	};
});
/** Undefined while the wallet is not loaded. */
function getBalanceLevel(balance) {
	if (balance === void 0) return void 0;
	if (balance <= 0) return "empty";
	return balance < .5 ? "low" : "ok";
}
/** An unknown amount shows as $0.00. */
function formatUsd(amount) {
	const clamped = Math.max(amount ?? 0, 0);
	if (clamped > 0 && clamped < .001) return "<$0.001";
	const decimals = clamped > 0 && clamped < .01 ? 3 : 2;
	const factor = 10 ** decimals;
	const scaled = Number((clamped * factor).toPrecision(12));
	return `$${(Math.floor(scaled) / factor).toFixed(decimals)}`;
}
export { getBalanceLevel as n, useGatewayCreditsTopUpNudgesStore as r, formatUsd as t };
