// ../../@n8n/utils/src/search/matches-all-terms.ts
var FOLDED_LETTERS = {
	æ: "ae",
	đ: "d",
	ð: "d",
	ħ: "h",
	ı: "i",
	ł: "l",
	ø: "o",
	œ: "oe",
	ß: "ss",
	þ: "th"
};
var normalize = (value) => value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[æđðħıłøœßþ]/g, (letter) => FOLDED_LETTERS[letter] ?? letter);
/** Splits a search query into terms on whitespace. */
function splitSearchTerms(query) {
	return query.split(/\s+/).filter(Boolean);
}
/**
* Returns true when each term of `query` occurs in at least one of `fields`.
* Case and diacritics are ignored, so "jose doe" matches "José" + "Doe".
*/
function matchesAllTerms(query, fields) {
	const terms = splitSearchTerms(normalize(query));
	if (terms.length === 0) return true;
	const haystacks = fields.filter((field) => !!field).map(normalize);
	return terms.every((term) => haystacks.some((haystack) => haystack.includes(term)));
}
export { matchesAllTerms as t };
