import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Ro as useRouter, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { t as useMcpJsonNudgeEligibility } from "./useMcpJsonNudgeEligibility-DUShuyjq.js";
import { BE as useTelemetry, HS as TELEMETRY_EVENT, Jt as MCP_JSON_NUDGE_MODAL_KEY, SF as Dialog_default, Un as McpClientLogoCards_default, YI as Checkbox_default, aL as createEventBus, ar as MCP_SETTINGS_VIEW, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, nR as N8nText_default, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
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
