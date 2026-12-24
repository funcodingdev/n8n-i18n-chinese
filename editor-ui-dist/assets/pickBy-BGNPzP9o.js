import { t as __commonJSMin } from "./rolldown-runtime-DpEnGzO4.js";
import { mi as require__getAllKeysIn, oa as require__arrayMap, si as require__basePickBy, ui as require__baseIteratee } from "./vendor-DVQduz7e.js";
// ../../../node_modules/.pnpm/lodash@4.18.1_patch_hash=e223d65bf347470fa0c05daa1452b305f500486ec18e73333415a26152d74322/node_modules/lodash/pickBy.js
var require_pickBy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var arrayMap = require__arrayMap();
	var baseIteratee = require__baseIteratee();
	var basePickBy = require__basePickBy();
	var getAllKeysIn = require__getAllKeysIn();
	/**
	* Creates an object composed of the `object` properties `predicate` returns
	* truthy for. The predicate is invoked with two arguments: (value, key).
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Object
	* @param {Object} object The source object.
	* @param {Function} [predicate=_.identity] The function invoked per property.
	* @returns {Object} Returns the new object.
	* @example
	*
	* var object = { 'a': 1, 'b': '2', 'c': 3 };
	*
	* _.pickBy(object, _.isNumber);
	* // => { 'a': 1, 'c': 3 }
	*/
	function pickBy(object, predicate) {
		if (object == null) return {};
		var props = arrayMap(getAllKeysIn(object), function(prop) {
			return [prop];
		});
		predicate = baseIteratee(predicate);
		return basePickBy(object, props, function(value, path) {
			return predicate(value, path[0]);
		});
	}
	module.exports = pickBy;
}));
export { require_pickBy as t };
