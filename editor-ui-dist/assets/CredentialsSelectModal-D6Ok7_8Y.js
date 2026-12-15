import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Mf as isRef, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, vp as toDisplayString, xf as watch } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, JN as DialogTitle_default, KN as DialogDescription_default, Oh as useCredentialsStore, Rp as injectWorkflowDocumentStore, Si as useContactAdminDialog, TI as N8nIcon_default, Vm as ContactAdminModal_default, WN as DialogFooter_default, YN as DialogHeader_default, Yv as useUIStore, Zm as getCredentialTypeRestriction, hF as N8nOption_default, jT as useTelemetry, mF as N8nSelect_default, oh as useTypeAvailabilityPoliciesStore, px as CREDENTIAL_SELECT_MODAL_KEY, qN as Dialog_default, rp as useExternalHooks, wI as N8nSpinner_default, wi as CredentialTypeRestrictedMarker_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as useInstanceAiCredentialHelp } from "./useInstanceAiCredentialHelp-DycmXguc.js";
import { r as useCredentialTypeUsability } from "./useCredentialTypeUsability-D2UTbKSl.js";
// src/features/credentials/components/CredentialsSelectModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var CredentialsSelectModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "CredentialsSelectModal",
	setup(__props) {
		const externalHooks = useExternalHooks();
		const telemetry = useTelemetry();
		const i18n = useI18n();
		const selected = ref("");
		const loading = ref(true);
		const selectRef = ref();
		const credentialsStore = useCredentialsStore();
		const uiStore = useUIStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const instanceAiCredentialHelp = useInstanceAiCredentialHelp();
		const typeAvailabilityPoliciesStore = useTypeAvailabilityPoliciesStore();
		const { getCredentialTypeUsability, describeCredentialTypeUsability } = useCredentialTypeUsability();
		const { isOpen: isContactAdminOpen, state: contactAdmin, request: requestContactAdmin } = useContactAdminDialog(() => selectRef.value?.blur());
		const hasListOpened = ref(false);
		const searchQuery = ref("");
		const presetUsageScope = computed(() => {
			return (uiStore.modalsById["selectCredential"]?.data)?.usageScope === "instance" ? "instance" : void 0;
		});
		const isListLoading = computed(() => loading.value || typeAvailabilityPoliciesStore.isLoading);
		onMounted(async () => {
			try {
				await credentialsStore.fetchCredentialTypes(false);
			} catch (e) {}
			loading.value = false;
		});
		watch(isListLoading, (isLoading) => {
			if (isLoading) return;
			setTimeout(() => {
				if (selectRef.value) selectRef.value.focus();
			}, 0);
		});
		const allSelectableCredentialTypes = computed(() => credentialsStore.allCredentialTypes.filter((credentialType) => !credentialType.hidden && !credentialType.name.startsWith("chatHub")));
		function toOption(type) {
			const usability = getCredentialTypeUsability(type.name);
			return {
				type,
				restricted: usability ? describeCredentialTypeUsability(usability, type.displayName) : null
			};
		}
		const optionRank = (option) => !option.restricted ? 0 : option.restricted.blocked ? 1 : 2;
		/**
		* Usable types first, then the types a policy blocks, then the types whose nodes it blocks.
		* The sort is stable and the store sorts the types by name, so each group keeps that order.
		* It does not depend on the search, so typing only filters.
		*/
		const credentialTypeOptions = computed(() => allSelectableCredentialTypes.value.map(toOption).toSorted((a, b) => optionRank(a) - optionRank(b)));
		const selectableCredentialTypes = computed(() => {
			const q = searchQuery.value.toLowerCase();
			if (!q) return credentialTypeOptions.value;
			return credentialTypeOptions.value.filter(({ type }) => type.displayName.toLowerCase().includes(q));
		});
		function filterCredentials(query) {
			searchQuery.value = query;
		}
		function onSelect(type) {
			if (getCredentialTypeRestriction(type)) return;
			selected.value = type;
		}
		const modalOpen = computed(() => uiStore.modalsById[CREDENTIAL_SELECT_MODAL_KEY]?.open === true);
		function closeDialog() {
			uiStore.closeModal(CREDENTIAL_SELECT_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		function openCredentialType() {
			closeDialog();
			uiStore.openNewCredential(selected.value, false, false, void 0, void 0, void 0, void 0, {
				instanceAiCredentialHelp: instanceAiCredentialHelp(),
				usageScope: presetUsageScope.value
			});
			const telemetryPayload = {
				credential_type: selected.value,
				source: "primary_menu",
				new_credential: true,
				workflow_id: workflowDocumentStore.value.workflowId
			};
			telemetry.track("User opened Credential modal", telemetryPayload);
			externalHooks.run("credentialsSelectModal.openCredentialType", telemetryPayload);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [isListLoading.value ? (openBlock(), createBlock(unref(DialogBody_default), { key: 0 }, {
					default: withCtx(() => [createVNode(unref(N8nSpinner_default))]),
					_: 1
				})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("credentialSelectModal.addNewCredential")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("div", null, [
							createVNode(unref(DialogDescription_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("credentialSelectModal.selectAnAppOrServiceToConnectTo")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nSelect_default), {
								ref_key: "selectRef",
								ref: selectRef,
								filterable: "",
								"default-first-option": "",
								placeholder: unref(i18n).baseText("credentialSelectModal.searchForApp"),
								size: "xlarge",
								"model-value": selected.value,
								"filter-method": filterCredentials,
								"data-test-id": "new-credential-type-select",
								"onUpdate:modelValue": onSelect,
								onVisibleChange: _cache[0] || (_cache[0] = (visible) => visible && (hasListOpened.value = true))
							}, {
								prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(selectableCredentialTypes.value, ({ type: credential, restricted }) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: credential.name,
										value: credential.name,
										label: credential.displayName,
										disabled: restricted?.blocked,
										filterable: "",
										"data-test-id": "new-credential-type-select-option",
										onMousedown: (event) => restricted?.blocked && event.preventDefault()
									}, {
										default: withCtx(() => [restricted ? (openBlock(), createElementBlock("div", {
											key: 0,
											class: normalizeClass(_ctx.$style.restrictedOption)
										}, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.restrictedName) }, toDisplayString(credential.displayName), 3), createBaseVNode("span", { class: normalizeClass(_ctx.$style.restrictedScope) }, [createVNode(unref(N8nText_default), {
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(restricted.scopeLabel), 1)]),
											_: 2
										}, 1024), hasListOpened.value ? (openBlock(), createBlock(CredentialTypeRestrictedMarker_default, {
											key: 0,
											name: credential.displayName,
											restriction: restricted.restriction,
											kind: restricted.kind,
											"scope-label": restricted.popoverScopeLabel,
											description: restricted.description,
											onContactAdmin: (audience) => unref(requestContactAdmin)(restricted.contactSubject, audience, restricted.kind)
										}, null, 8, [
											"name",
											"restriction",
											"kind",
											"scope-label",
											"description",
											"onContactAdmin"
										])) : createCommentVNode("", true)], 2)], 2)) : createCommentVNode("", true)]),
										_: 2
									}, 1032, [
										"value",
										"label",
										"disabled",
										"onMousedown"
									]);
								}), 128))]),
								_: 1
							}, 8, ["placeholder", "model-value"]),
							createVNode(unref(ContactAdminModal_default), {
								open: unref(isContactAdminOpen),
								"onUpdate:open": _cache[1] || (_cache[1] = ($event) => isRef(isContactAdminOpen) ? isContactAdminOpen.value = $event : null),
								kind: unref(contactAdmin).kind,
								"type-name": unref(contactAdmin).subject,
								audience: unref(contactAdmin).audience
							}, null, 8, [
								"open",
								"kind",
								"type-name",
								"audience"
							])
						])]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							label: unref(i18n).baseText("credentialSelectModal.continue"),
							float: "right",
							size: "large",
							disabled: !selected.value || !!unref(getCredentialTypeRestriction)(selected.value),
							"data-test-id": "new-credential-type-button",
							onClick: openCredentialType
						}, null, 8, ["label", "disabled"])]),
						_: 1
					})
				], 64))]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), [["__cssModules", { "$style": {
	restrictedOption: "_restrictedOption_1vhey_1",
	restrictedName: "_restrictedName_1vhey_8",
	restrictedScope: "_restrictedScope_1vhey_17"
} }]]);
export { CredentialsSelectModal_default as default };
