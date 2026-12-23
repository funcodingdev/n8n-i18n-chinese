import { Af as openBlock, Cp as init_shared_esm_bundler, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, op as ref, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { dz as N8nIcon_default, lz as N8nButton_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as AgentTaskForm_default } from "./AgentTaskForm-B5H79RnC.js";
import { t as AgentTestButton_default } from "./AgentTestButton-CRE-dKHK.js";
import { t as AgentModal_default } from "./AgentModal-BCJQRxTE.js";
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
		/** A schedule that is not saved yet has no task to test, and one that is changing is not a stable target. */
		const previewDisabledReason = computed(() => {
			if (!props.data.task) return i18n.baseText("agents.builder.tasks.test.saveFirst");
			if (formRef.value?.saving || formRef.value?.deleting) return i18n.baseText("agents.builder.tasks.test.busy");
			return props.data.getPreviewDisabledReason?.();
		});
		/**
		* Tests the saved schedule. Saving only changes the agent's draft, so edits in the form are
		* saved first and the test runs the saved result. A failed save keeps the modal open.
		*/
		async function onPreview() {
			let task = props.data.task;
			if (!task || !props.data.onPreview || previewDisabledReason.value) return;
			if (formRef.value?.isDirty) {
				const saved = await formRef.value.save();
				if (!saved) return;
				props.data.onSaved();
				task = saved;
			}
			closeModal();
			props.data.onPreview({
				objective: task.objective.trim(),
				taskId: task.id,
				source: "schedule_modal"
			});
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
					"disabled-reason": previewDisabledReason.value,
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
