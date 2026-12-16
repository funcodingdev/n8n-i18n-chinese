import { $d as createElementBlock, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler, xf as onUnmounted, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { BE as useTelemetry, Ip as useNodeHelpers, SF as Dialog_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, jg as useCredentialsStore, sR as _plugin_vue_export_helper_default, wm as injectWorkflowDocumentStore, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
import { n as AppsRequiringCredsNotice_default, r as useCredentialSetupState, t as SetupTemplateFormStep_default } from "./SetupTemplateFormStep-YAgTkI5e.js";
// src/features/workflows/templates/composables/useSetupWorkflowCredentialsModalState.ts
init_runtime_core_esm_bundler();
var useSetupWorkflowCredentialsModalState = () => {
	const credentialsStore = useCredentialsStore();
	const nodeHelpers = useNodeHelpers();
	const workflowDocumentStore = injectWorkflowDocumentStore();
	const workflowNodes = computed(() => {
		return workflowDocumentStore.value?.allNodes ?? [];
	});
	const { appCredentials, credentialOverrides, credentialUsages, credentialsByKey, numFilledCredentials, selectedCredentialIdByKey, setSelectedCredentialId, unsetSelectedCredential } = useCredentialSetupState(workflowNodes);
	/**
	* Selects initial credentials. For existing workflows this means using
	* the credentials that are already set on the nodes.
	*/
	const setInitialCredentialSelection = () => {
		selectedCredentialIdByKey.value = {};
		for (const credUsage of credentialUsages.value) {
			const credential = credentialsStore.getCredentialsByType(credUsage.credentialType).find((cred) => cred.name === credUsage.credentialName);
			if (!credential) continue;
			selectedCredentialIdByKey.value[credUsage.key] = credential.id;
		}
	};
	/**
	* Sets the given credential to all nodes that use it.
	*/
	const setCredential = (credentialKey, credentialId) => {
		setSelectedCredentialId(credentialKey, credentialId);
		const usages = credentialsByKey.value.get(credentialKey);
		if (!usages) return;
		const credential = {
			id: credentialId,
			name: credentialsStore.getCredentialById(credentialId)?.name
		};
		usages.usedBy.forEach((node) => {
			workflowDocumentStore.value?.updateNodeProperties({
				name: node.name,
				properties: { credentials: {
					...node.credentials,
					[usages.credentialType]: credential
				} }
			});
			nodeHelpers.updateNodeCredentialIssuesByName(node.name);
		});
		setInitialCredentialSelection();
	};
	/**
	* Removes given credential from all nodes that use it.
	*/
	const unsetCredential = (credentialKey) => {
		unsetSelectedCredential(credentialKey);
		const usages = credentialsByKey.value.get(credentialKey);
		if (!usages) return;
		usages.usedBy.forEach((node) => {
			const credentials = { ...node.credentials };
			delete credentials[usages.credentialType];
			workflowDocumentStore.value?.updateNodeProperties({
				name: node.name,
				properties: { credentials }
			});
			nodeHelpers.updateNodeCredentialIssuesByName(node.name);
		});
		setInitialCredentialSelection();
	};
	return {
		appCredentials,
		credentialOverrides,
		credentialUsages,
		credentialsByKey,
		numFilledCredentials,
		selectedCredentialIdByKey,
		setInitialCredentialSelection,
		setCredential,
		unsetCredential
	};
};
// src/features/workflows/templates/components/SetupWorkflowCredentialsModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SetupWorkflowCredentialsModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SetupWorkflowCredentialsModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const uiStore = useUIStore();
		const props = __props;
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		function closeDialog() {
			if (uiStore.modalsById[props.modalName]?.open !== true) return;
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const modalTitle = computed(() => {
			if (props.data?.source === "builder") return i18n.baseText("setupCredentialsModal.title.builder");
			return i18n.baseText("setupCredentialsModal.title");
		});
		const { appCredentials, credentialUsages, numFilledCredentials, selectedCredentialIdByKey, setInitialCredentialSelection, setCredential, unsetCredential } = useSetupWorkflowCredentialsModalState();
		onMounted(() => {
			setInitialCredentialSelection();
			telemetry.track("User opened cred setup", { source: props.data?.source ?? "canvas" });
		});
		onUnmounted(() => {
			telemetry.track("User closed cred setup", {
				completed: numFilledCredentials.value === credentialUsages.value.length,
				creds_filled: numFilledCredentials.value,
				creds_needed: credentialUsages.value.length,
				workflow_id: workflowDocumentStore.value.workflowId,
				source: props.data?.source ?? "canvas"
			});
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "xlarge",
				header: modalTitle.value,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { "data-test-id": `${__props.modalName}-modal` }, {
					default: withCtx(() => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.notice),
						"data-test-id": "info-callout"
					}, [createVNode(AppsRequiringCredsNotice_default, {
						"app-credentials": unref(appCredentials),
						source: props.data?.source
					}, null, 8, ["app-credentials", "source"])], 2), createBaseVNode("div", null, [createBaseVNode("ol", { class: normalizeClass(_ctx.$style.appCredentialsContainer) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(credentialUsages), (credentials, index) => {
						return openBlock(), createBlock(SetupTemplateFormStep_default, {
							key: credentials.key,
							class: normalizeClass(_ctx.$style.appCredential),
							order: index + 1,
							credentials,
							"credential-modal-append-to-body": "",
							"selected-credential-id": unref(selectedCredentialIdByKey)[credentials.key],
							source: props.data?.source,
							onCredentialSelected: _cache[0] || (_cache[0] = ($event) => unref(setCredential)($event.credentialUsageKey, $event.credentialId)),
							onCredentialDeselected: _cache[1] || (_cache[1] = ($event) => unref(unsetCredential)($event.credentialUsageKey))
						}, null, 8, [
							"class",
							"order",
							"credentials",
							"selected-credential-id",
							"source"
						]);
					}), 128))], 2)])]),
					_: 1
				}, 8, ["data-test-id"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
						size: "large",
						label: unref(i18n).baseText("templateSetup.continue.button"),
						disabled: unref(numFilledCredentials) === 0,
						"data-test-id": "continue-button",
						onClick: closeDialog
					}, null, 8, ["label", "disabled"])], 2)]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	notice: "_notice_haxil_1",
	appCredentialsContainer: "_appCredentialsContainer_haxil_5",
	appCredential: "_appCredential_haxil_5",
	footer: "_footer_haxil_17"
} }]]);
export { SetupWorkflowCredentialsModal_default as default };
