import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Yd as computed, Zd as createBlock, af as defineComponent, op as toValue, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { eb as useUIStore } from "./app-CZfoQdN6.js";
import { t as AgentGuardrailModal_default } from "./AgentGuardrailModal-DEG-TDBO.js";
// src/features/agents/components/AgentGuardrailModalHost.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/components/AgentGuardrailModalHost.vue
var AgentGuardrailModalHost_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "AgentGuardrailModalHost",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		/**
		* Guardrail edits that replace a tool modal: the tool modal closes around the
		* `open-guardrail` event and this modal takes over, so the guardrail form never
		* stacks on top of a modal. `onExit` reopens the tool modal it replaced.
		*/
		const props = __props;
		const uiStore = useUIStore();
		const isOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		function close() {
			uiStore.closeModal(props.modalName);
			props.data.onExit();
		}
		function onSave(guardrail) {
			if (toValue(props.data.disabled)) return;
			const current = props.data.getGuardrails();
			const next = props.data.guardrail ? current.map((entry) => entry.id === guardrail.id ? guardrail : entry) : [...current, guardrail];
			props.data.onUpdateGuardrails(next);
		}
		function onRemove() {
			if (toValue(props.data.disabled)) return;
			props.data.onUpdateGuardrails(props.data.getGuardrails().filter((guardrail) => guardrail.id !== props.data.guardrail?.id));
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentGuardrailModal_default, {
				open: isOpen.value,
				disabled: toValue(__props.data.disabled),
				guardrail: __props.data.guardrail,
				kind: __props.data.kind ?? "keywords",
				tools: __props.data.getTools(),
				"approval-configurations": __props.data.getApprovalConfigurations?.() ?? [],
				"approval-context": __props.data.getApprovalContext?.(),
				"project-id": __props.data.getProjectId?.(),
				"existing-ids": __props.data.getGuardrails().map((guardrail) => guardrail.id),
				"data-testid": "agent-guardrail-modal-host",
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => !$event && close()),
				onSave,
				onRemove
			}, null, 8, [
				"open",
				"disabled",
				"guardrail",
				"kind",
				"tools",
				"approval-configurations",
				"approval-context",
				"project-id",
				"existing-ids"
			]);
		};
	}
});
export { AgentGuardrailModalHost_default as default };
