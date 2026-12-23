import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { MD as useSettingsStore, Ya as useInstanceAiSettingsStore, fz as _plugin_vue_export_helper_default, im as canManageInstanceAi, lz as N8nButton_default, s_ as useCredentialsStore, sz as N8nText_default, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { n as ConnectionDialog_default, t as useEnvManagedSwitches } from "./useEnvManagedSwitches-BBJuQdvf.js";
// src/features/shared/knowledge/CollectionsSandboxCallout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var CollectionsSandboxCallout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionsSandboxCallout",
	setup(__props) {
		const i18n = useI18n();
		const settingsStore = useSettingsStore();
		const sandboxStore = useInstanceAiSettingsStore();
		const credentialsStore = useCredentialsStore();
		const { envManagedReason, isSandboxLockedOff } = useEnvManagedSwitches();
		const dialogOpen = ref(false);
		const loaded = ref(false);
		const isAdmin = canManageInstanceAi();
		const isAssistantModuleActive = computed(() => settingsStore.isModuleActive("instance-ai") === true);
		const canSetUp = computed(() => isAdmin && isAssistantModuleActive.value && !settingsStore.isCloudDeployment);
		/** The admin is the one to ask, but no page can set up the sandbox without the Assistant module. */
		const instruction = computed(() => {
			if (!isAdmin) return i18n.baseText("settings.context.collections.sandboxOff.askAdmin");
			if (!isAssistantModuleActive.value) return i18n.baseText("settings.context.collections.sandboxOff.moduleDisabled");
		});
		/** A connection from environment variables needs only the switch, not the dialog. */
		const hasEnvironmentConnection = computed(() => sandboxStore.settings?.sandboxEnvConfigured === true);
		const lockedReason = computed(() => isSandboxLockedOff.value ? envManagedReason("sandboxEnabled") : void 0);
		const showButton = computed(() => canSetUp.value && loaded.value && !lockedReason.value);
		async function setUpSandbox() {
			if (!hasEnvironmentConnection.value) {
				dialogOpen.value = true;
				return;
			}
			sandboxStore.setField("sandboxEnabled", true);
			await sandboxStore.save();
		}
		onMounted(async () => {
			if (!canSetUp.value) return;
			const [settingsLoaded] = await Promise.all([sandboxStore.fetch(), credentialsStore.fetchCredentialTypes(false)]);
			loaded.value = settingsLoaded && sandboxStore.settings !== null;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(N8nCallout_default), {
				theme: "warning",
				class: normalizeClass(_ctx.$style.callout),
				"data-test-id": "collections-sandbox-callout"
			}, createSlots({
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.copy) }, [
					createVNode(unref(N8nText_default), { bold: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.sandboxOff.title")), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.sandboxOff.description")) + " ", 1), instruction.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(instruction.value), 1)], 64)) : createCommentVNode("", true)]),
						_: 1
					}),
					canSetUp.value && lockedReason.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(lockedReason.value), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)]),
				_: 2
			}, [showButton.value ? {
				name: "trailingContent",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "small",
					loading: unref(sandboxStore).isSaving,
					label: hasEnvironmentConnection.value ? unref(i18n).baseText("settings.context.collections.sandboxOff.enable") : unref(i18n).baseText("settings.context.collections.sandboxOff.setUp"),
					"data-test-id": "collections-sandbox-set-up",
					onClick: setUpSandbox
				}, null, 8, ["loading", "label"])]),
				key: "0"
			} : void 0]), 1032, ["class"]), dialogOpen.value ? (openBlock(), createBlock(ConnectionDialog_default, {
				key: 0,
				open: dialogOpen.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => dialogOpen.value = $event),
				kind: "sandbox"
			}, null, 8, ["open"])) : createCommentVNode("", true)], 64);
		};
	}
}), [["__cssModules", { "$style": {
	callout: "_callout_1v6a1_1",
	copy: "_copy_1v6a1_5"
} }]]);
export { CollectionsSandboxCallout_default as t };
