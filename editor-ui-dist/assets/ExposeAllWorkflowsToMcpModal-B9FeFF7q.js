import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Lf as ref, Nd as computed, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, if as onMounted, kf as init_reactivity_esm_bundler, sf as openBlock, tf as onBeforeUnmount, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, FI as useI18n, FT as useSettingsStore, GN as DialogBody_default, Hn as useMcp, Ht as EXPOSE_ALL_WORKFLOWS_TO_MCP_MODAL_KEY, MF as createEventBus, TT as useToast, Un as useMCPStore, WN as DialogFooter_default, Yv as useUIStore, p as useExposeAllWorkflowsToMcpStore, qN as Dialog_default, xI as N8nText_default } from "./app-l3tm443v.js";
// src/experiments/exposeAllWorkflowsToMcp/components/ExposeAllWorkflowsToMcpModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
// src/experiments/exposeAllWorkflowsToMcp/components/ExposeAllWorkflowsToMcpModal.vue
var ExposeAllWorkflowsToMcpModal_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ExposeAllWorkflowsToMcpModal",
	props: { data: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const toast = useToast();
		const mcp = useMcp();
		const mcpStore = useMCPStore();
		const settingsStore = useSettingsStore();
		const experimentStore = useExposeAllWorkflowsToMcpStore();
		const uiStore = useUIStore();
		const modalBus = createEventBus();
		const modalOpen = computed(() => uiStore.modalsById[EXPOSE_ALL_WORKFLOWS_TO_MCP_MODAL_KEY]?.open === true);
		const isSaving = ref(false);
		const closedByAction = ref(false);
		const includesAgents = computed(() => settingsStore.isAgentsEnabled);
		const modalCopy = computed(() => includesAgents.value ? {
			title: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.withAgents.title"),
			description: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.withAgents.description"),
			confirm: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.withAgents.confirm")
		} : {
			title: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.title"),
			description: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.description"),
			confirm: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.confirm")
		});
		function successToast(workflowCount, agentCount) {
			if (!includesAgents.value) return {
				title: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.success.title"),
				message: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.success.message", {
					adjustToNumber: workflowCount,
					interpolate: { count: String(workflowCount) }
				})
			};
			return {
				title: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.withAgents.success.title"),
				message: i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.withAgents.success.message", { interpolate: {
					workflows: i18n.baseText("settings.mcp.workflowsExposed.count", {
						adjustToNumber: workflowCount,
						interpolate: { count: String(workflowCount) }
					}),
					agents: i18n.baseText("settings.mcp.agentsExposed.count", {
						adjustToNumber: agentCount,
						interpolate: { count: String(agentCount) }
					})
				} })
			};
		}
		async function closeDialog() {
			uiStore.closeModal(EXPOSE_ALL_WORKFLOWS_TO_MCP_MODAL_KEY);
			modalBus.emit("closed");
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		async function onExposeAll() {
			isSaving.value = true;
			try {
				const [workflowsResponse, agentsResponse] = await Promise.all([mcpStore.toggleWorkflowsMcpAccess({ allWorkflows: true }, true), includesAgents.value ? mcpStore.toggleAgentsMcpAccess({ allAgents: true }, true) : Promise.resolve(void 0)]);
				await mcpStore.setAutoExposeNewWorkflows(true);
				mcp.trackAutoExposeToggled({
					enabled: true,
					source: "expose_all"
				});
				closedByAction.value = true;
				experimentStore.trackConfirmed();
				toast.showMessage({
					type: "success",
					...successToast(workflowsResponse.updatedCount, agentsResponse?.updatedCount ?? 0)
				});
				await props.data.onExposed?.();
				await closeDialog();
			} catch (error) {
				toast.showError(error, i18n.baseText("experiments.exposeAllWorkflowsToMcp.modal.error.title"));
			} finally {
				isSaving.value = false;
			}
		}
		function onNotNow() {
			closedByAction.value = true;
			experimentStore.trackDeclined();
			closeDialog();
		}
		function onModalClosed() {
			if (!closedByAction.value) experimentStore.trackDismissed();
		}
		onMounted(() => {
			modalBus.on("closed", onModalClosed);
		});
		onBeforeUnmount(() => {
			modalBus.off("closed", onModalClosed);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: modalCopy.value.title,
				"close-on-overlay-click": false,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						color: "text-base",
						"data-test-id": "expose-all-workflows-mcp-description"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(modalCopy.value.description), 1)]),
						_: 1
					})]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						label: unref(i18n).baseText("experiments.exposeAllWorkflowsToMcp.modal.notNow"),
						disabled: isSaving.value,
						"data-test-id": "expose-all-workflows-mcp-not-now-button",
						onClick: onNotNow
					}, null, 8, ["label", "disabled"]), createVNode(unref(N8nButton_default), {
						variant: "solid",
						size: "small",
						label: modalCopy.value.confirm,
						loading: isSaving.value,
						"data-test-id": "expose-all-workflows-mcp-confirm-button",
						onClick: onExposeAll
					}, null, 8, ["label", "loading"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
});
export { ExposeAllWorkflowsToMcpModal_default as default };
