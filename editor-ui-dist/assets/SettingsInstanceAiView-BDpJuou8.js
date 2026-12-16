import { $d as createElementBlock, $f as ref, Cf as openBlock, Fo as onBeforeRouteLeave, Gd as Fragment, Gf as init_reactivity_esm_bundler, Iu as useAsyncState, Lf as watch, Mf as useId, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, Zf as reactive, af as defineComponent, bf as onMounted, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $I as N8nEmptyState_default, BE as useTelemetry, Bu as INSTANCE_AI_SWITCH_ENV_VARS, Cw as MODAL_CONFIRM, GI as N8nSelect_default, IE as VIEWS, KI as N8nOption_default, ML as N8nBadge_default, NA as instanceAiSavedLoginsModeSchema, PE as useToast, Pl as isContextSkillsEnabled, QI as N8nExternalLink_default, Rt as useOpenWorkflowInAssistantStore, WE as useSettingsStore, WI as N8nSwitch_default, ZL as N8nTooltip_default, _I as SettingsRow_default, _m as useDocumentTitle, bI as SettingsLayout_default, dI as SettingsSection_default, gI as EnterpriseReadinessBadge_default, gR as useI18n, hI as SettingsEnableRow_default, iO as ResponseError, iR as N8nButton_default, jL as N8nLoading_default, jg as useCredentialsStore, kh as useMessage, mI as SettingsRowConfigure_default, nR as N8nText_default, pA as DEFAULT_INSTANCE_AI_PERMISSIONS, pI as SettingsRowGroup_default, pL as N8nCallout_default, qI as N8nLink_default, qL as Input_default, sR as _plugin_vue_export_helper_default, t as customMcpServersEnabled, vo as useInstanceAiSettingsStore, yI as SettingsPageHeader_default } from "./app-CZfoQdN6.js";
import { t as useInstanceAiCloudBrowserExperiment } from "./useInstanceAiCloudBrowserExperiment-HfCG0GPu.js";
import { n as useEnvManagedSwitches, r as ConnectionDialog_default, t as SandboxSettingsRow_default } from "./SandboxSettingsRow-CRR1hK-v.js";
import { a as useInstanceCredentialTest, t as useInstanceAiConfiguration } from "./useInstanceAiConfiguration-XPrzI_O7.js";
import { t as useSetupPageViewTelemetry } from "./instanceAiSetup.telemetry-Dijl0N-7.js";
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
		const selected = computed({
			get: () => store.resolvedDefaultEditor,
			set: (value) => {
				store.saveDefaultEditor(value).catch((error) => {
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
						action: withCtx(() => [createVNode(unref(N8nSelect_default), {
							modelValue: selected.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selected.value = $event),
							size: "small",
							"data-test-id": "default-editor-select"
						}, {
							default: withCtx(() => [createVNode(unref(N8nOption_default), {
								value: "assistant",
								label: unref(i18n).baseText("experiments.openWorkflowInAssistant.setting.assistant")
							}, null, 8, ["label"]), createVNode(unref(N8nOption_default), {
								value: "manual",
								label: unref(i18n).baseText("experiments.openWorkflowInAssistant.setting.manual")
							}, null, 8, ["label"])]),
							_: 1
						}, 8, ["modelValue"])]),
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
// src/features/ai/instanceAi/components/settings/LockableSwitchSettingsRow.vue
var LockableSwitchSettingsRow_default = /* @__PURE__ */ defineComponent({
	__name: "LockableSwitchSettingsRow",
	props: {
		title: {},
		description: {},
		enabled: { type: Boolean },
		disabled: {
			type: Boolean,
			default: false
		},
		lockReason: { default: void 0 },
		switchTestId: { default: void 0 },
		reasonTestId: { default: void 0 }
	},
	emits: ["update:enabled"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const reasonId = useId();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsRow_default), {
				title: props.title,
				description: props.description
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
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
						_: 1
					}),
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
			} : void 0]), 1032, ["title", "description"]);
		};
	}
});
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
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.rows) }, [createVNode(unref(SettingsRow_default), {
				class: normalizeClass({ [_ctx.$style.dim]: __props.disabled }),
				"show-divider": showSavedLoginSites.value,
				title: unref(i18n).baseText("settings.n8nAgent.savedLogins.label"),
				description: unref(i18n).baseText("settings.n8nAgent.savedLogins.description")
			}, {
				action: withCtx(() => [createVNode(unref(N8nSelect_default), {
					class: normalizeClass(_ctx.$style.modeSelect),
					"model-value": savedLoginsMode.value,
					size: "small",
					disabled: unref(store).isSaving || __props.disabled,
					"aria-label": unref(i18n).baseText("settings.n8nAgent.savedLogins.label"),
					"data-test-id": "n8n-agent-saved-logins-mode",
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => handleSavedLoginsModeChange($event))
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(instanceAiSavedLoginsModeSchema).options, (mode) => {
						return openBlock(), createBlock(unref(N8nOption_default), {
							key: mode,
							value: mode,
							label: unref(i18n).baseText(SAVED_LOGINS_MODE_LABEL[mode])
						}, null, 8, ["value", "label"]);
					}), 128))]),
					_: 1
				}, 8, [
					"class",
					"model-value",
					"disabled",
					"aria-label"
				])]),
				_: 1
			}, 8, [
				"class",
				"show-divider",
				"title",
				"description"
			]), showSavedLoginSites.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
				key: 0,
				layout: "custom",
				"show-divider": false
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
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => savedLoginSitesText.value = $event),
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
			})) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	rows: "_rows_xdk71_1",
	dim: "_dim_xdk71_6",
	modeSelect: "_modeSelect_xdk71_11",
	sites: "_sites_xdk71_15",
	sitesFooter: "_sitesFooter_xdk71_22"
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
		const { isEnvManaged, envManagedReason, isSandboxLockedOff } = useEnvManagedSwitches();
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
		const permissionsDescription = computed(() => {
			const description = i18n.baseText("settings.n8nAgent.permissions.description");
			return store.approvalModesAvailable ? `${description} ${i18n.baseText("settings.n8nAgent.permissions.askFirst.description")}` : description;
		});
		onMounted(() => {
			documentTitle.set(i18n.baseText("settings.n8nAgent"));
			store.fetch();
			store.fetchPreferences();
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
		function handleCloudBrowserToggle(value) {
			store.setField("cloudBrowserEnabled", value);
			store.save();
		}
		function handleMcpAccessToggle(value) {
			store.setField("mcpAccessEnabled", value);
			store.save();
		}
		function handlePermissionChange(key, value) {
			store.setPermission(key, value);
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
										key: 1,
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
										key: 2,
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
								default: withCtx(() => [createVNode(unref(SettingsRow_default), {
									title: unref(i18n).baseText("settings.n8nAgent.mcpAccess.label"),
									description: unref(i18n).baseText("settings.n8nAgent.mcpAccess.description")
								}, {
									action: withCtx(() => [createVNode(unref(N8nSwitch_default), {
										"model-value": !isOff.value && isMcpAccessEnabled.value,
										disabled: unref(store).isSaving || isOff.value,
										"aria-label": unref(i18n).baseText("settings.n8nAgent.mcpAccess.label"),
										"data-test-id": "n8n-agent-mcp-access-toggle",
										"onUpdate:modelValue": handleMcpAccessToggle
									}, null, 8, [
										"model-value",
										"disabled",
										"aria-label"
									])]),
									_: 1
								}, 8, ["title", "description"])]),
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
										expanded: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.permissionList) }, [group.descriptionKey ? (openBlock(), createBlock(unref(N8nText_default), {
											key: 0,
											class: normalizeClass(_ctx.$style.permissionDescription),
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(group.descriptionKey)), 1)]),
											_: 2
										}, 1032, ["class"])) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(group.keys, (key) => {
											return openBlock(), createElementBlock("div", {
												key,
												class: normalizeClass(_ctx.$style.permissionRow)
											}, [createVNode(unref(N8nText_default), {
												size: "small",
												color: "text-dark"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.n8nAgent.permissions.${key}`)), 1)]),
												_: 2
											}, 1024), createVNode(unref(N8nSelect_default), {
												class: normalizeClass(_ctx.$style.permissionSelect),
												"model-value": unref(store).getPermission(key),
												size: "small",
												disabled: unref(store).isSaving || isGroupLocked(group),
												"data-test-id": `n8n-agent-permission-${key}`,
												"onUpdate:modelValue": ($event) => handlePermissionChange(key, $event)
											}, {
												default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(permissionOptionsFor(key), (option) => {
													return openBlock(), createBlock(unref(N8nOption_default), {
														key: option,
														value: option,
														label: unref(i18n).baseText(PERMISSION_OPTION_LABEL[option])
													}, null, 8, ["value", "label"]);
												}), 128))]),
												_: 2
											}, 1032, [
												"class",
												"model-value",
												"disabled",
												"data-test-id",
												"onUpdate:modelValue"
											])], 2);
										}), 128))], 2)]),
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
								default: withCtx(() => [createVNode(unref(SettingsRow_default), {
									title: unref(i18n).baseText("settings.n8nAgent.modelTraining.label"),
									description: unref(i18n).baseText("settings.n8nAgent.modelTraining.description"),
									"max-description-lines": 3,
									"data-test-id": "n8n-agent-model-training-row"
								}, {
									action: withCtx(() => [createVNode(unref(N8nSwitch_default), {
										"model-value": isModelTrainingAllowed.value,
										disabled: !unref(store).canManageAiUsage || unref(isSavingModelTraining),
										"aria-label": unref(i18n).baseText("settings.n8nAgent.modelTraining.label"),
										"data-test-id": "n8n-agent-model-training-toggle",
										"onUpdate:modelValue": unref(handleModelTrainingToggle)
									}, null, 8, [
										"model-value",
										"disabled",
										"aria-label",
										"onUpdate:modelValue"
									])]),
									_: 1
								}, 8, ["title", "description"])]),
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
	titleWithTag: "_titleWithTag_qkc9h_1",
	dim: "_dim_qkc9h_7",
	docsPhrase: "_docsPhrase_qkc9h_13",
	permissionList: "_permissionList_qkc9h_17",
	permissionDescription: "_permissionDescription_qkc9h_24",
	permissionRow: "_permissionRow_qkc9h_28",
	permissionSelect: "_permissionSelect_qkc9h_35"
} }]]);
export { SettingsInstanceAiView_default as default };
