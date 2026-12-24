import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Qf as init_reactivity_esm_bundler, Wf as watch, Yi as require_isEqual, _f as init_runtime_core_esm_bundler, ia as require_get, nf as computed, op as ref, pp as toValue } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, Bf as hasManagedOAuthApp, Ev as getNodeCredentialForSelectedAuthType, I_ as setParameterValue, MD as useSettingsStore, ND as useRootStore, Nv as probeCredential, Tv as getNodeAuthOptions, UM as getResourcePermissions, Y_ as useProjectsStore, _F as deepCopy, dh as useNodeTypesStore, hF as isExpression, lm as useNodeHelpers, nF as mergeNodeProperties, s_ as useCredentialsStore, u_ as isTestableExpression, xz as useI18n, zf as hasAutomaticOAuthApp } from "./app-f9PnIkQ4.js";
import { a as extractTemplateMarkers, d as parseTemplatedAuthField, l as parsePlaceholderDefs, o as isValidTemplateShape, r as composeCredentialNameWithUser, u as parsePlaceholderValues } from "./templatedAuth.utils-BjMHdWHn.js";
// src/features/credentials/composables/useCredentialForm.ts
var import_get = /* @__PURE__ */ __toESM(require_get(), 1);
var import_isEqual = /* @__PURE__ */ __toESM(require_isEqual(), 1);
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var MANAGED_CREDENTIAL_HIDDEN_PROPERTIES = /* @__PURE__ */ new Set([
	"scope",
	"customScopes",
	"enabledScopes",
	"customScopesNotice"
]);
/**
* Controller for a credential form: resolves the credential type + its visible
* properties, holds the editable data, and drives save / test. Host-agnostic —
* the credential edit modal and inline surfaces (Instance AI) both drive
* `CredentialConfig` from this. OAuth authorization stays with the host (it owns
* the popup lifecycle via `useCredentialOAuth`); this only exposes the state and
* persistence it needs.
*/
function useCredentialForm(options) {
	const credentialsStore = useCredentialsStore();
	const projectsStore = useProjectsStore();
	const nodeTypesStore = useNodeTypesStore();
	const settingsStore = useSettingsStore();
	const usersStore = useUsersStore();
	const rootStore = useRootStore();
	const nodeHelpers = useNodeHelpers();
	const i18n = useI18n();
	const credentialData = ref({});
	const credentialName = ref("");
	const credentialId = ref("");
	const currentCredential = ref(null);
	/** Set when the host switches auth type; overrides `activeId` as the type source. */
	const selectedCredential = ref("");
	const authError = ref("");
	const testedSuccessfully = ref(false);
	const isRetesting = ref(false);
	const isSaving = ref(false);
	const isTesting = ref(false);
	const showValidationWarning = ref(false);
	const isResolvable = ref(false);
	const connectedByMe = ref(false);
	/** The provider account my own connection authenticates as, when the provider tells us. */
	const connectedAccountIdentifier = ref(void 0);
	const useCustomOAuth = ref(false);
	const activeNodeType = computed(() => {
		const node = toValue(options.contextNode);
		return node ? nodeTypesStore.getNodeType(node.type, node.typeVersion) : null;
	});
	const homeProject = computed(() => {
		const destination = toValue(options.destination);
		if (destination?.kind === "resolved") return destination.project;
		if (destination?.kind === "pending") return projectsStore.myProjects.find((project) => project.id === destination.id);
		const overrideProjectId = toValue(options.projectId);
		if (overrideProjectId) {
			const override = projectsStore.myProjects.find((p) => p.id === overrideProjectId);
			if (override) return override;
		}
		const { currentProject, personalProject } = projectsStore;
		return currentProject ?? personalProject ?? void 0;
	});
	const selectedCredentialType = computed(() => {
		if (toValue(options.mode) !== "new") return null;
		if (selectedCredential.value !== "") return credentialsStore.getCredentialTypeByName(selectedCredential.value) ?? null;
		if (toValue(options.showAuthSelector)) {
			const activeId = toValue(options.activeId);
			if (activeId) {
				const nodeCredential = activeNodeType.value?.credentials?.find((c) => c.name === activeId);
				if (nodeCredential) return nodeCredential;
			}
			const nodeAuthOptions = getNodeAuthOptions(activeNodeType.value);
			if (nodeAuthOptions.length > 0 && activeNodeType.value?.credentials) return getNodeCredentialForSelectedAuthType(activeNodeType.value, nodeAuthOptions[0].value);
			return activeNodeType.value?.credentials?.[0] ?? null;
		}
		return null;
	});
	const credentialTypeName = computed(() => {
		if (toValue(options.mode) === "edit") {
			if (selectedCredential.value) return selectedCredential.value;
			return currentCredential.value?.type ?? null;
		}
		if (selectedCredentialType.value) return selectedCredentialType.value.name;
		return toValue(options.activeId) ?? null;
	});
	const credentialType = computed(() => {
		if (!credentialTypeName.value) return null;
		const type = credentialsStore.getCredentialTypeByName(credentialTypeName.value);
		if (!type) return null;
		return {
			...type,
			properties: getCredentialProperties(credentialTypeName.value)
		};
	});
	const mergedProperties = computed(() => credentialType.value?.properties ?? []);
	const parentTypes = computed(() => credentialTypeName.value ? getParentTypes(credentialTypeName.value) : []);
	const isOAuthType = computed(() => !!credentialTypeName.value && ((credentialTypeName.value === "oAuth2Api" || parentTypes.value.includes("oAuth2Api")) && (credentialData.value.grantType === "authorizationCode" || credentialData.value.grantType === "pkce") || credentialTypeName.value === "oAuth1Api" || parentTypes.value.includes("oAuth1Api")));
	const managedOAuthAvailable = computed(() => {
		if (credentialTypeName.value && hasManagedOAuthCredentials(credentialTypeName.value)) return true;
		return activeNodeType.value?.credentials?.some((type) => hasManagedOAuthCredentials(type.name)) ?? false;
	});
	const isManagedOAuthMode = computed(() => isOAuthType.value && managedOAuthAvailable.value && !useCustomOAuth.value);
	const isAutomaticOAuthType = computed(() => hasAutomaticOAuthApp(credentialType.value ?? void 0));
	const isOAuthConnected = computed(() => {
		if (!isOAuthType.value) return false;
		if (isResolvable.value) return connectedByMe.value;
		return !!credentialData.value.oauthTokenData;
	});
	const canUseCustomOAuth = computed(() => isOAuthType.value && managedOAuthAvailable.value);
	const isEditingManagedCredential = computed(() => {
		const activeId = toValue(options.activeId);
		if (!activeId) return false;
		return credentialsStore.getCredentialById(activeId)?.isManaged ?? false;
	});
	const isNewCredential = computed(() => toValue(options.mode) === "new" && !credentialId.value);
	watch(credentialType, (newType) => {
		if (toValue(options.mode) === "new" && newType?.__skipManagedCreation) useCustomOAuth.value = true;
	}, { immediate: true });
	/** Automatic types store the selected mode, because the backend reads it. */
	function storeSelectedOAuthMode() {
		if (!isAutomaticOAuthType.value) return;
		const useDynamicClientRegistration = !useCustomOAuth.value;
		if (credentialData.value.useDynamicClientRegistration === useDynamicClientRegistration) return;
		credentialData.value = {
			...credentialData.value,
			useDynamicClientRegistration
		};
	}
	const oauthModeInputs = () => [
		isAutomaticOAuthType.value,
		useCustomOAuth.value,
		credentialData.value.useDynamicClientRegistration
	];
	watch(oauthModeInputs, storeSelectedOAuthMode, { immediate: true });
	const credentialProperties = computed(() => {
		const type = credentialType.value;
		if (!type) return [];
		const properties = type.properties.filter((propertyData) => {
			if (!displayCredentialParameter(propertyData)) return false;
			return useCustomOAuth.value || !type.__overwrittenProperties?.includes(propertyData.name);
		});
		if (properties.every((p) => p.type === "notice")) return [];
		return properties;
	});
	const requiredPropertiesFilled = computed(() => {
		if (credentialTypeName.value === "httpTemplatedCustomAuth") {
			const template = parseTemplatedAuthField(credentialData.value.template, {});
			if (!isValidTemplateShape(template)) return false;
			const markers = extractTemplateMarkers(template);
			const values = parsePlaceholderValues(credentialData.value.placeholderValues);
			const optionalMarkers = new Set(parsePlaceholderDefs(credentialData.value.placeholderDefs).filter((def) => def.optional === true).map((def) => def.name));
			if (markers.some((marker) => !optionalMarkers.has(marker) && !values[marker])) return false;
		}
		for (const property of credentialProperties.value) {
			if (property.required !== true) continue;
			const value = credentialData.value[property.name];
			if (property.type === "string" && !value) return false;
			if (property.type === "number") {
				const containsExpression = typeof value === "string" && value.startsWith("=");
				if (typeof value !== "number" && !containsExpression) return false;
			}
			if (property.type === "json" && value) {
				const jsonValue = String(value);
				if (!isExpression(jsonValue) && jsonValue !== "__n8n_EMPTY_VALUE_7b1af746-3729-4c60-9b9b-e08eb29e58da") try {
					JSON.parse(jsonValue);
				} catch {
					return false;
				}
			}
		}
		return true;
	});
	const isTemplatedAuthProbeable = computed(() => credentialTypeName.value === "httpTemplatedCustomAuth" && typeof credentialData.value.testUrl === "string" && /^https?:\/\//i.test(credentialData.value.testUrl));
	const isCredentialTestable = computed(() => {
		if (isOAuthType.value || !requiredPropertiesFilled.value) return false;
		if (isTemplatedAuthProbeable.value) return true;
		if (credentialProperties.value.some((prop) => {
			const value = credentialData.value[prop.name];
			return typeof value === "string" && isExpression(value) && !isTestableExpression(value);
		})) return false;
		if (!credentialTypeName.value) return false;
		return credentialsStore.isCredentialTypeTestable(credentialTypeName.value);
	});
	const credentialPermissions = computed(() => {
		const permissions = getResourcePermissions(currentCredential.value?.scopes ?? homeProject.value?.scopes).credential;
		const destination = toValue(options.destination);
		if (destination?.kind === "pending" && toValue(options.mode) === "new" && !credentialId.value && !currentCredential.value && !homeProject.value) return {
			...permissions,
			create: destination.permissions.create
		};
		return permissions;
	});
	function getParentTypes(name) {
		const type = credentialsStore.getCredentialTypeByName(name);
		if (type?.extends === void 0) return [];
		const types = [];
		for (const typeName of type.extends) types.push(typeName, ...getParentTypes(typeName));
		return types;
	}
	function getCredentialProperties(name) {
		const credentialTypeData = credentialsStore.getCredentialTypeByName(name);
		if (!credentialTypeData) return [];
		if (credentialTypeData.extends === void 0) return credentialTypeData.properties;
		const combined = [];
		for (const parentName of credentialTypeData.extends) mergeNodeProperties(combined, getCredentialProperties(parentName));
		mergeNodeProperties(combined, credentialTypeData.properties);
		return combined;
	}
	function displayCredentialParameter(parameter) {
		if (parameter.type === "hidden") return false;
		const isManagedCredential = isEditingManagedCredential.value || isManagedOAuthMode.value;
		if (MANAGED_CREDENTIAL_HIDDEN_PROPERTIES.has(parameter.name) && isManagedCredential && !credentialType.value?.__showManagedOAuthScopes) return false;
		const deployment = settingsStore.isCloudDeployment ? "cloud" : "hosted";
		if (parameter.displayOptions?.showOnDeployment && parameter.displayOptions.showOnDeployment !== deployment) return false;
		if (parameter.displayOptions?.hideOnCloud && settingsStore.isCloudDeployment) return false;
		if (parameter.displayOptions === void 0) return true;
		return nodeHelpers.displayParameter(credentialData.value, parameter, "", null);
	}
	function hasManagedOAuthCredentials(credType) {
		const type = credentialsStore.getCredentialTypeByName(credType);
		return hasManagedOAuthApp(type) || hasAutomaticOAuthApp(type);
	}
	function usesExternalSecrets(data) {
		return Object.entries(data).some(([, value]) => typeof value !== "object" && /=.*\{\{[^}]*\$secrets\.[^}]+}}.*/.test(`${value}`));
	}
	function setCredentialPropertyDefaults() {
		const type = credentialType.value;
		if (!type) return;
		for (const property of type.properties) if (!credentialData.value.hasOwnProperty(property.name) && !type.__overwrittenProperties?.includes(property.name)) credentialData.value = {
			...credentialData.value,
			[property.name]: deepCopy(property.default)
		};
	}
	function resetCredentialData() {
		const type = credentialType.value;
		if (!type) return;
		for (const property of type.properties) if (!type.__overwrittenProperties?.includes(property.name)) credentialData.value = {
			...credentialData.value,
			[property.name]: deepCopy(property.default)
		};
		const resolvedProject = homeProject.value ?? {};
		const scopes = ("scopes" in resolvedProject ? resolvedProject.scopes : void 0) ?? [];
		credentialData.value = {
			...credentialData.value,
			scopes,
			homeProject: resolvedProject
		};
	}
	function clearOverwrittenProperties() {
		const overwritten = credentialType.value?.__overwrittenProperties;
		if (!overwritten?.length) return;
		credentialData.value = Object.fromEntries(Object.entries(credentialData.value).filter(([key]) => !overwritten.includes(key)));
	}
	/**
	* Source-controlled credentials can arrive with empty-string parameters that
	* break FE type checks — strip them.
	*/
	function removePropertiesWithEmptyStrings(data) {
		const copy = structuredClone(data);
		Object.entries(copy).forEach(([key, value]) => {
			if (value === "") delete copy[key];
		});
		return copy;
	}
	async function loadCurrentCredential(id) {
		credentialId.value = id;
		const loaded = await credentialsStore.getCredentialData({ id });
		if (!loaded) throw new Error(`${i18n.baseText("credentialEdit.credentialEdit.couldNotFindCredentialWithId")}:${id}`);
		currentCredential.value = loaded;
		credentialData.value = removePropertiesWithEmptyStrings(loaded.data ?? {});
		if (loaded.sharedWithProjects) credentialData.value.sharedWithProjects = loaded.sharedWithProjects;
		if (loaded.homeProject) credentialData.value.homeProject = loaded.homeProject;
		credentialName.value = loaded.name;
		isResolvable.value = "isResolvable" in loaded && typeof loaded.isResolvable === "boolean" ? loaded.isResolvable : false;
		connectedByMe.value = "connectedByMe" in loaded && typeof loaded.connectedByMe === "boolean" ? loaded.connectedByMe : false;
		connectedAccountIdentifier.value = "connectedAccountIdentifier" in loaded && typeof loaded.connectedAccountIdentifier === "string" ? loaded.connectedAccountIdentifier : void 0;
		if (isAutomaticOAuthType.value) useCustomOAuth.value = credentialData.value.useDynamicClientRegistration !== true;
	}
	function detectCustomOAuth() {
		if (credentialType.value?.__overwrittenProperties?.includes("clientId") && credentialData.value.clientId && credentialData.value.clientSecret) useCustomOAuth.value = true;
	}
	/** Seed a new Templated Custom Auth credential's fields from an agent recipe,
	*  so the form opens on the guided simple view with the template pre-filled. */
	function seedFromSetupHint(setupHint) {
		credentialData.value = {
			...credentialData.value,
			template: JSON.stringify(setupHint.template, null, 2),
			placeholderDefs: JSON.stringify(setupHint.placeholders, null, 2),
			...setupHint.testUrl ? { testUrl: setupHint.testUrl } : {},
			...setupHint.docsUrl ? { docsUrl: setupHint.docsUrl } : {},
			...setupHint.acceptedStatusCodes?.length ? { acceptedStatusCodes: JSON.stringify(setupHint.acceptedStatusCodes) } : {},
			...setupHint.serviceHost ? { serviceHost: setupHint.serviceHost } : {},
			...setupHint.serviceOrigin ? { serviceOrigin: setupHint.serviceOrigin } : {}
		};
	}
	/**
	* One-call setup for a fresh form: loads the credential (edit) or seeds a
	* default name (new), then fills property defaults. Hosts with extra concerns
	* (external secrets, hooks, quick connect) run those around this.
	*/
	async function initialize() {
		if (toValue(options.mode) === "edit") {
			const id = toValue(options.activeId);
			if (id) await loadCurrentCredential(id);
			setCredentialPropertyDefaults();
			detectCustomOAuth();
			return;
		}
		const setupHint = credentialTypeName.value === "httpTemplatedCustomAuth" ? toValue(options.setupHint) : void 0;
		setCredentialPropertyDefaults();
		if (setupHint) seedFromSetupHint(setupHint);
		const initialData = toValue(options.initialData);
		if (initialData) {
			const data = deepCopy(initialData);
			for (const property of mergedProperties.value) {
				const value = data[property.name];
				if (property.type === "json" && typeof value === "object" && value !== null) data[property.name] = JSON.stringify(value);
			}
			Object.assign(credentialData.value, data);
			if (credentialType.value?.__overwrittenProperties?.some((name) => name in initialData)) useCustomOAuth.value = true;
		}
		let suggestedName = toValue(options.suggestedName);
		if (setupHint) {
			const base = setupHint.suggestedName || suggestedName;
			if (base) suggestedName = composeCredentialNameWithUser(base, usersStore.currentUser);
		}
		credentialName.value = toValue(options.initialName) ?? (suggestedName ? await credentialsStore.getDedupedCredentialName(suggestedName) : credentialTypeName.value ? await credentialsStore.getNewCredentialName({ credentialTypeName: credentialTypeName.value }) : credentialType.value?.displayName ?? "");
		if (homeProject.value) credentialData.value = {
			...credentialData.value,
			homeProject: homeProject.value
		};
	}
	/** Applies a field change to `credentialData`; returns false when the value was unchanged. */
	function onDataChange({ name, value }) {
		if ((0, import_get.default)(credentialData.value, name) === value) return false;
		if (isOAuthType.value && (name === "clientId" || name === "clientSecret")) {
			const { oauthTokenData, ...rest } = credentialData.value;
			credentialData.value = deepCopy(rest);
		}
		setParameterValue(credentialData.value, name, value);
		return true;
	}
	/**
	* Static (shared, non-resolvable) fields whose value in `data` differs from the
	* loaded credential. Pass the payload to be saved (defaults stripped) so the
	* result mirrors the backend's authoritative check.
	*/
	function getChangedSharedFields(data) {
		const original = currentCredential.value?.data ?? {};
		return mergedProperties.value.filter((prop) => prop.resolvableField !== true).map((prop) => prop.name).filter((name) => name in data && !(0, import_isEqual.default)(original[name], data[name]));
	}
	async function testCredential(details) {
		let result;
		try {
			result = isTemplatedAuthProbeable.value && details.id ? await probeCredential(rootStore.restApiContext, details.id) : await credentialsStore.testCredential(details);
		} catch (error) {
			result = {
				status: "Error",
				message: error instanceof Error ? error.message : String(error)
			};
		}
		if (result.status === "Error") {
			authError.value = result.message;
			testedSuccessfully.value = false;
		} else {
			authError.value = "";
			testedSuccessfully.value = true;
		}
		options.onTestComplete?.();
	}
	async function retestCredential() {
		if (isEditingManagedCredential.value) return;
		if (!isCredentialTestable.value || !credentialTypeName.value) {
			authError.value = "";
			testedSuccessfully.value = false;
			return;
		}
		const { ownedBy, sharedWithProjects, ...data } = credentialData.value;
		isRetesting.value = true;
		await testCredential({
			id: credentialId.value,
			name: credentialName.value,
			type: credentialTypeName.value,
			data
		});
		isRetesting.value = false;
	}
	return {
		credentialData,
		credentialName,
		credentialId,
		currentCredential,
		selectedCredential,
		authError,
		testedSuccessfully,
		isRetesting,
		isSaving,
		isTesting,
		showValidationWarning,
		isResolvable,
		connectedByMe,
		connectedAccountIdentifier,
		useCustomOAuth,
		activeNodeType,
		homeProject,
		credentialTypeName,
		credentialType,
		mergedProperties,
		parentTypes,
		isOAuthType,
		isOAuthConnected,
		isManagedOAuthMode,
		managedOAuthAvailable,
		isEditingManagedCredential,
		isNewCredential,
		credentialProperties,
		requiredPropertiesFilled,
		isCredentialTestable,
		credentialPermissions,
		canUseCustomOAuth,
		getParentTypes,
		getCredentialProperties,
		displayCredentialParameter,
		usesExternalSecrets,
		setCredentialPropertyDefaults,
		resetCredentialData,
		clearOverwrittenProperties,
		loadCurrentCredential,
		initialize,
		getChangedSharedFields,
		onDataChange,
		testCredential,
		retestCredential
	};
}
export { useCredentialForm as t };
