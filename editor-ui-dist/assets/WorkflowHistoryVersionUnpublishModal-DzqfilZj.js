import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $d as createElementBlock, $f as ref, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, tr as require_uniqBy, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { IE as VIEWS, IF as N8nScrollArea_default, Pv as AGENT_BUILDER_VIEW, eb as useUIStore, gR as useI18n, nR as N8nText_default, oR as N8nIcon_default, qI as N8nLink_default, sR as _plugin_vue_export_helper_default, vF as AlertDialog_default } from "./app-CZfoQdN6.js";
import { t as useDependencies } from "./useDependencies-B9sd2Zmi.js";
// src/features/workflows/workflowHistory/components/WorkflowHistoryVersionUnpublishModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var import_uniqBy = /* @__PURE__ */ __toESM(require_uniqBy(), 1);
var _hoisted_1 = ["data-test-id"];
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
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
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
		const onCancel = () => {
			props.data.eventBus.emit("cancel");
		};
		function closeDialog() {
			if (uiStore.modalsById[props.modalName]?.open !== true || unpublishing.value) return;
			onCancel();
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const onUnpublish = () => {
			unpublishing.value = true;
			props.data.eventBus.emit("unpublish");
		};
		onBeforeUnmount(() => {
			unpublishing.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(AlertDialog_default), {
				open: modalOpen.value,
				size: "medium",
				"action-variant": "solid",
				loading: unpublishing.value,
				title: unref(i18n).baseText("workflowHistory.action.unpublish.modal.title"),
				description: unref(i18n).baseText("workflowHistory.action.unpublish.modal.description", { interpolate: { workflowName: props.data.workflowName } }),
				"cancel-label": unref(i18n).baseText("generic.cancel"),
				"action-label": unref(i18n).baseText("workflowHistory.action.unpublish.modal.button.unpublish"),
				onAction: onUnpublish,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [affectedCount.value > 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": `${__props.modalName}-modal`
				}, [createVNode(unref(N8nIcon_default), {
					class: normalizeClass(_ctx.$style.icon),
					icon: "triangle-alert",
					color: "warning",
					size: "xlarge"
				}, null, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [createVNode(unref(N8nText_default), { size: "medium" }, {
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
				})], 2)], 2)], 10, _hoisted_1)) : createCommentVNode("", true)]),
				_: 1
			}, 8, [
				"open",
				"loading",
				"title",
				"description",
				"cancel-label",
				"action-label"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_1y4q8_1",
	icon: "_icon_1y4q8_8",
	body: "_body_1y4q8_13",
	affected: "_affected_1y4q8_20",
	list: "_list_1y4q8_26"
} }]]);
export { WorkflowHistoryVersionUnpublishModal_default as default };
