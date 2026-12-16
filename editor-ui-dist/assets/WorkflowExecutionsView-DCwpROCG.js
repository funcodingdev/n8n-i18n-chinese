import { $d as createElementBlock, $f as ref, Cf as openBlock, Df as resolveComponent, Fo as onBeforeRouteLeave, Gd as Fragment, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Lf as watch, Lo as useRoute, Pd as TransitionGroup, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, jd as I18nT, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $p as useWorkflowsStore, BE as useTelemetry, Br as toDayMonth, EL as N8nActionDropdown_default, GE as useRootStore, IE as VIEWS, Ir as useExecutionHelpers, KE as getWorkflowStatisticsTimes, KF as N8nTags_default, PE as useToast, RS as useDebounce, SE as TIME, Ug as useWorkflowsListStore, Vr as toTime, WE as useSettingsStore, WI as N8nSwitch_default, Wf as TimeAgo_default, ZL as N8nTooltip_default, Zi as useInjectWorkflowId, aR as N8nSpinner_default, dP as getResourcePermissions, gR as useI18n, hy as getNodeViewTab, im as getExecutionEngine, iw as MAIN_HEADER_TABS, jL as N8nLoading_default, ky as isComponentPublicInstance, lp as usePageRedirectionHelper, nR as N8nText_default, nm as executionRetryMessage, oR as N8nIcon_default, pE as EnterpriseEditionFeature, pf as useExecutionsStore, rR as N8nIconButton_default, sR as _plugin_vue_export_helper_default, wm as injectWorkflowDocumentStore, yp as useWorkflowSaving } from "./app-CZfoQdN6.js";
import { i as ConcurrentExecutionsHeader_default, n as ExecutionStopAllText_default, r as ExecutionsFilter_default, t as ExecutionsTime_default } from "./ExecutionsTime-6xPb3596.js";
import { t as useIntersectionObserver } from "./useIntersectionObserver-B7MpR0iY.js";
import { t as PrivateCredentialIcon_default } from "./PrivateCredentialIcon-CtO0bWwO.js";
import { t as EngineBadge_default } from "./EngineBadge-D8GEyJoj.js";
import { t as WorkflowExecutionsInfoAccordion_default } from "./WorkflowExecutionsInfoAccordion-C1N00_R3.js";
import "./useIntersectionObserver-ZWdO-htn.js";
// src/features/execution/executions/components/workflow/WorkflowExecutionsCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = { key: 2 };
var WorkflowExecutionsCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowExecutionsCard",
	props: {
		execution: {},
		highlight: { type: Boolean },
		showGap: { type: Boolean },
		workflowPermissions: {}
	},
	emits: ["retryExecution", "mounted"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const route = useRoute();
		const locale = useI18n();
		const executionHelpers = useExecutionHelpers();
		const settingsStore = useSettingsStore();
		const isAdvancedExecutionFilterEnabled = computed(() => settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.AdvancedExecutionFilters]);
		const isAnnotationEnabled = computed(() => isAdvancedExecutionFilterEnabled.value);
		const workflowId = useInjectWorkflowId();
		const hasPrivateCredentials = computed(() => props.execution.usedPrivateCredentials === true);
		const retryExecutionActions = computed(() => [{
			id: "current-workflow",
			label: locale.baseText("executionsList.retryWithCurrentVersion"),
			description: locale.baseText("executionsList.retryWithCurrentVersionDescription")
		}, {
			id: "original-workflow",
			label: locale.baseText("executionsList.retryWithOriginalVersion"),
			description: locale.baseText("executionsList.retryWithOriginalVersionDescription")
		}]);
		const executionUIDetails = computed(() => executionHelpers.getUIDetails(props.execution));
		const isActive = computed(() => props.execution.id === route.params.executionId);
		const isRetriable = computed(() => executionHelpers.isExecutionRetriable(props.execution));
		onMounted(() => {
			emit("mounted", props.execution.id);
		});
		function onRetryMenuItemSelect(action) {
			emit("retryExecution", {
				execution: props.execution,
				command: action
			});
		}
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createElementBlock("div", { class: normalizeClass({
				["execution-card"]: true,
				[_ctx.$style.WorkflowExecutionsCard]: true,
				[_ctx.$style.active]: isActive.value,
				[_ctx.$style[executionUIDetails.value.name]]: true,
				[_ctx.$style.highlight]: __props.highlight,
				[_ctx.$style.showGap]: __props.showGap
			}) }, [createVNode(_component_RouterLink, {
				class: normalizeClass(_ctx.$style.executionLink),
				to: {
					name: unref(VIEWS).EXECUTION_PREVIEW,
					params: {
						workflowId: unref(workflowId),
						executionId: __props.execution.id
					},
					query: unref(route).query
				},
				"data-test-execution-status": executionUIDetails.value.name
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.description) }, [
					executionUIDetails.value.name === "new" ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						color: "text-dark",
						bold: true,
						size: "medium",
						"data-test-id": "execution-time"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(toDayMonth)(executionUIDetails.value.createdAt)) + " - " + toDisplayString(unref(locale).baseText("executionDetails.startingSoon")), 1)]),
						_: 1
					})) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						color: "text-dark",
						bold: true,
						size: "medium",
						"data-test-id": "execution-time"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(executionUIDetails.value.startTime), 1)]),
						_: 1
					})),
					createVNode(EngineBadge_default, {
						engine: unref(getExecutionEngine)(__props.execution.id),
						class: "ml-3xs",
						"data-test-id": "execution-engine-badge"
					}, null, 8, ["engine"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.executionStatus) }, [
						executionUIDetails.value.name === "running" ? (openBlock(), createBlock(unref(N8nSpinner_default), {
							key: 0,
							size: "small",
							class: normalizeClass([_ctx.$style.spinner, "mr-4xs"])
						}, null, 8, ["class"])) : createCommentVNode("", true),
						createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.statusLabel),
							size: "small"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(executionUIDetails.value.label), 1)]),
							_: 1
						}, 8, ["class"]),
						_cache[0] || (_cache[0] = createTextVNode(" " + toDisplayString(" ") + " ", -1)),
						executionUIDetails.value.name === "running" && !__props.execution.stoppedAt ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: isActive.value ? "text-dark" : "text-base",
							size: "small",
							"data-test-id": "execution-time-in-status"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("executionDetails.runningTimeRunning")) + " ", 1), createVNode(ExecutionsTime_default, { "start-time": __props.execution.startedAt ?? __props.execution.createdAt }, null, 8, ["start-time"])]),
							_: 1
						}, 8, ["color"])) : createCommentVNode("", true),
						executionUIDetails.value.name === "new" && __props.execution.createdAt ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							color: isActive.value ? "text-dark" : "text-base",
							size: "small"
						}, {
							default: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(locale).baseText("executionDetails.at")) + " " + toDisplayString(unref(toTime)(__props.execution.createdAt)), 1)]),
							_: 1
						}, 8, ["color"])) : executionUIDetails.value.runningTime !== "" ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 3,
							color: isActive.value ? "text-dark" : "text-base",
							size: "small"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("executionDetails.runningTimeFinished", { interpolate: { time: executionUIDetails.value?.runningTime } })), 1)]),
							_: 1
						}, 8, ["color"])) : createCommentVNode("", true)
					], 2),
					__props.execution.mode === "retry" ? (openBlock(), createElementBlock("div", _hoisted_1$2, [createVNode(unref(N8nText_default), {
						color: isActive.value ? "text-dark" : "text-base",
						size: "small"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("executionDetails.retry")) + " #" + toDisplayString(__props.execution.retryOf), 1)]),
						_: 1
					}, 8, ["color"])])) : createCommentVNode("", true),
					isAnnotationEnabled.value ? (openBlock(), createElementBlock("div", {
						key: 3,
						class: normalizeClass(_ctx.$style.annotation)
					}, [__props.execution.annotation?.vote ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.ratingIcon)
					}, [__props.execution.annotation.vote == "up" ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 0,
						class: normalizeClass(_ctx.$style.up),
						icon: "thumbs-up"
					}, null, 8, ["class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 1,
						class: normalizeClass(_ctx.$style.down),
						icon: "thumbs-down"
					}, null, 8, ["class"]))], 2)) : createCommentVNode("", true), executionUIDetails.value.tags.length > 0 ? (openBlock(), createBlock(unref(N8nTags_default), {
						key: 1,
						tags: executionUIDetails.value.tags,
						clickable: false
					}, null, 8, ["tags"])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true)
				], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.icons) }, [
					isRetriable.value ? (openBlock(), createBlock(unref(N8nActionDropdown_default), {
						key: 0,
						class: normalizeClass([_ctx.$style.icon, _ctx.$style.retry]),
						items: retryExecutionActions.value,
						disabled: !__props.workflowPermissions.execute,
						"activator-icon": "redo-2",
						placement: "bottom-end",
						"data-test-id": "retry-execution-button",
						onSelect: onRetryMenuItemSelect
					}, {
						menuItem: withCtx((item) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.retryMenuItem) }, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-dark",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
							_: 2
						}, 1024), createVNode(unref(N8nText_default), {
							size: "xsmall",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(item.description), 1)]),
							_: 2
						}, 1024)], 2)]),
						_: 1
					}, 8, [
						"class",
						"items",
						"disabled"
					])) : createCommentVNode("", true),
					hasPrivateCredentials.value ? (openBlock(), createBlock(PrivateCredentialIcon_default, {
						key: 1,
						class: normalizeClass(_ctx.$style.icon),
						"tooltip-text": unref(locale).baseText("executions.privateCredential.tooltip"),
						"data-test-id": "execution-card-private-credential"
					}, null, 8, ["class", "tooltip-text"])) : createCommentVNode("", true),
					__props.execution.mode === "manual" ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 2,
						placement: "top"
					}, {
						content: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(locale).baseText("executionsList.test")), 1)]),
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							class: normalizeClass([_ctx.$style.icon, _ctx.$style.manual]),
							icon: "flask-conical"
						}, null, 8, ["class"])]),
						_: 1
					})) : createCommentVNode("", true),
					__props.execution.mode === "evaluation" ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 3,
						placement: "top"
					}, {
						content: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(locale).baseText("executionsList.evaluation")), 1)]),
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							class: normalizeClass([_ctx.$style.icon, _ctx.$style.evaluation]),
							icon: "check-check"
						}, null, 8, ["class"])]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)]),
				_: 1
			}, 8, [
				"class",
				"to",
				"data-test-execution-status"
			])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	WorkflowExecutionsCard: "_WorkflowExecutionsCard_1utj2_1",
	active: "_active_1utj2_8",
	executionStatus: "_executionStatus_1utj2_11",
	executionLink: "_executionLink_1utj2_14",
	"new": "_new_1utj2_17",
	spinner: "_spinner_1utj2_17",
	running: "_running_1utj2_17",
	statusLabel: "_statusLabel_1utj2_24",
	success: "_success_1utj2_29",
	waiting: "_waiting_1utj2_38",
	error: "_error_1utj2_44",
	unknown: "_unknown_1utj2_50",
	annotation: "_annotation_1utj2_53",
	ratingIcon: "_ratingIcon_1utj2_60",
	up: "_up_1utj2_60",
	down: "_down_1utj2_63",
	icon: "_icon_1utj2_80",
	description: "_description_1utj2_85",
	icons: "_icons_1utj2_89",
	retry: "_retry_1utj2_106",
	manual: "_manual_1utj2_112",
	retryMenuItem: "_retryMenuItem_1utj2_117",
	showGap: "_showGap_1utj2_123"
} }]]);
// src/features/execution/executions/components/workflow/WorkflowExecutionsLastRunInfo.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = { "data-test-id": "last-production-execution-tooltip" };
var WorkflowExecutionsLastRunInfo_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowExecutionsLastRunInfo",
	setup(__props) {
		const i18n = useI18n();
		const workflowId = useInjectWorkflowId();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const workflowsStore = useWorkflowsStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const lastSucceededAt = ref(null);
		const lastFailedAt = ref(null);
		function isSavingAll(value, instanceDefault) {
			return (value === void 0 || value === "DEFAULT" ? instanceDefault : value) === "all";
		}
		const isSavingAllProductionExecutions = computed(() => {
			const { saveDataSuccessExecution, saveDataErrorExecution } = workflowDocumentStore.value.settings;
			return isSavingAll(saveDataSuccessExecution, settingsStore.saveDataSuccessExecution) && isSavingAll(saveDataErrorExecution, settingsStore.saveDataErrorExecution);
		});
		const HOVER_REFRESH_INTERVAL = 30 * TIME.SECOND;
		let lastLoadStartedAt = 0;
		let loadSequence = 0;
		async function loadLastExecutionTimes() {
			const sequence = ++loadSequence;
			const id = workflowId.value;
			if (!id || !workflowsStore.isWorkflowSaved[id]) return;
			lastLoadStartedAt = Date.now();
			try {
				const times = await getWorkflowStatisticsTimes(rootStore.restApiContext, id);
				if (sequence !== loadSequence) return;
				lastSucceededAt.value = times.productionSuccess;
				lastFailedAt.value = times.productionError;
			} catch {}
		}
		function onTriggerActivate() {
			if (Date.now() - lastLoadStartedAt < HOVER_REFRESH_INTERVAL) return;
			loadLastExecutionTimes();
		}
		watch([() => workflowId.value, () => workflowsStore.isWorkflowSaved[workflowId.value] === true], async () => {
			lastSucceededAt.value = null;
			lastFailedAt.value = null;
			await loadLastExecutionTimes();
		}, { immediate: true });
		return (_ctx, _cache) => {
			return lastSucceededAt.value || lastFailedAt.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				placement: "bottom",
				"as-child": ""
			}, {
				content: withCtx(() => [createBaseVNode("div", _hoisted_1$1, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, toDisplayString(unref(i18n).baseText("executionsList.lastProductionExecution.title")), 3),
					lastSucceededAt.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "div",
						size: "small",
						"data-test-id": "last-production-success"
					}, {
						default: withCtx(() => [createVNode(unref(I18nT), {
							keypath: "executionsList.lastProductionExecution.row",
							scope: "global"
						}, {
							status: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.succeeded) }, toDisplayString(unref(i18n).baseText("executionsList.lastProductionExecution.succeeded")), 3)]),
							time: withCtx(() => [createVNode(TimeAgo_default, { date: lastSucceededAt.value }, null, 8, ["date"])]),
							_: 1
						})]),
						_: 1
					})) : createCommentVNode("", true),
					lastFailedAt.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						tag: "div",
						size: "small",
						"data-test-id": "last-production-error"
					}, {
						default: withCtx(() => [createVNode(unref(I18nT), {
							keypath: "executionsList.lastProductionExecution.row",
							scope: "global"
						}, {
							status: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.failed) }, toDisplayString(unref(i18n).baseText("executionsList.lastProductionExecution.failed")), 3)]),
							time: withCtx(() => [createVNode(TimeAgo_default, { date: lastFailedAt.value }, null, 8, ["date"])]),
							_: 1
						})]),
						_: 1
					})) : createCommentVNode("", true),
					!isSavingAllProductionExecutions.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 2,
						tag: "div",
						size: "xsmall",
						class: normalizeClass(_ctx.$style.note),
						"data-test-id": "last-production-execution-note"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.lastProductionExecution.notSavedNote")), 1)]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)
				])]),
				default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
					variant: "ghost",
					icon: "clock",
					size: "xsmall",
					"icon-size": "small",
					class: normalizeClass(_ctx.$style.trigger),
					"aria-label": unref(i18n).baseText("executionsList.lastProductionExecution.title"),
					"data-test-id": "last-production-execution-icon",
					onMouseenter: onTriggerActivate,
					onFocus: onTriggerActivate
				}, null, 8, ["class", "aria-label"])]),
				_: 1
			})) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	trigger: "_trigger_zr8v5_1",
	heading: "_heading_zr8v5_5",
	succeeded: "_succeeded_zr8v5_10",
	failed: "_failed_zr8v5_14",
	note: "_note_zr8v5_18"
} }]]);
// src/features/execution/executions/components/workflow/WorkflowExecutionsSidebar.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = {
	key: 0,
	class: "mr-l"
};
var _hoisted_2 = {
	key: 4,
	class: "mr-m"
};
var WorkflowExecutionsSidebar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowExecutionsSidebar",
	props: {
		workflow: {},
		executions: {},
		loading: { type: Boolean },
		loadingMore: { type: Boolean },
		hasMore: { type: Boolean },
		temporaryExecution: {}
	},
	emits: [
		"retryExecution",
		"loadMore",
		"filterUpdated",
		"update:autoRefresh",
		"execution:stopMany"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const route = useRoute();
		const router = useRouter();
		const i18n = useI18n();
		const executionsStore = useExecutionsStore();
		const settingsStore = useSettingsStore();
		const pageRedirectionHelper = usePageRedirectionHelper();
		const autoScrollDeps = ref({
			activeExecutionSet: false,
			cardsMounted: false,
			scroll: true
		});
		const currentWorkflowExecutionsCardRefs = ref({});
		const executionListRef = ref(null);
		const loadMoreSentinel = ref(null);
		const { observe: observeForLoadMore } = useIntersectionObserver({
			root: executionListRef,
			threshold: .01,
			onIntersect: () => emit("loadMore", 20)
		});
		watch([
			loadMoreSentinel,
			() => props.hasMore,
			() => props.loadingMore,
			() => props.executions.length
		], ([sentinel, hasMore, loadingMore]) => {
			if (sentinel && hasMore && !loadingMore) observeForLoadMore(sentinel);
		}, {
			immediate: true,
			flush: "post"
		});
		const workflowPermissions = computed(() => getResourcePermissions(props.workflow?.scopes).workflow);
		const showConcurrencyHeader = computed(() => settingsStore.isConcurrencyEnabled && !settingsStore.isQueueModeEnabled);
		watch(() => route, (to, from) => {
			if (from.name === VIEWS.EXECUTION_PREVIEW && to.name === VIEWS.EXECUTION_HOME) router.go(-1);
		});
		watch(() => executionsStore.activeExecution, (newValue, oldValue) => {
			if (newValue && newValue.id !== oldValue?.id) autoScrollDeps.value.activeExecutionSet = true;
		});
		watch(autoScrollDeps, (updatedDeps) => {
			if (Object.values(updatedDeps).every(Boolean)) scrollToActiveCard();
		}, { deep: true });
		function addCurrentWorkflowExecutionsCardRef(comp, id) {
			if (comp && isComponentPublicInstance(comp) && id) currentWorkflowExecutionsCardRefs.value[id] = comp;
		}
		function onItemMounted(id) {
			if (executionsStore.activeExecution?.id === id) {
				autoScrollDeps.value.activeExecutionSet = true;
				autoScrollDeps.value.cardsMounted = true;
			}
		}
		function onRetryExecution(payload) {
			emit("retryExecution", payload);
		}
		function onFilterChanged(filter) {
			autoScrollDeps.value.activeExecutionSet = false;
			autoScrollDeps.value.cardsMounted = false;
			autoScrollDeps.value.scroll = true;
			emit("filterUpdated", filter);
		}
		function onAutoRefreshChange(enabled) {
			emit("update:autoRefresh", enabled);
		}
		function scrollToActiveCard() {
			if (executionListRef.value && executionsStore.activeExecution && currentWorkflowExecutionsCardRefs.value[executionsStore.activeExecution.id]) {
				const cardRect = currentWorkflowExecutionsCardRefs.value[executionsStore.activeExecution.id].$el.getBoundingClientRect();
				const LIST_HEADER_OFFSET = 200;
				if (cardRect.top > executionListRef.value.offsetHeight) {
					autoScrollDeps.value.scroll = false;
					executionListRef.value.scrollTo({
						top: cardRect.top - LIST_HEADER_OFFSET,
						behavior: "smooth"
					});
				}
			}
		}
		const goToUpgrade = () => {
			pageRedirectionHelper.goToUpgrade("concurrency", "upgrade-concurrency");
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(["executions-sidebar", _ctx.$style.container]),
				"data-test-id": "executions-sidebar"
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.title) }, [createVNode(unref(N8nText_default), {
						tag: "h2",
						step: "md",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.executions")), 1)]),
						_: 1
					}), createVNode(WorkflowExecutionsLastRunInfo_default)], 2),
					showConcurrencyHeader.value ? (openBlock(), createBlock(ConcurrentExecutionsHeader_default, {
						key: 0,
						"running-executions-count": unref(executionsStore).concurrentExecutionsCount,
						"concurrency-cap": unref(settingsStore).concurrency,
						"is-cloud-deployment": unref(settingsStore).isCloudDeployment,
						executions: props.executions,
						"is-initial-load": !unref(executionsStore).initialLoadComplete,
						onGoToUpgrade: goToUpgrade
					}, null, 8, [
						"running-executions-count",
						"concurrency-cap",
						"is-cloud-deployment",
						"executions",
						"is-initial-load"
					])) : createCommentVNode("", true),
					createVNode(ExecutionStopAllText_default, { executions: props.executions }, null, 8, ["executions"])
				], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.controls) }, [createVNode(unref(N8nSwitch_default), {
					modelValue: unref(executionsStore).autoRefresh,
					"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => unref(executionsStore).autoRefresh = $event), onAutoRefreshChange],
					"data-test-id": "auto-refresh-switch",
					label: unref(i18n).baseText("executionsList.autoRefresh")
				}, null, 8, ["modelValue", "label"]), createVNode(ExecutionsFilter_default, {
					"initial-filters": unref(executionsStore).filters,
					"popover-side": "right",
					"popover-align": "start",
					"workflow-id": props.workflow?.id,
					onFilterChanged
				}, null, 8, ["initial-filters", "workflow-id"])], 2),
				createBaseVNode("div", {
					ref_key: "executionListRef",
					ref: executionListRef,
					class: normalizeClass(_ctx.$style.executionList),
					"data-test-id": "current-executions-list"
				}, [
					__props.loading ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nLoading_default), { variant: "rect" })])) : createCommentVNode("", true),
					!__props.loading && __props.executions.length === 0 ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.noResultsContainer),
						"data-test-id": "execution-list-empty"
					}, [createVNode(unref(N8nText_default), {
						color: "text-base",
						size: "medium",
						align: "center"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("executionsLandingPage.noResults")), 1)]),
						_: 1
					})], 2)) : __props.temporaryExecution ? (openBlock(), createBlock(WorkflowExecutionsCard_default, {
						key: 2,
						ref: (el) => addCurrentWorkflowExecutionsCardRef(el, __props.temporaryExecution?.id),
						execution: __props.temporaryExecution,
						"data-test-id": `execution-details-${__props.temporaryExecution.id}`,
						"show-gap": true,
						"workflow-permissions": workflowPermissions.value,
						onRetryExecution
					}, null, 8, [
						"execution",
						"data-test-id",
						"workflow-permissions"
					])) : createCommentVNode("", true),
					createVNode(TransitionGroup, { name: "executions-list" }, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.executions, (execution) => {
							return openBlock(), createBlock(WorkflowExecutionsCard_default, {
								key: execution.id,
								ref_for: true,
								ref: (el) => addCurrentWorkflowExecutionsCardRef(el, execution.id),
								execution,
								"workflow-permissions": workflowPermissions.value,
								"data-test-id": `execution-details-${execution.id}`,
								onRetryExecution,
								onMounted: onItemMounted
							}, null, 8, [
								"execution",
								"workflow-permissions",
								"data-test-id"
							]);
						}), 128))]),
						_: 1
					}),
					__props.executions.length && __props.hasMore ? (openBlock(), createElementBlock("div", {
						key: 3,
						ref_key: "loadMoreSentinel",
						ref: loadMoreSentinel,
						class: normalizeClass(_ctx.$style.loadMoreSentinel),
						"aria-hidden": "true",
						"data-test-id": "executions-load-more-sentinel"
					}, null, 2)) : createCommentVNode("", true),
					__props.loadingMore ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(N8nLoading_default), {
						variant: "p",
						rows: 1
					})])) : createCommentVNode("", true)
				], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.infoAccordion) }, [createVNode(WorkflowExecutionsInfoAccordion_default, { "initially-expanded": false })], 2)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_1gn2k_1",
	heading: "_heading_1gn2k_13",
	title: "_title_1gn2k_20",
	controls: "_controls_1gn2k_26",
	executionList: "_executionList_1gn2k_34",
	noResultsContainer: "_noResultsContainer_1gn2k_48",
	infoAccordion: "_infoAccordion_1gn2k_52",
	loadMoreSentinel: "_loadMoreSentinel_1gn2k_74"
} }], ["__scopeId", "data-v-fdb80475"]]);
// src/features/execution/executions/components/workflow/WorkflowExecutionsList.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var WorkflowExecutionsList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowExecutionsList",
	props: {
		loading: {
			type: Boolean,
			default: false
		},
		workflow: {},
		executions: { default: () => [] },
		execution: {},
		loadingMore: {
			type: Boolean,
			default: false
		},
		hasMore: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"execution:delete",
		"execution:stop",
		"execution:retry",
		"update:auto-refresh",
		"update:filters",
		"load-more",
		"reload"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const router = useRouter();
		const { promptSaveUnsavedWorkflowChanges } = useWorkflowSaving({ router });
		const temporaryExecution = computed(() => props.executions.find((execution) => execution.id === props.execution?.id) ? void 0 : props.execution ?? void 0);
		const hidePreview = computed(() => {
			return props.loading || !props.execution && props.executions.length;
		});
		const onDeleteCurrentExecution = () => {
			if (!props.execution?.id) return;
			emit("execution:delete", props.execution.id);
		};
		const onStopExecution = () => {
			if (!props.execution?.id) return;
			emit("execution:stop", props.execution.id);
		};
		const onRetryExecution = (payload) => {
			const loadWorkflow = payload.command === "current-workflow";
			emit("execution:retry", {
				id: payload.execution.id,
				loadWorkflow
			});
		};
		onBeforeRouteLeave(async (to, _, next) => {
			if (getNodeViewTab(to) === MAIN_HEADER_TABS.WORKFLOW) {
				next();
				return;
			}
			await promptSaveUnsavedWorkflowChanges(next);
		});
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [createVNode(WorkflowExecutionsSidebar_default, {
				executions: __props.executions,
				loading: __props.loading && !__props.executions.length,
				"loading-more": __props.loadingMore,
				"has-more": __props.hasMore,
				"temporary-execution": temporaryExecution.value,
				workflow: __props.workflow,
				"onUpdate:autoRefresh": _cache[0] || (_cache[0] = ($event) => emit("update:auto-refresh", $event)),
				onReloadExecutions: _cache[1] || (_cache[1] = ($event) => emit("reload")),
				onFilterUpdated: _cache[2] || (_cache[2] = ($event) => emit("update:filters", $event)),
				onLoadMore: _cache[3] || (_cache[3] = ($event) => emit("load-more")),
				onRetryExecution
			}, null, 8, [
				"executions",
				"loading",
				"loading-more",
				"has-more",
				"temporary-execution",
				"workflow"
			]), !hidePreview.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.content)
			}, [createVNode(_component_RouterView, {
				name: "executionPreview",
				execution: __props.execution,
				onDeleteCurrentExecution,
				onRetryExecution,
				onStopExecution
			}, null, 8, ["execution"])], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_dkwwa_113",
	content: "_content_dkwwa_119"
} }]]);
// src/features/execution/executions/views/WorkflowExecutionsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/execution/executions/views/WorkflowExecutionsView.vue
var WorkflowExecutionsView_default = /* @__PURE__ */ defineComponent({
	__name: "WorkflowExecutionsView",
	setup(__props) {
		const executionsStore = useExecutionsStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const workflowsListStore = useWorkflowsListStore();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const route = useRoute();
		const router = useRouter();
		const toast = useToast();
		const { callDebounced } = useDebounce();
		const loading = ref(false);
		const loadingMore = ref(false);
		const workflow = ref();
		const workflowId = useInjectWorkflowId();
		const filtersKey = computed(() => `workflow:${workflowId.value}`);
		executionsStore.restoreFilters(filtersKey.value);
		const executionId = computed(() => {
			const id = route.params.executionId;
			return typeof id === "string" ? id : void 0;
		});
		const executions = computed(() => workflowId.value ? [...executionsStore.currentExecutionsByWorkflowId[workflowId.value] ?? [], ...executionsStore.executionsByWorkflowId[workflowId.value] ?? []] : []);
		const execution = computed(() => {
			const fromList = executions.value.find((e) => e.id === executionId.value);
			const current = currentExecution.value;
			if (!fromList) return current;
			if (current?.id === fromList.id && current.workflowVersionId) return {
				...fromList,
				workflowVersionId: current.workflowVersionId
			};
			return fromList;
		});
		const currentExecution = ref();
		const isNewWorkflowRoute = computed(() => {
			return route.query.new === "true";
		});
		watch(() => workflowId.value, () => {
			fetchWorkflow();
		});
		watch(() => executionId.value, async () => {
			await fetchExecution();
		});
		onMounted(async () => {
			fetchWorkflow();
			if (workflowId.value) await Promise.all([executionsStore.initialize(workflowId.value), fetchExecution()]);
			await initializeRoute();
			document.addEventListener("visibilitychange", onDocumentVisibilityChange);
		});
		onBeforeUnmount(() => {
			executionsStore.reset();
			document.removeEventListener("visibilitychange", onDocumentVisibilityChange);
		});
		async function fetchExecution() {
			if (!executionId.value) return;
			try {
				currentExecution.value = await executionsStore.fetchExecution(executionId.value);
				executionsStore.activeExecution = currentExecution.value;
			} catch (error) {
				toast.showError(error, i18n.baseText("nodeView.showError.openExecution.title"));
				return;
			}
			if (!currentExecution.value) {
				toast.showMessage({
					type: "error",
					title: i18n.baseText("openExecution.missingExeuctionId.title"),
					message: i18n.baseText("openExecution.missingExeuctionId.message")
				});
				return;
			}
		}
		function onDocumentVisibilityChange() {
			if (document.visibilityState === "hidden") executionsStore.stopAutoRefreshInterval();
			else executionsStore.startAutoRefreshInterval(workflowId.value);
		}
		async function initializeRoute() {
			if (route.name === VIEWS.EXECUTION_HOME && executions.value.length > 0 && workflow.value) await router.replace({
				name: VIEWS.EXECUTION_PREVIEW,
				params: {
					workflowId: workflow.value.id,
					executionId: executions.value[0].id
				},
				query: route.query
			}).catch(() => {});
		}
		function fetchWorkflow() {
			if (isNewWorkflowRoute.value || !workflowId.value) {
				workflow.value = workflowDocumentStore.value.getSnapshot();
				return;
			}
			workflow.value = workflowsListStore.workflowsById[workflowId.value] ?? workflowDocumentStore.value.getSnapshot();
		}
		async function onAutoRefreshToggle(value) {
			if (value) await executionsStore.startAutoRefreshInterval(workflowId.value);
			else executionsStore.stopAutoRefreshInterval();
		}
		async function onRefreshData() {
			if (!workflowId.value) return;
			try {
				await executionsStore.refreshExecutions({
					...executionsStore.executionsFilters,
					workflowId: workflowId.value
				});
			} catch (error) {
				if (error.errorCode === 999) toast.showMessage({
					title: i18n.baseText("executionsList.showError.refreshData.title"),
					message: error.message,
					type: "error",
					duration: 3500
				}, false);
				else toast.showError(error, i18n.baseText("executionsList.showError.refreshData.title"));
			}
		}
		async function onUpdateFilters(newFilters) {
			executionsStore.reset();
			executionsStore.setFilters(newFilters);
			executionsStore.saveFilters(filtersKey.value);
			await executionsStore.initialize(workflowId.value);
		}
		async function onExecutionStop(id) {
			if (!id) return;
			try {
				await executionsStore.stopCurrentExecution(id);
				toast.showMessage({
					title: i18n.baseText("executionsList.showMessage.stopExecution.title"),
					message: i18n.baseText("executionsList.showMessage.stopExecution.message", { interpolate: { activeExecutionId: id } }),
					type: "success"
				});
				await onRefreshData();
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.stopExecution.title"));
			}
		}
		async function onExecutionDelete(id) {
			if (!id) return;
			loading.value = true;
			try {
				const executionIndex = executions.value.findIndex((e) => e.id === id);
				const nextExecution = executions.value[executionIndex + 1] || executions.value[executionIndex - 1] || executions.value[0];
				await executionsStore.deleteExecutions({ ids: [id] });
				if (workflow.value) {
					if (executions.value.length > 0) await router.replace({
						name: VIEWS.EXECUTION_PREVIEW,
						params: {
							workflowId: workflow.value.id,
							executionId: nextExecution.id
						}
					}).catch(() => {});
					else await router.replace({
						name: VIEWS.EXECUTION_HOME,
						params: { workflowId: workflow.value.id }
					});
				}
			} catch (error) {
				loading.value = false;
				toast.showError(error, i18n.baseText("executionsList.showError.handleDeleteSelected.title"));
				return;
			}
			loading.value = false;
			toast.showMessage({
				title: i18n.baseText("executionsList.showMessage.handleDeleteSelected.title"),
				type: "success"
			});
		}
		async function onExecutionRetry(payload) {
			toast.showMessage({
				title: i18n.baseText("executionDetails.runningMessage"),
				type: "info",
				duration: 2e3
			});
			await retryExecution(payload);
			await onRefreshData();
			telemetry.track("User clicked retry execution button", {
				workflow_id: workflow.value?.id,
				execution_id: payload.id,
				retry_type: payload.loadWorkflow ? "current" : "original"
			});
		}
		async function retryExecution(payload) {
			try {
				const retriedExecution = await executionsStore.retryExecution(payload.id, payload.loadWorkflow);
				const retryMessage = executionRetryMessage(retriedExecution.status);
				if (retryMessage) toast.showMessage(retryMessage);
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.retryExecution.title"));
			}
		}
		async function onLoadMore() {
			if (!loadingMore.value) await callDebounced(loadMore, { debounceTime: 1e3 });
		}
		const hasMore = computed(() => !executionsStore.executionsFilters.status?.includes("running") && executionsStore.hasMoreExecutions);
		async function loadMore() {
			if (!hasMore.value) return;
			loadingMore.value = true;
			try {
				await executionsStore.loadMoreExecutions();
			} catch (error) {
				loadingMore.value = false;
				toast.showError(error, i18n.baseText("executionsList.showError.loadMore.title"));
				return;
			}
			loadingMore.value = false;
		}
		return (_ctx, _cache) => {
			return workflow.value ? (openBlock(), createBlock(WorkflowExecutionsList_default, {
				key: 0,
				executions: executions.value,
				execution: execution.value,
				workflow: workflow.value,
				loading: loading.value,
				"loading-more": loadingMore.value,
				"has-more": hasMore.value,
				"onExecution:stop": onExecutionStop,
				"onExecution:delete": onExecutionDelete,
				"onExecution:retry": onExecutionRetry,
				"onUpdate:filters": onUpdateFilters,
				"onUpdate:autoRefresh": onAutoRefreshToggle,
				onLoadMore,
				onReload: onRefreshData
			}, null, 8, [
				"executions",
				"execution",
				"workflow",
				"loading",
				"loading-more",
				"has-more"
			])) : createCommentVNode("", true);
		};
	}
});
export { WorkflowExecutionsView_default as default };
