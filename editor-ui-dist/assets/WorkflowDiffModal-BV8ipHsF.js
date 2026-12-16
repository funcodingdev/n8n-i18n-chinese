import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Iu as useAsyncState, Lo as useRoute, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Yd as computed, Zd as createBlock, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, xf as onUnmounted, zd as useCssModule, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { t as WorkflowDiffView_default } from "./WorkflowDiffView-B8tKSyX9.js";
import { Fm as useNodeTypesStore, GE as useRootStore, PE as useToast, SF as Dialog_default, T_ as useSourceControlStore, Ug as useWorkflowsListStore, bF as DialogBody_default, c as telemetry, eb as useUIStore, gR as useI18n, jw as WORKFLOW_DIFF_MODAL_KEY, nR as N8nText_default, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// src/features/workflows/workflowDiff/WorkflowDiffModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var WorkflowDiffModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WorkflowDiffModal",
	props: { data: {} },
	setup(__props) {
		const props = __props;
		const toast = useToast();
		const uiStore = useUIStore();
		const $style = useCssModule();
		const modalOpen = computed(() => uiStore.modalsById[WORKFLOW_DIFF_MODAL_KEY]?.open === true);
		const nodeTypesStore = useNodeTypesStore();
		const sourceControlStore = useSourceControlStore();
		const i18n = useI18n();
		const router = useRouter();
		const route = useRoute();
		const workflowsListStore = useWorkflowsListStore();
		const manualAsyncConfiguration = {
			resetOnExecute: true,
			shallow: false,
			immediate: false
		};
		const isClosed = ref(false);
		const handleBeforeClose = () => {
			if (isClosed.value) return;
			isClosed.value = true;
			if (window.history.length > 1) router.back();
			else {
				const newQuery = { ...route.query };
				delete newQuery.diff;
				delete newQuery.direction;
				router.replace({ query: newQuery });
			}
		};
		function closeDialog() {
			if (uiStore.modalsById["workflowDiff"]?.open !== true) return;
			handleBeforeClose();
			uiStore.closeModal(WORKFLOW_DIFF_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const handleEscapeKey = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				handleBeforeClose();
			}
		};
		const remote = useAsyncState(async () => {
			if (props.data.direction === "push" && props.data.workflowStatus === "created") return {
				workflow: void 0,
				remote: true
			};
			try {
				const { workflowId } = props.data;
				const { content: workflow } = await sourceControlStore.getRemoteWorkflow(workflowId);
				return {
					workflow,
					remote: true
				};
			} catch (error) {
				toast.showError(error, i18n.baseText("generic.error"));
				handleBeforeClose();
				return {
					workflow: void 0,
					remote: true
				};
			}
		}, void 0, manualAsyncConfiguration);
		const local = useAsyncState(async () => {
			try {
				const { workflowId } = props.data;
				return {
					workflow: await workflowsListStore.fetchWorkflow(workflowId),
					remote: false
				};
			} catch (error) {
				toast.showError(error, i18n.baseText("generic.error"));
				handleBeforeClose();
				return {
					workflow: void 0,
					remote: false
				};
			}
		}, void 0, manualAsyncConfiguration);
		const sourceWorkFlow = computed(() => props.data.direction === "push" ? remote : local);
		const targetWorkFlow = computed(() => props.data.direction === "push" ? local : remote);
		const sourceWorkflow = computed(() => sourceWorkFlow.value.state.value?.workflow);
		const targetWorkflow = computed(() => targetWorkFlow.value.state.value?.workflow);
		const isSourceWorkflowNew = computed(() => !sourceWorkflow.value && !!targetWorkflow.value);
		function getWorkflowLabel(isRemote) {
			return isRemote ? i18n.baseText("workflowDiff.remote", { interpolate: { branchName: sourceControlStore.preferences.branchName } }) : i18n.baseText("workflowDiff.local");
		}
		const sourceLabel = computed(() => getWorkflowLabel(sourceWorkFlow.value.state.value?.remote ?? false));
		const targetLabel = computed(() => getWorkflowLabel(targetWorkFlow.value.state.value?.remote ?? false));
		onMounted(async () => {
			props.data.eventBus.on("close", closeDialog);
			document.addEventListener("keydown", handleEscapeKey, true);
			await nodeTypesStore.loadNodeTypesIfNotLoaded();
			remote.execute();
			local.execute();
			telemetry.track("user_clicks_compare_workflows", {
				instance_id: useRootStore().instanceId,
				workflow_id: props.data.workflowId,
				source: "push_pull_modal"
			});
		});
		onUnmounted(() => {
			props.data.eventBus.off("close", closeDialog);
			document.removeEventListener("keydown", handleEscapeKey, true);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "cover",
				"show-close-button": false,
				"close-on-escape": false,
				"aria-label": unref(i18n).baseText("workflowDiff.compare"),
				"container-class": unref($style).workflowDiffModal,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), {
					class: normalizeClass(unref($style).diffBody),
					"data-test-id": "workflowDiff-modal"
				}, {
					default: withCtx(() => [createVNode(WorkflowDiffView_default, {
						"source-workflow": sourceWorkflow.value,
						"target-workflow": targetWorkflow.value,
						"source-label": sourceLabel.value,
						"target-label": targetLabel.value,
						"show-back-button": true,
						source: "push_pull_modal",
						onBack: handleBeforeClose
					}, {
						sourceLabel: withCtx(() => [sourceWorkFlow.value.state.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							color: "text-dark",
							size: "small",
							class: normalizeClass(unref($style).sourceBadge)
						}, {
							default: withCtx(() => [sourceWorkFlow.value.state.value.remote ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 0,
								icon: "git-branch"
							})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(sourceLabel.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)]),
						sourceEmptyText: withCtx(() => [sourceWorkFlow.value.state.value?.remote ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(isSourceWorkflowNew.value ? unref(i18n).baseText("workflowDiff.newWorkflow.remote") : unref(i18n).baseText("workflowDiff.deletedWorkflow.remote")), 1)]),
							_: 1
						})) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(isSourceWorkflowNew.value ? unref(i18n).baseText("workflowDiff.newWorkflow.database") : unref(i18n).baseText("workflowDiff.deletedWorkflow.database")), 1)]),
							_: 1
						}))]),
						targetLabel: withCtx(() => [targetWorkFlow.value.state.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							color: "text-dark",
							size: "small",
							class: normalizeClass(unref($style).sourceBadge)
						}, {
							default: withCtx(() => [targetWorkFlow.value.state.value.remote ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 0,
								icon: "git-branch"
							})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(targetLabel.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)]),
						targetEmptyText: withCtx(() => [targetWorkFlow.value.state.value?.remote ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowDiff.deletedWorkflow.remote")), 1)]),
							_: 1
						})) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowDiff.deletedWorkflow.database")), 1)]),
							_: 1
						}))]),
						_: 1
					}, 8, [
						"source-workflow",
						"target-workflow",
						"source-label",
						"target-label"
					])]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, [
				"open",
				"aria-label",
				"container-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	workflowDiffModal: "_workflowDiffModal_1484r_1",
	diffBody: "_diffBody_1484r_6",
	sourceBadge: "_sourceBadge_1484r_10 _sourceBadge_pmpky_3"
} }]]);
export { WorkflowDiffModal_default as default };
