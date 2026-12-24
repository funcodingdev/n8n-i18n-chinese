import { Af as openBlock, Cp as init_shared_esm_bundler, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, sf as createSlots, uf as createVNode, zf as useId } from "./vendor-DVQduz7e.js";
import { Ya as useInstanceAiSettingsStore, _L as SettingsRowConfigure_default, _d as SANDBOX_PROVIDER_LABELS, bL as SettingsRow_default, lz as N8nButton_default, nz as N8nTooltip_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as useEnvManagedSwitches } from "./useEnvManagedSwitches-D-LxnzAU.js";
import { t as useInstanceAiConfiguration } from "./useInstanceAiConfiguration-BOCZGyX2.js";
// src/features/ai/instanceAi/components/settings/SandboxSettingsRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/ai/instanceAi/components/settings/SandboxSettingsRow.vue
var SandboxSettingsRow_default = /* @__PURE__ */ defineComponent({
	__name: "SandboxSettingsRow",
	props: { disabled: {
		type: Boolean,
		default: false
	} },
	emits: ["configure", "enable"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const store = useInstanceAiSettingsStore();
		const { sandboxCredentialId, sandboxConfigured } = useInstanceAiConfiguration();
		const { envManagedReason, isSandboxLockedOff: isLockedOff } = useEnvManagedSwitches();
		const lockedReasonId = useId();
		/** Shown in place of the description while an env var keeps the sandbox off. */
		const lockedReason = computed(() => isLockedOff.value && !props.disabled ? envManagedReason("sandboxEnabled") : void 0);
		const isEnvironmentManaged = computed(() => !store.isProxyEnabled && !store.isCloudManaged && (store.settings?.sandboxEnvConfigured ?? false));
		const sandboxValue = computed(() => {
			if (isEnvironmentManaged.value) return i18n.baseText("instanceAi.onboarding.foundOnServer");
			if (sandboxCredentialId.value) return store.settings?.sandboxProvider === "daytona" ? SANDBOX_PROVIDER_LABELS.daytona : SANDBOX_PROVIDER_LABELS["n8n-sandbox"];
			return i18n.baseText("settings.n8nAgent.sandbox.env.value");
		});
		const sandboxDescription = computed(() => {
			if (isEnvironmentManaged.value) return {
				key: "settings.n8nAgent.sandbox.env.description",
				warning: false
			};
			if (sandboxCredentialId.value) return {
				key: "settings.n8nAgent.sandbox.set.description",
				warning: false
			};
			return {
				key: "settings.n8nAgent.sandbox.missing.description",
				warning: !props.disabled
			};
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsRow_default), {
				title: unref(i18n).baseText("settings.n8nAgent.sandbox.label"),
				clickable: !__props.disabled && unref(sandboxConfigured) && !isEnvironmentManaged.value,
				"data-test-id": "n8n-agent-sandbox-row",
				onClick: _cache[2] || (_cache[2] = ($event) => emit("configure"))
			}, createSlots({
				info: withCtx(() => [createVNode(unref(N8nText_default), {
					bold: "",
					size: "medium",
					color: "text-dark"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.n8nAgent.sandbox.label")), 1)]),
					_: 1
				}), lockedReason.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					id: unref(lockedReasonId),
					size: "small",
					color: "text-light",
					"data-test-id": "n8n-agent-sandbox-env-reason"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(lockedReason.value), 1)]),
					_: 1
				}, 8, ["id"])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: sandboxDescription.value.warning ? "warning" : "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(sandboxDescription.value.key)), 1)]),
					_: 1
				}, 8, ["color"]))]),
				_: 2
			}, [!__props.disabled ? {
				name: "action",
				fn: withCtx(() => [isEnvironmentManaged.value && !unref(sandboxConfigured) ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					"as-child": "",
					disabled: !lockedReason.value,
					content: lockedReason.value
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						size: "medium",
						label: unref(i18n).baseText("settings.n8nAgent.sandbox.enable"),
						disabled: unref(store).isSaving || unref(isLockedOff),
						"focusable-when-disabled": !!lockedReason.value,
						"aria-describedby": lockedReason.value ? unref(lockedReasonId) : void 0,
						"data-test-id": "n8n-agent-sandbox-enable",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("enable"))
					}, null, 8, [
						"label",
						"disabled",
						"focusable-when-disabled",
						"aria-describedby"
					])]),
					_: 1
				}, 8, ["disabled", "content"])) : isEnvironmentManaged.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: "text-light",
					"data-test-id": "n8n-agent-sandbox-env-value"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(sandboxValue.value), 1)]),
					_: 1
				})) : !unref(sandboxConfigured) ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 2,
					"as-child": "",
					disabled: !lockedReason.value,
					content: lockedReason.value
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						size: "medium",
						label: unref(i18n).baseText("settings.n8nAgent.sandbox.add"),
						disabled: unref(store).isSaving || unref(isLockedOff),
						"focusable-when-disabled": !!lockedReason.value,
						"aria-describedby": lockedReason.value ? unref(lockedReasonId) : void 0,
						"data-test-id": "n8n-agent-sandbox-add",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("configure"))
					}, null, 8, [
						"label",
						"disabled",
						"focusable-when-disabled",
						"aria-describedby"
					])]),
					_: 1
				}, 8, ["disabled", "content"])) : (openBlock(), createBlock(unref(SettingsRowConfigure_default), {
					key: 3,
					value: sandboxValue.value
				}, null, 8, ["value"]))]),
				key: "0"
			} : void 0]), 1032, ["title", "clickable"]);
		};
	}
});
export { SandboxSettingsRow_default as t };
