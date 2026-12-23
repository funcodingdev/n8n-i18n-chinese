import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Gu as useCssVar, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, lp as shallowRef, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { $A as ASSISTANT_USAGE_USERS_SORT_OPTIONS, CD as useToast, K_ as splitName, LI as N8nUserInfo_default, MD as useSettingsStore, ND as useRootStore, QA as ASSISTANT_USAGE_PROJECTS_SORT_OPTIONS, XO as makeRestApiRequest, bz as i18n, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, nz as N8nTooltip_default, rR as N8nEmptyState_default, sR as Select_default, sg as N8nDataTableServer_default, sz as N8nText_default, vI as Loading_default, xz as useI18n } from "./app-B14ub3uy.js";
import { t as ProjectFilter_default } from "./ProjectFilter-BqUOXLb8.js";
import { t as Bar } from "./charts-5DHGtFdQ.js";
// src/features/ai/instanceAi/assistantUsage.api.ts
function toRangeQuery({ startDate, endDate, projectId }) {
	return {
		startDate: startDate.toISOString(),
		endDate: endDate.toISOString(),
		...projectId ? { projectId } : {}
	};
}
/** Totals and daily usage. The days are in the time zone of the browser. */
async function fetchAssistantUsage(context, filter) {
	return await makeRestApiRequest(context, "GET", "/assistant/usage", {
		...toRangeQuery(filter),
		timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
	});
}
async function fetchAssistantUsageUsers(context, { skip, take, sortBy, ...filter }) {
	return await makeRestApiRequest(context, "GET", "/assistant/usage/users", {
		...toRangeQuery(filter),
		skip,
		take,
		...sortBy ? { sortBy } : {}
	});
}
async function fetchAssistantUsageProjects(context, { skip, take, sortBy, ...filter }) {
	return await makeRestApiRequest(context, "GET", "/assistant/usage/projects", {
		...toRangeQuery(filter),
		skip,
		take,
		...sortBy ? { sortBy } : {}
	});
}
// src/features/ai/instanceAi/components/usage/usageFormat.ts
var numberFormat = new Intl.NumberFormat();
var compactNumberFormat = new Intl.NumberFormat(void 0, {
	notation: "compact",
	maximumFractionDigits: 1
});
function formatNumber(value) {
	return numberFormat.format(value);
}
/** Token counts get large, so the chart axis and the table show them short, such as `1.2M`. */
function formatCompactNumber(value) {
	return compactNumberFormat.format(value);
}
function totalTokens(usage) {
	return usage.inputTokens + usage.outputTokens;
}
/** The input and output tokens, one line each, with exact counts. */
function tokenBreakdown(usage) {
	return [i18n.baseText("instanceAi.usage.tokens.input", { interpolate: { count: formatNumber(usage.inputTokens) } }), i18n.baseText("instanceAi.usage.tokens.output", { interpolate: { count: formatNumber(usage.outputTokens) } })];
}
// src/features/ai/instanceAi/components/usage/AssistantUsageCharts.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantUsageCharts_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantUsageCharts",
	props: {
		days: {},
		refreshing: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		/**
		* The series of the created chart, bottom of the stack first. Neighbor colors
		* stay apart for color-blind readers.
		*/
		const CREATED_SERIES = [
			{
				key: "workflowsCreated",
				labelKey: "instanceAi.usage.created.workflows",
				colorToken: "--color--blue-500"
			},
			{
				key: "agentsCreated",
				labelKey: "instanceAi.usage.created.agents",
				colorToken: "--color--orange-500"
			},
			{
				key: "dataTablesCreated",
				labelKey: "instanceAi.usage.created.dataTables",
				colorToken: "--color--green-600"
			}
		];
		const i18n = useI18n();
		const colorText = useCssVar("--text-color--subtle", document.body);
		const colorTextStrong = useCssVar("--text-color", document.body);
		const colorBorder = useCssVar("--border-color", document.body);
		const colorGrid = useCssVar("--border-color--subtle", document.body);
		const colorSurface = useCssVar("--background--surface", document.body);
		const seriesColors = CREATED_SERIES.map(({ colorToken }) => useCssVar(colorToken, document.body));
		const colorBar = seriesColors[0];
		const dayFormat = new Intl.DateTimeFormat(void 0, {
			month: "short",
			day: "numeric"
		});
		/** `YYYY-MM-DD` in the time zone of the browser, as the backend buckets it. */
		function formatDay(isoDate) {
			const [year, month, day] = isoDate.split("-").map(Number);
			return dayFormat.format(new Date(year, month - 1, day));
		}
		const labels = computed(() => props.days.map((day) => formatDay(day.date)));
		/** The options that every chart of the page shares. */
		const baseOptions = computed(() => ({
			responsive: true,
			maintainAspectRatio: false,
			animation: false,
			plugins: {
				legend: { display: false },
				tooltip: {
					backgroundColor: colorSurface.value,
					titleColor: colorTextStrong.value,
					bodyColor: colorTextStrong.value,
					footerColor: colorTextStrong.value,
					borderColor: colorBorder.value,
					borderWidth: 1,
					padding: 12
				}
			},
			scales: {
				x: {
					grid: { display: false },
					afterBuildTicks: (axis) => {
						const lastDay = axis.ticks.at(-1);
						if (lastDay) lastDay.major = true;
					},
					ticks: {
						color: colorText.value,
						maxRotation: 0,
						autoSkip: true,
						major: { enabled: true }
					}
				},
				y: {
					beginAtZero: true,
					border: { display: false },
					grid: { color: colorGrid.value },
					ticks: {
						color: colorText.value,
						precision: 0
					}
				}
			}
		}));
		function singleSeries(label, data) {
			return {
				labels: labels.value,
				datasets: [{
					label,
					data,
					backgroundColor: colorBar.value,
					borderRadius: 4,
					maxBarThickness: 32
				}]
			};
		}
		const conversationsData = computed(() => singleSeries(i18n.baseText("instanceAi.usage.metric.conversations"), props.days.map((day) => day.conversations)));
		const conversationsOptions = computed(() => ({
			...baseOptions.value,
			plugins: {
				...baseOptions.value.plugins,
				tooltip: {
					...baseOptions.value.plugins?.tooltip,
					callbacks: { afterLabel: (item) => {
						const day = props.days[item.dataIndex];
						return day ? i18n.baseText("instanceAi.usage.conversations.messages", { interpolate: { count: formatNumber(day.messages) } }) : "";
					} }
				}
			}
		}));
		const tokensData = computed(() => singleSeries(i18n.baseText("instanceAi.usage.metric.tokens"), props.days.map(totalTokens)));
		const tokensOptions = computed(() => ({
			...baseOptions.value,
			plugins: {
				...baseOptions.value.plugins,
				tooltip: {
					...baseOptions.value.plugins?.tooltip,
					callbacks: {
						label: (item) => i18n.baseText("instanceAi.usage.tokens.total", { interpolate: { count: formatNumber(Number(item.raw)) } }),
						afterLabel: (item) => {
							const day = props.days[item.dataIndex];
							return day ? tokenBreakdown(day) : [];
						}
					}
				}
			},
			scales: {
				...baseOptions.value.scales,
				y: {
					...baseOptions.value.scales?.y,
					ticks: {
						...baseOptions.value.scales?.y?.ticks,
						callback: (value) => formatCompactNumber(Number(value))
					}
				}
			}
		}));
		const createdData = computed(() => ({
			labels: labels.value,
			datasets: CREATED_SERIES.map(({ key, labelKey }, seriesIndex) => ({
				label: i18n.baseText(labelKey),
				data: props.days.map((day) => day[key]),
				backgroundColor: seriesColors[seriesIndex].value,
				hoverBackgroundColor: seriesColors[seriesIndex].value,
				borderColor: colorSurface.value,
				hoverBorderColor: colorSurface.value,
				borderWidth: { top: 2 },
				borderSkipped: "start",
				maxBarThickness: 32
			}))
		}));
		const createdOptions = computed(() => ({
			...baseOptions.value,
			interaction: {
				mode: "index",
				intersect: false
			},
			plugins: {
				...baseOptions.value.plugins,
				tooltip: {
					...baseOptions.value.plugins?.tooltip,
					itemSort: (a, b) => b.datasetIndex - a.datasetIndex,
					filter: (item) => Number(item.raw) > 0,
					callbacks: {
						label: (item) => i18n.baseText("instanceAi.usage.created.count", { interpolate: {
							type: item.dataset.label ?? "",
							count: formatNumber(Number(item.raw))
						} }),
						footer: (items) => i18n.baseText("instanceAi.usage.created.total", { interpolate: { count: formatNumber(items.reduce((sum, item) => sum + Number(item.raw), 0)) } })
					}
				}
			},
			scales: {
				x: {
					...baseOptions.value.scales?.x,
					stacked: true
				},
				y: {
					...baseOptions.value.scales?.y,
					stacked: true
				}
			}
		}));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.charts, { [_ctx.$style.refreshing]: __props.refreshing }]) }, [
				createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.card),
					"data-test-id": "assistant-usage-conversations"
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						step: "md",
						bold: true
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.usage.conversations.title")), 1)]),
						_: 1
					}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.chart) }, [createVNode(unref(Bar), {
						data: conversationsData.value,
						options: conversationsOptions.value
					}, null, 8, ["data", "options"])], 2)]),
					_: 1
				}, 8, ["class"]),
				createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.card),
					"data-test-id": "assistant-usage-tokens"
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						step: "md",
						bold: true
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.usage.tokens.title")), 1)]),
						_: 1
					}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.chart) }, [createVNode(unref(Bar), {
						data: tokensData.value,
						options: tokensOptions.value
					}, null, 8, ["data", "options"])], 2)]),
					_: 1
				}, 8, ["class"]),
				createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.card),
					"data-test-id": "assistant-usage-created"
				}, {
					default: withCtx(() => [
						createVNode(unref(N8nText_default), {
							step: "md",
							bold: true
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.usage.created.title")), 1)]),
							_: 1
						}),
						createBaseVNode("ul", { class: normalizeClass(_ctx.$style.legend) }, [(openBlock(), createElementBlock(Fragment, null, renderList(CREATED_SERIES, (series, seriesIndex) => {
							return createBaseVNode("li", {
								key: series.key,
								class: normalizeClass(_ctx.$style.legendItem)
							}, [createBaseVNode("span", {
								class: normalizeClass(_ctx.$style.swatch),
								style: normalizeStyle({ backgroundColor: unref(seriesColors)[seriesIndex].value }),
								"aria-hidden": "true"
							}, null, 6), createVNode(unref(N8nText_default), { step: "sm" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(series.labelKey)), 1)]),
								_: 2
							}, 1024)], 2);
						}), 64))], 2),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.chart) }, [createVNode(unref(Bar), {
							data: createdData.value,
							options: createdOptions.value
						}, null, 8, ["data", "options"])], 2)
					]),
					_: 1
				}, 8, ["class"])
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	charts: "_charts_q77fc_1",
	card: "_card_q77fc_7",
	chart: "_chart_q77fc_1",
	legend: "_legend_q77fc_16",
	legendItem: "_legendItem_q77fc_25",
	swatch: "_swatch_q77fc_31",
	refreshing: "_refreshing_q77fc_39"
} }]]);
// src/features/ai/instanceAi/components/usage/AssistantUsageTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["data-test-id"];
var AssistantUsageTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantUsageTable",
	props: {
		filter: {},
		fetchPage: { type: Function },
		sortOptions: {},
		defaultSort: {},
		nameTitle: {},
		nameValue: { type: Function },
		extraHeaders: {},
		rowKey: { type: Function },
		testId: {}
	},
	setup(__props) {
		const props = __props;
		function isSortOption(value) {
			return props.sortOptions.some((option) => option === value);
		}
		const i18n = useI18n();
		const toast = useToast();
		const rows = shallowRef({
			count: 0,
			data: []
		});
		const isLoading = ref(false);
		const initialSort = () => [{
			id: props.defaultSort,
			desc: true
		}];
		const sortBy = ref(initialSort());
		const page = ref(0);
		const pageSize = ref(10);
		let latestRequest = 0;
		const metric = (key, width) => ({
			title: i18n.baseText(`instanceAi.usage.metric.${key}`),
			key,
			value: (row) => formatNumber(row[key]),
			width
		});
		const headers = [
			{
				title: props.nameTitle,
				key: "name",
				value: props.nameValue,
				minWidth: 220,
				disableSort: true
			},
			metric("conversations", 120),
			metric("messages", 100),
			metric("workflowsCreated", 140),
			metric("agentsCreated", 120),
			metric("dataTablesCreated", 150),
			{
				title: i18n.baseText("instanceAi.usage.metric.tokens"),
				key: "tokens",
				value: totalTokens,
				width: 100
			},
			...props.extraHeaders ?? []
		];
		async function load() {
			const request = ++latestRequest;
			const [sort] = sortBy.value;
			const sortOption = sort ? `${sort.id}:${sort.desc ? "desc" : "asc"}` : void 0;
			isLoading.value = true;
			try {
				const result = await props.fetchPage(props.filter, {
					skip: page.value * pageSize.value,
					take: pageSize.value,
					...sortOption && isSortOption(sortOption) ? { sortBy: sortOption } : {}
				});
				if (request === latestRequest) rows.value = result;
			} catch (error) {
				if (request === latestRequest) {
					rows.value = {
						count: 0,
						data: []
					};
					toast.showError(error, i18n.baseText("instanceAi.usage.loadError"));
				}
			} finally {
				if (request === latestRequest) isLoading.value = false;
			}
		}
		/** Shows the first page. The page watcher loads it when the page changes. */
		async function loadFirstPage() {
			if (page.value !== 0) {
				page.value = 0;
				return;
			}
			await load();
		}
		watch(() => props.filter, loadFirstPage);
		watch(sortBy, async (value) => {
			if (value.length === 0) {
				sortBy.value = initialSort();
				return;
			}
			await loadFirstPage();
		});
		watch(pageSize, loadFirstPage);
		watch(page, load);
		onMounted(load);
		onBeforeUnmount(() => {
			latestRequest++;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nDataTableServer_default), {
				"sort-by": sortBy.value,
				"onUpdate:sortBy": _cache[0] || (_cache[0] = ($event) => sortBy.value = $event),
				page: page.value,
				"onUpdate:page": _cache[1] || (_cache[1] = ($event) => page.value = $event),
				"items-per-page": pageSize.value,
				"onUpdate:itemsPerPage": _cache[2] || (_cache[2] = ($event) => pageSize.value = $event),
				headers,
				items: rows.value.data,
				"items-length": rows.value.count,
				"item-value": __props.rowKey,
				loading: isLoading.value,
				class: normalizeClass(_ctx.$style.table),
				"data-test-id": __props.testId
			}, {
				[`item.name`]: withCtx(({ item }) => [renderSlot(_ctx.$slots, "name", { item })]),
				[`item.tokens`]: withCtx(({ item }) => [createVNode(unref(N8nTooltip_default), { placement: "top" }, {
					content: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(tokenBreakdown)(item), (line) => {
						return openBlock(), createElementBlock("div", { key: line }, toDisplayString(line), 1);
					}), 128))]),
					default: withCtx(() => [createBaseVNode("span", { "data-test-id": `${__props.testId}-tokens-${__props.rowKey(item)}` }, toDisplayString(unref(formatCompactNumber)(unref(totalTokens)(item))), 9, _hoisted_1$1)]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1032, [
				"sort-by",
				"page",
				"items-per-page",
				"items",
				"items-length",
				"item-value",
				"loading",
				"class",
				"data-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": { table: "_table_gn19x_2" } }]]);
// src/features/ai/instanceAi/components/usage/AssistantUsageProjectsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantUsageProjectsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantUsageProjectsTable",
	props: { filter: {} },
	setup(__props) {
		const i18n = useI18n();
		const rootStore = useRootStore();
		/** A personal project is named `First Last <email>`, so it shows the name of the person. */
		function projectLabel(project) {
			if (!project.projectId) return i18n.baseText("instanceAi.usage.projects.none");
			if (project.type !== "personal") return project.name ?? "";
			const { name, email } = splitName(project.name ?? "");
			return name ?? email ?? "";
		}
		async function fetchPage({ startDate, endDate }, page) {
			return await fetchAssistantUsageProjects(rootStore.restApiContext, {
				startDate,
				endDate,
				...page
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AssistantUsageTable_default, {
				filter: __props.filter,
				"fetch-page": fetchPage,
				"sort-options": unref(ASSISTANT_USAGE_PROJECTS_SORT_OPTIONS),
				"default-sort": "tokens",
				"name-title": unref(i18n).baseText("instanceAi.usage.projects.project"),
				"name-value": projectLabel,
				"row-key": (project) => project.projectId ?? "none",
				"test-id": "assistant-usage-projects"
			}, {
				name: withCtx(({ item }) => [!item.projectId ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(projectLabel(item)), 1)]),
					_: 2
				}, 1024)) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.project)
				}, [createVNode(unref(N8nText_default), null, {
					default: withCtx(() => [createTextVNode(toDisplayString(projectLabel(item)), 1)]),
					_: 2
				}, 1024), item.type === "personal" ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					step: "sm",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.usage.projects.personal")), 1)]),
					_: 1
				})) : createCommentVNode("", true)], 2))]),
				_: 1
			}, 8, [
				"filter",
				"sort-options",
				"name-title",
				"row-key"
			]);
		};
	}
}), [["__cssModules", { "$style": { project: "_project_3mokg_1" } }]]);
// src/features/ai/instanceAi/components/usage/AssistantUsageUsersTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/ai/instanceAi/components/usage/AssistantUsageUsersTable.vue
var AssistantUsageUsersTable_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantUsageUsersTable",
	props: { filter: {} },
	setup(__props) {
		const i18n = useI18n();
		const rootStore = useRootStore();
		const timeOfDay = {
			hour: "2-digit",
			minute: "2-digit"
		};
		const thisYearFormat = new Intl.DateTimeFormat(void 0, {
			day: "numeric",
			month: "short",
			...timeOfDay
		});
		const otherYearFormat = new Intl.DateTimeFormat(void 0, {
			day: "numeric",
			month: "short",
			year: "numeric",
			...timeOfDay
		});
		/** Shows the year only when it is not the current year, so the date fits its column. */
		function formatDateTime(iso) {
			if (!iso) return "—";
			const date = new Date(iso);
			return (date.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? thisYearFormat : otherYearFormat).format(date);
		}
		function userLabel(user) {
			return [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email || i18n.baseText("instanceAi.usage.users.deletedUser");
		}
		const lastUsedHeader = [{
			title: i18n.baseText("instanceAi.usage.users.lastUsed"),
			key: "lastUsedAt",
			value: (user) => formatDateTime(user.lastUsedAt),
			width: 170
		}];
		async function fetchPage(filter, page) {
			return await fetchAssistantUsageUsers(rootStore.restApiContext, {
				...filter,
				...page
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AssistantUsageTable_default, {
				filter: __props.filter,
				"fetch-page": fetchPage,
				"sort-options": unref(ASSISTANT_USAGE_USERS_SORT_OPTIONS),
				"default-sort": "messages",
				"name-title": unref(i18n).baseText("instanceAi.usage.users.user"),
				"name-value": userLabel,
				"extra-headers": lastUsedHeader,
				"row-key": (user) => user.userId ?? "deleted",
				"test-id": "assistant-usage-users"
			}, {
				name: withCtx(({ item }) => [item.email ? (openBlock(), createBlock(unref(N8nUserInfo_default), {
					key: 0,
					"first-name": item.firstName,
					"last-name": item.lastName,
					email: item.email
				}, null, 8, [
					"first-name",
					"last-name",
					"email"
				])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(userLabel(item)), 1)]),
					_: 2
				}, 1024))]),
				_: 1
			}, 8, [
				"filter",
				"sort-options",
				"name-title",
				"row-key"
			]);
		};
	}
});
// src/features/ai/instanceAi/components/usage/AssistantUsage.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var _hoisted_2 = { key: 0 };
var DEFAULT_PERIOD_DAYS = 30;
var AssistantUsage_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantUsage",
	setup(__props) {
		const KPIS = [
			{
				key: "conversations",
				labelKey: "instanceAi.usage.metric.conversations"
			},
			{
				key: "messages",
				labelKey: "instanceAi.usage.metric.messages"
			},
			{
				key: "activeUsers",
				labelKey: "instanceAi.usage.metric.activeUsers"
			},
			{
				key: "workflowsCreated",
				labelKey: "instanceAi.usage.metric.workflowsCreated"
			},
			{
				key: "agentsCreated",
				labelKey: "instanceAi.usage.metric.agentsCreated"
			},
			{
				key: "dataTablesCreated",
				labelKey: "instanceAi.usage.metric.dataTablesCreated"
			}
		];
		/**
		* The periods to choose from. Each one ends now and starts at midnight, so today counts as a day.
		* `rangeKey` is the Insights date range of the same length: the license allows the same history.
		*/
		const PERIODS = [
			{
				days: 7,
				labelKey: "instanceAi.usage.period.last7Days",
				rangeKey: "week"
			},
			{
				days: 30,
				labelKey: "instanceAi.usage.period.last30Days",
				rangeKey: "month"
			},
			{
				days: 90,
				labelKey: "instanceAi.usage.period.last90Days",
				rangeKey: "quarter"
			},
			{
				days: 365,
				labelKey: "instanceAi.usage.period.last12Months",
				rangeKey: "year"
			}
		];
		const i18n = useI18n();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const licensedRanges = new Set((settingsStore.moduleSettings.insights?.dateRanges ?? []).filter((range) => range.licensed).map((range) => range.key));
		const periodItems = PERIODS.map((period) => ({
			value: period.days,
			label: i18n.baseText(period.labelKey),
			disabled: !licensedRanges.has(period.rangeKey)
		}));
		const licensedDays = periodItems.filter((item) => !item.disabled).map((item) => item.value);
		const periodDays = ref(licensedDays.includes(DEFAULT_PERIOD_DAYS) ? DEFAULT_PERIOD_DAYS : licensedDays.findLast((days) => days < DEFAULT_PERIOD_DAYS) ?? PERIODS[0].days);
		function onPeriodChange(value) {
			if (typeof value === "number") periodDays.value = value;
		}
		const selectedProject = ref(null);
		function currentFilter() {
			const startDate = /* @__PURE__ */ new Date();
			startDate.setHours(0, 0, 0, 0);
			startDate.setDate(startDate.getDate() - (periodDays.value - 1));
			return {
				startDate,
				endDate: /* @__PURE__ */ new Date(),
				projectId: selectedProject.value?.id
			};
		}
		const filter = shallowRef(currentFilter());
		watch([periodDays, selectedProject], () => {
			filter.value = currentFilter();
		});
		const usage = ref(null);
		const isLoading = ref(false);
		const loadFailed = ref(false);
		let latestRequest = 0;
		async function loadUsage() {
			const request = ++latestRequest;
			isLoading.value = true;
			try {
				const result = await fetchAssistantUsage(rootStore.restApiContext, filter.value);
				if (request === latestRequest) {
					usage.value = result;
					loadFailed.value = false;
				}
			} catch {
				if (request === latestRequest) {
					usage.value = null;
					loadFailed.value = true;
				}
			} finally {
				if (request === latestRequest) isLoading.value = false;
			}
		}
		const hasUsage = computed(() => {
			if (!usage.value) return false;
			const { summary, byDay } = usage.value;
			return summary.messages > 0 || summary.workflowsCreated > 0 || summary.agentsCreated > 0 || summary.dataTablesCreated > 0 || byDay.some((day) => totalTokens(day) > 0);
		});
		watch(filter, loadUsage);
		onMounted(loadUsage);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.usage),
				"data-test-id": "assistant-usage"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.filters) }, [createVNode(ProjectFilter_default, {
				modelValue: selectedProject.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedProject.value = $event),
				placeholder: unref(i18n).baseText("instanceAi.usage.allProjects"),
				size: "small",
				class: normalizeClass(_ctx.$style.projectFilter)
			}, null, 8, [
				"modelValue",
				"placeholder",
				"class"
			]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.period) }, [createVNode(unref(Select_default), {
				"model-value": periodDays.value,
				items: unref(periodItems),
				size: "small",
				"aria-label": unref(i18n).baseText("instanceAi.usage.period.label"),
				"data-test-id": "assistant-usage-period",
				"onUpdate:modelValue": onPeriodChange
			}, {
				"item-label": withCtx(({ item }) => [item.disabled ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					content: unref(i18n).baseText("instanceAi.usage.period.locked"),
					placement: "right"
				}, {
					default: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.lockedPeriod),
						"data-test-id": `assistant-usage-period-locked-${item.value}`
					}, [createTextVNode(toDisplayString(item.label) + " ", 1), createVNode(unref(N8nIcon_default), { icon: "lock" })], 10, _hoisted_1)]),
					_: 2
				}, 1032, ["content"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(item.label), 1)], 64))]),
				_: 1
			}, 8, [
				"model-value",
				"items",
				"aria-label"
			])], 2)], 2), isLoading.value && !usage.value ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(Loading_default), { variant: "h1" }), createVNode(unref(Loading_default), {
				variant: "p",
				rows: 6,
				"shrink-last": false
			})])) : loadFailed.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 1,
				heading: unref(i18n).baseText("instanceAi.usage.loadError"),
				"button-text": unref(i18n).baseText("generic.retry"),
				"data-test-id": "assistant-usage-error",
				"onClick:button": loadUsage
			}, null, 8, ["heading", "button-text"])) : usage.value ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [createBaseVNode("section", {
				class: normalizeClass([_ctx.$style.kpis, { [_ctx.$style.refreshing]: isLoading.value }]),
				"data-test-id": "assistant-usage-kpis"
			}, [(openBlock(), createElementBlock(Fragment, null, renderList(KPIS, (kpi) => {
				return createVNode(unref(N8nCard_default), {
					key: kpi.key,
					class: normalizeClass(_ctx.$style.kpi)
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						step: "sm",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(kpi.labelKey)), 1)]),
						_: 2
					}, 1024), createVNode(unref(N8nText_default), {
						tag: "span",
						step: "2xl",
						bold: "",
						class: normalizeClass(_ctx.$style.kpiValue),
						"data-test-id": `assistant-usage-kpi-${kpi.key}`
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(formatNumber)(usage.value.summary[kpi.key])), 1)]),
						_: 2
					}, 1032, ["class", "data-test-id"])]),
					_: 2
				}, 1032, ["class"]);
			}), 64))], 2), !hasUsage.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 0,
				heading: unref(i18n).baseText("instanceAi.usage.empty.heading"),
				description: unref(i18n).baseText("instanceAi.usage.empty.description"),
				"data-test-id": "assistant-usage-empty"
			}, null, 8, ["heading", "description"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				createVNode(AssistantUsageCharts_default, {
					days: usage.value.byDay,
					refreshing: isLoading.value
				}, null, 8, ["days", "refreshing"]),
				!filter.value.projectId ? (openBlock(), createElementBlock("section", {
					key: 0,
					class: normalizeClass(_ctx.$style.table)
				}, [createVNode(unref(N8nText_default), {
					step: "md",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.usage.projects.title")), 1)]),
					_: 1
				}), createVNode(AssistantUsageProjectsTable_default, { filter: filter.value }, null, 8, ["filter"])], 2)) : createCommentVNode("", true),
				createBaseVNode("section", { class: normalizeClass(_ctx.$style.table) }, [createVNode(unref(N8nText_default), {
					step: "md",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.usage.users.title")), 1)]),
					_: 1
				}), createVNode(AssistantUsageUsersTable_default, { filter: filter.value }, null, 8, ["filter"])], 2)
			], 64))], 64)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	usage: "_usage_1tfwu_1",
	filters: "_filters_1tfwu_7",
	projectFilter: "_projectFilter_1tfwu_14",
	lockedPeriod: "_lockedPeriod_1tfwu_21",
	period: "_period_1tfwu_28",
	kpis: "_kpis_1tfwu_32",
	kpi: "_kpi_1tfwu_32",
	kpiValue: "_kpiValue_1tfwu_43",
	table: "_table_1tfwu_47",
	refreshing: "_refreshing_1tfwu_54"
} }]]);
export { AssistantUsage_default as default };
