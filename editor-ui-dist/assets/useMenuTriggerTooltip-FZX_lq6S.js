import { Qf as init_reactivity_esm_bundler, Wf as watch, _f as init_runtime_core_esm_bundler, nf as computed, op as ref, rp as onScopeDispose } from "./vendor-DVQduz7e.js";
// src/app/composables/useMenuTriggerTooltip.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Turns off the tooltip of a menu trigger while the menu is open, and for a
* moment after it closes. Closing the menu returns focus to the trigger, which
* would show the tooltip at once.
*/
function useMenuTriggerTooltip(open) {
	const isSuppressed = ref(false);
	let suppressTimeout;
	watch(open, (isOpen, wasOpen) => {
		if (isOpen || !wasOpen) return;
		clearTimeout(suppressTimeout);
		isSuppressed.value = true;
		suppressTimeout = setTimeout(() => {
			isSuppressed.value = false;
		}, 600);
	});
	onScopeDispose(() => clearTimeout(suppressTimeout));
	return { isTooltipDisabled: computed(() => open.value || isSuppressed.value) };
}
export { useMenuTriggerTooltip as t };
