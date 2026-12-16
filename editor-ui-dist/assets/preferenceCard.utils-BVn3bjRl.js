import { AA as instanceAiEventSchema, Dj as aiPreferenceScopeSchema } from "./app-CZfoQdN6.js";
// src/features/ai/instanceAi/preferenceCard.utils.ts
var SAVE_USER_PREFERENCE_TOOL_NAME = "save_user_preference";
/** True only for the fact the card endpoints return. The card moves on nothing else,
*  so a 2xx body without it counts as a failure rather than a state change. */
function isPreferenceCardEvent(value) {
	const parsed = instanceAiEventSchema.safeParse(value);
	return parsed.success && parsed.data.type === "preference-card";
}
/** True only for a tool result that wrote a row. A refusal (`ok: false`) and a
*  call that is still running both fail this check. */
function isSavedPreferenceResult(result) {
	if (typeof result !== "object" || result === null) return false;
	if (!("ok" in result) || result.ok !== true) return false;
	if (!("preference" in result)) return false;
	const preference = result.preference;
	if (typeof preference !== "object" || preference === null) return false;
	return "id" in preference && typeof preference.id === "string" && "content" in preference && typeof preference.content === "string" && "scope" in preference && aiPreferenceScopeSchema.safeParse(preference.scope).success;
}
/** True for a tool result that refused the write. Any non-empty reason counts. */
function isRejectedPreferenceResult(result) {
	if (typeof result !== "object" || result === null) return false;
	if (!("ok" in result) || result.ok !== false) return false;
	return "reason" in result && typeof result.reason === "string" && result.reason.length > 0;
}
/** A finished `save_user_preference` call, saved or refused. In flight has no card. */
function isPreferenceWriteOutcome(tc) {
	if (tc.toolName !== "save_user_preference" || tc.isLoading) return false;
	return isSavedPreferenceResult(tc.result) || isRejectedPreferenceResult(tc.result) || typeof tc.error === "string";
}
/** The card's state, text and scope, from the tool result plus any later fact.
*  Only the save tool's result counts: another tool may answer in the same shape.
*  A fact that names a scope wins over the result, so a move shows after a reload. */
function resolvePreferenceCard(tc) {
	if (tc.toolName !== "save_user_preference") return null;
	if (!isSavedPreferenceResult(tc.result)) return null;
	const saved = tc.result.preference;
	const later = tc.preferenceCard;
	const scope = later?.scope ?? saved.scope;
	const projectId = later?.scope ? later.projectId ?? null : saved.projectId ?? null;
	return {
		state: later?.state ?? "saved",
		preferenceId: saved.id,
		content: later?.content ?? saved.content,
		scope,
		projectId: scope === "project" ? projectId : null,
		userId: saved.userId ?? null
	};
}
/** The refusal the card shows. A tool that threw counts as `failed` with no message.
*  An interrupted call may have saved the row, so it is `interrupted`, not `failed`. */
function resolvePreferenceRejection(tc) {
	if (tc.toolName !== "save_user_preference" || tc.isLoading) return null;
	const attempted = typeof tc.args.content === "string" ? tc.args.content.trim() : "";
	const content = attempted.length > 0 ? attempted : void 0;
	if (isRejectedPreferenceResult(tc.result)) {
		const message = typeof tc.result.message === "string" && tc.result.message.trim().length > 0 ? tc.result.message : void 0;
		return {
			reason: tc.result.reason,
			message,
			content
		};
	}
	if (tc.result === void 0 && tc.interrupted) return {
		reason: "interrupted",
		content
	};
	if (tc.result === void 0 && typeof tc.error === "string") return {
		reason: "failed",
		content
	};
	return null;
}
export { isSavedPreferenceResult as a, isRejectedPreferenceResult as i, isPreferenceCardEvent as n, resolvePreferenceCard as o, isPreferenceWriteOutcome as r, resolvePreferenceRejection as s, SAVE_USER_PREFERENCE_TOOL_NAME as t };
