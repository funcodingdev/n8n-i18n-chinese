import { ar as convertToDisplayDate, bz as i18n } from "./app-B14ub3uy.js";
// src/features/ai/instanceAi/cloudBrowserAgents.ts
/** True when the agent node is a cloud browser sub-agent. The chat does not show its steps. */
function isCloudBrowserAgent(node) {
	return node.kind === "cloud-browser";
}
/** A resource decision raised by the cloud browser agent. It gets its own floating card. */
function isCloudBrowserResourceDecision(item) {
	return item.toolCall.confirmation.inputType === "resource-decision" && isCloudBrowserAgent(item.agentNode);
}
/** The date the user saved a login, as the user reads it: "today", or a date such as "Nov 12". */
function formatSavedLoginDate(savedAt) {
	if (new Date(savedAt).toDateString() === (/* @__PURE__ */ new Date()).toDateString()) return i18n.baseText("instanceAi.cloudBrowser.savedLoginToday");
	return convertToDisplayDate(savedAt).date;
}
export { isCloudBrowserAgent as n, isCloudBrowserResourceDecision as r, formatSavedLoginDate as t };
