import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hf as h, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, CI as Dialog_default, CT as WORKFLOW_PUBLISH_MODAL_KEY, Om as useWorkflowsStore, ZL as N8nLink_default, bI as DialogFooter_default, bv as getActivatableTriggerNodes, eh as injectWorkflowDocumentStore, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, s as telemetry, s_ as useCredentialsStore, xI as DialogBody_default, xz as useI18n, yR as N8nCallout_default, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as generateVersionLabelFromId } from "./useWorkflowVersionLabel-C4bWY0Ov.js";
import { t as WorkflowVersionForm_default } from "./WorkflowVersionForm-DZ4g_MXt.js";
import { t as useWorkflowActivate } from "./useWorkflowActivate-ZhjwtqkB.js";
import "./utils-E2OJ9Y2A.js";
// src/features/workflows/components/WorkflowActivationErrorMessage.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/workflows/components/WorkflowActivationErrorMessage.vue
var WorkflowActivationErrorMessage_default = /* @__PURE__ */ defineComponent({
	__name: "WorkflowActivationErrorMessage",
	props: { message: {} },
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [
				createTextVNode(toDisplayString(unref(i18n).baseText("workflowActivator.showMessage.displayActivationError.message.errorDataNotUndefined")) + " ", 1),
				_cache[0] || (_cache[0] = createBaseVNode("br", null, null, -1)),
				createBaseVNode("i", null, toDisplayString(__props.message), 1)
			]);
		};
	}
});
// src/features/workflows/components/WorkflowPublishModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var PUBLISH_FORM_ID = "workflow-publish-form";
var WorkflowPublishModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WorkflowPublishModal",
	setup(__props) {
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_PUBLISH_MODAL_KEY]?.open === true);
		function closeDialog() {
			if (uiStore.modalsById["workflowPublish"]?.open !== true) return;
			uiStore.closeModal(WORKFLOW_PUBLISH_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const workflowsStore = useWorkflowsStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const credentialsStore = useCredentialsStore();
		const { showMessage, showError } = useToast();
		const workflowActivate = useWorkflowActivate();
		const publishing = ref(false);
		const publishForm = useTemplateRef("publishForm");
		const description = ref("");
		const versionName = ref("");
		const foundTriggers = computed(() => getActivatableTriggerNodes(workflowDocumentStore.value.workflowTriggerNodes));
		const containsTrigger = computed(() => {
			return foundTriggers.value.length > 0;
		});
		const wfHasAnyChanges = computed(() => {
			return workflowDocumentStore.value?.versionId !== workflowDocumentStore.value?.activeVersion?.versionId;
		});
		const isReattempt = computed(() => workflowDocumentStore.value.publicationStatus === "partial" || workflowDocumentStore.value.publicationStatus === "failed");
		const nodesWithValidationIssues = computed(() => workflowDocumentStore.value.publishBlockingNodes);
		const hasNodeIssues = computed(() => workflowDocumentStore.value.hasPublishBlockingIssues);
		const inputsDisabled = computed(() => {
			return !(wfHasAnyChanges.value || isReattempt.value) || !containsTrigger.value || hasNodeIssues.value || publishing.value;
		});
		const isPublishDisabled = computed(() => {
			return inputsDisabled.value || versionName.value.trim().length === 0;
		});
		const activeCalloutId = computed(() => {
			if (!containsTrigger.value) return "noTrigger";
			if (hasNodeIssues.value) return "nodeIssues";
			if (isReattempt.value) return "reattempt";
			if (!wfHasAnyChanges.value && !publishing.value) return "noChanges";
			return null;
		});
		function onModalOpened() {
			publishForm.value?.focusInput();
		}
		onMounted(() => {
			const currentVersionData = workflowDocumentStore.value?.versionData;
			if (!versionName.value) {
				if (currentVersionData?.name) versionName.value = currentVersionData.name;
				else versionName.value = generateVersionLabelFromId(workflowDocumentStore.value?.versionId ?? "");
			}
			if (!description.value && currentVersionData?.description) description.value = currentVersionData.description;
		});
		watch(modalOpen, (open) => {
			if (!open) return;
			nextTick(() => {
				nextTick(() => {
					onModalOpened();
				});
			});
		}, { immediate: true });
		function findManagedOpenAiCredentialId(usedCredentials) {
			return Object.keys(usedCredentials).find((credentialId) => {
				const credential = credentialsStore.state.credentials[credentialId];
				return credential?.isManaged && credential.type === "openAiApi";
			});
		}
		function hasActiveNodeUsingCredential(nodes, credentialId) {
			return nodes.some((node) => node?.credentials?.["openAiApi"]?.id === credentialId && !node.disabled);
		}
		/**
		* Determines if the warning for free AI credits should be shown in the workflow.
		*
		* This computed property evaluates whether to display a warning about free AI credits
		* in the workflow. The warning is shown when both conditions are met:
		* 1. The workflow uses managed OpenAI API credentials
		* 2. Those credentials are associated with at least one enabled node
		*
		*/
		const shouldShowFreeAiCreditsWarning = computed(() => {
			const usedCredentials = workflowDocumentStore.value?.usedCredentials;
			if (!usedCredentials) return false;
			const managedOpenAiCredentialId = findManagedOpenAiCredentialId(usedCredentials);
			if (!managedOpenAiCredentialId) return false;
			return hasActiveNodeUsingCredential(workflowDocumentStore.value?.allNodes ?? [], managedOpenAiCredentialId);
		});
		async function displayActivationError() {
			let errorMessage;
			try {
				const errorData = await workflowsStore.getActivationError(workflowDocumentStore.value.workflowId);
				if (errorData === void 0) errorMessage = i18n.baseText("workflowActivator.showMessage.displayActivationError.message.errorDataUndefined");
				else errorMessage = h(WorkflowActivationErrorMessage_default, { message: errorData });
			} catch {
				errorMessage = i18n.baseText("workflowActivator.showMessage.displayActivationError.message.catchBlock");
			}
			showMessage({
				title: i18n.baseText("workflowActivator.showMessage.displayActivationError.title"),
				message: errorMessage,
				type: "warning",
				duration: 0
			});
		}
		function onPublishSucceeded() {
			publishing.value = false;
			workflowDocumentStore.value?.setVersionData({
				versionId: workflowDocumentStore.value?.versionId ?? "",
				name: versionName.value,
				description: description.value
			});
			if (shouldShowFreeAiCreditsWarning.value) showMessage({
				title: i18n.baseText("freeAi.credits.showWarning.workflow.activation.title"),
				message: i18n.baseText("freeAi.credits.showWarning.workflow.activation.description"),
				type: "warning",
				duration: 0
			});
			telemetry.track("User published version from canvas", { workflow_id: workflowDocumentStore.value.workflowId });
			closeDialog();
		}
		async function handlePublish() {
			if (isPublishDisabled.value) return;
			const versionId = workflowDocumentStore.value?.versionId ?? "";
			publishing.value = true;
			try {
				const { success, errorHandled } = await workflowActivate.publishWorkflow(workflowDocumentStore.value.workflowId, versionId, {
					name: versionName.value,
					description: description.value
				});
				if (success) onPublishSucceeded();
				else if (!errorHandled) await displayActivationError();
			} catch (error) {
				showError(error, i18n.baseText("workflowActivator.showError.title", { interpolate: { newStateName: "published" } }));
			} finally {
				publishing.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: unref(i18n).baseText("workflows.publishModal.title"),
				"close-on-overlay-click": false,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { "data-test-id": "workflowPublish-modal" }, {
					default: withCtx(() => [createBaseVNode("form", {
						id: PUBLISH_FORM_ID,
						onSubmit: withModifiers(handlePublish, ["prevent"])
					}, [activeCalloutId.value === "noTrigger" ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "danger",
						icon: "status-error",
						"data-test-id": "workflow-publish-callout-no-trigger"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.publishModal.noTriggerMessage")), 1)]),
						_: 1
					})) : activeCalloutId.value === "nodeIssues" ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 1,
						theme: "danger",
						icon: "status-error",
						"data-test-id": "workflow-publish-callout-node-issues"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowActivator.showMessage.activeChangedNodesIssuesExistTrue.title", {
							interpolate: { count: nodesWithValidationIssues.value.length },
							adjustToNumber: nodesWithValidationIssues.value.length
						})) + " ", 1), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.nodeLinks) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(nodesWithValidationIssues.value, (node) => {
							return openBlock(), createElementBlock("li", { key: node.id }, [createVNode(unref(N8nLink_default), {
								size: "small",
								to: `/workflow/${unref(workflowDocumentStore).workflowId}/${node.id}`,
								onClick: closeDialog
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(node.name), 1)]),
								_: 2
							}, 1032, ["to"])]);
						}), 128))], 2)]),
						_: 1
					})) : activeCalloutId.value === "reattempt" ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 2,
						theme: "info",
						"data-test-id": "workflow-publish-callout-reattempt"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.publishModal.reattempt")), 1)]),
						_: 1
					})) : activeCalloutId.value === "noChanges" ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 3,
						theme: "warning",
						"data-test-id": "workflow-publish-callout-no-changes"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.publishModal.noChanges")), 1)]),
						_: 1
					})) : createCommentVNode("", true), createVNode(WorkflowVersionForm_default, {
						ref_key: "publishForm",
						ref: publishForm,
						"version-name": versionName.value,
						"onUpdate:versionName": _cache[0] || (_cache[0] = ($event) => versionName.value = $event),
						description: description.value,
						"onUpdate:description": _cache[1] || (_cache[1] = ($event) => description.value = $event),
						disabled: inputsDisabled.value,
						"version-name-test-id": "workflow-publish-version-name-input",
						"description-test-id": "workflow-publish-description-input",
						onSubmit: handlePublish
					}, null, 8, [
						"version-name",
						"description",
						"disabled"
					])], 32)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						disabled: publishing.value,
						label: unref(i18n).baseText("generic.cancel"),
						"data-test-id": "workflow-publish-cancel-button",
						onClick: closeDialog
					}, null, 8, ["disabled", "label"]), createVNode(unref(N8nButton_default), {
						type: "submit",
						form: PUBLISH_FORM_ID,
						disabled: isPublishDisabled.value,
						loading: publishing.value,
						label: unref(i18n).baseText("workflows.publish"),
						"data-test-id": "workflow-publish-button"
					}, null, 8, [
						"disabled",
						"loading",
						"label"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { nodeLinks: "_nodeLinks_1kc7l_1" } }]]);
export { WorkflowPublishModal_default as default };
