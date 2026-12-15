import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Lf as ref, Nd as computed, Rd as createSlots, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, FI as useI18n, Km as useTypeAvailability, TI as N8nIcon_default, Yp as useNodeTypesStore, Yv as useUIStore, fx as CREDENTIAL_EDIT_MODAL_KEY, r_ as AGENT_GUARDRAIL_MODAL_KEY } from "./app-l3tm443v.js";
import { u as toolRefToNode } from "./useAgentApprovalDestinationsEnabled-D3h39kVN.js";
import { t as AgentModal_default } from "./AgentModal-jfC0OY9z.js";
import { n as AgentToolConfigCredentialPicker_default, r as AgentToolConfigContent_default, t as AgentToolConfigTitleIcon_default } from "./AgentToolConfigTitleIcon-WB8P1HiT.js";
// src/features/agents/components/AgentToolConfigModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/agents/components/AgentToolConfigModal.vue
var AgentToolConfigModal_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "AgentToolConfigModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const nodeTypesStore = useNodeTypesStore();
		useTypeAvailability(() => props.data.projectId);
		const content = ref(null);
		const credentialPicker = ref(null);
		const formTitle = ref(initialTitle());
		const isRestricted = ref(false);
		const isOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const isCustomTool = computed(() => props.data.kind !== "mcpServer" && props.data.kind !== "registryMcpServer" && props.data.toolRef.type === "custom");
		const credentialModalOpen = computed(() => uiStore.modalsById[CREDENTIAL_EDIT_MODAL_KEY]?.open === true);
		const saveDisabled = computed(() => credentialModalOpen.value || isRestricted.value || props.data.kind === "registryMcpServer" && (content.value?.saveDisabled ?? true));
		const canRender = computed(() => {
			if (props.data.kind === "registryMcpServer") return true;
			if (props.data.kind === "mcpServer") return Boolean(props.data.initialNode);
			if (props.data.toolRef.type === "custom" || props.data.toolRef.type === "workflow") return true;
			return toolRefToNode(props.data.toolRef) !== null;
		});
		nodeTypesStore.loadNodeTypesIfNotLoaded();
		function initialTitle() {
			if (props.data.kind === "mcpServer" || props.data.kind === "registryMcpServer") return props.data.mcpServer.name;
			if (props.data.toolRef.type === "custom") return props.data.customTool?.descriptor.name ?? props.data.toolRef.id;
			return props.data.toolRef.name ?? "";
		}
		function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onOpenChange(open) {
			if (!open) closeDialog();
		}
		function handleInteractOutside(event) {
			if (credentialModalOpen.value) event.preventDefault();
		}
		function updateTitle(value) {
			formTitle.value = value;
			content.value?.changeTitle(value);
		}
		function handleConfirm() {
			if (content.value?.confirm()) closeDialog();
		}
		async function handleRemove() {
			if (await content.value?.remove()) closeDialog();
		}
		/**
		* A guardrail edit replaces this modal: close it (its data stays in the store,
		* the kept ref) and hand over to the guardrail modal. Its exit callback reopens
		* this modal with the same tool, so the form returns with live guardrail chips.
		*/
		function handleOpenGuardrail(request) {
			const data = props.data;
			if (data.kind === "mcpServer" || data.kind === "registryMcpServer") return;
			const wiring = data.guardrails;
			if (!wiring) return;
			const draftToolRef = content.value?.getToolDraft();
			closeDialog();
			uiStore.openModalWithData({
				name: AGENT_GUARDRAIL_MODAL_KEY,
				data: {
					guardrail: request.guardrail,
					...request.kind ? { kind: request.kind } : {},
					getGuardrails: wiring.getGuardrails,
					getTools: wiring.getTools,
					getApprovalConfigurations: wiring.getApprovalConfigurations,
					getApprovalContext: wiring.getApprovalContext,
					getProjectId: wiring.getProjectId,
					disabled: wiring.disabled,
					onUpdateGuardrails: wiring.onUpdateGuardrails,
					onExit: () => {
						uiStore.setModalData({
							name: props.modalName,
							data: {
								...data,
								draftToolRef,
								initialTab: "guardrails"
							}
						});
						uiStore.openModal(props.modalName);
					}
				}
			});
		}
		return (_ctx, _cache) => {
			return canRender.value ? (openBlock(), createBlock(AgentModal_default, {
				key: 0,
				open: isOpen.value,
				title: formTitle.value,
				"title-error": content.value?.titleError,
				"editable-title": !isCustomTool.value && !isRestricted.value,
				"trap-focus": !credentialModalOpen.value,
				"disable-outside-pointer-events": !credentialModalOpen.value,
				"data-testid": "agent-tool-config-modal",
				onInteractOutside: handleInteractOutside,
				"onUpdate:open": onOpenChange,
				"onUpdate:title": updateTitle
			}, createSlots({
				titlePrefix: withCtx(() => [createVNode(AgentToolConfigTitleIcon_default, { data: __props.data }, null, 8, ["data"])]),
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					disabled: saveDisabled.value,
					"data-testid": "agent-tool-config-save",
					onClick: handleConfirm
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.save")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: withCtx(() => [isOpen.value ? (openBlock(), createBlock(AgentToolConfigContent_default, {
					key: 0,
					ref_key: "content",
					ref: content,
					data: __props.data,
					onCredentialDeleted: closeDialog,
					"onUpdate:title": _cache[1] || (_cache[1] = ($event) => formTitle.value = $event),
					"onUpdate:restricted": _cache[2] || (_cache[2] = ($event) => isRestricted.value = $event),
					onRequestCredentialPicker: _cache[3] || (_cache[3] = ($event) => credentialPicker.value?.open()),
					onOpenGuardrail: handleOpenGuardrail
				}, null, 8, ["data"])) : createCommentVNode("", true)]),
				_: 2
			}, [content.value?.headerItem?.credentials?.length ? {
				name: "headerActions",
				fn: withCtx(() => [createVNode(AgentToolConfigCredentialPicker_default, {
					ref_key: "credentialPicker",
					ref: credentialPicker,
					item: content.value.headerItem,
					adapter: content.value.credentialAdapter,
					"show-connected-icon": Boolean(__props.data.onRemove),
					onSelectCredential: _cache[0] || (_cache[0] = (authType, credentialId) => content.value?.selectCredential(authType, credentialId))
				}, null, 8, [
					"item",
					"adapter",
					"show-connected-icon"
				])]),
				key: "0"
			} : void 0, __props.data.onRemove ? {
				name: "footerLeft",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					"data-testid": "agent-tool-config-remove",
					onClick: handleRemove
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "trash-2",
						size: 16
					})]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.builder.tools.remove")), 1)]),
					_: 1
				})]),
				key: "1"
			} : void 0]), 1032, [
				"open",
				"title",
				"title-error",
				"editable-title",
				"trap-focus",
				"disable-outside-pointer-events"
			])) : createCommentVNode("", true);
		};
	}
});
export { AgentToolConfigModal_default as default };
