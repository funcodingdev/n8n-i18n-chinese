import { Af as openBlock, Bd as Transition, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { AN as DOMAIN_RESTRICTION_FIELDS, CI as Dialog_default, DC as scrubSecretsInText, LR as N8nBadge_default, QL as N8nInputLabel_default, QR as Input_default, Rn as useCredentialTestInBackground, TI as DialogHeader_default, Ya as useInstanceAiSettingsStore, ZL as N8nLink_default, _I as RadioGroupItem_default, _d as SANDBOX_PROVIDER_LABELS, bI as DialogFooter_default, bz as i18n, cj as INSTANCE_AI_CATALOG_PROVIDERS, dz as N8nIcon_default, fI as Combobox_default, fz as _plugin_vue_export_helper_default, gI as RadioGroup_default, ik as hasCustomModelDefaults, lz as N8nButton_default, sR as Select_default, s_ as useCredentialsStore, sz as N8nText_default, th as provideWorkflowDocumentStore, uD as TIME, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, yR as N8nCallout_default, zP as displayParameter } from "./app-f9PnIkQ4.js";
import { t as CredentialInputs_default } from "./CredentialInputs-DKmQvrlk.js";
import { t as useCredentialForm } from "./useCredentialForm-JZ1Tvr3n.js";
import { t as useCredentialTypesLoad } from "./useCredentialTypesLoad-DkftkKeW.js";
// src/features/ai/instanceAi/composables/useInstanceCredentialTest.ts
init_reactivity_esm_bundler();
var genericError = () => i18n.baseText("instanceAi.workflowSetup.credentialTestFailedTooltip");
function useInstanceCredentialTest() {
	const credentialsStore = useCredentialsStore();
	const { isCredentialTypeTestable } = useCredentialTestInBackground();
	const credentialTestError = ref("");
	const isTestingCredential = ref(false);
	function hasRequiredData(credentials) {
		const data = credentials.data ?? {};
		return (credentialsStore.getCredentialTypeByName(credentials.type)?.properties ?? []).every((property) => {
			if (!property.required || !displayParameter(data, property, null, null)) return true;
			const value = data[property.name];
			return (typeof value === "string" ? value.trim().length > 0 : value !== null && value !== void 0) || property.default !== void 0 && property.default !== "";
		});
	}
	async function runCredentialTest(credentials) {
		const result = await credentialsStore.testCredential(credentials);
		if (result.status === "OK") return true;
		credentialTestError.value = result.message || genericError();
		return false;
	}
	async function testCredential(credentials) {
		credentialTestError.value = "";
		if (!isCredentialTypeTestable(credentials.type)) {
			const isValid = hasRequiredData(credentials);
			if (!isValid) credentialTestError.value = genericError();
			return isValid;
		}
		isTestingCredential.value = true;
		try {
			return await runCredentialTest(credentials);
		} catch {
			credentialTestError.value = genericError();
			return false;
		} finally {
			isTestingCredential.value = false;
		}
	}
	async function testSavedCredential(id, name, type) {
		if (!isCredentialTypeTestable(type)) return true;
		credentialTestError.value = "";
		isTestingCredential.value = true;
		try {
			const credential = await credentialsStore.getCredentialData({ id });
			const credentialData = credential && "data" in credential ? credential.data : void 0;
			if (!credentialData || typeof credentialData === "string") throw new Error();
			const { ownedBy: _ownedBy, sharedWithProjects: _sharedWithProjects, oauthTokenData, ...data } = credentialData;
			if (oauthTokenData) {
				credentialsStore.credentialTestResults.set(id, "success");
				return true;
			}
			return await runCredentialTest({
				id,
				name,
				type,
				data
			});
		} catch {
			credentialsStore.credentialTestResults.set(id, "error");
			credentialTestError.value = genericError();
			return false;
		} finally {
			isTestingCredential.value = false;
		}
	}
	/** Resurfaces a failure recorded for this credential by any prior testSavedCredential run. */
	function restoreStoredError(id) {
		credentialTestError.value = id && credentialsStore.credentialTestResults.get(id) === "error" ? genericError() : "";
	}
	return {
		credentialTestError,
		isTestingCredential,
		testCredential,
		testSavedCredential,
		restoreStoredError
	};
}
// src/features/ai/instanceAi/instanceAiConnection.constants.ts
var INSTANCE_AI_CURATED_MODELS = {
	anthropic: ["claude-opus-5-5", "claude-sonnet-5-5"],
	openai: ["gpt-6.1-sol", "gpt-6-astra"],
	openrouter: [
		"anthropic/claude-opus-5.5",
		"anthropic/claude-sonnet-5.5",
		"openai/gpt-6.1-sol",
		"openai/gpt-6-astra",
		"moonshotai/kimi-k3"
	],
	"aws-bedrock": [],
	"google-vertex": [],
	"azure-openai": [],
	custom: []
};
/** The custom option shows the fields of this credential type, so it has no fields of its own. */
var CUSTOM_MODEL_ENDPOINT_CREDENTIAL_TYPE = "customModelEndpointApi";
/** The fields of the AWS credential types that the Assistant reads. The other fields are for other AWS services. */
var AWS_BEDROCK_CREDENTIAL_FIELDS = [
	"region",
	"accessKeyId",
	"secretAccessKey",
	"temporaryCredentials",
	"sessionToken",
	"useSystemCredentialsForRole",
	"stsAccessKeyId",
	"stsSecretAccessKey",
	"stsSessionToken",
	"roleArn",
	"externalId",
	"roleSessionName",
	"customEndpoints",
	"bedrockRuntimeEndpoint"
];
/** The value of the Vertex `project` field that means "read the project ID field" */
var GOOGLE_VERTEX_CUSTOM_PROJECT = "__custom__";
/** The Microsoft Foundry credential types also have classic Azure OpenAI endpoints, which the Assistant does not use. */
var FOUNDRY_ENDPOINT_TYPE = { endpointType: "foundry" };
/** How the model step shows the fields of a credential type. A type without an entry shows all its fields. */
var MODEL_CREDENTIAL_FORMS = {
	aws: {
		label: "instanceAi.onboarding.model.signIn.awsKeys",
		fields: AWS_BEDROCK_CREDENTIAL_FIELDS,
		requiredFields: ["accessKeyId", "secretAccessKey"]
	},
	awsAssumeRole: {
		label: "instanceAi.onboarding.model.signIn.awsRole",
		fields: AWS_BEDROCK_CREDENTIAL_FIELDS
	},
	googleVertexAiApi: {
		fields: [
			"region",
			"email",
			"privateKey",
			"projectId"
		],
		toFormData: ({ project, ...saved }) => typeof project === "string" && project && project !== GOOGLE_VERTEX_CUSTOM_PROJECT ? {
			...saved,
			projectId: project
		} : saved
	},
	azureOpenAiApi: {
		label: "instanceAi.onboarding.model.apiKey",
		fields: ["foundryEndpoint", "apiKey"],
		fixedValues: FOUNDRY_ENDPOINT_TYPE
	},
	azureEntraCognitiveServicesOAuth2Api: {
		label: "instanceAi.onboarding.model.signIn.entraId",
		fields: [
			"foundryEndpoint",
			"tenantId",
			"clientId",
			"clientSecret"
		],
		fixedValues: FOUNDRY_ENDPOINT_TYPE
	}
};
var INSTANCE_AI_MODEL_PROVIDERS = [
	{
		id: "anthropic",
		credentialTypes: ["anthropicApi"],
		label: "Anthropic",
		placeholder: "sk-ant-…",
		modelHint: "instanceAi.onboarding.model.anthropicHint"
	},
	{
		id: "openai",
		credentialTypes: ["openAiApi"],
		label: "OpenAI",
		placeholder: "sk-…"
	},
	{
		id: "openrouter",
		credentialTypes: ["openRouterApi"],
		label: "OpenRouter",
		placeholder: "sk-or-…"
	},
	{
		id: "aws-bedrock",
		credentialTypes: ["aws", "awsAssumeRole"],
		label: "Amazon Bedrock",
		modelPlaceholder: "eu.anthropic.claude-opus-5-5",
		modelHint: "instanceAi.onboarding.model.bedrockModelHint"
	},
	{
		id: "google-vertex",
		credentialTypes: ["googleVertexAiApi"],
		label: "Google Vertex AI",
		modelPlaceholder: "claude-opus-5-5",
		modelHint: "instanceAi.onboarding.model.vertexModelHint"
	},
	{
		id: "azure-openai",
		credentialTypes: ["azureOpenAiApi", "azureEntraCognitiveServicesOAuth2Api"],
		label: "Microsoft Foundry",
		modelPlaceholder: "claude-opus-5-5",
		modelHint: "instanceAi.onboarding.model.foundryModelHint",
		apiFormatHint: "instanceAi.onboarding.model.apiFormat.foundryHint"
	},
	{
		id: "custom",
		credentialTypes: [CUSTOM_MODEL_ENDPOINT_CREDENTIAL_TYPE],
		label: null,
		modelPlaceholder: "qwen3-coder",
		apiFormatHint: "instanceAi.onboarding.model.apiFormat.hint"
	}
];
/** The model option that saves this credential type. */
function modelProviderForCredentialType(type) {
	return INSTANCE_AI_MODEL_PROVIDERS.find(({ credentialTypes }) => credentialTypes.some((credentialType) => credentialType === type))?.id;
}
var INSTANCE_AI_SANDBOX_PROVIDERS = [{
	id: "n8n-sandbox",
	label: SANDBOX_PROVIDER_LABELS["n8n-sandbox"],
	onboardingLabel: "n8n Sandbox"
}, {
	id: "daytona",
	label: SANDBOX_PROVIDER_LABELS.daytona,
	onboardingLabel: "Daytona"
}];
var INSTANCE_AI_SEARCH_PROVIDERS = [{
	id: "searxng",
	credentialType: "searXngApi",
	label: "SearXNG"
}, {
	id: "brave",
	credentialType: "braveSearchApi",
	label: "Brave Search"
}];
// src/features/ai/instanceAi/instanceAiModelCatalog.ts
function compareModels(a, b) {
	const aReleaseTime = a.releaseDate ? Date.parse(a.releaseDate) : NaN;
	const bReleaseTime = b.releaseDate ? Date.parse(b.releaseDate) : NaN;
	const aHasReleaseDate = !Number.isNaN(aReleaseTime);
	const bHasReleaseDate = !Number.isNaN(bReleaseTime);
	if (aHasReleaseDate && bHasReleaseDate && aReleaseTime !== bReleaseTime) return bReleaseTime - aReleaseTime;
	if (aHasReleaseDate !== bHasReleaseDate) return aHasReleaseDate ? -1 : 1;
	return a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
}
function getOptionsForProviders(providers, catalog, currentModel) {
	const catalogModels = providers.flatMap((provider) => catalog?.[provider] ?? []);
	const catalogById = /* @__PURE__ */ new Map();
	for (const model of catalogModels) if (!catalogById.has(model.id)) catalogById.set(model.id, model);
	const seen = /* @__PURE__ */ new Set();
	const recommended = [];
	for (const [providerIndex, provider] of providers.entries()) for (const [modelIndex, id] of INSTANCE_AI_CURATED_MODELS[provider].entries()) {
		if (seen.has(id)) continue;
		seen.add(id);
		recommended.push({
			id,
			name: catalogById.get(id)?.name ?? id,
			recommended: providerIndex === 0 && modelIndex === 0
		});
	}
	const dynamicModels = catalogModels.filter((model) => {
		if (!model.id || !model.name || seen.has(model.id)) return false;
		seen.add(model.id);
		return true;
	}).map((model) => ({ ...model }));
	const current = currentModel.trim();
	if (current && !seen.has(current)) dynamicModels.push({
		id: current,
		name: current
	});
	const dynamic = dynamicModels.sort(compareModels).map((model) => ({
		id: model.id,
		name: model.name,
		recommended: false
	}));
	return [...recommended, ...dynamic];
}
function getInstanceAiModelOptions(provider, catalog, currentModel) {
	const catalogProvider = INSTANCE_AI_CATALOG_PROVIDERS.find((id) => id === provider);
	if (!catalogProvider) return [];
	return getOptionsForProviders([catalogProvider], catalog, currentModel);
}
function getAllInstanceAiModelOptions(catalog, currentModel) {
	return getOptionsForProviders(INSTANCE_AI_CATALOG_PROVIDERS, catalog, currentModel);
}
// ../../@n8n/utils/src/redaction/sanitize-error-detail.ts
var QUOTED_URL_QUERY = /(["'])(https?:\/\/(?:(?!\1)[^\s?<>])+)(?:\?(?:\\.|(?!\1(?!\w))[^\s<>\\])*)?/gi;
var BARE_URL_QUERY = /(https?:\/\/[^\s?<>]+)(?:\?[^\s<>]*)?/gi;
function sanitizeErrorDetail(message, maxLength) {
	return scrubSecretsInText(message).replace(QUOTED_URL_QUERY, "$1$2").replace(BARE_URL_QUERY, "$1").slice(0, maxLength);
}
// src/features/ai/instanceAi/onboarding/sanitizeFailureDetail.ts
var MAX_DETAIL_LENGTH = 512;
/**
* Client-side mirror of the backend's verification-error sanitizer, for error
* detail that never passed through it (credential-test messages, request
* failures). The rendered callout must be safe to screenshot and share:
* providers can echo API keys in error messages, so scrub known secret
* shapes, drop URL query strings, and cap the length.
*/
function sanitizeFailureDetail(message) {
	return sanitizeErrorDetail(message, MAX_DETAIL_LENGTH);
}
// src/features/ai/instanceAi/onboarding/InstanceAiOnboardingWizard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["data-test-id", "onClick"];
var _hoisted_2 = ["data-test-id"];
var _hoisted_3 = ["data-test-id"];
var _hoisted_4 = ["data-test-id", "onClick"];
var _hoisted_5 = ["data-test-id"];
var _hoisted_6 = ["onClick"];
var _hoisted_7 = ["data-test-id"];
var DAYTONA_API_URL = "https://app.daytona.io/api";
var N8N_SANDBOX_HEADER = "x-api-key";
var STATIC_SECRET_MASK = "••••••••••••";
var SANDBOX_DOCS_URL = "https://docs.n8n.io/deploy/host-n8n/configure-n8n/set-up-n8n-assistant#setup-2-self-host-the-sandbox-manually-advanced";
var SEARCH_DOCS_URL = "https://docs.n8n.io/deploy/host-n8n/configure-n8n/set-up-n8n-assistant#enable-web-search";
var BRAVE_SEARCH_KEYS_URL = "https://api-dashboard.search.brave.com/app/keys";
var ENV_DOCS_URL = "https://docs.n8n.io/deploy/host-n8n/configure-n8n/set-up-n8n-assistant";
var EDITABLE_CONNECTION = "editable";
var InstanceAiOnboardingWizard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "InstanceAiOnboardingWizard",
	props: {
		open: { type: Boolean },
		step: {},
		editMode: { type: Boolean },
		sequence: {},
		modelValue: {},
		sandboxValue: {},
		searchValue: {},
		composeFastPath: { type: Boolean },
		surface: { default: "onboarding" },
		allowUnchanged: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"update:open",
		"advance",
		"back",
		"edit",
		"completed"
	],
	setup(__props, { emit: __emit }) {
		const SUCCESS_PAUSE_MS = TIME.SECOND * 1.5;
		const DEFAULT_MODEL_PROVIDER = INSTANCE_AI_MODEL_PROVIDERS[0];
		const DEFAULT_MODEL_NAME = INSTANCE_AI_CURATED_MODELS[DEFAULT_MODEL_PROVIDER.id][0] ?? "";
		const VERIFICATION_FAILURE_COPY = {
			unauthorized: "instanceAi.onboarding.verification.unauthorized",
			forbidden: "instanceAi.onboarding.verification.forbidden",
			timeout: "instanceAi.onboarding.verification.timeout",
			rate_limited: "instanceAi.onboarding.verification.rate_limited",
			quota_exceeded: "instanceAi.onboarding.verification.quota_exceeded",
			unreachable: "instanceAi.onboarding.verification.unreachable",
			invalid_response: "instanceAi.onboarding.verification.invalid_response",
			provider_error: "instanceAi.onboarding.verification.provider_error"
		};
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const store = useInstanceAiSettingsStore();
		const credentialsStore = useCredentialsStore();
		const credentialTypesLoad = useCredentialTypesLoad();
		provideWorkflowDocumentStore();
		const { credentialTestError, testSavedCredential } = useInstanceCredentialTest();
		const busy = ref(false);
		const failure = ref(null);
		const failureDetail = ref(null);
		const success = ref(null);
		const modelProvider = ref("anthropic");
		const chosenCredentialType = ref("");
		const modelApiKey = ref("");
		const modelName = ref(DEFAULT_MODEL_NAME);
		const modelApiFormat = ref("auto");
		const sandboxProvider = ref(null);
		const sandboxServiceUrl = ref("");
		const sandboxApiKey = ref("");
		const daytonaApiKey = ref("");
		const searchProvider = ref(null);
		const searchInput = ref("");
		const selectedExistingCredentialId = ref("");
		const hydratedModelProvider = ref(null);
		const baseline = ref("");
		let hydrationGeneration = 0;
		const modelConfig = computed(() => INSTANCE_AI_MODEL_PROVIDERS.find(({ id }) => id === modelProvider.value) ?? DEFAULT_MODEL_PROVIDER);
		const inlineCredentialType = computed(() => {
			const { placeholder, credentialTypes } = modelConfig.value;
			if (placeholder !== void 0) return void 0;
			return credentialTypes.find((type) => type === chosenCredentialType.value) ?? credentialTypes[0];
		});
		const inlineCredential = useCredentialForm({
			mode: "new",
			activeId: inlineCredentialType
		});
		const inlineCredentialForm = computed(() => inlineCredentialType.value ? MODEL_CREDENTIAL_FORMS[inlineCredentialType.value] : void 0);
		const modelConnectionLocked = computed(() => store.settings?.envManaged?.model?.provider === true);
		const inlineCredentialFields = computed(() => {
			const { fields, requiredFields = [] } = inlineCredentialForm.value ?? {};
			return inlineCredential.credentialProperties.value.flatMap((field) => {
				if (!(fields ? fields.includes(field.name) : !DOMAIN_RESTRICTION_FIELDS.some(({ name }) => name === field.name))) return [];
				return requiredFields.includes(field.name) ? [{
					...field,
					required: true
				}] : [field];
			});
		});
		const inlineCredentialFilled = computed(() => {
			const data = inlineCredential.credentialData.value;
			const requiredFields = inlineCredentialForm.value?.requiredFields ?? [];
			return inlineCredentialFields.value.length > 0 && inlineCredential.requiredPropertiesFilled.value && requiredFields.every((name) => Boolean(data[name]));
		});
		const inlineCredentialEditable = computed(() => inlineCredentialType.value !== void 0 && !modelConnectionLocked.value && !selectedExistingCredentialId.value);
		const signInItems = computed(() => modelConfig.value.credentialTypes.map((type) => {
			const label = MODEL_CREDENTIAL_FORMS[type]?.label;
			return {
				value: type,
				label: label ? i18n.baseText(label) : type
			};
		}));
		const modelNameLocked = computed(() => store.settings?.envManaged?.model?.model === true);
		const modelApiFormatLocked = computed(() => store.settings?.envManaged?.model?.apiFormat === true);
		const showModelApiFormat = computed(() => modelConfig.value.apiFormatHint !== void 0 && !modelConnectionLocked.value && !selectedExistingCredentialId.value && !hasCustomModelDefaults(modelName.value));
		const chosenModelApiFormat = computed(() => showModelApiFormat.value && !modelApiFormatLocked.value ? modelApiFormat.value : "auto");
		const modelApiFormatItems = computed(() => [
			{
				value: "auto",
				label: i18n.baseText("instanceAi.onboarding.model.apiFormat.auto")
			},
			{
				value: "responses",
				label: i18n.baseText("instanceAi.onboarding.model.apiFormat.responses")
			},
			{
				value: "chat",
				label: i18n.baseText("instanceAi.onboarding.model.apiFormat.chat")
			}
		]);
		const modelHint = computed(() => {
			const key = modelConfig.value.modelHint;
			return key ? i18n.baseText(key) : void 0;
		});
		const modelOptions = computed(() => modelConnectionLocked.value ? getAllInstanceAiModelOptions(store.modelCatalog, modelName.value) : getInstanceAiModelOptions(modelProvider.value, store.modelCatalog, modelName.value));
		const sandboxEnvManaged = computed(() => store.settings?.sandboxEnvConfigured === true);
		const searchEnvManaged = computed(() => store.settings?.searchEnvConfigured === true);
		const readOnly = computed(() => !store.canManageInstanceCredentials);
		const isProxyDaytonaSelection = computed(() => props.step === "sandbox" && store.isProxyEnabled && sandboxProvider.value === "daytona" && !selectedExistingCredentialId.value);
		function assignedCredentialId() {
			if (props.step === "model") return store.settings?.modelCredentialId ?? null;
			if (props.step === "sandbox") return store.settings?.sandboxProvider === "daytona" ? store.settings?.daytonaCredentialId ?? null : store.settings?.n8nSandboxCredentialId ?? null;
			if (props.step === "search") return store.settings?.searchCredentialId ?? null;
			return null;
		}
		function credentialProviderLabel(credential) {
			if (credential.type === "daytonaApi") return SANDBOX_PROVIDER_LABELS.daytona;
			if (credential.type === "httpHeaderAuth") return SANDBOX_PROVIDER_LABELS["n8n-sandbox"];
			return credentialsStore.getCredentialTypeByName(credential.type)?.displayName ?? credential.type;
		}
		const allCompatibleCredentials = computed(() => {
			if (props.step === "done") return [];
			const credentials = props.step === "model" ? store.instanceModelCredentials : store.serviceCredentials;
			const allowedTypes = new Set(props.step === "model" ? INSTANCE_AI_MODEL_PROVIDERS.flatMap(({ credentialTypes }) => credentialTypes) : props.step === "sandbox" ? ["daytonaApi", "httpHeaderAuth"] : INSTANCE_AI_SEARCH_PROVIDERS.map(({ credentialType }) => credentialType));
			return credentials.filter((credential) => allowedTypes.has(credential.type));
		});
		const compatibleCredentials = computed(() => {
			const assignedId = assignedCredentialId();
			return allCompatibleCredentials.value.filter((credential) => readOnly.value || credential.id !== assignedId);
		});
		const selectedExistingCredential = computed(() => compatibleCredentials.value.find(({ id }) => id === selectedExistingCredentialId.value));
		const editableConnectionLabel = computed(() => assignedCredentialId() ? i18n.baseText("instanceAi.onboarding.existingConnection.current") : i18n.baseText("instanceAi.onboarding.existingConnection.new"));
		const environmentManaged = computed(() => {
			if (props.step === "model") return modelConnectionLocked.value;
			if (props.step === "sandbox") return sandboxEnvManaged.value;
			if (props.step === "search") return searchEnvManaged.value;
			return false;
		});
		const showExistingCredentialSelect = computed(() => props.surface === "settings" && !modelConnectionLocked.value && !environmentManaged.value && allCompatibleCredentials.value.length > 1);
		function formSnapshot() {
			return JSON.stringify({
				modelProvider: modelProvider.value,
				inlineCredentialType: inlineCredentialType.value,
				modelApiKey: modelApiKey.value,
				inlineCredential: inlineCredential.credentialData.value,
				modelName: modelName.value,
				modelApiFormat: modelApiFormat.value,
				sandboxProvider: sandboxProvider.value,
				sandboxServiceUrl: sandboxServiceUrl.value,
				sandboxApiKey: sandboxApiKey.value,
				daytonaApiKey: daytonaApiKey.value,
				searchProvider: searchProvider.value,
				searchValue: searchInput.value,
				selectedExistingCredentialId: selectedExistingCredentialId.value
			});
		}
		const changed = computed(() => formSnapshot() !== baseline.value);
		const stepReady = computed(() => {
			if (props.step === "done") return true;
			if (props.step === "model") {
				if (modelConnectionLocked.value) return modelNameLocked.value || modelName.value.trim().length > 0;
				if (selectedExistingCredentialId.value) return modelName.value.trim().length > 0;
				return Boolean(modelName.value.trim() && (inlineCredentialType.value ? inlineCredentialFilled.value : modelApiKey.value.trim()));
			}
			if (props.step === "sandbox") {
				if (sandboxEnvManaged.value) return true;
				if (selectedExistingCredentialId.value) return sandboxProvider.value === "n8n-sandbox" ? Boolean(sandboxServiceUrl.value.trim()) : true;
				if (isProxyDaytonaSelection.value) return true;
				if (sandboxProvider.value === "daytona") return Boolean(daytonaApiKey.value.trim());
				if (sandboxProvider.value === "n8n-sandbox") return Boolean(sandboxServiceUrl.value.trim() && sandboxApiKey.value.trim());
				return false;
			}
			if (searchEnvManaged.value) return true;
			if (selectedExistingCredentialId.value) return true;
			if (searchProvider.value === "disabled") return true;
			return Boolean(searchProvider.value && searchInput.value.trim());
		});
		const primaryDisabled = computed(() => busy.value || !stepReady.value || props.editMode && environmentManaged.value && (props.step !== "model" || modelNameLocked.value) || props.editMode && !props.allowUnchanged && !changed.value);
		const canGoBack = computed(() => {
			if (props.editMode) return false;
			return props.sequence.indexOf(props.step) > 0 && props.step !== "done";
		});
		const visibleSetupSteps = computed(() => props.sequence.filter((step) => step !== "done"));
		const primaryLabel = computed(() => {
			if (busy.value) return i18n.baseText("instanceAi.onboarding.wizard.testing");
			if (props.step === "done") return i18n.baseText("instanceAi.onboarding.wizard.startUsing");
			if (props.editMode) return i18n.baseText("generic.save");
			return i18n.baseText("instanceAi.onboarding.wizard.continue");
		});
		const settingsTestPrefix = computed(() => props.step === "done" ? "n8n-agent" : `n8n-agent-${props.step}`);
		const dialogTestId = computed(() => props.surface === "settings" ? `${settingsTestPrefix.value}-dialog` : "assistant-setup-wizard");
		const primaryTestId = computed(() => props.surface === "settings" ? `${settingsTestPrefix.value}-dialog-save` : "wizard-primary");
		const cancelTestId = computed(() => props.surface === "settings" ? `${settingsTestPrefix.value}-dialog-cancel` : "wizard-cancel");
		const backTestId = computed(() => props.surface === "settings" ? `${settingsTestPrefix.value}-dialog-back` : "wizard-back");
		const progressTestId = computed(() => props.surface === "settings" ? `${settingsTestPrefix.value}-dialog-step` : "wizard-progress");
		const existingCredentialTestId = computed(() => props.surface === "settings" ? `${settingsTestPrefix.value}-existing-credential-select` : "assistant-existing-credential");
		function readString(data, field) {
			if (typeof data !== "object" || data === null) return "";
			const value = Reflect.get(data, field);
			return typeof value === "string" ? value : "";
		}
		async function credentialData(id) {
			if (!id) return void 0;
			try {
				const credential = await credentialsStore.getCredentialData({ id });
				if (!credential || typeof credential.data !== "object") return void 0;
				return credential.data;
			} catch {
				return;
			}
		}
		function applyExistingCredential(credential) {
			selectedExistingCredentialId.value = credential.id;
			if (props.step === "model") {
				modelProvider.value = modelProviderForCredentialType(credential.type) ?? "openai";
				modelName.value = (credential.id === assignedCredentialId() ? store.settings?.modelName : null) || INSTANCE_AI_CURATED_MODELS[modelProvider.value][0] || "";
			} else if (props.step === "sandbox") sandboxProvider.value = credential.type === "daytonaApi" ? "daytona" : "n8n-sandbox";
			else if (props.step === "search") searchProvider.value = credential.type === "braveSearchApi" ? "brave" : "searxng";
		}
		async function selectExistingCredential(value) {
			const credential = compatibleCredentials.value.find(({ id }) => id === value);
			if (credential) {
				applyExistingCredential(credential);
				return;
			}
			selectedExistingCredentialId.value = "";
			const generation = ++hydrationGeneration;
			if (props.step === "model") await hydrateModel(generation);
			if (props.step === "sandbox") await hydrateSandbox(generation);
			if (props.step === "search") await hydrateSearch(generation);
		}
		/** Fills the credential fields with the saved values, and each other field with its default. */
		function setInlineCredential(saved = {}) {
			const fields = new Set(inlineCredential.mergedProperties.value.map(({ name }) => name));
			const values = inlineCredentialForm.value?.toFormData?.(saved) ?? saved;
			inlineCredential.credentialData.value = {
				...Object.fromEntries(Object.entries(values).filter(([name, value]) => fields.has(name) && value !== "__n8n_EMPTY_VALUE_7b1af746-3729-4c60-9b9b-e08eb29e58da")),
				...inlineCredentialForm.value?.fixedValues
			};
			inlineCredential.setCredentialPropertyDefaults();
		}
		watch(inlineCredential.credentialType, () => inlineCredential.setCredentialPropertyDefaults());
		async function hydrateModel(generation, rememberProvider = true) {
			if (rememberProvider) hydratedModelProvider.value = null;
			selectedExistingCredentialId.value = "";
			modelProvider.value = "anthropic";
			chosenCredentialType.value = "";
			modelApiKey.value = "";
			setInlineCredential();
			modelName.value = store.settings?.modelName || DEFAULT_MODEL_NAME;
			modelApiFormat.value = store.settings?.modelApiFormat ?? "auto";
			if (modelConnectionLocked.value) {
				if (modelNameLocked.value) modelName.value = "";
				return;
			}
			const assigned = store.instanceModelCredentials.find(({ id }) => id === store.settings?.modelCredentialId);
			if (!assigned) return;
			if (readOnly.value) {
				applyExistingCredential(assigned);
				if (rememberProvider) hydratedModelProvider.value = modelProvider.value;
				return;
			}
			const [data] = await Promise.all([credentialData(assigned.id), credentialTypesLoad.whenSettled()]);
			if (generation !== hydrationGeneration) return;
			const url = readString(data, "url");
			modelProvider.value = modelProviderForCredentialType(assigned.type) ?? "openai";
			if (inlineCredentialType.value) {
				chosenCredentialType.value = assigned.type;
				setInlineCredential(data);
			} else if (assigned.type === "openAiApi" && url) {
				const apiKey = readString(data, "apiKey");
				const hasKey = apiKey !== "" && apiKey !== "__n8n_EMPTY_VALUE_7b1af746-3729-4c60-9b9b-e08eb29e58da";
				modelProvider.value = "custom";
				setInlineCredential({
					url,
					authentication: hasKey ? "bearer" : "none"
				});
			} else modelApiKey.value = readString(data, "apiKey");
			if (rememberProvider) hydratedModelProvider.value = modelProvider.value;
		}
		async function hydrateSandbox(generation) {
			selectedExistingCredentialId.value = "";
			sandboxProvider.value = null;
			sandboxServiceUrl.value = store.settings?.n8nSandboxServiceUrl ?? "";
			sandboxApiKey.value = "";
			daytonaApiKey.value = "";
			if (sandboxEnvManaged.value) return;
			const isDaytona = store.settings?.sandboxProvider === "daytona";
			const credentialId = isDaytona ? store.settings?.daytonaCredentialId : store.settings?.n8nSandboxCredentialId;
			if (!credentialId) return;
			sandboxProvider.value = isDaytona ? "daytona" : "n8n-sandbox";
			const assigned = store.serviceCredentials.find(({ id }) => id === credentialId);
			if (readOnly.value && assigned) {
				applyExistingCredential(assigned);
				return;
			}
			const data = await credentialData(credentialId);
			if (generation !== hydrationGeneration) return;
			if (isDaytona) daytonaApiKey.value = readString(data, "apiKey");
			else sandboxApiKey.value = readString(data, "value");
		}
		async function hydrateSearch(generation) {
			selectedExistingCredentialId.value = "";
			searchProvider.value = store.settings?.searchDisabled ? "disabled" : null;
			searchInput.value = "";
			if (searchEnvManaged.value) return;
			const assigned = store.serviceCredentials.find(({ id }) => id === store.settings?.searchCredentialId);
			if (!assigned) return;
			if (readOnly.value) {
				applyExistingCredential(assigned);
				return;
			}
			const data = await credentialData(assigned.id);
			if (generation !== hydrationGeneration) return;
			searchProvider.value = assigned.type === "braveSearchApi" ? "brave" : "searxng";
			searchInput.value = readString(data, assigned.type === "braveSearchApi" ? "apiKey" : "apiUrl");
		}
		async function hydrate() {
			const generation = ++hydrationGeneration;
			failure.value = null;
			failureDetail.value = null;
			success.value = null;
			if (props.step === "model") await hydrateModel(generation);
			if (props.step === "sandbox") await hydrateSandbox(generation);
			if (props.step === "search") await hydrateSearch(generation);
			if (generation !== hydrationGeneration) return;
			await nextTick();
			baseline.value = formSnapshot();
		}
		watch(() => [props.open, props.step], async ([open]) => {
			if (!open) return;
			await hydrate();
			if (props.step === "model" && !inlineCredentialType.value) store.loadModelCatalog();
		}, { immediate: true });
		watch([
			modelProvider,
			inlineCredentialType,
			modelApiKey,
			() => JSON.stringify(inlineCredential.credentialData.value),
			modelName,
			modelApiFormat,
			sandboxProvider,
			sandboxServiceUrl,
			sandboxApiKey,
			daytonaApiKey,
			searchProvider,
			searchInput,
			selectedExistingCredentialId
		], () => {
			failure.value = null;
			failureDetail.value = null;
			success.value = null;
			credentialTestError.value = "";
		});
		async function selectModelProvider(provider) {
			const next = INSTANCE_AI_MODEL_PROVIDERS.find(({ id }) => id === provider);
			if (!next) return;
			if (store.instanceModelCredentials.find(({ id }) => id === store.settings?.modelCredentialId) && hydratedModelProvider.value === next.id) {
				await hydrateModel(++hydrationGeneration, false);
				return;
			}
			selectedExistingCredentialId.value = "";
			modelProvider.value = next.id;
			chosenCredentialType.value = "";
			modelApiKey.value = "";
			setInlineCredential();
			modelName.value = INSTANCE_AI_CURATED_MODELS[next.id][0] ?? "";
			modelApiFormat.value = "auto";
			if (!inlineCredentialType.value) store.loadModelCatalog();
		}
		function selectSignIn(value) {
			const next = modelConfig.value.credentialTypes.find((type) => type === value);
			if (!next || next === inlineCredentialType.value) return;
			const current = inlineCredential.credentialData.value;
			chosenCredentialType.value = next;
			setInlineCredential(current);
		}
		function selectModelApiFormat(format) {
			const next = modelApiFormatItems.value.find(({ value }) => value === format);
			if (next) modelApiFormat.value = next.value;
		}
		/**
		* Stages the API format when it changed. Another credential or provider starts
		* on automatic. The assigned credential keeps its format, and the control shows
		* again when the dialog opens for it.
		*/
		function stageModelApiFormat() {
			if (modelApiFormatLocked.value) return;
			if (selectedExistingCredentialId.value === store.settings?.modelCredentialId) return;
			if (chosenModelApiFormat.value !== (store.settings?.modelApiFormat ?? "auto")) store.setField("modelApiFormat", chosenModelApiFormat.value);
		}
		function selectSandboxProvider(provider) {
			const next = INSTANCE_AI_SANDBOX_PROVIDERS.find(({ id }) => id === provider);
			if (next) {
				selectedExistingCredentialId.value = "";
				sandboxProvider.value = next.id;
			}
		}
		function selectSearchProvider(provider) {
			selectedExistingCredentialId.value = "";
			if (provider === "disabled") {
				searchProvider.value = provider;
				return;
			}
			const next = INSTANCE_AI_SEARCH_PROVIDERS.find(({ id }) => id === provider);
			if (next) searchProvider.value = next.id;
		}
		function modelConnection() {
			const type = inlineCredentialType.value;
			if (type) {
				const values = inlineCredential.credentialData.value;
				if (!inlineCredentialForm.value?.fields) return {
					type,
					data: values
				};
				const data = Object.fromEntries(inlineCredentialFields.value.flatMap(({ name }) => name in values ? [[name, values[name]]] : []));
				return {
					type,
					data: {
						...inlineCredentialForm.value.fixedValues,
						...data
					}
				};
			}
			const data = {};
			if (modelApiKey.value.trim()) data.apiKey = modelApiKey.value.trim();
			return {
				type: modelConfig.value.credentialTypes[0],
				data
			};
		}
		function sandboxConnection() {
			if (sandboxProvider.value === "daytona") return {
				type: "daytonaApi",
				data: {
					apiUrl: DAYTONA_API_URL,
					apiKey: daytonaApiKey.value.trim()
				}
			};
			if (sandboxProvider.value === "n8n-sandbox") return {
				type: "httpHeaderAuth",
				data: {
					name: N8N_SANDBOX_HEADER,
					value: sandboxApiKey.value.trim()
				}
			};
		}
		function searchConnection() {
			const provider = INSTANCE_AI_SEARCH_PROVIDERS.find(({ id }) => id === searchProvider.value);
			if (!provider) return void 0;
			return {
				type: provider.credentialType,
				data: { [provider.id === "brave" ? "apiKey" : "apiUrl"]: searchInput.value.trim() }
			};
		}
		async function saveVerifiedModel() {
			if (modelConnectionLocked.value) {
				if (!modelNameLocked.value) store.setField("modelName", modelName.value.trim());
			} else {
				store.setField("modelConnection", modelConnection());
				store.setField("modelName", modelName.value.trim());
				stageModelApiFormat();
			}
			if (sandboxEnvManaged.value && store.settings?.sandboxEnabled !== true) store.setField("sandboxEnabled", true);
			const saved = await store.save(false);
			if (saved) await store.refreshInstanceModelCredentials();
			return saved;
		}
		async function saveVerifiedSandbox(connection) {
			store.setField("sandboxConnection", connection);
			store.setField("sandboxProvider", sandboxProvider.value ?? void 0);
			store.setField("sandboxEnabled", true);
			if (sandboxProvider.value === "n8n-sandbox") store.setField("n8nSandboxServiceUrl", sandboxServiceUrl.value.trim());
			const saved = await store.save(false);
			if (saved) await store.refreshCredentials();
			return saved;
		}
		async function saveSearchDecision(connection) {
			if (searchProvider.value === "disabled") store.setField("searchDisabled", true);
			else if (connection) {
				store.setField("searchConnection", connection);
				store.setField("searchDisabled", false);
			}
			const saved = await store.save(false);
			if (saved) await store.refreshCredentials();
			return saved;
		}
		async function saveExistingCredential() {
			const credential = selectedExistingCredential.value;
			if (!credential) return false;
			if (props.step === "model") {
				store.setField("modelCredentialId", credential.id);
				store.setField("modelName", modelName.value.trim());
				stageModelApiFormat();
			} else if (props.step === "sandbox") {
				const provider = credential.type === "daytonaApi" ? "daytona" : "n8n-sandbox";
				store.setField("daytonaCredentialId", provider === "daytona" ? credential.id : null);
				store.setField("n8nSandboxCredentialId", provider === "n8n-sandbox" ? credential.id : null);
				store.setField("sandboxProvider", provider);
				store.setField("sandboxEnabled", true);
				if (provider === "n8n-sandbox") store.setField("n8nSandboxServiceUrl", sandboxServiceUrl.value.trim());
			} else if (props.step === "search") {
				store.setField("searchCredentialId", credential.id);
				store.setField("searchDisabled", false);
			}
			if (!await store.save(false)) return false;
			if (props.step === "model") await store.refreshInstanceModelCredentials();
			else await store.refreshCredentials();
			return true;
		}
		async function verifyExistingCredential() {
			const credential = selectedExistingCredential.value;
			if (!credential) return {
				ok: false,
				failure: "provider_error"
			};
			return await testSavedCredential(credential.id, credential.name, credential.type) ? { ok: true } : {
				ok: false,
				failure: "provider_error",
				error: credentialTestError.value ? sanitizeFailureDetail(credentialTestError.value) : void 0
			};
		}
		async function runVerification() {
			if (props.step === "model" && selectedExistingCredentialId.value) return await store.verifyModel({
				credentialId: selectedExistingCredentialId.value,
				modelName: modelName.value.trim()
			});
			if (selectedExistingCredentialId.value) return await verifyExistingCredential();
			if (props.step === "model") return await store.verifyModel({
				...modelConnectionLocked.value ? {} : { connection: modelConnection() },
				modelName: modelName.value.trim(),
				...chosenModelApiFormat.value !== "auto" ? { modelApiFormat: chosenModelApiFormat.value } : {}
			});
			if (props.step === "sandbox") {
				if (sandboxEnvManaged.value) return await store.verifySandbox({ provider: store.settings?.sandboxProvider });
				if (isProxyDaytonaSelection.value) return { ok: true };
				const connection = sandboxConnection();
				if (!connection || !sandboxProvider.value) return null;
				return await store.verifySandbox({
					provider: sandboxProvider.value,
					connection,
					...sandboxProvider.value === "n8n-sandbox" ? { serviceUrl: sandboxServiceUrl.value.trim() } : {}
				});
			}
			if (props.step === "search") {
				if (searchEnvManaged.value || searchProvider.value === "disabled") return { ok: true };
				const connection = searchConnection();
				return connection ? await store.verifySearch({ connection }) : null;
			}
			return { ok: true };
		}
		async function handlePrimary() {
			if (props.step === "done") {
				emit("completed");
				return;
			}
			busy.value = true;
			failure.value = null;
			failureDetail.value = null;
			success.value = null;
			try {
				const result = await runVerification();
				if (!result?.ok) {
					failure.value = result?.failure ?? "provider_error";
					failureDetail.value = result?.ok === false ? result.error ?? null : null;
					return;
				}
				let saved = true;
				if (selectedExistingCredentialId.value) saved = await saveExistingCredential();
				else if (props.step === "model") saved = await saveVerifiedModel();
				else if (props.step === "sandbox") {
					if (sandboxEnvManaged.value) {
						store.setField("sandboxEnabled", true);
						saved = await store.save(false);
					} else if (isProxyDaytonaSelection.value) {
						store.setField("sandboxProvider", "daytona");
						saved = await store.save(false);
					} else {
						const connection = sandboxConnection();
						saved = connection ? await saveVerifiedSandbox(connection) : false;
					}
				} else if (props.step === "search" && !searchEnvManaged.value) saved = await saveSearchDecision(searchConnection());
				if (saved) {
					success.value = result;
					if (props.surface === "onboarding") {
						await nextTick();
						await new Promise((resolve) => window.setTimeout(resolve, SUCCESS_PAUSE_MS));
					}
					emit("advance");
				}
			} catch (error) {
				failure.value = "provider_error";
				failureDetail.value = error instanceof Error && error.message ? sanitizeFailureDetail(error.message) : null;
			} finally {
				busy.value = false;
			}
		}
		function handleOpenChange(value) {
			if (!value && busy.value) return;
			emit("update:open", value);
		}
		function focusDialogInsteadOfFirstField(event) {
			event.preventDefault();
			if (event.target instanceof HTMLElement) event.target.focus();
		}
		const failureKey = computed(() => VERIFICATION_FAILURE_COPY[failure.value ?? "provider_error"]);
		const successMessage = computed(() => {
			if (!success.value) return "";
			if (props.step === "model") return i18n.baseText("instanceAi.onboarding.model.success", { interpolate: { latency: String(success.value.latencyMs ?? 0) } });
			if (props.step === "sandbox") return i18n.baseText("instanceAi.onboarding.sandbox.success", { interpolate: { seconds: ((success.value.startupMs ?? 0) / 1e3).toFixed(1) } });
			return i18n.baseText("instanceAi.onboarding.search.success", { interpolate: { count: String(success.value.resultCount ?? 0) } });
		});
		const modelProviderLabel = (provider) => provider.label ?? i18n.baseText("instanceAi.onboarding.model.customProvider");
		const existingCredentialLabel = (credential) => `${credential.name} · ${credentialProviderLabel(credential)}`;
		/** The new select rejects an empty string. This value means "edit this connection". */
		const existingCredentialItems = computed(() => {
			const items = compatibleCredentials.value.map((credential) => ({
				value: credential.id,
				label: existingCredentialLabel(credential)
			}));
			if (!readOnly.value) items.unshift({
				value: EDITABLE_CONNECTION,
				label: editableConnectionLabel.value
			});
			return items;
		});
		const existingCredentialValue = computed(() => {
			if (selectedExistingCredentialId.value) return selectedExistingCredentialId.value;
			if (readOnly.value) return void 0;
			return EDITABLE_CONNECTION;
		});
		function onExistingCredentialSelect(value) {
			if (typeof value !== "string") return;
			selectExistingCredential(value === EDITABLE_CONNECTION ? "" : value);
		}
		const modelProviderItems = computed(() => INSTANCE_AI_MODEL_PROVIDERS.map((provider) => ({
			value: provider.id,
			label: modelProviderLabel(provider)
		})));
		function onModelProviderSelect(value) {
			if (typeof value !== "string") return;
			selectModelProvider(value);
		}
		const modelNameItems = computed(() => modelOptions.value.map((model) => ({
			value: model.id,
			label: model.recommended ? `${model.name} · ${i18n.baseText("instanceAi.onboarding.recommended")}` : model.name
		})));
		function onModelNameSelect(value) {
			if (typeof value !== "string") return;
			modelName.value = value;
		}
		const stepTitle = computed(() => {
			if (props.step === "model") return i18n.baseText("instanceAi.onboarding.model.title");
			if (props.step === "sandbox") return i18n.baseText("instanceAi.onboarding.sandbox.title");
			if (props.step === "search") return i18n.baseText("instanceAi.onboarding.search.title");
			return "";
		});
		const stepLede = computed(() => {
			if (props.step === "model") return i18n.baseText("instanceAi.onboarding.model.lede");
			if (props.step === "sandbox") return i18n.baseText("instanceAi.onboarding.sandbox.lede");
			if (props.step === "search") return i18n.baseText("instanceAi.onboarding.search.lede");
			return "";
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: __props.step === "done" && __props.composeFastPath ? "small" : "large",
				"show-close-button": !busy.value && __props.step !== "done",
				"aria-label": unref(i18n).baseText("instanceAi.onboarding.wizard.ariaLabel"),
				"data-test-id": dialogTestId.value,
				"close-on-overlay-click": false,
				"onUpdate:open": handleOpenChange,
				onOpenAutoFocus: focusDialogInsteadOfFirstField
			}, {
				default: withCtx(() => [
					stepTitle.value ? (openBlock(), createBlock(unref(DialogHeader_default), { key: 0 }, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(stepTitle.value), 1)]),
							_: 1
						}), stepLede.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p",
							class: normalizeClass(_ctx.$style.description)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(stepLede.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)], 2)]),
						_: 1
					})) : createCommentVNode("", true),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [
							__props.step === "model" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
								modelConnectionLocked.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "warning"
								}, {
									default: withCtx(() => [
										createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.title")), 1),
										createTextVNode(" " + toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.description")) + " ", 1),
										createVNode(unref(N8nLink_default), {
											to: ENV_DOCS_URL,
											size: "small",
											"new-window": ""
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.docs")), 1)]),
											_: 1
										})
									]),
									_: 1
								})) : createCommentVNode("", true),
								showExistingCredentialSelect.value ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
									key: 1,
									class: normalizeClass(_ctx.$style.compactLabel),
									label: unref(i18n).baseText("instanceAi.onboarding.existingConnection.label"),
									"input-name": "assistant-existing-model-credential"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										id: "assistant-existing-model-credential",
										"model-value": existingCredentialValue.value,
										items: existingCredentialItems.value,
										size: "large",
										"data-test-id": existingCredentialTestId.value,
										"onUpdate:modelValue": onExistingCredentialSelect
									}, null, 8, [
										"model-value",
										"items",
										"data-test-id"
									])]),
									_: 1
								}, 8, ["class", "label"])) : createCommentVNode("", true),
								createBaseVNode("div", { class: normalizeClass(_ctx.$style.fields) }, [
									createVNode(unref(N8nInputLabel_default), {
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.model.provider"),
										"input-name": "assistant-model-provider"
									}, {
										default: withCtx(() => [modelConnectionLocked.value || readOnly.value || selectedExistingCredentialId.value ? (openBlock(), createBlock(unref(Input_default), {
											key: 0,
											id: "assistant-model-provider",
											"model-value": selectedExistingCredential.value ? credentialProviderLabel(selectedExistingCredential.value) : STATIC_SECRET_MASK,
											disabled: "",
											"data-test-id": __props.surface === "settings" ? "n8n-agent-model-provider-input" : void 0
										}, null, 8, ["model-value", "data-test-id"])) : (openBlock(), createBlock(unref(Select_default), {
											key: 1,
											id: "assistant-model-provider",
											"model-value": modelProvider.value,
											items: modelProviderItems.value,
											size: "large",
											"data-test-id": __props.surface === "settings" ? "n8n-agent-model-provider-select" : "assistant-model-provider",
											"onUpdate:modelValue": onModelProviderSelect
										}, null, 8, [
											"model-value",
											"items",
											"data-test-id"
										]))]),
										_: 1
									}, 8, ["class", "label"]),
									inlineCredentialEditable.value && signInItems.value.length > 1 ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
										key: 0,
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.model.signIn.label"),
										"input-name": "assistant-model-sign-in"
									}, {
										default: withCtx(() => [createVNode(unref(Select_default), {
											id: "assistant-model-sign-in",
											"model-value": inlineCredentialType.value,
											items: signInItems.value,
											size: "large",
											"aria-label": unref(i18n).baseText("instanceAi.onboarding.model.signIn.label"),
											"data-test-id": "assistant-model-sign-in",
											"onUpdate:modelValue": selectSignIn
										}, null, 8, [
											"model-value",
											"items",
											"aria-label"
										])]),
										_: 1
									}, 8, ["class", "label"])) : createCommentVNode("", true),
									inlineCredentialEditable.value && inlineCredentialType.value ? (openBlock(), createBlock(CredentialInputs_default, {
										key: 1,
										class: normalizeClass([_ctx.$style.inlineCredentialFields, "ph-no-capture"]),
										"documentation-url": "",
										"data-test-id": "assistant-model-credential-fields",
										"credential-type": inlineCredentialType.value,
										"credential-properties": inlineCredentialFields.value,
										"credential-data": unref(inlineCredential).credentialData.value,
										onUpdate: unref(inlineCredential).onDataChange
									}, null, 8, [
										"class",
										"credential-type",
										"credential-properties",
										"credential-data",
										"onUpdate"
									])) : modelConfig.value.placeholder !== void 0 || modelProvider.value === "custom" ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
										key: 2,
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.model.apiKey"),
										"input-name": "assistant-model-api-key"
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											id: "assistant-model-api-key",
											modelValue: modelApiKey.value,
											"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelApiKey.value = $event),
											class: "ph-no-capture",
											type: "password",
											autocomplete: "off",
											spellcheck: false,
											disabled: modelConnectionLocked.value || readOnly.value || Boolean(selectedExistingCredentialId.value),
											placeholder: modelConnectionLocked.value || readOnly.value || selectedExistingCredentialId.value ? STATIC_SECRET_MASK : modelConfig.value.placeholder,
											"data-test-id": __props.surface === "settings" ? "n8n-agent-model-api-key-input" : "assistant-model-api-key"
										}, null, 8, [
											"modelValue",
											"disabled",
											"placeholder",
											"data-test-id"
										])]),
										_: 1
									}, 8, ["class", "label"])) : createCommentVNode("", true),
									createVNode(unref(N8nInputLabel_default), {
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.model.model"),
										"input-name": "assistant-model-name"
									}, {
										default: withCtx(() => [modelOptions.value.length && !modelNameLocked.value ? (openBlock(), createBlock(unref(Combobox_default), {
											key: 0,
											id: "assistant-model-name",
											"model-value": modelName.value,
											items: modelNameItems.value,
											size: "large",
											disabled: readOnly.value,
											"data-test-id": __props.surface === "settings" ? "n8n-agent-model-name-input" : "assistant-model-name",
											"onUpdate:modelValue": onModelNameSelect
										}, null, 8, [
											"model-value",
											"items",
											"disabled",
											"data-test-id"
										])) : (openBlock(), createBlock(unref(Input_default), {
											key: 1,
											id: "assistant-model-name",
											modelValue: modelName.value,
											"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => modelName.value = $event),
											class: "ph-no-capture",
											disabled: modelNameLocked.value || readOnly.value,
											placeholder: modelNameLocked.value ? STATIC_SECRET_MASK : modelConfig.value.modelPlaceholder,
											spellcheck: false,
											"data-test-id": __props.surface === "settings" ? "n8n-agent-model-name-input" : "assistant-model-name"
										}, null, 8, [
											"modelValue",
											"disabled",
											"placeholder",
											"data-test-id"
										]))]),
										_: 1
									}, 8, ["class", "label"]),
									modelHint.value && !modelNameLocked.value ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 3,
										step: "xs",
										color: "text-light",
										class: normalizeClass(_ctx.$style.fieldHint)
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(modelHint.value), 1)]),
										_: 1
									}, 8, ["class"])) : createCommentVNode("", true),
									showModelApiFormat.value ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
										key: 4,
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.model.apiFormat.label"),
										"input-name": "assistant-model-api-format"
									}, {
										default: withCtx(() => [modelApiFormatLocked.value ? (openBlock(), createBlock(unref(Input_default), {
											key: 0,
											id: "assistant-model-api-format",
											"model-value": STATIC_SECRET_MASK,
											disabled: "",
											"data-test-id": "assistant-model-api-format"
										})) : (openBlock(), createBlock(unref(Select_default), {
											key: 1,
											id: "assistant-model-api-format",
											"model-value": modelApiFormat.value,
											items: modelApiFormatItems.value,
											size: "large",
											"aria-label": unref(i18n).baseText("instanceAi.onboarding.model.apiFormat.label"),
											"data-test-id": "assistant-model-api-format",
											"onUpdate:modelValue": selectModelApiFormat
										}, null, 8, [
											"model-value",
											"items",
											"aria-label"
										]))]),
										_: 1
									}, 8, ["class", "label"])) : createCommentVNode("", true),
									showModelApiFormat.value && !modelApiFormatLocked.value ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 5,
										step: "xs",
										color: "text-light",
										class: normalizeClass(_ctx.$style.fieldHint)
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(modelConfig.value.apiFormatHint ? unref(i18n).baseText(modelConfig.value.apiFormatHint) : ""), 1)]),
										_: 1
									}, 8, ["class"])) : createCommentVNode("", true)
								], 2),
								inlineCredentialEditable.value && modelProvider.value === "custom" ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 2,
									theme: "warning",
									icon: "triangle-alert"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.model.weakModelWarning")), 1)]),
									_: 1
								})) : createCommentVNode("", true)
							], 64)) : __props.step === "sandbox" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
								sandboxEnvManaged.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "warning"
								}, {
									default: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.title")), 1), createTextVNode(" " + toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.description")), 1)]),
									_: 1
								})) : createCommentVNode("", true),
								showExistingCredentialSelect.value ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
									key: 1,
									class: normalizeClass(_ctx.$style.compactLabel),
									label: unref(i18n).baseText("instanceAi.onboarding.existingConnection.label"),
									"input-name": "assistant-existing-sandbox-credential"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										id: "assistant-existing-sandbox-credential",
										"model-value": existingCredentialValue.value,
										items: existingCredentialItems.value,
										size: "large",
										"data-test-id": existingCredentialTestId.value,
										"onUpdate:modelValue": onExistingCredentialSelect
									}, null, 8, [
										"model-value",
										"items",
										"data-test-id"
									])]),
									_: 1
								}, 8, ["class", "label"])) : createCommentVNode("", true),
								!sandboxEnvManaged.value && !readOnly.value && !selectedExistingCredentialId.value ? (openBlock(), createBlock(unref(RadioGroup_default), {
									key: 2,
									"model-value": sandboxProvider.value ?? void 0,
									orientation: "vertical",
									class: normalizeClass(_ctx.$style.joinedCards),
									"data-test-id": __props.surface === "settings" ? "n8n-agent-sandbox-provider-select" : void 0,
									"onUpdate:modelValue": selectSandboxProvider
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(INSTANCE_AI_SANDBOX_PROVIDERS), (provider) => {
										return openBlock(), createElementBlock("div", {
											key: provider.id,
											class: normalizeClass(_ctx.$style.optionCard),
											"data-test-id": `assistant-sandbox-${provider.id}`,
											onClick: ($event) => selectSandboxProvider(provider.id)
										}, [createVNode(unref(RadioGroupItem_default), {
											id: `assistant-sandbox-radio-${provider.id}`,
											value: provider.id,
											"aria-label": provider.onboardingLabel,
											class: normalizeClass(_ctx.$style.optionControl)
										}, null, 8, [
											"id",
											"value",
											"aria-label",
											"class"
										]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.optionCopy) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.optionTitle) }, [createVNode(unref(N8nText_default), {
											bold: "",
											step: "sm"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(provider.onboardingLabel), 1)]),
											_: 2
										}, 1024), createVNode(unref(N8nBadge_default), {
											variant: provider.id === "n8n-sandbox" ? "secondary" : "outline",
											class: normalizeClass(_ctx.$style.optionBadge)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(provider.id === "n8n-sandbox" ? unref(i18n).baseText("instanceAi.onboarding.sandbox.freeRecommended") : unref(i18n).baseText("instanceAi.onboarding.sandbox.paid")), 1)]),
											_: 2
										}, 1032, ["variant", "class"])], 2), createVNode(unref(N8nText_default), {
											color: "text-base",
											step: "sm",
											class: normalizeClass(_ctx.$style.optionDescription)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(provider.id === "n8n-sandbox" ? unref(i18n).baseText("instanceAi.onboarding.sandbox.n8nDescription") : unref(i18n).baseText("instanceAi.onboarding.sandbox.daytonaDescription")), 1)]),
											_: 2
										}, 1032, ["class"])], 2)], 10, _hoisted_1);
									}), 128))]),
									_: 1
								}, 8, [
									"model-value",
									"class",
									"data-test-id"
								])) : createCommentVNode("", true),
								!sandboxEnvManaged.value && sandboxProvider.value === "n8n-sandbox" ? (openBlock(), createElementBlock("div", {
									key: 3,
									class: normalizeClass(_ctx.$style.fields),
									"data-test-id": __props.surface === "settings" ? "n8n-agent-sandbox-connection-fields" : void 0
								}, [
									createVNode(unref(N8nText_default), { step: "xs" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.sandbox.installDescription")) + " ", 1), createVNode(unref(N8nLink_default), {
											to: SANDBOX_DOCS_URL,
											"new-window": ""
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.sandbox.installLink")), 1)]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(unref(N8nInputLabel_default), {
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.sandbox.serviceUrl"),
										"input-name": "assistant-sandbox-url"
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											id: "assistant-sandbox-url",
											modelValue: sandboxServiceUrl.value,
											"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => sandboxServiceUrl.value = $event),
											class: "ph-no-capture",
											type: "text",
											autocomplete: "off",
											spellcheck: false,
											disabled: readOnly.value,
											placeholder: "http://sandbox.internal:3200",
											"data-test-id": "assistant-sandbox-url"
										}, null, 8, ["modelValue", "disabled"])]),
										_: 1
									}, 8, ["class", "label"]),
									!selectedExistingCredentialId.value ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
										key: 0,
										class: normalizeClass(_ctx.$style.compactLabel),
										label: unref(i18n).baseText("instanceAi.onboarding.sandbox.apiKey"),
										"input-name": "assistant-sandbox-api-key"
									}, {
										default: withCtx(() => [createVNode(unref(Input_default), {
											id: "assistant-sandbox-api-key",
											modelValue: sandboxApiKey.value,
											"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => sandboxApiKey.value = $event),
											class: "ph-no-capture",
											type: "password",
											autocomplete: "off",
											spellcheck: false,
											placeholder: unref(i18n).baseText("instanceAi.onboarding.sandbox.apiKeyPlaceholder"),
											"data-test-id": __props.surface === "settings" ? "n8n-agent-sandbox-api-key-input" : "assistant-sandbox-api-key"
										}, null, 8, [
											"modelValue",
											"placeholder",
											"data-test-id"
										])]),
										_: 1
									}, 8, ["class", "label"])) : createCommentVNode("", true)
								], 10, _hoisted_2)) : !sandboxEnvManaged.value && sandboxProvider.value === "daytona" && !selectedExistingCredentialId.value && !isProxyDaytonaSelection.value ? (openBlock(), createElementBlock("div", {
									key: 4,
									class: normalizeClass(_ctx.$style.fields),
									"data-test-id": __props.surface === "settings" ? "n8n-agent-sandbox-connection-fields" : void 0
								}, [createVNode(unref(N8nInputLabel_default), {
									class: normalizeClass(_ctx.$style.compactLabel),
									label: unref(i18n).baseText("instanceAi.onboarding.sandbox.apiKey"),
									"input-name": "assistant-daytona-api-key"
								}, {
									default: withCtx(() => [createVNode(unref(Input_default), {
										id: "assistant-daytona-api-key",
										modelValue: daytonaApiKey.value,
										"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => daytonaApiKey.value = $event),
										class: "ph-no-capture",
										type: "password",
										autocomplete: "off",
										spellcheck: false,
										placeholder: "dtn_…",
										"data-test-id": "assistant-daytona-api-key"
									}, null, 8, ["modelValue"])]),
									_: 1
								}, 8, ["class", "label"]), createVNode(unref(N8nText_default), {
									step: "xs",
									color: "text-light"
								}, {
									default: withCtx(() => [
										createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.sandbox.daytonaKey")) + " ", 1),
										createVNode(unref(N8nLink_default), {
											to: "https://app.daytona.io",
											"new-window": ""
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.sandbox.daytonaDashboard")), 1)]),
											_: 1
										}),
										_cache[8] || (_cache[8] = createTextVNode(". ", -1))
									]),
									_: 1
								})], 10, _hoisted_3)) : createCommentVNode("", true)
							], 64)) : __props.step === "search" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
								searchEnvManaged.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "warning"
								}, {
									default: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.title")), 1), createTextVNode(" " + toDisplayString(unref(i18n).baseText("instanceAi.onboarding.env.description")), 1)]),
									_: 1
								})) : createCommentVNode("", true),
								showExistingCredentialSelect.value ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
									key: 1,
									class: normalizeClass(_ctx.$style.compactLabel),
									label: unref(i18n).baseText("instanceAi.onboarding.existingConnection.label"),
									"input-name": "assistant-existing-search-credential"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										id: "assistant-existing-search-credential",
										"model-value": existingCredentialValue.value,
										items: existingCredentialItems.value,
										size: "large",
										"data-test-id": existingCredentialTestId.value,
										"onUpdate:modelValue": onExistingCredentialSelect
									}, null, 8, [
										"model-value",
										"items",
										"data-test-id"
									])]),
									_: 1
								}, 8, ["class", "label"])) : createCommentVNode("", true),
								!searchEnvManaged.value && !readOnly.value && !selectedExistingCredentialId.value ? (openBlock(), createBlock(unref(RadioGroup_default), {
									key: 2,
									"model-value": searchProvider.value ?? void 0,
									orientation: "vertical",
									class: normalizeClass(_ctx.$style.joinedCards),
									"data-test-id": __props.surface === "settings" ? "n8n-agent-search-provider-select" : void 0,
									"onUpdate:modelValue": selectSearchProvider
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList([...unref(INSTANCE_AI_SEARCH_PROVIDERS), {
										id: "disabled",
										label: unref(i18n).baseText("instanceAi.onboarding.search.disable")
									}], (provider) => {
										return openBlock(), createElementBlock("div", {
											key: provider.id,
											class: normalizeClass(_ctx.$style.optionCard),
											"data-test-id": `assistant-search-${provider.id}`,
											onClick: ($event) => selectSearchProvider(provider.id)
										}, [createVNode(unref(RadioGroupItem_default), {
											id: `assistant-search-radio-${provider.id}`,
											value: provider.id,
											"aria-label": provider.label,
											class: normalizeClass(_ctx.$style.optionControl)
										}, null, 8, [
											"id",
											"value",
											"aria-label",
											"class"
										]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.optionCopy) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.optionTitle) }, [createVNode(unref(N8nText_default), {
											bold: "",
											step: "sm"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(provider.label), 1)]),
											_: 2
										}, 1024), provider.id === "searxng" ? (openBlock(), createBlock(unref(N8nBadge_default), {
											key: 0,
											variant: "secondary",
											class: normalizeClass(_ctx.$style.optionBadge)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.free")), 1)]),
											_: 1
										}, 8, ["class"])) : createCommentVNode("", true)], 2), createVNode(unref(N8nText_default), {
											color: "text-base",
											step: "sm",
											class: normalizeClass(_ctx.$style.optionDescription)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(provider.id === "searxng" ? unref(i18n).baseText("instanceAi.onboarding.search.searxngDescription") : provider.id === "brave" ? unref(i18n).baseText("instanceAi.onboarding.search.braveDescription") : unref(i18n).baseText("instanceAi.onboarding.search.disabledDescription")), 1)]),
											_: 2
										}, 1032, ["class"])], 2)], 10, _hoisted_4);
									}), 128))]),
									_: 1
								}, 8, [
									"model-value",
									"class",
									"data-test-id"
								])) : createCommentVNode("", true),
								!searchEnvManaged.value && !selectedExistingCredentialId.value && searchProvider.value && searchProvider.value !== "disabled" ? (openBlock(), createElementBlock("div", {
									key: 3,
									class: normalizeClass(_ctx.$style.fields),
									"data-test-id": __props.surface === "settings" ? "n8n-agent-search-connection-fields" : void 0
								}, [searchProvider.value === "searxng" ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									step: "xs"
								}, {
									default: withCtx(() => [
										createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.installDescription")) + " ", 1),
										createVNode(unref(N8nLink_default), {
											to: SEARCH_DOCS_URL,
											"new-window": ""
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.installLink")), 1)]),
											_: 1
										}),
										createTextVNode(", " + toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.searxngInstallSuffix")), 1)
									]),
									_: 1
								})) : (openBlock(), createBlock(unref(N8nText_default), {
									key: 1,
									step: "xs"
								}, {
									default: withCtx(() => [
										createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.braveKeyDescription")) + " ", 1),
										createVNode(unref(N8nLink_default), {
											to: BRAVE_SEARCH_KEYS_URL,
											"new-window": ""
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.braveKeyLink")), 1)]),
											_: 1
										}),
										createTextVNode(", " + toDisplayString(unref(i18n).baseText("instanceAi.onboarding.search.braveKeySuffix")), 1)
									]),
									_: 1
								})), createVNode(unref(N8nInputLabel_default), {
									class: normalizeClass(_ctx.$style.compactLabel),
									label: searchProvider.value === "brave" ? unref(i18n).baseText("instanceAi.onboarding.search.apiKey") : unref(i18n).baseText("instanceAi.onboarding.search.instanceUrl"),
									"input-name": "assistant-search-value"
								}, {
									default: withCtx(() => [createVNode(unref(Input_default), {
										id: "assistant-search-value",
										modelValue: searchInput.value,
										"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => searchInput.value = $event),
										class: "ph-no-capture",
										type: searchProvider.value === "brave" ? "password" : "text",
										autocomplete: "off",
										spellcheck: false,
										placeholder: searchProvider.value === "brave" ? "BSA…" : "http://searxng.internal:8080",
										"data-test-id": "assistant-search-value"
									}, null, 8, [
										"modelValue",
										"type",
										"placeholder"
									])]),
									_: 1
								}, 8, ["class", "label"])], 10, _hoisted_5)) : createCommentVNode("", true)
							], 64)) : (openBlock(), createElementBlock("div", {
								key: 3,
								class: normalizeClass(_ctx.$style.done)
							}, [
								createVNode(unref(N8nIcon_default), {
									icon: "circle-check",
									size: 32,
									class: normalizeClass(_ctx.$style.successIcon)
								}, null, 8, ["class"]),
								createVNode(unref(DialogTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.done.title")), 1)]),
									_: 1
								}),
								!__props.composeFastPath ? (openBlock(), createElementBlock("div", {
									key: 0,
									class: normalizeClass(_ctx.$style.summary)
								}, [(openBlock(true), createElementBlock(Fragment, null, renderList([
									{
										id: "model",
										label: unref(i18n).baseText("instanceAi.onboarding.model.label"),
										description: unref(i18n).baseText("instanceAi.onboarding.model.description"),
										value: __props.modelValue
									},
									{
										id: "sandbox",
										label: unref(i18n).baseText("instanceAi.onboarding.sandbox.label"),
										description: unref(i18n).baseText("instanceAi.onboarding.sandbox.description"),
										value: __props.sandboxValue
									},
									{
										id: "search",
										label: unref(i18n).baseText("instanceAi.onboarding.search.label"),
										description: unref(i18n).baseText("instanceAi.onboarding.search.description"),
										value: props.searchValue
									}
								], (item) => {
									return openBlock(), createElementBlock("button", {
										key: item.id,
										type: "button",
										class: normalizeClass(_ctx.$style.summaryRow),
										onClick: ($event) => emit("edit", item.id)
									}, [
										createBaseVNode("span", { class: normalizeClass(_ctx.$style.summaryCopy) }, [createVNode(unref(N8nText_default), { bold: "" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
											_: 2
										}, 1024), createVNode(unref(N8nText_default), {
											step: "xs",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.description), 1)]),
											_: 2
										}, 1024)], 2),
										createVNode(unref(N8nText_default), {
											step: "xs",
											color: "text-light",
											class: normalizeClass(_ctx.$style.mono)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.value), 1)]),
											_: 2
										}, 1032, ["class"]),
										createVNode(unref(N8nIcon_default), {
											icon: "chevron-right",
											size: "small",
											color: "text-light"
										})
									], 10, _hoisted_6);
								}), 128))], 2)) : createCommentVNode("", true),
								createVNode(unref(N8nText_default), {
									size: "small",
									color: "text-light",
									align: "center"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.onboarding.done.footnote")), 1)]),
									_: 1
								}),
								__props.composeFastPath ? (openBlock(), createBlock(unref(N8nButton_default), {
									key: 1,
									variant: "solid",
									label: primaryLabel.value,
									"data-test-id": "wizard-primary",
									class: normalizeClass(_ctx.$style.inlineDoneAction),
									onClick: handlePrimary
								}, null, 8, ["label", "class"])) : createCommentVNode("", true)
							], 2)),
							createVNode(Transition, { name: "onboarding-callout" }, {
								default: withCtx(() => [success.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "success",
									icon: "circle-check",
									"data-test-id": "assistant-verification-success"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(successMessage.value), 1)]),
									_: 1
								})) : createCommentVNode("", true)]),
								_: 1
							}),
							createVNode(Transition, { name: "onboarding-callout" }, {
								default: withCtx(() => [failure.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "danger",
									icon: "circle-x",
									"data-test-id": __props.surface === "settings" ? `${settingsTestPrefix.value}-credential-test-error` : "assistant-verification-error"
								}, {
									default: withCtx(() => [createBaseVNode("div", null, [createTextVNode(toDisplayString(unref(i18n).baseText(failureKey.value)) + " ", 1), failureDetail.value ? (openBlock(), createElementBlock("div", {
										key: 0,
										class: normalizeClass(_ctx.$style.failureDetail),
										"data-test-id": "assistant-verification-error-details"
									}, toDisplayString(unref(i18n).baseText("instanceAi.onboarding.verification.errorDetails", { interpolate: { details: failureDetail.value } })), 3)) : createCommentVNode("", true)])]),
									_: 1
								}, 8, ["data-test-id"])) : createCommentVNode("", true)]),
								_: 1
							})
						], 2)]),
						_: 1
					}),
					!(__props.step === "done" && __props.composeFastPath) ? (openBlock(), createBlock(unref(DialogFooter_default), {
						key: 1,
						class: normalizeClass([_ctx.$style.footer, __props.editMode && _ctx.$style.editFooter])
					}, {
						default: withCtx(() => [
							__props.editMode ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 0,
								variant: "outline",
								size: "medium",
								label: unref(i18n).baseText("generic.cancel"),
								disabled: busy.value,
								"data-test-id": cancelTestId.value,
								onClick: _cache[6] || (_cache[6] = ($event) => handleOpenChange(false))
							}, null, 8, [
								"label",
								"disabled",
								"data-test-id"
							])) : createCommentVNode("", true),
							canGoBack.value ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 1,
								variant: "outline",
								size: "medium",
								label: unref(i18n).baseText("generic.back"),
								disabled: busy.value,
								"data-test-id": backTestId.value,
								onClick: _cache[7] || (_cache[7] = ($event) => emit("back"))
							}, null, 8, [
								"label",
								"disabled",
								"data-test-id"
							])) : createCommentVNode("", true),
							__props.step !== "done" && !__props.editMode && visibleSetupSteps.value.length > 1 ? (openBlock(), createElementBlock("div", {
								key: 2,
								class: normalizeClass(_ctx.$style.dots),
								"data-test-id": progressTestId.value,
								"aria-hidden": "true"
							}, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleSetupSteps.value, (setupStep) => {
								return openBlock(), createElementBlock("span", {
									key: setupStep,
									class: normalizeClass([_ctx.$style.dot, setupStep === __props.step && _ctx.$style.activeDot])
								}, null, 2);
							}), 128))], 10, _hoisted_7)) : createCommentVNode("", true),
							createVNode(unref(N8nButton_default), {
								variant: "solid",
								size: "medium",
								label: primaryLabel.value,
								loading: busy.value,
								disabled: primaryDisabled.value,
								"data-test-id": primaryTestId.value,
								onClick: handlePrimary
							}, null, 8, [
								"label",
								"loading",
								"disabled",
								"data-test-id"
							])
						]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, [
				"open",
				"size",
				"show-close-button",
				"aria-label",
				"data-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_hcrrf_1",
	heading: "_heading_hcrrf_8",
	description: "_description_hcrrf_16",
	fields: "_fields_hcrrf_21",
	inlineCredentialFields: "_inlineCredentialFields_hcrrf_28",
	compactLabel: "_compactLabel_hcrrf_37",
	fieldHint: "_fieldHint_hcrrf_41",
	joinedCards: "_joinedCards_hcrrf_45",
	optionCard: "_optionCard_hcrrf_62",
	optionControl: "_optionControl_hcrrf_101",
	optionCopy: "_optionCopy_hcrrf_105",
	optionTitle: "_optionTitle_hcrrf_113",
	optionBadge: "_optionBadge_hcrrf_119",
	optionDescription: "_optionDescription_hcrrf_124",
	done: "_done_hcrrf_128",
	successIcon: "_successIcon_hcrrf_135",
	inlineDoneAction: "_inlineDoneAction_hcrrf_139",
	summary: "_summary_hcrrf_143",
	summaryRow: "_summaryRow_hcrrf_151",
	summaryCopy: "_summaryCopy_hcrrf_175",
	mono: "_mono_hcrrf_182",
	footer: "_footer_hcrrf_186",
	editFooter: "_editFooter_hcrrf_198",
	failureDetail: "_failureDetail_hcrrf_206",
	dots: "_dots_hcrrf_211",
	dot: "_dot_hcrrf_211",
	activeDot: "_activeDot_hcrrf_227"
} }]]);
export { useInstanceCredentialTest as i, INSTANCE_AI_SEARCH_PROVIDERS as n, modelProviderForCredentialType as r, InstanceAiOnboardingWizard_default as t };
