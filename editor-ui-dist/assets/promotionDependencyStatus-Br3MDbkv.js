// ../../modules/promotions/frontend/src/promotionDependencyStatus.ts
/** The status of each group of a Promote. The key is the last part of the label key. */
var PROMOTE_GROUP_STATUS = {
	"other-project": "otherProject",
	"outside-access": "outside",
	personal: "personal"
};
var PROMOTE_STATUS_STYLES = {
	otherProject: {
		tone: "neutral",
		icon: "circle-minus"
	},
	outside: {
		tone: "neutral",
		icon: "lock"
	},
	personal: {
		tone: "warning",
		icon: "circle-alert"
	}
};
var isPromoteGroup = (group) => Object.hasOwn(PROMOTE_GROUP_STATUS, group);
/** `undefined` for a group that a Promote does not use. */
function promoteGroupStatus(group) {
	if (!isPromoteGroup(group)) return void 0;
	const key = PROMOTE_GROUP_STATUS[group];
	return {
		key,
		...PROMOTE_STATUS_STYLES[key]
	};
}
export { PROMOTE_STATUS_STYLES as n, promoteGroupStatus as r, PROMOTE_GROUP_STATUS as t };
