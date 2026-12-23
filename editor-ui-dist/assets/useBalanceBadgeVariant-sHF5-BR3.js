import { Qf as init_reactivity_esm_bundler, Wf as watch, Zu as useElementVisibility, _f as init_runtime_core_esm_bundler, lp as shallowRef, nf as computed } from "./vendor-DVQduz7e.js";
import { i_ as useAiGatewayStore } from "./app-B14ub3uy.js";
import { n as getBalanceLevel, r as useGatewayCreditsTopUpNudgesStore } from "./balance-OoyrNWpE.js";
// src/experiments/gatewayCreditsTopUpNudges/composables/useBalanceBadgeVariant.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** Badge color of the Gateway credits balance: warning when low, danger when empty. */
function useBalanceBadgeVariant() {
	const aiGatewayStore = useAiGatewayStore();
	const experimentStore = useGatewayCreditsTopUpNudgesStore();
	const level = computed(() => getBalanceLevel(aiGatewayStore.balance));
	const variant = computed(() => {
		if (!experimentStore.shouldShowNudges) return "success";
		if (level.value === "empty") return "danger";
		if (level.value === "low") return "warning";
		return "success";
	});
	/**
	* Tracks the exposure when the balance is low while the Gateway credits row
	* is on screen. A row in a closed menu or below a scrolled list does not count.
	* Call it from the setup of a view that lists the settings items, and pass
	* the returned callback as the template ref of each item component.
	*/
	function trackExposureWhenLow() {
		const badgeRow = shallowRef(null);
		const isVisible = useElementVisibility(badgeRow);
		watch([level, isVisible], ([value, visible]) => {
			if (visible && (value === "low" || value === "empty")) experimentStore.trackExposure("settings_badge");
		}, { immediate: true });
		return function setItemRef(itemId, el) {
			if (itemId !== "settings-n8n-connect") return;
			badgeRow.value = el instanceof Element ? null : el;
		};
	}
	return {
		variant,
		trackExposureWhenLow
	};
}
export { useBalanceBadgeVariant as t };
