import { $f as ref, Gf as init_reactivity_esm_bundler, Lf as watch, hf as nextTick, op as toValue, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
// src/features/ai/assistant-at-mentions/composables/useAssistantAtMentions.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Characters that open the mention picker when typed. Japanese IMEs, and CJK
* IMEs in full-width mode, emit the fullwidth `＠` (U+FF20) for the `@` key.
*/
var MENTION_TRIGGER_CHARACTERS = /* @__PURE__ */ new Set(["@", "＠"]);
function isMentionTrigger(character) {
	return character !== void 0 && MENTION_TRIGGER_CHARACTERS.has(character);
}
function findLastMentionTriggerIndex(text) {
	for (let index = text.length - 1; index >= 0; index--) if (isMentionTrigger(text[index])) return index;
	return -1;
}
/** True at the start of the text or after whitespace. */
function isMentionBoundary(text, triggerIndex) {
	return triggerIndex === 0 || /\s/.test(text[triggerIndex - 1] ?? "");
}
/**
* Remove a typed trigger and its query. Also remove one following space when
* the trigger starts the text or follows whitespace. That space would stay
* in the draft.
*/
function textWithoutTypedRange(text, range) {
	const end = isMentionBoundary(text, range.start) && text[range.end] === " " ? range.end + 1 : range.end;
	return text.slice(0, range.start) + text.slice(end);
}
function useAssistantAtMentions(options) {
	const menuOpen = ref(false);
	const query = ref("");
	const activeRange = ref();
	const savedSelection = ref({
		start: 0,
		end: 0
	});
	const dismissedTypedTriggerIndex = ref();
	let updatingTextInternally = false;
	let openSource;
	function updateText(value) {
		updatingTextInternally = true;
		options.text.value = value;
		updatingTextInternally = false;
	}
	function markOpened(source) {
		if (openSource !== void 0) return;
		openSource = source;
		menuOpen.value = true;
		options.onOpened?.(source);
	}
	function close(rememberTypedTrigger = false, reason = "closed_menu") {
		const range = activeRange.value;
		if (rememberTypedTrigger && range?.origin === "typed") dismissedTypedTriggerIndex.value = range.start;
		if (range) options.onClosed?.({
			source: openSource ?? range.origin,
			reason
		});
		openSource = void 0;
		menuOpen.value = false;
		query.value = "";
		activeRange.value = void 0;
	}
	function saveSelection() {
		const input = options.getInputElement();
		if (!input) return;
		savedSelection.value = {
			start: input.selectionStart,
			end: input.selectionEnd
		};
	}
	function openTypedRange(triggerIndex, caret, initialQuery = "") {
		activeRange.value = {
			origin: "typed",
			start: triggerIndex,
			queryStart: triggerIndex + 1,
			end: caret
		};
		dismissedTypedTriggerIndex.value = void 0;
		query.value = initialQuery;
		markOpened("typed");
	}
	function openFromButton() {
		if (!toValue(options.enabled)) return;
		saveSelection();
		activeRange.value = {
			origin: "button",
			start: savedSelection.value.start,
			queryStart: savedSelection.value.start,
			end: savedSelection.value.end
		};
		query.value = "";
		markOpened("button");
	}
	async function handleTextChange(value, caretOverride) {
		updateText(value);
		if (dismissedTypedTriggerIndex.value !== void 0 && !isMentionTrigger(value[dismissedTypedTriggerIndex.value])) dismissedTypedTriggerIndex.value = void 0;
		if (!toValue(options.enabled)) {
			close(false, "unavailable");
			return;
		}
		await nextTick();
		const input = options.getInputElement();
		const caret = caretOverride ?? input?.selectionEnd ?? value.length;
		savedSelection.value = {
			start: caret,
			end: caret
		};
		const valueBeforeCaret = value.slice(0, caret);
		const possibleTriggerIndex = findLastMentionTriggerIndex(valueBeforeCaret);
		const triggerIndex = isMentionBoundary(valueBeforeCaret, possibleTriggerIndex) ? possibleTriggerIndex : -1;
		const range = activeRange.value;
		if (triggerIndex >= 0 && (!range || range.origin !== "typed" || range.start !== triggerIndex)) {
			if (dismissedTypedTriggerIndex.value === triggerIndex && !range) return;
			openTypedRange(triggerIndex, caret, value.slice(triggerIndex + 1, caret));
			return;
		}
		if (range) {
			const triggerExists = range.origin === "button" || isMentionTrigger(value[range.start]);
			const beforeRange = range.origin === "typed" ? caret <= range.start : caret < range.start;
			if (!triggerExists) {
				close(false, "deleted_trigger");
				return;
			}
			if (beforeRange) {
				close(false, "moved_caret");
				return;
			}
			range.end = caret;
			query.value = value.slice(range.queryStart, caret);
			return;
		}
	}
	async function handleCaretMove() {
		await nextTick();
		saveSelection();
		const range = activeRange.value;
		if (!range) return;
		const selection = savedSelection.value;
		if ((range.origin === "typed" ? selection.start <= range.start : selection.start < range.start) || selection.start > range.end || selection.end > range.end) close(false, "moved_caret");
	}
	/**
	* A typed pick removes the `@` query. A button pick leaves the draft unchanged.
	*/
	async function clearActiveRange() {
		const range = activeRange.value;
		const typed = range?.origin === "typed";
		if (typed && range) updateText(textWithoutTypedRange(options.text.value, range));
		close(false, "selected");
		await nextTick();
		const input = options.getInputElement();
		input?.focus({ preventScroll: true });
		if (typed && range) {
			input?.setSelectionRange(range.start, range.start);
			savedSelection.value = {
				start: range.start,
				end: range.start
			};
			return;
		}
		const start = range?.start ?? savedSelection.value.start;
		const end = range?.end ?? savedSelection.value.end;
		input?.setSelectionRange(start, end);
		savedSelection.value = {
			start,
			end
		};
	}
	/**
	* Dismissing the menu right after typing `@` would leave a stray trigger in the
	* draft. Remove it, along with any whitespace typed after it, and put the caret
	* back where it was. Returns false when there is nothing to remove: a button
	* range, a query after the trigger, or a trigger the text no longer holds.
	*/
	function removeEmptyTypedTrigger() {
		const range = activeRange.value;
		const text = options.text.value;
		if (!range || range.origin !== "typed" || !isMentionTrigger(text[range.start]) || text.slice(range.queryStart, range.end).trim() !== "") return false;
		updateText(textWithoutTypedRange(text, range));
		close();
		nextTick(() => {
			const input = options.getInputElement();
			if (input && document.activeElement === input) input.setSelectionRange(range.start, range.start);
			savedSelection.value = {
				start: range.start,
				end: range.start
			};
		});
		return true;
	}
	function handleMenuOpenChange(open) {
		if (!open) {
			if (!removeEmptyTypedTrigger()) close(true);
			return;
		}
		if (!activeRange.value) openFromButton();
	}
	watch(() => toValue(options.enabled), (enabled) => {
		if (!enabled) close(false, "unavailable");
	});
	watch(options.text, () => {
		if (!updatingTextInternally) dismissedTypedTriggerIndex.value = void 0;
	}, { flush: "sync" });
	return {
		menuOpen,
		query,
		saveSelection,
		openFromButton,
		handleTextChange,
		handleCaretMove,
		handleMenuOpenChange,
		clearActiveRange,
		close
	};
}
export { useAssistantAtMentions as n, isMentionTrigger as t };
