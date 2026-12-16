import { $d as createElementBlock, $f as ref, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Rf as watchEffect, Ro as useRouter, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { Bf as NodeIcon_default, Fm as useNodeTypesStore, SF as Dialog_default, aI as N8nSegmentControl_default, aR as N8nSpinner_default, bF as DialogBody_default, eb as useUIStore, gR as useI18n, hw as EXPERIMENT_TEMPLATE_RECO_V2_KEY, iR as N8nButton_default, kp as useTemplatesStore, lL as N8nCard_default, nR as N8nText_default, qI as N8nLink_default, sR as _plugin_vue_export_helper_default, wF as DialogHeader_default } from "./app-CZfoQdN6.js";
import { t as usePersonalizedTemplatesV2Store } from "./templateRecoV2.store-BeCcVYwS.js";
// src/experiments/templateRecoV2/components/TemplateCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var TemplateCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TemplateCard",
	props: {
		template: {},
		currentNodeName: {}
	},
	setup(__props) {
		const props = __props;
		const nodeTypesStore = useNodeTypesStore();
		const { getTemplateRoute, trackTemplateTileClick } = usePersonalizedTemplatesV2Store();
		const router = useRouter();
		const uiStore = useUIStore();
		const locale = useI18n();
		const templateNodes = computed(() => {
			if (!props.template?.nodes) return [];
			const uniqueNodeTypes = new Set(props.template.nodes.map((node) => node.name));
			const nodeTypesArray = Array.from(uniqueNodeTypes);
			if (props.currentNodeName && uniqueNodeTypes.has(props.currentNodeName)) {
				const otherNodes = nodeTypesArray.filter((nodeType) => nodeType !== props.currentNodeName);
				const nodesToShow = [props.currentNodeName];
				if (otherNodes.length > 0) nodesToShow.push(otherNodes[0]);
				return nodesToShow.map((nodeType) => nodeTypesStore.getNodeType(nodeType)).filter(Boolean);
			}
			return nodeTypesArray.slice(0, 2).map((nodeType) => nodeTypesStore.getNodeType(nodeType)).filter(Boolean);
		});
		const handleUseTemplate = async () => {
			trackTemplateTileClick(props.template.id);
			await router.push(getTemplateRoute(props.template.id));
			uiStore.closeModal(EXPERIMENT_TEMPLATE_RECO_V2_KEY);
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), { class: normalizeClass(_ctx.$style.suggestion) }, {
				default: withCtx(() => [createBaseVNode("div", null, [templateNodes.value.length > 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([_ctx.$style.nodes, "mb-s"])
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(templateNodes.value, (nodeType) => {
					return openBlock(), createElementBlock("div", {
						key: nodeType.name,
						class: normalizeClass(_ctx.$style.nodeIcon)
					}, [createVNode(NodeIcon_default, {
						size: 18,
						"stroke-width": 1.5,
						"node-type": nodeType
					}, null, 8, ["node-type"])], 2);
				}), 128))], 2)) : createCommentVNode("", true), createVNode(unref(N8nText_default), {
					size: "medium",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.template.name), 1)]),
					_: 1
				})]), createBaseVNode("div", { class: normalizeClass([_ctx.$style.actions, "mt-m"]) }, [createVNode(unref(N8nButton_default), {
					variant: "outline",
					label: unref(locale).baseText("workflows.templateRecoV2.useTemplate"),
					size: "xsmall",
					onClick: handleUseTemplate
				}, null, 8, ["label"])], 2)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	nodes: "_nodes_1yv6a_1",
	nodeIcon: "_nodeIcon_1yv6a_6",
	suggestion: "_suggestion_1yv6a_17",
	actions: "_actions_1yv6a_24",
	user: "_user_1yv6a_30",
	avatar: "_avatar_1yv6a_36"
} }]]);
// src/experiments/templateRecoV2/components/YoutubeCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["src"];
var YoutubeCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "YoutubeCard",
	props: {
		videoId: {},
		title: {},
		description: {}
	},
	setup(__props) {
		const props = __props;
		const { trackVideoClick } = usePersonalizedTemplatesV2Store();
		const openYouTubeVideo = () => {
			trackVideoClick(props.title);
			window.open(`https://www.youtube.com/watch?v=${props.videoId}`, "_blank");
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				hoverable: "",
				onClick: openYouTubeVideo
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tutorial) }, [createBaseVNode("img", {
					src: `https://img.youtube.com/vi/${props.videoId}/hq720.jpg`,
					width: "250px",
					class: normalizeClass(_ctx.$style.video)
				}, null, 10, _hoisted_1), createBaseVNode("div", null, [createVNode(unref(N8nText_default), {
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.title), 1)]),
					_: 1
				}), createVNode(unref(N8nText_default), {
					tag: "h3",
					size: "small",
					class: "mt-2xs"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.description), 1)]),
					_: 1
				})])], 2)]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	tutorial: "_tutorial_1bouj_1",
	video: "_video_1bouj_7"
} }]]);
// src/experiments/templateRecoV2/components/NodeRecommendationModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var NodeRecommendationModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "NodeRecommendationModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[EXPERIMENT_TEMPLATE_RECO_V2_KEY]?.open === true);
		const { nodes: userSelectedNodes, getNodeData, getTemplateData, trackModalTabView, trackSeeMoreClick } = usePersonalizedTemplatesV2Store();
		const nodeTypesStore = useNodeTypesStore();
		const templatesStore = useTemplatesStore();
		const locale = useI18n();
		async function closeDialog() {
			uiStore.closeModal(EXPERIMENT_TEMPLATE_RECO_V2_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const selectedNode = ref(props.data.nodeName ?? userSelectedNodes[0] ?? "");
		const starterTemplates = ref([]);
		const popularTemplates = ref([]);
		const isLoadingTemplates = ref(false);
		const nodes = computed(() => userSelectedNodes.map((nodeName) => {
			return {
				value: nodeName,
				label: nodeTypesStore.getNodeType(nodeName)?.displayName ?? ""
			};
		}));
		const nodeTypes = computed(() => new Map(userSelectedNodes.map((nodeName) => [nodeName, nodeTypesStore.getNodeType(nodeName)])));
		const currentNodeData = computed(() => {
			return getNodeData(selectedNode.value);
		});
		const youtubeVideos = computed(() => {
			return currentNodeData.value.youtube || [];
		});
		const starterLink = computed(() => {
			const name = nodeTypes.value.get(selectedNode.value)?.displayName ?? "";
			const params = new URLSearchParams(templatesStore.websiteTemplateRepositoryParameters);
			params.set("integrations", name);
			params.set("q", "Simple");
			return templatesStore.constructTemplateRepositoryURL(params);
		});
		const popularLink = computed(() => {
			const name = nodeTypes.value.get(selectedNode.value)?.displayName ?? "";
			const params = new URLSearchParams(templatesStore.websiteTemplateRepositoryParameters);
			params.set("integrations", name);
			return templatesStore.constructTemplateRepositoryURL(params);
		});
		function onSelectedNodeChange(val) {
			selectedNode.value = val;
		}
		const rowScrollCleanups = /* @__PURE__ */ new Map();
		function bindHorizontalRow(element) {
			if (!(element instanceof HTMLElement) || rowScrollCleanups.has(element)) return;
			const onWheel = (event) => {
				if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
				const scroller = element.closest("[data-slot=\"dialog-body\"]");
				if (!(scroller instanceof HTMLElement)) return;
				scroller.scrollBy({ top: event.deltaY });
				event.preventDefault();
			};
			element.addEventListener("wheel", onWheel, { passive: false });
			rowScrollCleanups.set(element, () => {
				element.removeEventListener("wheel", onWheel);
				rowScrollCleanups.delete(element);
			});
		}
		onBeforeUnmount(() => {
			for (const cleanup of rowScrollCleanups.values()) cleanup();
		});
		watchEffect(async () => {
			if (!selectedNode.value) return;
			const nodeDisplayName = nodes.value.find((n) => n.value === selectedNode.value)?.label;
			if (nodeDisplayName) trackModalTabView(nodeDisplayName);
			isLoadingTemplates.value = true;
			try {
				const nodeData = getNodeData(selectedNode.value);
				const starterPromises = nodeData.starter?.map(async (id) => await getTemplateData(id)) || [];
				const popularPromises = nodeData.popular?.map(async (id) => await getTemplateData(id)) || [];
				const [starterResults, popularResults] = await Promise.all([Promise.allSettled(starterPromises), Promise.allSettled(popularPromises)]);
				starterTemplates.value = starterResults.filter((result) => result.status === "fulfilled" && result.value !== null).map((result) => result.value);
				popularTemplates.value = popularResults.filter((result) => result.status === "fulfilled" && result.value !== null).map((result) => result.value);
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
				"aria-label": unref(locale).baseText("workflows.templateRecoV2.ariaLabel"),
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), null, {
					default: withCtx(() => [createVNode(unref(N8nSegmentControl_default), {
						modelValue: selectedNode.value,
						"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => selectedNode.value = $event), onSelectedNodeChange],
						options: nodes.value
					}, {
						option: withCtx((option) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tab) }, [createVNode(NodeIcon_default, {
							size: 18,
							class: normalizeClass(_ctx.$style.nodeIcon),
							"stroke-width": 1.5,
							"node-type": nodeTypes.value.get(option.value)
						}, null, 8, ["class", "node-type"])], 2)]),
						_: 1
					}, 8, ["modelValue", "options"])]),
					_: 1
				}), createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createBaseVNode("div", { class: normalizeClass([_ctx.$style.title, "mb-m"]) }, [createVNode(unref(N8nText_default), {
							tag: "h2",
							size: "large",
							bold: true
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.starterTemplates")), 1)]),
							_: 1
						}), createVNode(unref(N8nLink_default), {
							href: starterLink.value,
							onClick: _cache[1] || (_cache[1] = ($event) => unref(trackSeeMoreClick)("starter"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.seeMoreStarterTemplates")), 1)]),
							_: 1
						}, 8, ["href"])], 2),
						createBaseVNode("div", {
							ref: bindHorizontalRow,
							class: normalizeClass(_ctx.$style.suggestions)
						}, [isLoadingTemplates.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.loading)
						}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), { size: "small" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.loadingTemplates")), 1)]),
							_: 1
						})], 2)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(starterTemplates.value, (template) => {
							return openBlock(), createBlock(TemplateCard_default, {
								key: template.id,
								template,
								"current-node-name": selectedNode.value
							}, null, 8, ["template", "current-node-name"]);
						}), 128))], 2),
						createBaseVNode("div", { class: normalizeClass([_ctx.$style.title, "mb-m mt-m"]) }, [createVNode(unref(N8nText_default), {
							tag: "h2",
							size: "large",
							bold: true
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.popularTemplates")), 1)]),
							_: 1
						}), createVNode(unref(N8nLink_default), {
							href: popularLink.value,
							onClick: _cache[2] || (_cache[2] = ($event) => unref(trackSeeMoreClick)("popular"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.seeMorePopularTemplates")), 1)]),
							_: 1
						}, 8, ["href"])], 2),
						createBaseVNode("div", {
							ref: bindHorizontalRow,
							class: normalizeClass(_ctx.$style.suggestions)
						}, [isLoadingTemplates.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.loading)
						}, [createVNode(unref(N8nSpinner_default), { size: "small" }), createVNode(unref(N8nText_default), { size: "small" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.loadingTemplates")), 1)]),
							_: 1
						})], 2)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(popularTemplates.value, (template) => {
							return openBlock(), createBlock(TemplateCard_default, {
								key: template.id,
								template,
								"current-node-name": selectedNode.value
							}, null, 8, ["template", "current-node-name"]);
						}), 128))], 2),
						createVNode(unref(N8nText_default), {
							tag: "h2",
							size: "large",
							bold: true,
							class: "mb-m mt-m"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.tutorials")), 1)]),
							_: 1
						}),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.videos) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(youtubeVideos.value, (video) => {
							return openBlock(), createBlock(YoutubeCard_default, {
								key: video.id,
								"video-id": video.id,
								title: video.title,
								description: video.description
							}, null, 8, [
								"video-id",
								"title",
								"description"
							]);
						}), 128))], 2)
					]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["open", "aria-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1n3a3_1",
	tab: "_tab_1n3a3_9",
	suggestions: "_suggestions_1n3a3_13",
	title: "_title_1n3a3_25",
	videos: "_videos_1n3a3_32",
	loading: "_loading_1n3a3_40"
} }]]);
export { NodeRecommendationModal_default as default };
