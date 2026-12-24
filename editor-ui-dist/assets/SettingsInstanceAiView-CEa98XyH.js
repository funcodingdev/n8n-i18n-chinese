import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Uu as useAsyncState, Vo as onBeforeRouteLeave, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, ip as reactive, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode, zf as useId } from "./vendor-DVQduz7e.js";
import { Al as customMcpServersEnabled, CD as useToast, Dj as instanceAiSavedLoginsModeSchema, IR as N8nLoading_default, JL as N8nSwitch_default, LR as N8nBadge_default, MD as useSettingsStore, OD as useTelemetry, QR as Input_default, SL as SettingsLayout_default, Ya as useInstanceAiSettingsStore, ZL as N8nLink_default, _L as SettingsRowConfigure_default, ag as useMessage, bL as SettingsRow_default, fl as isContextSkillsEnabled, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, it as useOpenWorkflowInAssistantStore, lT as MODAL_CONFIRM, lz as N8nButton_default, mL as SettingsSection_default, nR as N8nExternalLink_default, nz as N8nTooltip_default, oj as DEFAULT_INSTANCE_AI_PERMISSIONS, qO as ResponseError, qm as useDocumentTitle, rR as N8nEmptyState_default, sR as Select_default, s_ as useCredentialsStore, sd as INSTANCE_AI_PERMISSIONS_ENV_VAR, sz as N8nText_default, ud as INSTANCE_AI_SWITCH_ENV_VARS, vL as SettingsEnableRow_default, wD as VIEWS, xL as SettingsPageHeader_default, xz as useI18n, yL as EnterpriseReadinessBadge_default, yR as N8nCallout_default } from "./app-f9PnIkQ4.js";
import "./instanceAiCloudBrowser-Ba5hlyd1.js";
import { n as ConnectionDialog_default, t as useEnvManagedSwitches } from "./useEnvManagedSwitches-D-LxnzAU.js";
import { t as useInstanceAiConfiguration } from "./useInstanceAiConfiguration-BOCZGyX2.js";
import { i as useInstanceCredentialTest } from "./InstanceAiOnboardingWizard-Cdr8Hm8j.js";
import { t as useInstanceAiCloudBrowserExperiment } from "./useInstanceAiCloudBrowserExperiment-CH-zLrOo.js";
import { t as useSetupPageViewTelemetry } from "./instanceAiSetup.telemetry-DLSFqfLk.js";
import { t as SandboxSettingsRow_default } from "./SandboxSettingsRow-BPb0LHQN.js";
// src/experiments/openWorkflowInAssistant/components/DefaultEditorSetting.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var DefaultEditorSetting_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "DefaultEditorSetting",
	setup(__props) {
		const store = useOpenWorkflowInAssistantStore();
		const i18n = useI18n();
		const toast = useToast();
		const rootEl = ref(null);
		const highlighted = ref(false);
		const editorItems = computed(() => [{
			value: "assistant",
			label: i18n.baseText("experiments.openWorkflowInAssistant.setting.assistant")
		}, {
			value: "manual",
			label: i18n.baseText("experiments.openWorkflowInAssistant.setting.manual")
		}]);
		const selected = computed({
			get() {
				return store.resolvedDefaultEditor;
			},
			set(value) {
				const item = editorItems.value.find((option) => option.value === value);
				if (!item) return;
				store.saveDefaultEditor(item.value).catch((error) => {
					toast.showError(error, i18n.baseText("experiments.openWorkflowInAssistant.setting.saveError"));
				});
			}
		});
		onMounted(() => {
			if (!store.consumeSettingHighlight()) return;
			rootEl.value?.scrollIntoView({ block: "center" });
			highlighted.value = true;
			setTimeout(() => highlighted.value = false, 2400);
		});
		return (_ctx, _cache) => {
			return unref(store).isTreatment ? (openBlock(), createElementBlock("div", {
				key: 0,
				ref_key: "rootEl",
				ref: rootEl,
				class: normalizeClass({ [_ctx.$style.highlighted]: highlighted.value }),
				"data-test-id": "default-editor-setting"
			}, [createVNode(unref(SettingsSection_default), null, {
				default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
					default: withCtx(() => [createVNode(unref(SettingsRow_default), {
						title: unref(i18n).baseText("experiments.openWorkflowInAssistant.setting.label"),
						description: unref(i18n).baseText("experiments.openWorkflowInAssistant.setting.description")
					}, {
						action: withCtx(() => [createVNode(unref(Select_default), {
							modelValue: selected.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selected.value = $event),
							items: editorItems.value,
							size: "small",
							"aria-label": unref(i18n).baseText("experiments.openWorkflowInAssistant.setting.label"),
							"data-test-id": "default-editor-select"
						}, null, 8, [
							"modelValue",
							"items",
							"aria-label"
						])]),
						_: 1
					}, 8, ["title", "description"])]),
					_: 1
				})]),
				_: 1
			})], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	highlighted: "_highlighted_mc897_1",
	flash: "_flash_mc897_1"
} }]]);
// src/features/ai/instanceAi/components/settings/LockableSwitchSettingsRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var LockableSwitchSettingsRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "LockableSwitchSettingsRow",
	props: {
		title: {},
		description: {},
		enabled: { type: Boolean },
		disabled: {
			type: Boolean,
			default: false
		},
		maxDescriptionLines: { default: void 0 },
		lockReason: { default: void 0 },
		switchTestId: { default: void 0 },
		reasonTestId: { default: void 0 }
	},
	emits: ["update:enabled"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const reasonId = useId();
		const descriptionLines = computed(() => props.maxDescriptionLines === void 0 ? void 0 : Math.min(Math.max(props.maxDescriptionLines, 1), 3));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsRow_default), {
				title: props.title,
				description: props.description,
				"max-description-lines": props.maxDescriptionLines
			}, createSlots({
				action: withCtx(() => [createVNode(unref(N8nTooltip_default), {
					disabled: !__props.lockReason,
					content: __props.lockReason
				}, {
					default: withCtx(() => [createVNode(unref(N8nSwitch_default), {
						"model-value": __props.enabled,
						disabled: __props.disabled || !!__props.lockReason,
						"aria-label": __props.title,
						"aria-describedby": __props.lockReason ? unref(reasonId) : void 0,
						"data-test-id": __props.switchTestId,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:enabled", $event))
					}, null, 8, [
						"model-value",
						"disabled",
						"aria-label",
						"aria-describedby",
						"data-test-id"
					])]),
					_: 1
				}, 8, ["disabled", "content"])]),
				_: 2
			}, [__props.lockReason ? {
				name: "info",
				fn: withCtx(() => [
					createVNode(unref(N8nText_default), {
						bold: "",
						size: "medium",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), {
						class: normalizeClass({ [_ctx.$style.clamped]: descriptionLines.value }),
						style: normalizeStyle(descriptionLines.value ? { "--lockable-row--description-lines": descriptionLines.value } : void 0),
						size: "small",
						color: "text-light",
						"data-test-id": "lockable-row-description"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
						_: 1
					}, 8, ["class", "style"]),
					createVNode(unref(N8nText_default), {
						id: unref(reasonId),
						size: "small",
						color: "text-light",
						"data-test-id": __props.reasonTestId
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.lockReason), 1)]),
						_: 1
					}, 8, ["id", "data-test-id"])
				]),
				key: "0"
			} : void 0]), 1032, [
				"title",
				"description",
				"max-description-lines"
			]);
		};
	}
}), [["__cssModules", { "$style": { clamped: "_clamped_1fq0k_1" } }]]);
// src/features/ai/instanceAi/components/settings/SavedLoginsSettingsRows.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SavedLoginsSettingsRows_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SavedLoginsSettingsRows",
	props: { disabled: { type: Boolean } },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const message = useMessage();
		const store = useInstanceAiSettingsStore();
		const SAVED_LOGINS_MODE_LABEL = {
			off: "settings.n8nAgent.savedLogins.mode.off",
			all: "settings.n8nAgent.savedLogins.mode.all",
			only: "settings.n8nAgent.savedLogins.mode.only",
			except: "settings.n8nAgent.savedLogins.mode.except"
		};
		const savedLoginsItems = computed(() => instanceAiSavedLoginsModeSchema.options.map((mode) => ({
			value: mode,
			label: i18n.baseText(SAVED_LOGINS_MODE_LABEL[mode])
		})));
		function onSavedLoginsSelect(value) {
			if (typeof value !== "string") return;
			if (!instanceAiSavedLoginsModeSchema.options.includes(value)) return;
			handleSavedLoginsModeChange(value);
		}
		const savedLoginsMode = computed(() => store.settings?.cloudBrowserSavedLoginsMode ?? "off");
		const showSavedLoginSites = computed(() => !props.disabled && (savedLoginsMode.value === "only" || savedLoginsMode.value === "except"));
		const savedLoginSitesLabel = computed(() => i18n.baseText(savedLoginsMode.value === "except" ? "settings.n8nAgent.savedLogins.sites.blockedLabel" : "settings.n8nAgent.savedLogins.sites.allowedLabel"));
		const savedLoginSitesText = ref("");
		const storedSavedLoginSitesText = computed(() => (store.settings?.cloudBrowserSavedLoginSites ?? []).join("\n"));
		watch(storedSavedLoginSitesText, (storedText) => {
			savedLoginSitesText.value = storedText;
		}, { immediate: true });
		const enteredSavedLoginSites = computed(() => savedLoginSitesText.value.split(/[\s,]+/).filter(Boolean));
		const hasUnsavedLoginSites = computed(() => enteredSavedLoginSites.value.join(",") !== (store.settings?.cloudBrowserSavedLoginSites ?? []).join(","));
		async function handleSavedLoginsModeChange(value) {
			if (!await confirmClearingSavedLoginSites(value)) return;
			store.setField("cloudBrowserSavedLoginsMode", value);
			if (!await store.save()) return;
			savedLoginSitesText.value = "";
		}
		/** A mode change deletes the list of sites, so ask first when it has sites. */
		async function confirmClearingSavedLoginSites(newMode) {
			const count = enteredSavedLoginSites.value.length;
			if (count === 0) return true;
			let descriptionKey = "settings.n8nAgent.savedLogins.clearSites.allowedDescription";
			if (savedLoginsMode.value === "except") descriptionKey = "settings.n8nAgent.savedLogins.clearSites.blockedDescription";
			const currentOption = i18n.baseText(SAVED_LOGINS_MODE_LABEL[savedLoginsMode.value]);
			const newOption = i18n.baseText(SAVED_LOGINS_MODE_LABEL[newMode]);
			return await message.confirm(i18n.baseText(descriptionKey, {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					option: currentOption
				}
			}), {
				title: i18n.baseText("settings.n8nAgent.savedLogins.clearSites.title", { interpolate: { option: newOption } }),
				confirmButtonText: i18n.baseText("settings.n8nAgent.savedLogins.clearSites.confirm"),
				cancelButtonText: i18n.baseText("generic.cancel")
			}) === MODAL_CONFIRM;
		}
		/** Why the server rejected the list. */
		const savedLoginSitesError = ref();
		watch(savedLoginSitesText, () => {
			savedLoginSitesError.value = void 0;
		});
		async function saveSavedLoginSites() {
			store.setField("cloudBrowserSavedLoginSites", enteredSavedLoginSites.value);
			if (await store.save()) return;
			savedLoginSitesError.value = invalidSitesMessage(store.lastSaveError);
		}
		onBeforeRouteLeave(async (_to, _from, next) => {
			if (!hasUnsavedLoginSites.value) {
				next();
				return;
			}
			const response = await message.confirm(i18n.baseText("generic.unsavedWork.confirmMessage.message"), {
				title: i18n.baseText("generic.unsavedWork.confirmMessage.headline"),
				type: "warning",
				confirmButtonText: i18n.baseText("generic.unsavedWork.confirmMessage.confirmButtonText"),
				cancelButtonText: i18n.baseText("generic.unsavedWork.confirmMessage.cancelButtonText"),
				showClose: true
			});
			if (response === "confirm") {
				await saveSavedLoginSites();
				next(!hasUnsavedLoginSites.value);
				return;
			}
			if (response === "cancel") {
				next();
				return;
			}
			next(false);
		});
		/** The message for the sites that the server could not read. Nothing for any other error. */
		function invalidSitesMessage(error) {
			if (!(error instanceof ResponseError)) return void 0;
			const invalidSites = error.meta?.invalidSites;
			if (!Array.isArray(invalidSites)) return void 0;
			const sites = invalidSites.map((site) => `"${String(site)}"`).join(", ");
			return i18n.baseText("settings.n8nAgent.savedLogins.sites.invalid", { interpolate: { sites } });
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(SettingsRow_default), {
				class: normalizeClass({ [_ctx.$style.dim]: __props.disabled }),
				title: unref(i18n).baseText("settings.n8nAgent.savedLogins.label"),
				description: unref(i18n).baseText("settings.n8nAgent.savedLogins.description")
			}, {
				action: withCtx(() => [createVNode(unref(Select_default), {
					class: normalizeClass(_ctx.$style.modeSelect),
					"model-value": savedLoginsMode.value,
					items: savedLoginsItems.value,
					size: "small",
					disabled: unref(store).isSaving || __props.disabled,
					"aria-label": unref(i18n).baseText("settings.n8nAgent.savedLogins.label"),
					"data-test-id": "n8n-agent-saved-logins-mode",
					"onUpdate:modelValue": onSavedLoginsSelect
				}, null, 8, [
					"class",
					"model-value",
					"items",
					"disabled",
					"aria-label"
				])]),
				_: 1
			}, 8, [
				"class",
				"title",
				"description"
			]), showSavedLoginSites.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
				key: 0,
				layout: "custom"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.sites) }, [
					createVNode(unref(N8nText_default), {
						tag: "label",
						for: "n8n-agent-saved-login-sites",
						size: "small",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(savedLoginSitesLabel.value), 1)]),
						_: 1
					}),
					createVNode(unref(Input_default), {
						modelValue: savedLoginSitesText.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => savedLoginSitesText.value = $event),
						type: "textarea",
						rows: 5,
						placeholder: unref(i18n).baseText("settings.n8nAgent.savedLogins.sites.placeholder"),
						id: "n8n-agent-saved-login-sites",
						disabled: unref(store).isSaving,
						"data-test-id": "n8n-agent-saved-login-sites"
					}, null, 8, [
						"modelValue",
						"placeholder",
						"disabled"
					]),
					savedLoginSitesError.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "danger",
						"data-test-id": "n8n-agent-saved-login-sites-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(savedLoginSitesError.value), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.sitesFooter) }, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.savedLogins.sites.hint")), 1)]),
						_: 1
					}), hasUnsavedLoginSites.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "solid",
						size: "small",
						label: unref(i18n).baseText("generic.save"),
						disabled: unref(store).isSaving,
						"data-test-id": "n8n-agent-saved-login-sites-save",
						onClick: saveSavedLoginSites
					}, null, 8, ["label", "disabled"])) : createCommentVNode("", true)], 2)
				], 2)]),
				_: 1
			})) : createCommentVNode("", true)], 64);
		};
	}
}), [["__cssModules", { "$style": {
	dim: "_dim_1n433_1",
	modeSelect: "_modeSelect_1n433_6",
	sites: "_sites_1n433_10",
	sitesFooter: "_sitesFooter_1n433_17"
} }]]);
// src/features/ai/instanceAi/views/SettingsInstanceAiView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var DOCS_URL = "https://docs.n8n.io/deploy/host-n8n/configure-n8n/set-up-n8n-assistant";
var DATA_SHARING_DOCS_URL = "https://docs.n8n.io/build/ways-of-building-workflows/use-the-ai-assistant#ai-usage-settings";
var SettingsInstanceAiView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsInstanceAiView",
	setup(__props) {
		const i18n = useI18n();
		const documentTitle = useDocumentTitle();
		const message = useMessage();
		const toast = useToast();
		const telemetry = useTelemetry();
		const settingsStore = useSettingsStore();
		const credentialsStore = useCredentialsStore();
		const store = useInstanceAiSettingsStore();
		const { isTestingCredential, testSavedCredential } = useInstanceCredentialTest();
		const { modelCredential, modelConfigured: isModelConfigured, sandboxCredentialId, sandboxConfigured: isSandboxConfigured, searchCredential, searchState } = useInstanceAiConfiguration();
		const { isEnvManaged, envManagedReason, permissionEnvManagedReason, modelTrainingEnvManagedReason, isSandboxLockedOff } = useEnvManagedSwitches();
		const permissionEnvReasonIdPrefix = useId();
		const permissionEnvReasonId = (groupId) => `${permissionEnvReasonIdPrefix}-${groupId}-env`;
		const { isEnabled: isCloudBrowserExperimentEnabled } = useInstanceAiCloudBrowserExperiment();
		const isAdmin = computed(() => store.canManage);
		const showUsageInsights = computed(() => store.canViewUsage && settingsStore.isModuleActive("insights"));
		const isEnabled = computed(() => store.settings?.enabled ?? settingsStore.moduleSettings?.["instance-ai"]?.enabled ?? false);
		const isOff = computed(() => !isEnabled.value);
		const showCloudBrowserRow = computed(() => isCloudBrowserExperimentEnabled.value && settingsStore.isAiGatewayEnabled && settingsStore.isAiGatewayCloudUbbEnabled && !settingsStore.isMultiMain);
		const isCloudBrowserOn = computed(() => !isOff.value && (store.settings?.cloudBrowserEnabled ?? true));
		const isMcpAccessEnabled = computed(() => store.settings?.mcpAccessEnabled ?? true);
		const isSelfManaged = computed(() => !store.isProxyEnabled && !store.isCloudManaged);
		const showCredentialsRows = computed(() => isAdmin.value && isSelfManaged.value);
		const showSandboxRow = computed(() => isAdmin.value && !store.isCloudManaged);
		const isModelConnectionEnvManaged = computed(() => isSelfManaged.value && (store.settings?.envManaged?.model.provider ?? store.settings?.modelEnvConfigured ?? false));
		const isModelNameEnvManaged = computed(() => isSelfManaged.value && (store.settings?.envManaged?.model.model ?? false));
		const isModelReadOnly = computed(() => isModelConnectionEnvManaged.value && isModelNameEnvManaged.value);
		const isSandboxEnvManaged = computed(() => isSelfManaged.value && (store.settings?.sandboxEnvConfigured ?? false));
		const isSearchEnvManaged = computed(() => isSelfManaged.value && (store.settings?.searchEnvConfigured ?? false));
		const modelValue = computed(() => {
			if (isModelConnectionEnvManaged.value) return i18n.baseText("instanceAi.onboarding.foundOnServer");
			if (store.settings?.modelCredentialId) return [modelCredential.value ? credentialTypeLabel(modelCredential.value.type) : "", store.settings.modelName ?? ""].filter(Boolean).join(" · ");
			return i18n.baseText("settings.n8nAgent.modelCredential.env.value");
		});
		const modelDescription = computed(() => {
			if (isModelConnectionEnvManaged.value) return {
				key: "settings.n8nAgent.modelCredential.env.description",
				warning: false
			};
			if (store.settings?.modelCredentialId && store.settings.modelName || isOff.value) return null;
			return {
				key: "settings.n8nAgent.modelCredential.missing.description",
				warning: true
			};
		});
		const searchValue = computed(() => {
			if (isSearchEnvManaged.value) return i18n.baseText("instanceAi.onboarding.foundOnServer");
			if (searchState.value === "disabled") return i18n.baseText("instanceAi.onboarding.disabled");
			return searchCredential.value ? credentialTypeLabel(searchCredential.value.type) : "";
		});
		/** Mirrors the backend `setupCompleted`: only a direct self-managed instance needs setup. */
		const isSetupComplete = computed(() => !showCredentialsRows.value || isModelConfigured.value && isSandboxConfigured.value && searchState.value !== "notset");
		const neverConfigured = computed(() => {
			if (isEnabled.value || isEnvManaged("enabled")) return false;
			if (!isSelfManaged.value || !store.settings) return true;
			return !isModelConfigured.value && !isSandboxConfigured.value && searchState.value === "notset";
		});
		const emptyStateIcon = {
			type: "cards",
			center: "sparkles",
			sides: [
				"workflow",
				"message-square",
				"search",
				"bot"
			]
		};
		const PERMISSION_OPTIONS = [
			"require_approval",
			"always_allow",
			"blocked"
		];
		const PREFERENCE_PERMISSION_OPTIONS = ["always_allow", "blocked"];
		const PERMISSION_OPTION_LABEL = {
			require_approval: "settings.n8nAgent.permissions.needsApproval",
			always_allow: "settings.n8nAgent.permissions.alwaysAllow",
			blocked: "settings.n8nAgent.permissions.blocked"
		};
		const PERMISSION_GROUPS = [
			{
				id: "workflows",
				labelKey: "settings.n8nAgent.permissions.group.workflows",
				keys: [
					"createWorkflow",
					"updateWorkflow",
					"runWorkflow",
					"publishWorkflow",
					"deleteWorkflow",
					"restoreWorkflowVersion",
					"tagWorkflow",
					"moveWorkflowToFolder"
				]
			},
			{
				id: "nodes",
				labelKey: "settings.n8nAgent.permissions.group.nodes",
				keys: ["executeNode"]
			},
			{
				id: "folders",
				labelKey: "settings.n8nAgent.permissions.group.folders",
				keys: ["createFolder", "deleteFolder"]
			},
			{
				id: "dataTables",
				labelKey: "settings.n8nAgent.permissions.group.dataTables",
				keys: [
					"createDataTable",
					"mutateDataTableSchema",
					"mutateDataTableRows",
					"deleteDataTable"
				]
			},
			{
				id: "credentials",
				labelKey: "settings.n8nAgent.permissions.group.credentials",
				keys: ["createCredential", "deleteCredential"]
			},
			{
				id: "system",
				labelKey: "settings.n8nAgent.permissions.group.system",
				keys: ["cleanupTestExecutions"]
			},
			{
				id: "web",
				labelKey: "settings.n8nAgent.permissions.group.web",
				keys: ["fetchUrl", "webSearch"]
			},
			{
				id: "mcp",
				labelKey: "settings.n8nAgent.permissions.group.mcp",
				descriptionKey: "settings.n8nAgent.permissions.group.mcpDescription",
				keys: ["mcpRead", "mcpWrite"]
			},
			{
				id: "preferences",
				labelKey: "settings.n8nAgent.permissions.group.preferences",
				keys: ["createPreference"]
			}
		];
		const SKILLS_PERMISSION_GROUP = {
			id: "skills",
			labelKey: "settings.n8nAgent.permissions.group.skills",
			keys: [
				"createSkill",
				"updateSkill",
				"deleteSkill"
			]
		};
		const CUSTOM_MCP_SERVERS_PERMISSION_GROUP = {
			id: "customMcpServers",
			labelKey: "settings.n8nAgent.permissions.group.customMcpServers",
			keys: ["deleteMcpServer"]
		};
		const permissionGroups = computed(() => [
			...PERMISSION_GROUPS,
			...isContextSkillsEnabled() ? [SKILLS_PERMISSION_GROUP] : [],
			...settingsStore.isModuleActive("mcp-servers") && customMcpServersEnabled() ? [CUSTOM_MCP_SERVERS_PERMISSION_GROUP] : []
		]);
		const expandedGroups = reactive({});
		function isGroupLocked(group) {
			return isOff.value || group.id === "mcp" && !isMcpAccessEnabled.value;
		}
		function groupSummary(group) {
			if (group.id === "mcp" && !isMcpAccessEnabled.value) return i18n.baseText("settings.n8nAgent.permissions.group.mcpDisabled");
			const exceptions = group.keys.filter((key) => store.getPermission(key) !== DEFAULT_INSTANCE_AI_PERMISSIONS[key]).length;
			if (exceptions === 0) return i18n.baseText("settings.n8nAgent.permissions.group.default");
			if (exceptions === 1) return i18n.baseText("settings.n8nAgent.permissions.group.exception");
			return i18n.baseText("settings.n8nAgent.permissions.group.exceptions", { interpolate: { count: exceptions } });
		}
		function permissionOptionsFor(key) {
			if (key === "createPreference") return PREFERENCE_PERMISSION_OPTIONS;
			return PERMISSION_OPTIONS;
		}
		function permissionItems(key) {
			return permissionOptionsFor(key).map((option) => ({
				value: option,
				label: i18n.baseText(PERMISSION_OPTION_LABEL[option])
			}));
		}
		/** Exactly one dialog can be active; transitions between steps never observe an all-closed state. */
		const activeDialog = ref(null);
		/** True while walking through the missing setup items, so saving one dialog opens the next. */
		const setupChain = ref(false);
		/** The switch shows on while the walkthrough runs; `enabled` is saved only once setup is complete. */
		const isEnabling = ref(false);
		const isSwitchOn = computed(() => isEnabled.value || isEnabling.value);
		/** Saved credentials that turning on still has to test. Each one is tested at most once. */
		let credentialsToTest = /* @__PURE__ */ new Set();
		function setDialogOpen(kind, isOpen) {
			if (isOpen) activeDialog.value = kind;
			else if (activeDialog.value === kind) {
				activeDialog.value = null;
				setupChain.value = false;
				isEnabling.value = false;
			}
		}
		function openModelDialog() {
			if (isModelReadOnly.value) return;
			setupChain.value = false;
			activeDialog.value = "model";
		}
		function openSandboxDialog() {
			if (isSandboxEnvManaged.value) return;
			setupChain.value = false;
			activeDialog.value = "sandbox";
		}
		function openSearchDialog() {
			if (isSearchEnvManaged.value) return;
			setupChain.value = false;
			activeDialog.value = "search";
		}
		/** A saved credential can stop working, so turning on tests it once. Other paths skip the test. */
		async function savedCredentialWorks(kind) {
			if (!isEnabling.value || !credentialsToTest.delete(kind)) return true;
			if (kind === "model") {
				const id = store.settings?.modelCredentialId;
				const credential = modelCredential.value;
				if (!id) return true;
				return !!credential && await testSavedCredential(id, credential.name, credential.type);
			}
			if (!sandboxCredentialId.value) return true;
			const type = store.settings?.sandboxProvider === "daytona" ? "daytonaApi" : "httpHeaderAuth";
			return await testSavedCredential(sandboxCredentialId.value, "n8n Assistant sandbox", type);
		}
		async function nextSetupDialog() {
			if (showCredentialsRows.value && (!isModelConfigured.value || !await savedCredentialWorks("model"))) return "model";
			if (!await enableEnvironmentSandboxIfNeeded()) return null;
			if (showSandboxRow.value && !isSandboxEnvManaged.value && !isSandboxLockedOff.value && (!isSandboxConfigured.value || !await savedCredentialWorks("sandbox"))) return "sandbox";
			if (showCredentialsRows.value && searchState.value === "notset") return "search";
			return null;
		}
		/**
		* Opens the dialog for the first missing setup item. When none is left, it closes the
		* walkthrough and saves a pending switch-on.
		*/
		async function continueSetup() {
			setupChain.value = true;
			const next = await nextSetupDialog();
			if (!setupChain.value) return;
			setupChain.value = next !== null;
			activeDialog.value = next;
			if (next === "model" || next === "sandbox") credentialsToTest.delete(next);
			if (next !== null || !isEnabling.value) return;
			if (isSetupComplete.value) await store.persistEnabled(true);
			isEnabling.value = false;
		}
		async function handleDialogSaved() {
			if (setupChain.value) await continueSetup();
		}
		function credentialTypeLabel(type) {
			return credentialsStore.getCredentialTypeByName(type)?.displayName ?? type;
		}
		async function enableEnvironmentSandboxIfNeeded() {
			if (!isSandboxEnvManaged.value || isSandboxConfigured.value) return true;
			store.setField("sandboxEnabled", true);
			return await store.save();
		}
		useSetupPageViewTelemetry("settings");
		const permissionsDescription = computed(() => `${i18n.baseText("settings.n8nAgent.permissions.description")} ${i18n.baseText("settings.n8nAgent.permissions.askFirst.description")}`);
		onMounted(() => {
			documentTitle.set(i18n.baseText("settings.n8nAgent"));
			store.fetch();
			credentialsStore.fetchCredentialTypes(false);
		});
		async function enable() {
			if (showCredentialsRows.value && isSandboxLockedOff.value) {
				toast.showMessage({
					title: i18n.baseText("settings.n8nAgent.envManaged.sandboxOff.title"),
					message: i18n.baseText("settings.n8nAgent.envManaged.sandboxOff.description", { interpolate: { envVar: INSTANCE_AI_SWITCH_ENV_VARS.sandboxEnabled } }),
					type: "warning"
				});
				return;
			}
			credentialsToTest = new Set(showCredentialsRows.value && store.canManageInstanceCredentials ? ["model", "sandbox"] : []);
			if (isSetupComplete.value && credentialsToTest.size === 0) {
				await store.persistEnabled(true);
				return;
			}
			isEnabling.value = true;
			await continueSetup();
		}
		function onEnabledChange(value) {
			if (value) {
				enable();
				return;
			}
			confirmDisable();
		}
		async function confirmDisable() {
			if (await message.confirm(i18n.baseText("settings.n8nAgent.status.disable.description"), {
				title: i18n.baseText("settings.n8nAgent.status.disable.title"),
				confirmButtonText: i18n.baseText("settings.n8nAgent.status.disable"),
				cancelButtonText: i18n.baseText("generic.cancel")
			}) === "confirm") await store.persistEnabled(false);
		}
		function handleBrowserUseToggle(value) {
			store.setField("browserUseEnabled", value);
			store.save();
		}
		function handleSandboxEgressToggle(value) {
			store.setField("sandboxEgressEnabled", value);
			store.save();
		}
		function handleCloudBrowserToggle(value) {
			store.setField("cloudBrowserEnabled", value);
			store.save();
		}
		function handleMcpAccessToggle(value) {
			store.setField("mcpAccessEnabled", value);
			store.save();
		}
		function handlePermissionChange(key, value) {
			const mode = permissionOptionsFor(key).find((option) => option === value);
			if (mode === void 0) return;
			store.setPermission(key, mode);
			store.save();
		}
		const isDataSharingEnabled = computed(() => settingsStore.isAiDataSharingEnabled);
		const { isLoading: isSavingDataSharing, executeImmediate: enableDataSharing } = useAsyncState(async () => await settingsStore.updateAiDataSharingSettings(true), void 0, {
			immediate: false,
			onSuccess: () => {
				toast.showMessage({
					title: i18n.baseText("settings.ai.updated.success"),
					type: "success"
				});
				telemetry.track("User changed AI Usage settings", { allow_sending_parameter_values: true });
			},
			onError: (error) => toast.showError(error, i18n.baseText("settings.ai.updated.error"))
		});
		const canToggleDataSharing = computed(() => !isOff.value && store.canManageAiUsage && !isDataSharingEnabled.value && !isSavingDataSharing.value);
		async function handleDataSharingToggle(value) {
			if (!value || !canToggleDataSharing.value) return;
			await enableDataSharing();
		}
		const isModelTrainingAllowed = computed(() => settingsStore.settings.ai?.allowModelTraining === true);
		const { isLoading: isSavingModelTraining, executeImmediate: handleModelTrainingToggle } = useAsyncState(async (value) => await settingsStore.updateModelTrainingSettings(value), void 0, {
			immediate: false,
			onSuccess: () => toast.showMessage({
				title: i18n.baseText("settings.ai.updated.success"),
				type: "success"
			}),
			onError: (error) => toast.showError(error, i18n.baseText("settings.ai.updated.error"))
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), { "data-test-id": "n8n-agent-settings" }, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.n8nAgent"),
						description: unref(i18n).baseText("settings.n8nAgent.description"),
						"docs-url": DOCS_URL,
						"docs-label": unref(i18n).baseText("settings.n8nAgent.docsLabel")
					}, createSlots({ _: 2 }, [unref(settingsStore).isEnterprisePlan ? {
						name: "titleTrailing",
						fn: withCtx(() => [createVNode(unref(EnterpriseReadinessBadge_default), {
							size: "xsmall",
							"data-test-id": "n8n-agent-enterprise-readiness-badge"
						})]),
						key: "0"
					} : void 0]), 1032, [
						"title",
						"description",
						"docs-label"
					]),
					unref(store).isLoading ? (openBlock(), createBlock(unref(N8nLoading_default), {
						key: 0,
						rows: 3,
						"shrink-last": false
					})) : neverConfigured.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
						key: 1,
						icon: emptyStateIcon,
						heading: unref(i18n).baseText("settings.n8nAgent.empty.title"),
						description: unref(i18n).baseText("settings.n8nAgent.empty.description"),
						"button-text": isAdmin.value ? unref(i18n).baseText("settings.n8nAgent.empty.enable") : void 0,
						"button-disabled": unref(store).isSaving || isEnabling.value || unref(isTestingCredential),
						"button-variant": "solid",
						"onClick:button": enable
					}, createSlots({ _: 2 }, [isAdmin.value ? {
						name: "additionalContent",
						fn: withCtx(() => [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.empty.footnote")), 1)]),
							_: 1
						})]),
						key: "0"
					} : void 0]), 1032, [
						"heading",
						"description",
						"button-text",
						"button-disabled"
					])) : isAdmin.value ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
						createVNode(unref(SettingsSection_default), null, {
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [createVNode(unref(SettingsEnableRow_default), {
									title: unref(i18n).baseText("settings.n8nAgent.enable.label"),
									description: unref(i18n).baseText("settings.n8nAgent.enable.description"),
									enabled: isSwitchOn.value,
									disabled: unref(store).isSaving || isEnabling.value || unref(isTestingCredential) || unref(isEnvManaged)("enabled"),
									"disabled-reason": unref(envManagedReason)("enabled"),
									"switch-test-id": "n8n-agent-enable-toggle",
									"onUpdate:enabled": onEnabledChange
								}, null, 8, [
									"title",
									"description",
									"enabled",
									"disabled",
									"disabled-reason"
								])]),
								_: 1
							}), isEnabled.value && (showCredentialsRows.value || showSandboxRow.value) ? (openBlock(), createBlock(unref(SettingsRowGroup_default), { key: 0 }, {
								default: withCtx(() => [showCredentialsRows.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
									key: 0,
									class: normalizeClass({ [_ctx.$style.dim]: isOff.value }),
									clickable: !isOff.value && unref(isModelConfigured) && !isModelReadOnly.value,
									"data-test-id": "n8n-agent-model-row",
									onClick: openModelDialog
								}, createSlots({
									info: withCtx(() => [createVNode(unref(N8nText_default), {
										bold: "",
										size: "medium",
										color: "text-dark"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.modelCredential.label")), 1)]),
										_: 1
									}), modelDescription.value ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 0,
										size: "small",
										color: modelDescription.value.warning ? "warning" : "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(modelDescription.value.key)), 1)]),
										_: 1
									}, 8, ["color"])) : createCommentVNode("", true)]),
									_: 2
								}, [!isOff.value ? {
									name: "action",
									fn: withCtx(() => [!unref(isModelConfigured) ? (openBlock(), createBlock(unref(N8nButton_default), {
										key: 0,
										variant: "solid",
										size: "medium",
										label: unref(i18n).baseText("settings.n8nAgent.modelCredential.add"),
										disabled: unref(store).isSaving,
										"data-test-id": "n8n-agent-model-add",
										onClick: continueSetup
									}, null, 8, ["label", "disabled"])) : isModelReadOnly.value ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 1,
										size: "small",
										color: "text-light",
										"data-test-id": "n8n-agent-model-env-value"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(modelValue.value), 1)]),
										_: 1
									})) : (openBlock(), createBlock(unref(SettingsRowConfigure_default), {
										key: 2,
										value: modelValue.value
									}, null, 8, ["value"]))]),
									key: "0"
								} : void 0]), 1032, ["class", "clickable"])) : createCommentVNode("", true), showSandboxRow.value ? (openBlock(), createBlock(SandboxSettingsRow_default, {
									key: 1,
									class: normalizeClass({ [_ctx.$style.dim]: isOff.value }),
									disabled: isOff.value,
									onConfigure: openSandboxDialog,
									onEnable: enableEnvironmentSandboxIfNeeded
								}, null, 8, ["class", "disabled"])) : createCommentVNode("", true)]),
								_: 1
							})) : createCommentVNode("", true)]),
							_: 1
						}),
						isEnabled.value ? (openBlock(), createBlock(DefaultEditorSetting_default, { key: 0 })) : createCommentVNode("", true),
						isEnabled.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
							key: 1,
							title: unref(i18n).baseText("settings.n8nAgent.capabilities.title"),
							description: unref(i18n).baseText("settings.n8nAgent.capabilities.description")
						}, {
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [
									showCredentialsRows.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
										key: 0,
										clickable: !isOff.value && unref(searchState) !== "notset" && !isSearchEnvManaged.value,
										"data-test-id": "n8n-agent-search-row",
										onClick: openSearchDialog
									}, createSlots({
										info: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.titleWithTag) }, [createVNode(unref(N8nText_default), {
											bold: "",
											size: "medium",
											color: "text-dark"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.search.label")), 1)]),
											_: 1
										}), createVNode(unref(N8nBadge_default), {
											variant: "success",
											size: "xsmall"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.search.recommended")), 1)]),
											_: 1
										})], 2), createVNode(unref(N8nText_default), {
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(searchState) === "env" ? unref(i18n).baseText("settings.n8nAgent.search.env.description") : unref(i18n).baseText("settings.n8nAgent.search.description")), 1)]),
											_: 1
										})]),
										_: 2
									}, [!isOff.value ? {
										name: "action",
										fn: withCtx(() => [unref(searchState) === "notset" ? (openBlock(), createBlock(unref(N8nButton_default), {
											key: 0,
											variant: "outline",
											size: "medium",
											label: unref(i18n).baseText("settings.n8nAgent.search.setup"),
											disabled: unref(store).isSaving,
											"data-test-id": "n8n-agent-search-setup",
											onClick: openSearchDialog
										}, null, 8, ["label", "disabled"])) : isSearchEnvManaged.value ? (openBlock(), createBlock(unref(N8nText_default), {
											key: 1,
											size: "small",
											color: "text-light",
											"data-test-id": "n8n-agent-search-env-value"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(searchValue.value), 1)]),
											_: 1
										})) : (openBlock(), createBlock(unref(SettingsRowConfigure_default), {
											key: 2,
											value: searchValue.value
										}, null, 8, ["value"]))]),
										key: "0"
									} : void 0]), 1032, ["clickable"])) : createCommentVNode("", true),
									unref(store).settings?.sandboxEnabled ? (openBlock(), createBlock(LockableSwitchSettingsRow_default, {
										key: 1,
										title: unref(i18n).baseText("settings.n8nAgent.sandboxEgress.label"),
										description: unref(i18n).baseText("settings.n8nAgent.sandboxEgress.description"),
										enabled: !isOff.value && (unref(store).settings?.sandboxEgressEnabled ?? true),
										disabled: unref(store).isSaving || isOff.value,
										"lock-reason": isOff.value ? void 0 : unref(envManagedReason)("sandboxEgressEnabled"),
										"switch-test-id": "n8n-agent-sandbox-egress-toggle",
										"reason-test-id": "n8n-agent-sandbox-egress-env-reason",
										"onUpdate:enabled": handleSandboxEgressToggle
									}, null, 8, [
										"title",
										"description",
										"enabled",
										"disabled",
										"lock-reason"
									])) : createCommentVNode("", true),
									createVNode(LockableSwitchSettingsRow_default, {
										title: unref(i18n).baseText("settings.n8nAgent.browserUse.label"),
										description: unref(i18n).baseText("settings.n8nAgent.browserUse.description"),
										enabled: !isOff.value && (unref(store).settings?.browserUseEnabled ?? true),
										disabled: unref(store).isSaving || isOff.value,
										"lock-reason": isOff.value ? void 0 : unref(envManagedReason)("browserUseEnabled"),
										"switch-test-id": "n8n-agent-browser-use-toggle",
										"reason-test-id": "n8n-agent-browser-use-env-reason",
										"onUpdate:enabled": handleBrowserUseToggle
									}, null, 8, [
										"title",
										"description",
										"enabled",
										"disabled",
										"lock-reason"
									]),
									showCloudBrowserRow.value ? (openBlock(), createBlock(LockableSwitchSettingsRow_default, {
										key: 2,
										class: normalizeClass({ [_ctx.$style.dim]: isOff.value }),
										title: unref(i18n).baseText("settings.n8nAgent.cloudBrowser.label"),
										description: unref(i18n).baseText("settings.n8nAgent.cloudBrowser.description"),
										enabled: !isOff.value && (unref(store).settings?.cloudBrowserEnabled ?? true),
										disabled: unref(store).isSaving || isOff.value,
										"lock-reason": isOff.value ? void 0 : unref(envManagedReason)("cloudBrowserEnabled"),
										"switch-test-id": "n8n-agent-cloud-browser-toggle",
										"reason-test-id": "n8n-agent-cloud-browser-env-reason",
										"onUpdate:enabled": handleCloudBrowserToggle
									}, null, 8, [
										"class",
										"title",
										"description",
										"enabled",
										"disabled",
										"lock-reason"
									])) : createCommentVNode("", true),
									showCloudBrowserRow.value ? (openBlock(), createBlock(SavedLoginsSettingsRows_default, {
										key: 3,
										disabled: !isCloudBrowserOn.value
									}, null, 8, ["disabled"])) : createCommentVNode("", true)
								]),
								_: 1
							})]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true),
						isEnabled.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
							key: 2,
							title: unref(i18n).baseText("settings.n8nAgent.mcp.title"),
							description: unref(i18n).baseText("settings.n8nAgent.mcp.description")
						}, {
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [createVNode(LockableSwitchSettingsRow_default, {
									title: unref(i18n).baseText("settings.n8nAgent.mcpAccess.label"),
									description: unref(i18n).baseText("settings.n8nAgent.mcpAccess.description"),
									enabled: !isOff.value && isMcpAccessEnabled.value,
									disabled: unref(store).isSaving || isOff.value,
									"lock-reason": isOff.value ? void 0 : unref(envManagedReason)("mcpAccessEnabled"),
									"switch-test-id": "n8n-agent-mcp-access-toggle",
									"reason-test-id": "n8n-agent-mcp-access-env-reason",
									"onUpdate:enabled": handleMcpAccessToggle
								}, null, 8, [
									"title",
									"description",
									"enabled",
									"disabled",
									"lock-reason"
								])]),
								_: 1
							})]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true),
						isEnabled.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
							key: 3,
							title: unref(i18n).baseText("settings.n8nAgent.permissions.title"),
							description: permissionsDescription.value
						}, {
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(permissionGroups.value, (group) => {
									return openBlock(), createBlock(unref(SettingsRow_default), {
										key: group.id,
										modelValue: expandedGroups[group.id],
										"onUpdate:modelValue": ($event) => expandedGroups[group.id] = $event,
										class: normalizeClass({ [_ctx.$style.dim]: !isOff.value && isGroupLocked(group) }),
										title: unref(i18n).baseText(group.labelKey),
										expandable: !isGroupLocked(group),
										"expand-label": groupSummary(group),
										"collapse-label": groupSummary(group),
										"data-test-id": `n8n-agent-permission-group-${group.id}`
									}, createSlots({
										expanded: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.permissionList) }, [
											group.descriptionKey ? (openBlock(), createBlock(unref(N8nText_default), {
												key: 0,
												class: normalizeClass(_ctx.$style.permissionDescription),
												size: "small",
												color: "text-light"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(group.descriptionKey)), 1)]),
												_: 2
											}, 1032, ["class"])) : createCommentVNode("", true),
											(openBlock(true), createElementBlock(Fragment, null, renderList(group.keys, (key) => {
												return openBlock(), createElementBlock("div", {
													key,
													class: normalizeClass(_ctx.$style.permissionRow)
												}, [createVNode(unref(N8nText_default), {
													size: "small",
													color: "text-dark"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.n8nAgent.permissions.${key}`)), 1)]),
													_: 2
												}, 1024), createBaseVNode("div", { class: normalizeClass(_ctx.$style.permissionSelect) }, [createVNode(unref(N8nTooltip_default), {
													disabled: !unref(permissionEnvManagedReason)(key),
													content: unref(permissionEnvManagedReason)(key)
												}, {
													default: withCtx(() => [createVNode(unref(Select_default), {
														items: permissionItems(key),
														"model-value": unref(store).getPermission(key),
														size: "small",
														disabled: unref(store).isSaving || isGroupLocked(group) || unref(store).isEnvManagedPermission(key),
														"aria-describedby": unref(store).isEnvManagedPermission(key) ? permissionEnvReasonId(group.id) : void 0,
														"data-test-id": `n8n-agent-permission-${key}`,
														"onUpdate:modelValue": ($event) => handlePermissionChange(key, $event)
													}, null, 8, [
														"items",
														"model-value",
														"disabled",
														"aria-describedby",
														"data-test-id",
														"onUpdate:modelValue"
													])]),
													_: 2
												}, 1032, ["disabled", "content"])], 2)], 2);
											}), 128)),
											group.keys.some((key) => unref(store).isEnvManagedPermission(key)) ? (openBlock(), createBlock(unref(N8nText_default), {
												key: 1,
												id: permissionEnvReasonId(group.id),
												size: "small",
												color: "text-light",
												"data-test-id": `n8n-agent-permission-group-${group.id}-env-reason`
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.permissions.envManaged", { interpolate: { envVar: unref(INSTANCE_AI_PERMISSIONS_ENV_VAR) } })), 1)]),
												_: 1
											}, 8, ["id", "data-test-id"])) : createCommentVNode("", true)
										], 2)]),
										_: 2
									}, [isGroupLocked(group) ? {
										name: "action",
										fn: withCtx(() => [createVNode(unref(N8nText_default), {
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(groupSummary(group)), 1)]),
											_: 2
										}, 1024)]),
										key: "0"
									} : void 0]), 1032, [
										"modelValue",
										"onUpdate:modelValue",
										"class",
										"title",
										"expandable",
										"expand-label",
										"collapse-label",
										"data-test-id"
									]);
								}), 128))]),
								_: 1
							})]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true),
						isEnabled.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
							key: 4,
							title: unref(i18n).baseText("settings.n8nAgent.dataSharing.title")
						}, {
							description: withCtx(() => [createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-base"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(store).isModelTrainingOptOutAvailable ? "settings.n8nAgent.dataSharing.description.withModelTraining" : "settings.n8nAgent.dataSharing.description")) + " ", 1), createBaseVNode("span", { class: normalizeClass(_ctx.$style.docsPhrase) }, [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.dataSharing.docsLeadingText")) + " ", 1), createVNode(unref(N8nExternalLink_default), {
									inline: "",
									size: "xsmall",
									href: DATA_SHARING_DOCS_URL,
									"data-test-id": "n8n-agent-data-sharing-docs-link"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.dataSharing.docsLabel")), 1)]),
									_: 1
								})], 2)]),
								_: 1
							})]),
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [createVNode(unref(SettingsRow_default), {
									title: unref(i18n).baseText("settings.ai.allowSendingSchema.label"),
									description: unref(i18n).baseText("settings.ai.allowSendingSchema.description"),
									"data-test-id": "n8n-agent-data-sharing-schema-row"
								}, {
									action: withCtx(() => [createVNode(unref(N8nSwitch_default), {
										"model-value": !isOff.value,
										disabled: "",
										"aria-label": unref(i18n).baseText("settings.ai.allowSendingSchema.label"),
										"data-test-id": "n8n-agent-data-sharing-schema-toggle"
									}, null, 8, ["model-value", "aria-label"])]),
									_: 1
								}, 8, ["title", "description"]), createVNode(unref(SettingsRow_default), {
									title: unref(i18n).baseText("settings.ai.allowSendingParameterValues.label"),
									description: unref(i18n).baseText("settings.n8nAgent.dataSharing.values.description"),
									"data-test-id": "n8n-agent-data-sharing-values-row"
								}, {
									action: withCtx(() => [createVNode(unref(N8nSwitch_default), {
										"model-value": !isOff.value && isDataSharingEnabled.value,
										disabled: !canToggleDataSharing.value,
										"aria-label": unref(i18n).baseText("settings.ai.allowSendingParameterValues.label"),
										"data-test-id": "n8n-agent-data-sharing-values-toggle",
										"onUpdate:modelValue": handleDataSharingToggle
									}, null, 8, [
										"model-value",
										"disabled",
										"aria-label"
									])]),
									_: 1
								}, 8, ["title", "description"])]),
								_: 1
							}), !isDataSharingEnabled.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 0,
								theme: "warning",
								"data-test-id": "n8n-agent-data-sharing-deprecation-notice"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.ai.allowSendingParameterValues.deprecated")) + " ", 1), !unref(settingsStore).isCloudDeployment ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(unref(i18n).baseText("settings.ai.allowSendingParameterValues.deprecated.envVar")), 1)], 64)) : createCommentVNode("", true)]),
								_: 1
							})) : createCommentVNode("", true)]),
							_: 1
						}, 8, ["title"])) : createCommentVNode("", true),
						isEnabled.value && unref(store).isModelTrainingOptOutAvailable ? (openBlock(), createBlock(unref(SettingsSection_default), {
							key: 5,
							title: unref(i18n).baseText("settings.n8nAgent.modelTraining.title"),
							"data-test-id": "n8n-agent-model-training-section"
						}, {
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [createVNode(LockableSwitchSettingsRow_default, {
									title: unref(i18n).baseText("settings.n8nAgent.modelTraining.label"),
									description: unref(i18n).baseText("settings.n8nAgent.modelTraining.description"),
									"max-description-lines": 3,
									enabled: isModelTrainingAllowed.value,
									disabled: !unref(store).canManageAiUsage || unref(isSavingModelTraining),
									"lock-reason": unref(modelTrainingEnvManagedReason),
									"data-test-id": "n8n-agent-model-training-row",
									"switch-test-id": "n8n-agent-model-training-toggle",
									"reason-test-id": "n8n-agent-model-training-env-reason",
									"onUpdate:enabled": unref(handleModelTrainingToggle)
								}, null, 8, [
									"title",
									"description",
									"enabled",
									"disabled",
									"lock-reason",
									"onUpdate:enabled"
								])]),
								_: 1
							})]),
							_: 1
						}, 8, ["title"])) : createCommentVNode("", true),
						showUsageInsights.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
							key: 6,
							title: unref(i18n).baseText("settings.n8nAgent.usageInsights.title"),
							"data-test-id": "n8n-agent-usage-insights-section"
						}, {
							default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
								default: withCtx(() => [createVNode(unref(SettingsRow_default), {
									title: unref(i18n).baseText("settings.n8nAgent.usageInsights.label"),
									description: unref(i18n).baseText("settings.n8nAgent.usageInsights.description")
								}, {
									action: withCtx(() => [createVNode(unref(N8nLink_default), {
										to: { name: unref(VIEWS).INSIGHTS_ASSISTANT },
										bold: "",
										"data-test-id": "n8n-agent-usage-insights-link",
										"data-attr": "n8n-agent-usage-insights-link"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.usageInsights.link")), 1)]),
										_: 1
									}, 8, ["to"])]),
									_: 1
								}, 8, ["title", "description"])]),
								_: 1
							})]),
							_: 1
						}, 8, ["title"])) : createCommentVNode("", true)
					], 64)) : createCommentVNode("", true),
					!isAdmin.value && !unref(store).isLoading && !neverConfigured.value && isEnabled.value ? (openBlock(), createBlock(DefaultEditorSetting_default, { key: 3 })) : createCommentVNode("", true),
					showCredentialsRows.value && !isModelReadOnly.value ? (openBlock(), createBlock(ConnectionDialog_default, {
						key: 4,
						kind: "model",
						open: activeDialog.value === "model",
						setup: setupChain.value,
						"onUpdate:open": _cache[0] || (_cache[0] = ($event) => setDialogOpen("model", $event)),
						onSaved: handleDialogSaved
					}, null, 8, ["open", "setup"])) : createCommentVNode("", true),
					showSandboxRow.value && !isSandboxEnvManaged.value ? (openBlock(), createBlock(ConnectionDialog_default, {
						key: 5,
						kind: "sandbox",
						open: activeDialog.value === "sandbox",
						setup: showCredentialsRows.value && setupChain.value,
						"onUpdate:open": _cache[1] || (_cache[1] = ($event) => setDialogOpen("sandbox", $event)),
						onSaved: handleDialogSaved
					}, null, 8, ["open", "setup"])) : createCommentVNode("", true),
					showCredentialsRows.value && !isSearchEnvManaged.value ? (openBlock(), createBlock(ConnectionDialog_default, {
						key: 6,
						kind: "search",
						open: activeDialog.value === "search",
						setup: setupChain.value,
						"onUpdate:open": _cache[2] || (_cache[2] = ($event) => setDialogOpen("search", $event)),
						onSaved: handleDialogSaved
					}, null, 8, ["open", "setup"])) : createCommentVNode("", true)
				]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	titleWithTag: "_titleWithTag_1d48h_1",
	dim: "_dim_1d48h_7",
	docsPhrase: "_docsPhrase_1d48h_13",
	permissionList: "_permissionList_1d48h_17",
	permissionDescription: "_permissionDescription_1d48h_24",
	permissionRow: "_permissionRow_1d48h_28",
	permissionSelect: "_permissionSelect_1d48h_35"
} }]]);
export { SettingsInstanceAiView_default as default };
