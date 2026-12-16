import { $d as createElementBlock, Cf as openBlock, Gf as init_reactivity_esm_bundler, Lf as watch, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, hf as nextTick, kp as normalizeClass, np as shallowRef, rf as createVNode, uf as init_runtime_core_esm_bundler, wf as provide } from "./vendor-CJkLxfgM.js";
import { AT as WorkflowIdKey, Cm as disposeWorkflowDocumentStore, Dm as useWorkflowDocumentStore, Wg as disposeNDVStore, fm as useWorkflowExecutionStateStore, kT as WorkflowDocumentStoreKey, km as assignNodeId, oR as N8nIcon_default, qg as useNDVStore, sR as _plugin_vue_export_helper_default, um as disposeWorkflowExecutionStateStore, wp as canvasEventBus, yT as EditorEnabledFeaturesKey, yf as useWorkflowNormalization } from "./app-CZfoQdN6.js";
import { t as NodeView_default } from "./NodeView-De4CM1nS.js";
import { t as useNodeTypesLoad } from "./useNodeTypesLoad-BjPBa8ka.js";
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
			}, [createVNode(unref(N8nIcon_default), {
				icon: "loader-circle",
				size: 80,
				spin: ""
			})], 2))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	host: "_host_1m0j7_1",
	centerState: "_centerState_1m0j7_9"
} }]]);
export { WorkflowPreviewHost_default as t };
