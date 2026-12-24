import { Af as openBlock, Cp as init_shared_esm_bundler, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, op as ref } from "./vendor-DVQduz7e.js";
import { lz as N8nButton_default, rn as UNPUBLISHED_WORKFLOWS_REMINDER_CTA_KEYS, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as useUnpublishedWorkflowsReminderHandoff } from "./useUnpublishedWorkflowsReminderHandoff-DDCrVWBd.js";
// src/experiments/unpublishedWorkflowsReminder/components/UnpublishedWorkflowsReminderCardAction.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/experiments/unpublishedWorkflowsReminder/components/UnpublishedWorkflowsReminderCardAction.vue
var UnpublishedWorkflowsReminderCardAction_default = /* @__PURE__ */ defineComponent({
	__name: "UnpublishedWorkflowsReminderCardAction",
	props: { workflow: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const { continueWorkflow } = useUnpublishedWorkflowsReminderHandoff();
		const starting = ref(false);
		async function onClick() {
			if (starting.value) return;
			starting.value = true;
			try {
				await continueWorkflow(props.workflow, "workflows_list");
			} finally {
				starting.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nButton_default), {
				variant: "outline",
				size: "xsmall",
				loading: starting.value,
				icon: __props.workflow.status === "ready" ? void 0 : "n8n-assistant",
				"data-test-id": "workflow-card-unpublished-workflows-reminder",
				"data-attr": "workflow-card-unpublished-workflows-reminder",
				onClick
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(UNPUBLISHED_WORKFLOWS_REMINDER_CTA_KEYS)[__props.workflow.status])), 1)]),
				_: 1
			}, 8, ["loading", "icon"]);
		};
	}
});
export { UnpublishedWorkflowsReminderCardAction_default as default };
