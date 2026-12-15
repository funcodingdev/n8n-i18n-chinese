import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Ho as useRouter, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, tf as onBeforeUnmount, tr as require_uniqBy, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { A_ as AGENT_BUILDER_VIEW, CF as N8nHeading_default, CI as N8nButton_default, DT as VIEWS, EI as _plugin_vue_export_helper_default, FI as useI18n, TI as N8nIcon_default, Yv as useUIStore, cP as N8nScrollArea_default, gF as N8nLink_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as Modal_default } from "./Modal-CmZbHT6W.js";
import { t as useDependencies } from "./useDependencies-Cusv16jO.js";
// src/features/workflows/workflowHistory/components/WorkflowHistoryVersionUnpublishModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var import_uniqBy = /* @__PURE__ */ __toESM(require_uniqBy(), 1);
var WorkflowHistoryVersionUnpublishModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowHistoryVersionUnpublishModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const AFFECTED_TYPES = [
			"workflowParent",
			"errorWorkflowParent",
			"agentUsage"
		];
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const uiStore = useUIStore();
		const { fetchDependencies, getDependencies } = useDependencies();
		const unpublishing = ref(false);
		onMounted(async () => {
			await fetchDependencies([props.data.workflowId], "workflow");
		});
		const hrefFor = (dep) => {
			if (dep.type === "agentUsage") {
				if (!dep.projectId) return void 0;
				return router.resolve({
					name: AGENT_BUILDER_VIEW,
					params: {
						projectId: dep.projectId,
						agentId: dep.id
					}
				}).href;
			}
			return router.resolve({
				name: VIEWS.WORKFLOW,
				params: { workflowId: dep.id }
			}).href;
		};
		const affectedDependencies = computed(() => {
			const dependencies = getDependencies(props.data.workflowId, "workflow")?.dependencies ?? [];
			const affected = AFFECTED_TYPES.flatMap((type) => dependencies.filter((dep) => dep.type === type));
			return (0, import_uniqBy.default)(affected, (dep) => {
				return `${dep.type === "agentUsage" ? "agent" : "workflow"}:${dep.id}`;
			}).map((dep) => ({
				...dep,
				href: hrefFor(dep)
			}));
		});
		const hiddenAffectedCount = computed(() => getDependencies(props.data.workflowId, "workflow")?.inaccessibleAffectedCount ?? 0);
		const affectedCount = computed(() => affectedDependencies.value.length + hiddenAffectedCount.value);
		const closeModal = () => {
			uiStore.closeModal(props.modalName);
		};
		const onCancel = () => {
			props.data.eventBus.emit("cancel");
			closeModal();
		};
		const onUnpublish = () => {
			unpublishing.value = true;
			props.data.eventBus.emit("unpublish");
		};
		onBeforeUnmount(() => {
			unpublishing.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Modal_default, {
				width: "500px",
				"max-height": "85vh",
				name: props.modalName,
				"before-close": onCancel
			}, {
				header: withCtx(() => [createVNode(unref(N8nHeading_default), {
					tag: "h2",
					size: "xlarge"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowHistory.action.unpublish.modal.title")), 1)]),
					_: 1
				})]),
				content: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(unref(N8nIcon_default), {
					class: normalizeClass(_ctx.$style.icon),
					icon: "triangle-alert",
					color: "warning",
					size: "xlarge"
				}, null, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [createVNode(unref(N8nText_default), { size: "medium" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowHistory.action.unpublish.modal.description", { interpolate: { workflowName: props.data.workflowName } })), 1)]),
					_: 1
				}), affectedCount.value > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nText_default), { size: "medium" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowHistory.action.unpublish.modal.affected", {
						adjustToNumber: affectedCount.value,
						interpolate: { count: affectedCount.value }
					})), 1)]),
					_: 1
				}), createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.affected),
					"data-test-id": "workflow-unpublish-affected-resources"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowHistory.action.unpublish.modal.usedBy")), 1)]),
					_: 1
				}), createVNode(unref(N8nScrollArea_default), {
					"max-height": "30vh",
					type: "auto"
				}, {
					default: withCtx(() => [affectedDependencies.value.length > 0 ? (openBlock(), createElementBlock("ul", {
						key: 0,
						class: normalizeClass(_ctx.$style.list)
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(affectedDependencies.value, (dep) => {
						return openBlock(), createElementBlock("li", { key: `${dep.type}-${dep.id}` }, [dep.href ? (openBlock(), createBlock(unref(N8nLink_default), {
							key: 0,
							to: dep.href,
							"new-window": "",
							size: "medium"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(dep.name), 1)]),
							_: 2
						}, 1032, ["to"])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "medium"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(dep.name), 1)]),
							_: 2
						}, 1024))]);
					}), 128))], 2)) : createCommentVNode("", true), hiddenAffectedCount.value > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.dependencies.hiddenNotice", {
							adjustToNumber: hiddenAffectedCount.value,
							interpolate: { count: String(hiddenAffectedCount.value) }
						})), 1)]),
						_: 1
					})) : createCommentVNode("", true)]),
					_: 1
				})], 2)], 64)) : createCommentVNode("", true)], 2)], 2)]),
				footer: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "medium",
					disabled: unpublishing.value,
					onClick: onCancel
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
					_: 1
				}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
					variant: "solid",
					size: "medium",
					loading: unpublishing.value,
					onClick: onUnpublish
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflowHistory.action.unpublish.modal.button.unpublish")), 1)]),
					_: 1
				}, 8, ["loading"])], 2)]),
				_: 1
			}, 8, ["name"]);
		};
	}
}), [["__cssModules", { "$style": {
	footer: "_footer_1eb19_1",
	content: "_content_1eb19_10",
	icon: "_icon_1eb19_17",
	body: "_body_1eb19_22",
	affected: "_affected_1eb19_29",
	list: "_list_1eb19_35"
} }]]);
export { WorkflowHistoryVersionUnpublishModal_default as default };
