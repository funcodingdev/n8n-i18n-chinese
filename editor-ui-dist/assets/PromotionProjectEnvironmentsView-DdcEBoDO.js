import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode, zf as useId } from "./vendor-DVQduz7e.js";
import { A as PROMOTIONS_PROJECT_ENVIRONMENT_EDIT_VIEW, CD as useToast, CI as Dialog_default, Jm as useDocumentTitle, LR as N8nBadge_default, MD as useSettingsStore, NA as promotionDirectionSchema, ND as useRootStore, QL as N8nInputLabel_default, QR as Input_default, SL as SettingsLayout_default, TI as DialogHeader_default, ZL as N8nLink_default, bI as DialogFooter_default, cz as N8nIconButton_default, dz as N8nIcon_default, fI as Combobox_default, fz as _plugin_vue_export_helper_default, iO as searchProjects, jR as N8nActionDropdown_default, k as PROMOTIONS_PROJECT_ENVIRONMENT_ADD_VIEW, lz as N8nButton_default, mr as getErrorMessage, nz as N8nTooltip_default, pL as N8nPopover_default, sR as Select_default, sg as N8nDataTableServer_default, sz as N8nText_default, wI as DialogTitle_default, xI as DialogBody_default, xL as SettingsPageHeader_default, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { o as promotionDirectionIcon, s as promotionEnvironmentBranch, u as promotionRepositoryLabel } from "./promotionsSettings.utils-j8FoeLom.js";
import { f as fetchPromotionEnvironments, h as linkProjectToPromotionEnvironment } from "./promotionsSettings.api-Bq6hN8dQ.js";
import { t as usePromotionEnvironmentRemoval } from "./usePromotionEnvironmentRemoval-C-limr24.js";
// ../../modules/promotions/frontend/src/components/PromotionProjectEnvironmentsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$1 = { "data-test-id": "promotion-project-environment-menu" };
var PromotionProjectEnvironmentsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionProjectEnvironmentsTable",
	props: {
		environments: {},
		loading: { type: Boolean },
		busy: { type: Boolean }
	},
	emits: [
		"edit",
		"remove",
		"link"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const headers = computed(() => [
			{
				title: i18n.baseText("generic.name"),
				key: "name",
				width: 144,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.promotions.projectEnvironments.direction"),
				key: "direction",
				width: 96,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.promotions.projectEnvironments.table.repository"),
				key: "remote",
				width: 144,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("generic.project"),
				key: "projects",
				width: 144,
				disableSort: true,
				resize: false
			},
			{
				title: "",
				key: "actions",
				align: "end",
				width: 56,
				disableSort: true,
				resize: false,
				value: () => void 0
			}
		]);
		const actions = computed(() => [{
			label: i18n.baseText("generic.edit"),
			id: "edit"
		}, {
			label: i18n.baseText("settings.promotions.environment.remove"),
			id: "remove",
			variant: "destructive",
			divided: true
		}]);
		function onAction(action, environment) {
			if (action === "edit") emit("edit", environment);
			else emit("remove", environment);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nDataTableServer_default), {
				headers: headers.value,
				items: __props.environments,
				"items-length": __props.environments.length,
				loading: __props.loading,
				pagination: false,
				"item-value": "id"
			}, createSlots({
				[`item.name`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), { title: item.name }, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
					_: 2
				}, 1032, ["title"])]),
				[`item.direction`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.direction) }, [createVNode(unref(N8nIcon_default), {
					icon: unref(promotionDirectionIcon)[item.direction],
					color: "text-dark",
					size: "small"
				}, null, 8, ["icon"]), createVNode(unref(N8nText_default), null, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.promotions.projectEnvironments.direction.${item.direction}`)), 1)]),
					_: 2
				}, 1024)], 2)]),
				[`item.remote`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.repository) }, [createVNode(unref(N8nText_default), {
					class: normalizeClass(_ctx.$style.ellipsis),
					title: item.remote.remoteUrl
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(promotionRepositoryLabel)(item.remote)), 1)]),
					_: 2
				}, 1032, ["class", "title"]), createVNode(unref(N8nText_default), {
					class: normalizeClass(_ctx.$style.ellipsis),
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(promotionEnvironmentBranch)(item)), 1)]),
					_: 2
				}, 1032, ["class"])], 2)]),
				[`item.projects`]: withCtx(({ item }) => [item.projects.length > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.wrap)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.projects.map((project) => project.name).join(", ")), 1)]),
					_: 2
				}, 1032, ["class"])) : item.direction === "promote" ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 1,
					variant: "outline",
					size: "small",
					disabled: __props.busy,
					"aria-label": unref(i18n).baseText("settings.promotions.projectEnvironments.link.button.label", { interpolate: { name: item.name } }),
					"data-test-id": "promotion-project-environment-link",
					onClick: ($event) => emit("link", item)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.link.button")), 1)]),
					_: 1
				}, 8, [
					"disabled",
					"aria-label",
					"onClick"
				])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.notLinked")), 1)]),
					_: 1
				}))]),
				[`item.actions`]: withCtx(({ item }) => [createBaseVNode("span", _hoisted_1$1, [createVNode(unref(N8nActionDropdown_default), {
					items: actions.value,
					disabled: __props.busy,
					placement: "bottom-end",
					onSelect: ($event) => onAction($event, item)
				}, {
					activator: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						variant: "ghost",
						icon: "ellipsis",
						size: "small",
						disabled: __props.busy,
						"aria-label": unref(i18n).baseText("settings.promotions.projectEnvironments.table.menu", { interpolate: { name: item.name } })
					}, null, 8, ["disabled", "aria-label"])]),
					_: 2
				}, 1032, [
					"items",
					"disabled",
					"onSelect"
				])])]),
				_: 2
			}, [_ctx.$slots.empty ? {
				name: "cover",
				fn: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.empty) }, [renderSlot(_ctx.$slots, "empty")], 2)]),
				key: "0"
			} : void 0]), 1032, [
				"headers",
				"items",
				"items-length",
				"loading"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	direction: "_direction_b36o8_1",
	repository: "_repository_b36o8_7",
	ellipsis: "_ellipsis_b36o8_13",
	wrap: "_wrap_b36o8_20",
	empty: "_empty_b36o8_28"
} }]]);
// ../../modules/promotions/frontend/src/components/PromotionProjectLinkDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var FIELD_ID = "promotion-project-link-project";
var FIELD_ERROR_ID = "promotion-project-link-project-error";
var PromotionProjectLinkDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionProjectLinkDialog",
	props: {
		open: { type: Boolean },
		environmentId: {},
		environmentName: {},
		linkedProjectIds: {}
	},
	emits: [
		"update:open",
		"linked",
		"outdated"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const field = useTemplateRef("field");
		const blockedReasonId = useId();
		const projects = ref([]);
		const isLoadingProjects = ref(true);
		const loadFailed = ref(false);
		const projectId = ref();
		const showFieldError = ref(false);
		const requestError = ref();
		const isSubmitting = ref(false);
		const linkFailed = ref(false);
		const listOpen = ref(false);
		const description = computed(() => i18n.baseText("settings.promotions.projectEnvironments.link.dialog.description", { interpolate: { environment: props.environmentName } }));
		const items = computed(() => projects.value.filter(({ id }) => !props.linkedProjectIds.includes(id)).map(({ id, name }) => ({
			value: id,
			label: name ?? id
		})).sort((a, b) => a.label.localeCompare(b.label)));
		const noProjectLeft = computed(() => !isLoadingProjects.value && !loadFailed.value && items.value.length === 0);
		const canLink = computed(() => !loadFailed.value && !noProjectLeft.value);
		const fieldDescribedBy = computed(() => {
			if (showFieldError.value) return FIELD_ERROR_ID;
			return noProjectLeft.value ? blockedReasonId : void 0;
		});
		onMounted(async () => {
			try {
				projects.value = (await searchProjects(rootStore.restApiContext, { type: "team" })).data;
			} catch {
				loadFailed.value = true;
			} finally {
				isLoadingProjects.value = false;
			}
		});
		function onProject(value) {
			projectId.value = typeof value === "string" ? value : void 0;
			showFieldError.value = false;
			requestError.value = void 0;
		}
		function close() {
			emit("update:open", false);
			if (linkFailed.value) emit("outdated");
		}
		function onOpenChange(value) {
			if (value || isSubmitting.value) return;
			close();
		}
		function focusDialogInsteadOfFirstField(event) {
			event.preventDefault();
			if (event.target instanceof HTMLElement) event.target.focus();
		}
		async function submit() {
			if (isSubmitting.value || !canLink.value) return;
			const project = items.value.find(({ value }) => value === projectId.value);
			if (!project) {
				showFieldError.value = true;
				await nextTick();
				field.value?.focusOnInput();
				await nextTick();
				listOpen.value = false;
				return;
			}
			isSubmitting.value = true;
			requestError.value = void 0;
			try {
				await linkProjectToPromotionEnvironment(rootStore.publicApiContext, props.environmentId, project.value);
				linkFailed.value = false;
				emit("linked", {
					id: project.value,
					name: project.label
				});
			} catch (error) {
				linkFailed.value = true;
				requestError.value = getErrorMessage(error);
			} finally {
				isSubmitting.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: "medium",
				"aria-description": description.value,
				"data-test-id": "promotion-project-link-dialog",
				"onUpdate:open": onOpenChange,
				onOpenAutoFocus: focusDialogInsteadOfFirstField
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.link.dialog.title", { interpolate: { environment: __props.environmentName } })), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("form", {
							id: "promotion-project-link-form",
							class: normalizeClass(_ctx.$style.form),
							onSubmit: withModifiers(submit, ["prevent"])
						}, [
							createVNode(unref(N8nText_default), { color: "text-base" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(description.value), 1)]),
								_: 1
							}),
							createBaseVNode("div", null, [createVNode(unref(N8nInputLabel_default), {
								"input-name": FIELD_ID,
								label: unref(i18n).baseText("generic.project")
							}, {
								default: withCtx(() => [createVNode(unref(Combobox_default), {
									id: FIELD_ID,
									ref_key: "field",
									ref: field,
									open: listOpen.value,
									"onUpdate:open": _cache[0] || (_cache[0] = ($event) => listOpen.value = $event),
									"model-value": projectId.value,
									items: items.value,
									loading: isLoadingProjects.value,
									disabled: isSubmitting.value || loadFailed.value,
									placeholder: unref(i18n).baseText("settings.promotions.projectEnvironments.link.dialog.placeholder"),
									"empty-text": noProjectLeft.value ? unref(i18n).baseText("settings.promotions.projectEnvironments.link.dialog.noProjects") : void 0,
									"aria-required": "true",
									"aria-invalid": showFieldError.value ? "true" : void 0,
									"aria-describedby": fieldDescribedBy.value,
									"data-test-id": "promotion-project-link-select",
									"onUpdate:modelValue": onProject
								}, null, 8, [
									"open",
									"model-value",
									"items",
									"loading",
									"disabled",
									"placeholder",
									"empty-text",
									"aria-invalid",
									"aria-describedby"
								])]),
								_: 1
							}, 8, ["label"]), showFieldError.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								id: FIELD_ERROR_ID,
								class: normalizeClass(_ctx.$style.hint),
								size: "small",
								color: "danger"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.link.dialog.projectRequired")), 1)]),
								_: 1
							}, 8, ["class"])) : noProjectLeft.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 1,
								id: unref(blockedReasonId),
								class: normalizeClass(_ctx.$style.hint),
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.link.dialog.noProjects")), 1)]),
								_: 1
							}, 8, ["id", "class"])) : createCommentVNode("", true)]),
							createVNode(unref(N8nCallout_default), {
								theme: "warning",
								role: "note",
								"data-test-id": "promotion-project-link-impact"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.link.dialog.impact")), 1)]),
								_: 1
							}),
							loadFailed.value || requestError.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 0,
								id: loadFailed.value ? unref(blockedReasonId) : void 0,
								theme: "danger",
								"data-test-id": "promotion-project-link-error"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(loadFailed.value ? unref(i18n).baseText("settings.promotions.projectEnvironments.link.error.projects") : requestError.value), 1)]),
								_: 1
							}, 8, ["id"])) : createCommentVNode("", true)
						], 34)]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							type: "button",
							variant: "outline",
							disabled: isSubmitting.value,
							"data-test-id": "promotion-project-link-cancel",
							onClick: close
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
							type: "submit",
							form: "promotion-project-link-form",
							loading: isSubmitting.value,
							disabled: !canLink.value,
							"focusable-when-disabled": !canLink.value,
							"aria-describedby": canLink.value ? void 0 : unref(blockedReasonId),
							"data-test-id": "promotion-project-link-confirm"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.link.button")), 1)]),
							_: 1
						}, 8, [
							"loading",
							"disabled",
							"focusable-when-disabled",
							"aria-describedby"
						])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open", "aria-description"]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_h0zp6_1",
	hint: "_hint_h0zp6_7"
} }]]);
// ../../modules/promotions/frontend/src/views/PromotionProjectEnvironmentsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = {
	key: 0,
	class: "mt-s"
};
var PromotionProjectEnvironmentsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionProjectEnvironmentsView",
	setup(__props) {
		const i18n = useI18n();
		const toast = useToast();
		const router = useRouter();
		const rootStore = useRootStore();
		const documentTitle = useDocumentTitle({ releaseChannel: useSettingsStore().settings.releaseChannel });
		const { removeEnvironment } = usePromotionEnvironmentRemoval();
		const addButton = useTemplateRef("addButton");
		const environments = ref([]);
		const isLoading = ref(true);
		const loadError = ref(false);
		const removing = ref(false);
		const reloading = ref(false);
		const linking = ref();
		let linkTrigger = null;
		const search = ref("");
		const direction = ref();
		const directionItems = computed(() => promotionDirectionSchema.options.map((value) => ({
			value,
			label: i18n.baseText(`settings.promotions.projectEnvironments.direction.${value}`)
		})));
		const addItems = computed(() => directionItems.value.map(({ value, label }) => ({
			id: value,
			label
		})));
		const rows = computed(() => {
			const term = search.value.trim().toLowerCase();
			return environments.value.filter((environment) => (!direction.value || environment.direction === direction.value) && [environment.name, ...environment.projects.map((project) => project.name)].some((text) => text.toLowerCase().includes(term)));
		});
		const promoteProjectIds = computed(() => environments.value.filter((environment) => environment.direction === "promote").flatMap((environment) => environment.projects.map((project) => project.id)));
		async function load() {
			try {
				environments.value = await fetchPromotionEnvironments(rootStore.publicApiContext, { scope: "projects" });
				loadError.value = false;
			} catch (error) {
				loadError.value = true;
				toast.showError(error, i18n.baseText("settings.promotions.environments.error.title"));
			} finally {
				isLoading.value = false;
			}
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.promotions.projectEnvironments.title"));
			await load();
		});
		function onDirection(value) {
			direction.value = promotionDirectionSchema.safeParse(value).data;
		}
		function add(value) {
			router.push({
				name: PROMOTIONS_PROJECT_ENVIRONMENT_ADD_VIEW,
				params: { direction: value }
			});
		}
		function edit(environment) {
			router.push({
				name: PROMOTIONS_PROJECT_ENVIRONMENT_EDIT_VIEW,
				params: { environmentId: environment.id }
			});
		}
		async function reloadEnvironments() {
			reloading.value = true;
			await load();
			reloading.value = false;
		}
		async function focusAddButton() {
			await nextTick();
			addButton.value?.$el?.focus();
		}
		function openLinkDialog(environment) {
			linkTrigger = document.activeElement;
			linking.value = environment;
		}
		async function onOutdated() {
			const trigger = linkTrigger;
			await reloadEnvironments();
			await nextTick();
			if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
			else await focusAddButton();
		}
		async function onLinked(project) {
			const environment = linking.value;
			linking.value = void 0;
			await reloadEnvironments();
			toast.showMessage({
				title: i18n.baseText("settings.promotions.projectEnvironments.link.toast.linked", { interpolate: {
					project: project.name,
					environment: environment?.name ?? ""
				} }),
				type: "success"
			});
			await focusAddButton();
		}
		async function remove(environment) {
			if (!await removeEnvironment(environment, () => removing.value = true)) {
				removing.value = false;
				return;
			}
			await load();
			removing.value = false;
			toast.showMessage({
				title: i18n.baseText("settings.promotions.environment.toast.removed", { interpolate: { name: environment.name } }),
				type: "success"
			});
			await focusAddButton();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"full-width": "",
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.promotions.environment.back"),
				"data-test-id": "promotion-project-environments-view",
				onBack: _cache[3] || (_cache[3] = ($event) => unref(router).push({ name: unref("PromotionsSettings") }))
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.promotions.projectEnvironments.title"),
						description: unref(i18n).baseText("settings.promotions.projectEnvironments.page.description"),
						"show-docs-link": false
					}, null, 8, ["title", "description"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [
						createVNode(unref(Input_default), {
							modelValue: search.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => search.value = $event),
							class: normalizeClass(_ctx.$style.search),
							placeholder: unref(i18n).baseText("settings.promotions.projectEnvironments.page.search"),
							"aria-label": unref(i18n).baseText("settings.promotions.projectEnvironments.page.search"),
							clearable: "",
							"data-test-id": "promotion-project-environments-search"
						}, {
							prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
							_: 1
						}, 8, [
							"modelValue",
							"class",
							"placeholder",
							"aria-label"
						]),
						createVNode(unref(N8nPopover_default), {
							width: "calc(var(--spacing--5xl) + var(--spacing--2xl))",
							align: "end"
						}, {
							trigger: withCtx(() => [createVNode(unref(N8nTooltip_default), {
								content: unref(i18n).baseText("forms.resourceFiltersDropdown.filters"),
								"as-child": ""
							}, {
								default: withCtx(() => [createVNode(unref(N8nButton_default), {
									class: normalizeClass(_ctx.$style.trigger),
									variant: "outline",
									icon: "funnel",
									"icon-only": !direction.value,
									"aria-label": unref(i18n).baseText("forms.resourceFiltersDropdown.filters"),
									"data-test-id": "promotion-project-environments-filters-trigger"
								}, {
									default: withCtx(() => [direction.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nBadge_default), {
										variant: "primary",
										"data-test-id": "promotion-project-environments-filters-count"
									}, {
										default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" 1 ", -1)])]),
										_: 1
									}), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("forms.resourceFiltersDropdown.filters")), 1)], 64)) : createCommentVNode("", true)]),
									_: 1
								}, 8, [
									"class",
									"icon-only",
									"aria-label"
								])]),
								_: 1
							}, 8, ["content"])]),
							content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.filters) }, [
								createVNode(unref(N8nInputLabel_default), {
									label: unref(i18n).baseText("settings.promotions.projectEnvironments.direction"),
									bold: false,
									size: "small",
									color: "text-base",
									class: "mb-3xs"
								}, null, 8, ["label"]),
								createVNode(unref(Select_default), {
									"model-value": direction.value,
									items: directionItems.value,
									size: "large",
									clearable: "",
									placeholder: unref(i18n).baseText("settings.promotions.projectEnvironments.filter.all"),
									"aria-label": unref(i18n).baseText("settings.promotions.projectEnvironments.direction"),
									"data-test-id": "promotion-project-environments-direction-filter",
									"onUpdate:modelValue": onDirection
								}, null, 8, [
									"model-value",
									"items",
									"placeholder",
									"aria-label"
								]),
								direction.value ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nLink_default), {
									"data-test-id": "promotion-project-environments-filters-reset",
									onClick: _cache[1] || (_cache[1] = ($event) => direction.value = void 0)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("forms.resourceFiltersDropdown.reset")), 1)]),
									_: 1
								})])) : createCommentVNode("", true)
							], 2)]),
							_: 1
						}),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.spacer) }, null, 2),
						createVNode(unref(N8nActionDropdown_default), {
							items: addItems.value,
							placement: "bottom-end",
							"data-test-id": "promotion-project-environments-add",
							onSelect: add
						}, {
							activator: withCtx(() => [createVNode(unref(N8nButton_default), {
								ref_key: "addButton",
								ref: addButton,
								"data-test-id": "promotion-project-environments-add-button"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.page.add")) + " ", 1), createVNode(unref(N8nIcon_default), {
									icon: "chevron-down",
									size: "small"
								})]),
								_: 1
							}, 512)]),
							_: 1
						}, 8, ["items"])
					], 2),
					loadError.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						color: "text-light",
						"data-test-id": "promotion-project-environments-load-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.environments.error.title")), 1)]),
						_: 1
					})) : (openBlock(), createBlock(PromotionProjectEnvironmentsTable_default, {
						key: 1,
						environments: rows.value,
						loading: isLoading.value,
						busy: removing.value || reloading.value,
						onEdit: edit,
						onRemove: remove,
						onLink: openLinkDialog
					}, createSlots({ _: 2 }, [!isLoading.value && rows.value.length === 0 ? {
						name: "empty",
						fn: withCtx(() => [environments.value.length === 0 ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.empty),
							"data-test-id": "promotion-project-environments-empty"
						}, [
							createVNode(unref(N8nText_default), {
								tag: "h2",
								step: "md",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.empty")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nText_default), { color: "text-light" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.empty.description")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nActionDropdown_default), {
								items: addItems.value,
								placement: "bottom",
								"data-test-id": "promotion-project-environments-empty-add",
								onSelect: add
							}, {
								activator: withCtx(() => [createVNode(unref(N8nButton_default), { "data-test-id": "promotion-project-environments-empty-add-button" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.page.add")) + " ", 1), createVNode(unref(N8nIcon_default), {
										icon: "chevron-down",
										size: "small"
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["items"])
						], 2)) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: "text-light",
							"data-test-id": "promotion-project-environments-no-match"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.noMatch")), 1)]),
							_: 1
						}))]),
						key: "0"
					} : void 0]), 1032, [
						"environments",
						"loading",
						"busy"
					])),
					linking.value ? (openBlock(), createBlock(PromotionProjectLinkDialog_default, {
						key: 2,
						open: "",
						"environment-id": linking.value.id,
						"environment-name": linking.value.name,
						"linked-project-ids": promoteProjectIds.value,
						"onUpdate:open": _cache[2] || (_cache[2] = ($event) => linking.value = void 0),
						onLinked,
						onOutdated
					}, null, 8, [
						"environment-id",
						"environment-name",
						"linked-project-ids"
					])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["class", "back-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_q0tol_1",
	toolbar: "_toolbar_q0tol_12",
	search: "_search_q0tol_21",
	spacer: "_spacer_q0tol_27",
	filters: "_filters_q0tol_31",
	trigger: "_trigger_q0tol_35",
	empty: "_empty_q0tol_40"
} }]]);
export { PromotionProjectEnvironmentsView_default as default };
