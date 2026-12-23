const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/SkillCatalogDetail-DlXYKBk0.js","assets/vendor-DVQduz7e.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-B14ub3uy.js","assets/app-uqjmYx4Y.css","assets/SkillAddedLabel-BLmw9PiY.js","assets/SkillAddedLabel-lhL5iX77.css","assets/skills.api-Dk-cOj_I.js","assets/skillFileLinks-CaoJyOAO.js","assets/useAgentSkillImport-Bmklqjzj.js","assets/SkillCatalogDetail-B9vlrI20.css"])))=>i.map(i=>d[i]);
import { Af as openBlock, Cp as init_shared_esm_bundler, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, df as defineAsyncComponent, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { OC as TELEMETRY_EVENT, QR as Input_default, _z as __vitePreload, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, iM as SKILL_CATALOG, lz as N8nButton_default, nM as CATALOG_CATEGORIES, nR as N8nExternalLink_default, rM as CATALOG_REVIEWED_AT, rl as useSkillTelemetry, sR as Select_default, sz as N8nText_default, xz as useI18n } from "./app-B14ub3uy.js";
import { o as useSkillScopeDisplay } from "./skills.utils-BQvvarnO.js";
import { t as SkillAddedLabel_default } from "./SkillAddedLabel-BLmw9PiY.js";
// src/features/settings/context/catalog/SkillCatalog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["aria-label"];
var _hoisted_2 = [
	"id",
	"href",
	"aria-label",
	"data-attr",
	"onClick"
];
var SkillCatalog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillCatalog",
	props: {
		loading: { type: Boolean },
		canAdd: { type: Boolean },
		projectId: {},
		sources: {},
		telemetryContext: {}
	},
	emits: ["select", "openInstalled"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const SkillCatalogDetail = defineAsyncComponent(async () => await __vitePreload(() => import("./SkillCatalogDetail-DlXYKBk0.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11])));
		const route = useRoute();
		const router = useRouter();
		const skillTelemetry = useSkillTelemetry(route.query.skillsFrom);
		let openedFrom = "direct";
		const catalog = useTemplateRef("catalog");
		const scrollContainer = () => catalog.value?.closest("[data-settings-scroll-container]");
		const catalogSkillId = computed(() => route.query.catalogSkill);
		let listScrollTop = 0;
		watch(catalogSkillId, (id, previousId) => {
			if (id && !previousId) listScrollTop = scrollContainer()?.scrollTop ?? 0;
		}, { flush: "sync" });
		watch(catalogSkillId, async (id, previousId) => {
			if (!id && !previousId) return;
			await nextTick();
			const scroller = scrollContainer();
			if (scroller) scroller.scrollTop = id ? 0 : listScrollTop;
			((!id && typeof previousId === "string" ? document.getElementById(`catalog-details-${previousId}`) : null) ?? catalog.value)?.focus();
		}, { immediate: true });
		const selected = computed(() => SKILL_CATALOG.find((entry) => entry.id === catalogSkillId.value));
		const { scopeDisplay } = useSkillScopeDisplay();
		const installations = computed(() => props.sources?.flatMap((source) => (source.catalogSkills ?? []).map((skill) => ({
			...skill,
			projectId: source.projectId,
			label: scopeDisplay({
				...source,
				scope: source.projectId ? "project" : "instance"
			}).label
		}))));
		function installed(entry) {
			return installations.value?.filter((skill) => skill.catalogSkillId === entry.id);
		}
		function catalogRoute(entry) {
			return { query: {
				view: "discover",
				catalogSkill: entry?.id
			} };
		}
		function openDetails(entry) {
			openedFrom = search.value.trim() ? "search" : "browse";
			router.push(catalogRoute(entry));
		}
		const i18n = useI18n();
		const search = ref("");
		const category = ref("all");
		watch(catalogSkillId, (id) => {
			const context = props.telemetryContext ?? skillTelemetry.context;
			if (!id) skillTelemetry.track(TELEMETRY_EVENT.CONTEXT.USER_VIEWED_SKILL_CATALOG, {
				...context,
				catalog_version: CATALOG_REVIEWED_AT
			});
			else if (selected.value) skillTelemetry.track(TELEMETRY_EVENT.CONTEXT.USER_VIEWED_CATALOG_SKILL, {
				...context,
				catalog_skill_id: selected.value.id,
				category: selected.value.category,
				opened_from: openedFrom
			});
			openedFrom = "direct";
		}, { immediate: true });
		const categoryKeys = {
			build: "settings.context.skills.catalog.categories.build",
			improve: "settings.context.skills.catalog.categories.improve",
			agents: "settings.context.skills.catalog.categories.agents",
			data: "settings.context.skills.catalog.categories.data",
			writing: "settings.context.skills.catalog.categories.writing",
			design: "settings.context.skills.catalog.categories.design"
		};
		const categories = computed(() => [{
			value: "all",
			label: i18n.baseText("settings.context.skills.catalog.all")
		}, ...CATALOG_CATEGORIES.map((value) => ({
			value,
			label: i18n.baseText(categoryKeys[value])
		}))]);
		const groups = computed(() => {
			const term = search.value.trim().toLocaleLowerCase();
			const matches = SKILL_CATALOG.filter((entry) => (category.value === "all" || category.value === entry.category) && [
				entry.id,
				entry.name.replaceAll("-", " "),
				i18n.baseText(entry.descriptionKey),
				entry.publisher,
				entry.repository
			].some((text) => text.toLocaleLowerCase().includes(term)));
			matches.sort((a, b) => CATALOG_CATEGORIES.indexOf(a.category) - CATALOG_CATEGORIES.indexOf(b.category));
			return [{
				label: i18n.baseText("settings.context.skills.catalog.fromN8n"),
				skills: matches.filter((entry) => entry.isOfficial)
			}, {
				label: i18n.baseText("settings.context.skills.catalog.community"),
				skills: matches.filter((entry) => !entry.isOfficial)
			}].filter((group) => group.skills.length > 0);
		});
		function installs(entry) {
			return i18n.baseText("settings.context.skills.catalog.installs", { interpolate: { count: new Intl.NumberFormat(i18n.locale).format(entry.installs ?? 0) } });
		}
		return (_ctx, _cache) => {
			return unref(route).query.catalogSkill ? (openBlock(), createElementBlock("section", {
				key: 0,
				ref_key: "catalog",
				ref: catalog,
				class: normalizeClass(_ctx.$style.catalog),
				tabindex: "-1",
				"data-test-id": "skill-catalog"
			}, [createVNode(unref(N8nButton_default), {
				variant: "ghost",
				icon: "arrow-left",
				class: normalizeClass(_ctx.$style.back),
				onClick: _cache[0] || (_cache[0] = ($event) => unref(router).push(catalogRoute()))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.back")), 1)]),
				_: 1
			}, 8, ["class"]), selected.value ? (openBlock(), createBlock(unref(SkillCatalogDetail), {
				key: selected.value.id,
				entry: selected.value,
				installed: installed(selected.value),
				"can-add": __props.canAdd,
				"project-id": __props.projectId,
				disabled: __props.loading,
				onAdd: _cache[1] || (_cache[1] = ($event) => emit("select", selected.value)),
				onOpenInstalled: _cache[2] || (_cache[2] = ($event) => emit("openInstalled", $event))
			}, null, 8, [
				"entry",
				"installed",
				"can-add",
				"project-id",
				"disabled"
			])) : (openBlock(), createBlock(unref(N8nText_default), { key: 1 }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.unavailable")), 1)]),
				_: 1
			}))], 2)) : (openBlock(), createElementBlock("section", {
				key: 1,
				ref_key: "catalog",
				ref: catalog,
				class: normalizeClass(_ctx.$style.catalog),
				tabindex: "-1",
				"data-test-id": "skill-catalog"
			}, [
				__props.loading ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					role: "status"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.loading")), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.filters) }, [createVNode(unref(Input_default), {
					class: normalizeClass(_ctx.$style.searchFilter),
					modelValue: search.value,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => search.value = $event),
					size: "large",
					"aria-label": unref(i18n).baseText("settings.context.skills.catalog.search"),
					placeholder: unref(i18n).baseText("settings.context.skills.catalog.searchPlaceholder"),
					clearable: "",
					"data-test-id": "skill-catalog-search"
				}, {
					prefix: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "search",
						size: "medium"
					})]),
					_: 1
				}, 8, [
					"class",
					"modelValue",
					"aria-label",
					"placeholder"
				]), createVNode(unref(Select_default), {
					class: normalizeClass(_ctx.$style.categoryFilter),
					modelValue: category.value,
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => category.value = $event),
					items: categories.value,
					size: "large",
					"aria-label": unref(i18n).baseText("settings.context.skills.catalog.category"),
					"data-test-id": "skill-catalog-category"
				}, null, 8, [
					"class",
					"modelValue",
					"items",
					"aria-label"
				])], 2),
				groups.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					tag: "p",
					"data-test-id": "skill-catalog-empty"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.noResults")), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
					return openBlock(), createElementBlock("section", {
						key: group.label,
						"aria-label": group.label,
						class: normalizeClass(_ctx.$style.group)
					}, [createVNode(unref(N8nText_default), {
						tag: "h2",
						step: "lg",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(group.label), 1)]),
						_: 2
					}, 1024), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.grid) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.skills, (entry) => {
						return openBlock(), createElementBlock("li", { key: entry.id }, [createVNode(unref(N8nCard_default), {
							hoverable: "",
							class: normalizeClass(_ctx.$style.card),
							"data-test-id": `skill-catalog-${entry.id}`
						}, {
							default: withCtx(() => [
								createBaseVNode("div", { class: normalizeClass(_ctx.$style.identity) }, [
									createVNode(unref(N8nText_default), {
										tag: "h3",
										step: "md",
										bold: ""
									}, {
										default: withCtx(() => [createBaseVNode("a", {
											id: `catalog-details-${entry.id}`,
											class: normalizeClass(["overlay-link", _ctx.$style.detailsLink]),
											href: unref(router).resolve(catalogRoute(entry)).href,
											"aria-label": unref(i18n).baseText("settings.context.skills.catalog.detailsFor", { interpolate: { name: entry.name } }),
											"data-test-id": "skill-catalog-details",
											"data-attr": `skill-catalog-details-${entry.id}`,
											onClick: withModifiers(($event) => openDetails(entry), [
												"left",
												"exact",
												"prevent"
											])
										}, toDisplayString(entry.name), 11, _hoisted_2)]),
										_: 2
									}, 1024),
									createVNode(unref(N8nText_default), {
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createVNode(unref(N8nExternalLink_default), {
											class: normalizeClass(_ctx.$style.repository),
											href: `https://github.com/${entry.repository}`,
											inline: "",
											size: "small"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(entry.repository), 1)]),
											_: 2
										}, 1032, ["class", "href"])]),
										_: 2
									}, 1024),
									createVNode(unref(N8nText_default), {
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(categoryKeys[entry.category])), 1)]),
										_: 2
									}, 1024)
								], 2),
								createVNode(unref(N8nText_default), {
									tag: "p",
									color: "text-base",
									class: normalizeClass(_ctx.$style.description)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(entry.descriptionKey)), 1)]),
									_: 2
								}, 1032, ["class"]),
								createVNode(SkillAddedLabel_default, {
									scopes: installed(entry),
									"data-test-id": "skill-catalog-installed"
								}, null, 8, ["scopes"]),
								createBaseVNode("div", { class: normalizeClass(_ctx.$style.cardFooter) }, [entry.installs !== void 0 ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									class: normalizeClass(_ctx.$style.installs),
									size: "small",
									color: "text-light"
								}, {
									default: withCtx(() => [createVNode(unref(N8nIcon_default), {
										icon: "download",
										size: "medium",
										"aria-hidden": "true"
									}), createTextVNode(" " + toDisplayString(installs(entry)), 1)]),
									_: 2
								}, 1032, ["class"])) : createCommentVNode("", true), createVNode(unref(N8nText_default), {
									class: normalizeClass(_ctx.$style.detailsHint),
									size: "small",
									"aria-hidden": "true"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.details")) + " ", 1), createVNode(unref(N8nIcon_default), {
										icon: "arrow-right",
										size: "medium"
									})]),
									_: 1
								}, 8, ["class"])], 2)
							]),
							_: 2
						}, 1032, ["class", "data-test-id"])]);
					}), 128))], 2)], 10, _hoisted_1);
				}), 128))
			], 2));
		};
	}
}), [["__cssModules", { "$style": {
	back: "_back_pcnxg_119",
	catalog: "_catalog_pcnxg_124",
	group: "_group_pcnxg_125",
	filters: "_filters_pcnxg_136",
	searchFilter: "_searchFilter_pcnxg_148",
	categoryFilter: "_categoryFilter_pcnxg_152",
	grid: "_grid_pcnxg_157",
	card: "_card_pcnxg_166",
	detailsLink: "_detailsLink_pcnxg_174",
	identity: "_identity_pcnxg_186",
	description: "_description_pcnxg_194",
	cardFooter: "_cardFooter_pcnxg_199",
	installs: "_installs_pcnxg_210",
	detailsHint: "_detailsHint_pcnxg_211",
	repository: "_repository_pcnxg_226"
} }]]);
export { SkillCatalog_default as default };
