import { YO as makePublicApiRequest, qO as ResponseError } from "./app-B14ub3uy.js";
// ../../modules/promotions/frontend/src/promotionsSettings.api.ts
var promotionsApiRoot = "/promotions";
var fetchPromotionRepositories = async (context, providerId, query = {}) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/providers/${encodeURIComponent(providerId)}/repositories`, query);
var fetchPromotionBranches = async (context, providerId, repositoryId, query = {}) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/providers/${encodeURIComponent(providerId)}/repositories/${encodeURIComponent(repositoryId)}/branches`, query);
async function fetchAllPages(fetchPage) {
	const items = [];
	let cursor;
	do {
		const page = await fetchPage(cursor);
		items.push(...page.data);
		cursor = page.nextCursor ?? void 0;
	} while (cursor);
	return items;
}
var fetchPromotionProvider = async (context, id) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/providers/${id}`);
var createPromotionProvider = async (context, payload) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/providers`, payload);
var updatePromotionProvider = async (context, id, payload) => await makePublicApiRequest(context, "PUT", `${promotionsApiRoot}/providers/${id}`, payload);
var deletePromotionProvider = async (context, id) => {
	await makePublicApiRequest(context, "DELETE", `${promotionsApiRoot}/providers/${id}`);
};
/** The API refuses to delete a provider that an environment still uses, in any scope. */
var deleteProviderIfUnused = async (context, id) => {
	try {
		await deletePromotionProvider(context, id);
	} catch (error) {
		if (error instanceof ResponseError && (error.httpStatusCode === 404 || error.httpStatusCode === 409)) return;
		throw error;
	}
};
var fetchPromotionEnvironments = async (context, filter = {}) => await fetchAllPages(async (cursor) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/environments`, {
	...filter,
	cursor
}));
/** Fetches live checkout state with the stored environment fields. */
var fetchPromotionEnvironment = async (context, id) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/environments/${encodeURIComponent(id)}`);
/** Projects in the Apply package whose IDs do not exist on this instance. */
var fetchMissingPromotionProjects = async (context, environmentId) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/environments/${encodeURIComponent(environmentId)}/missing-projects`);
var createPromotionEnvironment = async (context, payload) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/environments`, payload);
var updatePromotionEnvironment = async (context, id, payload) => await makePublicApiRequest(context, "PUT", `${promotionsApiRoot}/environments/${id}`, payload);
var deletePromotionEnvironment = async (context, id) => {
	await makePublicApiRequest(context, "DELETE", `${promotionsApiRoot}/environments/${id}`);
};
/** For a Promote environment, the server first removes the project from the instance Promote environment. */
var linkProjectToPromotionEnvironment = async (context, environmentId, projectId) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/environments/${encodeURIComponent(environmentId)}/projects/${encodeURIComponent(projectId)}`);
/** Connects the environment on the instance. For Git, this clones its branch. Safe to repeat. */
var connectPromotionCheckout = async (context, environmentId) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/environments/${environmentId}/connect`);
/** What an instance Promote leaves out. The instance Promote has no preview that lists it. */
var fetchPromoteCheck = async (context, environmentId) => await makePublicApiRequest(context, "GET", `${promotionsApiRoot}/environments/${encodeURIComponent(environmentId)}/promote/check`);
/** Promotes the whole instance through its instance Promote environment. */
var promotePackage = async (context, environmentId, payload) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/environments/${environmentId}/promote`, payload);
var applyPromotion = async (context, environmentId, payload) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/environments/${environmentId}/apply`, payload);
/** Resumes an apply that paused on unresolved bindings, once they are created. */
var continueApplyPromotion = async (context, environmentId, payload) => await makePublicApiRequest(context, "POST", `${promotionsApiRoot}/environments/${environmentId}/apply/continue`, payload);
export { updatePromotionEnvironment as _, createPromotionProvider as a, fetchMissingPromotionProjects as c, fetchPromotionEnvironment as d, fetchPromotionEnvironments as f, promotePackage as g, linkProjectToPromotionEnvironment as h, createPromotionEnvironment as i, fetchPromoteCheck as l, fetchPromotionRepositories as m, connectPromotionCheckout as n, deletePromotionEnvironment as o, fetchPromotionProvider as p, continueApplyPromotion as r, deleteProviderIfUnused as s, applyPromotion as t, fetchPromotionBranches as u, updatePromotionProvider as v };
