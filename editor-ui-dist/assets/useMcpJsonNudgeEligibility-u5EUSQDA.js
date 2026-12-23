import { AD as useUsersStore, mt as MCP_JSON_NUDGE_CALLOUT, vn as useMCPStore } from "./app-B14ub3uy.js";
// src/experiments/mcpJsonNudge/composables/useMcpJsonNudgeEligibility.ts
var IMPRESSION_CAP = 2;
function useMcpJsonNudgeEligibility() {
	const mcpStore = useMCPStore();
	const usersStore = useUsersStore();
	function canShow() {
		const impressions = usersStore.currentUser?.settings?.mcpJsonNudge?.impressions ?? 0;
		return !mcpStore.mcpAccessEnabled && impressions < IMPRESSION_CAP && !usersStore.isCalloutDismissed("MCP_JSON_NUDGE");
	}
	async function recordImpression() {
		const impressions = (usersStore.currentUser?.settings?.mcpJsonNudge?.impressions ?? 0) + 1;
		if (usersStore.currentUser?.settings) usersStore.currentUser.settings.mcpJsonNudge = { impressions };
		await usersStore.updateUserSettings({ mcpJsonNudge: { impressions } });
	}
	async function dismissForever() {
		usersStore.setCalloutDismissed(MCP_JSON_NUDGE_CALLOUT);
		await usersStore.updateUserSettings({ dismissedCallouts: {
			...usersStore.currentUser?.settings?.dismissedCallouts,
			[MCP_JSON_NUDGE_CALLOUT]: true
		} });
	}
	return {
		canShow,
		recordImpression,
		dismissForever
	};
}
export { useMcpJsonNudgeEligibility as t };
