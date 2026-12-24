import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $h as RestrictedTypeCallout_default, AI as N8nInlineTextEdit_default, CI as Dialog_default, TI as DialogHeader_default, bI as DialogFooter_default, dp as NodeIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { t as NodeToolSettingsContent_default } from "./NodeToolSettingsContent-BTCOJbn3.js";
import { n as useChatToolRestriction } from "./useChatToolRestriction-DrwaB-wI.js";
// src/features/ai/chatHub/components/ToolSettingsModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ToolSettingsModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ToolSettingsModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const { isRestricted, restriction, typeName } = useChatToolRestriction(() => props.data.node?.type);
		const contentRef = ref(null);
		const isValid = ref(false);
		const nodeName = ref(props.data.node?.name ?? "");
		async function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		function handleConfirm() {
			const currentNode = contentRef.value?.node;
			if (!currentNode) return;
			props.data.onConfirm(currentNode);
			closeDialog();
		}
		function handleCancel() {
			closeDialog();
		}
		function handleChangeName(name) {
			contentRef.value?.handleChangeName(name);
		}
		function handleValidUpdate(valid) {
			isValid.value = valid;
		}
		function handleNodeNameUpdate(name) {
			nodeName.value = name;
		}
		return (_ctx, _cache) => {
			return __props.data.node ? (openBlock(), createBlock(unref(Dialog_default), {
				key: 0,
				open: modalOpen.value,
				size: "2xlarge",
				stacked: __props.data.stacked === true,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [contentRef.value?.nodeTypeDescription ? (openBlock(), createBlock(NodeIcon_default, {
							key: 0,
							"node-type": contentRef.value.nodeTypeDescription,
							size: 24,
							circle: true,
							class: normalizeClass(_ctx.$style.icon)
						}, null, 8, ["node-type", "class"])) : createCommentVNode("", true), createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createVNode(unref(N8nInlineTextEdit_default), {
								"model-value": nodeName.value,
								"read-only": unref(isRestricted),
								"max-width": 400,
								class: normalizeClass(_ctx.$style.title),
								"onUpdate:modelValue": handleChangeName
							}, null, 8, [
								"model-value",
								"read-only",
								"class"
							])]),
							_: 1
						})], 2)]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.contentWrapper) }, [unref(isRestricted) ? (openBlock(), createBlock(unref(RestrictedTypeCallout_default), {
							key: 0,
							"telemetry-source": "chat_hub_tool_settings",
							surface: "chatTool",
							"type-name": unref(typeName),
							restriction: unref(restriction),
							class: normalizeClass(_ctx.$style.callout)
						}, null, 8, [
							"type-name",
							"restriction",
							"class"
						])) : createCommentVNode("", true), createVNode(NodeToolSettingsContent_default, {
							ref_key: "contentRef",
							ref: contentRef,
							"initial-node": __props.data.node,
							"existing-tool-names": __props.data.existingToolNames,
							"read-only": unref(isRestricted),
							"onUpdate:valid": handleValidUpdate,
							"onUpdate:nodeName": handleNodeNameUpdate
						}, null, 8, [
							"initial-node",
							"existing-tool-names",
							"read-only"
						])], 2)]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
							variant: "outline",
							onClick: handleCancel
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatHub.toolSettings.cancel")), 1)]),
							_: 1
						}), createVNode(unref(N8nButton_default), {
							variant: "solid",
							disabled: !isValid.value || unref(isRestricted),
							"data-test-id": "chat-tool-settings-save",
							onClick: handleConfirm
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("chatHub.toolSettings.confirm")), 1)]),
							_: 1
						}, 8, ["disabled"])], 2)]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open", "stacked"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_1amj5_1",
	icon: "_icon_1amj5_8",
	title: "_title_1amj5_13",
	footer: "_footer_1amj5_18",
	callout: "_callout_1amj5_24",
	contentWrapper: "_contentWrapper_1amj5_30"
} }]]);
export { ToolSettingsModal_default as default };
