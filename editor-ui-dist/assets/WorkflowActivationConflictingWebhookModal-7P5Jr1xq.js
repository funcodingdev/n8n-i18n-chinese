import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, SF as Dialog_default, bF as DialogBody_default, eb as useUIStore, iR as N8nButton_default, kw as WORKFLOW_ACTIVATION_CONFLICTING_WEBHOOK_MODAL_KEY, nR as N8nText_default, pL as N8nCallout_default, qI as N8nLink_default, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
// src/features/workflows/components/WorkflowActivationConflictingWebhookModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { "data-test-id": "conflicting-webhook-path" };
var WorkflowActivationConflictingWebhookModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WorkflowActivationConflictingWebhookModal",
	props: { data: {} },
	setup(__props) {
		const uiStore = useUIStore();
		const rootStore = useRootStore();
		const { data } = __props;
		const webhookUrl = computed(() => {
			return rootStore.webhookUrl;
		});
		const webhookTypeUi = computed(() => {
			const suggestionBase = " and activate this one, or ";
			if (data.triggerType === "n8n-nodes-base.formTrigger") return {
				title: "Form",
				callout: "form trigger",
				suggestion: suggestionBase + "adjust the following URL path in either workflow:"
			};
			if (data.triggerType === "@n8n/n8n-nodes-langchain.chatTrigger") return {
				title: "Chat",
				callout: "chat trigger",
				suggestion: suggestionBase + "insert a new Chat Trigger node in either workflow:"
			};
			if (data.triggerType === "n8n-nodes-base.webhook") return {
				title: "Webhook",
				callout: "webhook trigger",
				suggestion: suggestionBase + "adjust the following URL path in either workflow:"
			};
			return {
				title: "Trigger",
				callout: "trigger",
				suggestion: suggestionBase + "insert a new trigger node of the same type in either workflow:"
			};
		});
		const workflowUrl = computed(() => {
			return rootStore.urlBaseEditor + "workflow/" + data.workflowId;
		});
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_ACTIVATION_CONFLICTING_WEBHOOK_MODAL_KEY]?.open === true);
		const onClick = async () => {
			if (uiStore.modalsById["workflowActivationConflictingWebhook"]?.open !== true) return;
			uiStore.closeModal(WORKFLOW_ACTIVATION_CONFLICTING_WEBHOOK_MODAL_KEY);
		};
		function onDialogOpenUpdate(open) {
			if (!open) onClick();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "large",
				stacked: "",
				header: `Conflicting ${webhookTypeUi.value.title} Path`,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), {
					class: normalizeClass(_ctx.$style.body),
					"data-test-id": "workflowActivationConflictingWebhook-modal"
				}, {
					default: withCtx(() => [
						createVNode(unref(N8nCallout_default), {
							theme: "danger",
							"data-test-id": "conflicting-webhook-callout"
						}, {
							default: withCtx(() => [createTextVNode(" A " + toDisplayString(webhookTypeUi.value.callout) + " '" + toDisplayString(unref(data).node) + "' in the workflow '" + toDisplayString(unref(data).workflowName) + "' uses a conflicting URL path, so this workflow cannot be activated ", 1)]),
							_: 1
						}),
						createBaseVNode("div", null, [createBaseVNode("div", null, [
							createVNode(unref(N8nText_default), { color: "text-base" }, {
								default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode(" You can deactivate ", -1)])]),
								_: 1
							}),
							createVNode(unref(N8nLink_default), {
								to: workflowUrl.value,
								underline: true
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(data).workflowName), 1)]),
								_: 1
							}, 8, ["to"]),
							_cache[1] || (_cache[1] = createTextVNode(" " + toDisplayString(" ") + " ", -1)),
							createVNode(unref(N8nText_default), {
								color: "text-base",
								"data-test-id": "conflicting-webhook-suggestion"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(webhookTypeUi.value.suggestion), 1)]),
								_: 1
							})
						])]),
						createBaseVNode("div", _hoisted_1, [createVNode(unref(N8nText_default), { color: "text-light" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(webhookUrl.value) + "/", 1)]),
							_: 1
						}), createVNode(unref(N8nText_default), {
							color: "text-dark",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(data).webhookPath), 1)]),
							_: 1
						})])
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						label: "Done",
						size: "medium",
						float: "right",
						"data-test-id": "close-button",
						onClick
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { body: "_body_1d4ba_1" } }]]);
export { WorkflowActivationConflictingWebhookModal_default as default };
