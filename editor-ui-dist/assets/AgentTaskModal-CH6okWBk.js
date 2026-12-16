import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, ef as createSlots, gp as init_shared_esm_bundler, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { eb as useUIStore, gR as useI18n, iR as N8nButton_default, oR as N8nIcon_default } from "./app-CZfoQdN6.js";
import { t as AgentTaskForm_default } from "./AgentTaskForm-CBs4GeXA.js";
import { t as AgentTestButton_default } from "./AgentTestButton-B9OJ2oYi.js";
import { t as AgentModal_default } from "./AgentModal-DpIk8BoL.js";
// src/features/agents/components/AgentTaskModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/agents/components/AgentTaskModal.vue
var AgentTaskModal_default = /* @__PURE__ */ defineComponent({
	__name: "AgentTaskModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const formRef = ref();
		const name = ref("");
		const isEditing = computed(() => Boolean(props.data.task));
		function closeModal() {
			uiStore.closeModal(props.modalName);
		}
		function onPreview() {
			const objective = formRef.value?.previewObjective();
			if (!objective || !props.data.onPreview || props.data.getPreviewDisabledReason?.()) return;
			closeModal();
			props.data.onPreview(objective);
		}
		async function onDelete() {
			if (!await formRef.value?.remove()) return;
			props.data.onSaved();
			closeModal();
		}
		async function onSave() {
			if (!await formRef.value?.save()) return;
			props.data.onSaved();
			closeModal();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: modalOpen.value,
				title: name.value,
				"title-placeholder": unref(i18n).baseText("agents.builder.tasks.name.placeholder"),
				"title-max-length": unref(128),
				"title-error": formRef.value?.visibleNameError ?? "",
				busy: formRef.value?.saving || formRef.value?.deleting,
				"editable-title": "",
				"data-testid": "agent-task-modal",
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => !$event && closeModal()),
				"onUpdate:title": _cache[2] || (_cache[2] = ($event) => name.value = $event)
			}, createSlots({
				footerBeforeCancel: withCtx(() => [createVNode(AgentTestButton_default, {
					"disabled-reason": __props.data.getPreviewDisabledReason?.(),
					"is-runnable": __props.data.isRunnable === true,
					"validation-issues": __props.data.validationIssues ?? [],
					variant: "ghost",
					"test-id": "agent-task-preview",
					onOpenPreview: onPreview
				}, null, 8, [
					"disabled-reason",
					"is-runnable",
					"validation-issues"
				])]),
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					disabled: formRef.value?.saving,
					loading: formRef.value?.saving,
					"data-testid": "agent-task-save",
					onClick: onSave
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.save")), 1)]),
					_: 1
				}, 8, ["disabled", "loading"])]),
				default: withCtx(() => [createVNode(AgentTaskForm_default, {
					ref_key: "formRef",
					ref: formRef,
					name: name.value,
					"onUpdate:name": _cache[0] || (_cache[0] = ($event) => name.value = $event),
					"project-id": __props.data.projectId,
					"agent-id": __props.data.agentId,
					task: __props.data.task ?? null,
					"is-published": __props.data.isPublished,
					enabled: __props.data.taskState?.enabled ?? true,
					"ensure-agent-persisted": __props.data.ensureAgentPersisted
				}, null, 8, [
					"name",
					"project-id",
					"agent-id",
					"task",
					"is-published",
					"enabled",
					"ensure-agent-persisted"
				])]),
				_: 2
			}, [isEditing.value ? {
				name: "footerLeft",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					loading: formRef.value?.deleting,
					"data-testid": "agent-task-delete",
					onClick: onDelete
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "trash-2",
						size: 16
					})]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.builder.tasks.delete")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				key: "0"
			} : void 0]), 1032, [
				"open",
				"title",
				"title-placeholder",
				"title-max-length",
				"title-error",
				"busy"
			]);
		};
	}
});
export { AgentTaskModal_default as default };
