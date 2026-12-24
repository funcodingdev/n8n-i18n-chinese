import { Af as openBlock, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, jf as provide, nf as computed, op as ref } from "./vendor-DVQduz7e.js";
import { EA as UNSUPPORTED_AGENT_NODE_TOOL_OPERATIONS, XC as CUSTOM_API_CALL_KEY, hE as ResourceMapperSchemaAutoRefreshKey, mE as ResourceMapperRefreshEmptySchemaKey } from "./app-f9PnIkQ4.js";
import { t as NodeToolSettingsContent_default } from "./NodeToolSettingsContent-BTCOJbn3.js";
// src/features/agents/components/AgentToolConfigNodeContent.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/AgentToolConfigNodeContent.vue
var AgentToolConfigNodeContent_default = /* @__PURE__ */ defineComponent({
	__name: "AgentToolConfigNodeContent",
	props: {
		initialNode: {},
		existingToolNames: {},
		projectId: {},
		contentTestId: {},
		hiddenParameters: {},
		parameterIssues: {},
		fromAiDisabledParameters: {},
		readOnly: { type: Boolean },
		activeTab: {}
	},
	emits: [
		"update:valid",
		"update:node-name",
		"update:node"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const HIDDEN_AGENT_NODE_TOOL_OPERATIONS = [...UNSUPPORTED_AGENT_NODE_TOOL_OPERATIONS, CUSTOM_API_CALL_KEY];
		const props = __props;
		const emit = __emit;
		const contentRef = ref(null);
		const tabOptions = computed(() => contentRef.value?.tabOptions);
		provide(ResourceMapperSchemaAutoRefreshKey, false);
		provide(ResourceMapperRefreshEmptySchemaKey, true);
		function handleChangeName(name) {
			contentRef.value?.handleChangeName(name);
		}
		function getNode() {
			return contentRef.value?.node ?? null;
		}
		function getNodeTypeDescription() {
			return contentRef.value?.nodeTypeDescription ?? null;
		}
		__expose({
			getNode,
			getNodeTypeDescription,
			handleChangeName,
			tabOptions
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(NodeToolSettingsContent_default, {
				ref_key: "contentRef",
				ref: contentRef,
				"initial-node": props.initialNode,
				"existing-tool-names": props.existingToolNames,
				"project-id": props.projectId,
				"for-agent": "",
				"hidden-operations": HIDDEN_AGENT_NODE_TOOL_OPERATIONS,
				"hidden-parameters": props.hiddenParameters,
				"parameter-issues": props.parameterIssues,
				"from-ai-disabled-parameters": props.fromAiDisabledParameters,
				"read-only": props.readOnly,
				"active-tab": props.activeTab,
				"sync-node-to-ndv": true,
				"data-test-id": props.contentTestId,
				"onUpdate:valid": _cache[0] || (_cache[0] = ($event) => emit("update:valid", $event)),
				"onUpdate:nodeName": _cache[1] || (_cache[1] = ($event) => emit("update:node-name", $event)),
				"onUpdate:node": _cache[2] || (_cache[2] = ($event) => emit("update:node", $event))
			}, null, 8, [
				"initial-node",
				"existing-tool-names",
				"project-id",
				"hidden-parameters",
				"parameter-issues",
				"from-ai-disabled-parameters",
				"read-only",
				"active-tab",
				"data-test-id"
			]);
		};
	}
});
export { AgentToolConfigNodeContent_default as t };
