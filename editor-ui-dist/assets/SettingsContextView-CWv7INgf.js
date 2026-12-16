import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { DI as PreviewBadge_default, El as canManageContextPreferences, IE as VIEWS, Nl as isContextPreferencesEnabled, PE as useToast, Pl as isContextSkillsEnabled, _I as SettingsRow_default, _m as useDocumentTitle, bI as SettingsLayout_default, gR as useI18n, mI as SettingsRowConfigure_default, nR as N8nText_default, ot as useIsCollectionsEnabled, pI as SettingsRowGroup_default, sR as _plugin_vue_export_helper_default, wl as skillNavigationQuery, yI as SettingsPageHeader_default } from "./app-CZfoQdN6.js";
import { t as useCollectionsStore } from "./collections.store-DhhgyV_1.js";
import { t as useContextStore } from "./context.store-B8mPYIGw.js";
import { t as useSkillsStore } from "./skills.store-BFqOUla-.js";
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
		const collectionsEnabled = useIsCollectionsEnabled();
		const { showError } = useToast();
		const preferenceCount = computed(() => i18n.baseText("settings.context.preferences.count", {
			interpolate: { count: contextStore.count },
			adjustToNumber: contextStore.count
		}));
		const skillCount = computed(() => i18n.baseText("settings.context.skills.count", {
			interpolate: { count: skillsStore.count },
			adjustToNumber: skillsStore.count
		}));
		const collectionCount = computed(() => i18n.baseText("settings.context.collections.count", {
			interpolate: { count: collectionsStore.count },
			adjustToNumber: collectionsStore.count
		}));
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
				collectionsEnabled.value && loadCount(async () => await collectionsStore.fetchCollections(), "settings.context.collections.error.load")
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
						unref(collectionsEnabled) ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 3,
							clickable: "",
							title: unref(i18n).baseText("settings.context.collections.title"),
							description: unref(i18n).baseText("settings.context.collections.subtitle"),
							"data-test-id": "settings-context-collections-row",
							onClick: openCollections
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: collectionCount.value }, null, 8, ["value"])]),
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
