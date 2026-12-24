import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Wf as watch, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, nf as computed, of as createElementBlock, op as ref, pp as toValue, rd as useLocalStorage, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $O as pinPrioritizedModels, AR as useDropdownSearch, CD as useToast, MD as useSettingsStore, ND as useRootStore, OR as AiModelSelectorDropdown_default, Qr as getAiGatewayBalancePill, UM as getResourcePermissions, Y_ as useProjectsStore, az as truncateBeforeLast, fz as _plugin_vue_export_helper_default, gN as isAgentModelProvider, hN as AGENT_MODEL_STRING_REGEX, i_ as useAiGatewayStore, kT as LOCAL_STORAGE_AGENT_MODEL_CREDENTIALS, mc as getProviderModels, pN as AGENT_MODEL_PROVIDERS, pg as useTypeAvailability, rg as ContactAdminModal_default, rj as AI_GATEWAY_MANAGED_TAG, s_ as useCredentialsStore, t_ as SCOPE_LABEL_KEY, tg as RestrictedMenuItemMarker_default, ti as useAiGateway, uc as getModelCatalog, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { a as AGENT_MODEL_PROVIDER_DEFINITIONS, i as ModelSelectorTriggerIcon_default, n as parseMenuItemId, o as getProviderCredentialTypes, r as ModelSelectorItemLeadingIcon_default, t as buildMenuItemId } from "./menuItemId-IbgrhVKn.js";
import { t as useFreeAiCredits } from "./useFreeAiCredits-BTgctCGj.js";
// src/features/agents/composables/useAgentModelCredentials.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function parseStoredCredentials(value) {
	try {
		const raw = JSON.parse(value);
		if (typeof raw !== "object" || raw === null) return {};
		const credentials = {};
		for (const [provider, credentialId] of Object.entries(raw)) {
			if (!isAgentModelProvider(provider)) continue;
			if (typeof credentialId !== "string" && credentialId !== null) continue;
			credentials[provider] = credentialId;
		}
		return credentials;
	} catch {
		return {};
	}
}
function useAgentModelCredentials(userId, projectId) {
	const credentialsStore = useCredentialsStore();
	const aiGatewayStore = useAiGatewayStore();
	const settingsStore = useSettingsStore();
	function supportsManagedCredits(provider) {
		if (!settingsStore.isAiGatewayEnabled) return false;
		return getProviderCredentialTypes(provider).some((credentialType) => aiGatewayStore.canServeCredentialType(credentialType));
	}
	const selectedCredentials = useLocalStorage(LOCAL_STORAGE_AGENT_MODEL_CREDENTIALS(userId), {}, {
		writeDefaults: false,
		shallow: true,
		serializer: {
			read: parseStoredCredentials,
			write: (value) => JSON.stringify(value)
		}
	});
	const isCredentialsReady = computed(() => credentialsStore.hasUsableCredentialsForScope({
		projectId: toValue(projectId),
		forAgent: true
	}));
	function getCredentialsForProvider(provider) {
		if (!isCredentialsReady.value) return [];
		const credentialsById = /* @__PURE__ */ new Map();
		for (const credentialType of getProviderCredentialTypes(provider)) for (const credential of credentialsStore.getUsableCredentialByType(credentialType)) if (!credentialsById.has(credential.id)) credentialsById.set(credential.id, credential);
		return [...credentialsById.values()].toSorted((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
	}
	const credentialsByProvider = computed(() => {
		if (!isCredentialsReady.value) return null;
		const credentials = {};
		for (const provider of AGENT_MODEL_PROVIDERS) {
			const providerCredentials = getCredentialsForProvider(provider);
			const selectedCredentialId = selectedCredentials.value[provider] ?? null;
			credentials[provider] = selectedCredentialId === "__AI_GATEWAY_MANAGED__" && supportsManagedCredits(provider) ? AI_GATEWAY_MANAGED_TAG : selectedCredentialId && providerCredentials.some((credential) => credential.id === selectedCredentialId) ? selectedCredentialId : supportsManagedCredits(provider) ? AI_GATEWAY_MANAGED_TAG : providerCredentials[0]?.id ?? null;
		}
		return credentials;
	});
	function selectCredential(provider, id) {
		selectedCredentials.value = {
			...selectedCredentials.value,
			[provider]: id
		};
	}
	watch(() => toValue(projectId), async (id) => {
		if (!id) return;
		await Promise.all([credentialsStore.fetchCredentialTypes(false), credentialsStore.fetchUsableCredentials({
			projectId: id,
			forAgent: true
		})]);
	}, { immediate: true });
	return {
		credentialsByProvider,
		getCredentialsForProvider,
		selectCredential
	};
}
// src/features/agents/composables/useModelCatalog.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var catalogByProject = ref({});
var fetchPromises = /* @__PURE__ */ new Map();
var loadingProjects = ref(/* @__PURE__ */ new Set());
var verifiedModelsByKey = ref({});
var verifiedDefaultModelsByKey = ref({});
var unavailableByKey = ref({});
var unavailableReasonByKey = ref({});
var verifiedFetchesInFlight = /* @__PURE__ */ new Set();
var verificationStatusByKey = ref({});
function createEmptyModelsResponse() {
	const response = {};
	for (const provider of AGENT_MODEL_PROVIDERS) response[provider] = { models: [] };
	return response;
}
function toAgentModel(provider, model) {
	return {
		provider,
		model: model.id,
		name: model.name,
		description: null,
		createdAt: model.releaseDate ?? null,
		metadata: {
			functionCalling: model.toolCall,
			available: true
		}
	};
}
function useModelCatalog() {
	const rootStore = useRootStore();
	const activeProjectId = ref(null);
	const catalog = computed(() => activeProjectId.value ? catalogByProject.value[activeProjectId.value] ?? {} : {});
	const isLoading = computed(() => activeProjectId.value ? loadingProjects.value.has(activeProjectId.value) : false);
	async function ensureLoaded(projectId) {
		activeProjectId.value = projectId;
		if (catalogByProject.value[projectId]) return;
		let fetchPromise = fetchPromises.get(projectId);
		if (!fetchPromise) {
			loadingProjects.value.add(projectId);
			fetchPromise = getModelCatalog(rootStore.restApiContext, projectId).then((result) => {
				catalogByProject.value = {
					...catalogByProject.value,
					[projectId]: result
				};
			}).catch(() => {
				fetchPromises.delete(projectId);
			}).finally(() => {
				loadingProjects.value.delete(projectId);
			});
			fetchPromises.set(projectId, fetchPromise);
		}
		await fetchPromise;
	}
	function getModelsForProvider(provider) {
		const p = catalog.value[provider];
		if (!p) return [];
		return Object.values(p.models).sort((a, b) => a.name.localeCompare(b.name));
	}
	/** Prefer metadata from the selected server over the public catalog. */
	function getModelInfo(provider, modelId, credentialId) {
		const projectId = activeProjectId.value;
		const catalogModel = provider === "ollama" ? void 0 : catalog.value[provider]?.models[modelId];
		if (projectId && credentialId && isAgentModelProvider(provider)) {
			ensureVerifiedModels(projectId, provider, credentialId);
			const verifiedModel = verifiedModelsByKey.value[`${projectId}|${provider}|${credentialId}`]?.find((model) => model.id === modelId);
			if (verifiedModel) return {
				...catalogModel,
				...verifiedModel
			};
		}
		return catalogModel;
	}
	/**
	* Kick off (once per project+provider+credential) the fetch of the
	* provider-verified model list. Idempotent and guarded, so it is safe to
	* trigger from `getModelsForPicker` — when the response lands, the reactive
	* map updates and computeds re-evaluate with the verified list.
	*/
	function ensureVerifiedModels(projectId, provider, providerCredentialId) {
		const key = `${projectId}|${provider}|${providerCredentialId}`;
		if (key in verifiedModelsByKey.value || verifiedFetchesInFlight.has(key)) return;
		verifiedFetchesInFlight.add(key);
		verificationStatusByKey.value = {
			...verificationStatusByKey.value,
			[key]: "loading"
		};
		getProviderModels(rootStore.restApiContext, projectId, provider, providerCredentialId).then((result) => {
			verifiedModelsByKey.value = {
				...verifiedModelsByKey.value,
				[key]: result.verified ? result.models : null
			};
			verifiedDefaultModelsByKey.value = {
				...verifiedDefaultModelsByKey.value,
				[key]: result.defaultModelId ?? null
			};
			unavailableByKey.value = {
				...unavailableByKey.value,
				[key]: result.unavailable === true
			};
			unavailableReasonByKey.value = {
				...unavailableReasonByKey.value,
				[key]: result.unavailableReason
			};
			verificationStatusByKey.value = {
				...verificationStatusByKey.value,
				[key]: "resolved"
			};
		}).catch(() => {
			verifiedModelsByKey.value = {
				...verifiedModelsByKey.value,
				[key]: null
			};
			verificationStatusByKey.value = {
				...verificationStatusByKey.value,
				[key]: "failed"
			};
		}).finally(() => {
			verifiedFetchesInFlight.delete(key);
		});
	}
	function getVerificationStatus(projectId, provider, credentialId) {
		return verificationStatusByKey.value[`${projectId}|${provider}|${credentialId}`] ?? "idle";
	}
	function getModelsForPicker(credentials) {
		const response = createEmptyModelsResponse();
		for (const provider of AGENT_MODEL_PROVIDERS) {
			const providerCredentialId = credentials?.[provider];
			if (!providerCredentialId) continue;
			let models;
			let unavailable = false;
			let unavailableReason;
			const projectId = activeProjectId.value;
			if (projectId) {
				ensureVerifiedModels(projectId, provider, providerCredentialId);
				const key = `${projectId}|${provider}|${providerCredentialId}`;
				models = verifiedModelsByKey.value[key] ?? void 0;
				unavailable = unavailableByKey.value[key] === true;
				unavailableReason = unavailableReasonByKey.value[key];
			}
			if (!models) {
				const providerInfo = catalog.value[provider];
				if (!providerInfo) continue;
				models = Object.values(providerInfo.models);
			}
			response[provider] = {
				models: pinPrioritizedModels([...models].sort((a, b) => a.name.localeCompare(b.name)), (model) => model.priority).map((model) => toAgentModel(provider, model)),
				...unavailable ? { unavailable: true } : {},
				...unavailableReason ? { unavailableReason } : {}
			};
		}
		return response;
	}
	function getDefaultModelForPicker(credentials, provider) {
		const credentialId = credentials?.[provider];
		const projectId = activeProjectId.value;
		if (!credentialId || !projectId) return null;
		ensureVerifiedModels(projectId, provider, credentialId);
		const defaultModelId = verifiedDefaultModelsByKey.value[`${projectId}|${provider}|${credentialId}`];
		if (!defaultModelId) return null;
		return getModelsForPicker(credentials)[provider]?.models.find((model) => model.model === defaultModelId) ?? null;
	}
	return {
		catalog,
		isLoading,
		ensureLoaded,
		getVerificationStatus,
		getModelsForProvider,
		getModelInfo,
		getModelsForPicker,
		getDefaultModelForPicker
	};
}
// src/features/agents/utils/model-string.ts
/**
* Model identifier helpers. The canonical storage format is `"<provider>/<name>"`.
* Centralised here because multiple callers (Agent info panel, memory panel,
* sub-agents panel) used to roll their own and drifted on naming + edge cases.
*/
/** Split `"<provider>/<name>"` on the first `/`. Returns null when malformed. */
function parseModelString(model) {
	if (!AGENT_MODEL_STRING_REGEX.test(model)) return null;
	const slashIndex = model.indexOf("/");
	return {
		provider: model.slice(0, slashIndex),
		name: model.slice(slashIndex + 1)
	};
}
/** Build the canonical string. Pass-through for already-string inputs. */
function modelToString(raw) {
	if (!raw) return "";
	if (typeof raw === "string") return raw;
	return `${raw.provider ?? ""}/${raw.name ?? ""}`;
}
/** Read just the provider, accepting either string or object form. */
function parseProvider(raw) {
	if (!raw) return "";
	if (typeof raw === "object") return raw.provider ?? "";
	return parseModelString(raw)?.provider ?? "";
}
/**
* Normalise provider-specific id quirks. Currently only Google's `"models/"`
* prefix is stripped — other providers pass through unchanged.
*/
function sanitizeModelId(provider, modelId) {
	if (provider === "google") return modelId.replace(/^models\//, "");
	return modelId;
}
// src/features/agents/components/AgentModelSelector.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MAX_MODEL_NAME_CHARS = 45;
var MAX_SEARCH_RESULTS_PER_PROVIDER = 10;
var FREE_OPENAI_CREDITS_PROVIDER = "openai";
var FREE_OPENAI_CREDITS_MODEL = "gpt-5-mini";
var AgentModelSelector_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModelSelector",
	props: {
		selectedModel: {},
		credentials: {},
		modelsByProvider: {},
		isLoading: { type: Boolean },
		projectId: {},
		warnMissingCredentials: {
			type: Boolean,
			default: false
		},
		boundCredentialId: { default: null },
		requireBoundManagedCredential: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		credentialModalAppendToBody: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"change",
		"selectCredential",
		"configureCredential",
		"close"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const UNAVAILABLE_REASON_MESSAGES = {
			endpoint_type_unsupported: {
				label: "agents.modelSelector.unavailable.endpointTypeUnsupported",
				hint: "agents.modelSelector.unavailable.endpointTypeUnsupportedHint"
			},
			project_missing: {
				label: "agents.modelSelector.unavailable.projectMissing",
				hint: "agents.modelSelector.unavailable.projectMissingHint"
			},
			project_not_found: {
				label: "agents.modelSelector.unavailable.projectNotFound",
				hint: "agents.modelSelector.unavailable.projectNotFoundHint"
			}
		};
		/** The row shown in place of an empty model list says how to fix it when it can. */
		function emptyModelsMessage(models) {
			if (models?.unavailableReason) return UNAVAILABLE_REASON_MESSAGES[models.unavailableReason];
			if (models?.unavailable) return { label: "agents.modelSelector.modelsUnavailable" };
			return { label: "agents.modelSelector.noModels" };
		}
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const dropdownRef = useTemplateRef("dropdownRef");
		const credentialsStore = useCredentialsStore();
		const projectsStore = useProjectsStore();
		const uiStore = useUIStore();
		const { credentialTypeRestriction } = useTypeAvailability(() => __props.projectId);
		const aiGateway = useAiGateway();
		const { ensureLoaded, getDefaultModelForPicker, getVerificationStatus } = useModelCatalog();
		const pendingDefaultCredential = ref(null);
		const contactAdmin = ref(null);
		const forceModelOptionsDisabled = ref(false);
		const isResolvingDefaultModel = computed(() => pendingDefaultCredential.value !== null || forceModelOptionsDisabled.value);
		const aiGatewayBalancePill = computed(() => getAiGatewayBalancePill(aiGateway.balance.value, i18n));
		onMounted(() => {
			aiGateway.fetchConfig();
			if (aiGateway.isEnabled.value) aiGateway.fetchWallet();
		});
		const selectedCredentialId = computed(() => {
			if (!__props.selectedModel) return void 0;
			if (__props.selectedModel.provider === "ollama" && __props.boundCredentialId) return __props.boundCredentialId;
			return __props.credentials?.[__props.selectedModel.provider];
		});
		const projectHasOpenAiCredential = computed(() => Boolean(__props.credentials?.[FREE_OPENAI_CREDITS_PROVIDER]));
		const { aiCreditsQuota, userCanClaimOpenAiCredits, claimingCredits, claimCreditsAndGetCredential } = useFreeAiCredits({ hasOpenAiCredential: projectHasOpenAiCredential });
		const selectedCredential = computed(() => selectedCredentialId.value ? credentialsStore.getCredentialById(selectedCredentialId.value) : null);
		const isManagedCredential = computed(() => selectedCredentialId.value === AI_GATEWAY_MANAGED_TAG);
		const selectedCredentialName = computed(() => isManagedCredential.value ? i18n.baseText("aiGateway.credentialMode.n8nConnect.title") : selectedCredential.value?.name);
		const isManagedCredentialBound = computed(() => isManagedCredential.value && (!__props.requireBoundManagedCredential || __props.boundCredentialId === "__AI_GATEWAY_MANAGED__"));
		const isCredentialsMissing = computed(() => __props.credentials !== null && !isManagedCredentialBound.value && __props.warnMissingCredentials && Boolean(__props.selectedModel?.provider) && !(__props.boundCredentialId && credentialsStore.getCredentialById(__props.boundCredentialId)));
		const selectedLabel = computed(() => __props.selectedModel?.name ?? i18n.baseText("agents.modelSelector.defaultLabel"));
		const triggerCredentialTypeName = computed(() => __props.selectedModel ? getProviderCredentialTypes(__props.selectedModel.provider)[0] : null);
		const projectForPermissions = computed(() => {
			if (__props.projectId) {
				if (projectsStore.currentProject?.id === __props.projectId) return projectsStore.currentProject;
				if (projectsStore.personalProject?.id === __props.projectId) return projectsStore.personalProject;
				return projectsStore.myProjects.find((project) => project.id === __props.projectId) ?? null;
			}
			return projectsStore.currentProject ?? projectsStore.personalProject;
		});
		const createCredentialProjectId = computed(() => projectForPermissions.value?.id ?? __props.projectId ?? projectsStore.personalProject?.id);
		const canCreateCredentials = computed(() => {
			return !!getResourcePermissions(projectForPermissions.value?.scopes).credential.create;
		});
		function getCredentialTypeDisplayName(credentialType) {
			return credentialsStore.getCredentialTypeByName(credentialType)?.displayName ?? credentialType;
		}
		function getCredentialsForProvider(provider) {
			const credentialsById = /* @__PURE__ */ new Map();
			for (const credentialType of getProviderCredentialTypes(provider)) for (const credential of credentialsStore.getUsableCredentialByType(credentialType)) if (!credentialsById.has(credential.id)) credentialsById.set(credential.id, credential);
			return [...credentialsById.values()].toSorted((a, b) => a.name.localeCompare(b.name));
		}
		const canUseFreeOpenAiCredits = computed(() => __props.credentials !== null && canCreateCredentials.value && userCanClaimOpenAiCredits.value);
		const freeOpenAiCreditsDescription = computed(() => i18n.baseText("agents.modelSelector.freeCredits.description", { interpolate: { credits: aiCreditsQuota.value } }));
		function getProviderRestriction(provider) {
			const restrictions = getProviderCredentialTypes(provider).map((credentialType) => credentialTypeRestriction(credentialType));
			return restrictions.every((restriction) => restriction !== null) ? restrictions[0] ?? null : null;
		}
		const restrictedLabel = computed(() => __props.selectedModel && getProviderRestriction(__props.selectedModel.provider) ? i18n.baseText("agents.modelSelector.restricted") : void 0);
		function restrictedCredentialsName(item) {
			return i18n.baseText("agents.modelSelector.restrictedCredentials", { interpolate: { provider: item.label } });
		}
		function requestContactAdmin(subject, audience) {
			dropdownRef.value?.close();
			contactAdmin.value = {
				subject,
				audience
			};
		}
		function providerToMenuItem(provider) {
			const definition = AGENT_MODEL_PROVIDER_DEFINITIONS[provider];
			const credentialTypes = getProviderCredentialTypes(provider);
			const restriction = getProviderRestriction(provider);
			if (restriction) return {
				id: provider,
				label: definition.displayName,
				disabled: true,
				data: {
					provider,
					credentialType: credentialTypes[0],
					restrictedLabel: i18n.baseText(SCOPE_LABEL_KEY[restriction.scope ?? "instance"]),
					restriction
				}
			};
			const credentialOptions = getCredentialsForProvider(provider);
			const selectedProviderCredentialId = __props.credentials?.[provider] ?? null;
			const models = __props.modelsByProvider[provider]?.models ?? [];
			const isAiGatewayManagedSelected = selectedProviderCredentialId === AI_GATEWAY_MANAGED_TAG;
			const hasProviderCredential = isAiGatewayManagedSelected || selectedProviderCredentialId !== null && credentialOptions.some((credential) => credential.id === selectedProviderCredentialId);
			const credentialItems = credentialOptions.map((credential) => ({
				id: buildMenuItemId(provider, "select", credential.id),
				label: credential.name,
				disabled: false,
				checked: (provider === "ollama" || __props.selectedModel?.provider === provider) && selectedProviderCredentialId === credential.id,
				keepOpen: true,
				data: { provider }
			}));
			const createCredentialItems = canCreateCredentials.value ? credentialTypes.length === 1 ? [{
				id: buildMenuItemId(provider, "configure", credentialTypes[0]),
				label: i18n.baseText("agents.modelSelector.configureCredentials"),
				disabled: false,
				data: {
					provider,
					leadingIcon: "plus"
				}
			}] : [{
				id: `${provider}::configure`,
				label: i18n.baseText("agents.modelSelector.configureCredentials"),
				disabled: false,
				data: {
					provider,
					leadingIcon: "plus"
				},
				children: credentialTypes.map((credentialType) => ({
					id: buildMenuItemId(provider, "configure", credentialType),
					label: getCredentialTypeDisplayName(credentialType),
					disabled: false,
					data: {
						provider,
						leadingIcon: "plus"
					}
				}))
			}] : [];
			const gatewayServedCredentialType = aiGateway.isEnabled.value ? credentialTypes.find((credentialType) => aiGateway.canServeCredentialType(credentialType)) : void 0;
			const isAiGatewayManagedAvailable = isAiGatewayManagedSelected || gatewayServedCredentialType !== void 0;
			const n8nCreditsItems = isAiGatewayManagedAvailable ? [{
				id: buildMenuItemId(provider, "n8nConnect", gatewayServedCredentialType ?? credentialTypes[0]),
				label: i18n.baseText("aiGateway.credentialMode.n8nConnect.title"),
				disabled: false,
				checked: isAiGatewayManagedSelected && (!__props.requireBoundManagedCredential || __props.boundCredentialId === "__AI_GATEWAY_MANAGED__"),
				keepOpen: true,
				data: {
					provider,
					actionPill: aiGatewayBalancePill.value
				}
			}] : [];
			const freeOpenAiCreditsItems = provider === FREE_OPENAI_CREDITS_PROVIDER && canUseFreeOpenAiCredits.value ? [{
				id: buildMenuItemId(FREE_OPENAI_CREDITS_PROVIDER, "freeCredits", FREE_OPENAI_CREDITS_MODEL),
				icon: {
					type: "icon",
					value: "sparkles"
				},
				label: i18n.baseText("agents.modelSelector.freeCredits.label"),
				disabled: claimingCredits.value,
				data: {
					provider,
					credentialType: credentialTypes[0],
					leadingIcon: "sparkles",
					description: freeOpenAiCreditsDescription.value,
					descriptionTooltipTeleported: false
				}
			}] : [];
			const modelItems = hasProviderCredential ? models.map((model) => ({
				id: buildMenuItemId(provider, "model", model.model),
				label: truncateBeforeLast(model.name, MAX_MODEL_NAME_CHARS),
				disabled: isResolvingDefaultModel.value,
				checked: __props.selectedModel?.provider === provider && __props.selectedModel.model === model.model && selectedCredentialId.value === selectedProviderCredentialId,
				data: {
					provider,
					loading: isResolvingDefaultModel.value,
					description: model.description ?? void 0,
					descriptionTooltipTeleported: false,
					fullName: `${model.name} ${model.model}`,
					credentialType: credentialTypes[0]
				}
			})) : [];
			const statusItems = !hasProviderCredential ? [] : __props.isLoading || provider === "ollama" && selectedProviderCredentialId && getVerificationStatus(__props.projectId, provider, selectedProviderCredentialId) === "loading" ? [{
				id: `${provider}::loading`,
				label: i18n.baseText("generic.loadingEllipsis"),
				disabled: true
			}] : modelItems.length === 0 ? [emptyModelsItem(provider)] : [];
			const connectItems = [
				...freeOpenAiCreditsItems,
				...n8nCreditsItems,
				...credentialItems,
				...createCredentialItems
			];
			const connectHeader = connectItems.length ? [{
				id: `${provider}::header::connect`,
				label: i18n.baseText("agents.modelSelector.connectTo", { interpolate: { provider: definition.displayName } }),
				header: true,
				disabled: true
			}] : [];
			const modelsSection = [...modelItems, ...statusItems];
			const modelsHeader = modelsSection.length ? [{
				id: `${provider}::header::models`,
				label: i18n.baseText("agents.modelSelector.models"),
				header: true,
				disabled: true,
				divided: connectItems.length > 0
			}] : [];
			return {
				id: provider,
				label: definition.displayName,
				data: {
					provider,
					credentialType: credentialTypes[0],
					badgeLabel: provider === FREE_OPENAI_CREDITS_PROVIDER && canUseFreeOpenAiCredits.value ? i18n.baseText("agents.modelSelector.freeCredits.badge") : void 0,
					actionPill: isAiGatewayManagedAvailable ? {
						text: i18n.baseText(aiGateway.creditsLabelKey.value),
						type: aiGateway.creditsLabelKey.value === "generic.freeCredits" ? "default" : "info"
					} : void 0
				},
				children: [
					...connectHeader,
					...connectItems,
					...modelsHeader,
					...modelsSection
				]
			};
		}
		function isAggregatorProvider(provider) {
			return "isAggregator" in AGENT_MODEL_PROVIDER_DEFINITIONS[provider];
		}
		function isAiGatewayProvider(provider) {
			return aiGateway.isEnabled.value && getProviderCredentialTypes(provider).some((credentialType) => aiGateway.canServeCredentialType(credentialType));
		}
		const menu = computed(() => {
			const selectedProvider = __props.selectedModel?.provider ?? null;
			const aiGatewayProviders = [];
			const aggregatorProviders = [];
			const regularProviders = [];
			for (const provider of AGENT_MODEL_PROVIDERS) {
				if (provider === selectedProvider) continue;
				if (isAiGatewayProvider(provider)) aiGatewayProviders.push(provider);
				else if (isAggregatorProvider(provider)) aggregatorProviders.push(provider);
				else regularProviders.push(provider);
			}
			const menuItems = [];
			if (selectedProvider) {
				const item = providerToMenuItem(selectedProvider);
				menuItems.push(item.data?.restrictedLabel ? item : {
					...item,
					data: {
						...item.data,
						connectedLabel: i18n.baseText("agents.modelSelector.connected")
					}
				});
			}
			if (aiGatewayProviders.length) {
				menuItems.push({
					id: "n8nConnect::header",
					label: i18n.baseText("agents.modelSelector.includedInN8n"),
					header: true,
					disabled: true
				});
				menuItems.push(...aiGatewayProviders.map(providerToMenuItem));
			}
			[...regularProviders, ...aggregatorProviders].forEach((provider, index) => {
				const item = providerToMenuItem(provider);
				menuItems.push(index === 0 && aiGatewayProviders.length ? {
					...item,
					divided: true
				} : item);
			});
			return menuItems;
		});
		function isSearchableItem(item) {
			return (item.id.includes("::model::") || item.id.includes("::freeCredits::")) && !item.disabled;
		}
		const { search: searchQuery, filteredItems: matchingModelItems, handleSearch } = useDropdownSearch(menu, {
			flatList: true,
			isSearchable: isSearchableItem,
			searchFields: (item) => [item.label, item.data?.fullName],
			mapResult: (item, path) => ({
				...item,
				divided: false,
				data: item.data ? {
					...item.data,
					parts: path.map((pathItem) => pathItem.label),
					descriptionTooltipTeleported: true
				} : void 0
			})
		});
		const filteredMenu = computed(() => {
			if (!searchQuery.value.trim()) return menu.value;
			return menu.value.flatMap((providerItem) => {
				const results = matchingModelItems.value.filter((item) => item.data?.provider === providerItem.id);
				if (results.length <= MAX_SEARCH_RESULTS_PER_PROVIDER) return results;
				return [...results.slice(0, MAX_SEARCH_RESULTS_PER_PROVIDER), {
					...providerItem,
					label: i18n.baseText("agents.modelSelector.moreModels", { interpolate: { provider: providerItem.label } }),
					children: results.slice(MAX_SEARCH_RESULTS_PER_PROVIDER),
					divided: false,
					data: {
						...providerItem.data,
						badgeLabel: void 0,
						actionPill: void 0
					}
				}];
			});
		});
		function emptyModelsItem(provider) {
			const message = emptyModelsMessage(__props.modelsByProvider[provider]);
			return {
				id: `${provider}::empty`,
				label: i18n.baseText(message.label),
				disabled: true,
				...message.hint ? { data: {
					description: i18n.baseText(message.hint),
					descriptionTooltipTeleported: false
				} } : {}
			};
		}
		function selectCredentialAndResolveDefaultModel(provider, credentialId) {
			ensureLoaded(__props.projectId);
			emit("selectCredential", provider, credentialId);
			pendingDefaultCredential.value = provider === "ollama" ? null : {
				provider,
				credentialId
			};
		}
		function getPendingDefaultModelResolution() {
			const pending = pendingDefaultCredential.value;
			if (!pending) return null;
			const pendingCredentials = {
				...__props.credentials ?? {},
				[pending.provider]: pending.credentialId
			};
			return {
				pending,
				defaultModel: getDefaultModelForPicker(pendingCredentials, pending.provider),
				status: getVerificationStatus(__props.projectId, pending.provider, pending.credentialId)
			};
		}
		function handleDefaultModelResolution(result) {
			if (!result || result.status === "idle" || result.status === "loading") return;
			if (pendingDefaultCredential.value?.provider !== result.pending.provider || pendingDefaultCredential.value.credentialId !== result.pending.credentialId) return;
			pendingDefaultCredential.value = null;
			if (result.status === "resolved" && result.defaultModel) emit("change", {
				provider: result.defaultModel.provider,
				model: result.defaultModel.model
			}, "auto");
		}
		watch(getPendingDefaultModelResolution, handleDefaultModelResolution);
		function openNewCredential(provider, credentialType) {
			if (!__props.disabled && canCreateCredentials.value) uiStore.openNewCredential(credentialType, false, false, createCredentialProjectId.value, void 0, void 0, void 0, {
				hideAskAssistant: true,
				onCredentialCreated: async function selectCreatedCredential(credential) {
					const scopeProjectId = createCredentialProjectId.value;
					try {
						await (scopeProjectId ? credentialsStore.fetchUsableCredentials({
							projectId: scopeProjectId,
							forAgent: true
						}) : credentialsStore.refreshUsableCredentials());
					} catch (error) {
						toast.showError(error, i18n.baseText("agents.builder.credentials.refreshError"));
					}
					selectCredentialAndResolveDefaultModel(provider, credential.id);
				},
				...__props.credentialModalAppendToBody ? { appendToBody: true } : {}
			});
		}
		async function onSelect(id) {
			if (__props.disabled) return;
			const parsed = parseMenuItemId(id);
			if (!parsed || !isAgentModelProvider(parsed.provider)) return;
			const { provider: providerId, action, value } = parsed;
			if (action === "configure") {
				emit("configureCredential", providerId);
				openNewCredential(providerId, value);
				return;
			}
			if (action === "select") {
				selectCredentialAndResolveDefaultModel(providerId, value);
				return;
			}
			if (action === "n8nConnect") {
				selectCredentialAndResolveDefaultModel(providerId, AI_GATEWAY_MANAGED_TAG);
				return;
			}
			if (action === "freeCredits" && providerId === FREE_OPENAI_CREDITS_PROVIDER) {
				if (!canUseFreeOpenAiCredits.value) return;
				const credential = await claimCreditsAndGetCredential("agentBuilderModelSelector", createCredentialProjectId.value);
				if (!credential) return;
				selectCredentialAndResolveDefaultModel(providerId, credential.id);
				return;
			}
			if (action === "model") {
				pendingDefaultCredential.value = null;
				emit("change", {
					provider: providerId,
					model: value
				});
			}
		}
		function openDropdown() {
			if (!__props.disabled) dropdownRef.value?.open();
		}
		function setModelOptionsDisabled(disabled) {}
		__expose({
			open: openDropdown,
			setModelOptionsDisabled
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.root) }, [createVNode(unref(AiModelSelectorDropdown_default), {
				ref_key: "dropdownRef",
				ref: dropdownRef,
				items: filteredMenu.value,
				"is-loading": __props.isLoading || isResolvingDefaultModel.value,
				"selected-label": selectedLabel.value,
				"selected-credential-name": selectedCredentialName.value,
				"credentials-missing": isCredentialsMissing.value,
				"restricted-label": restrictedLabel.value,
				"no-match-label": unref(i18n).baseText("agents.modelSelector.noMatch"),
				disabled: __props.disabled,
				"data-test-id": "agent-model-selector",
				"credential-data-test-id": "agent-model-selector-credential",
				onSearch: unref(handleSearch),
				onSelect,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = (open) => !open && emit("close"))
			}, {
				"trigger-leading": withCtx(({ ui }) => [createVNode(ModelSelectorTriggerIcon_default, {
					"credential-type-name": triggerCredentialTypeName.value,
					class: normalizeClass(ui.class)
				}, null, 8, ["credential-type-name", "class"])]),
				"item-leading": withCtx(({ item, ui }) => [createVNode(ModelSelectorItemLeadingIcon_default, {
					item,
					class: normalizeClass(ui.class)
				}, null, 8, ["item", "class"])]),
				"item-restricted": withCtx(({ item }) => [createVNode(unref(RestrictedMenuItemMarker_default), {
					"telemetry-source": "agent_model_selector",
					kind: "credential",
					"node-type-name": restrictedCredentialsName(item),
					restriction: item.data?.restriction,
					onContactAdmin: (audience) => requestContactAdmin(restrictedCredentialsName(item), audience)
				}, null, 8, [
					"node-type-name",
					"restriction",
					"onContactAdmin"
				])]),
				_: 1
			}, 8, [
				"items",
				"is-loading",
				"selected-label",
				"selected-credential-name",
				"credentials-missing",
				"restricted-label",
				"no-match-label",
				"disabled",
				"onSearch"
			]), createVNode(unref(ContactAdminModal_default), {
				"telemetry-source": "agent_model_selector",
				kind: "credential",
				"type-name": contactAdmin.value?.subject ?? "",
				audience: contactAdmin.value?.audience ?? "instance",
				open: contactAdmin.value !== null,
				"onUpdate:open": _cache[1] || (_cache[1] = (isOpen) => !isOpen && (contactAdmin.value = null))
			}, null, 8, [
				"type-name",
				"audience",
				"open"
			])], 2);
		};
	}
}), [["__cssModules", { "$style": { root: "_root_17li2_1" } }]]);
export { sanitizeModelId as a, parseProvider as i, modelToString as n, useModelCatalog as o, parseModelString as r, useAgentModelCredentials as s, AgentModelSelector_default as t };
