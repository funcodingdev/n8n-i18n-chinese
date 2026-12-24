import { Af as openBlock, Bf as useModel, _f as init_runtime_core_esm_bundler, bf as mergeModels, ff as defineComponent, if as createBlock, nf as computed } from "./vendor-DVQduz7e.js";
import { MD as useSettingsStore, Ya as useInstanceAiSettingsStore, gd as MODEL_TRAINING_ENV_VAR, sd as INSTANCE_AI_PERMISSIONS_ENV_VAR, ud as INSTANCE_AI_SWITCH_ENV_VARS, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as InstanceAiOnboardingWizard_default } from "./InstanceAiOnboardingWizard-Cdr8Hm8j.js";
// src/features/ai/instanceAi/components/settings/ConnectionDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/ai/instanceAi/components/settings/ConnectionDialog.vue
var ConnectionDialog_default = /* @__PURE__ */ defineComponent({
	__name: "ConnectionDialog",
	props: /*@__PURE__*/ mergeModels({
		kind: {},
		setup: {
			type: Boolean,
			default: false
		}
	}, {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["saved"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const open = useModel(__props, "open");
		const props = __props;
		const emit = __emit;
		const setupSequence = [
			"model",
			"sandbox",
			"search",
			"done"
		];
		function handleAdvance() {
			emit("saved");
			if (!props.setup) open.value = false;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(InstanceAiOnboardingWizard_default, {
				open: open.value,
				step: __props.kind,
				"edit-mode": true,
				"allow-unchanged": __props.setup,
				sequence: setupSequence,
				"model-value": "",
				"sandbox-value": "",
				"search-value": "",
				"compose-fast-path": false,
				surface: "settings",
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				onAdvance: handleAdvance
			}, null, 8, [
				"open",
				"step",
				"allow-unchanged"
			]);
		};
	}
});
// src/features/ai/instanceAi/composables/useEnvManagedSwitches.ts
init_runtime_core_esm_bundler();
/** Admin settings that an env var sets, which the settings page shows as locked. */
function useEnvManagedSwitches() {
	const i18n = useI18n();
	const store = useInstanceAiSettingsStore();
	const settingsStore = useSettingsStore();
	function lockReason(envVar) {
		return i18n.baseText("settings.n8nAgent.envManaged.description", { interpolate: { envVar } });
	}
	/** The reason a switch is locked, or `undefined` when an admin can change it. */
	function envManagedReason(key) {
		if (!store.isEnvManagedSwitch(key)) return void 0;
		return lockReason(INSTANCE_AI_SWITCH_ENV_VARS[key]);
	}
	/** The reason an approval setting is locked, or `undefined` when an admin can change it. */
	function permissionEnvManagedReason(key) {
		if (!store.isEnvManagedPermission(key)) return void 0;
		return lockReason(INSTANCE_AI_PERMISSIONS_ENV_VAR);
	}
	/** The reason the model training switch is locked, or `undefined` when an admin can change it. */
	const modelTrainingEnvManagedReason = computed(() => settingsStore.settings.ai?.allowModelTrainingManagedByEnv ? lockReason(MODEL_TRAINING_ENV_VAR) : void 0);
	/** An env var keeps the sandbox off, so adding or enabling one has no effect. */
	const isSandboxLockedOff = computed(() => store.isEnvManagedSwitch("sandboxEnabled") && store.settings?.sandboxEnabled !== true);
	return {
		isEnvManaged: store.isEnvManagedSwitch,
		envManagedReason,
		permissionEnvManagedReason,
		modelTrainingEnvManagedReason,
		isSandboxLockedOff
	};
}
export { ConnectionDialog_default as n, useEnvManagedSwitches as t };
