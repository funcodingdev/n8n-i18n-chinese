import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, jf as provide, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, Co as ASSISTANT_AGENT_ID, ND as useRootStore, Si as useClipboard, Ui as formatThreadTitle, fd as INSTANCE_AI_THREAD_SESSION_VIEW, fz as _plugin_vue_export_helper_default, iz as truncate, lz as N8nButton_default, pd as INSTANCE_AI_THREAD_VIEW, qi as useAssistantAgentThreadsStore, qm as useDocumentTitle, sz as N8nText_default, uz as N8nSpinner_default, vc as getSystemAgentThread, xz as useI18n } from "./app-f9PnIkQ4.js";
import { i as formatSessionDateTime, n as useBackOrFallback, r as AgentSessionTimelineHeader_default, t as AgentSessionTimelinePanel_default } from "./AgentSessionTimelinePanel-BElQ9mSP.js";
import { c as SESSION_TIMELINE_SHOW_COST_KEY } from "./tool-output-files-4upYRc8n.js";
import { s as useAgentExecutionUpdates } from "./ToolApprovalCard-BEHMUeT7.js";
import { t as useAgentSessionUsage } from "./useAgentSessionUsage-MCTGG5LK.js";
import { _ as threadTokenBreakdownOf, s as formatDuration } from "./AgentGoldCaseToggle-C0xcWAhD.js";
import { t as useAssistantCreditsStore } from "./assistantCredits.store-DUHbRa8j.js";
// src/features/ai/instanceAi/assistantAgent/AssistantAgentSessionView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantAgentSessionView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantAgentSessionView",
	props: { threadId: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const rootStore = useRootStore();
		const toast = useToast();
		const clipboard = useClipboard();
		const threadsStore = useAssistantAgentThreadsStore();
		const creditsStore = useAssistantCreditsStore();
		const ASSISTANT_ICON = {
			type: "icon",
			value: "sparkles"
		};
		const summary = ref();
		const lookupFailed = ref(false);
		async function lookUpThread(threadId) {
			lookupFailed.value = false;
			const known = threadsStore.threadsById.get(threadId);
			if (known) {
				summary.value = known;
				return;
			}
			summary.value = void 0;
			try {
				const thread = await getSystemAgentThread(rootStore.restApiContext, ASSISTANT_AGENT_ID, threadId);
				threadsStore.addOpenedThread(thread);
				if (threadId === props.threadId) summary.value = thread;
			} catch {
				if (threadId === props.threadId) lookupFailed.value = true;
			}
		}
		watch(() => props.threadId, lookUpThread, { immediate: true });
		const projectId = computed(() => summary.value?.projectId ?? "");
		const agentId = computed(() => ASSISTANT_AGENT_ID);
		const threadId = computed(() => props.threadId);
		const thread = ref(null);
		const executions = ref([]);
		const hasLoadedThread = computed(() => thread.value?.id === props.threadId);
		function onPanelLoaded(detail) {
			thread.value = detail?.thread ?? null;
			executions.value = detail?.executions ?? [];
		}
		const { usage: sessionUsage, duration, onExecutionUpdated } = useAgentSessionUsage(() => thread.value ? {
			thread: thread.value,
			executions: executions.value
		} : null, () => ({}));
		useAgentExecutionUpdates({
			projectId,
			agentId,
			threadId
		}, () => {}, onExecutionUpdated);
		const creditsLoadedFor = ref(null);
		watch(() => props.threadId, async (threadId) => {
			if (await threadsStore.loadThreadCredits(threadId)) creditsLoadedFor.value = threadId;
		}, { immediate: true });
		/**
		* Assistant credits pay for the turns when the instance uses them: the thread has a
		* credit total, or the quota is limited. With its own model key, the instance has an
		* unlimited quota and no thread total, so the header shows the cost in dollars.
		* Until the quota loads, the unit is unknown and the header shows neither.
		*/
		const costUnit = computed(() => {
			if (threadsStore.threadCreditsUsed(props.threadId) !== void 0) return "credits";
			const quota = creditsStore.creditsQuota;
			if (quota === void 0) return void 0;
			return quota === -1 ? "dollars" : "credits";
		});
		/**
		* A thread without a credit total spent no credits, but only once the load has
		* succeeded. Until then, and after a failed load, the header shows no total.
		*/
		const totalCredits = computed(() => {
			const used = threadsStore.threadCreditsUsed(props.threadId);
			if (used !== void 0) return used;
			return costUnit.value === "credits" && creditsLoadedFor.value === props.threadId ? 0 : void 0;
		});
		provide(SESSION_TIMELINE_SHOW_COST_KEY, () => costUnit.value === "dollars");
		const sessionMetadata = computed(() => ({
			trigger: {
				source: executions.value[0]?.source ?? null,
				icon: "sparkles",
				label: i18n.baseText("agentSessions.origin.instanceAi")
			},
			totalTokens: sessionUsage.value.totalTokens,
			usage: threadTokenBreakdownOf(executions.value),
			totalCost: costUnit.value === "dollars" ? sessionUsage.value.cost : null,
			totalCredits: totalCredits.value,
			durationLabel: formatDuration(duration.value)
		}));
		const threadRoute = computed(() => ({
			name: INSTANCE_AI_THREAD_VIEW,
			params: { threadId: props.threadId }
		}));
		const breadcrumbItems = computed(() => [{
			id: ASSISTANT_AGENT_ID,
			label: i18n.baseText("instanceAi.view.title"),
			href: router.resolve(threadRoute.value).href
		}]);
		const threadTitle = computed(() => {
			const known = threadsStore.threadsById.get(props.threadId) ?? summary.value;
			return known ? formatThreadTitle(known, "") || void 0 : void 0;
		});
		const documentTitle = useDocumentTitle();
		watch(threadTitle, (title) => documentTitle.set(title ?? i18n.baseText("instanceAi.view.title")), { immediate: true });
		const sessionTitle = computed(() => truncate(threadTitle.value ?? i18n.baseText("agents.builder.chat.newChat.label"), 64));
		const sessionOptions = computed(() => threadsStore.knownThreads.map((known) => ({
			id: known.id,
			label: truncate(formatThreadTitle(known, i18n.baseText("agents.builder.chat.newChat.label")), 64),
			class: known.id === props.threadId ? "session-dropdown-item-active" : void 0,
			data: {
				date: formatSessionDateTime(known.updatedAt),
				active: known.id === props.threadId
			}
		})));
		function onSessionSelect(nextThreadId) {
			if (nextThreadId === props.threadId) return;
			router.push({
				name: INSTANCE_AI_THREAD_SESSION_VIEW,
				params: { threadId: nextThreadId }
			});
		}
		async function copySessionLink() {
			try {
				const { href } = router.resolve({
					name: INSTANCE_AI_THREAD_SESSION_VIEW,
					params: { threadId: props.threadId }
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
		const closeTimeline = useBackOrFallback(threadRoute);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.view),
				"data-test-id": "assistant-agent-session-view"
			}, [createVNode(AgentSessionTimelineHeader_default, {
				"breadcrumb-items": breadcrumbItems.value,
				"project-icon": ASSISTANT_ICON,
				"session-title": sessionTitle.value,
				"session-options": sessionOptions.value,
				"show-langsmith-export": false,
				"langsmith-export-loading": false,
				metadata: hasLoadedThread.value ? sessionMetadata.value : void 0,
				"has-session": hasLoadedThread.value,
				onCopyLink: copySessionLink,
				onBreadcrumbSelect: _cache[0] || (_cache[0] = ($event) => unref(router).push(threadRoute.value)),
				onSessionSelect,
				onClose: unref(closeTimeline)
			}, null, 8, [
				"breadcrumb-items",
				"session-title",
				"session-options",
				"metadata",
				"has-session",
				"onClose"
			]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [summary.value ? (openBlock(), createBlock(AgentSessionTimelinePanel_default, {
				key: 0,
				"project-id": summary.value.projectId,
				"agent-id": unref(ASSISTANT_AGENT_ID),
				"thread-id": props.threadId,
				"agent-name": thread.value?.agentName,
				channel: "system",
				onLoaded: onPanelLoaded
			}, null, 8, [
				"project-id",
				"agent-id",
				"thread-id",
				"agent-name"
			])) : lookupFailed.value ? (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.status),
				role: "alert"
			}, [createVNode(unref(N8nText_default), null, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.thread.loadError")), 1)]),
				_: 1
			}), createVNode(unref(N8nButton_default), {
				variant: "outline",
				size: "small",
				onClick: _cache[1] || (_cache[1] = ($event) => lookUpThread(props.threadId))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.retry")), 1)]),
				_: 1
			})], 2)) : (openBlock(), createElementBlock("div", {
				key: 2,
				class: normalizeClass(_ctx.$style.status)
			}, [createVNode(unref(N8nSpinner_default))], 2))], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	view: "_view_l984v_1",
	content: "_content_l984v_10",
	status: "_status_l984v_18"
} }]]);
export { AssistantAgentSessionView_default as default };
