import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Of as onUnmounted, Qf as init_reactivity_esm_bundler, Uo as useRoute, Wf as watch, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, jf as provide, nf as computed, of as createElementBlock, op as ref, uf as createVNode, vf as inject, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { $h as RestrictedTypeCallout_default, Tg as useNodeTypeRestriction, Y_ as useProjectsStore, dh as useNodeTypesStore, fE as ParameterInputModalContextKey, fz as _plugin_vue_export_helper_default, pg as useTypeAvailability, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as AgentToolConfigNodeContent_default } from "./AgentToolConfigNodeContent-CveU-JET.js";
// src/features/shared/toolConfig/NodeToolSettingsSlot.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var NodeToolSettingsSlot_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeToolSettingsSlot",
	props: {
		initialNode: {},
		existingToolNames: {},
		projectId: {},
		parameterIssues: {},
		fromAiDisabledParameters: {},
		readOnly: { type: Boolean }
	},
	emits: [
		"update:valid",
		"update:node-name",
		"update:node",
		"update:nested-dialog-open",
		"update:restricted"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const uiStore = useUIStore();
		const projectsStore = useProjectsStore();
		const nodeTypesStore = useNodeTypesStore();
		const route = useRoute();
		let projectBeforeUnmount = projectsStore.currentProject;
		const contentRef = ref(null);
		useTypeAvailability(() => props.projectId);
		const { isRestricted, restriction } = useNodeTypeRestriction(() => props.initialNode.type);
		const restrictedTypeName = computed(() => nodeTypesStore.getNodeType(props.initialNode.type)?.displayName ?? props.initialNode.type);
		watch(isRestricted, (restricted) => emit("update:restricted", restricted), { immediate: true });
		const inheritedModalContext = inject(ParameterInputModalContextKey, void 0);
		const ownParameterDialogs = ref(/* @__PURE__ */ new Set());
		if (!inheritedModalContext) provide(ParameterInputModalContextKey, {
			openDialogs: ownParameterDialogs,
			appendTo: "body"
		});
		const nestedDialogOpen = computed(() => (inheritedModalContext?.openDialogs ?? ownParameterDialogs).value.size > 0 || uiStore.modalsById["editCredential"]?.open === true);
		watch(nestedDialogOpen, (open) => emit("update:nested-dialog-open", open));
		onBeforeUnmount(() => {
			projectBeforeUnmount = projectsStore.currentProject;
			if (nestedDialogOpen.value) emit("update:nested-dialog-open", false);
		});
		onUnmounted(() => {
			if (projectBeforeUnmount && route.params.projectId === projectBeforeUnmount.id) projectsStore.setCurrentProject(projectBeforeUnmount);
		});
		__expose({
			getNode: () => contentRef.value?.getNode() ?? null,
			handleChangeName: (name) => contentRef.value?.handleChangeName(name)
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.panel) }, [unref(isRestricted) ? (openBlock(), createBlock(unref(RestrictedTypeCallout_default), {
				key: 0,
				surface: "tool",
				"type-name": restrictedTypeName.value,
				restriction: unref(restriction),
				"telemetry-source": "mcp_server_tool_config"
			}, null, 8, ["type-name", "restriction"])) : createCommentVNode("", true), createVNode(AgentToolConfigNodeContent_default, {
				ref_key: "contentRef",
				ref: contentRef,
				"initial-node": props.initialNode,
				"existing-tool-names": props.existingToolNames,
				"project-id": props.projectId,
				"parameter-issues": props.parameterIssues,
				"from-ai-disabled-parameters": props.fromAiDisabledParameters,
				"read-only": props.readOnly || unref(isRestricted),
				"onUpdate:valid": _cache[0] || (_cache[0] = ($event) => emit("update:valid", $event)),
				"onUpdate:nodeName": _cache[1] || (_cache[1] = ($event) => emit("update:node-name", $event)),
				"onUpdate:node": _cache[2] || (_cache[2] = ($event) => emit("update:node", $event))
			}, null, 8, [
				"initial-node",
				"existing-tool-names",
				"project-id",
				"parameter-issues",
				"from-ai-disabled-parameters",
				"read-only"
			])], 2);
		};
	}
}), [["__cssModules", { "$style": { panel: "_panel_15xd7_1" } }]]);
export { NodeToolSettingsSlot_default as default };
