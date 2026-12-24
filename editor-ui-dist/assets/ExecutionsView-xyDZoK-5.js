import "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Cf as onBeforeMount, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kd as useCssModule, Kf as withCtx, Mf as renderList, Nf as renderSlot, Pf as resolveComponent, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bo as storeToRefs, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nd as useIntersectionObserver, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode, wf as onBeforeUnmount, yu as ElSkeletonItem } from "./vendor-DVQduz7e.js";
import { t as ProjectHeader_default } from "./ProjectHeader-Ds3f-yZi.js";
import { $E as EnterpriseEditionFeature, $L as Checkbox_default, CD as useToast, CL as N8nSelectedItemsInfo_default, Fb as getExecutionEngine, Fm as getSelfHealingBadgeLabel, Fp as usePageRedirectionHelper, GF as isIndefiniteWait, JL as N8nSwitch_default, LR as N8nBadge_default, Lm as isFailedExecutionStatus, MD as useSettingsStore, ND as useRootStore, OD as useTelemetry, PR as DropdownMenu_default, Rf as useExecutionsStore, UM as getResourcePermissions, Y_ as useProjectsStore, ZL as N8nLink_default, aR as TableBase_default, ag as useMessage, b_ as useWorkflowsListStore, cz as N8nIconButton_default, dz as N8nIcon_default, eh as injectWorkflowDocumentStore, f as useSelfHealingStatus, fz as _plugin_vue_export_helper_default, ir as useExecutionHelpers, jm as executionRetryMessage, lz as N8nButton_default, nz as N8nTooltip_default, qm as useDocumentTitle, rm as useInstanceAiReady, sz as N8nText_default, ub as checkExhaustive, uz as N8nSpinner_default, vm as useExternalHooks, wD as VIEWS, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as useFixExecutionWithAssistant } from "./useFixExecutionWithAssistant-B9_rSuOB.js";
import { t as useSelfHealingEntry } from "./useSelfHealingEntry-C8ZNRi3U.js";
import { i as ConcurrentExecutionsHeader_default, n as ExecutionStopAllText_default, r as ExecutionsFilter_default, t as ExecutionsTime_default } from "./ExecutionsTime-DHNRgRFP.js";
import { r as fetchConfigurations } from "./src-iPwyXCxa.js";
import { t as PrivateCredentialIcon_default } from "./PrivateCredentialIcon-BwKKKwDc.js";
import { t as EngineBadge_default } from "./EngineBadge-CLIi-TjS.js";
import { t as useInsightsStore } from "./insights.store-CqdsLH_e.js";
import { t as InsightsSummary_default } from "./InsightsSummary-SCtnAbEW.js";
import { t as useProjectPages } from "./useProjectPages-BWkaLrSV.js";
import "./src-D_Wfqnaq.js";
import { t as PageViewLayout_default } from "./PageViewLayout-DU40n2rn.js";
import { t as ResourcesListEmptyState_default } from "./ResourcesListEmptyState-BRH1LQg6.js";
import { r as ResourcesListLoadingState_default, t as useWorkflowsEmptyState } from "./useWorkflowsEmptyState-CZ-mIwvS.js";
// src/features/execution/executions/components/global/ExecutionsSelfHealingButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ExecutionsSelfHealingButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ExecutionsSelfHealingButton",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const rootStore = useRootStore();
		const projectsStore = useProjectsStore();
		const selfHealing = useSelfHealingEntry();
		const projectId = computed(() => typeof route.params.projectId === "string" ? route.params.projectId : projectsStore.personalProject?.id);
		const hasEnabledConfiguration = ref();
		watch(() => selfHealing.canConfigure(projectId.value) ? projectId.value : void 0, async (id, _, onCleanup) => {
			hasEnabledConfiguration.value = void 0;
			if (!id) return;
			let stale = false;
			onCleanup(() => stale = true);
			try {
				const configurations = await fetchConfigurations(rootStore.restApiContext, id);
				if (stale) return;
				hasEnabledConfiguration.value = configurations.some(({ enabled }) => enabled);
			} catch {}
		}, { immediate: true });
		async function onClick() {
			await selfHealing.openNewConfiguration({
				project: projectId.value,
				source: "executions_list_toolbar"
			});
		}
		return (_ctx, _cache) => {
			return hasEnabledConfiguration.value === false ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				placement: "bottom",
				"as-child": ""
			}, {
				content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tooltip) }, [createVNode(unref(N8nText_default), {
					bold: "",
					step: "xs"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.selfHealing.tooltip.title")), 1)]),
					_: 1
				}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("executionsList.selfHealing.tooltip.description")), 1)], 2)]),
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "medium",
					"data-test-id": "executions-enable-self-healing",
					"data-attr": "executions-enable-self-healing",
					onClick
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "shield-check" }), createTextVNode(" " + toDisplayString(unref(i18n).baseText("executionsList.selfHealing.enable")), 1)]),
					_: 1
				})]),
				_: 1
			})) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { tooltip: "_tooltip_1aalz_1" } }]]);
// src/features/execution/executions/components/global/GlobalExecutionsListItemQueuedTooltip.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var GlobalExecutionsListItemQueuedTooltip_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "GlobalExecutionsListItemQueuedTooltip",
	props: {
		status: {},
		concurrencyCap: {},
		isCloudDeployment: { type: Boolean }
	},
	emits: ["goToUpgrade"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), { placement: "top" }, {
				content: withCtx(() => [props.status === "waiting" ? (openBlock(), createBlock(unref(I18nT), {
					key: 0,
					keypath: "executionsList.statusTooltipText.theWorkflowIsWaitingIndefinitely",
					scope: "global"
				})) : createCommentVNode("", true), props.status === "new" ? (openBlock(), createBlock(unref(I18nT), {
					key: 1,
					keypath: "executionsList.statusTooltipText.waitingForConcurrencyCapacity",
					scope: "global"
				}, {
					instance: withCtx(() => [props.isCloudDeployment ? (openBlock(), createBlock(unref(I18nT), {
						key: 0,
						keypath: "executionsList.statusTooltipText.waitingForConcurrencyCapacity.cloud",
						scope: "global"
					}, {
						concurrencyCap: withCtx(() => [createTextVNode(toDisplayString(props.concurrencyCap), 1)]),
						link: withCtx(() => [createVNode(unref(N8nLink_default), {
							bold: "",
							size: "small",
							class: normalizeClass(_ctx.$style.link),
							onClick: _cache[0] || (_cache[0] = ($event) => emit("goToUpgrade"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.upgradeNow")), 1)]),
							_: 1
						}, 8, ["class"])]),
						_: 1
					})) : (openBlock(), createBlock(unref(I18nT), {
						key: 1,
						keypath: "executionsList.statusTooltipText.waitingForConcurrencyCapacity.self",
						scope: "global"
					}, {
						concurrencyCap: withCtx(() => [createTextVNode(toDisplayString(props.concurrencyCap), 1)]),
						link: withCtx(() => [createVNode(unref(N8nLink_default), {
							class: normalizeClass(_ctx.$style.link),
							href: unref(i18n).baseText("executions.concurrency.docsLink"),
							target: "_blank"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.viewDocs")), 1)]),
							_: 1
						}, 8, ["class", "href"])]),
						_: 1
					}))]),
					_: 1
				})) : createCommentVNode("", true)]),
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			});
		};
	}
}), [["__cssModules", { "$style": { link: "_link_1uojm_1" } }]]);
// src/features/execution/executions/components/global/GlobalExecutionsListItem.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$1 = { "data-test-id": "execution-status" };
var _hoisted_2$1 = { "data-test-id": "execution-time" };
var _hoisted_3$1 = { "data-test-id": "execution-id" };
var _hoisted_4 = { key: 1 };
var _hoisted_5 = { key: 2 };
var _hoisted_6 = { key: 3 };
var GlobalExecutionsListItem_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "GlobalExecutionsListItem",
	props: {
		execution: {},
		selected: {
			type: Boolean,
			default: false
		},
		workflowName: { default: "" },
		workflowPermissions: {},
		executionPermissions: { default: () => ({}) },
		concurrencyCap: {},
		isCloudDeployment: { type: Boolean },
		canFixWithAssistant: { type: Boolean },
		fixOutcome: {}
	},
	emits: [
		"stop",
		"select",
		"retrySaved",
		"retryOriginal",
		"delete",
		"fixWithAssistant",
		"viewFix",
		"goToUpgrade"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const props = __props;
		const style = useCssModule();
		const locale = useI18n();
		const executionHelpers = useExecutionHelpers();
		const settingsStore = useSettingsStore();
		const engine = computed(() => getExecutionEngine(props.execution.id));
		const engineTooltip = computed(() => locale.baseText("executionsList.engine.tooltip", { interpolate: { engine: engine.value } }));
		const isStopping = ref(false);
		const isRunning = computed(() => props.execution.status === "running");
		const isWaitTillIndefinite = computed(() => {
			if (!props.execution.waitTill) return false;
			return isIndefiniteWait(new Date(props.execution.waitTill));
		});
		const isRetriable = computed(() => executionHelpers.isExecutionRetriable(props.execution));
		const actionItems = computed(() => {
			const items = [];
			const canFix = props.canFixWithAssistant && errorStatuses.includes(props.execution.status);
			const hasFix = props.fixOutcome !== void 0;
			const hasLeadItem = hasFix || canFix;
			if (hasFix) items.push({
				id: "viewFix",
				label: locale.baseText("executionsList.selfHealing.viewFix"),
				icon: {
					type: "icon",
					value: "inbox"
				},
				testId: "execution-view-fix-dropdown-item"
			});
			else if (canFix) items.push({
				id: "fixWithAssistant",
				label: locale.baseText("executionsList.fixWithAssistant"),
				icon: {
					type: "icon",
					value: "n8n-assistant"
				},
				testId: "execution-fix-with-assistant-dropdown-item"
			});
			if (isRetriable.value) items.push({
				id: "retrySaved",
				label: locale.baseText("executionsList.retryWithCurrentlySavedWorkflow"),
				disabled: !props.workflowPermissions.execute,
				testId: "execution-retry-saved-dropdown-item",
				divided: hasLeadItem
			}, {
				id: "retryOriginal",
				label: locale.baseText("executionsList.retryWithOriginalWorkflow"),
				disabled: !props.workflowPermissions.execute,
				testId: "execution-retry-original-dropdown-item"
			});
			items.push({
				id: "delete",
				label: locale.baseText("generic.delete"),
				disabled: !props.executionPermissions.delete,
				testId: "execution-delete-dropdown-item",
				destructive: true,
				divided: hasLeadItem && !isRetriable.value
			});
			return items;
		});
		const EXECUTION_STATUS = {
			CRASHED: "crashed",
			ERROR: "error",
			WAITING: "waiting",
			SUCCESS: "success",
			NEW: "new",
			RUNNING: "running",
			UNKNOWN: "unknown",
			CANCELED: "canceled"
		};
		const executionIconStatusDictionary = {
			[EXECUTION_STATUS.CRASHED]: {
				icon: "x-circle-filled",
				color: "danger"
			},
			[EXECUTION_STATUS.ERROR]: {
				icon: "x-circle-filled",
				color: "danger"
			},
			[EXECUTION_STATUS.WAITING]: {
				icon: "hourglass-filled",
				color: "secondary"
			},
			[EXECUTION_STATUS.SUCCESS]: {
				icon: "check-circle-filled",
				color: "success"
			},
			[EXECUTION_STATUS.NEW]: {
				icon: "circle-dashed-filled",
				color: "foreground-xdark"
			},
			[EXECUTION_STATUS.RUNNING]: {
				icon: "spinner-filled",
				color: "secondary"
			},
			[EXECUTION_STATUS.UNKNOWN]: {
				icon: "question-circle-filled",
				color: "foreground-xdark"
			},
			[EXECUTION_STATUS.CANCELED]: {
				icon: "slash-circle-filled",
				color: "foreground-xdark"
			}
		};
		const errorStatuses = [EXECUTION_STATUS.ERROR, EXECUTION_STATUS.CRASHED];
		const classes = computed(() => {
			return { [style.dangerBg]: errorStatuses.includes(props.execution.status) };
		});
		const formattedStartedAtDate = computed(() => {
			return props.execution.startedAt ? executionHelpers.formatDate(props.execution.startedAt) : locale.baseText("executionsList.startingSoon");
		});
		const formattedWaitTillDate = computed(() => {
			return props.execution.waitTill ? executionHelpers.formatDate(props.execution.waitTill) : "";
		});
		const formattedStoppedAtDate = computed(() => {
			return props.execution.stoppedAt ? locale.displayTimer(new Date(props.execution.stoppedAt).getTime() - new Date(props.execution.startedAt ?? props.execution.createdAt).getTime(), true) : "";
		});
		function getStatusLabel(status) {
			if (status === EXECUTION_STATUS.CRASHED) return locale.baseText("executionsList.error");
			return locale.baseText(`executionsList.${status}`);
		}
		const statusRender = computed(() => {
			return {
				...executionIconStatusDictionary[props.execution.status],
				label: getStatusLabel(props.execution.status)
			};
		});
		function onStopExecution() {
			isStopping.value = true;
			emit("stop", props.execution);
		}
		function onSelect() {
			emit("select", props.execution);
		}
		async function handleActionItemClick(commandData) {
			switch (commandData) {
				case "viewFix":
					emit("viewFix", props.execution);
					break;
				case "fixWithAssistant":
					emit("fixWithAssistant", props.execution);
					break;
				case "retrySaved":
					emit("retrySaved", props.execution);
					break;
				case "retryOriginal":
					emit("retryOriginal", props.execution);
					break;
				case "delete":
					emit("delete", props.execution);
					break;
				default: checkExhaustive(commandData);
			}
		}
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createElementBlock("tr", { class: normalizeClass(classes.value) }, [
				createBaseVNode("td", null, [createVNode(unref(Checkbox_default), {
					"model-value": __props.selected,
					"data-test-id": "select-execution-checkbox",
					disabled: !Boolean(__props.execution.id && __props.execution.stoppedAt),
					class: "mb-0",
					style: { marginTop: "-3px" },
					"onUpdate:modelValue": onSelect
				}, null, 8, ["model-value", "disabled"])]),
				createBaseVNode("td", null, [createVNode(unref(N8nTooltip_default), {
					content: __props.execution.workflowName || __props.workflowName,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(_component_RouterLink, {
						to: {
							name: unref(VIEWS).EXECUTION_PREVIEW,
							params: {
								workflowId: __props.execution.workflowId,
								executionId: __props.execution.id
							}
						},
						class: normalizeClass(_ctx.$style.workflowName),
						target: "_blank"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.execution.workflowName || __props.workflowName), 1)]),
						_: 1
					}, 8, ["to", "class"])]),
					_: 1
				}, 8, ["content"])]),
				createBaseVNode("td", _hoisted_1$1, [isWaitTillIndefinite.value || __props.execution.status === EXECUTION_STATUS.NEW ? (openBlock(), createBlock(GlobalExecutionsListItemQueuedTooltip_default, {
					key: 0,
					status: props.execution.status,
					"concurrency-cap": props.concurrencyCap,
					"is-cloud-deployment": props.isCloudDeployment,
					onGoToUpgrade: _cache[0] || (_cache[0] = ($event) => emit("goToUpgrade"))
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.status) }, [createVNode(unref(N8nIcon_default), {
						size: "medium",
						icon: statusRender.value.icon,
						color: statusRender.value.color
					}, null, 8, ["icon", "color"]), createTextVNode(" " + toDisplayString(statusRender.value.label), 1)], 2)]),
					_: 1
				}, 8, [
					"status",
					"concurrency-cap",
					"is-cloud-deployment"
				])) : (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 1,
					disabled: __props.execution.status !== EXECUTION_STATUS.WAITING,
					content: unref(locale).baseText("executionsList.statusWaiting", { interpolate: {
						status: __props.execution.status,
						time: formattedWaitTillDate.value
					} })
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.status) }, [
						isRunning.value ? (openBlock(), createBlock(unref(N8nSpinner_default), {
							key: 0,
							type: "dots",
							size: "medium",
							style: { "color": "var(--color--secondary)" }
						})) : (openBlock(), createBlock(unref(N8nIcon_default), {
							key: 1,
							size: "medium",
							icon: statusRender.value.icon,
							color: statusRender.value.color
						}, null, 8, ["icon", "color"])),
						createTextVNode(" " + toDisplayString(statusRender.value.label) + " ", 1),
						__props.fixOutcome ? (openBlock(), createBlock(unref(N8nBadge_default), {
							key: 2,
							"data-test-id": "execution-self-healing-badge"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(getSelfHealingBadgeLabel)(__props.fixOutcome)), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					], 2)]),
					_: 1
				}, 8, ["disabled", "content"]))]),
				createBaseVNode("td", null, toDisplayString(formattedStartedAtDate.value), 1),
				createBaseVNode("td", _hoisted_2$1, [formattedStoppedAtDate.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(formattedStoppedAtDate.value), 1)], 64)) : (openBlock(), createBlock(ExecutionsTime_default, {
					key: 1,
					"start-time": __props.execution.startedAt ?? __props.execution.createdAt
				}, null, 8, ["start-time"]))]),
				createBaseVNode("td", null, [__props.execution.id && unref(settingsStore).isEngineV2Enabled ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(EngineBadge_default, {
					engine: engine.value,
					class: "mr-3xs",
					"data-test-id": "execution-engine-badge"
				}, null, 8, ["engine"]), createVNode(unref(N8nTooltip_default), {
					content: engineTooltip.value,
					placement: "top"
				}, {
					default: withCtx(() => [createBaseVNode("span", _hoisted_3$1, toDisplayString(__props.execution.id), 1)]),
					_: 1
				}, 8, ["content"])], 64)) : __props.execution.id ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(__props.execution.id), 1)) : createCommentVNode("", true), __props.execution.retryOf ? (openBlock(), createElementBlock("span", _hoisted_5, [_cache[2] || (_cache[2] = createBaseVNode("br", null, null, -1)), createBaseVNode("small", null, " (" + toDisplayString(unref(locale).baseText("executionsList.retryOf")) + " " + toDisplayString(__props.execution.retryOf) + ") ", 1)])) : __props.execution.retrySuccessId ? (openBlock(), createElementBlock("span", _hoisted_6, [_cache[3] || (_cache[3] = createBaseVNode("br", null, null, -1)), createBaseVNode("small", null, " (" + toDisplayString(unref(locale).baseText("executionsList.successRetry")) + " " + toDisplayString(__props.execution.retrySuccessId) + ") ", 1)])) : createCommentVNode("", true)]),
				createBaseVNode("td", { class: normalizeClass(_ctx.$style.modeCell) }, [__props.execution.mode === "manual" ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					content: unref(locale).baseText("executionsList.manualExecution"),
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "flask-conical" })]),
					_: 1
				}, 8, ["content"])) : __props.execution.mode === "chat" ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 1,
					content: unref(locale).baseText("executionsList.chatExecution"),
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "messages-square" })]),
					_: 1
				}, 8, ["content"])) : createCommentVNode("", true), __props.execution.usedPrivateCredentials ? (openBlock(), createBlock(PrivateCredentialIcon_default, {
					key: 2,
					"data-test-id": "global-execution-private-credential",
					"tooltip-text": unref(locale).baseText("executions.privateCredential.tooltip")
				}, null, 8, ["tooltip-text"])) : createCommentVNode("", true)], 2),
				createBaseVNode("td", null, [!__props.execution.stoppedAt || __props.execution.waitTill ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					variant: "ghost",
					"data-test-id": "stop-execution-button",
					loading: isStopping.value,
					disabled: isStopping.value,
					onClick: withModifiers(onStopExecution, ["stop"])
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("executionsList.stop")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : createCommentVNode("", true)]),
				createBaseVNode("td", null, [!isRunning.value ? (openBlock(), createBlock(unref(DropdownMenu_default), {
					key: 0,
					items: actionItems.value,
					placement: "bottom-end",
					onSelect: handleActionItemClick
				}, {
					trigger: withCtx(() => [createVNode(unref(N8nIconButton_default), {
						variant: "outline",
						icon: "ellipsis",
						"data-test-id": "execution-actions-menu",
						onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
					})]),
					_: 1
				}, 8, ["items"])) : createCommentVNode("", true)])
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	modeCell: "_modeCell_13m38_1",
	status: "_status_13m38_13",
	dangerBg: "_dangerBg_13m38_19",
	workflowName: "_workflowName_13m38_23"
} }]]);
// src/features/execution/executions/components/global/GlobalExecutionsList.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { style: { "width": "50px" } };
var _hoisted_2 = {
	colspan: "9",
	style: { "text-align": "center" }
};
var _hoisted_3 = {
	key: 0,
	"data-test-id": "execution-list-empty"
};
var GlobalExecutionsList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "GlobalExecutionsList",
	props: {
		executions: {},
		filters: {},
		total: { default: 0 },
		concurrentTotal: { default: 0 }
	},
	emits: ["update:filters", "execution:stop"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const workflowsListStore = useWorkflowsListStore();
		const executionsStore = useExecutionsStore();
		const settingsStore = useSettingsStore();
		const pageRedirectionHelper = usePageRedirectionHelper();
		const assistantReady = useInstanceAiReady();
		const { fixWithAssistant } = useFixExecutionWithAssistant("executions_list");
		const { openInboxFix } = useSelfHealingEntry();
		const { fetchExecutionStatuses, getExecutionStatus } = useSelfHealingStatus();
		const autoRefresh = computed({
			get: () => executionsStore.autoRefresh,
			set: (value) => {
				executionsStore.autoRefresh = value;
			}
		});
		const allVisibleSelected = ref(false);
		const allExistingSelected = ref(false);
		const selectedItems = ref({});
		const isInitialLoad = ref(true);
		const message = useMessage();
		const toast = useToast();
		const selectedCount = computed(() => {
			if (allExistingSelected.value) return props.total;
			return Object.keys(selectedItems.value).length;
		});
		const showSelectAllExisting = computed(() => allVisibleSelected.value && !allExistingSelected.value && props.total > 0 && executionsStore.hasMoreExecutions);
		const workflows = computed(() => {
			return [{
				id: "all",
				name: i18n.baseText("executionsList.allWorkflows")
			}, ...workflowsListStore.allWorkflows];
		});
		const isAnnotationEnabled = computed(() => settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.AdvancedExecutionFilters]);
		const showConcurrencyHeader = computed(() => settingsStore.isConcurrencyEnabled && !settingsStore.isQueueModeEnabled);
		watch(() => props.executions, () => {
			if (props.executions.length === 0) handleClearSelection();
			adjustSelectionAfterMoreItemsLoaded();
		});
		watch(() => props.executions.filter(({ status }) => isFailedExecutionStatus(status)).map(({ id }) => id).join(), (ids) => {
			if (ids) fetchExecutionStatuses(ids.split(","));
		}, { immediate: true });
		watch(() => executionsStore.loading, (isLoading, wasLoading) => {
			if (wasLoading && !isLoading) isInitialLoad.value = false;
		});
		function handleSelectAllExisting() {
			allExistingSelected.value = true;
			allVisibleSelected.value = true;
			selectAllVisibleExecutions();
		}
		function handleCheckAllVisibleChange() {
			allVisibleSelected.value = !allVisibleSelected.value;
			if (!allVisibleSelected.value) {
				allExistingSelected.value = false;
				selectedItems.value = {};
			} else selectAllVisibleExecutions();
		}
		function toggleSelectExecution(execution) {
			const executionId = execution.id;
			if (selectedItems.value[executionId]) {
				const { [executionId]: removedSelectedItem, ...rest } = selectedItems.value;
				selectedItems.value = rest;
			} else selectedItems.value = {
				...selectedItems.value,
				[executionId]: true
			};
			allVisibleSelected.value = Object.keys(selectedItems.value).length === props.executions.length;
			allExistingSelected.value = Object.keys(selectedItems.value).length === props.total;
		}
		async function handleDeleteSelected() {
			const confirmationText = [
				isAnnotationEnabled.value && i18n.baseText("executionsList.confirmMessage.annotationsNote"),
				i18n.baseText("executionsList.confirmMessage.message", { interpolate: { count: selectedCount.value.toString() } }),
				allExistingSelected.value && executionsStore.hasMoreExecutions && i18n.baseText("executionsList.confirmMessage.includesNotLoaded")
			].filter(Boolean).join(" ");
			if (await message.confirm(confirmationText, i18n.baseText("executionsList.confirmMessage.headline"), {
				type: "warning",
				confirmButtonText: i18n.baseText("executionsList.confirmMessage.confirmButtonText"),
				cancelButtonText: i18n.baseText("executionsList.confirmMessage.cancelButtonText")
			}) !== "confirm") return;
			try {
				await executionsStore.deleteExecutions({
					filters: executionsStore.executionsFilters,
					...allExistingSelected.value ? { deleteBefore: /* @__PURE__ */ new Date() } : { ids: Object.keys(selectedItems.value) }
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.handleDeleteSelected.title"));
				return;
			}
			toast.showMessage({
				title: i18n.baseText("executionsList.showMessage.handleDeleteSelected.title"),
				type: "success"
			});
			handleClearSelection();
		}
		function handleClearSelection() {
			allVisibleSelected.value = false;
			allExistingSelected.value = false;
			selectedItems.value = {};
		}
		async function onFilterChanged(filters) {
			emit("update:filters", filters);
			handleClearSelection();
		}
		function getExecutionWorkflowName(execution) {
			return getWorkflowName(execution.workflowId ?? "") ?? i18n.baseText("executionsList.unsavedWorkflow");
		}
		function getExecutionWorkflowPermissions(execution) {
			return getResourcePermissions(execution.scopes).workflow;
		}
		function getExecutionPermissions(execution) {
			return getResourcePermissions(execution.scopes).execution;
		}
		function getWorkflowName(workflowId) {
			return workflows.value.find((data) => data.id === workflowId)?.name;
		}
		const loadMoreRef = useTemplateRef("loadMoreButton");
		useIntersectionObserver(loadMoreRef, ([entry]) => {
			if (!entry?.isIntersecting) return;
			if (executionsStore.loading) return;
			loadMore();
		});
		async function loadMore() {
			if (executionsStore.filters.status === "running") return;
			try {
				await executionsStore.loadMoreExecutions();
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.loadMore.title"));
			}
		}
		function selectAllVisibleExecutions() {
			props.executions.forEach((execution) => {
				selectedItems.value[execution.id] = true;
			});
		}
		function adjustSelectionAfterMoreItemsLoaded() {
			if (allExistingSelected.value) {
				allVisibleSelected.value = true;
				selectAllVisibleExecutions();
				return;
			}
			allVisibleSelected.value = props.executions.length > 0 && props.executions.every((execution) => selectedItems.value[execution.id]);
		}
		async function retrySavedExecution(execution) {
			await retryExecution(execution, true);
		}
		async function retryOriginalExecution(execution) {
			await retryExecution(execution, false);
		}
		async function retryExecution(execution, loadWorkflow) {
			try {
				const retriedExecution = await executionsStore.retryExecution(execution.id, loadWorkflow);
				const retryMessage = executionRetryMessage(retriedExecution.status);
				if (retryMessage) toast.showMessage(retryMessage);
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.retryExecution.title"));
			}
			telemetry.track("User clicked retry execution button", {
				workflow_id: "",
				execution_id: execution.id,
				retry_type: loadWorkflow ? "current" : "original"
			});
		}
		async function viewFix(execution) {
			await openInboxFix({
				source: "executions_list_menu",
				target: getExecutionStatus(execution.id),
				workflowId: execution.workflowId,
				executionId: execution.id
			});
		}
		async function stopExecution(execution) {
			try {
				await executionsStore.stopCurrentExecution(execution.id);
				toast.showMessage({
					title: i18n.baseText("executionsList.showMessage.stopExecution.title"),
					message: i18n.baseText("executionsList.showMessage.stopExecution.message", { interpolate: { activeExecutionId: execution.id } }),
					type: "success"
				});
				emit("execution:stop");
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.stopExecution.title"));
			}
		}
		async function deleteExecution(execution) {
			if (!!execution.annotation && (execution.annotation.vote || execution.annotation.tags.length > 0)) {
				if (await message.confirm(i18n.baseText("executionsList.confirmMessage.annotatedExecutionMessage"), i18n.baseText("executionDetails.confirmMessage.headline"), {
					type: "warning",
					confirmButtonText: i18n.baseText("executionDetails.confirmMessage.confirmButtonText"),
					cancelButtonText: ""
				}) !== "confirm") return;
			}
			try {
				await executionsStore.deleteExecutions({ ids: [execution.id] });
				if (allVisibleSelected.value) {
					const { [execution.id]: _, ...rest } = selectedItems.value;
					selectedItems.value = rest;
				}
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.handleDeleteSelected.title"));
			}
		}
		async function onAutoRefreshToggle(value) {
			if (value) await executionsStore.startAutoRefreshInterval();
			else executionsStore.stopAutoRefreshInterval();
		}
		const goToUpgrade = () => {
			pageRedirectionHelper.goToUpgrade("concurrency", "upgrade-concurrency");
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.execListWrapper) }, [
				renderSlot(_ctx.$slots, "default"),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.execListHeaderControls) }, [showConcurrencyHeader.value ? (openBlock(), createBlock(ConcurrentExecutionsHeader_default, {
					key: 0,
					"running-executions-count": __props.concurrentTotal,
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
				])) : (openBlock(), createBlock(unref(N8nSwitch_default), {
					key: 1,
					modelValue: autoRefresh.value,
					"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => autoRefresh.value = $event), onAutoRefreshToggle],
					"data-test-id": "execution-auto-refresh-switch",
					label: unref(i18n).baseText("executionsList.autoRefresh")
				}, null, 8, ["modelValue", "label"])), createBaseVNode("div", { class: normalizeClass(_ctx.$style.execHeaderRight) }, [
					createVNode(ExecutionStopAllText_default, { executions: props.executions }, null, 8, ["executions"]),
					createVNode(ExecutionsSelfHealingButton_default),
					createVNode(ExecutionsFilter_default, {
						"initial-filters": props.filters,
						workflows: workflows.value,
						class: "execFilter",
						onFilterChanged
					}, null, 8, ["initial-filters", "workflows"])
				], 2)], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.execList) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.execTable) }, [createVNode(unref(TableBase_default), null, {
					default: withCtx(() => [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
						createBaseVNode("th", _hoisted_1, [createVNode(unref(Checkbox_default), {
							"model-value": allVisibleSelected.value,
							disabled: __props.total < 1,
							"data-test-id": "select-visible-executions-checkbox",
							class: "mb-0",
							"onUpdate:modelValue": handleCheckAllVisibleChange
						}, null, 8, ["model-value", "disabled"])]),
						createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("generic.workflow")), 1),
						createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("executionsList.status")), 1),
						createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("executionsList.startedAt")), 1),
						createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("executionsList.runTime")), 1),
						createBaseVNode("th", null, toDisplayString(unref(i18n).baseText("executionsList.id")), 1),
						_cache[2] || (_cache[2] = createBaseVNode("th", null, null, -1)),
						_cache[3] || (_cache[3] = createBaseVNode("th", { style: { "width": "69px" } }, null, -1)),
						_cache[4] || (_cache[4] = createBaseVNode("th", { style: { "width": "50px" } }, null, -1))
					])]), createBaseVNode("tbody", null, [
						(openBlock(true), createElementBlock(Fragment, null, renderList(__props.executions, (execution) => {
							return openBlock(), createBlock(GlobalExecutionsListItem_default, {
								key: execution.id,
								execution,
								"workflow-name": getExecutionWorkflowName(execution),
								"workflow-permissions": getExecutionWorkflowPermissions(execution),
								"execution-permissions": getExecutionPermissions(execution),
								selected: selectedItems.value[execution.id] || allExistingSelected.value,
								"concurrency-cap": unref(settingsStore).concurrency,
								"is-cloud-deployment": unref(settingsStore).isCloudDeployment,
								"can-fix-with-assistant": unref(assistantReady),
								"fix-outcome": unref(getExecutionStatus)(execution.id)?.outcome,
								"data-test-id": "global-execution-list-item",
								onStop: stopExecution,
								onDelete: deleteExecution,
								onSelect: toggleSelectExecution,
								onRetrySaved: retrySavedExecution,
								onRetryOriginal: retryOriginalExecution,
								onFixWithAssistant: unref(fixWithAssistant),
								onViewFix: viewFix,
								onGoToUpgrade: goToUpgrade
							}, null, 8, [
								"execution",
								"workflow-name",
								"workflow-permissions",
								"execution-permissions",
								"selected",
								"concurrency-cap",
								"is-cloud-deployment",
								"can-fix-with-assistant",
								"fix-outcome",
								"onFixWithAssistant"
							]);
						}), 128)),
						isInitialLoad.value && unref(executionsStore).loading && !__props.executions.length ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(unref(executionsStore).itemsPerPage, (item) => {
							return openBlock(), createElementBlock("tr", { key: item }, [(openBlock(), createElementBlock(Fragment, null, renderList(9, (col) => {
								return createBaseVNode("td", { key: col }, [createVNode(unref(ElSkeletonItem))]);
							}), 64))]);
						}), 128)) : createCommentVNode("", true),
						createBaseVNode("tr", null, [createBaseVNode("td", _hoisted_2, [!__props.executions.length ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(unref(i18n).baseText("executionsList.empty")), 1)) : unref(executionsStore).hasMoreExecutions ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 1,
							ref: "loadMoreButton",
							icon: "refresh-cw",
							title: unref(i18n).baseText("executionsList.loadMore"),
							label: unref(i18n).baseText("executionsList.loadMore"),
							loading: unref(executionsStore).loading,
							"data-test-id": "load-more-button",
							onClick: _cache[1] || (_cache[1] = ($event) => loadMore())
						}, null, 8, [
							"title",
							"label",
							"loading"
						])) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.loadedAll")), 1)], 64))])])
					])]),
					_: 1
				})], 2), createVNode(unref(N8nSelectedItemsInfo_default), {
					"selected-count": selectedCount.value,
					onDeleteSelected: handleDeleteSelected,
					onClearSelection: handleClearSelection
				}, {
					actions: withCtx(() => [showSelectAllExisting.value ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "outline",
						"data-test-id": "select-all-executions-button",
						label: unref(i18n).baseText("executionsList.selectAll", { interpolate: { count: `${__props.total}` } }),
						onClick: handleSelectAllExisting
					}, null, 8, ["label"])) : createCommentVNode("", true), createVNode(unref(N8nButton_default), {
						variant: "solid",
						"data-test-id": "delete-selected-button",
						label: unref(i18n).baseText("generic.delete"),
						onClick: handleDeleteSelected
					}, null, 8, ["label"])]),
					_: 1
				}, 8, ["selected-count"])], 2)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	execListWrapper: "_execListWrapper_9tell_113",
	execList: "_execList_9tell_113",
	execListHeaderControls: "_execListHeaderControls_9tell_133",
	execTable: "_execTable_9tell_140",
	execHeaderRight: "_execHeaderRight_9tell_145"
} }]]);
// src/features/execution/executions/views/ExecutionsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/execution/executions/views/ExecutionsView.vue
var ExecutionsView_default = /* @__PURE__ */ defineComponent({
	__name: "ExecutionsView",
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const externalHooks = useExternalHooks();
		const workflowsListStore = useWorkflowsListStore();
		const executionsStore = useExecutionsStore();
		const insightsStore = useInsightsStore();
		const documentTitle = useDocumentTitle();
		const toast = useToast();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const overview = useProjectPages();
		const { readOnlyEnv, projectPermissions } = useWorkflowsEmptyState();
		const { executionsCount, concurrentExecutionsCount, filters, allExecutions } = storeToRefs(executionsStore);
		const workflowsFetchSettled = ref(false);
		const projectId = computed(() => {
			const value = route.params?.projectId;
			return typeof value === "string" ? value : void 0;
		});
		const filtersKey = computed(() => `project:${projectId.value ?? "overview"}`);
		executionsStore.restoreFilters(filtersKey.value);
		const workflowCount = computed(() => workflowsListStore.allWorkflows.length);
		const hasFetchedWorkflowsForProject = computed(() => workflowsListStore.hasFetchedAllWorkflows(projectId.value));
		const hasNoWorkflows = computed(() => hasFetchedWorkflowsForProject.value && workflowCount.value === 0);
		const resolvingWorkflowsEmptiness = computed(() => !workflowsFetchSettled.value && !hasFetchedWorkflowsForProject.value);
		const goToCreateWorkflow = () => {
			router.push({
				name: VIEWS.NEW_WORKFLOW,
				query: { projectId: projectId.value }
			});
		};
		async function loadWorkflowsForCurrentProject() {
			workflowsFetchSettled.value = false;
			try {
				await loadWorkflows();
			} finally {
				workflowsFetchSettled.value = true;
			}
		}
		onBeforeMount(async () => {
			await loadWorkflowsForCurrentProject();
			externalHooks.run("executionsList.openDialog");
			telemetry.track("User opened Executions log", { workflow_id: workflowDocumentStore.value.workflowId });
		});
		watch(projectId, async () => {
			executionsStore.reset();
			executionsStore.restoreFilters(filtersKey.value);
			await Promise.all([executionsStore.initialize(), loadWorkflowsForCurrentProject()]);
		});
		onMounted(async () => {
			documentTitle.set(i18n.baseText("executionsList.workflowExecutions"));
			document.addEventListener("visibilitychange", onDocumentVisibilityChange);
			await executionsStore.initialize();
		});
		onBeforeUnmount(() => {
			executionsStore.reset();
			document.removeEventListener("visibilitychange", onDocumentVisibilityChange);
		});
		async function loadWorkflows() {
			try {
				await workflowsListStore.fetchAllWorkflows(projectId.value);
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.loadWorkflows.title"));
			}
		}
		function onDocumentVisibilityChange() {
			if (document.visibilityState === "hidden") executionsStore.stopAutoRefreshInterval();
			else executionsStore.startAutoRefreshInterval();
		}
		async function onRefreshData() {
			try {
				await executionsStore.refreshExecutions();
			} catch (error) {
				toast.showError(error, i18n.baseText("executionsList.showError.refreshData.title"));
			}
		}
		async function onUpdateFilters(newFilters) {
			executionsStore.reset();
			executionsStore.setFilters(newFilters);
			executionsStore.saveFilters(filtersKey.value);
			await executionsStore.initialize();
		}
		async function onExecutionStop() {
			await onRefreshData();
		}
		return (_ctx, _cache) => {
			return resolvingWorkflowsEmptiness.value ? (openBlock(), createBlock(ResourcesListLoadingState_default, {
				key: 0,
				"data-test-id": "executions-loading-state"
			})) : hasNoWorkflows.value ? (openBlock(), createBlock(PageViewLayout_default, { key: 1 }, {
				header: withCtx(() => [createVNode(ProjectHeader_default, null, {
					default: withCtx(() => [unref(overview).isOverviewSubPage && unref(insightsStore).isSummaryEnabled ? (openBlock(), createBlock(unref(InsightsSummary_default), {
						key: 0,
						loading: unref(insightsStore).weeklySummary.isLoading,
						summary: unref(insightsStore).weeklySummary.state,
						"time-range": "week"
					}, null, 8, ["loading", "summary"])) : createCommentVNode("", true)]),
					_: 1
				})]),
				default: withCtx(() => [createBaseVNode("div", null, [createVNode(ResourcesListEmptyState_default, {
					"resource-key": "executions",
					"button-disabled": unref(readOnlyEnv) || !unref(projectPermissions).workflow.create,
					"disabled-tooltip-text": unref(readOnlyEnv) ? unref(i18n).baseText("readOnlyEnv.cantAdd.workflow") : void 0,
					"onClick:button": goToCreateWorkflow
				}, null, 8, ["button-disabled", "disabled-tooltip-text"])])]),
				_: 1
			})) : (openBlock(), createBlock(GlobalExecutionsList_default, {
				key: filtersKey.value,
				executions: unref(allExecutions),
				filters: unref(filters),
				total: unref(executionsCount),
				"concurrent-total": unref(concurrentExecutionsCount),
				"onExecution:stop": onExecutionStop,
				"onUpdate:filters": onUpdateFilters
			}, {
				default: withCtx(() => [createVNode(ProjectHeader_default, null, {
					default: withCtx(() => [unref(overview).isOverviewSubPage && unref(insightsStore).isSummaryEnabled ? (openBlock(), createBlock(unref(InsightsSummary_default), {
						key: 0,
						loading: unref(insightsStore).weeklySummary.isLoading,
						summary: unref(insightsStore).weeklySummary.state,
						"time-range": "week"
					}, null, 8, ["loading", "summary"])) : createCommentVNode("", true)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"executions",
				"filters",
				"total",
				"concurrent-total"
			]));
		};
	}
});
export { ExecutionsView_default as default };
