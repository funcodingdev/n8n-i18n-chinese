// src/features/agents/utils/comparison-format.ts
var tokenFormatter = new Intl.NumberFormat("en-US");
/** `0.4` is `40%`. One decimal at most. */
var formatRate = (rate) => `${Math.round(rate * 1e3) / 10}%`;
/** A small cost keeps four decimals, as the session usage does. A cost below the precision is `<$0.0001`. */
function formatCostUsd(usd) {
	if (usd === 0) return "$0";
	if (usd < 1e-4) return "<$0.0001";
	return `$${usd.toFixed(usd < .1 ? 4 : 2)}`;
}
var formatLatency = (ms) => `${(ms / 1e3).toFixed(1)}s`;
var formatTokens = (tokens) => tokenFormatter.format(Math.round(tokens));
/** A change as a percent, with its sign: `+25%`, `-62%`, `0%`. */
function formatSignedPercent(percent) {
	const rounded = Math.round(percent);
	return `${rounded > 0 ? "+" : ""}${rounded}%`;
}
/** Whether a change is good news. A change that is not known, or is zero, is neutral. */
function deltaTone(direction, change) {
	if (change === null || change === 0) return "neutral";
	return change > 0 === (direction === "higherIsBetter") ? "better" : "worse";
}
export { formatSignedPercent as a, formatRate as i, formatCostUsd as n, formatTokens as o, formatLatency as r, deltaTone as t };
