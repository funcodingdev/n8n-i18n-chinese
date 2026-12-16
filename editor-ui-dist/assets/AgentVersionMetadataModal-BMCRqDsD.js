import { $f as ref, Cf as openBlock, Ff as useTemplateRef, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { WA as WORKFLOW_VERSION_DESCRIPTION_MAX_LENGTH, eb as useUIStore, gR as useI18n, iR as N8nButton_default, nR as N8nText_default, oR as N8nIcon_default, uv as AGENT_N8N_CHAT_VIEW } from "./app-CZfoQdN6.js";
import { t as generateVersionLabelFromId } from "./useWorkflowVersionLabel-D2nTI8Tf.js";
import { t as WorkflowVersionForm_default } from "./WorkflowVersionForm-B9_0wuS6.js";
import { t as AgentModal_default } from "./AgentModal-DpIk8BoL.js";
// src/features/agents/components/AgentVersionMetadataModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/AgentVersionMetadataModal.vue
var AgentVersionMetadataModal_default = /* @__PURE__ */ defineComponent({
	__name: "AgentVersionMetadataModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const router = useRouter();
		const open = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const canTalkToAgent = computed(() => props.data.mode === "publish" && !!props.data.n8nChatAgentId);
		const versionForm = useTemplateRef("versionForm");
		const name = ref(props.data.name?.trim() ? props.data.name : generateVersionLabelFromId(props.data.versionId));
		const description = ref(props.data.description ?? "");
		const submitting = ref(false);
		const submittingAction = ref("submit");
		const error = ref("");
		const isSubmitDisabled = computed(() => submitting.value || name.value.trim().length === 0);
		const title = computed(() => i18n.baseText(props.data.mode === "publish" ? "agents.versionHistory.metadata.publishTitle" : "agents.versionHistory.metadata.editTitle"));
		function close() {
			if (submitting.value) return;
			uiStore.closeModal(props.modalName);
			props.data.onClose(false);
		}
		async function submit(action = "submit") {
			if (isSubmitDisabled.value) return;
			error.value = "";
			if (name.value.length > 128 || description.value.length > 2048) {
				error.value = i18n.baseText("agents.versionHistory.metadata.tooLong", { interpolate: {
					nameMax: 128,
					descriptionMax: WORKFLOW_VERSION_DESCRIPTION_MAX_LENGTH
				} });
				return;
			}
			const chatTab = action === "publishAndTalk" && props.data.n8nChatAgentId ? window.open("", "_blank") : null;
			if (chatTab) chatTab.opener = null;
			let chatOpened = false;
			submittingAction.value = action;
			submitting.value = true;
			try {
				if (await props.data.onSubmit({
					name: name.value.trim(),
					description: description.value || null
				})) {
					uiStore.closeModal(props.modalName);
					props.data.onClose(true);
					if (chatTab && props.data.n8nChatAgentId) {
						chatTab.location.href = router.resolve({
							name: AGENT_N8N_CHAT_VIEW,
							params: { agentId: props.data.n8nChatAgentId }
						}).href;
						chatOpened = true;
					}
				}
			} finally {
				submitting.value = false;
				if (chatTab && !chatOpened) chatTab.close();
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: open.value,
				title: title.value,
				busy: submitting.value,
				"show-cancel": !canTalkToAgent.value,
				size: "large",
				"data-testid": "agent-version-metadata-modal",
				"onUpdate:open": _cache[5] || (_cache[5] = ($event) => !$event && close())
			}, createSlots({
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: canTalkToAgent.value ? "outline" : "solid",
					loading: submitting.value && submittingAction.value === "submit",
					disabled: isSubmitDisabled.value,
					"data-testid": "agent-version-metadata-submit",
					onClick: _cache[3] || (_cache[3] = ($event) => submit())
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(__props.data.mode === "publish" ? "agents.publish.button.publish" : "generic.save")), 1)]),
					_: 1
				}, 8, [
					"variant",
					"loading",
					"disabled"
				]), canTalkToAgent.value ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					loading: submitting.value && submittingAction.value === "publishAndTalk",
					disabled: isSubmitDisabled.value,
					"data-testid": "agent-version-metadata-publish-and-talk",
					onClick: _cache[4] || (_cache[4] = ($event) => submit("publishAndTalk"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.versionHistory.metadata.publishAndTalkToAgent")) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "external-link",
						size: "small",
						"aria-hidden": "true"
					})]),
					_: 1
				}, 8, ["loading", "disabled"])) : createCommentVNode("", true)]),
				default: withCtx(() => [createVNode(WorkflowVersionForm_default, {
					ref_key: "versionForm",
					ref: versionForm,
					"version-name": name.value,
					"onUpdate:versionName": _cache[0] || (_cache[0] = ($event) => name.value = $event),
					description: description.value,
					"onUpdate:description": _cache[1] || (_cache[1] = ($event) => description.value = $event),
					"name-required": true,
					disabled: submitting.value,
					"version-name-test-id": "agent-version-name",
					"description-test-id": "agent-version-description",
					onFocusinOnce: _cache[2] || (_cache[2] = ($event) => versionForm.value?.focusInput()),
					onSubmit: submit
				}, null, 8, [
					"version-name",
					"description",
					"disabled"
				]), error.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					color: "danger",
					role: "alert"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(error.value), 1)]),
					_: 1
				})) : createCommentVNode("", true)]),
				_: 2
			}, [canTalkToAgent.value ? {
				name: "footerLeft",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					disabled: submitting.value,
					"data-testid": "agent-version-metadata-cancel",
					onClick: close
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				key: "0"
			} : void 0]), 1032, [
				"open",
				"title",
				"busy",
				"show-cancel"
			]);
		};
	}
});
export { AgentVersionMetadataModal_default as default };
