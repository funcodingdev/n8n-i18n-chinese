import { DF as isRecord } from "./app-CZfoQdN6.js";
// src/features/ai/shared/agentsChat/replyFiles.ts
function isToolOutputFile(value) {
	return isRecord(value) && typeof value.fileId === "string" && typeof value.fileName === "string" && typeof value.mimeType === "string" && typeof value.sizeBytes === "number";
}
function readFiles(result) {
	if (!isRecord(result) || result.ok !== true) return [];
	if (Array.isArray(result.files)) return result.files.filter(isToolOutputFile);
	if (!Array.isArray(result.results)) return [];
	return result.results.flatMap((entry) => isRecord(entry) ? readFiles(entry.result) : []);
}
/** The files of an interactive card. The resume output has only the user's answer, so they stay in the suspend payload. */
function readSuspendFiles(payload) {
	if (!isRecord(payload) || payload.type !== "integration_action") return [];
	return Array.isArray(payload.files) ? payload.files.filter(isToolOutputFile) : [];
}
/** The files that the agent sent with its reply through the n8n Chat `respond` action. */
function getReplyAttachments(toolCall) {
	if (toolCall.tool !== "chat_action") return [];
	return [...readSuspendFiles(toolCall.suspendPayload), ...readFiles(toolCall.output)];
}
/** The reply files of a tool call that are not in `known` yet. Each file comes one time. */
function newReplyAttachments(known, toolCall) {
	const seen = new Set(known?.map((attachment) => attachment.fileId));
	return getReplyAttachments(toolCall).filter((file) => {
		if (seen.has(file.fileId)) return false;
		seen.add(file.fileId);
		return true;
	});
}
/** Add the reply files of a tool call to the message. */
function addReplyAttachments(message, toolCall) {
	const added = newReplyAttachments(message.attachments, toolCall);
	if (added.length > 0) message.attachments = [...message.attachments ?? [], ...added];
}
export { isToolOutputFile as n, newReplyAttachments as r, addReplyAttachments as t };
