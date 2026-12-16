import { $d as createElementBlock, $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Lf as watch, Pp as toDisplayString, Qd as createCommentVNode, Yd as computed, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { B as listToolCandidates, GE as useRootStore, gR as useI18n, nR as N8nText_default, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// ../../modules/mcp-servers/frontend/src/components/McpServerAssistantIntro.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerAssistantIntro_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerAssistantIntro",
	props: {
		projectId: {},
		serverId: {}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const latestFetch = useLatestFetch();
		/** A workflow of the project that needs the trigger before it can be a tool. */
		const workflowWithoutTrigger = ref();
		const candidatesLoaded = ref(false);
		const suggestion = computed(() => workflowWithoutTrigger.value ? i18n.baseText("mcpServers.assistant.suggestion.addTrigger", { interpolate: { name: workflowWithoutTrigger.value } }) : i18n.baseText("mcpServers.assistant.suggestion.addWorkflows"));
		async function loadCandidates() {
			const isLatest = latestFetch.next();
			workflowWithoutTrigger.value = void 0;
			candidatesLoaded.value = false;
			try {
				const candidates = await listToolCandidates(rootStore.restApiContext, props.projectId, props.serverId);
				if (!isLatest()) return;
				workflowWithoutTrigger.value = candidates.find(({ reason }) => reason === "missing_trigger")?.name;
			} catch {} finally {
				if (isLatest()) candidatesLoaded.value = true;
			}
		}
		watch([() => props.projectId, () => props.serverId], loadCandidates, { immediate: true });
		function onSuggestion() {
			emit("select", {
				text: suggestion.value,
				prefillType: "mcp_server_suggestion"
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.intro),
				"data-test-id": "mcp-server-assistant-empty-state"
			}, [createVNode(unref(N8nText_default), {
				size: "small",
				color: "text-light",
				"data-test-id": "mcp-assistant-intro"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.assistant.intro")), 1)]),
				_: 1
			}), candidatesLoaded.value ? (openBlock(), createElementBlock("button", {
				key: 0,
				type: "button",
				class: normalizeClass(_ctx.$style.suggestion),
				"data-test-id": "mcp-assistant-suggestion",
				"data-attr": "mcp-assistant-suggestion",
				onClick: onSuggestion
			}, [createVNode(unref(N8nIcon_default), {
				icon: "sparkles",
				size: "small",
				class: normalizeClass(_ctx.$style.suggestionIcon)
			}, null, 8, ["class"]), createVNode(unref(N8nText_default), { size: "small" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(suggestion.value), 1)]),
				_: 1
			})], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	intro: "_intro_lkxui_3",
	suggestion: "_suggestion_lkxui_10",
	suggestionIcon: "_suggestionIcon_lkxui_30"
} }]]);
export { McpServerAssistantIntro_default as default };
