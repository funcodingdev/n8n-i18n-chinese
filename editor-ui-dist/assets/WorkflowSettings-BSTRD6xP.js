import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ff as resolveDirective, Hf as useTemplateRef, Ip as normalizeClass, Kd as useCssModule, Kf as withCtx, Lp as normalizeProps, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Xu as useElementSize, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hf as h, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, mf as guardReactiveProps, nf as computed, of as createElementBlock, op as ref, qf as withDirectives, rf as createBaseVNode, rp as onScopeDispose, uf as createVNode, wf as onBeforeUnmount, xf as mergeProps } from "./vendor-DVQduz7e.js";
import { $E as EnterpriseEditionFeature, BC as EXECUTION_DATA_REDACTION_DOCS_URL, CD as useToast, CI as Dialog_default, DP as policyToChannels, EP as channelsToPolicy, Fp as usePageRedirectionHelper, Gd as confirmEngineV2Switch, HD as getSecuritySettings, IL as N8nInputNumber_default, IR as N8nLoading_default, JL as N8nSwitch_default, Kd as findEngineV2Issues, LI as N8nUserInfo_default, LR as N8nBadge_default, Ld as useCollaborationStore, MD as useSettingsStore, ND as useRootStore, Nf as useNodeCreatorStore, OD as useTelemetry, Om as useWorkflowsStore, QL as N8nInputLabel_default, QR as Input_default, SC as usePostHog, SI as DialogDescription_default, TF as BINARY_MODE_SEPARATE, TI as DialogHeader_default, UM as getResourcePermissions, Y_ as useProjectsStore, ZA as SYSTEM_RESOLVER_ID, ZL as N8nLink_default, _n as useMcp, _v as useLatestFetch, bI as DialogFooter_default, bL as SettingsRow_default, b_ as useWorkflowsListStore, cz as N8nIconButton_default, d as useDynamicCredentials, dD as DEBOUNCE_TIME, dh as useNodeTypesStore, dz as N8nIcon_default, eO as ProjectTypes, eh as injectWorkflowDocumentStore, f as useSelfHealingStatus, fI as Combobox_default, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, ig as useRolesStore, kE as EXECUTION_LOGIC_V2_EXPERIMENT, kN as pickVersionedSettings, lz as N8nButton_default, mL as SettingsSection_default, nv as useSourceControlStore, nz as N8nTooltip_default, ow as NODE_CREATOR_OPEN_SOURCES, pI as ComboboxItem_default, qd as hasBlockingGroup, rv as hasPermission, sR as Select_default, sz as N8nText_default, vm as useExternalHooks, wC as useDebounce, wF as BINARY_MODE_COMBINED, wI as DialogTitle_default, wT as WORKFLOW_SETTINGS_MODAL_KEY, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as useWorkflowsEEStore } from "./workflows.ee.store-DOmSxpKF.js";
import { t as useGlobalLinkActions } from "./useGlobalLinkActions-BvnxWkDN.js";
import { t as useCredentialResolvers } from "./useCredentialResolvers-C21Kxy6f.js";
import { t as useOpenEngineV2Findings } from "./useOpenEngineV2Findings-Cl27kx0-.js";
import { t as useSelfHealingEntry } from "./useSelfHealingEntry-DnJ2CGw_.js";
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
// src/features/workflows/components/WorkflowSettings/WorkflowSettingsRowTitle.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$2 = ["for"];
var WorkflowSettingsRowTitle_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowSettingsRowTitle",
	props: {
		title: {},
		tooltip: {},
		disabled: { type: Boolean },
		labelFor: {},
		nested: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.title, { [_ctx.$style.disabled]: __props.disabled }]) }, [
				__props.nested ? (openBlock(), createElementBlock("span", {
					key: 0,
					class: normalizeClass(_ctx.$style.connector),
					"aria-hidden": "true"
				}, "└─", 2)) : createCommentVNode("", true),
				__props.labelFor ? (openBlock(), createElementBlock("label", {
					key: 1,
					for: __props.labelFor,
					class: normalizeClass(_ctx.$style.text)
				}, toDisplayString(__props.title), 11, _hoisted_1$2)) : (openBlock(), createElementBlock("span", {
					key: 2,
					class: normalizeClass(_ctx.$style.text)
				}, toDisplayString(__props.title), 3)),
				renderSlot(_ctx.$slots, "default"),
				__props.tooltip || _ctx.$slots.tooltip ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 3,
					placement: "top"
				}, {
					content: withCtx(() => [renderSlot(_ctx.$slots, "tooltip", {}, () => [createBaseVNode("div", null, toDisplayString(__props.tooltip), 1)])]),
					default: withCtx(() => [createVNode(unref(N8nIcon_default), {
						class: normalizeClass(_ctx.$style.help),
						icon: "circle-help",
						"data-test-id": "workflow-settings-help-icon"
					}, null, 8, ["class"])]),
					_: 3
				})) : createCommentVNode("", true),
				renderSlot(_ctx.$slots, "trailing")
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	title: "_title_urjb1_1",
	disabled: "_disabled_urjb1_8",
	text: "_text_urjb1_12",
	connector: "_connector_urjb1_16",
	help: "_help_urjb1_21"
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
		layout: { default: "horizontal" },
		saveTags: {}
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
			return openBlock(), createElementBlock(Fragment, null, [
				createVNode(unref(SettingsRow_default), {
					layout: __props.layout,
					"action-fill": "",
					"show-divider": !validationError.value,
					class: normalizeClass(_ctx.$style.row),
					"data-test-id": "workflow-settings-custom-telemetry-tags"
				}, {
					info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
						title: unref(i18n).baseText("workflowSettings.customSpanAttributes.displayName"),
						tooltip: unref(i18n).baseText("workflowSettings.customSpanAttributes.description")
					}, null, 8, ["title", "tooltip"])]),
					action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.summary) }, [createVNode(unref(N8nButton_default), {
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
					}, toDisplayString(configuredTagsCountLabel.value), 3)) : createCommentVNode("", true)], 2)]),
					_: 1
				}, 8, [
					"layout",
					"show-divider",
					"class"
				]),
				validationError.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
					key: 0,
					layout: __props.layout,
					"action-fill": "",
					class: normalizeClass(_ctx.$style.hintRow)
				}, {
					action: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "small",
						color: "danger",
						tag: "p",
						class: normalizeClass(_ctx.$style.error),
						"data-test-id": "workflow-settings-custom-telemetry-tags-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(validationError.value), 1)]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				}, 8, ["layout", "class"])) : createCommentVNode("", true),
				createVNode(unref(Dialog_default), {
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
				}, 8, ["open"])
			], 64);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_m2ykr_1",
	row: "_row_m2ykr_5",
	hintRow: "_hintRow_m2ykr_14",
	summary: "_summary_m2ykr_31",
	error: "_error_m2ykr_39",
	customTelemetryTagsCount: "_customTelemetryTagsCount_m2ykr_45",
	customTelemetryTagsConfigure: "_customTelemetryTagsConfigure_m2ykr_52",
	customTelemetryTagsModalTitle: "_customTelemetryTagsModalTitle_m2ykr_58",
	customTelemetryTagsDocsLink: "_customTelemetryTagsDocsLink_m2ykr_64",
	customTelemetryTagsRow: "_customTelemetryTagsRow_m2ykr_75",
	customTelemetryTagsField: "_customTelemetryTagsField_m2ykr_82",
	customTelemetryTagsAdd: "_customTelemetryTagsAdd_m2ykr_87",
	customTelemetryTagsError: "_customTelemetryTagsError_m2ykr_91"
} }]]);
// src/features/workflows/components/WorkflowSettings/useWorkflowSettingsLayout.ts
init_runtime_core_esm_bundler();
function useWorkflowSettingsLayout(container) {
	const { width } = useElementSize(container);
	return { rowLayout: computed(() => width.value > 0 && width.value <= 600 ? "vertical" : "horizontal") };
}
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
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = { class: "list-option" };
var _hoisted_2 = { class: "option-headline" };
var _hoisted_3 = { class: "option-description" };
var _hoisted_4 = { class: "list-option" };
var _hoisted_5 = { class: "option-headline" };
var _hoisted_6 = { class: "option-description" };
var _hoisted_7 = { "data-test-id": "workflow-settings-credential-resolver-create-new" };
var _hoisted_8 = { key: 0 };
var _hoisted_9 = { key: 1 };
var _hoisted_10 = { key: 0 };
var _hoisted_11 = { key: 1 };
var _hoisted_12 = { key: 2 };
var CREATE_CREDENTIAL_RESOLVER = "__create_credential_resolver__";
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
		const credentialResolverOpen = ref(false);
		const credentialResolverFieldKey = ref(0);
		const credentialResolverSearchTerm = ref("");
		const credentialResolverField = useTemplateRef("credentialResolverField");
		const originalBinaryMode = ref(void 0);
		const { resolvers: credentialResolvers, resolverTypes: credentialResolverTypes, fetchResolvers: loadCredentialResolvers, fetchResolverTypes: loadCredentialResolverTypes, openCreateModal, openEditModal } = useCredentialResolvers();
		const executionTimeout = ref(0);
		const maxExecutionTimeout = ref(0);
		const timeoutHMS = ref({
			hours: 0,
			minutes: 0,
			seconds: 0
		});
		const isTimeoutEnabled = computed(() => (workflowSettings.value.executionTimeout ?? -1) > -1);
		const isCallerIdsVisible = computed(() => workflowSettings.value.callerPolicy === "workflowsFromAList");
		const style = useCssModule();
		const { rowLayout } = useWorkflowSettingsLayout(useTemplateRef("settingsContainer"));
		const rowProps = computed(() => ({
			layout: rowLayout.value,
			actionFill: true,
			class: style.row
		}));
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
				if (value === CREATE_CREDENTIAL_RESOLVER) return;
				if (value === void 0) remountCredentialResolverFieldAfterClear();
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
		const selfHealingEntry = useSelfHealingEntry();
		const selfHealingStatus = useSelfHealingStatus();
		const selfHealingProjectId = computed(() => workflowDocumentStore.value.homeProject?.id);
		const selfHealingWorkflowStatus = computed(() => selfHealingStatus.getWorkflowStatus(workflowId.value));
		const isSelfHealingRowVisible = computed(() => !workflowDocumentStore.value.isArchived && selfHealingWorkflowStatus.value !== void 0 && selfHealingEntry.canConfigure(selfHealingProjectId.value));
		const selfHealingConfigurationId = computed(() => selfHealingWorkflowStatus.value?.configurationId ?? null);
		const selfHealingLinkLocation = computed(() => selfHealingConfigurationId.value === null ? selfHealingEntry.getNewConfigurationLocation(selfHealingProjectId.value, {
			scope: "selected",
			workflowIds: [workflowId.value]
		}) : selfHealingEntry.getConfigurationLocation(selfHealingProjectId.value, selfHealingConfigurationId.value));
		function onSelfHealingLinkClick() {
			selfHealingEntry.trackEntry({
				source: "workflow_settings",
				action: selfHealingConfigurationId.value === null ? "create_configuration" : "edit_configuration",
				projectId: selfHealingProjectId.value,
				workflowId: workflowId.value,
				configurationId: selfHealingConfigurationId.value ?? void 0
			});
			closeDialog();
		}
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
		function remountCredentialResolverField() {
			credentialResolverFieldKey.value += 1;
			credentialResolverSearchTerm.value = "";
		}
		async function remountCredentialResolverFieldAfterClear() {
			remountCredentialResolverField();
			await nextTick();
			credentialResolverField.value?.focusOnInput();
			credentialResolverOpen.value = false;
		}
		const handleCreateNewResolver = async () => {
			credentialResolverOpen.value = false;
			remountCredentialResolverField();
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
		const credentialResolverItems = computed(() => {
			const items = credentialResolvers.value.map((resolver) => ({
				value: resolver.id,
				label: resolver.name
			}));
			if (canCreateCredentialResolver) items.push({
				value: CREATE_CREDENTIAL_RESOLVER,
				label: i18n.baseText("workflowSettings.credentialResolver.createNew"),
				icon: {
					type: "icon",
					value: "plus"
				},
				onSelect: (event) => {
					event.preventDefault();
					handleCreateNewResolver();
				}
			});
			return items;
		});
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
				time_saved_mode: workflowSettings.value.timeSavedMode ?? "fixed",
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
					loadWorkflowCallerPolicyOptions(),
					selfHealingStatus.fetchWorkflowStatuses([workflowId.value])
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
			if (resolversLoaded && workflowSettingsData.credentialResolverId && !credentialResolvers.value.some((r) => r.id === workflowSettingsData.credentialResolverId)) {
				workflowSettings.value.credentialResolverId = void 0;
				remountCredentialResolverField();
			}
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
							ref: "settingsContainer",
							class: normalizeClass([_ctx.$style["workflow-settings"], { [_ctx.$style.narrow]: unref(rowLayout) === "vertical" }]),
							"data-test-id": "workflow-settings-dialog"
						}, [
							createVNode(unref(SettingsSection_default), {
								class: normalizeClass(_ctx.$style.section),
								title: unref(i18n).baseText("workflowSettings.sections.executions")
							}, {
								default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
									default: withCtx(() => [
										isEngineTypeSettingVisible.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 0 }, rowProps.value, { "data-test-id": "workflow-settings-engine-type" }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.engineType"),
												tooltip: helpTexts.value.engineType
											}, {
												trailing: withCtx(() => [isEngineTypeChangePendingPublish.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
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
												})) : createCommentVNode("", true)]),
												_: 1
											}, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
												size: "medium",
												"item-overflow": "wrap",
												"model-value": engineType.value,
												items: engineTypeItems.value,
												disabled: isWorkflowSettingsReadOnly.value,
												"data-test-id": "workflow-settings-engine-type-select",
												"onUpdate:modelValue": onEngineTypeChange
											}, {
												"item-label": withCtx(({ item }) => [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, toDisplayString(item.label), 1), createBaseVNode("div", _hoisted_3, toDisplayString(engineTypeDescription(item.value)), 1)])]),
												_: 1
											}, 8, [
												"model-value",
												"items",
												"disabled"
											])], 2)]),
											_: 1
										}, 16)) : createCommentVNode("", true),
										isExecutionLogicSettingVisible.value ? (openBlock(), createBlock(unref(SettingsRow_default), normalizeProps(mergeProps({ key: 1 }, rowProps.value)), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, { title: unref(i18n).baseText("workflowSettings.executionLogic") }, null, 8, ["title"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
												size: "medium",
												"item-overflow": "wrap",
												"model-value": executionLogic.value,
												items: executionLogicItems.value,
												placeholder: unref(i18n).baseText("workflowSettings.executionLogic.placeholder"),
												disabled: readOnlyEnv.value || !workflowPermissions.value.update,
												"data-test-id": "workflow-settings-execution-order",
												"onUpdate:modelValue": onExecutionLogicSelect
											}, {
												"item-label": withCtx(({ item }) => [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, toDisplayString(item.label), 1), withDirectives(createBaseVNode("div", _hoisted_6, null, 512), [[_directive_n8n_html, executionLogicDescription(item.value)]])])]),
												_: 1
											}, 8, [
												"model-value",
												"items",
												"placeholder",
												"disabled"
											])], 2)]),
											_: 1
										}, 16)) : createCommentVNode("", true),
										createVNode(unref(SettingsRow_default), mergeProps(rowProps.value, { "data-test-id": "error-workflow" }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, { title: unref(i18n).baseText("workflowSettings.errorWorkflow") }, {
												tooltip: withCtx(() => [withDirectives(createBaseVNode("div", null, null, 512), [[_directive_n8n_html, helpTexts.value.errorWorkflow]])]),
												_: 1
											}, 8, ["title"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Combobox_default), {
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
											])], 2)]),
											_: 1
										}, 16),
										isSelfHealingRowVisible.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 2 }, rowProps.value, { "data-test-id": "workflow-settings-self-healing" }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, { title: unref(i18n).baseText("workflowSettings.selfHealing") }, null, 8, ["title"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.control) }, [selfHealingLinkLocation.value ? (openBlock(), createBlock(unref(N8nLink_default), {
												key: 0,
												to: selfHealingLinkLocation.value,
												theme: "text",
												"data-test-id": "workflow-settings-self-healing-link",
												"data-attr": "workflow-settings-self-healing-link",
												onClick: onSelfHealingLinkClick
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(selfHealingConfigurationId.value === null ? unref(i18n).baseText("workflowSettings.selfHealing.addConfiguration") : unref(i18n).baseText("workflowSettings.selfHealing.editConfiguration")), 1)]),
												_: 1
											}, 8, ["to"])) : createCommentVNode("", true)], 2)]),
											_: 1
										}, 16)) : createCommentVNode("", true),
										unref(isCredentialResolverEnabled) ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 3 }, rowProps.value, { "data-test-id": "credential-resolver" }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.credentialResolver"),
												tooltip: helpTexts.value.credentialResolver
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([[_ctx.$style.control, _ctx.$style["credential-resolver-container"]], "ignore-key-press-canvas"]) }, [(openBlock(), createBlock(unref(Combobox_default), {
												ref_key: "credentialResolverField",
												ref: credentialResolverField,
												key: credentialResolverFieldKey.value,
												modelValue: selectedResolverId.value,
												"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedResolverId.value = $event),
												open: credentialResolverOpen.value,
												"onUpdate:open": _cache[2] || (_cache[2] = ($event) => credentialResolverOpen.value = $event),
												items: credentialResolverItems.value,
												placeholder: unref(i18n).baseText("workflowSettings.credentialResolver.placeholder"),
												size: "medium",
												clearable: "",
												disabled: readOnlyEnv.value || !workflowPermissions.value.update || !unref(canListCredentialResolvers),
												"data-test-id": "workflow-settings-credential-resolver",
												"onUpdate:searchTerm": _cache[3] || (_cache[3] = ($event) => credentialResolverSearchTerm.value = $event)
											}, {
												item: withCtx(({ item }) => [item.value === CREATE_CREDENTIAL_RESOLVER ? (openBlock(), createBlock(unref(ComboboxItem_default), mergeProps({ key: credentialResolverSearchTerm.value }, item, { keywords: [credentialResolverSearchTerm.value] }), {
													"item-label": withCtx(() => [createBaseVNode("span", _hoisted_7, toDisplayString(item.label), 1)]),
													_: 2
												}, 1040, ["keywords"])) : (openBlock(), createBlock(unref(ComboboxItem_default), normalizeProps(mergeProps({ key: 1 }, item)), null, 16))]),
												_: 1
											}, 8, [
												"modelValue",
												"open",
												"items",
												"placeholder",
												"disabled"
											])), isSelectedResolverEditable.value && unref(canUpdateCredentialResolver) ? (openBlock(), createBlock(unref(N8nIconButton_default), {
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
										}, 16)) : createCommentVNode("", true),
										createVNode(unref(SettingsRow_default), normalizeProps(guardReactiveProps(rowProps.value)), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.timezone"),
												tooltip: helpTexts.value.timezone
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Combobox_default), {
												modelValue: workflowSettings.value.timezone,
												"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => workflowSettings.value.timezone = $event),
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
											])], 2)]),
											_: 1
										}, 16),
										createVNode(unref(SettingsRow_default), mergeProps(rowProps.value, { "show-divider": !isTimeoutEnabled.value }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.timeoutWorkflow"),
												tooltip: helpTexts.value.executionTimeoutToggle
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.control) }, [createVNode(unref(N8nSwitch_default), {
												size: "large",
												disabled: readOnlyEnv.value || !workflowPermissions.value.update,
												"aria-label": unref(i18n).baseText("workflowSettings.timeoutWorkflow"),
												"model-value": isTimeoutEnabled.value,
												"data-test-id": "workflow-settings-timeout-workflow",
												"onUpdate:modelValue": toggleTimeout
											}, null, 8, [
												"disabled",
												"aria-label",
												"model-value"
											])], 2)]),
											_: 1
										}, 16, ["show-divider"]),
										isTimeoutEnabled.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 4 }, rowProps.value, { "data-test-id": "workflow-settings-timeout-form" }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.timeoutAfter"),
												tooltip: helpTexts.value.executionTimeout
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, _ctx.$style["timeout-fields"]]) }, [
												createVNode(unref(Input_default), {
													disabled: readOnlyEnv.value || !workflowPermissions.value.update,
													"model-value": timeoutHMS.value.hours,
													min: 0,
													"data-test-id": "workflow-settings-timeout-hours",
													"onUpdate:modelValue": _cache[5] || (_cache[5] = (value) => setTheTimeout("hours", value))
												}, {
													append: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.hours")), 1)]),
													_: 1
												}, 8, ["disabled", "model-value"]),
												createVNode(unref(Input_default), {
													disabled: readOnlyEnv.value || !workflowPermissions.value.update,
													"model-value": timeoutHMS.value.minutes,
													min: 0,
													"data-test-id": "workflow-settings-timeout-minutes",
													max: 60,
													"onUpdate:modelValue": _cache[6] || (_cache[6] = (value) => setTheTimeout("minutes", value))
												}, {
													append: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.minutes")), 1)]),
													_: 1
												}, 8, ["disabled", "model-value"]),
												createVNode(unref(Input_default), {
													disabled: readOnlyEnv.value || !workflowPermissions.value.update,
													"model-value": timeoutHMS.value.seconds,
													min: 0,
													"data-test-id": "workflow-settings-timeout-seconds",
													max: 60,
													"onUpdate:modelValue": _cache[7] || (_cache[7] = (value) => setTheTimeout("seconds", value))
												}, {
													append: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.seconds")), 1)]),
													_: 1
												}, 8, ["disabled", "model-value"])
											], 2)]),
											_: 1
										}, 16)) : createCommentVNode("", true)
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["class", "title"]),
							isSharingEnabled.value || isMCPEnabled.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
								key: 0,
								class: normalizeClass(_ctx.$style.section),
								title: unref(i18n).baseText("workflowSettings.sections.access")
							}, {
								default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
									default: withCtx(() => [isSharingEnabled.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(SettingsRow_default), mergeProps(rowProps.value, {
										"show-divider": !isCallerIdsVisible.value,
										"data-test-id": "workflow-caller-policy"
									}), {
										info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
											title: unref(i18n).baseText("workflowSettings.callerPolicy"),
											tooltip: helpTexts.value.workflowCallerPolicy
										}, null, 8, ["title", "tooltip"])]),
										action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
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
										])], 2)]),
										_: 1
									}, 16, ["show-divider"]), isCallerIdsVisible.value ? (openBlock(), createBlock(unref(SettingsRow_default), normalizeProps(mergeProps({ key: 0 }, rowProps.value)), {
										info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
											title: unref(i18n).baseText("workflowSettings.callerIds"),
											tooltip: helpTexts.value.workflowCallerIds,
											nested: ""
										}, null, 8, ["title", "tooltip"])]),
										action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Input_default), {
											modelValue: workflowSettings.value.callerIds,
											"onUpdate:modelValue": [_cache[8] || (_cache[8] = ($event) => workflowSettings.value.callerIds = $event), onCallerIdsInput],
											disabled: readOnlyEnv.value || !workflowPermissions.value.update,
											placeholder: unref(i18n).baseText("workflowSettings.callerIds.placeholder"),
											type: "text",
											"data-test-id": "workflow-caller-policy-workflow-ids"
										}, null, 8, [
											"modelValue",
											"disabled",
											"placeholder"
										])], 2)]),
										_: 1
									}, 16)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true), isMCPEnabled.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 1 }, rowProps.value, { "data-test-id": "workflow-settings-available-in-mcp" }), {
										info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
											title: unref(i18n).baseText("workflowSettings.availableInMCP"),
											tooltip: mcpToggleTooltip.value,
											"label-for": "availableInMCP"
										}, null, 8, ["title", "tooltip"])]),
										action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.control) }, [createVNode(unref(N8nTooltip_default), {
											placement: "top",
											disabled: !mcpToggleDisabled.value
										}, {
											content: withCtx(() => [createTextVNode(toDisplayString(mcpToggleTooltip.value), 1)]),
											default: withCtx(() => [createVNode(unref(N8nSwitch_default), {
												id: "availableInMCP",
												size: "large",
												disabled: mcpToggleDisabled.value,
												"model-value": workflowSettings.value.availableInMCP ?? false,
												"data-test-id": "workflow-settings-available-in-mcp",
												"onUpdate:modelValue": toggleAvailableInMCP
											}, null, 8, ["disabled", "model-value"])]),
											_: 1
										}, 8, ["disabled"])], 2)]),
										_: 1
									}, 16)) : createCommentVNode("", true)]),
									_: 1
								})]),
								_: 1
							}, 8, ["class", "title"])) : createCommentVNode("", true),
							createVNode(unref(SettingsSection_default), {
								class: normalizeClass(_ctx.$style.section),
								title: unref(i18n).baseText("workflowSettings.sections.executionData")
							}, {
								default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
									default: withCtx(() => [
										createVNode(unref(SettingsRow_default), normalizeProps(guardReactiveProps(rowProps.value)), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.saveDataErrorExecution"),
												tooltip: helpTexts.value.saveDataErrorExecution
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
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
											])], 2)]),
											_: 1
										}, 16),
										createVNode(unref(SettingsRow_default), normalizeProps(guardReactiveProps(rowProps.value)), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.saveDataSuccessExecution"),
												tooltip: helpTexts.value.saveDataSuccessExecution
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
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
											])], 2)]),
											_: 1
										}, 16),
										createVNode(unref(SettingsRow_default), normalizeProps(guardReactiveProps(rowProps.value)), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.saveManualExecutions"),
												tooltip: helpTexts.value.saveManualExecutions
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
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
											])], 2)]),
											_: 1
										}, 16),
										createVNode(unref(SettingsRow_default), normalizeProps(guardReactiveProps(rowProps.value)), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.saveExecutionProgress"),
												tooltip: helpTexts.value.saveExecutionProgress
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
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
											])], 2)]),
											_: 1
										}, 16),
										isRedactionSettingVisible.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
											createVNode(unref(SettingsRow_default), mergeProps(rowProps.value, {
												"show-divider": !workflowHasDynamicCredentials.value,
												"data-test-id": "workflow-settings-redaction-policy"
											}), {
												info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
													title: unref(i18n).baseText("workflowSettings.redactProductionData"),
													disabled: !isDataRedactionLicensed.value || isProductionRedactionLocked.value
												}, {
													tooltip: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(helpTexts.value.redactProductionData) + " ", 1), createVNode(unref(N8nLink_default), {
														to: unref(EXECUTION_DATA_REDACTION_DOCS_URL),
														size: "small",
														"new-window": "",
														"data-test-id": "redact-production-data-docs-link"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
														_: 1
													}, 8, ["to"])])]),
													default: withCtx(() => [isProductionRedactionLocked.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
														key: 0,
														icon: "lock",
														size: "xsmall",
														"data-test-id": productionRedactionLockReason.value === "floor" ? "workflow-settings-redaction-floor-lock" : void 0
													}, null, 8, ["data-test-id"])) : createCommentVNode("", true), !isDataRedactionLicensed.value ? (openBlock(), createBlock(unref(N8nBadge_default), {
														key: 1,
														class: normalizeClass([_ctx.$style["upgrade-badge"], "ml-4xs"]),
														onClick: goToDataRedactionUpgrade
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.upgrade")), 1)]),
														_: 1
													}, 8, ["class"])) : createCommentVNode("", true)]),
													_: 1
												}, 8, ["title", "disabled"])]),
												action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(["ignore-key-press-canvas", [_ctx.$style.control, { [_ctx.$style["control--disabled"]]: isProductionRedactionLocked.value }]]) }, [createVNode(unref(N8nTooltip_default), {
													disabled: !isProductionRedactionLocked.value,
													enterable: true,
													placement: "top"
												}, {
													content: withCtx(() => [productionRedactionLockReason.value === "floor" ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(unref(i18n).baseText("workflowSettings.redactionFloorNotice")), 1)) : (openBlock(), createElementBlock("span", _hoisted_9, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice")) + " ", 1), createBaseVNode("span", {
														class: normalizeClass(_ctx.$style["permission-notice-link"]),
														onClick: _cache[9] || (_cache[9] = ($event) => redactionMembersModalOpen.value = true)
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
												}, 8, ["disabled"])], 2)]),
												_: 1
											}, 16, ["show-divider"]),
											workflowHasDynamicCredentials.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 0 }, rowProps.value, { class: _ctx.$style["hint-row"] }), {
												action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.control) }, [createVNode(unref(N8nText_default), {
													size: "small",
													color: "text-light",
													class: normalizeClass(_ctx.$style.dataRedactionHint)
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactProductionData.dynamicCredentialsHint")), 1)]),
													_: 1
												}, 8, ["class"])], 2)]),
												_: 1
											}, 16, ["class"])) : createCommentVNode("", true),
											createVNode(unref(SettingsRow_default), normalizeProps(guardReactiveProps(rowProps.value)), {
												info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
													title: unref(i18n).baseText("workflowSettings.redactManualData"),
													disabled: !isDataRedactionLicensed.value || isManualRedactionLocked.value || isManualRedactionDisabledByProduction.value
												}, {
													tooltip: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(helpTexts.value.redactManualData) + " ", 1), createVNode(unref(N8nLink_default), {
														to: unref(EXECUTION_DATA_REDACTION_DOCS_URL),
														size: "small",
														"new-window": "",
														"data-test-id": "redact-manual-data-docs-link"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
														_: 1
													}, 8, ["to"])])]),
													default: withCtx(() => [isManualRedactionLocked.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
														key: 0,
														icon: "lock",
														size: "xsmall",
														"data-test-id": manualRedactionLockReason.value === "floor" ? "workflow-settings-redaction-floor-lock" : void 0
													}, null, 8, ["data-test-id"])) : createCommentVNode("", true), !isDataRedactionLicensed.value ? (openBlock(), createBlock(unref(N8nBadge_default), {
														key: 1,
														class: normalizeClass([_ctx.$style["upgrade-badge"], "ml-4xs"]),
														onClick: goToDataRedactionUpgrade
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.upgrade")), 1)]),
														_: 1
													}, 8, ["class"])) : createCommentVNode("", true)]),
													_: 1
												}, 8, ["title", "disabled"])]),
												action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(["ignore-key-press-canvas", [_ctx.$style.control, { [_ctx.$style["control--disabled"]]: isManualRedactionLocked.value || isManualRedactionDisabledByProduction.value }]]) }, [createVNode(unref(N8nTooltip_default), {
													disabled: !isManualRedactionLocked.value && !isManualRedactionDisabledByProduction.value,
													enterable: true,
													placement: "top"
												}, {
													content: withCtx(() => [manualRedactionLockReason.value === "floor" ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(unref(i18n).baseText("workflowSettings.redactionFloorNotice")), 1)) : isManualRedactionLocked.value ? (openBlock(), createElementBlock("span", _hoisted_11, [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice")) + " ", 1), createBaseVNode("span", {
														class: normalizeClass(_ctx.$style["permission-notice-link"]),
														onClick: _cache[10] || (_cache[10] = ($event) => redactionMembersModalOpen.value = true)
													}, toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice.viewUsers")), 3)])) : isManualRedactionDisabledByProduction.value ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(unref(i18n).baseText("workflowSettings.redactManualData.requiresProductionHint")), 1)) : createCommentVNode("", true)]),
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
												}, 8, ["disabled"])], 2)]),
												_: 1
											}, 16),
											isCallerRedactionSettingVisible.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 1 }, rowProps.value, { "data-test-id": "workflow-settings-redact-caller-executions-row" }), {
												info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
													title: unref(i18n).baseText("workflowSettings.redactCallerExecutions"),
													disabled: !isDataRedactionLicensed.value || isCallerRedactionLocked.value
												}, {
													tooltip: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(helpTexts.value.redactCallerExecutions) + " ", 1), createVNode(unref(N8nLink_default), {
														to: unref(EXECUTION_DATA_REDACTION_DOCS_URL),
														size: "small",
														"new-window": "",
														"data-test-id": "redact-caller-executions-docs-link"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
														_: 1
													}, 8, ["to"])])]),
													default: withCtx(() => [isCallerRedactionLocked.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
														key: 0,
														icon: "lock",
														size: "xsmall"
													})) : createCommentVNode("", true)]),
													_: 1
												}, 8, ["title", "disabled"])]),
												action: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.control) }, [createVNode(unref(N8nTooltip_default), {
													disabled: !isCallerRedactionLocked.value,
													enterable: true,
													placement: "top"
												}, {
													content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice")) + " ", 1), createBaseVNode("span", {
														class: normalizeClass(_ctx.$style["permission-notice-link"]),
														onClick: _cache[11] || (_cache[11] = ($event) => redactionMembersModalOpen.value = true)
													}, toDisplayString(unref(i18n).baseText("workflowSettings.redactionPermissionNotice.viewUsers")), 3)]),
													default: withCtx(() => [createVNode(unref(N8nSwitch_default), {
														size: "large",
														disabled: !isDataRedactionLicensed.value || readOnlyEnv.value || isCallerRedactionLocked.value,
														"aria-label": unref(i18n).baseText("workflowSettings.redactCallerExecutions"),
														"model-value": workflowSettings.value.redactCallerExecutions !== false,
														"data-test-id": "workflow-settings-redact-caller-executions",
														"onUpdate:modelValue": toggleRedactCallerExecutions
													}, null, 8, [
														"disabled",
														"aria-label",
														"model-value"
													])]),
													_: 1
												}, 8, ["disabled"])], 2)]),
												_: 1
											}, 16)) : createCommentVNode("", true)
										], 64)) : createCommentVNode("", true)
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["class", "title"]),
							createVNode(unref(SettingsSection_default), {
								class: normalizeClass(_ctx.$style.section),
								title: unref(i18n).baseText("workflowSettings.sections.insights")
							}, {
								default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
									default: withCtx(() => [
										createVNode(unref(SettingsRow_default), mergeProps(rowProps.value, { "show-divider": false }), {
											info: withCtx(() => [createVNode(WorkflowSettingsRowTitle_default, {
												title: unref(i18n).baseText("workflowSettings.timeSavedPerExecution"),
												tooltip: unref(i18n).baseText("workflowSettings.timeSavedPerExecution.tooltip"),
												"label-for": "timeSavedPerExecution"
											}, null, 8, ["title", "tooltip"])]),
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, "ignore-key-press-canvas"]) }, [createVNode(unref(Select_default), {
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
											])], 2)]),
											_: 1
										}, 16),
										workflowSettings.value.timeSavedMode === "fixed" ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 0 }, rowProps.value, {
											class: _ctx.$style["control-row"],
											"show-divider": false
										}), {
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, _ctx.$style["time-saved-input"]]) }, [createVNode(unref(N8nInputNumber_default), {
												id: "timeSavedPerExecution",
												modelValue: workflowSettings.value.timeSavedPerExecution,
												"onUpdate:modelValue": [_cache[12] || (_cache[12] = ($event) => workflowSettings.value.timeSavedPerExecution = $event), updateTimeSavedPerExecution],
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
										}, 16, ["class"])) : createCommentVNode("", true),
										workflowSettings.value.timeSavedMode === "fixed" && hasSavedTimeNodes.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 1 }, rowProps.value, {
											class: _ctx.$style["control-row"],
											"show-divider": false
										}), {
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, _ctx.$style["time-saved-content"]]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-warning"]) }, [withDirectives(createBaseVNode("span", null, null, 512), [[_directive_n8n_html, unref(i18n).baseText("workflowSettings.timeSavedPerExecution.fixedTabWarning", { interpolate: { link: `<a href='#' class='${_ctx.$style["time-saved-link"]}' data-action='openSavedTimeNodeCreator'>${unref(i18n).baseText("workflowSettings.timeSavedPerExecution.fixedTabWarning.link")}</a>` } })]])], 2)], 2)]),
											_: 1
										}, 16, ["class"])) : createCommentVNode("", true),
										workflowSettings.value.timeSavedMode === "dynamic" && hasSavedTimeNodes.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 2 }, rowProps.value, {
											class: _ctx.$style["control-row"],
											"show-divider": false
										}), {
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, _ctx.$style["time-saved-content"]]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-nodes-active"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-wrapper"]) }, [createVNode(unref(N8nIcon_default), {
												icon: "clock",
												class: normalizeClass(_ctx.$style["nodes-active-icon"])
											}, null, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-content"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-title"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.nodesDetected", { interpolate: { count: savedTimeNodes.value.length } })), 3), createBaseVNode("div", { class: normalizeClass(_ctx.$style["nodes-active-hint"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.nodesDetected.hint")), 3)], 2)], 2), createBaseVNode("a", {
												href: "#",
												class: normalizeClass(_ctx.$style["add-more-link"]),
												"data-action": "openSavedTimeNodeCreator"
											}, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.nodesDetected.addMore")), 3)], 2)], 2)]),
											_: 1
										}, 16, ["class"])) : createCommentVNode("", true),
										workflowSettings.value.timeSavedMode === "dynamic" && !hasSavedTimeNodes.value ? (openBlock(), createBlock(unref(SettingsRow_default), mergeProps({ key: 3 }, rowProps.value, {
											class: _ctx.$style["control-row"],
											"show-divider": false
										}), {
											action: withCtx(() => [createBaseVNode("div", { class: normalizeClass([_ctx.$style.control, _ctx.$style["time-saved-content"]]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["time-saved-no-nodes"]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["no-nodes-title"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.noNodesDetected")), 3), createBaseVNode("div", { class: normalizeClass(_ctx.$style["no-nodes-hint"]) }, toDisplayString(unref(i18n).baseText("workflowSettings.timeSavedPerExecution.noNodesDetected.hint")), 3)], 2)], 2)]),
											_: 1
										}, 16, ["class"])) : createCommentVNode("", true)
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["class", "title"]),
							unref(settingsStore).isOtelCustomSpanAttributesEnabled ? (openBlock(), createBlock(unref(SettingsSection_default), {
								key: 1,
								class: normalizeClass(_ctx.$style.section),
								title: unref(i18n).baseText("workflowSettings.sections.observability")
							}, {
								default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
									default: withCtx(() => [createVNode(WorkflowCustomTelemetryTags_default, {
										modelValue: workflowSettings.value.customTelemetryTags,
										"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => workflowSettings.value.customTelemetryTags = $event),
										layout: unref(rowLayout),
										"is-read-only": isWorkflowSettingsReadOnly.value,
										"save-tags": saveCustomTelemetryTags,
										onValidityChange: _cache[14] || (_cache[14] = ($event) => hasCustomTelemetryTagErrors.value = $event)
									}, null, 8, [
										"modelValue",
										"layout",
										"is-read-only"
									])]),
									_: 1
								})]),
								_: 1
							}, 8, ["class", "title"])) : createCommentVNode("", true)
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
				"onUpdate:open": _cache[15] || (_cache[15] = ($event) => redactionMembersModalOpen.value = $event)
			}, null, 8, ["open", "project-id"])) : createCommentVNode("", true)]);
		};
	}
}), [["__cssModules", { "$style": {
	"workflow-settings": "_workflow-settings_1kwin_1",
	section: "_section_1kwin_8",
	row: "_row_1kwin_13",
	"control-row": "_control-row_1kwin_22",
	"hint-row": "_hint-row_1kwin_35",
	control: "_control_1kwin_22",
	"control--disabled": "_control--disabled_1kwin_57",
	dataRedactionHint: "_dataRedactionHint_1kwin_61",
	"engine-type-pending-badge": "_engine-type-pending-badge_1kwin_66",
	"permission-notice-link": "_permission-notice-link_1kwin_70",
	"upgrade-badge": "_upgrade-badge_1kwin_76",
	"timeout-fields": "_timeout-fields_1kwin_80",
	narrow: "_narrow_1kwin_86",
	"time-saved-input": "_time-saved-input_1kwin_90",
	timeSavedPerExecution: "_timeSavedPerExecution_1kwin_97",
	"time-saved-content": "_time-saved-content_1kwin_103",
	"time-saved-warning": "_time-saved-warning_1kwin_110",
	"time-saved-link": "_time-saved-link_1kwin_115",
	"time-saved-no-nodes": "_time-saved-no-nodes_1kwin_123",
	"no-nodes-title": "_no-nodes-title_1kwin_129",
	"no-nodes-hint": "_no-nodes-hint_1kwin_134",
	"time-saved-nodes-active": "_time-saved-nodes-active_1kwin_140",
	"nodes-active-wrapper": "_nodes-active-wrapper_1kwin_146",
	"nodes-active-icon": "_nodes-active-icon_1kwin_152",
	"nodes-active-content": "_nodes-active-content_1kwin_157",
	"nodes-active-title": "_nodes-active-title_1kwin_164",
	"nodes-active-hint": "_nodes-active-hint_1kwin_169",
	"add-more-link": "_add-more-link_1kwin_174",
	inactiveIcon: "_inactiveIcon_1kwin_183",
	"credential-resolver-container": "_credential-resolver-container_1kwin_187"
} }]]);
export { WorkflowSettings_default as default };
