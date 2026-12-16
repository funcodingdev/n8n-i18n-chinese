import { $f as ref, Gf as init_reactivity_esm_bundler, Lf as watch, rd as useResizeObserver, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
// ../@n8n/composables/src/useElementOverflow.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
/**
* Whether the content is clipped along one axis. Re-checks on resize and when `sources` change.
* The element may mount later or be swapped (`v-if`): the observer follows the ref.
*/
function useElementOverflow(element, axis, sources = []) {
	const isOverflowing = ref(false);
	const update = () => {
		const el = element.value;
		if (!el) {
			isOverflowing.value = false;
			return;
		}
		isOverflowing.value = axis === "x" ? el.scrollWidth > el.clientWidth : el.scrollHeight > el.clientHeight;
	};
	useResizeObserver(element, update);
	watch([element, ...sources], update, { flush: "post" });
	return {
		isOverflowing,
		update
	};
}
export { useElementOverflow as t };
