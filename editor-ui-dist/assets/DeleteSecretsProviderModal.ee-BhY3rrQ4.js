import { $d as createElementBlock, $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $_ as getAllCredentials, GE as useRootStore, IE as VIEWS, JI as N8nInputLabel_default, PE as useToast, SF as Dialog_default, Tw as SECRETS_PROVIDER_CONNECTION_MODAL_KEY, bD as deleteSecretProviderConnection, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, qI as N8nLink_default, qL as Input_default, sR as _plugin_vue_export_helper_default, xF as DialogDescription_default, yD as deleteProjectSecretProviderConnection, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
// src/features/integrations/secretsProviders.ee/components/DeleteSecretsProviderModal.ee.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { key: 0 };
var _hoisted_2 = { key: 0 };
var _hoisted_3 = { key: 1 };
var DeleteSecretsProviderModal_ee_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "DeleteSecretsProviderModal.ee",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const confirmationText = ref("");
		const isDeleting = ref(false);
		const credentialsCount = ref(0);
		const isLoadingCredentials = ref(true);
		const shouldShowConfirmation = computed(() => credentialsCount.value > 0);
		const deleteEnabled = computed(() => !shouldShowConfirmation.value || confirmationText.value === props.data.providerName);
		const credentialsPageUrl = computed(() => ({
			name: VIEWS.CREDENTIALS,
			query: { externalSecretsStore: props.data.providerKey }
		}));
		const secretsLabel = computed(() => {
			const count = props.data.secretsCount;
			if (count === 1) return i18n.baseText("settings.secretsProviderConnections.oneSecret");
			return i18n.baseText("settings.secretsProviderConnections.secrets", { interpolate: { count: count.toString() } });
		});
		const credentialsLabel = computed(() => {
			const count = credentialsCount.value;
			if (count === 1) return i18n.baseText("settings.secretsProviderConnections.delete.impact.oneCredential");
			return i18n.baseText("settings.secretsProviderConnections.delete.impact.credentials", { interpolate: { count: count.toString() } });
		});
		onMounted(async () => {
			isLoadingCredentials.value = true;
			try {
				const credentials = await getAllCredentials(rootStore.restApiContext, {
					includeGlobal: true,
					externalSecretsStore: props.data.providerKey
				});
				credentialsCount.value = credentials.length;
			} catch (error) {
				toast.showError(error, i18n.baseText("error"));
			} finally {
				isLoadingCredentials.value = false;
			}
		});
		async function onConfirmDelete() {
			isDeleting.value = true;
			try {
				if (props.data.projectId) await deleteProjectSecretProviderConnection(rootStore.restApiContext, props.data.projectId, props.data.providerKey);
				else await deleteSecretProviderConnection(rootStore.restApiContext, props.data.providerKey);
				toast.showMessage({
					title: i18n.baseText("settings.secretsProviderConnections.delete.success", { interpolate: { name: props.data.providerName } }),
					type: "success"
				});
				if (props.data.onConfirm) await props.data.onConfirm();
				uiStore.closeModal(props.modalName);
				uiStore.closeModal(SECRETS_PROVIDER_CONNECTION_MODAL_KEY);
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.secretsProviderConnections.delete.error"));
			} finally {
				isDeleting.value = false;
			}
		}
		function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		function onCancel() {
			closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				"data-test-id": "deleteSecretsProvider-modal",
				open: modalOpen.value,
				size: "large",
				stacked: "",
				header: unref(i18n).baseText("settings.secretsProviderConnections.delete.title", { interpolate: { name: __props.data.providerName } }),
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [shouldShowConfirmation.value ? (openBlock(), createElementBlock("div", _hoisted_1, [
						createVNode(unref(DialogDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.secretsProviderConnections.delete.description", { interpolate: {
								name: __props.data.providerName,
								secretsCount: secretsLabel.value
							} })), 1)]),
							_: 1
						}),
						!isLoadingCredentials.value ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(DialogDescription_default), null, {
							default: withCtx(() => [createBaseVNode("strong", null, toDisplayString(unref(i18n).baseText("settings.secretsProviderConnections.delete.impact.title")), 1)]),
							_: 1
						}), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(unref(DialogDescription_default), null, {
							default: withCtx(() => [createVNode(unref(N8nLink_default), {
								"data-test-id": "credentials-link",
								to: credentialsPageUrl.value,
								target: "_blank"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(credentialsLabel.value), 1)]),
								_: 1
							}, 8, ["to"]), createTextVNode(" " + toDisplayString(unref(i18n).baseText("settings.secretsProviderConnections.delete.impact.description")), 1)]),
							_: 1
						})])])])) : createCommentVNode("", true),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.confirmation) }, [createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("settings.secretsProviderConnections.delete.confirmationLabel", { interpolate: { name: __props.data.providerName } }),
							size: "small"
						}, {
							default: withCtx(() => [createVNode(unref(Input_default), {
								modelValue: confirmationText.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => confirmationText.value = $event),
								placeholder: __props.data.providerName,
								"data-test-id": "delete-confirmation-input"
							}, null, 8, ["modelValue", "placeholder"])]),
							_: 1
						}, 8, ["label"])], 2)
					])) : (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(unref(DialogDescription_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.secretsProviderConnections.delete.description.noImpact")), 1)]),
						_: 1
					})]))]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						onClick: onCancel
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
						_: 1
					}), createVNode(unref(N8nButton_default), {
						variant: "destructive",
						disabled: !deleteEnabled.value,
						loading: isDeleting.value,
						"data-test-id": "confirm-delete-button",
						onClick: onConfirmDelete
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.delete")), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { confirmation: "_confirmation_axfig_1" } }]]);
export { DeleteSecretsProviderModal_ee_default as default };
