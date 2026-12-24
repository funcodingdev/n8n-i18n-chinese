import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bo as storeToRefs, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Bo as EMBEDDINGS_NODE_TYPE_MAP, CD as useToast, Dk as PROVIDER_CREDENTIAL_TYPE_MAP, EE as CHAT_HUB_SEMANTIC_SEARCH_EXPERIMENT, IR as N8nLoading_default, MD as useSettingsStore, ND as useRootStore, Nk as chatHubVectorStoreProviderSchema, OD as useTelemetry, Ok as VECTOR_STORE_PROVIDER_CREDENTIAL_TYPE_MAP, Ro as useChatStore, SC as usePostHog, _F as deepCopy, ag as useMessage, bs as updateSemanticSearchSettingsApi, dz as N8nIcon_default, ep as CHAT_PROVIDER_SETTINGS_MODAL_KEY, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, gp as TimeAgo_default, jR as N8nActionDropdown_default, jk as chatHubLLMProviderSchema, kL as PreviewBadge_default, kd as CredentialIcon_default, lp as providerDisplayNames, lz as N8nButton_default, nz as N8nTooltip_default, qm as useDocumentTitle, rR as N8nEmptyState_default, rv as hasPermission, sR as Select_default, s_ as useCredentialsStore, sg as N8nDataTableServer_default, sz as N8nText_default, up as vectorStoreProviderDisplayNames, vL as SettingsEnableRow_default, xz as useI18n, yL as EnterpriseReadinessBadge_default, zb as useUIStore, zo as DEFAULT_SEMANTIC_SEARCH_SETTINGS } from "./app-f9PnIkQ4.js";
import { t as CredentialPicker_default } from "./CredentialPicker-BAmUCppV.js";
// src/features/ai/chatHub/components/ChatHubProvidersTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { key: 0 };
var _hoisted_2 = { key: 1 };
var TRUNCATE_MODELS_AFTER = 4;
var ChatHubProvidersTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatHubProvidersTable",
	props: {
		settings: {},
		loading: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["editProvider", "refresh"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const tableHeaders = ref([
			{
				title: i18n.baseText("settings.chatHub.providers.table.provider"),
				key: "provider",
				width: 120,
				disableSort: true,
				value() {}
			},
			{
				title: i18n.baseText("settings.chatHub.providers.table.models"),
				key: "models",
				width: 300,
				disableSort: true,
				value() {}
			},
			{
				title: i18n.baseText("settings.chatHub.providers.table.updatedAt"),
				key: "updatedAt",
				disableSort: true,
				width: 80,
				value() {}
			},
			{
				title: "",
				key: "actions",
				align: "end",
				width: 50,
				disableSort: true,
				value() {}
			}
		]);
		const tableActions = computed(() => [{
			label: i18n.baseText("settings.chatHub.providers.table.action.editProvider"),
			id: "editProvider",
			disabled: props.disabled
		}]);
		const settingItems = computed(() => {
			return props.settings ? Object.values(props.settings) : [];
		});
		const modelsText = (settings) => {
			if (!settings.enabled) return i18n.baseText("settings.chatHub.providers.table.models.disabled");
			else if (settings.allowedModels.length === 0) return i18n.baseText("settings.chatHub.providers.table.models.allModels");
			else {
				if (settings.allowedModels.length > TRUNCATE_MODELS_AFTER) return settings.allowedModels.slice(0, TRUNCATE_MODELS_AFTER).map((m) => m.displayName).join(", ") + i18n.baseText("settings.chatHub.providers.table.models.more", { interpolate: { count: settings.allowedModels.length - TRUNCATE_MODELS_AFTER } });
				return settings.allowedModels.map((m) => m.displayName).join(", ");
			}
		};
		const onTableAction = (action, settings) => {
			switch (action) {
				case "editProvider": emit("editProvider", settings);
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [props.loading ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nLoading_default), {
				loading: props.loading,
				variant: "h1",
				class: normalizeClass(_ctx.$style.header)
			}, null, 8, ["loading", "class"]), createVNode(unref(N8nLoading_default), {
				loading: props.loading,
				variant: "p",
				rows: 5,
				"shrink-last": false
			}, null, 8, ["loading"])])) : (openBlock(), createElementBlock("div", _hoisted_2, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nText_default), {
				step: "md",
				bold: true
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.providers.table.title")), 1)]),
				_: 1
			}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nTooltip_default), { content: unref(i18n).baseText("settings.chatHub.providers.table.refresh.tooltip") }, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					iconOnly: "",
					size: "small",
					icon: "refresh-cw",
					"aria-label": unref(i18n).baseText("generic.refresh"),
					onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("refresh"))
				}, null, 8, ["aria-label"])]),
				_: 1
			}, 8, ["content"])], 2)], 2), !props.settings ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 0,
				heading: unref(i18n).baseText("settings.chatHub.providers.table.empty.title"),
				description: unref(i18n).baseText("settings.chatHub.providers.table.empty.description")
			}, null, 8, ["heading", "description"])) : (openBlock(), createBlock(unref(N8nDataTableServer_default), {
				key: 1,
				class: normalizeClass(_ctx.$style.chatProvidersTable),
				headers: tableHeaders.value,
				items: settingItems.value,
				"items-length": settingItems.value.length,
				pagination: false
			}, {
				[`item.provider`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.providerCell) }, [item.provider in unref(PROVIDER_CREDENTIAL_TYPE_MAP) ? (openBlock(), createBlock(CredentialIcon_default, {
					key: 0,
					"credential-type-name": unref(PROVIDER_CREDENTIAL_TYPE_MAP)[item.provider],
					size: 16,
					class: normalizeClass(_ctx.$style.menuIcon)
				}, null, 8, ["credential-type-name", "class"])) : createCommentVNode("", true), createVNode(unref(N8nText_default), { bold: "" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(providerDisplayNames)[item.provider]), 1)]),
					_: 2
				}, 1024)], 2)]),
				[`item.models`]: withCtx(({ item }) => [item.allowedModels?.length && item.allowedModels?.length > TRUNCATE_MODELS_AFTER ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					content: item.allowedModels?.map((m) => m.displayName).join(", ")
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), { color: item.enabled ? "text-base" : "primary" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(modelsText(item)), 1)]),
						_: 2
					}, 1032, ["color"])]),
					_: 2
				}, 1032, ["content"])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					color: item.enabled ? "text-base" : "primary"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(modelsText(item)), 1)]),
					_: 2
				}, 1032, ["color"]))]),
				[`item.updatedAt`]: withCtx(({ item }) => [createBaseVNode("span", null, [item.updatedAt ? (openBlock(), createBlock(TimeAgo_default, {
					key: 0,
					date: item.updatedAt
				}, null, 8, ["date"])) : (openBlock(), createBlock(unref(N8nText_default), { key: 1 }, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("-", -1)])]),
					_: 1
				}))])]),
				[`item.actions`]: withCtx(({ item }) => [createVNode(unref(N8nActionDropdown_default), {
					placement: "bottom",
					items: tableActions.value,
					onSelect: ($event) => onTableAction($event, item)
				}, null, 8, ["items", "onSelect"])]),
				_: 2
			}, 1032, [
				"class",
				"headers",
				"items",
				"items-length"
			]))]))]);
		};
	}
}), [["__cssModules", { "$style": {
	actions: "_actions_1avoj_1",
	header: "_header_1avoj_7",
	chatProvidersTable: "_chatProvidersTable_1avoj_14",
	menuIcon: "_menuIcon_1avoj_18",
	providerCell: "_providerCell_1avoj_22"
} }]]);
// src/features/ai/chatHub/ChatHubSemanticSearchSettings.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ChatHubSemanticSearchSettings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ChatHubSemanticSearchSettings",
	setup(__props) {
		const i18n = useI18n();
		const message = useMessage();
		const rootStore = useRootStore();
		const chatStore = useChatStore();
		const toast = useToast();
		const telemetry = useTelemetry();
		const settingsStore = useSettingsStore();
		const { semanticSearchReadiness } = storeToRefs(chatStore);
		const settings = ref(deepCopy(DEFAULT_SEMANTIC_SEARCH_SETTINGS));
		function trackSettingsUpdate(newSettings) {
			const vsCredEntered = !!newSettings.vectorStore.credentialId;
			const emCredEntered = !!newSettings.embeddingModel.credentialId;
			telemetry.track("User updated semantic search settings", {
				vector_store_provider: newSettings.vectorStore.provider,
				embedding_provider: newSettings.embeddingModel.provider,
				vector_store_credential_entered: vsCredEntered,
				embedding_credential_entered: emCredEntered,
				vector_store_credential_shared: vsCredEntered && semanticSearchReadiness.value.vectorStoreIssue !== "notShared",
				embedding_credential_shared: emCredEntered && semanticSearchReadiness.value.embeddingIssue !== "notShared"
			});
		}
		const vectorStoreCredentialType = computed(() => {
			const provider = settings.value.vectorStore.provider;
			return provider ? VECTOR_STORE_PROVIDER_CREDENTIAL_TYPE_MAP[provider] : void 0;
		});
		const embeddingProviderOptions = computed(() => chatHubLLMProviderSchema.options.filter((provider) => provider in EMBEDDINGS_NODE_TYPE_MAP));
		const vectorStoreItems = computed(() => chatHubVectorStoreProviderSchema.options.map((option) => ({
			value: option,
			label: vectorStoreProviderDisplayNames[option]
		})));
		const embeddingItems = computed(() => embeddingProviderOptions.value.map((option) => ({
			value: option,
			label: providerDisplayNames[option]
		})));
		function onVectorStoreSelect(value) {
			if (typeof value !== "string") return;
			if (!chatHubVectorStoreProviderSchema.options.includes(value)) return;
			onVectorStoreProviderChange(value);
		}
		function onEmbeddingSelect(value) {
			if (typeof value !== "string") return;
			if (!embeddingProviderOptions.value.includes(value)) return;
			onEmbeddingModelProviderChange(value);
		}
		const vectorStoreTooltip = computed(() => {
			const issue = semanticSearchReadiness.value.vectorStoreIssue;
			if (!issue) return "";
			if (issue === "unspecified" || issue === "notFound") return i18n.baseText("settings.chatHub.vectorStore.missing");
			return i18n.baseText("settings.chatHub.vectorStore.notShared");
		});
		const embeddingTooltip = computed(() => {
			const issue = semanticSearchReadiness.value.embeddingIssue;
			if (!issue) return "";
			if (issue === "unspecified" || issue === "notFound") return i18n.baseText("settings.chatHub.embeddingModel.missing");
			return i18n.baseText("settings.chatHub.embeddingModel.notShared");
		});
		async function onVectorStoreProviderChange(provider) {
			if (provider === settings.value.vectorStore.provider) return;
			if (settings.value.vectorStore.credentialId) {
				if (await message.confirm(i18n.baseText("settings.chatHub.vectorStore.changeProvider.confirm.message"), i18n.baseText("settings.chatHub.vectorStore.changeProvider.confirm.title"), {
					confirmButtonText: i18n.baseText("settings.chatHub.vectorStore.changeProvider.confirm.button"),
					cancelButtonText: i18n.baseText("generic.cancel"),
					type: "warning"
				}) !== "confirm") return;
			}
			const newSettings = {
				...settings.value,
				vectorStore: {
					provider,
					credentialId: null
				}
			};
			try {
				await updateSemanticSearchSettingsApi(rootStore.restApiContext, newSettings);
				await settingsStore.getModuleSettings();
				trackSettingsUpdate(newSettings);
				toast.showMessage({
					type: "success",
					title: i18n.baseText("settings.chatHub.semanticSearch.save.success")
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.chatHub.vectorStore.save.error"));
			}
		}
		async function onVectorStoreCredentialSelected(credentialId) {
			if (credentialId === settings.value.vectorStore.credentialId) return;
			const newSettings = {
				...settings.value,
				vectorStore: {
					...settings.value.vectorStore,
					credentialId
				}
			};
			try {
				await updateSemanticSearchSettingsApi(rootStore.restApiContext, newSettings);
				await settingsStore.getModuleSettings();
				trackSettingsUpdate(newSettings);
				toast.showMessage({
					type: "success",
					title: i18n.baseText("settings.chatHub.semanticSearch.save.success")
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.chatHub.vectorStore.save.error"));
			}
		}
		async function onEmbeddingModelProviderChange(provider) {
			if (provider === settings.value.embeddingModel.provider) return;
			if (settings.value.embeddingModel.credentialId) {
				if (await message.confirm(i18n.baseText("settings.chatHub.embeddingModel.changeProvider.confirm.message"), i18n.baseText("settings.chatHub.embeddingModel.changeProvider.confirm.title"), {
					confirmButtonText: i18n.baseText("settings.chatHub.embeddingModel.changeProvider.confirm.button"),
					cancelButtonText: i18n.baseText("generic.cancel"),
					type: "warning"
				}) !== "confirm") return;
			}
			const newSettings = {
				...settings.value,
				embeddingModel: {
					provider,
					credentialId: null
				}
			};
			try {
				await updateSemanticSearchSettingsApi(rootStore.restApiContext, newSettings);
				await settingsStore.getModuleSettings();
				trackSettingsUpdate(newSettings);
				toast.showMessage({
					type: "success",
					title: i18n.baseText("settings.chatHub.semanticSearch.save.success")
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.chatHub.embeddingModel.save.error"));
			}
		}
		async function onEmbeddingCredentialSelected(credentialId) {
			if (credentialId === settings.value.embeddingModel.credentialId) return;
			const newSettings = {
				...settings.value,
				embeddingModel: {
					...settings.value.embeddingModel,
					credentialId
				}
			};
			try {
				await updateSemanticSearchSettingsApi(rootStore.restApiContext, newSettings);
				await settingsStore.getModuleSettings();
				trackSettingsUpdate(newSettings);
				toast.showMessage({
					type: "success",
					title: i18n.baseText("settings.chatHub.semanticSearch.save.success")
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.chatHub.embeddingModel.save.error"));
			}
		}
		watch(() => settingsStore.moduleSettings["chat-hub"]?.semanticSearch, (newType) => {
			settings.value = newType ?? deepCopy(DEFAULT_SEMANTIC_SEARCH_SETTINGS);
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nText_default), {
				step: "md",
				bold: true,
				class: normalizeClass(_ctx.$style.sectionTitle)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.semanticSearch.title")), 1)]),
				_: 1
			}, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.semanticSearchCard) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.semanticSearchRow) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.rowInfo) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.rowLabelRow) }, [createVNode(unref(N8nText_default), {
				bold: true,
				tag: "span",
				class: normalizeClass(_ctx.$style.rowLabel)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.vectorStore.title")), 1)]),
				_: 1
			}, 8, ["class"]), unref(semanticSearchReadiness).vectorStoreIssue ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				content: vectorStoreTooltip.value
			}, {
				default: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "triangle-alert",
					class: normalizeClass(_ctx.$style.iconWarning),
					size: "large"
				}, null, 8, ["class"])]),
				_: 1
			}, 8, ["content"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 1,
				icon: "check",
				class: normalizeClass(_ctx.$style.iconReady),
				size: "large"
			}, null, 8, ["class"]))], 2), createVNode(unref(N8nText_default), {
				color: "text-light",
				size: "small",
				tag: "span",
				class: normalizeClass(_ctx.$style.rowDescription)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.vectorStore.description")), 1)]),
				_: 1
			}, 8, ["class"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.rowControls) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.labeledControl) }, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light",
				tag: "span",
				class: normalizeClass(_ctx.$style.controlLabel)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.label.provider")), 1)]),
				_: 1
			}, 8, ["class"]), createVNode(unref(Select_default), {
				"model-value": settings.value.vectorStore.provider ?? unref(chatHubVectorStoreProviderSchema).options[0],
				items: vectorStoreItems.value,
				size: "small",
				class: normalizeClass(_ctx.$style.typeSelect),
				"onUpdate:modelValue": onVectorStoreSelect
			}, null, 8, [
				"model-value",
				"items",
				"class"
			])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.labeledControl) }, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light",
				tag: "span",
				class: normalizeClass(_ctx.$style.controlLabel)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.label.credential")), 1)]),
				_: 1
			}, 8, ["class"]), createVNode(CredentialPicker_default, {
				class: normalizeClass(_ctx.$style.credentialPicker),
				"app-name": "",
				"credential-type": vectorStoreCredentialType.value ?? "",
				"selected-credential-id": settings.value.vectorStore.credentialId,
				"create-button-variant": "outline",
				onCredentialSelected: onVectorStoreCredentialSelected,
				onCredentialDeleted: _cache[0] || (_cache[0] = ($event) => onVectorStoreCredentialSelected(null))
			}, null, 8, [
				"class",
				"credential-type",
				"selected-credential-id"
			])], 2)], 2)], 2), createBaseVNode("div", { class: normalizeClass([_ctx.$style.semanticSearchRow, _ctx.$style.semanticSearchRowBordered]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.rowInfo) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.rowLabelRow) }, [createVNode(unref(N8nText_default), {
				bold: true,
				tag: "span",
				class: normalizeClass(_ctx.$style.rowLabel)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.embeddingModel.title")), 1)]),
				_: 1
			}, 8, ["class"]), unref(semanticSearchReadiness).embeddingIssue ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				content: embeddingTooltip.value
			}, {
				default: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "triangle-alert",
					class: normalizeClass(_ctx.$style.iconWarning),
					size: "large"
				}, null, 8, ["class"])]),
				_: 1
			}, 8, ["content"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 1,
				icon: "check",
				class: normalizeClass(_ctx.$style.iconReady),
				size: "large"
			}, null, 8, ["class"]))], 2), createVNode(unref(N8nText_default), {
				color: "text-light",
				size: "small",
				tag: "span",
				class: normalizeClass(_ctx.$style.rowDescription)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.embeddingModel.description")), 1)]),
				_: 1
			}, 8, ["class"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.rowControls) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.labeledControl) }, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light",
				tag: "span",
				class: normalizeClass(_ctx.$style.controlLabel)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.label.provider")), 1)]),
				_: 1
			}, 8, ["class"]), createVNode(unref(Select_default), {
				"model-value": settings.value.embeddingModel.provider ?? embeddingProviderOptions.value[0],
				items: embeddingItems.value,
				size: "small",
				class: normalizeClass(_ctx.$style.typeSelect),
				"onUpdate:modelValue": onEmbeddingSelect
			}, null, 8, [
				"model-value",
				"items",
				"class"
			])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.labeledControl) }, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light",
				tag: "span",
				class: normalizeClass(_ctx.$style.controlLabel)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub.label.credential")), 1)]),
				_: 1
			}, 8, ["class"]), createVNode(CredentialPicker_default, {
				class: normalizeClass(_ctx.$style.credentialPicker),
				"app-name": "",
				"credential-type": settings.value.embeddingModel.provider ? unref(PROVIDER_CREDENTIAL_TYPE_MAP)[settings.value.embeddingModel.provider] : "",
				"selected-credential-id": settings.value.embeddingModel.credentialId,
				"create-button-variant": "outline",
				onCredentialSelected: onEmbeddingCredentialSelected,
				onCredentialDeleted: _cache[1] || (_cache[1] = ($event) => onEmbeddingCredentialSelected(null))
			}, null, 8, [
				"class",
				"credential-type",
				"selected-credential-id"
			])], 2)], 2)], 2)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	section: "_section_m0rw8_1",
	sectionTitle: "_sectionTitle_m0rw8_7",
	semanticSearchCard: "_semanticSearchCard_m0rw8_11",
	semanticSearchRow: "_semanticSearchRow_m0rw8_17",
	semanticSearchRowBordered: "_semanticSearchRowBordered_m0rw8_24",
	rowInfo: "_rowInfo_m0rw8_28",
	rowLabelRow: "_rowLabelRow_m0rw8_35",
	rowLabel: "_rowLabel_m0rw8_35",
	rowDescription: "_rowDescription_m0rw8_45",
	rowControls: "_rowControls_m0rw8_49",
	labeledControl: "_labeledControl_m0rw8_56",
	controlLabel: "_controlLabel_m0rw8_62",
	credentialPicker: "_credentialPicker_m0rw8_66",
	typeSelect: "_typeSelect_m0rw8_70",
	iconReady: "_iconReady_m0rw8_74",
	iconWarning: "_iconWarning_m0rw8_78"
} }]]);
// src/features/ai/chatHub/SettingsChatHubView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SettingsChatHubView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsChatHubView",
	setup(__props) {
		const i18n = useI18n();
		const posthogStore = usePostHog();
		const isSemanticSearchEnabled = computed(() => posthogStore.isVariantEnabled(CHAT_HUB_SEMANTIC_SEARCH_EXPERIMENT.name, CHAT_HUB_SEMANTIC_SEARCH_EXPERIMENT.variant));
		const toast = useToast();
		const documentTitle = useDocumentTitle();
		const chatStore = useChatStore();
		const settingsStore = useSettingsStore();
		const credentialsStore = useCredentialsStore();
		const uiStore = useUIStore();
		const telemetry = useTelemetry();
		const disabled = computed(() => !hasPermission(["rbac"], { rbac: { scope: "chatHub:manage" } }));
		const isChatEnabled = computed(() => settingsStore.moduleSettings["chat-hub"]?.enabled === true);
		async function onToggleEnabled(enabled) {
			try {
				await chatStore.setChatEnabled(enabled);
				toast.showMessage({
					title: i18n.baseText("settings.chatHub.toggled.success"),
					type: "success"
				});
				if (enabled) await loadProviderSettings();
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.chatHub.toggled.error"));
			}
		}
		async function loadProviderSettings() {
			await Promise.all([
				fetchSettings(),
				credentialsStore.fetchAllCredentials(),
				credentialsStore.fetchCredentialTypes(false)
			]);
		}
		const fetchSettings = async () => {
			try {
				await chatStore.fetchAllChatSettings();
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.chatHub.providers.fetching.error"));
			}
		};
		function onEditProvider(settings) {
			uiStore.openModalWithData({
				name: CHAT_PROVIDER_SETTINGS_MODAL_KEY,
				data: {
					provider: settings.provider,
					disabled: disabled.value,
					onNewCredential: (provider) => {
						const credentialType = PROVIDER_CREDENTIAL_TYPE_MAP[provider];
						telemetry.track("User opened Credential modal", {
							credential_type: credentialType,
							source: "chat_hub_settings",
							new_credential: true,
							workflow_id: null
						});
						uiStore.openNewCredential(credentialType);
					},
					onConfirm: async (updatedSettings) => {
						try {
							await chatStore.updateProviderSettings(updatedSettings);
							toast.showMessage({
								title: i18n.baseText("settings.chatHub.providers.updated.success"),
								type: "success"
							});
							await settingsStore.getModuleSettings();
						} catch (error) {
							toast.showError(error, i18n.baseText("settings.chatHub.providers.updated.error"));
						}
					},
					onCancel: () => {}
				}
			});
		}
		async function onRefreshWorkflows() {
			await fetchSettings();
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.chatHub"));
			if (!settingsStore.isChatFeatureEnabled) return;
			await loadProviderSettings();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.titleWithTag) }, [
					createVNode(unref(N8nText_default), { step: "2xl" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.chatHub")), 1)]),
						_: 1
					}),
					createVNode(unref(PreviewBadge_default), {
						size: "xsmall",
						"data-test-id": "chat-hub-preview-badge"
					}),
					unref(settingsStore).isEnterprisePlan ? (openBlock(), createBlock(unref(EnterpriseReadinessBadge_default), {
						key: 0,
						size: "xsmall",
						"data-test-id": "chat-hub-enterprise-readiness-badge"
					})) : createCommentVNode("", true)
				], 2),
				createVNode(unref(SettingsRowGroup_default), null, {
					default: withCtx(() => [createVNode(unref(SettingsEnableRow_default), {
						"data-test-id": "chat-hub-enabled-row",
						title: unref(i18n).baseText("settings.chatHub.enabled.label"),
						description: unref(i18n).baseText("settings.chatHub.enabled.description"),
						enabled: isChatEnabled.value,
						disabled: disabled.value,
						"switch-test-id": "chat-hub-enabled-switch",
						"onUpdate:enabled": onToggleEnabled
					}, null, 8, [
						"title",
						"description",
						"enabled",
						"disabled"
					])]),
					_: 1
				}),
				unref(settingsStore).isChatFeatureEnabled ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(ChatHubProvidersTable_default, {
					"data-test-id": "chat-providers-table",
					settings: unref(chatStore).settings,
					loading: unref(chatStore).settingsLoading,
					disabled: disabled.value,
					onEditProvider,
					onRefresh: onRefreshWorkflows
				}, null, 8, [
					"settings",
					"loading",
					"disabled"
				]), isSemanticSearchEnabled.value ? (openBlock(), createBlock(ChatHubSemanticSearchSettings_default, { key: 0 })) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_neh7s_1",
	titleWithTag: "_titleWithTag_neh7s_8"
} }]]);
export { SettingsChatHubView_default as default };
