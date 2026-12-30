// ../../modules/promotions/frontend/src/promotionReviewChanges.ts
/**
* The changes that the Changes tab of a review loaded. The Issues tab reads them, so the two tabs
* show one answer of the server: the count and the list agree, and both describe the head commit
* that the reviewer approves. The inbox shows one review at a time, so one entry is sufficient.
*/
var loaded = null;
function setLoadedReviewChanges(reviewId, changes) {
	loaded = {
		reviewId,
		changes
	};
}
/** The Changes tab calls this before each load and when it goes away, so no old answer stays. */
function clearLoadedReviewChanges() {
	loaded = null;
}
function getLoadedReviewChanges(reviewId) {
	return loaded?.reviewId === reviewId ? loaded.changes : void 0;
}
export { getLoadedReviewChanges as n, setLoadedReviewChanges as r, clearLoadedReviewChanges as t };
