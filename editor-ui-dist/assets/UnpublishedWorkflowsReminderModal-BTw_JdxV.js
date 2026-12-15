import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, hd as I18nT, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { An as UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_ICONS, BP as SettingsRow_default, CI as N8nButton_default, Dn as useUnpublishedWorkflowsReminderStore, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, IP as SettingsRowGroup_default, Mn as UNPUBLISHED_WORKFLOWS_REMINDER_MODAL_KEY, On as UNPUBLISHED_WORKFLOWS_REMINDER_CTA_KEYS, TI as N8nIcon_default, Yv as useUIStore, if as TimeAgo_default, jn as UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_KEYS, qN as Dialog_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as useUnpublishedWorkflowsReminderHandoff } from "./useUnpublishedWorkflowsReminderHandoff-nb0VF-k_.js";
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
					}), createVNode(unref(SettingsRowGroup_default), { class: normalizeClass(_ctx.$style.rows) }, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).modalWorkflows, (workflow) => {
							return openBlock(), createBlock(unref(SettingsRow_default), {
								key: workflow.id,
								title: workflow.name,
								class: normalizeClass([_ctx.$style.row, workflow.status === "failed" && _ctx.$style.failed]),
								"data-test-id": "unpublished-workflows-reminder-row"
							}, {
								visual: withCtx(() => [createVNode(unref(N8nIcon_default), {
									icon: unref(UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_ICONS)[workflow.status],
									size: "large"
								}, null, 8, ["icon"])]),
								info: withCtx(() => [createVNode(unref(N8nText_default), {
									bold: "",
									color: "text-dark",
									class: normalizeClass(_ctx.$style.name)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(workflow.name), 1)]),
									_: 2
								}, 1032, ["class"]), createVNode(unref(N8nText_default), {
									size: "small",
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
								action: withCtx(() => [createVNode(unref(N8nButton_default), {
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
							}, 1032, ["title", "class"]);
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
	body: "_body_1mkbz_1",
	name: "_name_1mkbz_7",
	rows: "_rows_1mkbz_15",
	row: "_row_1mkbz_15",
	failed: "_failed_1mkbz_44"
} }]]);
export { UnpublishedWorkflowsReminderModal_default as default };
