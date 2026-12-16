import "./rolldown-runtime-DpEnGzO4.js";
import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, xf as onUnmounted, xu as ElRow, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { BE as useTelemetry, PE as useToast, SF as Dialog_default, UI as N8nFormInput_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, nR as N8nText_default, pL as N8nCallout_default, pf as useExecutionsStore, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
// src/features/execution/executions/components/StopManyExecutionsModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var StopManyExecutionsModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "StopManyExecutionsModal",
	props: { modalName: {} },
	setup(__props) {
		const props = __props;
		const isLoading = ref(false);
		let isUnmounted = false;
		onUnmounted(() => {
			isUnmounted = true;
		});
		const executionsStore = useExecutionsStore();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const checkRunning = ref(true);
		const checkQueued = ref(true);
		const checkWaiting = ref(true);
		const activeFilterHint = computed(() => {
			const { startedBefore, startedAfter } = executionsStore.executionsFilters;
			if (startedBefore && startedAfter) return i18n.baseText("executionStopManyModal.dateHint.startEnd", { interpolate: {
				startedBefore,
				startedAfter
			} });
			else if (startedAfter) return i18n.baseText("executionStopManyModal.dateHint.startOnly", { interpolate: { startedAfter } });
			else if (startedBefore) return i18n.baseText("executionStopManyModal.dateHint.endOnly", { interpolate: { startedBefore } });
			return "";
		});
		const allWorkflowsHint = computed(() => {
			if (executionsStore.filters.workflowId === "all") return i18n.baseText("executionStopManyModal.allWorkflowsHint");
			return "";
		});
		const toast = useToast();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const onSubmit = async () => {
			try {
				const status = [
					checkWaiting.value ? ["waiting"] : [],
					checkRunning.value ? ["running"] : [],
					checkQueued.value ? ["new"] : []
				].flat();
				const { startedBefore, startedAfter } = executionsStore.executionsFilters;
				isLoading.value = true;
				const { stopped: count } = await executionsStore.stopManyExecutions({
					status,
					startedBefore,
					startedAfter
				});
				isLoading.value = false;
				toast.showMessage({
					title: i18n.baseText("executionStopManyModal.success", {
						adjustToNumber: count,
						interpolate: { count }
					}),
					type: count > 0 ? "success" : "info"
				});
				telemetry.track("User confirmed stop many executions", {
					waitingExecutions: checkWaiting.value,
					runningExecutions: checkRunning.value,
					queuedExecutions: checkQueued.value,
					stoppedCount: count
				});
			} catch (e) {
				toast.showError(e, i18n.baseText("executionStopManyModal.error.failure"));
			} finally {
				if (!isUnmounted) closeDialog();
			}
		};
		function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "large",
				header: unref(i18n).baseText("executionStopManyModal.title"),
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.container) }, [
						activeFilterHint.value ? (openBlock(), createBlock(unref(ElRow), {
							key: 0,
							class: normalizeClass(_ctx.$style.vertPadding)
						}, {
							default: withCtx(() => [createVNode(unref(N8nCallout_default), { theme: "info" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(activeFilterHint.value), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						allWorkflowsHint.value ? (openBlock(), createBlock(unref(ElRow), {
							key: 1,
							class: normalizeClass(_ctx.$style.vertPadding)
						}, {
							default: withCtx(() => [createVNode(unref(N8nCallout_default), { theme: "warning" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(allWorkflowsHint.value), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						createVNode(unref(ElRow), { class: normalizeClass(_ctx.$style.vertPadding) }, {
							default: withCtx(() => [createVNode(unref(N8nText_default), { color: "text-base" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("executionStopManyModal.description")), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, ["class"]),
						createVNode(unref(ElRow), null, {
							default: withCtx(() => [createVNode(unref(N8nFormInput_default), {
								modelValue: checkQueued.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => checkQueued.value = $event),
								type: "checkbox",
								disabled: isLoading.value,
								label: unref(i18n).baseText("executionStopManyModal.queued"),
								"data-test-id": "sme-check-queued"
							}, null, 8, [
								"modelValue",
								"disabled",
								"label"
							])]),
							_: 1
						}),
						createVNode(unref(ElRow), null, {
							default: withCtx(() => [createVNode(unref(N8nFormInput_default), {
								modelValue: checkRunning.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => checkRunning.value = $event),
								type: "checkbox",
								disabled: isLoading.value,
								label: unref(i18n).baseText("executionStopManyModal.running"),
								"data-test-id": "sme-check-running"
							}, null, 8, [
								"modelValue",
								"disabled",
								"label"
							])]),
							_: 1
						}),
						createVNode(unref(ElRow), null, {
							default: withCtx(() => [createVNode(unref(N8nFormInput_default), {
								modelValue: checkWaiting.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => checkWaiting.value = $event),
								type: "checkbox",
								disabled: isLoading.value,
								label: unref(i18n).baseText("executionStopManyModal.waiting"),
								"data-test-id": "sme-check-waiting"
							}, null, 8, [
								"modelValue",
								"disabled",
								"label"
							])]),
							_: 1
						})
					], 2)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						label: unref(i18n).baseText("executionStopManyModal.button.close"),
						"data-test-id": "sme-close-button",
						onClick: closeDialog
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						disabled: !checkWaiting.value && !checkRunning.value && !checkQueued.value,
						label: unref(i18n).baseText("executionStopManyModal.button.submit"),
						loading: isLoading.value,
						"data-test-id": "sme-submit-button",
						onClick: onSubmit
					}, null, 8, [
						"disabled",
						"label",
						"loading"
					])], 2)]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_qw3uu_1",
	footer: "_footer_qw3uu_7",
	container: "_container_qw3uu_15",
	vertPadding: "_vertPadding_qw3uu_22"
} }]]);
export { StopManyExecutionsModal_default as default };
