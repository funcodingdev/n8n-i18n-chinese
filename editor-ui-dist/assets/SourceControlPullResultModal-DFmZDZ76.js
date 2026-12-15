import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, df as resolveComponent, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { CI as N8nButton_default, DT as VIEWS, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, JN as DialogTitle_default, UO as SOURCE_CONTROL_FILE_TYPE, WN as DialogFooter_default, YN as DialogHeader_default, Yv as useUIStore, qN as Dialog_default, tF as N8nInfoTip_default, xI as N8nText_default } from "./app-l3tm443v.js";
// src/features/integrations/sourceControl.ee/components/SourceControlPullResultModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { style: {
	"display": "flex",
	"flex-direction": "column",
	"height": "100%"
} };
var _hoisted_2 = { style: {
	"display": "flex",
	"flex": "1",
	"min-height": "0"
} };
var _hoisted_3 = ["data-test-id", "onClick"];
var _hoisted_4 = { style: { "flex": "1" } };
var SourceControlPullResultModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "SourceControlPullResultModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const publishedWorkflows = computed(() => {
			return props.data.workflows.filter((w) => w.type === SOURCE_CONTROL_FILE_TYPE.workflow && !w.publishingError);
		});
		const failedWorkflows = computed(() => {
			return props.data.workflows.filter((w) => w.type === SOURCE_CONTROL_FILE_TYPE.workflow && w.publishingError);
		});
		const activeTab = ref(failedWorkflows.value.length > 0 ? "failed" : "published");
		const tabs = computed(() => {
			const tabsList = [];
			if (failedWorkflows.value.length > 0) tabsList.push({
				label: i18n.baseText("settings.sourceControl.modals.pullResult.tabs.failed"),
				value: "failed",
				total: failedWorkflows.value.length
			});
			tabsList.push({
				label: i18n.baseText("settings.sourceControl.modals.pullResult.tabs.published"),
				value: "published",
				total: publishedWorkflows.value.length
			});
			return tabsList;
		});
		const activeWorkflows = computed(() => {
			return activeTab.value === "failed" ? failedWorkflows.value : publishedWorkflows.value;
		});
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		function close() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) close();
		}
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "2xlarge",
				"container-class": _ctx.$style.fixedHeight,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pullResult.title")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tabs) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (tab) => {
							return openBlock(), createElementBlock("button", {
								key: tab.value,
								type: "button",
								class: normalizeClass([_ctx.$style.tab, { [_ctx.$style.tabActive]: activeTab.value === tab.value }]),
								"data-test-id": `pull-result-modal-tab-${tab.value}`,
								onClick: ($event) => activeTab.value = tab.value
							}, [createBaseVNode("div", null, toDisplayString(tab.label), 1), createVNode(unref(N8nText_default), {
								tag: "div",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pullResult.itemCount", {
									adjustToNumber: tab.total,
									interpolate: { count: `${tab.total}` }
								})), 1)]),
								_: 2
							}, 1024)], 10, _hoisted_3);
						}), 128))], 2), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.table]) }, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.tableHeader]) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.headerTitle) }, [createVNode(unref(N8nText_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pullResult.tableHeader.title")), 1)]),
							_: 1
						})], 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.tableContent) }, [!activeWorkflows.value.length ? (openBlock(), createBlock(unref(N8nInfoTip_default), {
							key: 0,
							class: "p-xs",
							bold: false
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pullResult.noWorkflows")), 1)]),
							_: 1
						})) : createCommentVNode("", true), activeWorkflows.value.length ? (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(_ctx.$style.scrollContent)
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(activeWorkflows.value, (workflow) => {
							return openBlock(), createElementBlock("div", {
								key: workflow.id,
								class: normalizeClass(_ctx.$style.listItem)
							}, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.itemContent]) }, [createVNode(unref(N8nText_default), {
								tag: "div",
								bold: "",
								color: "text-dark",
								class: normalizeClass([_ctx.$style.listItemName])
							}, {
								default: withCtx(() => [createVNode(_component_RouterLink, {
									target: "_blank",
									rel: "noopener noreferrer",
									to: {
										name: unref(VIEWS).WORKFLOW,
										params: { workflowId: workflow.id }
									}
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(workflow.name), 1)]),
									_: 2
								}, 1032, ["to"])]),
								_: 2
							}, 1032, ["class"]), workflow.publishingError ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								tag: "p",
								class: "mt-4xs",
								color: "danger",
								size: "small"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(workflow.publishingError), 1)]),
								_: 2
							}, 1024)) : createCommentVNode("", true)], 2)], 2);
						}), 128))], 2)) : createCommentVNode("", true)], 2)], 2)])])])]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), { onClick: close }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.modals.pullResult.buttons.close")), 1)]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open", "container-class"]);
		};
	}
}), [["__cssModules", { "$style": {
	fixedHeight: "_fixedHeight_1siwe_1",
	headerTitle: "_headerTitle_1siwe_7",
	scrollContent: "_scrollContent_1siwe_13",
	listItem: "_listItem_1siwe_19",
	itemContent: "_itemContent_1siwe_32",
	listItemName: "_listItemName_1siwe_37",
	table: "_table_1siwe_54",
	tableHeader: "_tableHeader_1siwe_64",
	tableContent: "_tableContent_1siwe_70",
	tabs: "_tabs_1siwe_77",
	tab: "_tab_1siwe_54",
	tabActive: "_tabActive_1siwe_105"
} }]]);
export { SourceControlPullResultModal_default as default };
