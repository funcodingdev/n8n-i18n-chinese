import { Af as openBlock, Ba as _null, Cp as init_shared_esm_bundler, Ip as normalizeClass, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Qu as useEventListener, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, ao as partialRecord, ff as defineComponent, io as object, lo as string, nf as computed, of as createElementBlock, op as ref, rd as useLocalStorage } from "./vendor-DVQduz7e.js";
import { Ak as chatHubConversationModelSchema, Dk as PROVIDER_CREDENTIAL_TYPE_MAP, MD as useSettingsStore, MT as LOCAL_STORAGE_CHAT_HUB_CREDENTIALS, Mk as chatHubProviderSchema, NR as useDeviceSupport, Y_ as useProjectsStore, fz as _plugin_vue_export_helper_default, is as isLlmProviderModel, kk as agentIconOrEmojiSchema, np as CHAT_VIEW, rs as isLlmProvider, s_ as useCredentialsStore, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as useCredentialTypesLoad } from "./useCredentialTypesLoad-03wZMNar.js";
// src/features/ai/chatHub/chat.types.ts
var credentialsMapSchema = partialRecord(chatHubProviderSchema, string().or(_null()));
var chatHubConversationModelWithCachedDisplayNameSchema = chatHubConversationModelSchema.and(object({
	cachedDisplayName: string().optional(),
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
// src/features/ai/chatHub/components/ChatHubLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var ChatHubLayout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatHubLayout",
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
export { useChatCredentials as n, chatHubConversationModelWithCachedDisplayNameSchema as r, ChatHubLayout_default as t };
