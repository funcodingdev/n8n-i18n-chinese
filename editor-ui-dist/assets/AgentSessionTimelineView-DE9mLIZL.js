import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Qf as init_reactivity_esm_bundler, Uo as useRoute, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, jf as provide, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, rp as onScopeDispose, uf as createVNode } from "./vendor-DVQduz7e.js";
import { Bs as getAgent, CD as useToast, Fi as useAgentPermissions, MD as useSettingsStore, ND as useRootStore, Si as useClipboard, Sy as PROJECT_AGENTS, Wi as useThreadTitle, _y as AGENT_BUILDER_VIEW, by as AGENT_SESSION_DETAIL_VIEW, fz as _plugin_vue_export_helper_default, iz as truncate, ji as n8nChatOriginLabelKey, nt as useAgentsModelComparisonFlag, rm as useInstanceAiReady, uy as PENDING_ASSISTANT_HANDOFF_STATE, xz as useI18n, yy as AGENT_SESSIONS_LIST_VIEW } from "./app-f9PnIkQ4.js";
import { t as useAgentSessionStop } from "./useAgentSessionStop-plhbhvV6.js";
import { t as useAgentConfirmationModal } from "./useAgentConfirmationModal-ahxdcqUU.js";
import { t as useAgentProjectBreadcrumb } from "./useAgentProjectBreadcrumb-CzHmITQK.js";
import { O as useAgentSessionsStore, _ as threadTokenBreakdownOf, k as defaultAgentSessionFilters, s as formatDuration } from "./AgentGoldCaseToggle-C0xcWAhD.js";
import { t as useAgentGoldCasesStore } from "./agentGoldCases.store-C02xglpf.js";
import { s as SESSION_TIMELINE_FIX_ERRORS_KEY } from "./tool-output-files-4upYRc8n.js";
import { t as useAgentSessionLangSmithExport } from "./useAgentSessionLangSmithExport-CYguDLvm.js";
import { t as useAgentSessionUsage } from "./useAgentSessionUsage-MCTGG5LK.js";
import { s as useAgentExecutionUpdates, u as increasedBudgetConfig } from "./ToolApprovalCard-BEHMUeT7.js";
import { t as useAgentThreadTitleUpdates } from "./useAgentThreadTitleUpdates-DhhJ2d_P.js";
import { i as formatSessionDateTime, n as useBackOrFallback, r as AgentSessionTimelineHeader_default, t as AgentSessionTimelinePanel_default } from "./AgentSessionTimelinePanel-BElQ9mSP.js";
import { t as useAgentFolderBreadcrumb } from "./useAgentFolderBreadcrumb-BhC_B2tB.js";
import { t as useAgentConfig } from "./useAgentConfig-CEBSYBOd.js";
// src/features/agents/views/AgentSessionTimelineView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentSessionTimelineView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentSessionTimelineView",
	setup(__props) {
		const i18n = useI18n();
		const threadTitleOf = useThreadTitle();
		const route = useRoute();
		const router = useRouter();
		const sessionsStore = useAgentSessionsStore();
		const { isEnabled: isLangSmithExportEnabled, isExporting, sendSession } = useAgentSessionLangSmithExport();
		const { config: localConfig, fetchConfig, updateConfig } = useAgentConfig();
		const projectId = computed(() => route.params.projectId);
		const agentId = computed(() => route.params.agentId);
		const threadId = computed(() => route.params.threadId);
		const clipboard = useClipboard();
		const toast = useToast();
		const { canUpdate, canUpdate: canDeleteSession } = useAgentPermissions(projectId);
		const { openAgentConfirmationModal } = useAgentConfirmationModal();
		const isDeletingSession = ref(false);
		let isDisposed = false;
		onScopeDispose(() => {
			isDisposed = true;
		});
		async function copySessionLink() {
			if (!hasLoadedThread.value) return;
			try {
				const { href } = router.resolve({
					name: AGENT_SESSION_DETAIL_VIEW,
					params: {
						projectId: projectId.value,
						agentId: agentId.value,
						threadId: threadId.value
					}
				});
				await clipboard.copy(new URL(href, window.location.origin).href);
				toast.showMessage({
					title: i18n.baseText("agents.builder.preview.more.linkCopied"),
					type: "success"
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("agents.builder.preview.more.copyLinkError"));
			}
		}
		async function deleteSession() {
			if (!hasLoadedThread.value || !canDeleteSession.value || isDeletingSession.value) return;
			const target = {
				projectId: projectId.value,
				agentId: agentId.value,
				threadId: threadId.value
			};
			const isCurrentSession = () => !isDisposed && projectId.value === target.projectId && agentId.value === target.agentId && threadId.value === target.threadId;
			isDeletingSession.value = true;
			try {
				if (await openAgentConfirmationModal({
					title: i18n.baseText("agentSessions.deleteConfirm.headline"),
					description: i18n.baseText("agentSessions.deleteConfirm.message"),
					confirmButtonText: i18n.baseText("agentSessions.deleteConfirm.confirmButtonText"),
					cancelButtonText: i18n.baseText("generic.cancel")
				}) !== "confirm" || !isCurrentSession() || !canDeleteSession.value) return;
				await sessionsStore.deleteThread(target.projectId, target.agentId, target.threadId);
				toast.showMessage({
					title: i18n.baseText("agentSessions.showMessage.deleted"),
					type: "success"
				});
				if (isCurrentSession()) await router.push({
					name: AGENT_SESSIONS_LIST_VIEW,
					params: {
						projectId: target.projectId,
						agentId: target.agentId
					}
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.showError.delete"));
			} finally {
				isDeletingSession.value = false;
			}
		}
		const thread = ref(null);
		const executions = ref([]);
		const triggerSource = computed(() => {
			if (executions.value.length === 0) return null;
			return executions.value[0].source ?? "chat";
		});
		const triggerIcon = computed(() => {
			const source = triggerSource.value;
			if (!source) return "bolt-filled";
			switch (source) {
				case "slack": return "slack";
				case "instance-ai": return "sparkles";
				case "n8n_chat_production": return "message-square";
				case "webhook":
				case "public_api": return "plug";
				case "mcp_server": return "mcp";
				default: return "bolt-filled";
			}
		});
		const triggerLabel = computed(() => {
			const source = triggerSource.value;
			if (!source) return "";
			if (source === "chat" || source === "n8n_chat") return i18n.baseText("agentSessions.origin.preview");
			if (source === "instance-ai") return i18n.baseText("agentSessions.origin.instanceAi");
			if (source === "n8n_chat_production") return i18n.baseText(n8nChatOriginLabelKey());
			if (source === "webhook") return i18n.baseText("agentSessions.origin.webhook");
			if (source === "public_api") return i18n.baseText("agentSessions.origin.publicApi");
			if (source === "mcp_server") return i18n.baseText("agentSessions.origin.mcpServer");
			return source.charAt(0).toUpperCase() + source.slice(1);
		});
		const sessionTitle = computed(() => {
			if (!thread.value) return "";
			return truncate(threadTitleOf(thread.value), 64);
		});
		const { projectName, projectIcon } = useAgentProjectBreadcrumb(projectId);
		const projectRoute = computed(() => ({
			name: PROJECT_AGENTS,
			params: { projectId: projectId.value }
		}));
		const agentRoute = computed(() => ({
			name: AGENT_BUILDER_VIEW,
			params: {
				projectId: projectId.value,
				agentId: agentId.value
			}
		}));
		const parentFolderId = ref(null);
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const folderBreadcrumbs = useAgentFolderBreadcrumb(projectId, parentFolderId);
		watch([
			projectId,
			agentId,
			() => settingsStore.isFoldersFeatureEnabled
		], async ([project, agent, foldersEnabled], _, onCleanup) => {
			let current = true;
			onCleanup(() => {
				current = false;
			});
			parentFolderId.value = null;
			if (!foldersEnabled) return;
			try {
				const resource = await getAgent(rootStore.restApiContext, project, agent);
				if (current) parentFolderId.value = resource.parentFolderId ?? null;
			} catch {}
		}, { immediate: true });
		const breadcrumbItems = computed(() => [
			{
				id: projectId.value,
				label: projectName.value ?? i18n.baseText("agents.builder.header.projectFallback"),
				href: router.resolve(projectRoute.value).href
			},
			...folderBreadcrumbs.value,
			{
				id: agentId.value,
				label: thread.value?.agentName ?? "…",
				href: router.resolve(agentRoute.value).href
			}
		]);
		const sessionOptions = computed(() => {
			const sessions = sessionsStore.threads;
			if (sessions.length === 0) return [{
				id: "__empty__",
				label: i18n.baseText("agentSessions.empty"),
				disabled: true
			}];
			return sessions.map((session) => ({
				id: session.id,
				label: truncate(threadTitleOf(session), 64),
				class: session.id === threadId.value ? "session-dropdown-item-active" : void 0,
				data: {
					date: formatSessionDateTime(session.updatedAt),
					active: session.id === threadId.value
				}
			}));
		});
		const { usage: sessionUsage, duration, onExecutionUpdated } = useAgentSessionUsage(() => thread.value ? {
			thread: thread.value,
			executions: executions.value
		} : null, () => ({}));
		useAgentExecutionUpdates({
			projectId,
			agentId,
			threadId
		}, () => {}, onExecutionUpdated);
		useAgentThreadTitleUpdates((update) => {
			const current = thread.value;
			if (!current || current.id !== update.threadId || current.projectId !== update.projectId || current.agentId !== update.agentId) return;
			thread.value = {
				...current,
				title: update.title,
				emoji: update.emoji ?? current.emoji
			};
		});
		const totalTokens = computed(() => sessionUsage.value.totalTokens);
		const hasLoadedThread = computed(() => thread.value?.id === threadId.value);
		const { canStop, stoppingSessionIds, stop: stopSession } = useAgentSessionStop(projectId, agentId);
		const canStopSession = computed(() => hasLoadedThread.value && canStop.value && executions.value.some(({ status }) => status === "running"));
		function onStopSession() {
			if (canStopSession.value) stopSession(threadId.value);
		}
		const goldCasesStore = useAgentGoldCasesStore();
		const isComparisonFlagEnabled = useAgentsModelComparisonFlag();
		const showGoldCase = computed(() => isComparisonFlagEnabled.value && canUpdate.value && hasLoadedThread.value && executions.value.at(-1)?.status !== "error");
		const goldCaseState = computed(() => showGoldCase.value ? goldCasesStore.stateFor(threadId.value) : void 0);
		watch([
			projectId,
			agentId,
			() => isComparisonFlagEnabled.value && canUpdate.value
		], async ([targetProjectId, targetAgentId, enabled]) => {
			if (!enabled || !targetProjectId || !targetAgentId) return;
			try {
				await goldCasesStore.load(targetProjectId, targetAgentId);
			} catch (error) {
				if (!isDisposed) toast.showError(error, i18n.baseText("agentSessions.goldCase.loadError.title"));
			}
		}, { immediate: true });
		async function onToggleGoldCase() {
			if (!showGoldCase.value) return;
			const next = goldCasesStore.stateFor(threadId.value) === "gold" ? "rejected" : "gold";
			try {
				await goldCasesStore.setState(projectId.value, agentId.value, threadId.value, next);
			} catch (error) {
				if (!isDisposed) toast.showError(error, i18n.baseText("agentSessions.goldCase.error.title"));
			}
		}
		const instanceAiReady = useInstanceAiReady();
		function fixSessionErrorsWithAssistant() {
			router.push({
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value
				},
				state: { [PENDING_ASSISTANT_HANDOFF_STATE]: {
					threadId: threadId.value,
					text: i18n.baseText("agentSessions.timeline.fixErrorsPrompt", { interpolate: { sessionId: threadId.value } })
				} }
			});
		}
		provide(SESSION_TIMELINE_FIX_ERRORS_KEY, {
			isAvailable: computed(() => hasLoadedThread.value && canUpdate.value && instanceAiReady.value),
			fixErrors: fixSessionErrorsWithAssistant
		});
		const totalCost = computed(() => sessionUsage.value.cost);
		const durationLabel = computed(() => formatDuration(duration.value));
		const sessionMetadata = computed(() => ({
			trigger: {
				source: triggerSource.value,
				icon: triggerIcon.value,
				label: triggerLabel.value
			},
			totalTokens: totalTokens.value,
			usage: threadTokenBreakdownOf(executions.value),
			totalCost: totalCost.value,
			durationLabel: durationLabel.value
		}));
		function onPanelLoaded(detail) {
			thread.value = detail?.thread ?? null;
			executions.value = detail?.executions ?? [];
		}
		watch([projectId, agentId], async ([nextProjectId, nextAgentId]) => {
			await Promise.all([fetchConfig(nextProjectId, nextAgentId), sessionsStore.fetchThreads(nextProjectId, nextAgentId, { filters: defaultAgentSessionFilters() })]);
		}, { immediate: true });
		const closeTimeline = useBackOrFallback(() => ({
			name: AGENT_SESSIONS_LIST_VIEW,
			params: {
				projectId: projectId.value,
				agentId: agentId.value
			}
		}));
		function onBreadcrumbSelect(item) {
			if (item.id === projectId.value) router.push(projectRoute.value);
			else if (item.id === agentId.value) router.push(agentRoute.value);
			else router.push({
				name: PROJECT_AGENTS,
				params: { projectId: projectId.value },
				query: { folderId: item.id }
			});
		}
		function onSessionSelect(nextThreadId) {
			if (nextThreadId === "__empty__" || nextThreadId === threadId.value) return;
			router.push({
				name: AGENT_SESSION_DETAIL_VIEW,
				params: {
					projectId: projectId.value,
					agentId: agentId.value,
					threadId: nextThreadId
				}
			});
		}
		/**
		* Raises a budget cap from the timeline's budget notice. Only a persisted cap
		* counts: a stale or failed save would stop the next run against the old cap.
		*/
		async function onIncreaseBudget(payload) {
			const current = localConfig.value;
			if (!canUpdate.value || !current) return false;
			const update = increasedBudgetConfig(current, payload.field, payload.amount);
			if (!update) return false;
			try {
				const result = await updateConfig(projectId.value, agentId.value, {
					...current,
					...update
				});
				if (result.stale) return false;
				localConfig.value = result.config;
				return true;
			} catch (error) {
				toast.showError(error, i18n.baseText("agentSessions.showError.budget"));
				return false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.view) }, [createVNode(AgentSessionTimelineHeader_default, {
				"breadcrumb-items": breadcrumbItems.value,
				"project-icon": unref(projectIcon),
				"session-title": sessionTitle.value,
				"session-options": sessionOptions.value,
				"show-langsmith-export": unref(isLangSmithExportEnabled) && hasLoadedThread.value,
				"langsmith-export-loading": unref(isExporting),
				metadata: hasLoadedThread.value ? sessionMetadata.value : void 0,
				"has-session": hasLoadedThread.value,
				"can-delete-session": unref(canDeleteSession),
				"is-deleting-session": isDeletingSession.value,
				"show-stop": canStopSession.value,
				"stop-loading": unref(stoppingSessionIds).has(threadId.value),
				"gold-case-state": goldCaseState.value,
				onCopyLink: copySessionLink,
				onDeleteSession: deleteSession,
				onBreadcrumbSelect,
				onSessionSelect,
				onLangsmithExport: _cache[0] || (_cache[0] = ($event) => unref(sendSession)({
					projectId: projectId.value,
					agentId: agentId.value,
					threadId: threadId.value
				})),
				onStop: onStopSession,
				onGoldCaseToggle: onToggleGoldCase,
				onClose: unref(closeTimeline)
			}, null, 8, [
				"breadcrumb-items",
				"project-icon",
				"session-title",
				"session-options",
				"show-langsmith-export",
				"langsmith-export-loading",
				"metadata",
				"has-session",
				"can-delete-session",
				"is-deleting-session",
				"show-stop",
				"stop-loading",
				"gold-case-state",
				"onClose"
			]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(AgentSessionTimelinePanel_default, {
				"project-id": projectId.value,
				"agent-id": agentId.value,
				"thread-id": threadId.value,
				"increase-budget": unref(canUpdate) ? onIncreaseBudget : void 0,
				"agent-name": thread.value?.agentName,
				personalisation: unref(localConfig)?.personalisation,
				tools: unref(localConfig)?.tools,
				onLoaded: onPanelLoaded
			}, null, 8, [
				"project-id",
				"agent-id",
				"thread-id",
				"increase-budget",
				"agent-name",
				"personalisation",
				"tools"
			])], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	view: "_view_1afvf_1",
	content: "_content_1afvf_8"
} }]]);
export { AgentSessionTimelineView_default as default };
