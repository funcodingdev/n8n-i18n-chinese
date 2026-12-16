import { cf as h, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
// ../../modules/promotions/frontend/src/promotionResult.ts
init_runtime_core_esm_bundler();
/** Returns the URL when it uses http or https. */
function httpUrl(value) {
	if (!value) return void 0;
	try {
		const url = new URL(value);
		return url.protocol === "http:" || url.protocol === "https:" ? url.href : void 0;
	} catch {
		return;
	}
}
/** Renders the translated sentence when the warning has a safe link. */
function warningSegments(warning, reviewNotRecorded) {
	const url = httpUrl(warning.linkUrl);
	if (!url) return [{
		kind: "text",
		text: warning.message
	}];
	const [before, after = ""] = reviewNotRecorded.split("%%url%%");
	return [
		...before ? [{
			kind: "text",
			text: before
		}] : [],
		{
			kind: "link",
			url
		},
		...after ? [{
			kind: "text",
			text: after
		}] : []
	];
}
var externalLink = (href, label) => h("a", {
	href,
	target: "_blank",
	rel: "noopener noreferrer",
	style: { textDecoration: "underline" }
}, label);
/** How many confirmed dependencies a Promote left out. Empty when it left out none. */
function notIncludedNote(i18n, { missingDependencies }) {
	const count = missingDependencies.length;
	return count > 0 ? i18n.baseText("promotions.result.notIncluded", {
		adjustToNumber: count,
		interpolate: { count: String(count) }
	}) : "";
}
/** Toast body for a selection promote. A link or a warning keeps the toast open. */
function promoteSuccessToast(result, text) {
	const warnings = result.warnings ?? [];
	const mergeRequestUrl = httpUrl(result.review?.webUrl);
	if (!mergeRequestUrl && warnings.length === 0) return { message: [text.pushed, text.notIncluded].filter(Boolean).join(" ") };
	const [before, after = ""] = text.mergeRequestOpened.split("%%url%%");
	const summary = mergeRequestUrl ? [
		before,
		externalLink(mergeRequestUrl, text.mergeRequest),
		after
	] : [text.pushed];
	return {
		message: h("div", [
			h("div", summary),
			...text.notIncluded ? [h("div", text.notIncluded)] : [],
			...warnings.map((warning) => h("div", warningNodes(warning, text.reviewNotRecorded, text.mergeRequest)))
		]),
		duration: 0
	};
}
var warningNodes = (warning, reviewNotRecorded, linkLabel) => warningSegments(warning, reviewNotRecorded).map((segment) => segment.kind === "link" ? externalLink(segment.url, linkLabel) : segment.text);
/**
* Appends how many folders an Apply created, how many workflows and folders it moved within their
* projects, and how many folders it renamed, so prod does not change without notice. Moved
* workflows are part of the updated count.
*/
function withFolderNotes(i18n, message, { workflows, folders }) {
	const folderCount = (count) => i18n.baseText("promotions.applied.moved.folders", {
		adjustToNumber: count,
		interpolate: { count: String(count) }
	});
	const notes = message ? [message] : [];
	if (folders.created > 0) notes.push(i18n.baseText("promotions.applied.created", { interpolate: { folders: folderCount(folders.created) } }));
	if (workflows.moved + folders.moved > 0) notes.push(i18n.baseText("promotions.applied.moved", { interpolate: {
		workflows: i18n.baseText("promotions.applied.moved.workflows", {
			adjustToNumber: workflows.moved,
			interpolate: { count: String(workflows.moved) }
		}),
		folders: folderCount(folders.moved)
	} }));
	if (folders.renamed > 0) notes.push(i18n.baseText("promotions.applied.renamed", { interpolate: { folders: folderCount(folders.renamed) } }));
	return notes.join(" ");
}
/** How many confirmed dependencies are still missing after an Apply. Empty when none is. */
function stillMissingNote(i18n, { missingDependencies }) {
	const count = missingDependencies.length;
	return count > 0 ? i18n.baseText("promotions.applied.stillMissing", {
		adjustToNumber: count,
		interpolate: { count: String(count) }
	}) : "";
}
export { warningSegments as a, stillMissingNote as i, notIncludedNote as n, withFolderNotes as o, promoteSuccessToast as r, httpUrl as t };
