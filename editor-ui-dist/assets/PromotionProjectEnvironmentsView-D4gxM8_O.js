import { $d as createElementBlock, $f as ref, Cf as openBlock, Ef as renderSlot, Ff as useTemplateRef, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, hf as nextTick, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { EL as N8nActionDropdown_default, GE as useRootStore, Hk as promotionDirectionSchema, JI as N8nInputLabel_default, ML as N8nBadge_default, PE as useToast, TL as N8nActionToggle_default, WE as useSettingsStore, ZL as N8nTooltip_default, bI as SettingsLayout_default, gR as useI18n, ht as PROMOTIONS_PROJECT_ENVIRONMENT_EDIT_VIEW, iR as N8nButton_default, jh as N8nDataTableServer_default, mt as PROMOTIONS_PROJECT_ENVIRONMENT_ADD_VIEW, nR as N8nText_default, oR as N8nIcon_default, qI as N8nLink_default, qL as Input_default, rL as Select_default, rR as N8nIconButton_default, sR as _plugin_vue_export_helper_default, uI as N8nPopover_default, vm as useDocumentTitle, yI as SettingsPageHeader_default } from "./app-CZfoQdN6.js";
import { o as promotionDirectionIcon, s as promotionEnvironmentBranch, u as promotionRepositoryLabel } from "./promotionsSettings.utils-B8ImtInA.js";
import { t as usePromotionEnvironmentRemoval } from "./usePromotionEnvironmentRemoval-DyKfTc8K.js";
import { f as fetchPromotionEnvironments } from "./promotionsSettings.api-D3eOxyZk.js";
// ../../modules/promotions/frontend/src/components/PromotionProjectEnvironmentsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var PromotionProjectEnvironmentsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionProjectEnvironmentsTable",
	props: {
		environments: {},
		loading: { type: Boolean },
		busy: { type: Boolean }
	},
	emits: ["edit", "remove"],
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
			value: "edit"
		}, {
			label: i18n.baseText("settings.promotions.environment.remove"),
			value: "remove",
			destructive: true,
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
				}, 1032, ["class"])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.promotions.projectEnvironments.notLinked")), 1)]),
					_: 1
				}))]),
				[`item.actions`]: withCtx(({ item }) => [createVNode(unref(N8nActionToggle_default), {
					actions: actions.value,
					disabled: __props.busy,
					"data-test-id": "promotion-project-environment-menu",
					onAction: ($event) => onAction($event, item)
				}, {
					default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						variant: "ghost",
						icon: "ellipsis",
						size: "small",
						disabled: __props.busy,
						"aria-label": unref(i18n).baseText("settings.promotions.projectEnvironments.table.menu", { interpolate: { name: item.name } })
					}, null, 8, ["disabled", "aria-label"])]),
					_: 2
				}, 1032, [
					"actions",
					"disabled",
					"onAction"
				])]),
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
			await nextTick();
			addButton.value?.$el?.focus();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"full-width": "",
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.promotions.environment.back"),
				"data-test-id": "promotion-project-environments-view",
				onBack: _cache[2] || (_cache[2] = ($event) => unref(router).push({ name: unref("PromotionsSettings") }))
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
										default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" 1 ", -1)])]),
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
						busy: removing.value,
						onEdit: edit,
						onRemove: remove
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
					]))
				]),
				_: 1
			}, 8, ["class", "back-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_w9s40_1",
	toolbar: "_toolbar_w9s40_25",
	search: "_search_w9s40_34",
	spacer: "_spacer_w9s40_40",
	filters: "_filters_w9s40_44",
	trigger: "_trigger_w9s40_48",
	empty: "_empty_w9s40_53"
} }]]);
export { PromotionProjectEnvironmentsView_default as default };
