import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, op as ref, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, Jm as useDocumentTitle, MD as useSettingsStore, ND as useRootStore, OC as TELEMETRY_EVENT, OD as useTelemetry, SL as SettingsLayout_default, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, kL as PreviewBadge_default, lz as N8nButton_default, mL as SettingsSection_default, ou as updateMcpServersSettings, ql as getMcpServersSettings, vI as Loading_default, vL as SettingsEnableRow_default, xL as SettingsPageHeader_default, xz as useI18n, yL as EnterpriseReadinessBadge_default } from "./app-B14ub3uy.js";
// ../../modules/mcp-servers/frontend/src/views/SettingsMcpServersView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SettingsMcpServersView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsMcpServersView",
	setup(__props) {
		const i18n = useI18n();
		const toast = useToast();
		const telemetry = useTelemetry();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const documentTitle = useDocumentTitle({ releaseChannel: settingsStore.settings.releaseChannel });
		const settings = ref(null);
		const isLoading = ref(true);
		const isSaving = ref(false);
		function applySettings(value) {
			settings.value = value;
			settingsStore.moduleSettings["mcp-servers"] = {
				...settingsStore.moduleSettings["mcp-servers"],
				enabled: value.enabled
			};
		}
		async function loadSettings() {
			isLoading.value = true;
			try {
				applySettings(await getMcpServersSettings(rootStore.restApiContext));
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.mcpServers.loadError"));
			} finally {
				isLoading.value = false;
			}
		}
		async function saveEnabled(enabled) {
			isSaving.value = true;
			try {
				const saved = await updateMcpServersSettings(rootStore.restApiContext, { enabled });
				applySettings(saved);
				telemetry.track(TELEMETRY_EVENT.CUSTOM_MCP_SERVERS.USER_TOGGLED_CUSTOM_MCP_SERVERS, { state: saved.enabled });
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.mcpServers.saveError"));
			} finally {
				isSaving.value = false;
			}
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.mcpServers"));
			await loadSettings();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "mcp-servers-settings"
			}, {
				default: withCtx(() => [createVNode(unref(SettingsPageHeader_default), {
					title: unref(i18n).baseText("settings.mcpServers"),
					description: unref(i18n).baseText("settings.mcpServers.description"),
					"show-docs-link": false
				}, {
					titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), {
						size: "xsmall",
						"data-test-id": "mcp-servers-preview-badge"
					}), unref(settingsStore).isEnterprisePlan ? (openBlock(), createBlock(unref(EnterpriseReadinessBadge_default), {
						key: 0,
						size: "xsmall",
						"data-test-id": "mcp-servers-enterprise-readiness-badge"
					})) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["title", "description"]), isLoading.value ? (openBlock(), createBlock(unref(Loading_default), {
					key: 0,
					rows: 1,
					"shrink-last": false
				})) : settings.value ? (openBlock(), createBlock(unref(SettingsSection_default), { key: 1 }, {
					default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
						default: withCtx(() => [createVNode(unref(SettingsEnableRow_default), {
							title: unref(i18n).baseText("settings.mcpServers.enable.label"),
							description: unref(i18n).baseText("settings.mcpServers.enable.description"),
							enabled: settings.value.enabled,
							disabled: isSaving.value,
							"switch-test-id": "mcp-servers-enable-toggle",
							"onUpdate:enabled": saveEnabled
						}, null, 8, [
							"title",
							"description",
							"enabled",
							"disabled"
						])]),
						_: 1
					})]),
					_: 1
				})) : (openBlock(), createBlock(unref(N8nButton_default), {
					key: 2,
					variant: "outline",
					onClick: loadSettings
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
					_: 1
				}))]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_121n7_2" } }]]);
export { SettingsMcpServersView_default as default };
