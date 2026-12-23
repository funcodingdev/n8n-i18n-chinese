import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CI as Dialog_default, FL as Item_default, PL as ItemGroup_default, an as UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_ICONS, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, gp as TimeAgo_default, lz as N8nButton_default, nn as useUnpublishedWorkflowsReminderStore, on as UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_KEYS, rn as UNPUBLISHED_WORKFLOWS_REMINDER_CTA_KEYS, sn as UNPUBLISHED_WORKFLOWS_REMINDER_MODAL_KEY, sz as N8nText_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as useUnpublishedWorkflowsReminderHandoff } from "./useUnpublishedWorkflowsReminderHandoff-CHy31vh-.js";
// src/experiments/unpublishedWorkflowsReminder/components/UnpublishedWorkflowsReminderModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var UnpublishedWorkflowsReminderModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "UnpublishedWorkflowsReminderModal",
	setup(__props) {
		/**
		* Lists up to 3 unpublished workflows that the user already tested. A ready row opens the
		* publish modal on the canvas. The other rows open n8n Assistant on the workflow.
		*/
		const i18n = useI18n();
		const uiStore = useUIStore();
		const store = useUnpublishedWorkflowsReminderStore();
		const { continueWorkflow } = useUnpublishedWorkflowsReminderHandoff();
		/** The row whose action is in progress. The modal stays open until it finishes. */
		const startingId = ref();
		function close() {
			uiStore.closeModal(UNPUBLISHED_WORKFLOWS_REMINDER_MODAL_KEY);
		}
		async function onAction(workflow) {
			if (startingId.value) return;
			startingId.value = workflow.id;
			try {
				await continueWorkflow(workflow, "modal");
			} finally {
				close();
			}
		}
		/** Close button, Escape or a click outside. A row action closes the modal without this. */
		function onOpenChange(open) {
			if (open || startingId.value) return;
			store.trackModalClosed();
			close();
		}
		/**
		* The modal opens by itself, so no row action is focused at first: a focus ring on the first
		* button reads as a preselected choice. Tab still moves into the dialog.
		*/
		function onOpenAutoFocus(event) {
			event.preventDefault();
		}
		onMounted(() => {
			store.trackModalViewed();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: true,
				header: unref(i18n).baseText("experiments.unpublishedWorkflowsReminder.modal.title"),
				"data-test-id": "unpublished-workflows-reminder-modal",
				"onUpdate:open": onOpenChange,
				onOpenAutoFocus
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						tag: "p",
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("experiments.unpublishedWorkflowsReminder.modal.description")), 1)]),
						_: 1
					}), createVNode(unref(ItemGroup_default), {
						as: "ul",
						class: normalizeClass(_ctx.$style.rows)
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).modalWorkflows, (workflow) => {
							return openBlock(), createBlock(unref(Item_default), {
								key: workflow.id,
								class: normalizeClass(_ctx.$style.row),
								"data-test-id": "unpublished-workflows-reminder-row"
							}, {
								media: withCtx(() => [createBaseVNode("span", { class: normalizeClass([_ctx.$style.status, workflow.status === "failed" && _ctx.$style.failed]) }, [createVNode(unref(N8nIcon_default), {
									icon: unref(UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_ICONS)[workflow.status],
									size: "large"
								}, null, 8, ["icon"])], 2)]),
								title: withCtx(() => [createVNode(unref(N8nText_default), {
									bold: "",
									step: "sm",
									color: "text-dark"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(workflow.name), 1)]),
									_: 2
								}, 1024)]),
								description: withCtx(() => [createVNode(unref(N8nText_default), {
									step: "sm",
									color: "text-light"
								}, {
									default: withCtx(() => [workflow.status === "ready" ? (openBlock(), createBlock(unref(I18nT), {
										key: 0,
										keypath: "experiments.unpublishedWorkflowsReminder.status.readyTestedAt",
										scope: "global"
									}, {
										time: withCtx(() => [createVNode(TimeAgo_default, { date: workflow.testedAt }, null, 8, ["date"])]),
										_: 2
									}, 1024)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(i18n).baseText(unref(UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_KEYS)[workflow.status])), 1)], 64))]),
									_: 2
								}, 1024)]),
								actions: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									icon: workflow.status === "ready" ? void 0 : "n8n-assistant",
									loading: startingId.value === workflow.id,
									disabled: startingId.value !== void 0 && startingId.value !== workflow.id,
									"data-test-id": "unpublished-workflows-reminder-action",
									"data-attr": `unpublished-workflows-reminder-${workflow.status}`,
									onClick: ($event) => onAction(workflow)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(UNPUBLISHED_WORKFLOWS_REMINDER_CTA_KEYS)[workflow.status])), 1)]),
									_: 2
								}, 1032, [
									"icon",
									"loading",
									"disabled",
									"data-attr",
									"onClick"
								])]),
								_: 2
							}, 1032, ["class"]);
						}), 128))]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1ccqf_1",
	rows: "_rows_1ccqf_8",
	row: "_row_1ccqf_8",
	status: "_status_1ccqf_24",
	failed: "_failed_1ccqf_36"
} }]]);
export { UnpublishedWorkflowsReminderModal_default as default };
