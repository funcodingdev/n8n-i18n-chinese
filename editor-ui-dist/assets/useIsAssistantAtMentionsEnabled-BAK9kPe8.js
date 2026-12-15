import { Au as useEventListener, Jd as init_runtime_core_esm_bundler, Lf as ref, Nd as computed, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
import { Fx as TELEMETRY_EVENT, JO as AI_ASSISTANT_AT_MENTIONS_FLAG, Uw as ONBOARDING_BUILDS_PROMPT_EXPERIMENT, kx as usePostHog, qf as getExperimentTelemetryPayload } from "./app-l3tm443v.js";
// src/features/ai/instanceAi/onboardingPromptTelemetry.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function createOnboardingPromptTracking(originalText, action, isSameOwner, telemetry) {
	let original = originalText.trim();
	const properties = getExperimentTelemetryPayload(ONBOARDING_BUILDS_PROMPT_EXPERIMENT, ONBOARDING_BUILDS_PROMPT_EXPERIMENT.variant, { onboarding_action: action });
	let replaced = false;
	const pending = ref(true);
	function report(event, payload) {
		try {
			telemetry.track(event, payload);
		} catch {}
	}
	return {
		isPending: () => pending.value,
		loaded() {
			report(TELEMETRY_EVENT.INSTANCE_AI.USER_LOADED_ONBOARDING_PROMPT_IN_ASSISTANT, properties);
		},
		userEdited(text, selectedAll) {
			if (text.trim() === original) replaced = false;
			else if (!text.trim() || selectedAll) replaced = true;
		},
		/** Snapshot the submitted draft before the owner can make another edit. */
		onAccepted(text, mode) {
			const change = text.trim() === original ? "unchanged" : replaced ? "replaced" : "edited";
			return () => {
				if (!pending.value || !isSameOwner()) return;
				pending.value = false;
				original = "";
				report(TELEMETRY_EVENT.INSTANCE_AI.ASSISTANT_ACCEPTED_ONBOARDING_PROMPT, {
					...properties,
					submission_mode: mode,
					prompt_change: change
				});
			};
		}
	};
}
function inputText(element) {
	if (element instanceof HTMLTextAreaElement) return element.value;
	return Array.from(element.childNodes, (line) => line.textContent ?? "").join("\n");
}
function hasFullSelection(element, text) {
	if (!text) return false;
	if (element instanceof HTMLTextAreaElement) return element.selectionStart === 0 && element.selectionEnd === text.length;
	const selection = element.ownerDocument.getSelection();
	return !!selection && !selection.isCollapsed && element.contains(selection.anchorNode) && element.contains(selection.focusNode) && selection.toString().replaceAll("\n", "") === text.replaceAll("\n", "");
}
/** Listen only to the onboarding composer. Clearing after a send is a model update, not a user edit. */
function useOnboardingPromptEdits(getInput, getTracking) {
	const input = computed(() => getTracking()?.isPending() ? getInput() : void 0);
	let selectedText;
	function recordEdit() {
		if (!input.value) return;
		const after = inputText(input.value);
		getTracking()?.userEdited(after, selectedText !== void 0 && selectedText !== after);
		selectedText = void 0;
	}
	useEventListener(input, [
		"beforeinput",
		"paste",
		"cut"
	], () => {
		const element = input.value;
		if (!element) return;
		const before = inputText(element);
		selectedText = hasFullSelection(element, before) ? before : void 0;
		if (selectedText !== void 0) queueMicrotask(() => {
			if (input.value === element && selectedText === before && inputText(element) !== before) recordEdit();
		});
	}, { capture: true });
	useEventListener(input, "input", recordEdit, { capture: true });
}
// src/features/ai/assistant-at-mentions/composables/useIsAssistantAtMentionsEnabled.ts
init_runtime_core_esm_bundler();
function useIsAssistantAtMentionsEnabled() {
	const posthog = usePostHog();
	return computed(() => posthog.isFeatureEnabled(AI_ASSISTANT_AT_MENTIONS_FLAG));
}
export { createOnboardingPromptTracking as n, useOnboardingPromptEdits as r, useIsAssistantAtMentionsEnabled as t };
