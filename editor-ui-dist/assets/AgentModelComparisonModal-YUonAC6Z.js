import { Ad as useDebounceFn, Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $L as Checkbox_default, AD as useUsersStore, CC as getDebounceTime, QR as Input_default, Uv as AGENT_MODEL_COMPARISON_REPORT_VIEW, cz as N8nIconButton_default, dD as DEBOUNCE_TIME, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, mr as getErrorMessage, ny as COMPARISON_REPEATS, sz as N8nText_default, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { t as useAgentComparisonsStore } from "./agentComparisons.store-DM86BusC.js";
import { t as useAgentGoldCasesStore } from "./agentGoldCases.store-C02xglpf.js";
import { a as sanitizeModelId, o as useModelCatalog, s as useAgentModelCredentials, t as AgentModelSelector_default } from "./AgentModelSelector-Dw_fLbBx.js";
import { n as formatCostUsd } from "./comparison-format-Y67sp7d2.js";
import { t as AgentModal_default } from "./AgentModal-nrTqIxPC.js";
// src/features/agents/components/AgentModelComparisonModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentModelComparisonModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentModelComparisonModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		/**
		* Starts a model comparison: the gold cases to replay (all, or the ones that stay checked), the
		* models to compare with, and the runs for each case. It shows a rough size and cost before the
		* click. A comparison spends the credits of the user, so the size is never a surprise.
		*/
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const uiStore = useUIStore();
		const usersStore = useUsersStore();
		const goldCasesStore = useAgentGoldCasesStore();
		const comparisonsStore = useAgentComparisonsStore();
		const projectId = computed(() => props.data.projectId);
		const agentId = computed(() => props.data.agentId);
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const { ensureLoaded, getModelsForPicker, isLoading } = useModelCatalog();
		const { credentialsByProvider, selectCredential } = useAgentModelCredentials(usersStore.currentUserId ?? "anonymous", projectId);
		const modelsByProvider = computed(() => getModelsForPicker(credentialsByProvider.value));
		const unchecked = ref(/* @__PURE__ */ new Set());
		const models = ref([]);
		const repeats = ref(COMPARISON_REPEATS.default);
		const estimate = ref(null);
		const estimateError = ref(null);
		const startError = ref(null);
		const starting = ref(false);
		const goldCases = computed(() => goldCasesStore.goldCases);
		const selectedIds = computed(() => goldCases.value.map(({ id }) => id).filter((id) => !unchecked.value.has(id)));
		const input = computed(() => ({
			models: models.value,
			repeats: repeats.value,
			goldCaseIds: selectedIds.value.length < goldCases.value.length ? selectedIds.value : void 0
		}));
		const error = computed(() => startError.value ?? estimateError.value);
		const canCompare = computed(() => models.value.length > 0 && selectedIds.value.length > 0 && !starting.value && !estimateError.value);
		function reset() {
			unchecked.value = /* @__PURE__ */ new Set();
			models.value = [];
			repeats.value = COMPARISON_REPEATS.default;
			estimate.value = null;
			estimateError.value = null;
			startError.value = null;
		}
		watch(modalOpen, (open) => {
			if (!open) return;
			reset();
			goldCasesStore.load(projectId.value, agentId.value).catch(() => {});
			if (projectId.value) ensureLoaded(projectId.value);
		}, { immediate: true });
		function toggleCase(id, checked) {
			const next = new Set(unchecked.value);
			if (checked) next.delete(id);
			else next.add(id);
			unchecked.value = next;
		}
		function onModelPicked(selection) {
			const credential = credentialsByProvider.value?.[selection.provider];
			if (!credential) return;
			const model = `${selection.provider}/${sanitizeModelId(selection.provider, selection.model)}`;
			if (models.value.some((item) => item.model === model && item.credential === credential)) return;
			models.value = [...models.value, {
				model,
				credential
			}];
		}
		function onSelectCredential(provider, credentialId) {
			selectCredential(provider, credentialId);
		}
		function removeModel(model) {
			models.value = models.value.filter((item) => !(item.model === model.model && item.credential === model.credential));
		}
		function onRepeatsInput(value) {
			const count = Math.round(Number(value));
			repeats.value = Number.isNaN(count) ? COMPARISON_REPEATS.default : Math.min(COMPARISON_REPEATS.max, Math.max(COMPARISON_REPEATS.min, count));
		}
		let estimateRequest = 0;
		const runEstimate = useDebounceFn(async () => {
			const own = ++estimateRequest;
			if (models.value.length === 0 || selectedIds.value.length === 0) {
				estimate.value = null;
				estimateError.value = null;
				return;
			}
			try {
				const result = await comparisonsStore.estimate(projectId.value, agentId.value, input.value);
				if (own !== estimateRequest) return;
				estimate.value = result;
				estimateError.value = null;
			} catch (cause) {
				if (own !== estimateRequest) return;
				estimate.value = null;
				estimateError.value = getErrorMessage(cause);
			}
		}, getDebounceTime(DEBOUNCE_TIME.INPUT.TEXT_CHANGE));
		watch([
			models,
			repeats,
			selectedIds
		], () => {
			estimateRequest += 1;
			startError.value = null;
			runEstimate();
		});
		const estimateText = computed(() => {
			const current = estimate.value;
			if (!current) return "";
			return current.estimatedCostUsd === null ? i18n.baseText("agentComparison.modal.estimateUnknown", { interpolate: { runs: current.runs } }) : i18n.baseText("agentComparison.modal.estimate", { interpolate: {
				runs: current.runs,
				cost: formatCostUsd(current.estimatedCostUsd)
			} });
		});
		function closeModal() {
			uiStore.closeModal(props.modalName);
		}
		async function onCompare() {
			if (!canCompare.value) return;
			starting.value = true;
			startError.value = null;
			try {
				const { id } = await comparisonsStore.start(projectId.value, agentId.value, input.value);
				await router.push({
					name: AGENT_MODEL_COMPARISON_REPORT_VIEW,
					params: {
						projectId: projectId.value,
						agentId: agentId.value,
						comparisonId: id
					}
				});
				closeModal();
			} catch (cause) {
				startError.value = getErrorMessage(cause);
			} finally {
				starting.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: modalOpen.value,
				title: unref(i18n).baseText("agentComparison.modal.title"),
				size: "large",
				busy: starting.value,
				"data-testid": "agent-model-comparison-modal",
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => !$event && closeModal())
			}, {
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					disabled: !canCompare.value,
					loading: starting.value,
					"data-test-id": "comparison-modal-compare",
					onClick: onCompare
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.compare")), 1)]),
					_: 1
				}, 8, ["disabled", "loading"])]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [
					createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.description")), 1)]),
						_: 1
					}),
					createBaseVNode("section", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nText_default), { bold: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.cases")), 1)]),
						_: 1
					}), createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.cases),
						"data-test-id": "comparison-modal-cases"
					}, [goldCases.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.casesEmpty")), 1)]),
						_: 1
					})) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(goldCases.value, (goldCase) => {
						return openBlock(), createBlock(unref(Checkbox_default), {
							key: goldCase.id,
							"model-value": !unchecked.value.has(goldCase.id),
							label: goldCase.firstUserMessage || goldCase.threadId,
							"onUpdate:modelValue": ($event) => toggleCase(goldCase.id, $event === true)
						}, null, 8, [
							"model-value",
							"label",
							"onUpdate:modelValue"
						]);
					}), 128))], 2)], 2),
					createBaseVNode("section", { class: normalizeClass(_ctx.$style.section) }, [
						createVNode(unref(N8nText_default), { bold: "" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.models")), 1)]),
							_: 1
						}),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.modelsHint")), 1)]),
							_: 1
						}),
						createBaseVNode("ul", { class: normalizeClass(_ctx.$style.models) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(models.value, (item) => {
							return openBlock(), createElementBlock("li", {
								key: `${item.model}@${item.credential}`,
								class: normalizeClass(_ctx.$style.model),
								"data-test-id": "comparison-modal-model"
							}, [createVNode(unref(N8nText_default), { size: "small" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.model), 1)]),
								_: 2
							}, 1024), createVNode(unref(N8nIconButton_default), {
								icon: "x",
								variant: "ghost",
								size: "xsmall",
								"aria-label": unref(i18n).baseText("agentComparison.modal.removeModel", { interpolate: { model: item.model } }),
								"data-test-id": "comparison-modal-remove-model",
								onClick: ($event) => removeModel(item)
							}, null, 8, ["aria-label", "onClick"])], 2);
						}), 128))], 2),
						createVNode(AgentModelSelector_default, {
							"selected-model": null,
							credentials: unref(credentialsByProvider),
							"models-by-provider": modelsByProvider.value,
							"is-loading": unref(isLoading),
							"project-id": projectId.value,
							"credential-modal-append-to-body": "",
							"data-test-id": "comparison-modal-model-selector",
							onChange: onModelPicked,
							onSelectCredential
						}, null, 8, [
							"credentials",
							"models-by-provider",
							"is-loading",
							"project-id"
						])
					], 2),
					createBaseVNode("section", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nText_default), { bold: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.repeats")), 1)]),
						_: 1
					}), createVNode(unref(Input_default), {
						type: "number",
						"model-value": repeats.value,
						min: unref(COMPARISON_REPEATS).min,
						max: unref(COMPARISON_REPEATS).max,
						"data-test-id": "comparison-modal-repeats",
						"onUpdate:modelValue": onRepeatsInput
					}, null, 8, [
						"model-value",
						"min",
						"max"
					])], 2),
					estimateText.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						"data-test-id": "comparison-modal-estimate"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(estimateText.value), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					error.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "small",
						color: "danger",
						"data-test-id": "comparison-modal-error"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(error.value), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					createVNode(unref(N8nText_default), {
						size: "small",
						color: "warning",
						"data-test-id": "comparison-modal-warning"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentComparison.modal.warning")), 1)]),
						_: 1
					})
				], 2)]),
				_: 1
			}, 8, [
				"open",
				"title",
				"busy"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_1913l_1",
	section: "_section_1913l_7",
	cases: "_cases_1913l_13",
	models: "_models_1913l_21",
	model: "_model_1913l_21"
} }]]);
export { AgentModelComparisonModal_default as default };
