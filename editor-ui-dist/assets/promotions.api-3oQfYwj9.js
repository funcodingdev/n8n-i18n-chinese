import { oO as makePublicApiRequest, sO as makeRestApiRequest } from "./app-CZfoQdN6.js";
// ../../modules/promotions/frontend/src/promotions.api.ts
async function getPromotionPreview(context, projectId, direction) {
	return await makePublicApiRequest(context, "GET", `/promotions/projects/${projectId}/changes/${direction}`);
}
async function getPromotionResourceDetails(context, projectId, direction, payload) {
	return await makePublicApiRequest(context, "POST", `/promotions/projects/${projectId}/changes/${direction}/details`, payload);
}
/** The preview of a whole-instance Apply from an instance Apply environment. */
async function getPromotionEnvironmentChanges(context, environmentId) {
	return await makePublicApiRequest(context, "GET", `/promotions/environments/${environmentId}/changes`);
}
async function getPromotionEnvironmentDetails(context, environmentId, payload) {
	return await makePublicApiRequest(context, "POST", `/promotions/environments/${environmentId}/changes/details`, payload);
}
async function getPromotionReviewChanges(context, reviewId) {
	return await makeRestApiRequest(context, "GET", `/promotions/reviews/${reviewId}/changes`);
}
async function getPromotionReviewDetails(context, reviewId, payload) {
	return await makeRestApiRequest(context, "POST", `/promotions/reviews/${reviewId}/changes/details`, payload);
}
async function promoteProjectSelection(context, projectId, payload) {
	return await makePublicApiRequest(context, "POST", `/promotions/projects/${projectId}/promote`, payload);
}
/** Applies only the chosen workflows into the destination project. */
async function applyProjectSelection(context, projectId, payload) {
	return await makePublicApiRequest(context, "POST", `/promotions/projects/${projectId}/apply`, payload);
}
/** Resumes a selective apply that paused on unresolved bindings, once they are created. */
async function continueApplyProjectSelection(context, projectId, payload) {
	return await makePublicApiRequest(context, "POST", `/promotions/projects/${projectId}/apply/continue`, payload);
}
async function getPromotionSettings(context) {
	return await makePublicApiRequest(context, "GET", "/promotions/settings");
}
/** Sends only the changed settings, so another admin's newer change to the others stays. */
async function updatePromotionSettings(context, changes) {
	return await makePublicApiRequest(context, "PATCH", "/promotions/settings", changes);
}
export { getPromotionPreview as a, getPromotionReviewDetails as c, updatePromotionSettings as d, getPromotionEnvironmentDetails as i, getPromotionSettings as l, continueApplyProjectSelection as n, getPromotionResourceDetails as o, getPromotionEnvironmentChanges as r, getPromotionReviewChanges as s, applyProjectSelection as t, promoteProjectSelection as u };
