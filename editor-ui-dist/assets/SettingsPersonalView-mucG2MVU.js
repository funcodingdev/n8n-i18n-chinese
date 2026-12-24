import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Mo as require_dateformat, Qd as Fragment, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Xd as withKeys, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, ip as reactive, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, CD as useToast, CI as Dialog_default, ED as useCloudPlanStore, Ek as ROLE, HC as MFA_DOCS_URL, MD as useSettingsStore, ND as useRootStore, QR as Input_default, SL as SettingsLayout_default, TL as N8nNotice_default, YC as VALID_EMAIL_REGEX, _o as fetchSavedLogins, bL as SettingsRow_default, cz as N8nIconButton_default, dt as MFA_SETUP_MODAL_KEY, dz as N8nIcon_default, ft as PROMPT_MFA_CODE_MODAL_KEY, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, ig as useRolesStore, lt as CHANGE_PASSWORD_MODAL_KEY, lz as N8nButton_default, mL as SettingsSection_default, nR as N8nExternalLink_default, nz as N8nTooltip_default, po as deleteSavedLogin, qm as useDocumentTitle, sR as Select_default, sz as N8nText_default, ut as CONFIRM_PASSWORD_MODAL_KEY, vd as SAVED_LOGINS_QUERY, wR as N8nAvatar_default, xI as DialogBody_default, xL as SettingsPageHeader_default, xt as useSSOStore, xz as useI18n, yI as AlertDialog_default, yR as N8nCallout_default, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { r as promptMfaCodeBus, t as confirmPasswordEventBus } from "./auth.eventBus-CEZppZx4.js";
import { t as useInstanceAiCloudBrowserExperiment } from "./useInstanceAiCloudBrowserExperiment-CH-zLrOo.js";
// src/features/ai/instanceAi/components/SavedLoginsDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var import_dateformat = /* @__PURE__ */ __toESM(require_dateformat(), 1);
var SavedLoginsDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SavedLoginsDialog",
	props: {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	},
	emits: ["update:open"],
	setup(__props) {
		/**
		* The logins the user saved in the cloud browser, one per site. The user can search, sort and
		* delete them. A deleted login asks the user to sign in again the next time the site needs it.
		*/
		const open = useModel(__props, "open");
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const savedLogins = ref([]);
		const isLoading = ref(false);
		const search = ref("");
		const sortBy = ref("lastUsedAt");
		const loginToDelete = ref();
		const isDeleting = ref(false);
		const sortItems = computed(() => [{
			value: "lastUsedAt",
			label: i18n.baseText("instanceAi.cloudBrowser.savedLogins.sort.lastUsedAt")
		}, {
			value: "domain",
			label: i18n.baseText("instanceAi.cloudBrowser.savedLogins.sort.domain")
		}]);
		const shownLogins = computed(() => {
			const query = search.value.trim().toLowerCase();
			const matching = query ? savedLogins.value.filter((login) => login.domain.toLowerCase().includes(query)) : [...savedLogins.value];
			if (sortBy.value === "domain") return matching.sort((a, b) => a.domain.localeCompare(b.domain));
			return matching.sort((a, b) => b.lastUsedAt.localeCompare(a.lastUsedAt));
		});
		let pendingSavedLoginsLoad;
		watch(open, (isOpen) => {
			if (isOpen) loadSavedLogins();
		}, { immediate: true });
		async function loadSavedLogins() {
			pendingSavedLoginsLoad ??= fetchAndShowSavedLogins().finally(() => {
				pendingSavedLoginsLoad = void 0;
			});
			await pendingSavedLoginsLoad;
		}
		async function fetchAndShowSavedLogins() {
			isLoading.value = true;
			try {
				({savedLogins: savedLogins.value} = await fetchSavedLogins(rootStore.restApiContext));
			} catch (error) {
				if (open.value) toast.showError(error, i18n.baseText("instanceAi.cloudBrowser.savedLogins.loadFailed"));
			} finally {
				isLoading.value = false;
			}
		}
		function onSortChange(value) {
			const item = sortItems.value.find((option) => option.value === value);
			if (item) sortBy.value = item.value;
		}
		async function confirmDelete() {
			const login = loginToDelete.value;
			if (!login || isDeleting.value) return;
			isDeleting.value = true;
			try {
				await deleteSavedLogin(rootStore.restApiContext, login.id);
				savedLogins.value = savedLogins.value.filter(({ id }) => id !== login.id);
				loginToDelete.value = void 0;
			} catch (error) {
				toast.showError(error, i18n.baseText("instanceAi.cloudBrowser.savedLogins.deleteFailed"));
			} finally {
				isDeleting.value = false;
			}
		}
		function onDeleteDialogOpenChange(isOpen) {
			if (!isOpen && !isDeleting.value) loginToDelete.value = void 0;
		}
		function formatDate(isoDate) {
			return (0, import_dateformat.default)(isoDate, "d mmm yyyy, HH:MM");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				size: "large",
				header: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.title"),
				"data-test-id": "saved-logins-dialog"
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.controls) }, [createVNode(unref(Input_default), {
							modelValue: search.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => search.value = $event),
							class: normalizeClass(_ctx.$style.search),
							placeholder: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.search"),
							"aria-label": unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.search"),
							clearable: "",
							"data-test-id": "saved-logins-search"
						}, {
							prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
							_: 1
						}, 8, [
							"modelValue",
							"class",
							"placeholder",
							"aria-label"
						]), createVNode(unref(Select_default), {
							"model-value": sortBy.value,
							items: sortItems.value,
							size: "medium",
							"aria-label": unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.sort.label"),
							"data-test-id": "saved-logins-sort",
							"onUpdate:modelValue": onSortChange
						}, null, 8, [
							"model-value",
							"items",
							"aria-label"
						])], 2),
						isLoading.value && savedLogins.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p",
							color: "text-light",
							class: normalizeClass(_ctx.$style.message)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.loading")), 1)]),
							_: 1
						}, 8, ["class"])) : savedLogins.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							tag: "p",
							color: "text-light",
							class: normalizeClass(_ctx.$style.message),
							"data-test-id": "saved-logins-empty"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.empty")), 1)]),
							_: 1
						}, 8, ["class"])) : shownLogins.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							tag: "p",
							color: "text-light",
							class: normalizeClass(_ctx.$style.message),
							"data-test-id": "saved-logins-no-match"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.noMatch")), 1)]),
							_: 1
						}, 8, ["class"])) : (openBlock(), createElementBlock("table", {
							key: 3,
							class: normalizeClass(_ctx.$style.table),
							"data-test-id": "saved-logins-table"
						}, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							createBaseVNode("th", { class: normalizeClass(_ctx.$style.heading) }, [createVNode(unref(N8nText_default), {
								size: "xsmall",
								color: "text-light",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.column.site")), 1)]),
								_: 1
							})], 2),
							createBaseVNode("th", { class: normalizeClass(_ctx.$style.heading) }, [createVNode(unref(N8nText_default), {
								size: "xsmall",
								color: "text-light",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.column.lastUsedAt")), 1)]),
								_: 1
							})], 2),
							createBaseVNode("th", { class: normalizeClass(_ctx.$style.actionsHeading) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.visuallyHidden) }, toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.column.actions")), 3)], 2)
						])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(shownLogins.value, (login) => {
							return openBlock(), createElementBlock("tr", {
								key: login.id,
								class: normalizeClass(_ctx.$style.row),
								"data-test-id": "saved-logins-row"
							}, [
								createBaseVNode("td", { class: normalizeClass(_ctx.$style.site) }, [createVNode(unref(N8nIcon_default), {
									icon: "globe",
									class: normalizeClass(_ctx.$style.siteIcon)
								}, null, 8, ["class"]), createVNode(unref(N8nText_default), { bold: "" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(login.domain), 1)]),
									_: 2
								}, 1024)], 2),
								createBaseVNode("td", null, [createVNode(unref(N8nText_default), {
									size: "small",
									color: "text-light"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(formatDate(login.lastUsedAt)), 1)]),
									_: 2
								}, 1024)]),
								createBaseVNode("td", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nIconButton_default), {
									icon: "trash-2",
									variant: "ghost",
									size: "small",
									"aria-label": unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.delete", { interpolate: { site: login.domain } }),
									"data-test-id": "saved-logins-delete",
									onClick: ($event) => loginToDelete.value = login
								}, null, 8, ["aria-label", "onClick"])], 2)
							], 2);
						}), 128))])], 2)),
						createVNode(unref(AlertDialog_default), {
							open: !!loginToDelete.value,
							title: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.deleteDialog.title", { interpolate: { site: loginToDelete.value?.domain ?? "" } }),
							description: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.deleteDialog.description"),
							"action-label": unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.deleteDialog.confirm"),
							"action-variant": "destructive",
							"cancel-label": unref(i18n).baseText("generic.cancel"),
							loading: isDeleting.value,
							size: "small",
							"data-test-id": "saved-logins-delete-dialog",
							"onUpdate:open": onDeleteDialogOpenChange,
							onAction: confirmDelete
						}, null, 8, [
							"open",
							"title",
							"description",
							"action-label",
							"cancel-label",
							"loading"
						])
					]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	controls: "_controls_1slre_1",
	search: "_search_1slre_7",
	message: "_message_1slre_11",
	table: "_table_1slre_16",
	heading: "_heading_1slre_21",
	actionsHeading: "_actionsHeading_1slre_22",
	row: "_row_1slre_28",
	site: "_site_1slre_35",
	siteIcon: "_siteIcon_1slre_41",
	actions: "_actions_1slre_22",
	visuallyHidden: "_visuallyHidden_1slre_49"
} }]]);
// src/features/ai/instanceAi/components/SavedLoginsSettingsSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/ai/instanceAi/components/SavedLoginsSettingsSection.vue
var SavedLoginsSettingsSection_default = /* @__PURE__ */ defineComponent({
	__name: "SavedLoginsSettingsSection",
	setup(__props) {
		/**
		* The "Saved logins" section of the personal settings. It shows only when the cloud browser is
		* available, and opens the list of saved logins. When the admin turned saved logins off, it
		* shows only while the user still has saved logins, so the user can delete them.
		*/
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const settingsStore = useSettingsStore();
		const rootStore = useRootStore();
		const { isEnabled: isCloudBrowserExperimentEnabled } = useInstanceAiCloudBrowserExperiment();
		const isCloudBrowserAvailable = computed(() => {
			const instanceAiSettings = settingsStore.moduleSettings?.["instance-ai"];
			return isCloudBrowserExperimentEnabled.value && settingsStore.isAiGatewayEnabled && settingsStore.isAiGatewayCloudUbbEnabled && !settingsStore.isMultiMain && (instanceAiSettings?.enabled ?? false) && (instanceAiSettings?.cloudBrowserEnabled ?? false);
		});
		const isSavedLoginsEnabled = computed(() => settingsStore.moduleSettings?.["instance-ai"]?.cloudBrowserSavedLoginsEnabled ?? false);
		const hasSavedLogins = ref(false);
		const isSectionShown = computed(() => isCloudBrowserAvailable.value && (isSavedLoginsEnabled.value || hasSavedLogins.value));
		const isDialogOpen = ref(false);
		async function checkForSavedLogins() {
			if (!isCloudBrowserAvailable.value || isSavedLoginsEnabled.value) return;
			try {
				const { savedLogins } = await fetchSavedLogins(rootStore.restApiContext);
				hasSavedLogins.value = savedLogins.length > 0;
			} catch {
				hasSavedLogins.value = false;
			}
		}
		watch(isDialogOpen, (isOpen) => {
			if (!isOpen) checkForSavedLogins();
		});
		onMounted(() => {
			checkForSavedLogins();
			if (route.query["savedLogins"] === void 0) return;
			isDialogOpen.value = true;
			const { [SAVED_LOGINS_QUERY]: _, ...query } = route.query;
			router.replace({ query });
		});
		return (_ctx, _cache) => {
			return isSectionShown.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
				key: 0,
				title: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.sectionTitle"),
				"data-test-id": "saved-logins-section"
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsRowGroup_default), null, {
						default: withCtx(() => [createVNode(unref(SettingsRow_default), {
							title: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.title"),
							description: unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.description")
						}, {
							action: withCtx(() => [createVNode(unref(N8nIconButton_default), {
								icon: "external-link",
								variant: "ghost",
								size: "medium",
								"aria-label": unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.open"),
								"data-test-id": "saved-logins-open",
								onClick: _cache[0] || (_cache[0] = ($event) => isDialogOpen.value = true)
							}, null, 8, ["aria-label"])]),
							_: 1
						}, 8, ["title", "description"])]),
						_: 1
					}),
					!isSavedLoginsEnabled.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "warning",
						"data-test-id": "saved-logins-turned-off-notice"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.cloudBrowser.savedLogins.turnedOff")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					createVNode(SavedLoginsDialog_default, {
						open: isDialogOpen.value,
						"onUpdate:open": _cache[1] || (_cache[1] = ($event) => isDialogOpen.value = $event)
					}, null, 8, ["open"])
				]),
				_: 1
			}, 8, ["title"])) : createCommentVNode("", true);
		};
	}
});
// src/features/core/auth/views/SettingsPersonalView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["aria-hidden"];
var SettingsPersonalView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsPersonalView",
	setup(__props) {
		const i18n = useI18n();
		const { showMessage, showToast, showError } = useToast();
		const documentTitle = useDocumentTitle();
		const uiStore = useUIStore();
		const usersStore = useUsersStore();
		const rolesStore = useRolesStore();
		const settingsStore = useSettingsStore();
		const ssoStore = useSSOStore();
		const cloudPlanStore = useCloudPlanStore();
		const currentUser = computed(() => usersStore.currentUser);
		const isManagedByEnv = computed(() => currentUser.value?.isManagedByEnv ?? false);
		const isLdapCurrentAuthMethod = computed(() => {
			return ssoStore.isEnterpriseLdapEnabled && currentUser.value?.signInType === "ldap";
		});
		const isExternalAuthEnabled = computed(() => {
			const isSamlEnabled = ssoStore.isSamlLoginEnabled && ssoStore.isDefaultAuthenticationSaml;
			const isOidcEnabled = ssoStore.isEnterpriseOidcEnabled && ssoStore.isOidcLoginEnabled && currentUser.value?.signInType === "oidc";
			return isLdapCurrentAuthMethod.value || isSamlEnabled || isOidcEnabled;
		});
		const isPersonalSecurityEnabled = computed(() => {
			return usersStore.isInstanceOwner || !isExternalAuthEnabled.value;
		});
		const canEditName = computed(() => !isManagedByEnv.value && !isExternalAuthEnabled.value);
		const canEditEmail = computed(() => !isManagedByEnv.value && isPersonalSecurityEnabled.value);
		const lockedFieldDescription = computed(() => isManagedByEnv.value ? void 0 : i18n.baseText("settings.personal.managedBy.identityProvider"));
		const mfaDisabled = computed(() => !usersStore.mfaEnabled);
		const mfaEnforced = computed(() => settingsStore.isMFAEnforced);
		const isMfaFeatureEnabled = computed(() => settingsStore.isMfaFeatureEnabled);
		const canConfigureMfa = computed(() => {
			return isMfaFeatureEnabled.value && (isPersonalSecurityEnabled.value || isLdapCurrentAuthMethod.value);
		});
		const isSecuritySectionVisible = computed(() => {
			return !isManagedByEnv.value && (isPersonalSecurityEnabled.value || canConfigureMfa.value);
		});
		const currentUserRole = computed(() => {
			const knownRoles = {
				[ROLE.Default]: {
					name: i18n.baseText("auth.roles.default"),
					description: i18n.baseText("settings.personal.role.tooltip.default")
				},
				[ROLE.Member]: {
					name: i18n.baseText("auth.roles.member"),
					description: i18n.baseText("settings.personal.role.tooltip.member")
				},
				[ROLE.ChatUser]: {
					name: i18n.baseText("auth.roles.chatUser"),
					description: i18n.baseText("settings.personal.role.tooltip.chatUser")
				},
				[ROLE.Admin]: {
					name: i18n.baseText("auth.roles.admin"),
					description: i18n.baseText("settings.personal.role.tooltip.admin")
				},
				[ROLE.Owner]: {
					name: i18n.baseText("auth.roles.owner"),
					description: i18n.baseText("settings.personal.role.tooltip.owner", { interpolate: { cloudAccess: cloudPlanStore.hasCloudPlan ? i18n.baseText("settings.personal.role.tooltip.cloud") : "" } })
				}
			};
			const globalRoleName = usersStore.globalRoleName;
			const knownRole = knownRoles[globalRoleName];
			if (knownRole) return knownRole;
			const customRole = rolesStore.processedInstanceRoles.find((r) => r.slug === globalRoleName);
			return {
				name: customRole?.displayName ?? globalRoleName,
				description: customRole?.description ?? ""
			};
		});
		/**
		* Each field saves when it loses focus (or on Enter). `draft` holds what is being typed until then;
		* Escape puts the saved value back.
		*/
		const draft = reactive({
			firstName: "",
			lastName: "",
			email: ""
		});
		const touched = reactive({
			firstName: false,
			lastName: false,
			email: false
		});
		const savedValues = computed(() => ({
			firstName: currentUser.value?.firstName ?? "",
			lastName: currentUser.value?.lastName ?? "",
			email: currentUser.value?.email ?? ""
		}));
		function resetField(field) {
			draft[field] = savedValues.value[field];
			touched[field] = false;
		}
		const profileFields = computed(() => [
			{
				name: "firstName",
				title: i18n.baseText("settings.personal.firstName"),
				type: "text",
				autocomplete: "given-name",
				maxlength: 32,
				editable: canEditName.value
			},
			{
				name: "lastName",
				title: i18n.baseText("settings.personal.lastName"),
				type: "text",
				autocomplete: "family-name",
				maxlength: 32,
				editable: canEditName.value
			},
			{
				name: "email",
				title: i18n.baseText("auth.email"),
				type: "email",
				autocomplete: "email",
				maxlength: void 0,
				editable: canEditEmail.value
			}
		]);
		const fieldErrors = computed(() => {
			const errors = {};
			const required = i18n.baseText("settings.personal.validation.fieldRequired");
			if (canEditName.value) {
				if (!draft.firstName.trim()) errors.firstName = required;
				if (!draft.lastName.trim()) errors.lastName = required;
			}
			if (canEditEmail.value) {
				if (!draft.email.trim()) errors.email = required;
				else if (!VALID_EMAIL_REGEX.test(draft.email.trim().toLowerCase())) errors.email = i18n.baseText("settings.personal.validation.validEmailRequired");
			}
			return errors;
		});
		function visibleError(field) {
			return touched[field] ? fieldErrors.value[field] : void 0;
		}
		const themeItems = computed(() => [
			{
				value: "system",
				label: i18n.baseText("settings.personal.theme.systemDefault"),
				icon: {
					type: "icon",
					value: "monitor"
				}
			},
			{
				value: "light",
				label: i18n.baseText("settings.personal.theme.light"),
				icon: {
					type: "icon",
					value: "sun"
				}
			},
			{
				value: "dark",
				label: i18n.baseText("settings.personal.theme.dark"),
				icon: {
					type: "icon",
					value: "moon"
				}
			}
		]);
		function onThemeChange(value) {
			const item = themeItems.value.find((option) => option.value === value);
			if (item && item.value !== uiStore.theme) uiStore.setTheme(item.value);
		}
		onMounted(() => {
			documentTitle.set(i18n.baseText("settings.personal.personalSettings"));
			Object.assign(draft, savedValues.value);
		});
		let savedToast;
		function confirmSaved(content) {
			savedToast?.close();
			savedToast = showMessage({
				title: i18n.baseText("settings.personal.personalSettingsUpdated"),
				...content,
				type: "success",
				showClose: false
			});
		}
		function onFieldBlur(field) {
			touched[field] = true;
			if (field === "email") commitEmail();
			else commitName(field);
		}
		function onFieldEnter(event) {
			event.target.blur();
		}
		let nameSaveQueue = Promise.resolve();
		async function commitName(field) {
			nameSaveQueue = nameSaveQueue.then(async () => await saveName(field));
			await nameSaveQueue;
		}
		async function saveName(field) {
			const value = draft[field].trim();
			if (!canEditName.value || fieldErrors.value[field]) return;
			if (value === savedValues.value[field]) {
				draft[field] = savedValues.value[field];
				return;
			}
			try {
				const { firstName, lastName } = savedValues.value;
				await usersStore.updateUserName({
					firstName,
					lastName,
					[field]: value
				});
				if (draft[field].trim() === value) draft[field] = savedValues.value[field];
				confirmSaved();
			} catch (e) {
				showError(e, i18n.baseText("settings.personal.personalSettingsUpdatedError"));
			}
		}
		/** The new address while its confirmation (password or 2FA code) is pending. */
		const pendingEmail = ref(null);
		function commitEmail() {
			const value = draft.email.trim();
			if (!canEditEmail.value || pendingEmail.value !== null || fieldErrors.value.email) return;
			if (value === savedValues.value.email) {
				draft.email = savedValues.value.email;
				return;
			}
			pendingEmail.value = value;
			if (usersStore.currentUser?.mfaEnabled) {
				promptMfaCodeBus.on("closed", onEmailConfirmClosed);
				openPromptMfaCodeModal({
					purpose: "changeEmail",
					submit: async ({ mfaCode }) => await requestEmailChange(value, { mfaCode })
				});
			} else {
				confirmPasswordEventBus.on("closed", onEmailConfirmClosed);
				openConfirmPasswordModal({ submit: async ({ currentPassword }) => await requestEmailChange(value, { currentPassword }) });
			}
		}
		/** Both dialogs send the request themselves, so closing one only ends the pending change. */
		function onEmailConfirmClosed(payload) {
			promptMfaCodeBus.off("closed", onEmailConfirmClosed);
			confirmPasswordEventBus.off("closed", onEmailConfirmClosed);
			pendingEmail.value = null;
			if (!payload) resetField("email");
		}
		async function requestEmailChange(email, credentials) {
			const result = await usersStore.requestEmailChange({
				email,
				...credentials
			});
			draft.email = savedValues.value.email;
			if (result.status === "confirmation-sent") confirmSaved({
				title: i18n.baseText("settings.personal.emailChange.confirmationSent.title"),
				message: i18n.baseText("settings.personal.emailChange.confirmationSent.message")
			});
			else confirmSaved();
		}
		function openPasswordModal() {
			uiStore.openModal(CHANGE_PASSWORD_MODAL_KEY);
		}
		async function onMfaEnableClick() {
			if (!settingsStore.isCloudDeployment || !usersStore.isInstanceOwner) {
				uiStore.openModal(MFA_SETUP_MODAL_KEY);
				return;
			}
			try {
				await usersStore.canEnableMFA();
				uiStore.openModal(MFA_SETUP_MODAL_KEY);
			} catch (e) {
				showToast({
					title: i18n.baseText("settings.personal.mfa.toast.canEnableMfa.title"),
					message: e.message,
					type: "error"
				});
				await usersStore.sendConfirmationEmail();
			}
		}
		async function disableMfa(credentials) {
			await usersStore.disableMfa(credentials);
			showToast({
				title: i18n.baseText("settings.personal.mfa.toast.disabledMfa.title"),
				message: i18n.baseText("settings.personal.mfa.toast.disabledMfa.message"),
				type: "success",
				duration: 0
			});
		}
		function openPromptMfaCodeModal(data) {
			uiStore.openModalWithData({
				name: PROMPT_MFA_CODE_MODAL_KEY,
				data
			});
		}
		function openConfirmPasswordModal(data) {
			uiStore.openModalWithData({
				name: CONFIRM_PASSWORD_MODAL_KEY,
				data
			});
		}
		function onMfaDisableClick() {
			openPromptMfaCodeModal({
				purpose: "disableMfa",
				submit: disableMfa
			});
		}
		onBeforeUnmount(() => {
			promptMfaCodeBus.off("closed", onEmailConfirmClosed);
			confirmPasswordEventBus.off("closed", onEmailConfirmClosed);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "personal-settings-container"
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.personal.personalSettings"),
						description: unref(i18n).baseText("settings.personal.description"),
						"show-docs-link": false
					}, null, 8, ["title", "description"]),
					isManagedByEnv.value ? (openBlock(), createBlock(unref(N8nNotice_default), {
						key: 0,
						content: unref(i18n).baseText("settings.personal.managedByEnv"),
						"data-test-id": "managed-by-env-notice"
					}, null, 8, ["content"])) : createCommentVNode("", true),
					createVNode(unref(SettingsSection_default), {
						title: unref(i18n).baseText("settings.personal.basicInformation"),
						"data-test-id": "personal-data-form"
					}, {
						default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
							default: withCtx(() => [
								currentUser.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
									key: 0,
									title: unref(i18n).baseText("settings.personal.profilePicture"),
									"data-test-id": "personal-profile-picture-row"
								}, {
									action: withCtx(() => [createVNode(unref(N8nAvatar_default), {
										"first-name": currentUser.value.firstName,
										"last-name": currentUser.value.lastName,
										size: "medium",
										"data-test-id": "current-user-avatar"
									}, null, 8, ["first-name", "last-name"])]),
									_: 1
								}, 8, ["title"])) : createCommentVNode("", true),
								(openBlock(true), createElementBlock(Fragment, null, renderList(profileFields.value, (field) => {
									return openBlock(), createBlock(unref(SettingsRow_default), {
										key: field.name,
										title: field.title,
										description: field.editable ? void 0 : lockedFieldDescription.value,
										"action-fill": "",
										"data-test-id": `personal-${field.name}-row`
									}, {
										action: withCtx(() => [field.editable ? (openBlock(), createElementBlock("div", {
											key: 0,
											class: normalizeClass([_ctx.$style.field, { [_ctx.$style.fieldInvalid]: visibleError(field.name) }])
										}, [createVNode(unref(Input_default), {
											modelValue: draft[field.name],
											"onUpdate:modelValue": ($event) => draft[field.name] = $event,
											size: "medium",
											name: field.name,
											type: field.type,
											autocomplete: field.autocomplete,
											maxlength: field.maxlength,
											"aria-label": field.title,
											"aria-invalid": Boolean(visibleError(field.name)),
											"aria-describedby": visibleError(field.name) ? `personal-${field.name}-error` : void 0,
											onBlur: ($event) => onFieldBlur(field.name),
											onKeydown: [withKeys(onFieldEnter, ["enter"]), withKeys(($event) => resetField(field.name), ["esc"])]
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"name",
											"type",
											"autocomplete",
											"maxlength",
											"aria-label",
											"aria-invalid",
											"aria-describedby",
											"onBlur",
											"onKeydown"
										]), visibleError(field.name) ? (openBlock(), createBlock(unref(N8nText_default), {
											key: 0,
											id: `personal-${field.name}-error`,
											size: "small",
											color: "danger",
											role: "alert"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(visibleError(field.name)), 1)]),
											_: 2
										}, 1032, ["id"])) : createCommentVNode("", true)], 2)) : (openBlock(), createBlock(unref(N8nText_default), {
											key: 1,
											class: normalizeClass(_ctx.$style.value),
											size: "medium",
											color: "text-base",
											title: savedValues.value[field.name],
											"data-test-id": `personal-${field.name}-value`
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(savedValues.value[field.name]), 1)]),
											_: 2
										}, 1032, [
											"class",
											"title",
											"data-test-id"
										]))]),
										_: 2
									}, 1032, [
										"title",
										"description",
										"data-test-id"
									]);
								}), 128)),
								currentUser.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
									key: 1,
									title: unref(i18n).baseText("auth.role"),
									"data-test-id": "personal-role-row"
								}, {
									action: withCtx(() => [createVNode(unref(N8nTooltip_default), {
										placement: "bottom",
										disabled: !currentUserRole.value.description
									}, {
										content: withCtx(() => [createTextVNode(toDisplayString(currentUserRole.value.description), 1)]),
										default: withCtx(() => [createVNode(unref(N8nText_default), {
											color: "text-base",
											"data-test-id": "current-user-role"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(currentUserRole.value.name), 1)]),
											_: 1
										})]),
										_: 1
									}, 8, ["disabled"])]),
									_: 1
								}, 8, ["title"])) : createCommentVNode("", true)
							]),
							_: 1
						})]),
						_: 1
					}, 8, ["title"]),
					isSecuritySectionVisible.value ? (openBlock(), createBlock(unref(SettingsSection_default), {
						key: 1,
						title: unref(i18n).baseText("settings.personal.security")
					}, {
						default: withCtx(() => [canConfigureMfa.value && mfaDisabled.value && mfaEnforced.value ? (openBlock(), createBlock(unref(N8nNotice_default), {
							key: 0,
							content: unref(i18n).baseText("settings.personal.mfa.enforced"),
							"data-test-id": "mfa-enforced-notice"
						}, null, 8, ["content"])) : createCommentVNode("", true), createVNode(unref(SettingsRowGroup_default), null, {
							default: withCtx(() => [isPersonalSecurityEnabled.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
								key: 0,
								title: unref(i18n).baseText("auth.password"),
								description: unref(i18n).baseText("settings.personal.password.description")
							}, {
								action: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									size: "medium",
									label: unref(i18n).baseText("auth.changePassword"),
									"data-test-id": "change-password-link",
									onClick: openPasswordModal
								}, null, 8, ["label"])]),
								_: 1
							}, 8, ["title", "description"])) : createCommentVNode("", true), canConfigureMfa.value ? (openBlock(), createBlock(unref(SettingsRow_default), {
								key: 1,
								"data-test-id": "mfa-section"
							}, {
								info: withCtx(() => [createVNode(unref(N8nText_default), {
									bold: "",
									size: "medium",
									color: "text-dark"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.personal.mfa.section.title")), 1)]),
									_: 1
								}), createVNode(unref(N8nText_default), {
									size: "small",
									color: "text-light"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(mfaDisabled.value ? unref(i18n).baseText("settings.personal.mfa.description.disabled") : unref(i18n).baseText("settings.personal.mfa.description.enabled")) + " ", 1), createVNode(unref(N8nExternalLink_default), {
										href: unref(MFA_DOCS_URL),
										size: "small",
										class: normalizeClass(_ctx.$style.docsLink),
										"data-test-id": "mfa-docs-link"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.learnMore")), 1)]),
										_: 1
									}, 8, ["href", "class"])]),
									_: 1
								})]),
								action: withCtx(() => [mfaDisabled.value ? (openBlock(), createBlock(unref(N8nButton_default), {
									key: 0,
									variant: "outline",
									size: "medium",
									label: unref(i18n).baseText("settings.personal.mfa.button.enabled"),
									"data-test-id": "enable-mfa-button",
									onClick: onMfaEnableClick
								}, null, 8, ["label"])) : (openBlock(), createBlock(unref(N8nButton_default), {
									key: 1,
									variant: "outline",
									size: "medium",
									label: unref(i18n).baseText("settings.personal.mfa.button.disabled"),
									"data-test-id": "disable-mfa-button",
									onClick: onMfaDisableClick
								}, null, 8, ["label"]))]),
								_: 1
							})) : createCommentVNode("", true)]),
							_: 1
						})]),
						_: 1
					}, 8, ["title"])) : createCommentVNode("", true),
					createVNode(unref(SettingsSection_default), { title: unref(i18n).baseText("settings.personal.personalisation") }, {
						default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
							default: withCtx(() => [createVNode(unref(SettingsRow_default), {
								title: unref(i18n).baseText("settings.personal.theme"),
								description: unref(i18n).baseText("settings.personal.theme.description")
							}, {
								action: withCtx(() => [createVNode(unref(Select_default), {
									"model-value": unref(uiStore).theme,
									items: themeItems.value,
									size: "medium",
									"aria-label": unref(i18n).baseText("settings.personal.theme"),
									"data-test-id": "theme-select",
									"onUpdate:modelValue": onThemeChange
								}, {
									default: withCtx(({ modelValue }) => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.themeValue) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(themeItems.value, (item) => {
										return openBlock(), createElementBlock("span", {
											key: item.value,
											class: normalizeClass([_ctx.$style.themeLabel, { [_ctx.$style.themeLabelHidden]: item.value !== modelValue }]),
											"aria-hidden": item.value !== modelValue || void 0
										}, toDisplayString(item.label), 11, _hoisted_1);
									}), 128))], 2)]),
									_: 1
								}, 8, [
									"model-value",
									"items",
									"aria-label"
								])]),
								_: 1
							}, 8, ["title", "description"])]),
							_: 1
						})]),
						_: 1
					}, 8, ["title"]),
					createVNode(SavedLoginsSettingsSection_default)
				]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_170l4_2",
	value: "_value_170l4_7",
	field: "_field_170l4_16",
	fieldInvalid: "_fieldInvalid_170l4_27",
	docsLink: "_docsLink_170l4_34",
	themeValue: "_themeValue_170l4_39",
	themeLabel: "_themeLabel_170l4_43",
	themeLabelHidden: "_themeLabelHidden_170l4_48"
} }]]);
export { SettingsPersonalView_default as default };
