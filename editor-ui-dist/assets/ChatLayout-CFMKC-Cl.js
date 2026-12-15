import { Au as useEventListener, Fu as useLocalStorage, Ga as recordType, Ho as useRouter, Jd as init_runtime_core_esm_bundler, Ka as stringType, Ld as createElementBlock, Lf as ref, Nd as computed, Ua as objectType, Ud as defineComponent, Va as nullType, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, uf as renderSlot, xf as watch } from "./vendor-BmMVt6si.js";
import { $F as useDeviceSupport, AD as chatHubConversationModelSchema, DD as PROVIDER_CREDENTIAL_TYPE_MAP, EI as _plugin_vue_export_helper_default, FT as useSettingsStore, Gd as CHAT_VIEW, Ko as isLlmProvider, MD as chatHubProviderSchema, Oh as useCredentialsStore, Yv as useUIStore, hg as useProjectsStore, kD as agentIconOrEmojiSchema, qo as isLlmProviderModel, zC as LOCAL_STORAGE_CHAT_HUB_CREDENTIALS } from "./app-l3tm443v.js";
import { t as useCredentialTypesLoad } from "./useCredentialTypesLoad-DUmNt7XK.js";
// src/features/ai/chatHub/chat.types.ts
var credentialsMapSchema = recordType(chatHubProviderSchema, stringType().or(nullType()));
var chatHubConversationModelWithCachedDisplayNameSchema = chatHubConversationModelSchema.and(objectType({
	cachedDisplayName: stringType().optional(),
	cachedIcon: agentIconOrEmojiSchema.optional()
})).transform((value) => ({
	...value,
	cachedDisplayName: value.cachedDisplayName || (isLlmProviderModel(value) ? value.model : "")
}));
// src/features/ai/chatHub/composables/useChatCredentials.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Composable for managing chat credentials including auto-selection and user selection.
*/
function useChatCredentials(userId) {
	const isInitialized = ref(false);
	const credentialsStore = useCredentialsStore();
	const settingsStore = useSettingsStore();
	const projectStore = useProjectsStore();
	const selectedCredentials = useLocalStorage(LOCAL_STORAGE_CHAT_HUB_CREDENTIALS(userId), {}, {
		writeDefaults: false,
		shallow: true,
		serializer: {
			read: (value) => {
				try {
					return credentialsMapSchema.parse(JSON.parse(value));
				} catch (error) {
					return {};
				}
			},
			write: (value) => JSON.stringify(value)
		}
	});
	const credentialTypes = useCredentialTypesLoad();
	const isCredentialsReady = computed(() => isInitialized.value || credentialsStore.allCredentials.length > 0 && !credentialTypes.isLoading.value);
	const autoSelectCredentials = computed(() => Object.fromEntries(chatHubProviderSchema.options.map((provider) => {
		if (!isLlmProvider(provider)) return [provider, null];
		const credentialType = PROVIDER_CREDENTIAL_TYPE_MAP[provider];
		if (!credentialType) return [provider, null];
		const availableCredentials = credentialsStore.getCredentialsByType(credentialType);
		const settings = settingsStore.moduleSettings?.["chat-hub"]?.providers[provider];
		if (settings?.credentialId && availableCredentials.some((c) => c.id === settings.credentialId)) return [provider, settings.credentialId];
		return [provider, availableCredentials.toSorted((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))[0]?.id ?? null];
	})));
	const credentialsByProvider = computed(() => isCredentialsReady.value ? chatHubProviderSchema.options.reduce((acc, provider) => {
		const cred = selectedCredentials.value[provider] ?? null;
		acc[provider] = cred && credentialsStore.allCredentials.some((c) => c.id === cred) ? cred : autoSelectCredentials.value[provider];
		return acc;
	}, {}) : null);
	function selectCredential(provider, id) {
		selectedCredentials.value = {
			...selectedCredentials.value,
			[provider]: id
		};
	}
	watch(() => projectStore.personalProject, async (personalProject) => {
		if (personalProject) {
			const results = await Promise.allSettled([credentialTypes.whenSettled(), credentialsStore.fetchUsableCredentials({ projectId: personalProject.id })]);
			for (const result of results) if (result.status === "rejected") console.error("Failed to load chat credentials", result.reason);
			isInitialized.value = true;
		}
	}, { immediate: true });
	return {
		credentialsByProvider,
		selectCredential
	};
}
// src/features/ai/chatHub/components/ChatLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var ChatLayout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatLayout",
	setup(__props) {
		const router = useRouter();
		const uiStore = useUIStore();
		const { isCtrlKeyPressed } = useDeviceSupport();
		useEventListener(document, "keydown", (event) => {
			if (event.key.toLowerCase() === "o" && isCtrlKeyPressed(event) && event.shiftKey && !uiStore.isAnyModalOpen) {
				event.preventDefault();
				event.stopPropagation();
				router.push({
					name: CHAT_VIEW,
					force: true
				});
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.component) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
}), [["__cssModules", { "$style": { component: "_component_1ujic_1" } }]]);
export { useChatCredentials as n, chatHubConversationModelWithCachedDisplayNameSchema as r, ChatLayout_default as t };
