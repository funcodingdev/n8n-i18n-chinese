const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantPreferenceCardResult-IILwNsWm.js","assets/vendor-BmMVt6si.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-l3tm443v.js","assets/app-ajnBujq1.css"])))=>i.map(i=>d[i]);
import { Al as CollapsibleTrigger_default, Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Ff as reactive, Hd as defineAsyncComponent, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Ml as CollapsibleRoot_default, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, Yd as inject, Zd as mergeModels, _f as useModel, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, vp as toDisplayString, xf as watch } from "./vendor-BmMVt6si.js";
import { AA as aiPreferenceTargetOf, Ay as DEFAULT_PROJECT_ICON, CI as N8nButton_default, DA as AI_PREFERENCE_CONTENT_MAX_LENGTH, EI as _plugin_vue_export_helper_default, FI as useI18n, Fx as TELEMETRY_EVENT, GN as DialogBody_default, IT as useRootStore, Jc as isContextPreferencesEnabled, KN as DialogDescription_default, Kc as canWriteProjectScope, NT as useUsersStore, OA as aiPreferenceContentSchema, QN as isRecord, RF as N8nCallout_default, TD as mergeAssistantPreferenceCard, TI as N8nIcon_default, WN as DialogFooter_default, Wc as canWriteInstanceScope, Yi as useThread, ZE as makeRestApiRequest, _F as N8nInputLabel_default, dF as N8nFormInput_default, hF as N8nOption_default, hg as useProjectsStore, jI as __vitePreload, jT as useTelemetry, mF as N8nSelect_default, mP as AiActivityStepChevron_default, pP as AnimatedCollapsibleContent_default, qN as Dialog_default, ro as editPreferenceCard, uo as undoPreferenceCard, xI as N8nText_default } from "./app-l3tm443v.js";
import { a as isSavedPreferenceResult, i as isRejectedPreferenceResult, n as isPreferenceCardEvent, o as resolvePreferenceCard, s as resolvePreferenceRejection } from "./preferenceCard.utils-CPLIFKWp.js";
import { t as useContextStore } from "./context.store-j_2TcZJ2.js";
// src/features/ai/instanceAi/assistantAgent/assistantPreferenceCards.api.ts
/** The preference cards of an Assistant agent thread that the user edited or undid. */
async function fetchAssistantPreferenceCards(context, threadId) {
	return await makeRestApiRequest(context, "GET", `/assistant/threads/${threadId}/preference-cards`);
}
/** Deletes the preference that a `save_user_preference` call saved, and stores the undone card. */
async function undoAssistantPreferenceCard(context, threadId, preferenceId, body) {
	return await makeRestApiRequest(context, "POST", `/assistant/threads/${threadId}/preferences/${preferenceId}/undo`, body);
}
/** Updates the preference that a `save_user_preference` call saved, and stores the edited card. */
async function editAssistantPreferenceCard(context, threadId, preferenceId, body) {
	return await makeRestApiRequest(context, "POST", `/assistant/threads/${threadId}/preferences/${preferenceId}/edit`, body);
}
// src/features/ai/instanceAi/assistantAgent/assistantPreferenceCards.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var ASSISTANT_PREFERENCE_CARDS = Symbol("assistantPreferenceCards");
/**
* The card state of an Assistant agent thread. The server stores what the user
* did on a card in the thread metadata, because the Agents runtime cannot add
* a fact to a turn that ended. The card applies the state that the endpoints
* return, so it changes at once.
*/
function useAssistantPreferenceCards({ threadId, projectId, messages }) {
	const rootStore = useRootStore();
	const cards = reactive(/* @__PURE__ */ new Map());
	const reportedSeen = /* @__PURE__ */ new Set();
	let loading;
	async function load() {
		loading ??= fetchAssistantPreferenceCards(rootStore.restApiContext, threadId).then((response) => {
			for (const [toolCallId, card] of Object.entries(response.cards)) if (!cards.has(toolCallId)) cards.set(toolCallId, card);
		}, () => {
			loading = void 0;
		});
		await loading;
	}
	function isLatest(toolCallId) {
		const all = messages();
		const turnStart = all.findLastIndex((message) => message.role === "user") + 1;
		return all.slice(turnStart).some((message) => message.toolCalls?.some((call) => call.toolCallId === toolCallId));
	}
	/** The server returns the merged card. Merging again keeps the edited text if it did not. */
	function apply(card) {
		cards.set(card.toolCallId, mergeAssistantPreferenceCard(cards.get(card.toolCallId), card));
	}
	return {
		get: (toolCallId) => cards.get(toolCallId),
		load,
		isLatest,
		host: {
			projectId: () => projectId,
			async undo({ preferenceId, toolCallId }) {
				const { card } = await undoAssistantPreferenceCard(rootStore.restApiContext, threadId, preferenceId, { toolCallId });
				if (!card) return false;
				apply(card);
				return true;
			},
			async edit({ preferenceId, toolCallId }, edit) {
				const { card, preference } = await editAssistantPreferenceCard(rootStore.restApiContext, threadId, preferenceId, {
					toolCallId,
					...edit
				});
				if (!card || !preference) return null;
				apply(card);
				return preference;
			},
			claimSeenReport(toolCallId) {
				if (reportedSeen.has(toolCallId)) return false;
				reportedSeen.add(toolCallId);
				return true;
			}
		}
	};
}
/**
* True for a `save_user_preference` result that the card shows: a saved row or
* a refused write. When preferences are off, the call shows as a tool step,
* because the card endpoints refuse every edit.
*/
function isPreferenceCardToolCall(toolCall) {
	return toolCall.tool === "save_user_preference" && isContextPreferencesEnabled() && (isSavedPreferenceResult(toolCall.output) || isRejectedPreferenceResult(toolCall.output));
}
/**
* The call in the shape of the current Assistant chat, so both chats render
* the same card. The stored card state takes the place of the `preference-card` fact.
*/
function toPreferenceCardToolCall(toolCall, card) {
	return {
		toolCallId: toolCall.toolCallId,
		toolName: toolCall.tool,
		args: isRecord(toolCall.input) ? toolCall.input : {},
		result: toolCall.output,
		isLoading: false,
		...card && { preferenceCard: {
			state: card.state,
			content: card.content,
			scope: card.scope,
			projectId: card.projectId
		} }
	};
}
/**
* The card of a preference that the assistant saved, or failed to save, in
* place of the tool step. A call that threw keeps the default tool step.
*/
var assistantPreferenceCardExtension = {
	key: "assistant_preference_card",
	matchToolResult: isPreferenceCardToolCall,
	resultComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantPreferenceCardResult-IILwNsWm.js"), __vite__mapDeps([0,1,2,3,4,5])))
};
// src/features/ai/instanceAi/preferenceCardHost.ts
init_runtime_core_esm_bundler();
/** Set by a chat that is not the current Assistant chat. */
var PREFERENCE_CARD_HOST = Symbol("preferenceCardHost");
/**
* The current Assistant chat: the card endpoints append a `preference-card`
* fact to the run, and the card applies the fact that they return. The stream
* delivers the same fact later and sets the same fields.
*/
function useInstanceAiPreferenceCardHost() {
	const thread = useThread();
	const rootStore = useRootStore();
	function applyReturnedFact(response) {
		const event = typeof response === "object" && response !== null && "event" in response ? response.event : void 0;
		if (!isPreferenceCardEvent(event)) return false;
		thread.applyEvent(event);
		return true;
	}
	return {
		projectId: () => thread.projectId,
		async undo({ preferenceId, toolCallId, runId }) {
			return applyReturnedFact(await undoPreferenceCard(rootStore.restApiContext, thread.id, preferenceId, {
				runId,
				toolCallId
			}));
		},
		async edit({ preferenceId, toolCallId, runId }, edit) {
			const response = await editPreferenceCard(rootStore.restApiContext, thread.id, preferenceId, {
				runId,
				toolCallId,
				...edit
			});
			return applyReturnedFact(response) ? response.preference : null;
		}
	};
}
/** The host that a chat provides, or the current Assistant chat. */
function usePreferenceCardHost() {
	return inject(PREFERENCE_CARD_HOST, null) ?? useInstanceAiPreferenceCardHost();
}
// src/features/ai/instanceAi/preferenceScope.utils.ts
/**
* The words the card and its modal use for a scope. A personal project is named by its
* kind, because its stored name is an email string. A project the store does not list
* gets a neutral label rather than its id.
*
* Only the thread's own project is "this project". A row can sit in another one, and the
* select can offer both at once, so naming them both "this project" would describe two
* different places with the same words.
*/
function preferenceScopeLabel(i18n, scope, projectId, myProjects, threadProjectId = null) {
	if (scope === "user") return i18n.baseText("settings.context.preferences.scope.user");
	if (scope === "instance") return i18n.baseText("settings.context.preferences.scope.instance");
	const isThreadProject = projectId !== null && projectId === threadProjectId;
	const project = myProjects.find((candidate) => candidate.id === projectId);
	if (!project) return i18n.baseText(isThreadProject ? "instanceAi.preferenceCard.scope.projectFallback" : "instanceAi.preferenceCard.scope.otherProjectFallback");
	if (project.type === "personal") return i18n.baseText("settings.context.preferences.scope.personalProject");
	return i18n.baseText(isThreadProject ? "instanceAi.preferenceCard.scope.project" : "instanceAi.preferenceCard.scope.otherProject", { interpolate: { name: project.name ?? project.id } });
}
/**
* The words the card's header reads for a saved row: where the preference applies,
* in the same words on every turn. A personal project is named by its kind, because
* its stored name is an email string. A project the store does not list gets a
* neutral name rather than its id.
*/
function preferenceSavedLabel(i18n, scope, projectId, myProjects, threadProjectId = null) {
	if (scope === "user") return i18n.baseText("instanceAi.preferenceCard.saved.justForYou");
	if (scope === "instance") return i18n.baseText("instanceAi.preferenceCard.saved.globally");
	const isThreadProject = projectId !== null && projectId === threadProjectId;
	const project = myProjects.find((candidate) => candidate.id === projectId);
	const name = project ? project.type === "personal" ? i18n.baseText("instanceAi.preferenceCard.saved.namePersonalProject") : project.name ?? project.id : i18n.baseText(isThreadProject ? "instanceAi.preferenceCard.saved.nameThisProject" : "instanceAi.preferenceCard.saved.nameAnotherProject");
	return i18n.baseText("instanceAi.preferenceCard.saved.forProject", { interpolate: { name } });
}
// src/features/ai/instanceAi/components/PreferenceEditModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var USER_SCOPE_VALUE = "user";
var INSTANCE_SCOPE_VALUE = "instance";
var PROJECT_SCOPE_PREFIX = "project:";
var PreferenceEditModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PreferenceEditModal",
	props: /*@__PURE__*/ mergeModels({
		preferenceId: {},
		content: {},
		scope: {},
		projectId: {},
		userId: {},
		runId: {},
		toolCallId: {}
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const props = __props;
		const i18n = useI18n();
		const host = usePreferenceCardHost();
		const projectsStore = useProjectsStore();
		const usersStore = useUsersStore();
		const contextStore = useContextStore();
		/** Select values, in the shape the settings modal uses: `user`, `instance`, `project:<id>`. */
		const projectScopeValue = (id) => `${PROJECT_SCOPE_PREFIX}${id}`;
		function scopeValueOf(scope, projectId) {
			if (scope === "instance") return INSTANCE_SCOPE_VALUE;
			if (scope === "project" && projectId) return projectScopeValue(projectId);
			return USER_SCOPE_VALUE;
		}
		const currentScopeValue = computed(() => scopeValueOf(props.scope, props.projectId));
		const scopeDraft = ref(currentScopeValue.value);
		/** Whether this opening has moved the select. Only then may an edit carry a scope. */
		const scopeTouched = ref(false);
		/**
		* The row behind the card may resolve while this modal is open, which moves
		* `currentScopeValue` under the draft. A draft nobody has moved follows it, so an
		* untouched select cannot save the scope the card guessed before the row arrived.
		*/
		watch(currentScopeValue, (value) => {
			if (!scopeTouched.value) scopeDraft.value = value;
		});
		const USER_ICON = {
			type: "icon",
			value: "user"
		};
		const INSTANCE_ICON = {
			type: "icon",
			value: "globe"
		};
		function optionFor(value) {
			const projects = projectsStore.myProjects;
			if (value === USER_SCOPE_VALUE) return {
				value,
				label: preferenceScopeLabel(i18n, "user", null, projects),
				icon: USER_ICON
			};
			if (value === INSTANCE_SCOPE_VALUE) return {
				value,
				label: preferenceScopeLabel(i18n, "instance", null, projects),
				icon: INSTANCE_ICON
			};
			const projectId = value.slice(8);
			const project = projects.find((candidate) => candidate.id === projectId);
			return {
				value,
				label: preferenceScopeLabel(i18n, "project", projectId, projects, host.projectId()),
				icon: project?.type === "personal" ? USER_ICON : project?.icon ?? DEFAULT_PROJECT_ICON
			};
		}
		/**
		* The scopes this user may write, from the same helpers the settings modal uses: the
		* user always, the thread's project when they hold `projectAiPreference:create` on it,
		* the instance when they hold the global `aiPreference:create`. The row's current scope
		* is always listed, so the select shows where the row is even when the user could not
		* put it there today. The server refuses a move the user may not make.
		*/
		const scopeOptions = computed(() => {
			const values = [USER_SCOPE_VALUE];
			const boundProjectId = host.projectId();
			if (boundProjectId && canWriteProjectScope(boundProjectId)) values.push(projectScopeValue(boundProjectId));
			if (canWriteInstanceScope()) values.push(INSTANCE_SCOPE_VALUE);
			if (!values.includes(currentScopeValue.value)) values.push(currentScopeValue.value);
			return values.map(optionFor);
		});
		const selectedIcon = computed(() => scopeOptions.value.find((option) => option.value === scopeDraft.value)?.icon ?? DEFAULT_PROJECT_ICON);
		function parseScope() {
			const value = scopeDraft.value;
			if (value === INSTANCE_SCOPE_VALUE) return {
				scope: "instance",
				projectId: null,
				userId: null
			};
			if (value.startsWith(PROJECT_SCOPE_PREFIX)) return {
				scope: "project",
				projectId: value.slice(8),
				userId: null
			};
			return {
				scope: "user",
				projectId: null,
				userId: (props.scope === "user" ? props.userId : usersStore.currentUser?.id) ?? null
			};
		}
		const initialContent = ref(props.content);
		const draft = ref(props.content);
		const expectedUpdatedAt = ref();
		const busy = ref(false);
		const errorMessage = ref("");
		watch(open, async (isOpen, _wasOpen, onCleanup) => {
			if (!isOpen) return;
			draft.value = props.content;
			scopeDraft.value = currentScopeValue.value;
			scopeTouched.value = false;
			errorMessage.value = "";
			expectedUpdatedAt.value = void 0;
			projectsStore.getMyProjects();
			let current = true;
			onCleanup(() => {
				current = false;
			});
			if (!contextStore.rowById.has(props.preferenceId)) await contextStore.resolveRows([props.preferenceId]);
			if (!current) return;
			const row = contextStore.rowById.get(props.preferenceId);
			if (!row) {
				errorMessage.value = i18n.baseText("instanceAi.preferenceCard.modal.saveFailed");
				return;
			}
			initialContent.value = row.content;
			draft.value = row.content;
			expectedUpdatedAt.value = row.updatedAt;
		});
		const contentValidationRules = [{ name: "REQUIRED" }, {
			name: "MAX_LENGTH",
			config: { maximum: AI_PREFERENCE_CONTENT_MAX_LENGTH }
		}];
		const validation = computed(() => aiPreferenceContentSchema.safeParse(draft.value));
		const scopeChanged = computed(() => scopeDraft.value !== currentScopeValue.value);
		const isDirty = computed(() => draft.value.trim() !== initialContent.value || scopeChanged.value);
		const canSave = computed(() => isDirty.value && validation.value.success && expectedUpdatedAt.value !== void 0 && !busy.value);
		async function save() {
			if (!canSave.value || !validation.value.success) return;
			busy.value = true;
			errorMessage.value = "";
			try {
				const preference = await host.edit(cardTarget(), {
					content: validation.value.data,
					expectedUpdatedAt: expectedUpdatedAt.value,
					...scopeChanged.value ? parseScope() : {}
				});
				if (!preference) {
					errorMessage.value = i18n.baseText("instanceAi.preferenceCard.modal.saveFailed");
					return;
				}
				contextStore.setRow(preference);
				open.value = false;
			} catch (error) {
				errorMessage.value = messageOf(error, "instanceAi.preferenceCard.modal.saveFailed");
			} finally {
				busy.value = false;
			}
		}
		async function remove() {
			if (busy.value) return;
			busy.value = true;
			errorMessage.value = "";
			try {
				if (!await host.undo(cardTarget())) {
					errorMessage.value = i18n.baseText("instanceAi.preferenceCard.modal.removeFailed");
					return;
				}
				contextStore.forgetRow(props.preferenceId);
				open.value = false;
			} catch (error) {
				errorMessage.value = messageOf(error, "instanceAi.preferenceCard.modal.removeFailed");
			} finally {
				busy.value = false;
			}
		}
		function cardTarget() {
			return {
				preferenceId: props.preferenceId,
				toolCallId: props.toolCallId,
				runId: props.runId
			};
		}
		/** A close while a request is in flight would hide the refusal it may still return. */
		function onOpenChange(value) {
			if (busy.value) return;
			open.value = value;
		}
		/** The server explains a refusal better than a generic line, so prefer its message. */
		function messageOf(error, fallbackKey) {
			if (error instanceof Error && error.message) return error.message;
			return i18n.baseText(fallbackKey);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				size: "xlarge",
				header: unref(i18n).baseText("instanceAi.preferenceCard.modal.title"),
				"data-test-id": "instance-ai-preference-modal",
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(DialogDescription_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.preferenceCard.modal.subtitle")), 1)]),
						_: 1
					}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.form) }, [
						createVNode(unref(N8nFormInput_default), {
							modelValue: draft.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => draft.value = $event),
							name: "content",
							type: "textarea",
							required: "",
							label: unref(i18n).baseText("instanceAi.preferenceCard.modal.textLabel"),
							autosize: {
								minRows: 6,
								maxRows: 16
							},
							maxlength: unref(AI_PREFERENCE_CONTENT_MAX_LENGTH),
							"validate-on-blur": false,
							"validation-rules": contentValidationRules,
							disabled: busy.value || expectedUpdatedAt.value === void 0,
							"data-test-id": "instance-ai-preference-modal-text"
						}, null, 8, [
							"modelValue",
							"label",
							"maxlength",
							"disabled"
						]),
						createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.counter),
							size: "small",
							color: "text-light",
							"data-test-id": "instance-ai-preference-modal-counter"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(draft.value.length) + " / " + toDisplayString(unref(AI_PREFERENCE_CONTENT_MAX_LENGTH)), 1)]),
							_: 1
						}, 8, ["class"]),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("instanceAi.preferenceCard.modal.scopeLabel"),
							color: "text-dark"
						}, {
							default: withCtx(() => [createVNode(unref(N8nSelect_default), {
								modelValue: scopeDraft.value,
								"onUpdate:modelValue": [_cache[1] || (_cache[1] = ($event) => scopeDraft.value = $event), _cache[2] || (_cache[2] = ($event) => scopeTouched.value = true)],
								size: "large",
								disabled: busy.value,
								teleported: false,
								"data-test-id": "instance-ai-preference-modal-scope"
							}, {
								prefix: withCtx(() => [selectedIcon.value.type === "emoji" ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									class: normalizeClass(_ctx.$style.emoji)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(selectedIcon.value.value), 1)]),
									_: 1
								}, 8, ["class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
									key: 1,
									icon: selectedIcon.value.value
								}, null, 8, ["icon"]))]),
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(scopeOptions.value, (option) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: option.value,
										value: option.value,
										label: option.label
									}, null, 8, ["value", "label"]);
								}), 128))]),
								_: 1
							}, 8, ["modelValue", "disabled"])]),
							_: 1
						}, 8, ["label"]),
						errorMessage.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							theme: "danger",
							"data-test-id": "instance-ai-preference-modal-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					], 2)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [
						createVNode(unref(N8nButton_default), {
							class: normalizeClass(_ctx.$style.remove),
							variant: "destructive",
							disabled: busy.value,
							"data-test-id": "instance-ai-preference-modal-remove",
							onClick: remove
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.preferenceCard.modal.remove")), 1)]),
							_: 1
						}, 8, ["class", "disabled"]),
						createVNode(unref(N8nButton_default), {
							variant: "outline",
							disabled: busy.value,
							onClick: _cache[3] || (_cache[3] = ($event) => open.value = false)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.preferenceCard.modal.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						createVNode(unref(N8nButton_default), {
							disabled: !canSave.value,
							loading: busy.value,
							"data-test-id": "instance-ai-preference-modal-save",
							onClick: save
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.preferenceCard.modal.save")), 1)]),
							_: 1
						}, 8, ["disabled", "loading"])
					]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_hk1n5_1",
	counter: "_counter_hk1n5_10",
	emoji: "_emoji_hk1n5_15",
	remove: "_remove_hk1n5_20"
} }]]);
// src/features/ai/instanceAi/components/PreferenceCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["aria-expanded"];
var PreferenceCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PreferenceCard",
	props: {
		toolCall: {},
		runId: {},
		readOnly: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const card = computed(() => resolvePreferenceCard(props.toolCall));
		const rejection = computed(() => resolvePreferenceRejection(props.toolCall));
		const isUnconfirmed = computed(() => rejection.value?.reason === "interrupted");
		const projectsStore = useProjectsStore();
		const contextStore = useContextStore();
		const host = usePreferenceCardHost();
		/**
		* The card's fact says where its own last write put the row. A move made on the settings
		* page or over MCP never reaches that fact, so the row itself is read here and wins. An
		* unresolved id leaves the fact in place: it is the newest thing this card knows.
		*/
		watch(() => card.value?.preferenceId, (preferenceId) => {
			if (preferenceId) contextStore.resolveRows([preferenceId]);
		}, { immediate: true });
		const liveTarget = computed(() => {
			const preferenceId = card.value?.preferenceId;
			if (!preferenceId) return null;
			const row = contextStore.rowById.get(preferenceId);
			return row ? aiPreferenceTargetOf(row) : null;
		});
		/** Where the row is, and who owns it: the row when it is known, else the card's fact. */
		const target = computed(() => {
			if (!card.value) return null;
			const live = liveTarget.value;
			if (!live) {
				const { scope, projectId, userId } = card.value;
				return {
					scope,
					projectId,
					userId
				};
			}
			return {
				scope: live.scope,
				projectId: live.scope === "project" ? live.projectId : null,
				userId: live.scope === "user" ? live.userId : null
			};
		});
		const isRemoved = computed(() => card.value?.state === "undone");
		const isEditable = computed(() => card.value !== null && !props.readOnly && !isRemoved.value);
		const rowLabel = computed(() => {
			if (isUnconfirmed.value) return i18n.baseText("instanceAi.preferenceCard.notConfirmed");
			if (rejection.value) return i18n.baseText("instanceAi.preferenceCard.notSaved");
			if (isRemoved.value) return i18n.baseText("instanceAi.preferenceCard.removed");
			const fact = card.value;
			const live = target.value;
			if (!fact) return "";
			return preferenceSavedLabel(i18n, live?.scope ?? fact.scope, live?.projectId ?? null, projectsStore.myProjects, host.projectId());
		});
		/** The saved text, or the text the assistant tried to save. */
		const text = computed(() => rejection.value?.content ?? card.value?.content);
		/** Prefer the server's explanation over the generic line. */
		const rejectionMessage = computed(() => {
			if (isUnconfirmed.value) return i18n.baseText("instanceAi.preferenceCard.notConfirmedMessage");
			return rejection.value?.message ?? i18n.baseText("instanceAi.preferenceCard.notSavedFallback");
		});
		const userToggled = ref(null);
		const expanded = computed(() => userToggled.value ?? false);
		watch(() => props.readOnly, (readOnly) => {
			if (readOnly) userToggled.value = null;
		});
		const modalOpen = ref(false);
		const reportedSeen = ref(false);
		watch([card, () => props.readOnly], ([value, readOnly]) => {
			if (reportedSeen.value || !value || readOnly) return;
			reportedSeen.value = true;
			if (host.claimSeenReport?.(props.toolCall.toolCallId) === false) return;
			telemetry.track(TELEMETRY_EVENT.CONTEXT.USER_SAW_PREFERENCE_CARD, {
				scope_type: target.value?.scope ?? value.scope,
				state: value.state
			});
		}, { immediate: true });
		return (_ctx, _cache) => {
			return card.value || rejection.value ? (openBlock(), createBlock(unref(CollapsibleRoot_default), {
				key: 0,
				open: expanded.value,
				"data-test-id": "instance-ai-preference-card",
				"onUpdate:open": _cache[2] || (_cache[2] = (value) => userToggled.value = value)
			}, {
				default: withCtx(() => [
					createVNode(unref(CollapsibleTrigger_default), { "as-child": "" }, {
						default: withCtx(() => [createBaseVNode("button", {
							type: "button",
							class: normalizeClass(_ctx.$style.header),
							"aria-expanded": expanded.value,
							"data-test-id": "instance-ai-preference-card-header"
						}, [
							rejection.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 0,
								icon: "triangle-alert",
								size: "small"
							})) : createCommentVNode("", true),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.title) }, toDisplayString(rowLabel.value), 3),
							createVNode(unref(AiActivityStepChevron_default), { open: expanded.value }, null, 8, ["open"])
						], 10, _hoisted_1)]),
						_: 1
					}),
					createVNode(unref(AnimatedCollapsibleContent_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.card) }, [
							text.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								tag: "p",
								size: "small",
								class: normalizeClass([_ctx.$style.text, {
									[_ctx.$style.removedText]: isRemoved.value,
									[_ctx.$style.attemptedText]: rejection.value
								}]),
								"data-test-id": "instance-ai-preference-card-text"
							}, {
								default: withCtx(() => [createTextVNode(" “" + toDisplayString(text.value) + "” ", 1)]),
								_: 1
							}, 8, ["class"])) : createCommentVNode("", true),
							rejection.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 1,
								theme: isUnconfirmed.value ? "warning" : "danger",
								"data-test-id": "instance-ai-preference-card-error"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(rejectionMessage.value), 1)]),
								_: 1
							}, 8, ["theme"])) : createCommentVNode("", true),
							isEditable.value ? (openBlock(), createElementBlock("button", {
								key: 2,
								type: "button",
								class: normalizeClass(_ctx.$style.link),
								"data-test-id": "instance-ai-preference-card-edit",
								onClick: _cache[0] || (_cache[0] = ($event) => modalOpen.value = true)
							}, toDisplayString(unref(i18n).baseText("instanceAi.preferenceCard.edit")), 3)) : createCommentVNode("", true)
						], 2)]),
						_: 1
					}),
					card.value && isEditable.value && target.value ? (openBlock(), createBlock(PreferenceEditModal_default, {
						key: 0,
						open: modalOpen.value,
						"onUpdate:open": _cache[1] || (_cache[1] = ($event) => modalOpen.value = $event),
						"preference-id": card.value.preferenceId,
						content: card.value.content,
						scope: target.value.scope,
						"project-id": target.value.projectId,
						"user-id": target.value.userId,
						"run-id": props.runId,
						"tool-call-id": props.toolCall.toolCallId
					}, null, 8, [
						"open",
						"preference-id",
						"content",
						"scope",
						"project-id",
						"user-id",
						"run-id",
						"tool-call-id"
					])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["open"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_1mq6q_3",
	title: "_title_1mq6q_22",
	card: "_card_1mq6q_32",
	text: "_text_1mq6q_42",
	link: "_link_1mq6q_46",
	removedText: "_removedText_1mq6q_62",
	attemptedText: "_attemptedText_1mq6q_67"
} }]]);
export { toPreferenceCardToolCall as a, assistantPreferenceCardExtension as i, PREFERENCE_CARD_HOST as n, useAssistantPreferenceCards as o, ASSISTANT_PREFERENCE_CARDS as r, PreferenceCard_default as t };
