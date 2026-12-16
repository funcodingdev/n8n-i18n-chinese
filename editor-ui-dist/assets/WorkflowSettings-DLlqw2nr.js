import "./rolldown-runtime-DpEnGzO4.js";
import { $d as createElementBlock, $f as ref, Bf as withDirectives, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Of as resolveDirective, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Xf as onScopeDispose, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, bu as ElCol, cf as h, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, hf as nextTick, kp as normalizeClass, mf as mergeProps, nf as createTextVNode, np as shallowRef, rf as createVNode, uf as init_runtime_core_esm_bundler, xu as ElRow, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $p as useWorkflowsStore, BE as useTelemetry, CE as DEBOUNCE_TIME, CF as DialogTitle_default, CN as BINARY_MODE_COMBINED, EM as policyToChannels, E_ as hasPermission, FF as N8nUserInfo_default, Fm as useNodeTypesStore, GE as useRootStore, GI as N8nSelect_default, IS as usePostHog, JI as N8nInputLabel_default, KI as N8nOption_default, MI as N8nInputNumber_default, ML as N8nBadge_default, Nj as pickVersionedSettings, Oh as useRolesStore, PE as useToast, RS as useDebounce, Rw as WORKFLOW_SETTINGS_MODAL_KEY, SF as Dialog_default, Sd as hasBlockingGroup, TM as channelsToPolicy, T_ as useSourceControlStore, UT as EXECUTION_LOGIC_V2_EXPERIMENT, Ug as useWorkflowsListStore, Up as useExternalHooks, WE as useSettingsStore, WI as N8nSwitch_default, Yn as useMcp, ZL as N8nTooltip_default, aA as SYSTEM_RESOLVER_ID, bF as DialogBody_default, bd as confirmEngineV2Switch, cf as useNodeCreatorStore, dF as Combobox_default, dP as getResourcePermissions, eD as getSecuritySettings, eb as useUIStore, fD as ProjectTypes, fd as useCollaborationStore, gR as useI18n, iR as N8nButton_default, jL as N8nLoading_default, lp as usePageRedirectionHelper, nR as N8nText_default, oR as N8nIcon_default, p as useDynamicCredentials, pE as EnterpriseEditionFeature, qI as N8nLink_default, qL as Input_default, rL as Select_default, rR as N8nIconButton_default, sR as _plugin_vue_export_helper_default, tC as EXECUTION_DATA_REDACTION_DOCS_URL, v_ as useProjectsStore, wF as DialogHeader_default, wN as BINARY_MODE_SEPARATE, wm as injectWorkflowDocumentStore, xC as NODE_CREATOR_OPEN_SOURCES, xF as DialogDescription_default, xd as findEngineV2Issues, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
import { t as useWorkflowsEEStore } from "./workflows.ee.store-6G4tIc_G.js";
import { t as useGlobalLinkActions } from "./useGlobalLinkActions-Cp2vdkcQ.js";
import { t as useCredentialResolvers } from "./useCredentialResolvers-Bt_aGH3h.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { t as useOpenEngineV2Findings } from "./useOpenEngineV2Findings-BrAFUdG3.js";
// src/features/workflows/components/WorkflowSettings/RedactionMembersModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var RedactionMembersModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RedactionMembersModal",
	props: {
		open: { type: Boolean },
		projectId: {}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const rolesStore = useRolesStore();
		const i18n = useI18n();
		const membersData = ref({ members: [] });
		const isLoading = ref(false);
		watch(() => props.open, async (isOpen) => {
			if (!isOpen) return;
			isLoading.value = true;
			try {
				membersData.value = await rolesStore.fetchRoleProjectMembers("project:admin", props.projectId);
			} finally {
				isLoading.value = false;
			}
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: "medium",
				stacked: "",
				"show-close-button": false,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => emit("update:open", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nIconButton_default), {
						icon: "chevron-left",
						variant: "ghost",
						size: "small",
						"aria-label": unref(i18n).baseText("generic.back"),
						onClick: _cache[0] || (_cache[0] = ($event) => emit("update:open", false))
					}, null, 8, ["aria-label"]), createVNode(unref(DialogTitle_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionMembersModal.title")), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}), createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						color: "text-base",
						size: "small",
						class: normalizeClass(_ctx.$style.description)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionMembersModal.description")), 1)]),
						_: 1
					}, 8, ["class"]), isLoading.value ? (openBlock(), createBlock(unref(N8nLoading_default), {
						key: 0,
						rows: 3
					})) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.memberList)
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(membersData.value.members, (member) => {
						return openBlock(), createElementBlock("div", {
							key: member.userId,
							class: normalizeClass(_ctx.$style.memberRow)
						}, [createVNode(unref(N8nUserInfo_default), {
							"first-name": member.firstName,
							"last-name": member.lastName,
							email: member.email
						}, null, 8, [
							"first-name",
							"last-name",
							"email"
						])], 2);
					}), 128))], 2))]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1b1c3_2",
	header: "_header_1b1c3_6",
	description: "_description_1b1c3_12",
	memberList: "_memberList_1b1c3_17",
	memberRow: "_memberRow_1b1c3_22"
} }]]);
// src/features/workflows/components/WorkflowSettings/WorkflowCustomTelemetryTags.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = { "data-test-id": "workflow-settings-custom-telemetry-tags-modal" };
var OPEN_TELEMETRY_DOCS_URL = "https://docs.n8n.io/hosting/logging-monitoring/opentelemetry/";
var WorkflowCustomTelemetryTags_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowCustomTelemetryTags",
	props: {
		modelValue: {},
		isReadOnly: { type: Boolean },
		saveTags: { type: Function }
	},
	emits: ["update:modelValue", "validity-change"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const showModal = ref(false);
		const isSaving = ref(false);
		const draft = ref([]);
		const tags = computed(() => props.modelValue ?? []);
		const cloneTags = (tagsToClone = []) => tagsToClone.map((tag) => ({ ...tag }));
		const createEmptyTag = () => ({
			key: "",
			value: ""
		});
		const isEmptyTag = (tag) => !tag.key.trim() && !tag.value.trim();
		const getSavedTags = (tagsToSave) => tagsToSave.filter((tag) => !isEmptyTag(tag)).map((tag) => ({
			key: tag.key.trim(),
			value: tag.value
		}));
		const getTagErrors = (tagsToValidate) => {
			const seen = /* @__PURE__ */ new Set();
			return tagsToValidate.map((tag) => {
				const trimmedKey = tag.key.trim();
				if (!trimmedKey) return i18n.baseText("workflowSettings.customSpanAttributes.error.emptyKey");
				if (seen.has(trimmedKey)) return i18n.baseText("workflowSettings.customSpanAttributes.error.duplicateKey");
				seen.add(trimmedKey);
				return null;
			});
		};
		const tagErrors = computed(() => getTagErrors(tags.value));
		const draftErrors = computed(() => getTagErrors(draft.value));
		const validationError = computed(() => {
			return tagErrors.value.find((tagError) => tagError !== null) ?? null;
		});
		const draftValidationError = computed(() => {
			return draftErrors.value.find((tagError) => tagError !== null) ?? null;
		});
		const hasTagErrors = computed(() => validationError.value !== null);
		const hasDraftErrors = computed(() => draftValidationError.value !== null);
		const areControlsDisabled = computed(() => props.isReadOnly || isSaving.value);
		const configuredTagsCount = computed(() => tags.value.length);
		const hasConfiguredTags = computed(() => configuredTagsCount.value > 0);
		const configuredTagsCountLabel = computed(() => i18n.baseText("workflowSettings.customSpanAttributes.configuredCount", {
			adjustToNumber: configuredTagsCount.value,
			interpolate: { count: configuredTagsCount.value }
		}));
		const configureButtonAriaLabel = computed(() => {
			const label = `${i18n.baseText("workflowSettings.customSpanAttributes.configure")} ${i18n.baseText("workflowSettings.customSpanAttributes.displayName").toLowerCase()}`;
			return hasConfiguredTags.value ? `${label}, ${configuredTagsCountLabel.value.toLowerCase()}` : label;
		});
		watch(hasTagErrors, (hasErrors) => {
			emit("validity-change", hasErrors);
		}, { immediate: true });
		onBeforeUnmount(() => {
			emit("validity-change", false);
		});
		const updateDraftTag = (index, field, value) => {
			draft.value = draft.value.map((tag, tagIndex) => tagIndex === index ? {
				...tag,
				[field]: value
			} : tag);
		};
		const addRow = ref(null);
		/** The dialog body that scrolls, when this node sits inside one. */
		function scrollParent(node) {
			let current = node.parentElement;
			while (current) {
				const { overflowY } = getComputedStyle(current);
				if (overflowY === "auto" || overflowY === "scroll") return current;
				current = current.parentElement;
			}
			return null;
		}
		function keepAddButtonInView() {
			const row = addRow.value;
			if (!row) return;
			const scroller = scrollParent(row);
			if (!scroller || scroller.scrollHeight <= scroller.clientHeight) return;
			const rowRect = row.getBoundingClientRect();
			const scrollerRect = scroller.getBoundingClientRect();
			if (rowRect.bottom <= scrollerRect.bottom) return;
			scroller.scrollTo({
				top: scroller.scrollHeight - scroller.clientHeight,
				behavior: "smooth"
			});
		}
		const addTag = async () => {
			draft.value = [...draft.value, createEmptyTag()];
			await nextTick();
			keepAddButtonInView();
		};
		const deleteTag = (index) => {
			draft.value = draft.value.filter((_, tagIndex) => tagIndex !== index);
		};
		const openModal = () => {
			draft.value = cloneTags(tags.value);
			showModal.value = true;
		};
		const cancelModal = () => {
			draft.value = cloneTags(tags.value);
			showModal.value = false;
		};
		const saveModal = async () => {
			if (hasDraftErrors.value || isSaving.value) return;
			const savedTags = getSavedTags(draft.value);
			isSaving.value = true;
			try {
				await props.saveTags?.(savedTags);
				emit("update:modelValue", savedTags);
			} catch {
				return;
			} finally {
				isSaving.value = false;
			}
			showModal.value = false;
		};
		const onModalOpenChange = (open) => {
			if (open) {
				openModal();
				return;
			}
			if (isSaving.value) return;
			cancelModal();
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.wrapper) }, [createVNode(unref(ElRow), {
				class: normalizeClass(_ctx.$style.customTelemetryTags),
				"data-test-id": "workflow-settings-custom-telemetry-tags"
			}, {
				default: withCtx(() => [createVNode(unref(ElCol), {
					span: 10,
					class: normalizeClass(_ctx.$style.settingName)
				}, {
					default: withCtx(() => [createBaseVNode("label", null, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.displayName")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
						content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.description")), 1)]),
						default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
						_: 1
					})])]),
					_: 1
				}, 8, ["class"]), createVNode(unref(ElCol), {
					span: 14,
					class: normalizeClass(_ctx.$style.customTelemetryTagsControl)
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.customTelemetryTagsSummary) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "large",
						"native-type": "button",
						class: normalizeClass(_ctx.$style.customTelemetryTagsConfigure),
						"aria-label": configureButtonAriaLabel.value,
						"data-test-id": "workflow-settings-custom-telemetry-tags-configure",
						onClick: openModal
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.configure")), 1)]),
						_: 1
					}, 8, ["class", "aria-label"]), hasConfiguredTags.value ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.customTelemetryTagsCount),
						"data-test-id": "workflow-settings-custom-telemetry-tags-count"
					}, toDisplayString(configuredTagsCountLabel.value), 3)) : createCommentVNode("", true)], 2), validationError.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "danger",
						tag: "p",
						class: normalizeClass(_ctx.$style.customTelemetryTagsError),
						"data-test-id": "workflow-settings-custom-telemetry-tags-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(validationError.value), 1)]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["class"]), createVNode(unref(Dialog_default), {
				open: showModal.value,
				size: "large",
				"onUpdate:open": onModalOpenChange
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.customTelemetryTagsModalTitle) }, [createVNode(unref(N8nIconButton_default), {
							icon: "chevron-left",
							variant: "ghost",
							size: "medium",
							"icon-size": "large",
							disabled: isSaving.value,
							"aria-label": unref(i18n).baseText("generic.back"),
							onClick: cancelModal
						}, null, 8, ["disabled", "aria-label"]), createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.modal.title")), 1)]),
							_: 1
						})], 2), createVNode(unref(DialogDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.description")) + " " + toDisplayString(" ") + " " + toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.modal.learnMore")) + " " + toDisplayString(" ") + " ", 1), createBaseVNode("a", {
								class: normalizeClass(_ctx.$style.customTelemetryTagsDocsLink),
								href: OPEN_TELEMETRY_DOCS_URL,
								target: "_blank"
							}, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.modal.documentation")) + " ", 1), createVNode(unref(N8nIcon_default), {
								icon: "arrow-up-right",
								size: "xsmall"
							})], 2)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$1, [
							(openBlock(true), createElementBlock(Fragment, null, renderList(draft.value, (tag, index) => {
								return openBlock(), createElementBlock("div", {
									key: index,
									class: normalizeClass(_ctx.$style.customTelemetryTagsRow),
									"data-test-id": "workflow-settings-custom-telemetry-tags-row"
								}, [
									createVNode(unref(N8nInputLabel_default), {
										class: normalizeClass(_ctx.$style.customTelemetryTagsField),
										label: index === 0 ? unref(i18n).baseText("workflowSettings.customSpanAttributes.tag.key.displayName") : void 0,
										size: "small",
										"input-name": `workflow-custom-telemetry-tag-key-${index}`
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											id: `workflow-custom-telemetry-tag-key-${index}`,
											"model-value": tag.key,
											size: "medium",
											disabled: areControlsDisabled.value,
											placeholder: unref(i18n).baseText("workflowSettings.customSpanAttributes.tag.key.placeholder"),
											"aria-label": unref(i18n).baseText("workflowSettings.customSpanAttributes.tag.key.displayName"),
											"data-test-id": "workflow-settings-custom-telemetry-tags-key",
											"onUpdate:modelValue": ($event) => updateDraftTag(index, "key", String($event))
										}, null, 8, [
											"id",
											"model-value",
											"disabled",
											"placeholder",
											"aria-label",
											"onUpdate:modelValue"
										])]),
										_: 2
									}, 1032, [
										"class",
										"label",
										"input-name"
									]),
									createVNode(unref(N8nInputLabel_default), {
										class: normalizeClass(_ctx.$style.customTelemetryTagsField),
										label: index === 0 ? unref(i18n).baseText("workflowSettings.customSpanAttributes.tag.value.displayName") : void 0,
										size: "small",
										"input-name": `workflow-custom-telemetry-tag-value-${index}`
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											id: `workflow-custom-telemetry-tag-value-${index}`,
											"model-value": tag.value,
											size: "medium",
											disabled: areControlsDisabled.value,
											placeholder: unref(i18n).baseText("workflowSettings.customSpanAttributes.tag.value.placeholder"),
											"aria-label": unref(i18n).baseText("workflowSettings.customSpanAttributes.tag.value.displayName"),
											"data-test-id": "workflow-settings-custom-telemetry-tags-value",
											"onUpdate:modelValue": ($event) => updateDraftTag(index, "value", String($event))
										}, null, 8, [
											"id",
											"model-value",
											"disabled",
											"placeholder",
											"aria-label",
											"onUpdate:modelValue"
										])]),
										_: 2
									}, 1032, [
										"class",
										"label",
										"input-name"
									]),
									createVNode(unref(N8nIconButton_default), {
										icon: "trash-2",
										variant: "ghost",
										size: "small",
										disabled: areControlsDisabled.value,
										title: unref(i18n).baseText("workflowSettings.customSpanAttributes.delete"),
										"aria-label": unref(i18n).baseText("workflowSettings.customSpanAttributes.delete"),
										"data-test-id": "workflow-settings-custom-telemetry-tags-delete",
										onClick: ($event) => deleteTag(index)
									}, null, 8, [
										"disabled",
										"title",
										"aria-label",
										"onClick"
									])
								], 2);
							}), 128)),
							createBaseVNode("div", {
								ref_key: "addRow",
								ref: addRow
							}, [createVNode(unref(N8nButton_default), {
								icon: "plus",
								variant: "outline",
								size: "small",
								"native-type": "button",
								disabled: areControlsDisabled.value,
								class: normalizeClass(_ctx.$style.customTelemetryTagsAdd),
								"data-test-id": "workflow-settings-custom-telemetry-tags-add",
								onClick: addTag
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.customSpanAttributes.placeholder")), 1)]),
								_: 1
							}, 8, ["disabled", "class"])], 512),
							draftValidationError.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								size: "small",
								color: "danger",
								tag: "p",
								class: normalizeClass(_ctx.$style.customTelemetryTagsError),
								"data-test-id": "workflow-settings-custom-telemetry-tags-modal-error"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(draftValidationError.value), 1)]),
								_: 1
							}, 8, ["class"])) : createCommentVNode("", true)
						])]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							disabled: isSaving.value,
							"data-test-id": "workflow-settings-custom-telemetry-tags-cancel",
							onClick: cancelModal
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
							disabled: areControlsDisabled.value || hasDraftErrors.value,
							"data-test-id": "workflow-settings-custom-telemetry-tags-save",
							onClick: saveModal
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.save")), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open"])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_xyute_1",
	wrapper: "_wrapper_xyute_5",
	customTelemetryTags: "_customTelemetryTags_xyute_9",
	settingName: "_settingName_xyute_14",
	customTelemetryTagsControl: "_customTelemetryTagsControl_xyute_28",
	customTelemetryTagsSummary: "_customTelemetryTagsSummary_xyute_35",
	customTelemetryTagsCount: "_customTelemetryTagsCount_xyute_41",
	customTelemetryTagsConfigure: "_customTelemetryTagsConfigure_xyute_48",
	customTelemetryTagsModalTitle: "_customTelemetryTagsModalTitle_xyute_54",
	customTelemetryTagsDocsLink: "_customTelemetryTagsDocsLink_xyute_60",
	customTelemetryTagsRow: "_customTelemetryTagsRow_xyute_71",
	customTelemetryTagsField: "_customTelemetryTagsField_xyute_78",
	customTelemetryTagsAdd: "_customTelemetryTagsAdd_xyute_83",
	customTelemetryTagsError: "_customTelemetryTagsError_xyute_87"
} }]]);
// ../@n8n/composables/src/useRemoteSearch.ts
init_reactivity_esm_bundler();
/**
* Loads the options of a select or combobox from the server as the user types.
* Only the latest request changes `results`, `loading` and calls `onError`.
*/
function useRemoteSearch(options) {
	const results = shallowRef([]);
	const loading = ref(false);
	const { next, invalidate } = useLatestFetch();
	const { debounce } = useDebounce();
	let disposed = false;
	async function fetchLatest(query) {
		const isLatest = next();
		loading.value = true;
		try {
			const items = await options.fetch(query);
			if (!isLatest()) return;
			results.value = items;
		} catch (error) {
			if (!isLatest()) return;
			options.onError?.(error);
		} finally {
			if (isLatest()) loading.value = false;
		}
	}
	const debouncedLoad = debounce(fetchLatest, {
		debounceTime: options.debounceTime ?? DEBOUNCE_TIME.INPUT.SEARCH,
		trailing: true
	});
	async function load(query = "") {
		if (disposed) return;
		debouncedLoad.cancel();
		await fetchLatest(query);
	}
	function search(term) {
		if (disposed) return;
		invalidate();
		loading.value = true;
		debouncedLoad(term);
	}
	function cancel() {
		invalidate();
		debouncedLoad.cancel();
		loading.value = false;
	}
	onScopeDispose(() => {
		disposed = true;
		cancel();
	}, true);
	return {
		results,
		loading,
		load,
		search,
		cancel
	};
}
// src/features/workflows/components/WorkflowSettings/WorkflowSettings.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["textContent"];
var _hoisted_2 = { class: "list-option" };
var _hoisted_3 = { class: "option-headline" };
var _hoisted_4 = { class: "option-description" };
var _hoisted_5 = { class: "list-option" };
var _hoisted_6 = { class: "option-headline" };
var _hoisted_7 = { class: "option-description" };
var _hoisted_8 = ["textContent"];
var _hoisted_9 = ["disabled"];
var _hoisted_10 = ["textContent"];
var _hoisted_11 = ["textContent"];
var _hoisted_12 = ["textContent"];
var _hoisted_13 = ["textContent"];
var _hoisted_14 = ["textContent"];
var _hoisted_15 = ["textContent"];
var _hoisted_16 = ["textContent"];
var _hoisted_17 = { key: 0 };
var _hoisted_18 = { key: 1 };
var _hoisted_19 = { key: 0 };
var _hoisted_20 = { key: 1 };
var _hoisted_21 = { key: 2 };
var _hoisted_22 = ["textContent"];
var _hoisted_23 = {
	key: 5,
	"data-test-id": "workflow-settings-timeout-form"
};
var _hoisted_24 = ["textContent"];
var _hoisted_25 = { for: "availableInMCP" };
var _hoisted_26 = { for: "timeSavedPerExecution" };
var _hoisted_27 = { class: "ignore-key-press-canvas" };
var WorkflowSettings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowSettings",
	setup(__props) {
		const i18n = useI18n();
		const externalHooks = useExternalHooks();
		const toast = useToast();
		const telemetry = useTelemetry();
		const { trackMcpAccessEnabledForWorkflow } = useMcp();
		const { registerCustomAction, unregisterCustomAction } = useGlobalLinkActions();
		const pageRedirectionHelper = usePageRedirectionHelper();
		const { isEnabled: isCredentialResolverEnabled } = useDynamicCredentials();
		const instanceRedactionFloor = ref("off");
		const originalRedactionPolicy = ref(void 0);
		const canListCredentialResolvers = hasPermission(["rbac"], { rbac: { scope: "credentialResolver:list" } });
		const canCreateCredentialResolver = hasPermission(["rbac"], { rbac: { scope: "credentialResolver:create" } });
		const canUpdateCredentialResolver = hasPermission(["rbac"], { rbac: { scope: "credentialResolver:update" } });
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const nodeTypesStore = useNodeTypesStore();
		const sourceControlStore = useSourceControlStore();
		const collaborationStore = useCollaborationStore();
		const workflowsStore = useWorkflowsStore();
		const workflowsListStore = useWorkflowsListStore();
		const projectsStore = useProjectsStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const workflowsEEStore = useWorkflowsEEStore();
		const nodeCreatorStore = useNodeCreatorStore();
		const posthogStore = usePostHog();
		const isLoading = ref(true);
		const hasCustomTelemetryTagErrors = ref(false);
		const workflowCallerPolicyOptions = ref([]);
		const redactionToggleOptions = ref([{
			key: "default",
			value: i18n.baseText("workflowSettings.redactionOptions.default")
		}, {
			key: "redact",
			value: i18n.baseText("workflowSettings.redactionOptions.redact")
		}]);
		const saveDataErrorExecutionOptions = ref([]);
		const saveDataSuccessExecutionOptions = ref([]);
		const saveExecutionProgressOptions = ref([]);
		const saveManualOptions = ref([]);
		const executionLogicAllOptions = ref([
			{
				key: "v0",
				value: i18n.baseText("workflowSettings.executionLogic.v0.title"),
				description: i18n.baseText("workflowSettings.executionLogic.v0.description")
			},
			{
				key: "v1",
				value: i18n.baseText("workflowSettings.executionLogic.v1.title"),
				description: i18n.baseText("workflowSettings.executionLogic.v1.description")
			},
			{
				key: "v2",
				value: i18n.baseText("workflowSettings.executionLogic.v2.title"),
				description: i18n.baseText("workflowSettings.executionLogic.v2.description")
			}
		]);
		const timezones = ref([]);
		const workflowSettings = ref({});
		const credentialResolverSelectRef = ref(null);
		const originalBinaryMode = ref(void 0);
		const { resolvers: credentialResolvers, resolverTypes: credentialResolverTypes, fetchResolvers: loadCredentialResolvers, fetchResolverTypes: loadCredentialResolverTypes, openCreateModal, openEditModal } = useCredentialResolvers();
		const executionTimeout = ref(0);
		const maxExecutionTimeout = ref(0);
		const timeoutHMS = ref({
			hours: 0,
			minutes: 0,
			seconds: 0
		});
		const isSelectedResolverEditable = computed(() => {
			const resolverId = workflowSettings.value.credentialResolverId;
			if (!resolverId) return false;
			const resolver = credentialResolvers.value.find((r) => r.id === resolverId);
			if (!resolver) return false;
			return !!credentialResolverTypes.value.find((t) => t.name === resolver.type)?.options?.length;
		});
		const selectedResolverId = computed({
			get() {
				const resolverId = workflowSettings.value.credentialResolverId;
				if (resolverId) return resolverId;
				return credentialResolvers.value.some((r) => r.id === "system-n8n") ? SYSTEM_RESOLVER_ID : void 0;
			},
			set(value) {
				workflowSettings.value.credentialResolverId = value === "system-n8n" ? void 0 : value;
			}
		});
		const helpTexts = computed(() => ({
			errorWorkflow: i18n.baseText("workflowSettings.helpTexts.errorWorkflow"),
			timezone: i18n.baseText("workflowSettings.helpTexts.timezone"),
			credentialResolver: i18n.baseText("workflowSettings.helpTexts.credentialResolver"),
			saveDataErrorExecution: i18n.baseText("workflowSettings.helpTexts.saveDataErrorExecution"),
			saveDataSuccessExecution: i18n.baseText("workflowSettings.helpTexts.saveDataSuccessExecution"),
			saveExecutionProgress: i18n.baseText("workflowSettings.helpTexts.saveExecutionProgress"),
			saveManualExecutions: i18n.baseText("workflowSettings.helpTexts.saveManualExecutions"),
			executionTimeoutToggle: i18n.baseText("workflowSettings.helpTexts.executionTimeoutToggle"),
			executionTimeout: i18n.baseText("workflowSettings.helpTexts.executionTimeout"),
			workflowCallerPolicy: i18n.baseText("workflowSettings.helpTexts.workflowCallerPolicy"),
			workflowCallerIds: i18n.baseText("workflowSettings.helpTexts.workflowCallerIds"),
			redactProductionData: i18n.baseText("workflowSettings.helpTexts.redactProductionData"),
			redactManualData: i18n.baseText("workflowSettings.helpTexts.redactManualData"),
			redactCallerExecutions: i18n.baseText("workflowSettings.helpTexts.redactCallerExecutions"),
			engineType: i18n.baseText("workflowSettings.helpTexts.engineType")
		}));
		const defaultValues = ref({
			timezone: "America/New_York",
			saveDataErrorExecution: "all",
			saveDataSuccessExecution: "all",
			saveExecutionProgress: false,
			saveManualExecutions: false,
			workflowCallerPolicy: "workflowsFromSameOwner",
			availableInMCP: false,
			redactCallerExecutions: true
		});
		const executionLogic = computed(() => {
			if (workflowSettings.value.binaryMode === "combined") return "v2";
			return workflowSettings.value.executionOrder || "v0";
		});
		function toSelectItems(options) {
			return options.map((option) => ({
				value: option.key,
				label: option.value
			}));
		}
		function booleanChoiceValue(value) {
			if (value === true) return "true";
			if (value === false) return "false";
			return "DEFAULT";
		}
		function toBooleanSetting(value) {
			if (value === "true") return true;
			if (value === "false") return false;
			if (value === "DEFAULT") return "DEFAULT";
		}
		function toRedactionMode(value) {
			if (value === "default" || value === "redact") return value;
		}
		const callerPolicyItems = computed(() => toSelectItems(workflowCallerPolicyOptions.value));
		const saveDataErrorItems = computed(() => toSelectItems(saveDataErrorExecutionOptions.value));
		const saveDataSuccessItems = computed(() => toSelectItems(saveDataSuccessExecutionOptions.value));
		const saveManualItems = computed(() => toSelectItems(saveManualOptions.value));
		const saveProgressItems = computed(() => toSelectItems(saveExecutionProgressOptions.value));
		const redactionItems = computed(() => toSelectItems(redactionToggleOptions.value));
		function onCallerPolicyChange(value) {
			if (value === "any" || value === "none" || value === "workflowsFromAList" || value === "workflowsFromSameOwner") workflowSettings.value.callerPolicy = value;
		}
		function onSaveDataErrorChange(value) {
			if (value === "DEFAULT" || value === "all" || value === "none") workflowSettings.value.saveDataErrorExecution = value;
		}
		function onSaveDataSuccessChange(value) {
			if (value === "DEFAULT" || value === "all" || value === "none") workflowSettings.value.saveDataSuccessExecution = value;
		}
		function onSaveManualExecutionsChange(value) {
			const next = toBooleanSetting(value);
			if (next !== void 0) workflowSettings.value.saveManualExecutions = next;
		}
		function onSaveExecutionProgressChange(value) {
			const next = toBooleanSetting(value);
			if (next !== void 0) workflowSettings.value.saveExecutionProgress = next;
		}
		function onRedactProductionDataChange(value) {
			const next = toRedactionMode(value);
			if (next !== void 0) redactProductionData.value = next;
		}
		function onRedactManualDataChange(value) {
			const next = toRedactionMode(value);
			if (next !== void 0) redactManualData.value = next;
		}
		function onTimeSavedModeChange(value) {
			if (value === "fixed" || value === "dynamic") workflowSettings.value.timeSavedMode = value;
		}
		const isMCPEnabled = computed(() => settingsStore.isModuleActive("mcp") && settingsStore.moduleSettings.mcp?.mcpAccessEnabled);
		const readOnlyEnv = computed(() => sourceControlStore.preferences.branchReadOnly || collaborationStore.shouldBeReadOnly);
		const workflowName = computed(() => workflowDocumentStore.value.name);
		const workflowId = computed(() => workflowDocumentStore.value.workflowId);
		const workflow = computed(() => workflowsListStore.getWorkflowById(workflowId.value));
		const isSharingEnabled = computed(() => settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.Sharing]);
		const workflowOwnerName = computed(() => {
			const fallback = i18n.baseText("workflowSettings.callerPolicy.options.workflowsFromSameProject");
			return workflowsEEStore.getWorkflowOwnerName(`${workflowId.value}`, fallback);
		});
		const workflowPermissions = computed(() => getResourcePermissions(workflow.value?.scopes).workflow);
		const projectPermissions = computed(() => {
			const project = projectsStore.myProjects.find((p) => p.id === workflow.value?.homeProject?.id) ?? projectsStore.personalProject;
			return getResourcePermissions(project?.scopes);
		});
		const isDataRedactionLicensed = computed(() => settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.DataRedaction]);
		const isRedactionSettingVisible = computed(() => settingsStore.isModuleActive("redaction"));
		const isEngineTypeSettingVisible = computed(() => settingsStore.isModuleActive("engine-v2"));
		const engineTypeOptions = computed(() => [{
			key: "v1",
			value: i18n.baseText("workflowSettings.engineType.v1"),
			description: i18n.baseText("workflowSettings.engineType.v1.description")
		}, {
			key: "v2",
			value: i18n.baseText("workflowSettings.engineType.v2"),
			description: i18n.baseText("workflowSettings.engineType.v2.description")
		}]);
		const engineTypeItems = computed(() => engineTypeOptions.value.map((option) => ({
			value: option.key,
			label: option.value
		})));
		function engineTypeDescription(value) {
			return engineTypeOptions.value.find((option) => option.key === value)?.description ?? "";
		}
		const engineType = computed({
			get() {
				return workflowSettings.value.engineType ?? "v1";
			},
			set(value) {
				workflowSettings.value.engineType = value;
			}
		});
		const isEngineTypeChangePendingPublish = computed(() => {
			const activeVersion = workflowDocumentStore.value.activeVersion;
			if (!activeVersion) return false;
			return pickVersionedSettings(activeVersion.settings).engineType !== engineType.value;
		});
		const openEngineV2Findings = useOpenEngineV2Findings();
		const engineV2Issues = computed(() => {
			if (!isEngineTypeSettingVisible.value) return [];
			return findEngineV2Issues({
				nodes: workflowDocumentStore.value.allNodes,
				connections: workflowDocumentStore.value.connectionsBySourceNode,
				settings: settingsToSave()
			});
		});
		async function onEngineTypeChange(value) {
			if (value !== "v1" && value !== "v2") return;
			const previous = workflowSettings.value.engineType;
			engineType.value = value;
			if (value !== "v2" || previous === "v2" || engineV2Issues.value.length === 0) return;
			if (!await confirmEngineV2Switch({
				count: engineV2Issues.value.length,
				hasBlocking: hasBlockingGroup(engineV2Issues.value),
				hasPublishedVersion: !!workflowDocumentStore.value.activeVersion
			})) {
				if (previous === void 0) delete workflowSettings.value.engineType;
				else workflowSettings.value.engineType = previous;
				return;
			}
			const hasIssues = engineV2Issues.value.length > 0;
			if (await saveSettings() && hasIssues) await openEngineV2Findings(workflowId.value);
		}
		const isExecutionLogicSettingVisible = computed(() => !(isEngineTypeSettingVisible.value && engineType.value === "v2"));
		const isProductionRedactionLockedByFloor = computed(() => instanceRedactionFloor.value === "production" || instanceRedactionFloor.value === "all");
		const isManualRedactionLockedByFloor = computed(() => instanceRedactionFloor.value === "all");
		function resolveRedactionLockReason(currentValue, lockedByFloor) {
			if (!isDataRedactionLicensed.value) return null;
			if (lockedByFloor) return "floor";
			if (currentValue === "default" ? !projectPermissions.value.workflow.enableRedaction : !projectPermissions.value.workflow.disableRedaction) return "permission";
			return null;
		}
		const productionRedactionLockReason = computed(() => resolveRedactionLockReason(redactProductionData.value, isProductionRedactionLockedByFloor.value));
		const manualRedactionLockReason = computed(() => resolveRedactionLockReason(redactManualData.value, isManualRedactionLockedByFloor.value));
		const isProductionRedactionLocked = computed(() => productionRedactionLockReason.value !== null);
		const isManualRedactionLocked = computed(() => manualRedactionLockReason.value !== null);
		const isCallerRedactionLocked = computed(() => {
			if (!isDataRedactionLicensed.value) return false;
			return workflowSettings.value.redactCallerExecutions !== false ? !projectPermissions.value.workflow.disableRedaction : !projectPermissions.value.workflow.enableRedaction;
		});
		const redactionMembersModalOpen = ref(false);
		function goToDataRedactionUpgrade() {
			pageRedirectionHelper.goToUpgrade("workflow-settings", "upgrade-data-redaction");
		}
		const workflowHasDynamicCredentials = computed(() => isCredentialResolverEnabled.value && !!workflowSettings.value.credentialResolverId);
		const isWorkflowSettingsReadOnly = computed(() => readOnlyEnv.value || !workflowPermissions.value.update);
		/**
		* Projects a stored `redactionPolicy` onto its runtime-effective channels.
		* Matches `RedactionContextHook`, which upgrades legacy `manual-only` policies
		* to redact both production and manual executions.
		*/
		function effectivePolicyChannels(policy) {
			const channels = policyToChannels(policy ?? "none");
			return {
				production: channels.production || channels.manual,
				manual: channels.manual
			};
		}
		/**
		* Maps the two redaction toggles to/from the single `redactionPolicy` field.
		*
		* | Production | Manual  | → redactionPolicy |
		* |------------|---------|-------------------|
		* | default    | default | none              |
		* | redact     | redact  | all               |
		* | redact     | default | non-manual        |
		*
		* A stored `manual-only` policy reads as `redact` on both channels to match
		* runtime behavior. Turning production off always resets both channels to `none`.
		*/
		const redactProductionData = computed({
			get() {
				if (workflowHasDynamicCredentials.value) return "redact";
				return effectivePolicyChannels(workflowSettings.value.redactionPolicy).production ? "redact" : "default";
			},
			set(val) {
				if (val === "redact") {
					const manualRedacted = redactManualData.value === "redact";
					workflowSettings.value.redactionPolicy = manualRedacted ? "all" : "non-manual";
				} else workflowSettings.value.redactionPolicy = "none";
			}
		});
		const redactManualData = computed({
			get() {
				return effectivePolicyChannels(workflowSettings.value.redactionPolicy).manual ? "redact" : "default";
			},
			set(val) {
				const productionRedacted = redactProductionData.value === "redact";
				if (val === "redact") workflowSettings.value.redactionPolicy = productionRedacted ? "all" : "manual-only";
				else workflowSettings.value.redactionPolicy = productionRedacted ? "non-manual" : "none";
			}
		});
		const isCallerRedactionSettingVisible = computed(() => redactProductionData.value === "redact" || redactManualData.value === "redact");
		const isManualRedactionDisabledByProduction = computed(() => redactProductionData.value !== "redact");
		watch(redactProductionData, (newVal) => {
			if (newVal !== "redact" && redactManualData.value === "redact") redactManualData.value = "default";
		});
		watch([isProductionRedactionLockedByFloor, isManualRedactionLockedByFloor], ([prodLocked, manualLocked]) => {
			if (prodLocked && redactProductionData.value !== "redact") redactProductionData.value = "redact";
			if (manualLocked && redactManualData.value !== "redact") redactManualData.value = "redact";
		});
		const mcpToggleDisabled = computed(() => {
			return readOnlyEnv.value || !workflowPermissions.value.update;
		});
		const mcpToggleTooltip = computed(() => {
			return i18n.baseText("workflowSettings.availableInMCP.tooltip");
		});
		const savedTimeNodes = computed(() => {
			if (!workflow?.value?.nodes) return [];
			return workflow.value.nodes.filter((node) => node.type === "n8n-nodes-base.timeSaved" && node.disabled !== true);
		});
		const hasSavedTimeNodes = computed(() => {
			return savedTimeNodes.value.length > 0;
		});
		const timeSavedModeOptions = computed(() => [{
			label: i18n.baseText("workflowSettings.timeSavedPerExecution.tab.fixed"),
			value: "fixed"
		}, {
			label: i18n.baseText("workflowSettings.timeSavedPerExecution.tab.dynamic"),
			value: "dynamic"
		}]);
		const executionLogicOptions = computed(() => {
			if (workflowSettings.value.binaryMode === "combined") return executionLogicAllOptions.value;
			if (posthogStore.isVariantEnabled(EXECUTION_LOGIC_V2_EXPERIMENT.name, EXECUTION_LOGIC_V2_EXPERIMENT.variant)) return executionLogicAllOptions.value;
			return executionLogicAllOptions.value.filter((option) => option.key !== "v2");
		});
		const executionLogicItems = computed(() => executionLogicOptions.value.map((option) => ({
			value: option.key,
			label: option.value
		})));
		function executionLogicDescription(value) {
			return executionLogicOptions.value.find((option) => option.key === value)?.description ?? "";
		}
		const onCallerIdsInput = (str) => {
			workflowSettings.value.callerIds = /^[a-zA-Z0-9,\s_-]+$/.test(str) ? str : str.replace(/[^a-zA-Z0-9,\s_-]/g, "");
		};
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_SETTINGS_MODAL_KEY]?.open === true);
		const closeDialog = () => {
			uiStore.closeModal(WORKFLOW_SETTINGS_MODAL_KEY);
			externalHooks.run("workflowSettings.dialogVisibleChanged", { dialogVisible: false });
		};
		const onDialogOpenChange = (open) => {
			if (!open) closeDialog();
		};
		const setTheTimeout = (key, value) => {
			const time = value ? parseInt(value, 10) : 0;
			timeoutHMS.value = {
				...timeoutHMS.value,
				[key]: time
			};
		};
		const loadWorkflowCallerPolicyOptions = async () => {
			workflowCallerPolicyOptions.value = [
				{
					key: "none",
					value: i18n.baseText("workflowSettings.callerPolicy.options.none")
				},
				{
					key: "workflowsFromSameOwner",
					value: i18n.baseText(workflow.value?.homeProject?.type === ProjectTypes.Personal ? "workflowSettings.callerPolicy.options.workflowsFromPersonalProject" : "workflowSettings.callerPolicy.options.workflowsFromTeamProject", { interpolate: { projectName: workflowOwnerName.value } })
				},
				{
					key: "workflowsFromAList",
					value: i18n.baseText("workflowSettings.callerPolicy.options.workflowsFromAList")
				},
				{
					key: "any",
					value: i18n.baseText("workflowSettings.callerPolicy.options.any")
				}
			];
		};
		const loadSaveDataErrorExecutionOptions = async () => {
			saveDataErrorExecutionOptions.value = [
				{
					key: "DEFAULT",
					value: i18n.baseText("workflowSettings.saveDataErrorExecutionOptions.defaultSave", { interpolate: { defaultValue: defaultValues.value.saveDataErrorExecution === "all" ? i18n.baseText("workflowSettings.saveDataErrorExecutionOptions.save") : i18n.baseText("workflowSettings.saveDataErrorExecutionOptions.doNotSave") } })
				},
				{
					key: "all",
					value: i18n.baseText("workflowSettings.saveDataErrorExecutionOptions.save")
				},
				{
					key: "none",
					value: i18n.baseText("workflowSettings.saveDataErrorExecutionOptions.doNotSave")
				}
			];
		};
		const loadSaveDataSuccessExecutionOptions = async () => {
			saveDataSuccessExecutionOptions.value = [
				{
					key: "DEFAULT",
					value: i18n.baseText("workflowSettings.saveDataSuccessExecutionOptions.defaultSave", { interpolate: { defaultValue: defaultValues.value.saveDataSuccessExecution === "all" ? i18n.baseText("workflowSettings.saveDataSuccessExecutionOptions.save") : i18n.baseText("workflowSettings.saveDataSuccessExecutionOptions.doNotSave") } })
				},
				{
					key: "all",
					value: i18n.baseText("workflowSettings.saveDataSuccessExecutionOptions.save")
				},
				{
					key: "none",
					value: i18n.baseText("workflowSettings.saveDataSuccessExecutionOptions.doNotSave")
				}
			];
		};
		const loadSaveExecutionProgressOptions = async () => {
			saveExecutionProgressOptions.value = [
				{
					key: "DEFAULT",
					value: i18n.baseText("workflowSettings.saveExecutionProgressOptions.defaultSave", { interpolate: { defaultValue: defaultValues.value.saveExecutionProgress ? i18n.baseText("workflowSettings.saveExecutionProgressOptions.save") : i18n.baseText("workflowSettings.saveExecutionProgressOptions.doNotSave") } })
				},
				{
					key: "true",
					value: i18n.baseText("workflowSettings.saveExecutionProgressOptions.save")
				},
				{
					key: "false",
					value: i18n.baseText("workflowSettings.saveExecutionProgressOptions.doNotSave")
				}
			];
		};
		const loadSaveManualOptions = async () => {
			saveManualOptions.value = [
				{
					key: "DEFAULT",
					value: i18n.baseText("workflowSettings.saveManualOptions.defaultSave", { interpolate: { defaultValue: defaultValues.value.saveManualExecutions ? i18n.baseText("workflowSettings.saveManualOptions.save") : i18n.baseText("workflowSettings.saveManualOptions.doNotSave") } })
				},
				{
					key: "true",
					value: i18n.baseText("workflowSettings.saveManualOptions.save")
				},
				{
					key: "false",
					value: i18n.baseText("workflowSettings.saveManualOptions.doNotSave")
				}
			];
		};
		const loadTimezones = async () => {
			if (timezones.value.length !== 0) return;
			const timezonesData = await settingsStore.getTimezones();
			const rawDefaultTimezone = timezonesData[defaultValues.value.timezone];
			const defaultTimezoneValue = typeof rawDefaultTimezone === "string" ? rawDefaultTimezone : i18n.baseText("workflowSettings.defaultTimezoneNotValid");
			timezones.value.push({
				value: "DEFAULT",
				label: i18n.baseText("workflowSettings.defaultTimezone", { interpolate: { defaultTimezoneValue } })
			});
			for (const [timezone, label] of Object.entries(timezonesData)) timezones.value.push({
				value: timezone,
				label: typeof label === "string" ? label : timezone
			});
		};
		async function fetchErrorWorkflows(query) {
			const choices = (await workflowsListStore.searchWorkflows({
				query: query || void 0,
				isArchived: false,
				triggerNodeTypes: ["n8n-nodes-base.errorTrigger"]
			})).map((workflow) => ({
				id: workflow.id,
				name: workflow.name,
				active: workflow.active
			}));
			choices.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
			return choices;
		}
		function showErrorWorkflowsLoadError(error) {
			toast.showError(error, i18n.baseText("workflowSettings.errorWorkflow.loadError.title"), { message: i18n.baseText("workflowSettings.errorWorkflow.loadError.message") });
		}
		const { results: errorWorkflows, loading: errorWorkflowsLoading, load: loadErrorWorkflows, search: searchErrorWorkflows } = useRemoteSearch({
			fetch: fetchErrorWorkflows,
			onError: showErrorWorkflowsLoadError
		});
		const selectedErrorWorkflow = ref();
		let requestedErrorWorkflowQuery = "";
		watch([errorWorkflows, () => workflowSettings.value.errorWorkflow], ([workflows, id]) => {
			selectedErrorWorkflow.value = workflows.find((workflow) => workflow.id === id) ?? (selectedErrorWorkflow.value?.id === id ? selectedErrorWorkflow.value : void 0);
		});
		const errorWorkflowItems = computed(() => {
			const selected = selectedErrorWorkflow.value;
			return (selected && !errorWorkflows.value.some((workflow) => workflow.id === selected.id) ? [...errorWorkflows.value, selected] : errorWorkflows.value).map((workflow) => ({
				value: workflow.id,
				label: workflow.name ?? "",
				disabled: workflow.active === false
			}));
		});
		function onErrorWorkflowSearchTerm(term) {
			const selectedId = workflowSettings.value.errorWorkflow;
			const selectedName = errorWorkflowItems.value.find((item) => item.value === selectedId)?.label;
			const query = term === selectedId || term === selectedName ? "" : term;
			if (query === requestedErrorWorkflowQuery) return;
			requestedErrorWorkflowQuery = query;
			searchErrorWorkflows(query);
		}
		const handleCreateNewResolver = async () => {
			credentialResolverSelectRef.value?.blur();
			await nextTick();
			openCreateModal({ onSave: async (resolverId) => {
				await loadCredentialResolvers({ includeSystem: true });
				workflowSettings.value.credentialResolverId = resolverId;
			} });
		};
		const handleEditResolver = async () => {
			if (!workflowSettings.value.credentialResolverId) return;
			openEditModal(workflowSettings.value.credentialResolverId, {
				onSave: async () => {
					await loadCredentialResolvers({ includeSystem: true });
				},
				onDelete: async (deletedResolverId) => {
					await loadCredentialResolvers({ includeSystem: true });
					if (workflowSettings.value.credentialResolverId === deletedResolverId) workflowSettings.value.credentialResolverId = void 0;
				}
			});
		};
		const convertToHMS = (num) => {
			if (num > 0) {
				const hours = Math.floor(num / 3600);
				const remainder = num % 3600;
				return {
					hours,
					minutes: Math.floor(remainder / 60),
					seconds: remainder % 60
				};
			}
			return {
				hours: 0,
				minutes: 0,
				seconds: 0
			};
		};
		const saveCustomTelemetryTags = async (customTelemetryTags) => {
			try {
				await workflowsStore.updateWorkflow(workflowId.value, {
					settings: { customTelemetryTags },
					expectedChecksum: workflowDocumentStore.value.checksum
				});
				workflowDocumentStore.value.mergeSettings({ customTelemetryTags });
			} catch (error) {
				toast.showError(error, i18n.baseText("workflowSettings.showError.saveSettings3.title"));
				throw error;
			}
		};
		/**
		* Floor-locked redaction channels are display-only: the coercion watch forces the locked
		* select(s) to "redact" for clarity, but that must never be persisted as the workflow's own
		* choice. Rebuild the saved policy from the stored value for floor-locked channels and the
		* current selection for editable ones. (ENT-35)
		*/
		function redactionPolicyToSave() {
			const original = effectivePolicyChannels(originalRedactionPolicy.value);
			const production = isProductionRedactionLockedByFloor.value ? original.production : redactProductionData.value === "redact";
			const manual = isManualRedactionLockedByFloor.value ? original.manual : redactManualData.value === "redact";
			return production === original.production && manual === original.manual ? originalRedactionPolicy.value : channelsToPolicy({
				production,
				manual
			});
		}
		/** A copy of the settings as Save sends them, without the checks and messages of Save. */
		function settingsToSave() {
			return {
				...workflowSettings.value,
				...isRedactionSettingVisible.value && { redactionPolicy: redactionPolicyToSave() }
			};
		}
		/** Saves the settings and closes the modal. Returns true only when the save succeeds. */
		const saveSettings = async () => {
			if (hasCustomTelemetryTagErrors.value) return false;
			const data = { settings: { ...workflowSettings.value } };
			const { hours, minutes, seconds } = timeoutHMS.value;
			data.settings.executionTimeout = data.settings.executionTimeout !== -1 ? hours * 3600 + minutes * 60 + seconds : -1;
			if (data.settings.executionTimeout === 0) {
				toast.showError(new Error(i18n.baseText("workflowSettings.showError.saveSettings1.errorMessage")), i18n.baseText("workflowSettings.showError.saveSettings1.title"), { message: i18n.baseText("workflowSettings.showError.saveSettings1.message") + ":" });
				return false;
			}
			if (workflowSettings.value?.maxExecutionTimeout && data.settings.executionTimeout > workflowSettings.value?.maxExecutionTimeout) {
				const convertedMaxExecutionTimeout = convertToHMS(workflowSettings.value.maxExecutionTimeout);
				toast.showError(new Error(i18n.baseText("workflowSettings.showError.saveSettings2.errorMessage", { interpolate: {
					hours: convertedMaxExecutionTimeout.hours.toString(),
					minutes: convertedMaxExecutionTimeout.minutes.toString(),
					seconds: convertedMaxExecutionTimeout.seconds.toString()
				} })), i18n.baseText("workflowSettings.showError.saveSettings2.title"), { message: i18n.baseText("workflowSettings.showError.saveSettings2.message") + ":" });
				return false;
			}
			delete data.settings.maxExecutionTimeout;
			if (!data.settings.errorWorkflow) data.settings.errorWorkflow = "DEFAULT";
			if (isCredentialResolverEnabled.value && !data.settings.credentialResolverId) data.settings.credentialResolverId = "";
			if (isRedactionSettingVisible.value) data.settings.redactionPolicy = redactionPolicyToSave();
			isLoading.value = true;
			data.versionId = workflowDocumentStore.value.versionId;
			data.expectedChecksum = workflowDocumentStore.value.checksum;
			try {
				await workflowsStore.updateWorkflow(workflowId.value, data);
			} catch (error) {
				toast.showError(error, i18n.baseText("workflowSettings.showError.saveSettings3.title"));
				isLoading.value = false;
				return false;
			}
			const localWorkflowSettings = Object.fromEntries(Object.entries(data.settings).filter(([, value]) => value !== "DEFAULT"));
			const oldSettings = workflowDocumentStore.value.getSettingsSnapshot();
			workflowDocumentStore.value.setSettings(localWorkflowSettings);
			isLoading.value = false;
			toast.showMessage({
				title: i18n.baseText("workflowSettings.showMessage.saveSettings.title"),
				type: "success"
			});
			closeDialog();
			externalHooks.run("workflowSettings.saveSettings", { oldSettings: { ...oldSettings } });
			telemetry.track("User updated workflow settings", {
				workflow_id: workflowDocumentStore.value.workflowId,
				time_saved: workflowSettings.value.timeSavedPerExecution ?? "",
				error_workflow: data.settings.errorWorkflow ?? ""
			});
			if (isMCPEnabled.value && workflowSettings.value.availableInMCP) trackMcpAccessEnabledForWorkflow(workflowId.value);
			if (workflowSettings.value.binaryMode !== originalBinaryMode.value) toast.showMessage({
				title: i18n.baseText("workflowSettings.executionLogic.changed.title"),
				message: h("span", [i18n.baseText("workflowSettings.executionLogic.changed.description"), h(N8nLink_default, {
					to: "https://docs.n8n.io/data/binary-data/",
					size: "small",
					newWindow: true
				}, () => i18n.baseText("generic.learnMore"))]),
				type: "warning",
				duration: 0
			});
			return true;
		};
		const toggleTimeout = () => {
			workflowSettings.value.executionTimeout = workflowSettings.value.executionTimeout === -1 ? 0 : -1;
		};
		const toggleAvailableInMCP = () => {
			workflowSettings.value.availableInMCP = !workflowSettings.value.availableInMCP;
		};
		const toggleRedactCallerExecutions = () => {
			workflowSettings.value.redactCallerExecutions = workflowSettings.value.redactCallerExecutions === false;
		};
		const updateTimeSavedPerExecution = (value) => {
			const numValue = typeof value === "number" && Number.isFinite(value) ? Math.trunc(value) : NaN;
			workflowSettings.value.timeSavedPerExecution = Number.isNaN(numValue) ? void 0 : numValue < 0 ? 0 : numValue;
		};
		const onExecutionLogicModeChange = (value) => {
			if (value === "v0" || value === "v1") {
				workflowSettings.value.binaryMode = BINARY_MODE_SEPARATE;
				workflowSettings.value.executionOrder = value;
			}
			if (value === "v2") {
				workflowSettings.value.binaryMode = BINARY_MODE_COMBINED;
				workflowSettings.value.executionOrder = "v1";
			}
		};
		function onExecutionLogicSelect(value) {
			if (typeof value === "string") onExecutionLogicModeChange(value);
		}
		onMounted(async () => {
			executionTimeout.value = rootStore.executionTimeout;
			maxExecutionTimeout.value = rootStore.maxExecutionTimeout;
			if (!workflowsStore.isWorkflowSaved[workflowDocumentStore.value.workflowId]) {
				toast.showMessage({
					title: i18n.baseText("workflowSettings.showMessage.noWorkflowActive.title"),
					message: i18n.baseText("workflowSettings.showMessage.noWorkflowActive.message"),
					type: "error",
					duration: 0
				});
				closeDialog();
				return;
			}
			defaultValues.value.saveDataErrorExecution = settingsStore.saveDataErrorExecution;
			defaultValues.value.saveDataSuccessExecution = settingsStore.saveDataSuccessExecution;
			defaultValues.value.saveManualExecutions = settingsStore.saveManualExecutions;
			defaultValues.value.saveExecutionProgress = settingsStore.saveDataProgressExecution;
			defaultValues.value.timezone = rootStore.timezone;
			defaultValues.value.workflowCallerPolicy = settingsStore.workflowCallerPolicyDefaultOption;
			isLoading.value = true;
			let resolversLoaded = false;
			try {
				const promises = [
					workflowsListStore.fetchWorkflow(workflowId.value),
					loadErrorWorkflows(),
					loadSaveDataErrorExecutionOptions(),
					loadSaveDataSuccessExecutionOptions(),
					loadSaveExecutionProgressOptions(),
					loadSaveManualOptions(),
					loadTimezones(),
					loadWorkflowCallerPolicyOptions()
				];
				if (isCredentialResolverEnabled.value && canListCredentialResolvers) promises.push(loadCredentialResolvers({ includeSystem: true }).then((success) => {
					resolversLoaded = success;
				}), loadCredentialResolverTypes());
				await Promise.all(promises);
			} catch (error) {
				toast.showError(error, i18n.baseText("workflowSettings.showError.loadSettings.title"), { message: i18n.baseText("workflowSettings.showError.loadSettings.message") });
			}
			const workflowSettingsData = workflowDocumentStore.value.getSettingsSnapshot();
			if (workflowSettingsData.timeSavedMode === void 0) workflowSettingsData.timeSavedMode = "fixed";
			if (!workflowSettingsData.errorWorkflow || workflowSettingsData.errorWorkflow === "DEFAULT") workflowSettingsData.errorWorkflow = void 0;
			if (workflowSettingsData.timezone === void 0) workflowSettingsData.timezone = "DEFAULT";
			if (workflowSettingsData.saveDataErrorExecution === void 0) workflowSettingsData.saveDataErrorExecution = "DEFAULT";
			if (workflowSettingsData.saveDataSuccessExecution === void 0) workflowSettingsData.saveDataSuccessExecution = "DEFAULT";
			if (workflowSettingsData.saveExecutionProgress === void 0) workflowSettingsData.saveExecutionProgress = "DEFAULT";
			if (workflowSettingsData.saveManualExecutions === void 0) workflowSettingsData.saveManualExecutions = "DEFAULT";
			if (workflowSettingsData.callerPolicy === void 0) workflowSettingsData.callerPolicy = defaultValues.value.workflowCallerPolicy;
			if (nodeTypesStore.isNodeTypeUnavailable("n8n-nodes-base.executeWorkflow")) workflowSettingsData.callerPolicy = "none";
			if (workflowSettingsData.executionTimeout === void 0) workflowSettingsData.executionTimeout = rootStore.executionTimeout;
			if (workflowSettingsData.maxExecutionTimeout === void 0) workflowSettingsData.maxExecutionTimeout = rootStore.maxExecutionTimeout;
			if (workflowSettingsData.executionOrder === void 0) workflowSettingsData.executionOrder = "v0";
			if (workflowSettingsData.binaryMode === void 0) workflowSettingsData.binaryMode = BINARY_MODE_SEPARATE;
			if (workflowSettingsData.availableInMCP === void 0) workflowSettingsData.availableInMCP = defaultValues.value.availableInMCP;
			if (workflowSettingsData.redactCallerExecutions === void 0) workflowSettingsData.redactCallerExecutions = defaultValues.value.redactCallerExecutions;
			originalBinaryMode.value = workflowSettingsData.binaryMode;
			workflowSettings.value = workflowSettingsData;
			originalRedactionPolicy.value = workflowSettingsData.redactionPolicy;
			if (isDataRedactionLicensed.value) try {
				const response = await getSecuritySettings(rootStore.restApiContext);
				instanceRedactionFloor.value = response.redactionEnforcement?.floor ?? "off";
			} catch (error) {
				console.debug("Failed to fetch redaction enforcement state", error);
			}
			if (resolversLoaded && workflowSettingsData.credentialResolverId && !credentialResolvers.value.some((r) => r.id === workflowSettingsData.credentialResolverId)) workflowSettings.value.credentialResolverId = void 0;
			timeoutHMS.value = convertToHMS(workflowSettingsData.executionTimeout);
			isLoading.value = false;
			externalHooks.run("workflowSettings.dialogVisibleChanged", { dialogVisible: true });
			telemetry.track("User opened workflow settings", { workflow_id: workflowDocumentStore.value.workflowId });
			registerCustomAction({
				key: "openSavedTimeNodeCreator",
				action: () => {
					closeDialog();
					nodeCreatorStore.openNodeCreatorForRegularNodes(workflowDocumentStore.value.workflowId, NODE_CREATOR_OPEN_SOURCES.NODE_CONNECTION_ACTION);
				}
			});
		});
		onBeforeUnmount(() => {
			unregisterCustomAction("openSavedTimeNodeCreator");
		});
		return (_ctx, _cache) => {
			const _directive_n8n_html = resolveDirective("n8n-html");
			const _directive_loading = resolveDirective("loading");
			return openBlock(), createElementBlock("div", null, [createVNode(unref(Dialog_default), {
				open: modalOpen.value,
				size: "3xlarge",
				"onUpdate:open": onDialogOpenChange
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.settingsFor", { interpolate: {
								workflowName: workflowName.value,
								workflowId: workflowId.value
							} })), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [withDirectives((openBlock(), createElementBlock("div", {
							class: normalizeClass(_ctx.$style["workflow-settings"]),
							"data-test-id": "workflow-settings-dialog"
						}, [
							isEngineTypeSettingVisible.value ? (openBlock(), createBlock(unref(ElRow), {
								key: 0,
								"data-test-id": "workflow-settings-engine-type"
							}, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [
										createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.engineType")) + " ", 1),
										createVNode(unref(N8nTooltip_default), { placement: "top" }, {
											content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.engineType) }, null, 8, _hoisted_1)]),
											default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
											_: 1
										}),
										isEngineTypeChangePendingPublish.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
											key: 0,
											placement: "top"
										}, {
											content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.engineType.appliesOnPublish")), 1)]),
											default: withCtx(() => [createVNode(unref(N8nBadge_default), {
												variant: "warning",
												"leading-icon": "clock",
												class: normalizeClass(_ctx.$style["engine-type-pending-badge"]),
												"data-test-id": "workflow-settings-engine-type-pending-publish"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.engineType.appliesOnPublish.badge")), 1)]),
												_: 1
											}, 8, ["class"])]),
											_: 1
										})) : createCommentVNode("", true)
									]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"item-overflow": "wrap",
										"model-value": engineType.value,
										items: engineTypeItems.value,
										disabled: isWorkflowSettingsReadOnly.value,
										"data-test-id": "workflow-settings-engine-type-select",
										"onUpdate:modelValue": onEngineTypeChange
									}, {
										"item-label": withCtx(({ item }) => [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, toDisplayString(item.label), 1), createBaseVNode("div", _hoisted_4, toDisplayString(engineTypeDescription(item.value)), 1)])]),
										_: 1
									}, 8, [
										"model-value",
										"items",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							isExecutionLogicSettingVisible.value ? (openBlock(), createBlock(unref(ElRow), { key: 1 }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.executionLogic")), 1)]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"item-overflow": "wrap",
										"model-value": executionLogic.value,
										items: executionLogicItems.value,
										placeholder: unref(i18n).baseText("workflowSettings.executionLogic.placeholder"),
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-execution-order",
										"onUpdate:modelValue": onExecutionLogicSelect
									}, {
										"item-label": withCtx(({ item }) => [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, toDisplayString(item.label), 1), withDirectives(createBaseVNode("div", _hoisted_7, null, 512), [[_directive_n8n_html, executionLogicDescription(item.value)]])])]),
										_: 1
									}, 8, [
										"model-value",
										"items",
										"placeholder",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							createVNode(unref(ElRow), { "data-test-id": "error-workflow" }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.errorWorkflow")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [withDirectives(createBaseVNode("div", null, null, 512), [[_directive_n8n_html, helpTexts.value.errorWorkflow]])]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Combobox_default), {
										modelValue: workflowSettings.value.errorWorkflow,
										"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => workflowSettings.value.errorWorkflow = $event),
										size: "medium",
										clearable: "",
										items: errorWorkflowItems.value,
										loading: unref(errorWorkflowsLoading),
										placeholder: unref(i18n).baseText("workflowSettings.errorWorkflow.placeholder"),
										"ignore-filter": "",
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-error-workflow",
										"onUpdate:searchTerm": onErrorWorkflowSearchTerm
									}, {
										"item-trailing": withCtx(({ item, ui }) => [item.disabled ? (openBlock(), createBlock(unref(N8nTooltip_default), {
											key: 0,
											"as-child": "",
											content: unref(i18n).baseText("resourceLocator.workflow.inactive.tooltip"),
											placement: "top"
										}, {
											default: withCtx(() => [createVNode(unref(N8nIcon_default), mergeProps(ui, {
												icon: "triangle-alert",
												size: "small",
												class: _ctx.$style.inactiveIcon,
												"data-test-id": "error-workflow-disabled"
											}), null, 16, ["class"])]),
											_: 2
										}, 1032, ["content"])) : createCommentVNode("", true)]),
										_: 1
									}, 8, [
										"modelValue",
										"items",
										"loading",
										"placeholder",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							}),
							unref(isCredentialResolverEnabled) ? (openBlock(), createBlock(unref(ElRow), {
								key: 2,
								"data-test-id": "credential-resolver"
							}, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.credentialResolver")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.credentialResolver) }, null, 8, _hoisted_8)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["credential-resolver-container"]) }, [createVNode(unref(N8nSelect_default), {
										ref_key: "credentialResolverSelectRef",
										ref: credentialResolverSelectRef,
										modelValue: selectedResolverId.value,
										"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedResolverId.value = $event),
										placeholder: unref(i18n).baseText("workflowSettings.credentialResolver.placeholder"),
										filterable: "",
										clearable: "",
										disabled: readOnlyEnv.value || !workflowPermissions.value.update || !unref(canListCredentialResolvers),
										"limit-popper-width": true,
										"data-test-id": "workflow-settings-credential-resolver"
									}, createSlots({
										default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(credentialResolvers), (resolver) => {
											return openBlock(), createBlock(unref(N8nOption_default), {
												key: resolver.id,
												label: resolver.name,
												value: resolver.id
											}, null, 8, ["label", "value"]);
										}), 128))]),
										_: 2
									}, [unref(canCreateCredentialResolver) ? {
										name: "footer",
										fn: withCtx(() => [createBaseVNode("button", {
											type: "button",
											class: normalizeClass(_ctx.$style["create-new-button"]),
											disabled: readOnlyEnv.value || !workflowPermissions.value.update,
											"data-test-id": "workflow-settings-credential-resolver-create-new",
											onClick: handleCreateNewResolver
										}, [createVNode(unref(N8nIcon_default), {
											size: "xsmall",
											icon: "plus"
										}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("workflowSettings.credentialResolver.createNew")), 1)], 10, _hoisted_9)]),
										key: "0"
									} : void 0]), 1032, [
										"modelValue",
										"placeholder",
										"disabled"
									]), isSelectedResolverEditable.value && unref(canUpdateCredentialResolver) ? (openBlock(), createBlock(unref(N8nIconButton_default), {
										key: 0,
										variant: "ghost",
										icon: "pen",
										size: "small",
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										title: unref(i18n).baseText("workflowSettings.credentialResolver.edit"),
										"data-test-id": "workflow-settings-credential-resolver-edit",
										onClick: handleEditResolver
									}, null, 8, ["disabled", "title"])) : createCommentVNode("", true)], 2)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							isSharingEnabled.value ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [createVNode(unref(ElRow), { "data-test-id": "workflow-caller-policy" }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.callerPolicy")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.workflowCallerPolicy) }, null, 8, _hoisted_10)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"model-value": workflowSettings.value.callerPolicy,
										items: callerPolicyItems.value,
										disabled: readOnlyEnv.value || !workflowPermissions.value.update || unref(nodeTypesStore).isNodeTypeUnavailable(unref("n8n-nodes-base.executeWorkflow")),
										placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
										"data-test-id": "workflow-caller-policy-select",
										"onUpdate:modelValue": onCallerPolicyChange
									}, null, 8, [
										"model-value",
										"items",
										"disabled",
										"placeholder"
									])]),
									_: 1
								})]),
								_: 1
							}), workflowSettings.value.callerPolicy === "workflowsFromAList" ? (openBlock(), createBlock(unref(ElRow), { key: 0 }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [
										createBaseVNode("span", {
											class: normalizeClass(_ctx.$style["caller-ids-connector"]),
											"aria-hidden": "true"
										}, "└─", 2),
										createBaseVNode("span", { class: normalizeClass(_ctx.$style["caller-ids-label"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.callerIds")), 3),
										createVNode(unref(N8nTooltip_default), { placement: "top" }, {
											content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.workflowCallerIds) }, null, 8, _hoisted_11)]),
											default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
											_: 1
										})
									]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Input_default), {
										modelValue: workflowSettings.value.callerIds,
										"onUpdate:modelValue": [_cache[2] || (_cache[2] = ($event) => workflowSettings.value.callerIds = $event), onCallerIdsInput],
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										placeholder: unref(i18n).baseText("workflowSettings.callerIds.placeholder"),
										type: "text",
										"data-test-id": "workflow-caller-policy-workflow-ids"
									}, null, 8, [
										"modelValue",
										"disabled",
										"placeholder"
									])]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.timezone")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.timezone) }, null, 8, _hoisted_12)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Combobox_default), {
										modelValue: workflowSettings.value.timezone,
										"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => workflowSettings.value.timezone = $event),
										items: timezones.value,
										placeholder: unref(i18n).baseText("workflowSettings.timezone.placeholder"),
										"empty-text": unref(i18n).baseText("workflowSettings.timezone.noMatch"),
										size: "medium",
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-timezone"
									}, null, 8, [
										"modelValue",
										"items",
										"placeholder",
										"empty-text",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.saveDataErrorExecution")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.saveDataErrorExecution) }, null, 8, _hoisted_13)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"model-value": workflowSettings.value.saveDataErrorExecution,
										items: saveDataErrorItems.value,
										placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-save-failed-executions",
										"onUpdate:modelValue": onSaveDataErrorChange
									}, null, 8, [
										"model-value",
										"items",
										"placeholder",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.saveDataSuccessExecution")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.saveDataSuccessExecution) }, null, 8, _hoisted_14)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"model-value": workflowSettings.value.saveDataSuccessExecution,
										items: saveDataSuccessItems.value,
										placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-save-success-executions",
										"onUpdate:modelValue": onSaveDataSuccessChange
									}, null, 8, [
										"model-value",
										"items",
										"placeholder",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.saveManualExecutions")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.saveManualExecutions) }, null, 8, _hoisted_15)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"model-value": booleanChoiceValue(workflowSettings.value.saveManualExecutions),
										items: saveManualItems.value,
										placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-save-manual-executions",
										"onUpdate:modelValue": onSaveManualExecutionsChange
									}, null, 8, [
										"model-value",
										"items",
										"placeholder",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.saveExecutionProgress")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.saveExecutionProgress) }, null, 8, _hoisted_16)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), {
									span: 14,
									class: "ignore-key-press-canvas"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										size: "medium",
										"model-value": booleanChoiceValue(workflowSettings.value.saveExecutionProgress),
										items: saveProgressItems.value,
										placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-save-execution-progress",
										"onUpdate:modelValue": onSaveExecutionProgressChange
									}, null, 8, [
										"model-value",
										"items",
										"placeholder",
										"disabled"
									])]),
									_: 1
								})]),
								_: 1
							}),
							isRedactionSettingVisible.value ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [
								createVNode(unref(ElRow), { "data-test-id": "workflow-settings-redaction-policy" }, {
									default: withCtx(() => [createVNode(unref(ElCol), {
										span: 10,
										class: normalizeClass([_ctx.$style["setting-name"], { [_ctx.$style["setting-name--disabled"]]: !isDataRedactionLicensed.value || isProductionRedactionLocked.value }])
									}, {
										default: withCtx(() => [
											createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactProductionData")) + " ", 1),
											isProductionRedactionLocked.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
												key: 0,
												icon: "lock",
												size: "xsmall",
												style: { "opacity": "1" },
												"data-test-id": productionRedactionLockReason.value === "floor" ? "workflow-settings-redaction-floor-lock" : void 0
											}, null, 8, ["data-test-id"])) : createCommentVNode("", true),
											!isDataRedactionLicensed.value ? (openBlock(), createBlock(unref(N8nBadge_default), {
												key: 1,
												class: normalizeClass([_ctx.$style["upgrade-badge"], "ml-4xs"]),
												onClick: goToDataRedactionUpgrade
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.upgrade")), 1)]),
												_: 1
											}, 8, ["class"])) : createCommentVNode("", true),
											createVNode(unref(N8nTooltip_default), { placement: "top" }, {
												content: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(helpTexts.value.redactProductionData) + " ", 1), createVNode(unref(N8nLink_default), {
													to: unref(EXECUTION_DATA_REDACTION_DOCS_URL),
													size: "small",
													"new-window": "",
													"data-test-id": "redact-production-data-docs-link"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
													_: 1
												}, 8, ["to"])])]),
												default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
												_: 1
											})
										]),
										_: 1
									}, 8, ["class"]), createVNode(unref(ElCol), {
										span: 14,
										class: normalizeClass(["ignore-key-press-canvas", { [_ctx.$style["setting-name--disabled"]]: isProductionRedactionLocked.value }])
									}, {
										default: withCtx(() => [createVNode(unref(N8nTooltip_default), {
											disabled: !isProductionRedactionLocked.value,
											enterable: true,
											placement: "top"
										}, {
											content: withCtx(() => [productionRedactionLockReason.value === "floor" ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(unref(i18n).baseText("workflowSettings.redactionFloorNotice")), 1)) : (openBlock(), createElementBlock("span", _hoisted_18, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice")) + " ", 1), createBaseVNode("span", {
												class: normalizeClass(_ctx.$style["permission-notice-link"]),
												onClick: _cache[4] || (_cache[4] = ($event) => redactionMembersModalOpen.value = true)
											}, toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice.viewUsers")), 3)]))]),
											default: withCtx(() => [createVNode(unref(Select_default), {
												size: "medium",
												"model-value": redactProductionData.value,
												items: redactionItems.value,
												disabled: !isDataRedactionLicensed.value || readOnlyEnv.value || isProductionRedactionLocked.value || workflowHasDynamicCredentials.value,
												placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
												"data-test-id": "workflow-settings-redact-production-select",
												"onUpdate:modelValue": onRedactProductionDataChange
											}, null, 8, [
												"model-value",
												"items",
												"disabled",
												"placeholder"
											])]),
											_: 1
										}, 8, ["disabled"])]),
										_: 1
									}, 8, ["class"])]),
									_: 1
								}),
								workflowHasDynamicCredentials.value ? (openBlock(), createBlock(unref(ElRow), {
									key: 0,
									class: normalizeClass(_ctx.$style["dynamic-credentials-hint"])
								}, {
									default: withCtx(() => [createVNode(unref(ElCol), { span: 10 }), createVNode(unref(ElCol), { span: 14 }, {
										default: withCtx(() => [createVNode(unref(N8nText_default), {
											size: "small",
											color: "text-light",
											class: normalizeClass(_ctx.$style.dataRedactionHint)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactProductionData.dynamicCredentialsHint")), 1)]),
											_: 1
										}, 8, ["class"])]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"])) : createCommentVNode("", true),
								createVNode(unref(ElRow), null, {
									default: withCtx(() => [createVNode(unref(ElCol), {
										span: 10,
										class: normalizeClass([_ctx.$style["setting-name"], { [_ctx.$style["setting-name--disabled"]]: !isDataRedactionLicensed.value || isManualRedactionLocked.value || isManualRedactionDisabledByProduction.value }])
									}, {
										default: withCtx(() => [
											createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactManualData")) + " ", 1),
											isManualRedactionLocked.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
												key: 0,
												icon: "lock",
												size: "xsmall",
												style: { "opacity": "1" },
												"data-test-id": manualRedactionLockReason.value === "floor" ? "workflow-settings-redaction-floor-lock" : void 0
											}, null, 8, ["data-test-id"])) : createCommentVNode("", true),
											!isDataRedactionLicensed.value ? (openBlock(), createBlock(unref(N8nBadge_default), {
												key: 1,
												class: normalizeClass([_ctx.$style["upgrade-badge"], "ml-4xs"]),
												onClick: goToDataRedactionUpgrade
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.upgrade")), 1)]),
												_: 1
											}, 8, ["class"])) : createCommentVNode("", true),
											createVNode(unref(N8nTooltip_default), { placement: "top" }, {
												content: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(helpTexts.value.redactManualData) + " ", 1), createVNode(unref(N8nLink_default), {
													to: unref(EXECUTION_DATA_REDACTION_DOCS_URL),
													size: "small",
													"new-window": "",
													"data-test-id": "redact-manual-data-docs-link"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
													_: 1
												}, 8, ["to"])])]),
												default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
												_: 1
											})
										]),
										_: 1
									}, 8, ["class"]), createVNode(unref(ElCol), {
										span: 14,
										class: normalizeClass(["ignore-key-press-canvas", { [_ctx.$style["setting-name--disabled"]]: isManualRedactionLocked.value || isManualRedactionDisabledByProduction.value }])
									}, {
										default: withCtx(() => [createVNode(unref(N8nTooltip_default), {
											disabled: !isManualRedactionLocked.value && !isManualRedactionDisabledByProduction.value,
											enterable: true,
											placement: "top"
										}, {
											content: withCtx(() => [manualRedactionLockReason.value === "floor" ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(unref(i18n).baseText("workflowSettings.redactionFloorNotice")), 1)) : isManualRedactionLocked.value ? (openBlock(), createElementBlock("span", _hoisted_20, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice")) + " ", 1), createBaseVNode("span", {
												class: normalizeClass(_ctx.$style["permission-notice-link"]),
												onClick: _cache[5] || (_cache[5] = ($event) => redactionMembersModalOpen.value = true)
											}, toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice.viewUsers")), 3)])) : isManualRedactionDisabledByProduction.value ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(unref(i18n).baseText("workflowSettings.redactManualData.requiresProductionHint")), 1)) : createCommentVNode("", true)]),
											default: withCtx(() => [createVNode(unref(Select_default), {
												size: "medium",
												"model-value": redactManualData.value,
												items: redactionItems.value,
												disabled: !isDataRedactionLicensed.value || readOnlyEnv.value || isManualRedactionLocked.value || isManualRedactionDisabledByProduction.value,
												placeholder: unref(i18n).baseText("workflowSettings.selectOption"),
												"data-test-id": "workflow-settings-redact-manual-select",
												"onUpdate:modelValue": onRedactManualDataChange
											}, null, 8, [
												"model-value",
												"items",
												"disabled",
												"placeholder"
											])]),
											_: 1
										}, 8, ["disabled"])]),
										_: 1
									}, 8, ["class"])]),
									_: 1
								}),
								isCallerRedactionSettingVisible.value ? (openBlock(), createBlock(unref(ElRow), {
									key: 1,
									"data-test-id": "workflow-settings-redact-caller-executions-row"
								}, {
									default: withCtx(() => [createVNode(unref(ElCol), {
										span: 10,
										class: normalizeClass([_ctx.$style["setting-name"], { [_ctx.$style["setting-name--disabled"]]: !isDataRedactionLicensed.value || isCallerRedactionLocked.value }])
									}, {
										default: withCtx(() => [
											createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactCallerExecutions")) + " ", 1),
											isCallerRedactionLocked.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
												key: 0,
												icon: "lock",
												size: "xsmall",
												style: { "opacity": "1" }
											})) : createCommentVNode("", true),
											createVNode(unref(N8nTooltip_default), { placement: "top" }, {
												content: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(helpTexts.value.redactCallerExecutions) + " ", 1), createVNode(unref(N8nLink_default), {
													to: unref(EXECUTION_DATA_REDACTION_DOCS_URL),
													size: "small",
													"new-window": "",
													"data-test-id": "redact-caller-executions-docs-link"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
													_: 1
												}, 8, ["to"])])]),
												default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
												_: 1
											})
										]),
										_: 1
									}, 8, ["class"]), createVNode(unref(ElCol), { span: 14 }, {
										default: withCtx(() => [createVNode(unref(N8nTooltip_default), {
											disabled: !isCallerRedactionLocked.value,
											enterable: true,
											placement: "top"
										}, {
											content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice")) + " ", 1), createBaseVNode("span", {
												class: normalizeClass(_ctx.$style["permission-notice-link"]),
												onClick: _cache[6] || (_cache[6] = ($event) => redactionMembersModalOpen.value = true)
											}, toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice.viewUsers")), 3)]),
											default: withCtx(() => [createVNode(unref(N8nSwitch_default), {
												class: normalizeClass(_ctx.$style["setting-switch"]),
												size: "large",
												disabled: !isDataRedactionLicensed.value || readOnlyEnv.value || isCallerRedactionLocked.value,
												"aria-label": unref(i18n).baseText("workflowSettings.redactCallerExecutions"),
												"model-value": workflowSettings.value.redactCallerExecutions !== false,
												"data-test-id": "workflow-settings-redact-caller-executions",
												"onUpdate:modelValue": toggleRedactCallerExecutions
											}, null, 8, [
												"class",
												"disabled",
												"aria-label",
												"model-value"
											])]),
											_: 1
										}, 8, ["disabled"])]),
										_: 1
									})]),
									_: 1
								})) : createCommentVNode("", true)
							], 64)) : createCommentVNode("", true),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.timeoutWorkflow")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.executionTimeoutToggle) }, null, 8, _hoisted_22)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), { span: 14 }, {
									default: withCtx(() => [createBaseVNode("div", null, [createVNode(unref(N8nSwitch_default), {
										class: normalizeClass(_ctx.$style["setting-switch"]),
										size: "large",
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"aria-label": unref(i18n).baseText("workflowSettings.timeoutWorkflow"),
										"model-value": (workflowSettings.value.executionTimeout ?? -1) > -1,
										"data-test-id": "workflow-settings-timeout-workflow",
										"onUpdate:modelValue": toggleTimeout
									}, null, 8, [
										"class",
										"disabled",
										"aria-label",
										"model-value"
									])])]),
									_: 1
								})]),
								_: 1
							}),
							(workflowSettings.value.executionTimeout ?? -1) > -1 ? (openBlock(), createElementBlock("div", _hoisted_23, [createVNode(unref(ElRow), { class: normalizeClass(_ctx.$style["timeout-row"]) }, {
								default: withCtx(() => [
									createVNode(unref(ElCol), {
										span: 10,
										class: normalizeClass(_ctx.$style["setting-name"])
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.timeoutAfter")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
											content: withCtx(() => [createBaseVNode("div", { textContent: toDisplayString(helpTexts.value.executionTimeout) }, null, 8, _hoisted_24)]),
											default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
											_: 1
										})]),
										_: 1
									}, 8, ["class"]),
									createVNode(unref(ElCol), { span: 4 }, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											disabled: readOnlyEnv.value || !workflowPermissions.value.update,
											"model-value": timeoutHMS.value.hours,
											min: 0,
											"data-test-id": "workflow-settings-timeout-hours",
											"onUpdate:modelValue": _cache[7] || (_cache[7] = (value) => setTheTimeout("hours", value))
										}, {
											append: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.hours")), 1)]),
											_: 1
										}, 8, ["disabled", "model-value"])]),
										_: 1
									}),
									createVNode(unref(ElCol), {
										span: 4,
										class: normalizeClass(_ctx.$style["timeout-input"])
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											disabled: readOnlyEnv.value || !workflowPermissions.value.update,
											"model-value": timeoutHMS.value.minutes,
											min: 0,
											"data-test-id": "workflow-settings-timeout-minutes",
											max: 60,
											"onUpdate:modelValue": _cache[8] || (_cache[8] = (value) => setTheTimeout("minutes", value))
										}, {
											append: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.minutes")), 1)]),
											_: 1
										}, 8, ["disabled", "model-value"])]),
										_: 1
									}, 8, ["class"]),
									createVNode(unref(ElCol), {
										span: 4,
										class: normalizeClass(_ctx.$style["timeout-input"])
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											disabled: readOnlyEnv.value || !workflowPermissions.value.update,
											"model-value": timeoutHMS.value.seconds,
											min: 0,
											"data-test-id": "workflow-settings-timeout-seconds",
											max: 60,
											"onUpdate:modelValue": _cache[9] || (_cache[9] = (value) => setTheTimeout("seconds", value))
										}, {
											append: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.seconds")), 1)]),
											_: 1
										}, 8, ["disabled", "model-value"])]),
										_: 1
									}, 8, ["class"])
								]),
								_: 1
							}, 8, ["class"])])) : createCommentVNode("", true),
							isMCPEnabled.value ? (openBlock(), createBlock(unref(ElRow), {
								key: 6,
								"data-test-id": "workflow-settings-available-in-mcp"
							}, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createBaseVNode("label", _hoisted_25, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.availableInMCP")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createTextVNode(toDisplayString(mcpToggleTooltip.value), 1)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})])]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), { span: 14 }, {
									default: withCtx(() => [createBaseVNode("div", null, [createVNode(unref(N8nTooltip_default), {
										placement: "top",
										disabled: !mcpToggleDisabled.value
									}, {
										content: withCtx(() => [createTextVNode(toDisplayString(mcpToggleTooltip.value), 1)]),
										default: withCtx(() => [createVNode(unref(N8nSwitch_default), {
											id: "availableInMCP",
											class: normalizeClass(_ctx.$style["setting-switch"]),
											size: "large",
											disabled: mcpToggleDisabled.value,
											"model-value": workflowSettings.value.availableInMCP ?? false,
											"data-test-id": "workflow-settings-available-in-mcp",
											"onUpdate:modelValue": toggleAvailableInMCP
										}, null, 8, [
											"class",
											"disabled",
											"model-value"
										])]),
										_: 1
									}, 8, ["disabled"])])]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							createVNode(unref(ElRow), null, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 10,
									class: normalizeClass(_ctx.$style["setting-name"])
								}, {
									default: withCtx(() => [createBaseVNode("label", _hoisted_26, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution")) + " ", 1), createVNode(unref(N8nTooltip_default), { placement: "top" }, {
										content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.tooltip")), 1)]),
										default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "circle-help" })]),
										_: 1
									})])]),
									_: 1
								}, 8, ["class"]), createVNode(unref(ElCol), { span: 14 }, {
									default: withCtx(() => [createBaseVNode("div", _hoisted_27, [createVNode(unref(Select_default), {
										size: "medium",
										"model-value": workflowSettings.value.timeSavedMode,
										items: timeSavedModeOptions.value,
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-time-saved-mode",
										"onUpdate:modelValue": onTimeSavedModeChange
									}, null, 8, [
										"model-value",
										"items",
										"disabled"
									])])]),
									_: 1
								})]),
								_: 1
							}),
							workflowSettings.value.timeSavedMode === "fixed" ? (openBlock(), createBlock(unref(ElRow), { key: 7 }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 14,
									offset: 10
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-input"]) }, [createVNode(unref(N8nInputNumber_default), {
										id: "timeSavedPerExecution",
										modelValue: workflowSettings.value.timeSavedPerExecution,
										"onUpdate:modelValue": [_cache[10] || (_cache[10] = ($event) => workflowSettings.value.timeSavedPerExecution = $event), updateTimeSavedPerExecution],
										"controls-position": "right",
										size: "medium",
										controls: true,
										class: normalizeClass(_ctx.$style.timeSavedPerExecution),
										disabled: readOnlyEnv.value || !workflowPermissions.value.update,
										"data-test-id": "workflow-settings-time-saved-per-execution",
										min: 0,
										precision: 0
									}, null, 8, [
										"modelValue",
										"class",
										"disabled"
									]), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.hint")), 1)], 2)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							workflowSettings.value.timeSavedMode === "fixed" && hasSavedTimeNodes.value ? (openBlock(), createBlock(unref(ElRow), { key: 8 }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 14,
									offset: 10
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-content"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-warning"]) }, [withDirectives(createBaseVNode("span", null, null, 512), [[_directive_n8n_html, unref(i18n).baseText("workflowSettings.timeSavedPerExecution.fixedTabWarning", { interpolate: { link: `<a href='#' class='${_ctx.$style["time-saved-link"]}' data-action='openSavedTimeNodeCreator'>${unref(i18n).baseText("workflowSettings.timeSavedPerExecution.fixedTabWarning.link")}</a>` } })]])], 2)], 2)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							workflowSettings.value.timeSavedMode === "dynamic" && hasSavedTimeNodes.value ? (openBlock(), createBlock(unref(ElRow), { key: 9 }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 14,
									offset: 10
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-content"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-nodes-active"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-wrapper"]) }, [createVNode(unref(N8nIcon_default), {
										icon: "clock",
										class: normalizeClass(_ctx.$style["nodes-active-icon"])
									}, null, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-content"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-title"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.nodesDetected", { interpolate: { count: savedTimeNodes.value.length } })), 3), createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-hint"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.nodesDetected.hint")), 3)], 2)], 2), createBaseVNode("a", {
										href: "#",
										class: normalizeClass(_ctx.$style["add-more-link"]),
										"data-action": "openSavedTimeNodeCreator"
									}, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.nodesDetected.addMore")), 3)], 2)], 2)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							workflowSettings.value.timeSavedMode === "dynamic" && !hasSavedTimeNodes.value ? (openBlock(), createBlock(unref(ElRow), { key: 10 }, {
								default: withCtx(() => [createVNode(unref(ElCol), {
									span: 14,
									offset: 10
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-content"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-no-nodes"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["no-nodes-title"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.noNodesDetected")), 3), createBaseVNode("div", { class: normalizeClass(_ctx.$style["no-nodes-hint"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.noNodesDetected.hint")), 3)], 2)], 2)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							unref(settingsStore).isOtelCustomSpanAttributesEnabled ? (openBlock(), createBlock(WorkflowCustomTelemetryTags_default, {
								key: 11,
								modelValue: workflowSettings.value.customTelemetryTags,
								"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => workflowSettings.value.customTelemetryTags = $event),
								"is-read-only": isWorkflowSettingsReadOnly.value,
								"save-tags": saveCustomTelemetryTags,
								onValidityChange: _cache[12] || (_cache[12] = ($event) => hasCustomTelemetryTagErrors.value = $event)
							}, null, 8, ["modelValue", "is-read-only"])) : createCommentVNode("", true)
						], 2)), [[_directive_loading, isLoading.value]])]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							label: unref(i18n).baseText("generic.cancel"),
							"data-test-id": "workflow-settings-cancel-button",
							onClick: closeDialog
						}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
							disabled: readOnlyEnv.value || !workflowPermissions.value.update || hasCustomTelemetryTagErrors.value,
							label: unref(i18n).baseText("workflowSettings.save"),
							"data-test-id": "workflow-settings-save-button",
							onClick: saveSettings
						}, null, 8, ["disabled", "label"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open"]), unref(workflowDocumentStore)?.homeProject?.id ? (openBlock(), createBlock(RedactionMembersModal_default, {
				key: 0,
				open: redactionMembersModalOpen.value,
				"project-id": unref(workflowDocumentStore)?.homeProject?.id,
				"onUpdate:open": _cache[13] || (_cache[13] = ($event) => redactionMembersModalOpen.value = $event)
			}, null, 8, ["open", "project-id"])) : createCommentVNode("", true)]);
		};
	}
}), [["__cssModules", { "$style": {
	"workflow-settings": "_workflow-settings_mtqzk_1",
	"setting-switch": "_setting-switch_mtqzk_12",
	dataRedactionHint: "_dataRedactionHint_mtqzk_16",
	"setting-name": "_setting-name_mtqzk_21",
	"engine-type-pending-badge": "_engine-type-pending-badge_mtqzk_38",
	"setting-name--disabled": "_setting-name--disabled_mtqzk_45",
	"caller-ids-connector": "_caller-ids-connector_mtqzk_49",
	"caller-ids-label": "_caller-ids-label_mtqzk_54",
	"permission-notice-link": "_permission-notice-link_mtqzk_58",
	"upgrade-badge": "_upgrade-badge_mtqzk_64",
	"timeout-input": "_timeout-input_mtqzk_68",
	"timeout-row": "_timeout-row_mtqzk_85",
	"dynamic-credentials-hint": "_dynamic-credentials-hint_mtqzk_93",
	"time-saved": "_time-saved_mtqzk_100",
	"time-saved-input": "_time-saved-input_mtqzk_111",
	timeSavedPerExecution: "_timeSavedPerExecution_mtqzk_117",
	"time-saved-dropdown": "_time-saved-dropdown_mtqzk_122",
	"time-saved-tabs": "_time-saved-tabs_mtqzk_126",
	"time-saved-content": "_time-saved-content_mtqzk_132",
	"time-saved-warning": "_time-saved-warning_mtqzk_139",
	"time-saved-link": "_time-saved-link_mtqzk_144",
	"time-saved-no-nodes": "_time-saved-no-nodes_mtqzk_152",
	"no-nodes-title": "_no-nodes-title_mtqzk_158",
	"no-nodes-hint": "_no-nodes-hint_mtqzk_163",
	"time-saved-nodes-active": "_time-saved-nodes-active_mtqzk_169",
	"nodes-active-wrapper": "_nodes-active-wrapper_mtqzk_175",
	"nodes-active-icon": "_nodes-active-icon_mtqzk_181",
	"nodes-active-content": "_nodes-active-content_mtqzk_186",
	"nodes-active-title": "_nodes-active-title_mtqzk_193",
	"nodes-active-hint": "_nodes-active-hint_mtqzk_198",
	"add-more-link": "_add-more-link_mtqzk_203",
	"list-option": "_list-option_mtqzk_212",
	"option-headline": "_option-headline_mtqzk_217",
	"option-description": "_option-description_mtqzk_222",
	inactiveIcon: "_inactiveIcon_mtqzk_230",
	"credential-resolver-container": "_credential-resolver-container_mtqzk_234",
	"create-new-button": "_create-new-button_mtqzk_239"
} }]]);
export { WorkflowSettings_default as default };
