import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $l as CollapsibleTrigger_default, Af as openBlock, Cp as init_shared_esm_bundler, Io as RouterLink, Ip as normalizeClass, Kd as useCssModule, Kf as withCtx, Mf as renderList, Nf as renderSlot, Pd as useTimeoutFn, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Rp as normalizeStyle, Ud as init_runtime_dom_esm_bundler, Uu as useAsyncState, Vp as toDisplayString, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, tu as CollapsibleRoot_default, uf as createVNode, ur as require_FileSaver_min } from "./vendor-DVQduz7e.js";
import { CD as useToast, IR as N8nLoading_default, ND as useRootStore, SL as SettingsLayout_default, WI as AnimatedCollapsibleContent_default, XI as Tabs_default, ZL as N8nLink_default, bL as SettingsRow_default, dR as N8nCount_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, gL as SettingsRowGroup_default, gp as TimeAgo_default, lz as N8nButton_default, mL as SettingsSection_default, nR as N8nExternalLink_default, nz as N8nTooltip_default, qm as useDocumentTitle, rv as hasPermission, sz as N8nText_default, wD as VIEWS, xL as SettingsPageHeader_default, xz as useI18n } from "./app-B14ub3uy.js";
import { i as getReport, l as refreshReport, n as exportReport } from "./breaking-changes-R-HVHi3y.js";
import { t as require_orderBy } from "./orderBy-Do5U0JwG.js";
import { n as BREAKING_CHANGES_DOCUMENTATION_URL, r as TARGET_VERSION_DISPLAY, t as ImpactTag_default } from "./ImpactTag-BuEHEvJV.js";
// src/features/settings/migrationReport/components/EmptyTab.vue?vue&type=script&setup=true&lang.ts
var import_orderBy = /* @__PURE__ */ __toESM(require_orderBy(), 1);
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var EmptyTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "EmptyTab",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.NoIssuesContainer) }, [createVNode(unref(N8nText_default), {
				tag: "h3",
				size: "large",
				color: "text-base",
				class: "mb-2xs"
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "title")]),
				_: 3
			}), createVNode(unref(N8nText_default), {
				tag: "p",
				size: "medium",
				color: "text-light",
				class: "mb-2xl"
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "description")]),
				_: 3
			})], 2);
		};
	}
}), [["__cssModules", { "$style": { NoIssuesContainer: "_NoIssuesContainer_1o8ra_2" } }]]);
// src/features/settings/migrationReport/MigrationRules.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var import_FileSaver_min = /* @__PURE__ */ __toESM(require_FileSaver_min(), 1);
var _hoisted_1 = ["aria-valuenow", "aria-label"];
var MigrationRules_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MigrationRules",
	setup(__props) {
		const $style = useCssModule();
		const rootStore = useRootStore();
		const i18n = useI18n();
		const toast = useToast();
		useDocumentTitle().set(i18n.baseText("settings.migrationReport"));
		const currentTab = ref("workflow-issues");
		const canManageReport = hasPermission(["rbac"], { rbac: { scope: "workflow:update" } });
		const versionQuery = void 0;
		function isOpenRule(rule) {
			return rule.nbAffectedWorkflows > 0;
		}
		const { state, isLoading, execute } = useAsyncState(async (refresh = false) => {
			if (refresh) {
				const response = await refreshReport(rootStore.restApiContext, versionQuery);
				if (!response.report.workflowResults.some(isOpenRule) && response.report.instanceResults.length > 0) currentTab.value = "instance-issues";
				return response;
			}
			return await getReport(rootStore.restApiContext, versionQuery);
		}, void 0);
		const isSlowLoading = ref(false);
		const slowLoadingTimer = useTimeoutFn(() => isSlowLoading.value = true, 5e3, { immediate: false });
		watch(isLoading, (loading) => {
			isSlowLoading.value = false;
			if (loading) slowLoadingTimer.start();
			else slowLoadingTimer.stop();
		}, { immediate: true });
		const openWorkflowRulesCount = computed(() => state.value?.report.workflowResults.filter(isOpenRule).length ?? 0);
		async function refreshReport$1() {
			await execute(0, true);
		}
		const isExporting = ref(false);
		async function exportReport$1() {
			isExporting.value = true;
			try {
				const { blob, filename } = await exportReport(rootStore.restApiContext, versionQuery);
				(0, import_FileSaver_min.saveAs)(blob, filename);
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.migrationReport.export.error.title"));
			} finally {
				isExporting.value = false;
			}
		}
		const tabs = computed(() => {
			const workflowIssues = {
				label: i18n.baseText("settings.migrationReport.tabs.workflowIssues"),
				value: "workflow-issues"
			};
			if (!canManageReport) return [workflowIssues];
			return [workflowIssues, {
				label: i18n.baseText("settings.migrationReport.tabs.instanceIssues"),
				value: "instance-issues"
			}];
		});
		const workflowTooltips = computed(() => ({
			upgradeBlocked: i18n.baseText("settings.migrationReport.workflowTooltip.upgradeBlocked"),
			executionsFail: i18n.baseText("settings.migrationReport.workflowTooltip.executionsFail"),
			executionsMightFail: i18n.baseText("settings.migrationReport.workflowTooltip.executionsMightFail"),
			behaviorChanges: i18n.baseText("settings.migrationReport.workflowTooltip.behaviorChanges"),
			capabilityRemoved: i18n.baseText("settings.migrationReport.workflowTooltip.capabilityRemoved")
		}));
		const instanceTooltips = computed(() => ({
			upgradeBlocked: i18n.baseText("settings.migrationReport.instanceTooltip.upgradeBlocked"),
			executionsFail: i18n.baseText("settings.migrationReport.instanceTooltip.executionsFail"),
			executionsMightFail: i18n.baseText("settings.migrationReport.instanceTooltip.executionsMightFail"),
			behaviorChanges: i18n.baseText("settings.migrationReport.instanceTooltip.behaviorChanges"),
			capabilityRemoved: i18n.baseText("settings.migrationReport.instanceTooltip.capabilityRemoved")
		}));
		const compatibleWorkflowsCount = computed(() => {
			if (!state.value) return 0;
			return state.value.totalWorkflows - state.value.totalAffectedWorkflows;
		});
		const compatiblePercentage = computed(() => {
			const total = state.value?.totalWorkflows ?? 0;
			if (total === 0) return 0;
			return Math.floor(compatibleWorkflowsCount.value / total * 100);
		});
		const progressLabel = computed(() => i18n.baseText("settings.migrationReport.progress.label", { interpolate: {
			compatibleCount: compatibleWorkflowsCount.value.toLocaleString(),
			totalCount: (state.value?.totalWorkflows ?? 0).toLocaleString()
		} }));
		function ruleDetailRoute(ruleId) {
			return {
				name: VIEWS.MIGRATION_RULE_REPORT,
				params: { migrationRuleId: ruleId }
			};
		}
		const impactOrder = {
			upgradeBlocked: 0,
			executionsFail: 1,
			executionsMightFail: 2,
			behaviorChanges: 3,
			capabilityRemoved: 4
		};
		const workflowRuleGroups = computed(() => {
			const sorted = (0, import_orderBy.default)(state.value?.report.workflowResults ?? [], [(issue) => impactOrder[issue.ruleImpact]], ["asc"]);
			return [{
				key: "open",
				rules: sorted.filter(isOpenRule)
			}, {
				key: "resolved",
				collapsible: true,
				description: i18n.baseText("settings.migrationReport.resolvedRules.description"),
				testId: "migration-resolved-rules",
				rules: sorted.filter((issue) => !isOpenRule(issue))
			}].filter((group) => group.rules.length > 0);
		});
		const showResolvedRules = ref(false);
		const sortedInstanceResults = computed(() => {
			if (!state.value?.report.instanceResults) return [];
			return (0, import_orderBy.default)(state.value.report.instanceResults, [(issue) => impactOrder[issue.ruleImpact]], ["asc"]);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), null, {
				default: withCtx(() => [createVNode(unref(SettingsPageHeader_default), {
					title: unref(i18n).baseText("settings.migrationReport"),
					description: unref(i18n).baseText("settings.migrationReport.description", { interpolate: {
						compatibleCount: compatibleWorkflowsCount.value.toLocaleString(),
						totalCount: (unref(state)?.totalWorkflows ?? 0).toLocaleString(),
						version: unref(TARGET_VERSION_DISPLAY)
					} }),
					"docs-url": unref(BREAKING_CHANGES_DOCUMENTATION_URL),
					"docs-label": unref(i18n).baseText("settings.migrationReport.documentationLink"),
					"docs-leading-text": ""
				}, null, 8, [
					"title",
					"description",
					"docs-url",
					"docs-label"
				]), createBaseVNode("div", null, [
					!unref(canManageReport) ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "p",
						size: "small",
						color: "text-light",
						class: "mb-s",
						"data-test-id": "migration-report-scope-note"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.scopeNote")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					unref(state) ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(unref($style).Progress)
					}, [createBaseVNode("div", {
						class: normalizeClass(unref($style).ProgressTrack),
						role: "progressbar",
						"aria-valuenow": compatiblePercentage.value,
						"aria-valuemin": "0",
						"aria-valuemax": "100",
						"aria-label": progressLabel.value,
						"data-test-id": "migration-report-progress"
					}, [createBaseVNode("div", {
						class: normalizeClass(unref($style).ProgressFill),
						style: normalizeStyle({ width: `${compatiblePercentage.value}%` })
					}, null, 6)], 10, _hoisted_1), createVNode(unref(N8nText_default), {
						size: "medium",
						color: "text-base",
						class: normalizeClass(unref($style).NoLineBreak)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(progressLabel.value), 1)]),
						_: 1
					}, 8, ["class"])], 2)) : createCommentVNode("", true),
					createBaseVNode("div", { class: normalizeClass(unref($style).ActionBar) }, [createVNode(unref(Tabs_default), {
						modelValue: currentTab.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => currentTab.value = $event),
						options: tabs.value,
						class: normalizeClass(unref($style).Tabs),
						style: {
							"--n8n-tabs--height": "var(--height--lg)",
							"--n8n-tabs--tab--gap": "var(--spacing--3xs)"
						}
					}, {
						trailing: withCtx(({ option }) => [option.value === "workflow-issues" && openWorkflowRulesCount.value > 0 ? (openBlock(), createBlock(unref(N8nCount_default), {
							key: 0,
							count: openWorkflowRulesCount.value
						}, null, 8, ["count"])) : option.value === "instance-issues" && unref(state)?.report.instanceResults.length ? (openBlock(), createBlock(unref(N8nCount_default), {
							key: 1,
							count: unref(state).report.instanceResults.length
						}, null, 8, ["count"])) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"modelValue",
						"options",
						"class"
					]), createBaseVNode("div", { class: normalizeClass(unref($style).RefreshGroup) }, [
						unref(state)?.report.generatedAt ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-light",
							class: normalizeClass(unref($style).NoLineBreak),
							"data-test-id": "migration-report-last-updated"
						}, {
							default: withCtx(() => [createVNode(unref(I18nT), {
								keypath: "settings.migrationReport.lastUpdated",
								tag: "span",
								scope: "global"
							}, {
								time: withCtx(() => [createVNode(TimeAgo_default, { date: unref(state).report.generatedAt.toString() }, null, 8, ["date"])]),
								_: 1
							})]),
							_: 1
						}, 8, ["class"])) : unref(state) ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							class: normalizeClass(unref($style).NoLineBreak),
							"data-test-id": "migration-report-last-updated"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.neverUpdated")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						createVNode(unref(N8nButton_default), {
							variant: "outline",
							label: unref(i18n).baseText("settings.migrationReport.exportButton"),
							icon: "download",
							loading: isExporting.value,
							disabled: unref(isLoading) || isExporting.value || !unref(state),
							"data-test-id": "migration-report-export",
							onClick: exportReport$1
						}, null, 8, [
							"label",
							"loading",
							"disabled"
						]),
						unref(canManageReport) ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 2,
							variant: "outline",
							label: unref(i18n).baseText("settings.migrationReport.refreshButton"),
							icon: "refresh-cw",
							loading: unref(isLoading),
							disabled: unref(isLoading),
							onClick: refreshReport$1
						}, null, 8, [
							"label",
							"loading",
							"disabled"
						])) : createCommentVNode("", true)
					], 2)], 2),
					unref(isLoading) ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: normalizeClass(unref($style).LoadingContainer)
					}, [createVNode(unref(SettingsRowGroup_default), null, {
						default: withCtx(() => [(openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
							return createVNode(unref(SettingsRow_default), { key: i }, {
								info: withCtx(() => [createVNode(unref(N8nLoading_default), {
									variant: "p",
									rows: 3,
									class: normalizeClass(unref($style).PLoading)
								}, null, 8, ["class"])]),
								action: withCtx(() => [createVNode(unref(N8nLoading_default), { variant: "button" })]),
								_: 1
							});
						}), 64))]),
						_: 1
					}), isSlowLoading.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(unref($style).SlowLoadingOverlay),
						role: "status",
						"data-test-id": "migration-report-slow-loading"
					}, [createVNode(unref(N8nText_default), {
						tag: "p",
						size: "medium",
						color: "text-dark",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.slowLoading.title")), 1)]),
						_: 1
					}), createVNode(unref(N8nText_default), {
						tag: "p",
						size: "small",
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.slowLoading.description")), 1)]),
						_: 1
					})], 2)) : createCommentVNode("", true)], 2)) : currentTab.value === "workflow-issues" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [unref(state) && openWorkflowRulesCount.value === 0 ? (openBlock(), createBlock(EmptyTab_default, { key: 0 }, {
						title: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.emptyWorkflowIssues.title")), 1)]),
						description: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.emptyWorkflowIssues.description", { interpolate: { version: unref(TARGET_VERSION_DISPLAY) } })), 1)]),
						_: 1
					})) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(workflowRuleGroups.value, (group) => {
						return openBlock(), createBlock(unref(CollapsibleRoot_default), {
							key: group.key,
							"as-child": "",
							open: !group.collapsible || showResolvedRules.value,
							"onUpdate:open": _cache[1] || (_cache[1] = ($event) => showResolvedRules.value = $event)
						}, {
							default: withCtx(() => [createVNode(unref(SettingsSection_default), { "data-test-id": group.testId }, createSlots({
								default: withCtx(() => [createVNode(unref(AnimatedCollapsibleContent_default), null, {
									default: withCtx(() => [createVNode(unref(SettingsRowGroup_default), null, {
										default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(group.rules, (issue) => {
											return openBlock(), createBlock(unref(SettingsRow_default), { key: issue.ruleId }, {
												info: withCtx(() => [
													createBaseVNode("div", { class: normalizeClass(unref($style).CardTitleContainer) }, [createVNode(unref(N8nText_default), {
														tag: "h3",
														size: "medium",
														color: "text-dark",
														bold: ""
													}, {
														default: withCtx(() => [createVNode(unref(RouterLink), {
															to: ruleDetailRoute(issue.ruleId),
															class: normalizeClass(unref($style).TitleLink),
															"data-test-id": "migration-rule-title-link"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(issue.ruleTitle), 1)]),
															_: 2
														}, 1032, ["to", "class"])]),
														_: 2
													}, 1024), createVNode(unref(N8nTooltip_default), {
														content: workflowTooltips.value[issue.ruleImpact],
														placement: "top",
														enterable: false
													}, {
														default: withCtx(() => [createVNode(ImpactTag_default, { impact: issue.ruleImpact }, null, 8, ["impact"])]),
														_: 2
													}, 1032, ["content"])], 2),
													createVNode(unref(N8nText_default), {
														tag: "p",
														color: "text-base"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(issue.ruleDescription) + toDisplayString(issue.ruleDescription.endsWith(".") ? "" : ".") + " ", 1), issue.ruleDocumentationUrl ? (openBlock(), createBlock(unref(N8nExternalLink_default), {
															key: 0,
															inline: "",
															size: "small",
															href: issue.ruleDocumentationUrl
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.documentation")), 1)]),
															_: 1
														}, 8, ["href"])) : createCommentVNode("", true)]),
														_: 2
													}, 1024),
													createBaseVNode("div", {
														class: normalizeClass(unref($style).FindingCounts),
														"data-test-id": "migration-rule-finding-counts"
													}, [issue.nbAffectedWorkflows > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
														key: 0,
														size: "small",
														color: "text-light",
														class: normalizeClass(unref($style).FindingCount)
													}, {
														default: withCtx(() => [createBaseVNode("span", { class: normalizeClass([unref($style).FindingCountDot, unref($style).open]) }, null, 2), createTextVNode(" " + toDisplayString(unref(i18n).baseText("settings.migrationReport.findingCount.open", { interpolate: { count: issue.nbAffectedWorkflows } })), 1)]),
														_: 2
													}, 1032, ["class"])) : createCommentVNode("", true), issue.nbWontFixWorkflows > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
														key: 1,
														size: "small",
														color: "text-light",
														class: normalizeClass(unref($style).FindingCount)
													}, {
														default: withCtx(() => [createBaseVNode("span", { class: normalizeClass([unref($style).FindingCountDot, unref($style).wontFix]) }, null, 2), createTextVNode(" " + toDisplayString(unref(i18n).baseText("settings.migrationReport.findingCount.wontFix", { interpolate: { count: issue.nbWontFixWorkflows } })), 1)]),
														_: 2
													}, 1032, ["class"])) : createCommentVNode("", true)], 2)
												]),
												action: withCtx(() => [createVNode(unref(N8nLink_default), {
													class: normalizeClass(unref($style).NoLineBreak),
													theme: "text",
													to: ruleDetailRoute(issue.ruleId)
												}, {
													default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(unref($style).NoLineBreak) }, [createTextVNode(toDisplayString(isOpenRule(issue) ? unref(i18n).baseText("settings.migrationReport.workflowsCount", { interpolate: { count: issue.nbAffectedWorkflows } }) : unref(i18n).baseText("settings.migrationReport.resolved")) + " ", 1), createVNode(unref(N8nIcon_default), {
														icon: "chevron-right",
														size: 24
													})], 2)]),
													_: 2
												}, 1032, ["class", "to"])]),
												_: 2
											}, 1024);
										}), 128))]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)]),
								_: 2
							}, [group.collapsible ? {
								name: "title",
								fn: withCtx(() => [createVNode(unref(N8nText_default), {
									tag: "h2",
									size: "medium"
								}, {
									default: withCtx(() => [createVNode(unref(CollapsibleTrigger_default), { "as-child": "" }, {
										default: withCtx(() => [createVNode(unref(N8nButton_default), {
											variant: "ghost",
											size: "small",
											icon: showResolvedRules.value ? "chevron-down" : "chevron-right"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(showResolvedRules.value ? unref(i18n).baseText("settings.migrationReport.resolvedRules.hide") : unref(i18n).baseText("settings.migrationReport.resolvedRules.show", {
												adjustToNumber: group.rules.length,
												interpolate: { count: group.rules.length }
											})), 1)]),
											_: 2
										}, 1032, ["icon"])]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)]),
								key: "0"
							} : void 0, group.description ? {
								name: "description",
								fn: withCtx(() => [createVNode(unref(AnimatedCollapsibleContent_default), null, {
									default: withCtx(() => [createVNode(unref(N8nText_default), {
										size: "small",
										color: "text-base"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(group.description), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)]),
								key: "1"
							} : void 0]), 1032, ["data-test-id"])]),
							_: 2
						}, 1032, ["open"]);
					}), 128))], 64)) : currentTab.value === "instance-issues" ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [unref(state)?.report.instanceResults.length === 0 ? (openBlock(), createBlock(EmptyTab_default, { key: 0 }, {
						title: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.emptyInstanceIssues.title")), 1)]),
						description: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.emptyInstanceIssues.description", { interpolate: { version: unref(TARGET_VERSION_DISPLAY) } })), 1)]),
						_: 1
					})) : (openBlock(), createBlock(unref(SettingsRowGroup_default), { key: 1 }, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(sortedInstanceResults.value, (issue) => {
							return openBlock(), createBlock(unref(SettingsRow_default), { key: issue.ruleId }, {
								info: withCtx(() => [createBaseVNode("div", { class: normalizeClass(unref($style).CardTitleContainer) }, [createVNode(unref(N8nText_default), { tag: "h3" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(issue.ruleTitle), 1)]),
									_: 2
								}, 1024), createVNode(unref(N8nTooltip_default), {
									content: instanceTooltips.value[issue.ruleImpact],
									placement: "top",
									enterable: false
								}, {
									default: withCtx(() => [createVNode(ImpactTag_default, { impact: issue.ruleImpact }, null, 8, ["impact"])]),
									_: 2
								}, 1032, ["content"])], 2), createVNode(unref(N8nText_default), {
									tag: "p",
									color: "text-base"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(issue.ruleDescription) + toDisplayString(issue.ruleDescription.endsWith(".") ? "" : ".") + " ", 1), issue.ruleDocumentationUrl ? (openBlock(), createBlock(unref(N8nExternalLink_default), {
										key: 0,
										inline: "",
										size: "small",
										href: issue.ruleDocumentationUrl
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.migrationReport.documentation")), 1)]),
										_: 1
									}, 8, ["href"])) : createCommentVNode("", true)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024);
						}), 128))]),
						_: 1
					}))], 64)) : createCommentVNode("", true)
				])]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	CardTitleContainer: "_CardTitleContainer_6ktl8_2",
	NoLineBreak: "_NoLineBreak_6ktl8_9",
	Progress: "_Progress_6ktl8_16",
	ProgressTrack: "_ProgressTrack_6ktl8_23",
	ProgressFill: "_ProgressFill_6ktl8_31",
	ActionBar: "_ActionBar_6ktl8_37",
	Tabs: "_Tabs_6ktl8_47",
	RefreshGroup: "_RefreshGroup_6ktl8_52",
	LoadingContainer: "_LoadingContainer_6ktl8_59",
	SlowLoadingOverlay: "_SlowLoadingOverlay_6ktl8_63",
	PLoading: "_PLoading_6ktl8_75",
	TitleLink: "_TitleLink_6ktl8_81",
	FindingCounts: "_FindingCounts_6ktl8_90",
	FindingCount: "_FindingCount_6ktl8_90",
	FindingCountDot: "_FindingCountDot_6ktl8_102",
	open: "_open_6ktl8_107",
	wontFix: "_wontFix_6ktl8_111"
} }]]);
export { MigrationRules_default as default };
