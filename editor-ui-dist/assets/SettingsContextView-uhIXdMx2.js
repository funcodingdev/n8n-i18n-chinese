import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, SL as SettingsLayout_default, _L as SettingsRowConfigure_default, bL as SettingsRow_default, dl as isContextPreferencesEnabled, fl as isContextSkillsEnabled, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, il as canManageContextPreferences, kL as PreviewBadge_default, nl as skillNavigationQuery, qm as useDocumentTitle, sz as N8nText_default, wD as VIEWS, x as useCollectionsAvailability, xL as SettingsPageHeader_default, xz as useI18n } from "./app-B14ub3uy.js";
import { n as useCollectionsStore, t as useIsKnowledgeSandboxConfigured } from "./useIsKnowledgeSandboxConfigured-Lvgx3cZR.js";
import { t as useContextStore } from "./context.store-C5f2O_H_.js";
import { t as useSkillsStore } from "./skills.store-BDNZwohJ.js";
// src/features/settings/context/views/SettingsContextView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SettingsContextView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsContextView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const contextStore = useContextStore();
		const skillsStore = useSkillsStore();
		const collectionsStore = useCollectionsStore();
		const skillsEnabled = isContextSkillsEnabled();
		const preferencesEnabled = isContextPreferencesEnabled();
		const canManagePreferences = canManageContextPreferences();
		const collectionsAvailability = useCollectionsAvailability();
		const collectionsEnabled = computed(() => collectionsAvailability.value === "enabled");
		const sandboxConfigured = useIsKnowledgeSandboxConfigured();
		const { showError } = useToast();
		const preferenceCount = computed(() => i18n.baseText("settings.context.preferences.count", {
			interpolate: { count: contextStore.count },
			adjustToNumber: contextStore.count
		}));
		const skillCount = computed(() => i18n.baseText("settings.context.skills.count", {
			interpolate: { count: skillsStore.count },
			adjustToNumber: skillsStore.count
		}));
		const collectionStatus = computed(() => sandboxConfigured.value ? i18n.baseText("settings.context.collections.count", {
			interpolate: { count: collectionsStore.count },
			adjustToNumber: collectionsStore.count
		}) : i18n.baseText("settings.context.collections.sandboxOff.status"));
		async function openSkills() {
			await router.push({
				name: VIEWS.SETTINGS_CONTEXT_SKILLS,
				query: skillNavigationQuery("context_settings")
			});
		}
		async function openPreferences() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT_PREFERENCES });
		}
		async function openCollections() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT_COLLECTIONS });
		}
		/** Each row reports its own failure: it would otherwise show a zero as though it were real. */
		async function loadCount(fetchCount, errorKey) {
			try {
				await fetchCount();
			} catch (error) {
				showError(error, i18n.baseText(errorKey));
			}
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.context.title"));
			await Promise.all([
				preferencesEnabled && loadCount(async () => await contextStore.fetchPreferenceCount(), "settings.context.preferences.error.load"),
				skillsEnabled && loadCount(async () => await skillsStore.fetchSkillCount(), "settings.context.skills.error.load"),
				collectionsEnabled.value && sandboxConfigured.value && loadCount(async () => await collectionsStore.fetchCollections(), "settings.context.collections.error.load")
			]);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "settings-context-view"
			}, {
				default: withCtx(() => [createVNode(unref(SettingsPageHeader_default), {
					title: unref(i18n).baseText("settings.context.title"),
					description: unref(i18n).baseText("settings.context.description"),
					"show-docs-link": false
				}, {
					titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), { size: "xsmall" })]),
					_: 1
				}, 8, ["title", "description"]), createVNode(unref(SettingsRowGroup_default), null, {
					default: withCtx(() => [
						unref(preferencesEnabled) || unref(canManagePreferences) ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 0,
							clickable: "",
							title: unref(i18n).baseText("settings.context.preferences.title"),
							description: unref(i18n).baseText("settings.context.preferences.subtitle"),
							"data-test-id": "settings-context-preferences-row",
							onClick: openPreferences
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: unref(preferencesEnabled) ? preferenceCount.value : unref(i18n).baseText("settings.context.preferences.disabled.status") }, null, 8, ["value"])]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true),
						unref(skillsEnabled) ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 1,
							clickable: "",
							title: unref(i18n).baseText("settings.context.skills.title"),
							description: unref(i18n).baseText("settings.context.skills.subtitle"),
							"data-test-id": "settings-context-skills-row",
							onClick: openSkills
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: skillCount.value }, null, 8, ["value"])]),
							_: 1
						}, 8, ["title", "description"])) : (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 2,
							title: unref(i18n).baseText("settings.context.skills.title"),
							description: unref(i18n).baseText("settings.context.skills.disabled.description"),
							"data-test-id": "settings-context-skills-row"
						}, {
							action: withCtx(() => [createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.disabled.status")), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, ["title", "description"])),
						collectionsEnabled.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 3,
							clickable: "",
							title: unref(i18n).baseText("settings.context.collections.title"),
							description: unref(i18n).baseText("settings.context.collections.subtitle"),
							"data-test-id": "settings-context-collections-row",
							onClick: openCollections
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: collectionStatus.value }, null, 8, ["value"])]),
							_: 1
						}, 8, ["title", "description"])) : unref(collectionsAvailability) === "agentsOff" ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 4,
							title: unref(i18n).baseText("settings.context.collections.title"),
							description: unref(i18n).baseText("settings.context.collections.agentsOff.description"),
							"data-test-id": "settings-context-collections-row"
						}, {
							action: withCtx(() => [createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.agentsOff.status")), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true)
					]),
					_: 1
				})]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_121n7_2" } }]]);
export { SettingsContextView_default as default };
