import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Qf as init_reactivity_esm_bundler, Sf as nextTick, Wf as watch, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, jf as provide, lp as shallowRef, nf as computed, of as createElementBlock, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { $m as disposeWorkflowDocumentStore, Bm as disposeWorkflowExecutionStateStore, Hm as useWorkflowExecutionStateStore, Wf as useWorkflowNormalization, Xp as canvasEventBus, _E as WorkflowDocumentStoreKey, ah as assignNodeId, fz as _plugin_vue_export_helper_default, rh as useWorkflowDocumentStore, sE as EditorEnabledFeaturesKey, uz as N8nSpinner_default, vE as WorkflowIdKey, w_ as useNDVStore, x_ as disposeNDVStore } from "./app-f9PnIkQ4.js";
import { t as NodeView_default } from "./NodeView-VASXRDd1.js";
import { t as useNodeTypesLoad } from "./useNodeTypesLoad-rZFBDbqK.js";
// src/app/components/WorkflowPreviewHost.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var WorkflowPreviewHost_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowPreviewHost",
	props: {
		documentId: {},
		workflow: {},
		showNodeIssues: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const props = __props;
		const { normalizeWorkflowData } = useWorkflowNormalization();
		const nodeTypes = useNodeTypesLoad();
		const documentStore = shallowRef(null);
		const workflowId = computed(() => documentStore.value?.workflowId ?? "");
		provide(WorkflowIdKey, workflowId);
		provide(WorkflowDocumentStoreKey, documentStore);
		provide(EditorEnabledFeaturesKey, computed(() => ({
			readOnly: true,
			expandGroups: "all",
			aiAssistant: false,
			aiBuilder: false,
			executionSuccessToasts: false,
			executionErrorToasts: false,
			showNodeIssues: props.showNodeIssues
		})));
		function disposePreviewStores() {
			const scopedDocumentStore = documentStore.value;
			if (!scopedDocumentStore) return;
			const documentId = scopedDocumentStore.documentId;
			documentStore.value = null;
			disposeNDVStore(useNDVStore(documentId));
			disposeWorkflowExecutionStateStore(useWorkflowExecutionStateStore(documentId));
			disposeWorkflowDocumentStore(scopedDocumentStore);
		}
		async function hydratePreview() {
			if (documentStore.value) disposePreviewStores();
			const [workflowIdFromDocumentId, version] = props.documentId.split("@");
			const scopedDocumentStore = useWorkflowDocumentStore(props.documentId);
			const previewNodes = (props.workflow.nodes ?? []).map((node) => {
				const previewNode = { ...node };
				if (!previewNode.id) assignNodeId(previewNode);
				return previewNode;
			});
			const { nodes, connections } = normalizeWorkflowData({
				nodes: previewNodes,
				connections: props.workflow.connections ?? {}
			});
			scopedDocumentStore.hydrate({
				name: "",
				active: false,
				isArchived: false,
				createdAt: "",
				updatedAt: "",
				...props.workflow,
				id: workflowIdFromDocumentId,
				versionId: version,
				nodes,
				connections
			});
			documentStore.value = scopedDocumentStore;
			await nextTick();
			canvasEventBus.emit("fitView");
		}
		watch(() => [
			props.documentId,
			props.workflow,
			nodeTypes.isLoading.value
		], ([, , nodeTypesLoading]) => {
			if (nodeTypesLoading) return;
			hydratePreview();
		}, { immediate: true });
		onBeforeUnmount(() => {
			disposePreviewStores();
		});
		const isReady = computed(() => documentStore.value !== null);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.host),
				"data-test-id": "workflow-preview-host"
			}, [isReady.value ? (openBlock(), createBlock(NodeView_default, { key: 0 })) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.centerState)
			}, [createVNode(unref(N8nSpinner_default), {
				type: "dots",
				size: 80
			})], 2))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	host: "_host_1m0j7_1",
	centerState: "_centerState_1m0j7_9"
} }]]);
export { WorkflowPreviewHost_default as t };
