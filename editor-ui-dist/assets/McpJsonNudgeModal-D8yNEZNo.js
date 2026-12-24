import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wo as useRouter, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, op as ref, rf as createBaseVNode, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { t as useMcpJsonNudgeEligibility } from "./useMcpJsonNudgeEligibility-b5J5evlB.js";
import { $L as Checkbox_default, CI as Dialog_default, Dn as MCP_SETTINGS_VIEW, OC as TELEMETRY_EVENT, OD as useTelemetry, bI as DialogFooter_default, dn as McpClientLogoCards_default, fz as _plugin_vue_export_helper_default, ht as MCP_JSON_NUDGE_MODAL_KEY, lz as N8nButton_default, sz as N8nText_default, uR as createEventBus, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
// src/experiments/mcpJsonNudge/components/McpJsonNudgeModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpJsonNudgeModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "McpJsonNudgeModal",
	props: { data: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const telemetry = useTelemetry();
		const eligibility = useMcpJsonNudgeEligibility();
		const uiStore = useUIStore();
		const modalBus = createEventBus();
		const modalOpen = computed(() => uiStore.modalsById[MCP_JSON_NUDGE_MODAL_KEY]?.open === true);
		const closedByAction = ref(false);
		const dontShowAgain = ref(false);
		const TITLE_KEY_BY_SURFACE = {
			export: "experiments.mcpJsonNudge.modal.export.title",
			import_file: "experiments.mcpJsonNudge.modal.import.title",
			import_url: "experiments.mcpJsonNudge.modal.import.title",
			copy: "experiments.mcpJsonNudge.modal.copy.title",
			paste: "experiments.mcpJsonNudge.modal.paste.title"
		};
		const title = computed(() => i18n.baseText(TITLE_KEY_BY_SURFACE[props.data.surface]));
		function onDontShowAgainChange(value) {
			dontShowAgain.value = value;
			if (value) {
				telemetry.track(TELEMETRY_EVENT.MCP.MCP_NUDGE_OPTED_OUT, { surface: props.data.surface });
				eligibility.dismissForever();
			}
		}
		async function closeDialog() {
			uiStore.closeModal(MCP_JSON_NUDGE_MODAL_KEY);
			modalBus.emit("closed");
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		function onConnect() {
			closedByAction.value = true;
			telemetry.track(TELEMETRY_EVENT.MCP.MCP_NUDGE_CONNECT_CLICKED, { surface: props.data.surface });
			router.push({ name: MCP_SETTINGS_VIEW });
			closeDialog();
		}
		function onSkip() {
			closedByAction.value = true;
			telemetry.track(TELEMETRY_EVENT.MCP.MCP_NUDGE_SKIPPED, { surface: props.data.surface });
			props.data.onContinue?.();
			closeDialog();
		}
		function onModalClosed() {
			if (!closedByAction.value) {
				telemetry.track(TELEMETRY_EVENT.MCP.MCP_NUDGE_DISMISSED, { surface: props.data.surface });
				props.data.onContinue?.();
			}
		}
		onMounted(() => {
			modalBus.on("closed", onModalClosed);
		});
		onBeforeUnmount(() => {
			modalBus.off("closed", onModalClosed);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: title.value,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(McpClientLogoCards_default), { class: normalizeClass(_ctx.$style.logoCards) }, null, 8, ["class"]), createVNode(unref(N8nText_default), { color: "text-base" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("experiments.mcpJsonNudge.modal.body")), 1)]),
						_: 1
					})]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(Checkbox_default), {
						"model-value": dontShowAgain.value,
						"data-test-id": "mcp-json-nudge-dont-show-again",
						"onUpdate:modelValue": onDontShowAgainChange
					}, {
						label: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.dontShowAgain")), 1)]),
						_: 1
					}, 8, ["model-value"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						label: unref(i18n).baseText("experiments.mcpJsonNudge.modal.skip"),
						"data-test-id": "mcp-json-nudge-skip-button",
						onClick: onSkip
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						variant: "solid",
						size: "small",
						label: unref(i18n).baseText("experiments.mcpJsonNudge.modal.connect"),
						"data-test-id": "mcp-json-nudge-connect-button",
						onClick: onConnect
					}, null, 8, ["label"])], 2)], 2)]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	logoCards: "_logoCards_1bqc4_2",
	footer: "_footer_1bqc4_9",
	actions: "_actions_1bqc4_17"
} }]]);
export { McpJsonNudgeModal_default as default };
