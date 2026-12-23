import { Af as openBlock, Cp as init_shared_esm_bundler, Gf as watchEffect, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CI as Dialog_default, TI as DialogHeader_default, dh as useNodeTypesStore, dp as NodeIcon_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, nT as EXPERIMENT_TEMPLATE_RECO_V3_KEY, sz as N8nText_default, tm as useTemplatesStore, uz as N8nSpinner_default, wI as DialogTitle_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as usePersonalizedTemplatesV3Store } from "./personalizedTemplatesV3.store-jaaVLVei.js";
// src/experiments/personalizedTemplatesV3/components/TemplateCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var TemplateCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TemplateCard",
	props: { template: {} },
	setup(__props) {
		const props = __props;
		const nodeTypesStore = useNodeTypesStore();
		const { getTemplateRoute, trackTemplateClickFromModal } = usePersonalizedTemplatesV3Store();
		const router = useRouter();
		const uiStore = useUIStore();
		const templateNodes = computed(() => {
			if (!props.template?.nodes) return [];
			const uniqueNodeTypes = new Set(props.template.nodes.map((node) => node.name));
			const nodeTypesArray = Array.from(uniqueNodeTypes);
			const nodesToShow = [];
			const hubspotNode = nodeTypesStore.getNodeType("n8n-nodes-base.hubspot");
			if (hubspotNode && uniqueNodeTypes.has("n8n-nodes-base.hubspot")) nodesToShow.push(hubspotNode);
			const otherNodes = nodeTypesArray.filter((nodeType) => nodeType !== "n8n-nodes-base.hubspot");
			if (otherNodes.length > 0) {
				const otherNodeType = nodeTypesStore.getNodeType(otherNodes[0]);
				if (otherNodeType) nodesToShow.push(otherNodeType);
			}
			return nodesToShow;
		});
		const cleanTitle = computed(() => {
			if (!props.template?.name) return "";
			return props.template.name.replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{1F900}-\u{1F9FF}]|[\u{1FA00}-\u{1FA6F}]|[\u{1FA70}-\u{1FAFF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, "").replace(/\s+/g, " ").trim();
		});
		const cleanDescription = computed(() => {
			if (!props.template?.description) return "";
			return props.template.description.replace(/\*\*(.*?)\*\*/g, "<script setup lang=\"ts\">").replace(/\*(.*?)\*/g, "<script setup lang=\"ts\">").replace(/`(.*?)`/g, "<script setup lang=\"ts\">").replace(/!\[(.*?)\]\(.*?\)/g, "").replace(/\[(.*?)\]\(.*?\)/g, "<script setup lang=\"ts\">").replace(/#{1,6}\s/g, "").replace(/^\s*[-*+]\s/gm, "").replace(/^\s*\d+\.\s/gm, "").replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{1F900}-\u{1F9FF}]|[\u{1FA00}-\u{1FA6F}]|[\u{1FA70}-\u{1FAFF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, "").replace(/[\r\n\t\f\v]/g, " ").replace(/[\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/g, " ").replace(/[\u200B-\u200D\uFEFF\uFE0F]/g, "").replace(/\s+/g, " ").trim();
		});
		const handleUseTemplate = async () => {
			trackTemplateClickFromModal(props.template.id);
			await router.push(getTemplateRoute(props.template.id));
			uiStore.closeModal(EXPERIMENT_TEMPLATE_RECO_V3_KEY);
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.suggestion),
				onClick: handleUseTemplate
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(unref(N8nText_default), {
					size: "medium",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(cleanTitle.value), 1)]),
					_: 1
				}), cleanDescription.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					class: normalizeClass([_ctx.$style.description, "mt-2xs"])
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(cleanDescription.value), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true)], 2), templateNodes.value.length > 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([_ctx.$style.nodes, "mt-m"])
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(templateNodes.value, (nodeType) => {
					return openBlock(), createElementBlock("div", {
						key: nodeType.name,
						class: normalizeClass(_ctx.$style.nodeIcon)
					}, [createVNode(NodeIcon_default, {
						size: 18,
						"stroke-width": 1.5,
						"node-type": nodeType
					}, null, 8, ["node-type"])], 2);
				}), 128))], 2)) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	nodes: "_nodes_1ibco_1",
	nodeIcon: "_nodeIcon_1ibco_6",
	remainingNodes: "_remainingNodes_1ibco_15",
	description: "_description_1ibco_20",
	suggestion: "_suggestion_1ibco_30",
	content: "_content_1ibco_45"
} }]]);
// src/experiments/personalizedTemplatesV3/components/NodeRecommendationModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { key: 1 };
var NodeRecommendationModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "NodeRecommendationModal",
	setup(__props) {
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[EXPERIMENT_TEMPLATE_RECO_V3_KEY]?.open === true);
		const templatesStore = useTemplatesStore();
		const { getHubSpotData, getTemplateData, trackPersonalizationModalView, trackTemplatesRepoClickFromModal } = usePersonalizedTemplatesV3Store();
		const locale = useI18n();
		async function closeDialog() {
			uiStore.closeModal(EXPERIMENT_TEMPLATE_RECO_V3_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const openTemplateRepository = () => {
			trackTemplatesRepoClickFromModal();
			window.open(templatesStore.websiteTemplateRepositoryURL, "_blank");
		};
		const templates = ref([]);
		const isLoadingTemplates = ref(false);
		watchEffect(async () => {
			trackPersonalizationModalView();
			isLoadingTemplates.value = true;
			try {
				const templatePromises = getHubSpotData().templates?.map(async (id) => await getTemplateData(id)) || [];
				const results = await Promise.allSettled(templatePromises);
				templates.value = results.filter((result) => result.status === "fulfilled" && result.value !== null).map((result) => result.value);
			} catch (error) {
				console.error("Error loading templates:", error);
			} finally {
				isLoadingTemplates.value = false;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "2xlarge",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), null, {
					default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("experiments.personalizedTemplatesV3.recommendedForYou")), 1)]),
						_: 1
					})]),
					_: 1
				}), createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [isLoadingTemplates.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.loading)
					}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("experiments.personalizedTemplatesV3.loadingTemplates")), 1)]),
						_: 1
					})], 2)) : (openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.templates) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(templates.value, (template) => {
						return openBlock(), createBlock(TemplateCard_default, {
							key: template.id,
							template
						}, null, 8, ["template"]);
					}), 128))], 2), createVNode(unref(N8nCard_default), {
						class: normalizeClass([_ctx.$style.footerCard]),
						onClick: openTemplateRepository
					}, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerContent) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerText) }, [createVNode(unref(N8nText_default), {
							size: "medium",
							bold: true,
							class: "mr-s",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("experiments.personalizedTemplatesV3.couldntFind")), 1)]),
							_: 1
						}), createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass("mt-2xs")
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("experiments.personalizedTemplatesV3.browseAllTemplates")), 1)]),
							_: 1
						})], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.footerIcon) }, [createVNode(unref(N8nIcon_default), {
							icon: "external-link",
							size: "medium"
						})], 2)], 2)]),
						_: 1
					}, 8, ["class"])]))]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), [["__cssModules", { "$style": {
	templates: "_templates_15htn_1",
	loading: "_loading_15htn_8",
	footerCard: "_footerCard_15htn_17",
	footerContent: "_footerContent_15htn_28",
	footerText: "_footerText_15htn_34",
	footerIcon: "_footerIcon_15htn_39"
} }]]);
export { NodeRecommendationModal_default as default };
