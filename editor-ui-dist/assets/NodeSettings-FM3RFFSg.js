import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Du as ElCol, Eu as ElCollapseTransition, Fu as computedAsync, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Nf as renderSlot, Ou as ElRow, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rd as I18nT, Rp as normalizeStyle, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Yd as vShow, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, ia as require_get, if as createBlock, jf as provide, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, pp as toValue, qf as withDirectives, rf as createBaseVNode, sf as createSlots, ud as useResizeObserver, uf as createVNode, vf as inject, wf as onBeforeUnmount, xf as mergeProps } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, AI as N8nInlineTextEdit_default, AL as N8nMarkdown_default, BR as useScrollEdges, Bp as importCurlEventBus, Bs as getAgent, CD as useToast, CR as N8nBlockUi_default, D_ as createCommonNodeSettings, E_ as collectSettings, Ew as MCP_TRIGGER_NODE_TYPE, GP as getNodeVersionAdditions, Gm as toolActivityKey, Gp as useWorkflowSaving, HP as getNodeOutputs, IC as CUSTOM_NODES_DOCS_URL, IR as N8nLoading_default, JP as getUnfitNodeConnections, Jd as useCanvasOperations, LN as nodeNameToToolName, LR as N8nBadge_default, MC as BASE_NODE_SURVEY_URL, MD as useSettingsStore, M_ as nameIsParameter, Mr as NodeExecuteButton_default, Mw as OPEN_URL_PANEL_TRIGGER_NODE_TYPES, ND as useRootStore, Nf as useNodeCreatorStore, Nr as useNodeExecution, Nw as PRODUCTION_ONLY_TRIGGER_NODE_TYPES, Ny as mapLegacyConnectionToCanvasConnection, OD as useTelemetry, Od as generateNanoId, Oh as removePreviewToken, Om as useWorkflowsStore, Ox as COMMUNITY_PACKAGE_INSTALL_MODAL_KEY, PC as BUILTIN_NODES_DOCS_URL, QL as N8nInputLabel_default, RE as NODE_VERSION_PICKER_EXPERIMENT, RP as carryOverNodeParameters, Rp as ndvEventBus, SC as usePostHog, S_ as injectNDVStore, Si as useClipboard, Sw as FORM_TRIGGER_NODE_TYPE, TL as N8nNotice_default, T_ as collectParametersByTab, Tg as useNodeTypeRestriction, Tx as COMMUNITY_NODES_INSTALLATION_DOCS_URL, UC as NPM_PACKAGE_DOCS_BASE_URL, UP as getNodeParameters, Uf as useNodeCredentialOptions, Um as skillIdActivityKey, VP as getNodeInputs, WP as getNodeParametersIssues, Wm as skillNameActivityKey, Wy as isAgentNodeV2, XC as CUSTOM_API_CALL_KEY, XI as Tabs_default, Xr as NodeCredentials_default, Yn as ParameterInputList_default, Yp as usePolicyViolationLabels, Yr as useNodeSettingsParameters, ZL as N8nLink_default, Zh as RestrictedSubWorkflowCallout_default, _F as deepCopy, _m as snapshotNode, _w as CHAT_TRIGGER_NODE_TYPE, _y as AGENT_BUILDER_VIEW, b_ as useWorkflowsListStore, cL as N8nSegmentControl_default, cz as N8nIconButton_default, dE as NodeVersionNewParameterKey, dI as MarkdownEditor_default, dN as sanitizeAgentToolName, d_ as useWorkflowHelpers, dh as useNodeTypesStore, dm as useHistoryStore, dp as NodeIcon_default, dz as N8nIcon_default, eO as ProjectTypes, eg as RestrictedNodePanel_default, eh as injectWorkflowDocumentStore, fF as NodeConnectionTypes, f_ as useRouteWorkflowId, fh as useActionsGenerator, fz as _plugin_vue_export_helper_default, gN as isAgentModelProvider, gi as TitledList_default, gr as useAgentScopeProjectId, jR as N8nActionDropdown_default, k_ as getNodeSettingsInitialValues, kd as CredentialIcon_default, lF as isINodePropertyOptions, lm as useNodeHelpers, lz as N8nButton_default, mm as RenameNodeCommand, nz as N8nTooltip_default, oF as isINodeProperties, p_ as useWorkflowId, pm as ChangeNodeVersionCommand, rm as useInstanceAiReady, sF as isINodePropertyCollection, sR as Select_default, s_ as useCredentialsStore, si as useQuickConnect, sz as N8nText_default, vF as isCommunityPackageName, vi as useInstanceAiEditorCapability, vm as useExternalHooks, vp as useDataTableStore, vw as DATA_TABLE_NODES, wC as useDebounce, wD as VIEWS, wL as SectionHeader_default, wv as getInactiveCredentials, xm as useEditorContext, xy as AGENT_VIEW, xz as useI18n, yI as AlertDialog_default, yR as N8nCallout_default, zL as InlineAskAssistantButton_default, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { t as OnClickOutside } from "./components-D8eEjmuT.js";
import { n as CommunityNodeFooter_default, r as useInstalledCommunityPackage, t as CommunityNodeUpdateInfo_default } from "./CommunityNodeUpdateInfo-D0pc8FlH.js";
import { t as require_isEmpty } from "./isEmpty-Dl_2w2GF.js";
import { t as MASK } from "./maskSecret-AYkR0AqB.js";
import { c as AgentInfoPanel_default, i as AgentCapabilitiesSection_default, t as useAgentCapabilitiesActions } from "./useAgentCapabilitiesActions-Dl-9T7Nl.js";
import { o as useModelCatalog, r as parseModelString } from "./AgentModelSelector-Dw_fLbBx.js";
import { n as agentsEventBus } from "./agents.eventBus-q87E0068.js";
import { t as useAgentConfig } from "./useAgentConfig-CEBSYBOd.js";
import { t as useAgentReturnContextStore } from "./agentReturnContext.store-Bf5unCH_.js";
import { o as getProviderCredentialTypes } from "./menuItemId-IbgrhVKn.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-BtIBxPKW.js";
import { t as AgentChipButton_default } from "./AgentChipButton-CUf0Gbqb.js";
import { t as formatToolNameForDisplay } from "./toolDisplayName-CWePeLQD.js";
import { t as FreeAiCreditsCallout_default } from "./FreeAiCreditsCallout-C4J5jhsl.js";
import { t as useActions } from "./useActions-oHbNnFnD.js";
import { t as useInstallNode } from "./useInstallNode-WUab3R8T.js";
import { t as ContactAdministratorToInstall_default } from "./ContactAdministratorToInstall-6oP8D-1R.js";
import { n as useGatewayCreditsPromotion, r as QuickConnectBanner_default, t as GatewayCreditsPromotion_default } from "./GatewayCreditsPromotion-CTl5nUaY.js";
// src/features/ndv/panel/components/NDVSubConnections.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$6 = ["data-test-id"];
var _hoisted_2$4 = ["textContent"];
var _hoisted_3$2 = ["onClick"];
var _hoisted_4$2 = ["onClick"];
var _hoisted_5$1 = ["data-node-name"];
var _hoisted_6$1 = ["onClick"];
var NDVSubConnections_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NDVSubConnections",
	props: { rootNode: {} },
	emits: ["switchSelectedNode", "openConnectionNodeCreator"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const nodeTypesStore = useNodeTypesStore();
		const nodeHelpers = useNodeHelpers();
		const i18n = useI18n();
		const { debounce } = useDebounce();
		const emit = __emit;
		const possibleConnections = ref([]);
		const expandedGroups = ref([]);
		const shouldShowNodeInputIssues = ref(false);
		const nodeType = computed(() => nodeTypesStore.getNodeType(props.rootNode.type, props.rootNode.typeVersion));
		const nodeData = computed(() => workflowDocumentStore?.value?.getNodeByName(props.rootNode.name) ?? null);
		const ndvStore = injectNDVStore();
		const workflowObjectAccessors = computed(() => workflowDocumentStore?.value ? workflowDocumentStore.value.getWorkflowObjectAccessorSnapshot() : void 0);
		const nodeInputIssues = computed(() => {
			return (workflowObjectAccessors.value ? nodeHelpers.getNodeIssues(nodeType.value, props.rootNode, workflowObjectAccessors.value, [
				"typeUnknown",
				"parameters",
				"credentials"
			]) : void 0)?.input ?? {};
		});
		const connectedNodes = computed(() => {
			const typeIndexCounters = {};
			return possibleConnections.value.reduce((acc, connection) => {
				const typeIndex = typeIndexCounters[connection.type] ?? 0;
				typeIndexCounters[connection.type] = typeIndex + 1;
				const nodes = getINodesFromNames(((workflowDocumentStore?.value?.connectionsByDestinationNode[props.rootNode.name]?.[connection.type] ?? [])[typeIndex] ?? []).map((conn) => conn.node));
				const connectionKey = `${connection.type}-${typeIndex}`;
				return {
					...acc,
					[connectionKey]: nodes
				};
			}, {});
		});
		function getConnectionContext(connection, globalIndex) {
			let typeIndex = 0;
			for (let i = 0; i < globalIndex; i++) if (possibleConnections.value[i].type === connection.type) typeIndex++;
			return {
				connectionType: connection.type,
				typeIndex,
				key: `${connection.type}-${typeIndex}`
			};
		}
		function getConnectionKey(connection, globalIndex) {
			return getConnectionContext(connection, globalIndex).key;
		}
		function getConnectionConfig(connectionType, typeIndex) {
			return possibleConnections.value.filter((connection) => connection.type === connectionType).at(typeIndex);
		}
		function isMultiConnection(connectionContext) {
			return getConnectionConfig(connectionContext.connectionType, connectionContext.typeIndex)?.maxConnections !== 1;
		}
		function shouldShowConnectionTooltip(connectionContext) {
			return isMultiConnection(connectionContext) && !expandedGroups.value.includes(connectionContext.connectionType);
		}
		function expandConnectionGroup(connectionContext, isExpanded) {
			if (!isMultiConnection(connectionContext)) return;
			if (isExpanded) expandedGroups.value = [...expandedGroups.value, connectionContext.connectionType];
			else expandedGroups.value = expandedGroups.value.filter((g) => g !== connectionContext.connectionType);
		}
		function getINodesFromNames(names) {
			return names.map((name) => {
				const node = workflowDocumentStore?.value?.getNodeByName(name) ?? null;
				if (node) {
					const matchedNodeType = nodeTypesStore.getNodeType(node.type);
					if (matchedNodeType) {
						const issues = workflowObjectAccessors.value ? nodeHelpers.getNodeIssues(matchedNodeType, node, workflowObjectAccessors.value) : null;
						return {
							node,
							nodeType: matchedNodeType,
							issues: issues ? nodeHelpers.nodeIssuesToString(issues, node) : ""
						};
					}
				}
				return null;
			}).filter((n) => n !== null);
		}
		function hasInputIssues(connectionContext) {
			return shouldShowNodeInputIssues.value && (nodeInputIssues.value[connectionContext.connectionType] ?? []).length > 0;
		}
		function isNodeInputConfiguration(connectionConfig) {
			if (typeof connectionConfig === "string") return false;
			return "type" in connectionConfig;
		}
		function getPossibleSubInputConnections() {
			if (!nodeType.value || !props.rootNode || !workflowDocumentStore?.value) return [];
			return getNodeInputs({ expression: workflowDocumentStore.value.getExpressionHandler() }, props.rootNode, nodeType.value).filter((input) => {
				if (!isNodeInputConfiguration(input)) return false;
				return input.type !== "main";
			});
		}
		function onNodeClick(nodeName, connectionContext) {
			if (isMultiConnection(connectionContext) && !expandedGroups.value.includes(connectionContext.connectionType)) {
				expandConnectionGroup(connectionContext, true);
				return;
			}
			emit("switchSelectedNode", nodeName);
		}
		function onPlusClick(connectionContext) {
			const connectionNodes = connectedNodes.value[connectionContext.key];
			if (isMultiConnection(connectionContext) && !expandedGroups.value.includes(connectionContext.connectionType) && connectionNodes.length >= 1) {
				expandConnectionGroup(connectionContext, true);
				return;
			}
			emit("openConnectionNodeCreator", props.rootNode.name, connectionContext.connectionType, connectionContext.typeIndex);
		}
		function showNodeInputsIssues() {
			shouldShowNodeInputIssues.value = false;
			setTimeout(() => {
				shouldShowNodeInputIssues.value = true;
			}, 0);
		}
		watch([nodeData, () => ndvStore.value.activeNode], debounce(() => setTimeout(() => {
			expandedGroups.value = [];
			possibleConnections.value = getPossibleSubInputConnections();
		}, 0), { debounceTime: 1e3 }), { immediate: true });
		__expose({ showNodeInputsIssues });
		return (_ctx, _cache) => {
			return possibleConnections.value.length ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.container)
			}, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.connections),
				style: normalizeStyle(`--possible-connections: ${possibleConnections.value.length}`)
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(possibleConnections.value, (connection, index) => {
				return openBlock(), createElementBlock("div", {
					key: getConnectionKey(connection, index),
					"data-test-id": `subnode-connection-group-${getConnectionKey(connection, index)}`
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.connectionType) }, [createBaseVNode("span", {
					class: normalizeClass({
						[_ctx.$style.connectionLabel]: true,
						[_ctx.$style.hasIssues]: hasInputIssues(getConnectionContext(connection, index))
					}),
					textContent: toDisplayString(`${connection.displayName}${connection.required ? " *" : ""}`)
				}, null, 10, _hoisted_2$4), createVNode(unref(OnClickOutside), { onTrigger: ($event) => expandConnectionGroup(getConnectionContext(connection, index), false) }, {
					default: withCtx(() => [createBaseVNode("div", {
						ref_for: true,
						ref: "connectedNodesWrapper",
						class: normalizeClass({
							[_ctx.$style.connectedNodesWrapper]: true,
							[_ctx.$style.connectedNodesWrapperExpanded]: expandedGroups.value.includes(connection.type)
						}),
						style: normalizeStyle(`--nodes-length: ${connectedNodes.value[getConnectionKey(connection, index)].length}`),
						onClick: ($event) => expandConnectionGroup(getConnectionContext(connection, index), true)
					}, [(connectedNodes.value[getConnectionKey(connection, index)].length >= 1 ? connection.maxConnections !== 1 : true) ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass({
							[_ctx.$style.plusButton]: true,
							[_ctx.$style.hasIssues]: hasInputIssues(getConnectionContext(connection, index))
						}),
						onClick: ($event) => onPlusClick(getConnectionContext(connection, index))
					}, [createVNode(unref(N8nTooltip_default), {
						placement: "top",
						teleported: true,
						offset: 10,
						"show-after": 300,
						disabled: shouldShowConnectionTooltip(getConnectionContext(connection, index)) && connectedNodes.value[getConnectionKey(connection, index)].length >= 1
					}, {
						content: withCtx(() => [createTextVNode(" Add " + toDisplayString(connection.displayName) + " ", 1), hasInputIssues(getConnectionContext(connection, index)) ? (openBlock(), createBlock(TitledList_default, {
							key: 0,
							title: `${unref(i18n).baseText("node.issues")}:`,
							items: nodeInputIssues.value[connection.type]
						}, null, 8, ["title", "items"])) : createCommentVNode("", true)]),
						default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
							variant: "outline",
							size: "medium",
							icon: "plus",
							"data-test-id": `add-subnode-${getConnectionKey(connection, index)}`
						}, null, 8, ["data-test-id"])]),
						_: 2
					}, 1032, ["disabled"])], 10, _hoisted_4$2)) : createCommentVNode("", true), connectedNodes.value[getConnectionKey(connection, index)].length > 0 ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass({
							[_ctx.$style.connectedNodes]: true,
							[_ctx.$style.connectedNodesMultiple]: connectedNodes.value[getConnectionKey(connection, index)].length > 1
						})
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(connectedNodes.value[getConnectionKey(connection, index)], (node, nodeIndex) => {
						return openBlock(), createElementBlock("div", {
							key: node.node.name,
							class: normalizeClass({
								[_ctx.$style.nodeWrapper]: true,
								[_ctx.$style.hasIssues]: node.issues
							}),
							"data-test-id": "floating-subnode",
							"data-node-name": node.node.name,
							style: normalizeStyle(`--node-index: ${nodeIndex}`)
						}, [(openBlock(), createBlock(unref(N8nTooltip_default), {
							key: node.node.name,
							placement: "top",
							teleported: true,
							offset: 10,
							"show-after": 300,
							disabled: shouldShowConnectionTooltip(getConnectionContext(connection, index))
						}, {
							content: withCtx(() => [createTextVNode(toDisplayString(node.node.name) + " ", 1), node.issues ? (openBlock(), createBlock(TitledList_default, {
								key: 0,
								title: `${unref(i18n).baseText("node.issues")}:`,
								items: node.issues
							}, null, 8, ["title", "items"])) : createCommentVNode("", true)]),
							default: withCtx(() => [createBaseVNode("div", {
								class: normalizeClass(_ctx.$style.connectedNode),
								onClick: ($event) => onNodeClick(node.node.name, getConnectionContext(connection, index))
							}, [createVNode(NodeIcon_default, {
								"node-type": node.nodeType,
								"node-name": node.node.name,
								"tooltip-position": "top",
								size: 20,
								circle: ""
							}, null, 8, ["node-type", "node-name"])], 10, _hoisted_6$1)]),
							_: 2
						}, 1032, ["disabled"]))], 14, _hoisted_5$1);
					}), 128))], 2)) : createCommentVNode("", true)], 14, _hoisted_3$2)]),
					_: 2
				}, 1032, ["onTrigger"])], 2)], 8, _hoisted_1$6);
			}), 128))], 6)], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_lc89p_18",
	connections: "_connections_lc89p_26",
	connectionType: "_connectionType_lc89p_39",
	connectionLabel: "_connectionLabel_lc89p_46",
	hasIssues: "_hasIssues_lc89p_52",
	connectedNodesWrapper: "_connectedNodesWrapper_lc89p_56",
	plusButton: "_plusButton_lc89p_64",
	"horizontal-shake": "_horizontal-shake_lc89p_1",
	connectedNodesWrapperExpanded: "_connectedNodesWrapperExpanded_lc89p_82",
	connectedNodesMultiple: "_connectedNodesMultiple_lc89p_88",
	connectedNode: "_connectedNode_lc89p_56",
	connectedNodes: "_connectedNodes_lc89p_56",
	nodeWrapper: "_nodeWrapper_lc89p_127"
} }]]);
// src/app/composables/useNodeDocsUrl.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var useNodeDocsUrl = ({ nodeType: nodeTypeRef }) => {
	const packageName = computed(() => toValue(nodeTypeRef)?.name.split(".")[0] ?? "");
	const isCommunityNode = computed(() => {
		const nodeType = toValue(nodeTypeRef);
		if (nodeType) return isCommunityPackageName(nodeType.name);
		return false;
	});
	return { docsUrl: computed(() => {
		const nodeType = toValue(nodeTypeRef);
		if (!nodeType) return "";
		if (nodeType.documentationUrl?.startsWith("http")) return nodeType.documentationUrl;
		const utmParams = new URLSearchParams({
			utm_source: "n8n_app",
			utm_medium: "node_settings_modal-credential_link",
			utm_campaign: nodeType.name
		});
		const primaryDocUrl = nodeType.codex?.resources?.primaryDocumentation?.[0]?.url;
		if (primaryDocUrl) return `${primaryDocUrl}?${utmParams.toString()}`;
		if (isCommunityNode.value) return `${NPM_PACKAGE_DOCS_BASE_URL}${packageName.value}`;
		return `${BUILTIN_NODES_DOCS_URL}?${utmParams.toString()}`;
	}) };
};
// src/features/ndv/settings/components/NodeSettingsTabs.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var NodeSettingsTabs_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeSettingsTabs",
	props: {
		modelValue: { default: "params" },
		nodeType: { default: void 0 },
		pushRef: { default: "" },
		hideDocs: { type: Boolean },
		includeAction: { type: Boolean },
		includeCredential: { type: Boolean },
		hasCredentialIssue: {
			type: Boolean,
			default: false
		},
		hasNewerVersion: { type: Boolean },
		compact: { type: Boolean }
	},
	emits: ["update:model-value"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const externalHooks = useExternalHooks();
		const ndvStore = injectNDVStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const { docsUrl } = useNodeDocsUrl({ nodeType: () => props.nodeType });
		const activeNode = computed(() => ndvStore.value.activeNode);
		const nodeTypeName = computed(() => props.nodeType?.name);
		const { isCommunityNode, canUpdatePackage, hasUpdateAvailable } = useInstalledCommunityPackage(nodeTypeName);
		const packageName = computed(() => props.nodeType?.name.split(".")[0] ?? "");
		const documentationUrl = computed(() => {
			if (props.hideDocs) return "";
			return docsUrl.value;
		});
		const options = computed(() => {
			const ret = [];
			if (props.includeAction) ret.push({
				label: i18n.baseText("nodeSettings.action"),
				value: "action"
			});
			if (props.includeCredential) ret.push({
				label: i18n.baseText("nodeSettings.credential"),
				value: "credential",
				...props.hasCredentialIssue && {
					icon: "triangle-alert",
					iconPosition: "right",
					iconColor: "danger"
				}
			});
			ret.push({
				label: i18n.baseText(props.compact ? "nodeSettings.parametersShort" : "nodeSettings.parameters"),
				value: "params"
			}, {
				value: "settings",
				notification: canUpdatePackage.value && hasUpdateAvailable.value || props.hasNewerVersion ? true : void 0,
				label: i18n.baseText("nodeSettings.settings")
			});
			if (isCommunityNode.value) ret.push({
				label: i18n.baseText("generic.communityNode"),
				icon: "box",
				value: "communityNode",
				align: "right",
				tooltip: i18n.baseText("generic.communityNode.tooltip", { interpolate: {
					docURL: COMMUNITY_NODES_INSTALLATION_DOCS_URL,
					packageName: packageName.value
				} })
			});
			return ret;
		});
		function onDocsClick() {
			if (props.nodeType) {
				externalHooks.run("dataDisplay.onDocumentationUrlClick", {
					nodeType: props.nodeType,
					documentationUrl: documentationUrl.value
				});
				telemetry.track("User clicked ndv link", {
					node_type: activeNode.value?.type,
					workflow_id: workflowDocumentStore.value.workflowId,
					push_ref: props.pushRef,
					pane: NodeConnectionTypes.Main,
					type: "docs"
				});
			}
		}
		function onTabSelect(tab) {
			if (tab === "settings" && props.nodeType) telemetry.track("User viewed node settings", {
				node_type: props.nodeType.name,
				workflow_id: workflowDocumentStore.value.workflowId
			});
			if (tab === "settings" || tab === "params" || tab === "action" || tab === "credential") emit("update:model-value", tab);
		}
		function onTooltipClick(tab, event) {
			if (tab === "communityNode" && event.target.localName === "a") telemetry.track("user clicked cnr docs link", { source: "node details view" });
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Tabs_default), {
				options: options.value,
				"model-value": __props.modelValue,
				size: __props.compact ? "small" : "medium",
				class: normalizeClass(_ctx.$style.tabs),
				"onUpdate:modelValue": onTabSelect,
				onTooltipClick
			}, createSlots({ _: 2 }, [documentationUrl.value ? {
				name: "suffix",
				fn: withCtx(() => [createVNode(unref(N8nTooltip_default), {
					disabled: !__props.compact,
					content: unref(i18n).baseText("nodeSettings.docs"),
					placement: "bottom",
					"show-after": 100
				}, {
					default: withCtx(() => [createVNode(unref(N8nLink_default), {
						to: documentationUrl.value,
						"new-window": "",
						underline: false,
						theme: "text",
						class: normalizeClass(_ctx.$style.docsLink),
						"aria-label": __props.compact ? unref(i18n).baseText("nodeSettings.docs") : void 0,
						"data-test-id": "tab-docs",
						onClick: onDocsClick
					}, {
						default: withCtx(() => [__props.compact ? (openBlock(), createBlock(unref(N8nIcon_default), {
							key: 0,
							icon: "book-open",
							size: "small"
						})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.docs")) + " ", 1), createVNode(unref(N8nIcon_default), {
							icon: "external-link",
							size: "small"
						})], 64))]),
						_: 1
					}, 8, [
						"to",
						"class",
						"aria-label"
					])]),
					_: 1
				}, 8, ["disabled", "content"])]),
				key: "0"
			} : void 0]), 1032, [
				"options",
				"model-value",
				"size",
				"class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	tabs: "_tabs_1msxo_1",
	docsLink: "_docsLink_1msxo_5"
} }]]);
// src/features/ndv/settings/components/NodeSettingsHeader.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var NodeSettingsHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeSettingsHeader",
	props: {
		nodeName: {},
		hideExecute: { type: Boolean },
		hideDocs: { type: Boolean },
		hideTabs: { type: Boolean },
		disableExecute: { type: Boolean },
		executeButtonTooltip: {},
		selectedTab: {},
		nodeType: {},
		pushRef: {},
		hasNewerVersion: { type: Boolean }
	},
	emits: [
		"execute",
		"stop-execution",
		"tab-changed"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const i18n = useI18n();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const node = computed(() => workflowDocumentStore.value.getNodeByName(props.nodeName) ?? null);
		const { isExecuting, stopExecution } = useNodeExecution(node);
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.header) }, [
				!__props.hideTabs ? (openBlock(), createBlock(NodeSettingsTabs_default, {
					key: 0,
					"hide-docs": __props.hideDocs,
					"model-value": __props.selectedTab,
					"node-type": __props.nodeType,
					"push-ref": __props.pushRef,
					"has-newer-version": __props.hasNewerVersion,
					class: normalizeClass(_ctx.$style.tabs),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("tab-changed", $event))
				}, null, 8, [
					"hide-docs",
					"model-value",
					"node-type",
					"push-ref",
					"has-newer-version",
					"class"
				])) : createCommentVNode("", true),
				!__props.hideExecute && unref(isExecuting) ? (openBlock(), createBlock(unref(N8nIconButton_default), {
					key: 1,
					"data-test-id": "ndv-stop-execution-button",
					variant: "outline",
					icon: "square",
					size: "small",
					class: normalizeClass(_ctx.$style.stop),
					title: unref(i18n).baseText("nodeView.stopCurrentExecution"),
					onClick: unref(stopExecution)
				}, null, 8, [
					"class",
					"title",
					"onClick"
				])) : createCommentVNode("", true),
				!__props.hideExecute ? (openBlock(), createBlock(NodeExecuteButton_default, {
					key: 2,
					"data-test-id": "node-execute-button",
					"node-name": __props.nodeName,
					disabled: __props.disableExecute,
					tooltip: __props.executeButtonTooltip,
					class: normalizeClass(_ctx.$style.execute),
					size: "small",
					"telemetry-source": "parameters",
					onExecute: _cache[1] || (_cache[1] = ($event) => emit("execute")),
					onStopExecution: _cache[2] || (_cache[2] = ($event) => emit("stop-execution"))
				}, null, 8, [
					"node-name",
					"disabled",
					"tooltip",
					"class"
				])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_npdkt_1",
	tabs: "_tabs_npdkt_11",
	stop: "_stop_npdkt_15"
} }]]);
// src/features/ndv/settings/nodeVersionPicker.utils.ts
var import_isEmpty = /* @__PURE__ */ __toESM(require_isEmpty(), 1);
/**
* Returns the versions that the version picker lists, highest first, and the version to tag as latest.
* A hidden version, or a version above the latest one, is listed only when the node uses it.
*/
function getNodeVersionChoices(versions, isHidden, currentVersion, defaultVersion) {
	const visible = versions.filter((version) => !isHidden(version));
	const latest = defaultVersion !== void 0 && visible.includes(defaultVersion) ? defaultVersion : visible.length > 0 ? Math.max(...visible) : void 0;
	return {
		latest,
		listed: versions.filter((version) => version === currentVersion || !isHidden(version) && (latest === void 0 || version <= latest)).sort((a, b) => b - a)
	};
}
/** Returns the name of every password parameter, at any depth. */
function collectPasswordNames(properties, names = /* @__PURE__ */ new Set()) {
	for (const property of properties) if (isINodePropertyCollection(property)) collectPasswordNames(property.values, names);
	else if (isINodeProperties(property)) {
		if (property.typeOptions?.password) names.add(property.name);
		if (property.options) collectPasswordNames(property.options, names);
	}
	return names;
}
/**
* Returns the text that the version change banner shows for a value.
* `properties` are the parameters of the version that the value belongs to.
*/
function formatVersionChangeValue(value, path, properties, passwordNames) {
	const leaf = path.findLast((segment) => typeof segment === "string");
	if (typeof leaf === "string" && passwordNames.has(leaf)) return MASK;
	if (path.length === 1) for (const property of properties) {
		if (property.name !== path[0]) continue;
		const labelOf = (selected) => property.options?.find((item) => isINodePropertyOptions(item) && item.value === selected)?.name;
		if (property.type === "options") {
			const label = labelOf(value);
			if (label !== void 0) return label;
		}
		if (property.type === "multiOptions" && Array.isArray(value) && value.length > 0) {
			const labels = value.map(labelOf);
			if (!labels.includes(void 0)) return labels.join(", ");
		}
	}
	if (typeof value === "object") return JSON.stringify(value, (key, nested) => passwordNames.has(key) ? MASK : nested);
	return String(value);
}
/**
* Returns the first message for the assistant after a node version change.
* Pass only the texts that the version change banner shows. It masks password parameters only,
* so other values reach the assistant as typed.
*/
function buildVersionChangeAssistantMessage(summary) {
	const ask = summary.needsAttention.length > 0 ? "Help me set the parameters that still need a value." : "Help me decide what to do with the values that did not carry over.";
	const sections = [`I updated the ${JSON.stringify(summary.nodeName)} node from version ${summary.fromVersion} to version ${summary.toVersion}. ${ask}`];
	if (summary.needsAttention.length > 0) sections.push(["Fields that still need a value:", ...summary.needsAttention.map((label) => `- ${label}`)].join("\n"));
	if (summary.setAside.length > 0) sections.push(["Values that did not carry over:", ...summary.setAside.map(({ name, label, value }) => `- ${name === label ? JSON.stringify(label) : `${label} (${JSON.stringify(name)})`}: ${JSON.stringify(value)}`)].join("\n"));
	if (summary.changedDefaults.length > 0) sections.push(["Defaults that changed:", ...summary.changedDefaults.map(({ label, oldValue, newValue }) => `- ${label}: ${JSON.stringify(oldValue)} -> ${JSON.stringify(newValue)}`)].join("\n"));
	return sections.join("\n\n");
}
/**
* Returns the lookup keys of what the new version adds: a parameter path such as `options.timeout`,
* or `path=value` for a new dropdown value.
*/
function getNewParameterPaths(...args) {
	return getNodeVersionAdditions(...args).map((addition) => addition.kind === "parameter" ? addition.path : `${addition.path}=${addition.value}`);
}
/**
* Checks a parameter path from the panel against the new paths. A repeated collection puts an
* index in the path (`rows[0].timeout`), while the new paths have none (`rows.timeout`).
* A dropdown value comes after the first `=`. Leave it as it is.
*/
function isNewParameterPath(newPaths, path) {
	const eq = path.indexOf("=");
	if (eq === -1) return newPaths.has(path.replace(/\[\d+\](?=\.)/g, ""));
	return newPaths.has(path.slice(0, eq).replace(/\[\d+\](?=\.|$)/g, "") + path.slice(eq));
}
// src/features/ndv/settings/components/NodeVersionChangeBanner.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$5 = {
	key: 1,
	"data-test-id": "node-version-change-fix-with-assistant"
};
var NodeVersionChangeBanner_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeVersionChangeBanner",
	props: {
		node: {},
		nodeType: {},
		change: {},
		canUndo: { type: Boolean }
	},
	emits: ["undo"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const nodeTypesStore = useNodeTypesStore();
		const settingsStore = useSettingsStore();
		const { instanceAi } = useEditorContext();
		const instanceAiCapability = useInstanceAiEditorCapability();
		const instanceAiReady = useInstanceAiReady();
		const issues = computed(() => getNodeParametersIssues(props.nodeType.properties, {
			...props.node,
			disabled: false
		}, props.nodeType));
		const hasIssues = computed(() => issues.value !== null);
		const needsAttentionLabels = computed(() => [...new Set(props.nodeType.properties.filter((property) => getNodeParametersIssues([property], {
			...props.node,
			disabled: false
		}, props.nodeType)?.parameters).map(({ displayName }) => displayName))]);
		const unusedCredentials = computed(() => {
			const inactive = getInactiveCredentials(props.node, props.nodeType);
			return props.change.droppedCredentials.filter((type) => inactive.includes(type)).map((type) => ({
				type,
				name: props.node.credentials?.[type]?.name ?? type
			}));
		});
		const isDanger = computed(() => hasIssues.value || unusedCredentials.value.length > 0);
		const oldType = computed(() => nodeTypesStore.getNodeType(props.node.type, props.change.fromVersion));
		const oldProperties = computed(() => oldType.value?.properties ?? []);
		function format(value, path, properties, passwordNames = /* @__PURE__ */ new Set()) {
			if (path.length === 1 && typeof value === "boolean") return i18n.baseText(value ? "nodeSettings.versionChange.on" : "nodeSettings.versionChange.off");
			return formatVersionChangeValue(value, path, properties, passwordNames);
		}
		const isBlank = (value) => value === "" || value === null || value === void 0 || typeof value === "object" && (0, import_isEmpty.default)(value);
		const setAsideRows = computed(() => {
			const passwordNames = collectPasswordNames([...oldProperties.value, ...props.nodeType.properties]);
			return props.change.setAside.filter(({ value }) => !isBlank(value)).map(({ name, path, displayName, value }) => ({
				name,
				label: path.length === 1 ? displayName : name,
				value: oldType.value ? format(value, path, oldProperties.value, passwordNames) : MASK
			}));
		});
		const canFixWithAssistant = computed(() => (hasIssues.value || setAsideRows.value.length > 0) && instanceAi.value && instanceAiReady.value && settingsStore.isAiDataSharingEnabled && !!instanceAiCapability.openWorkflow);
		const changedDefaultRows = computed(() => {
			const passwordNames = collectPasswordNames([...oldProperties.value, ...props.nodeType.properties]);
			return props.change.changedDefaults.map(({ name, displayName, oldDefault, newDefault }) => ({
				name,
				label: displayName,
				oldValue: format(oldDefault, [name], oldProperties.value, passwordNames),
				newValue: format(newDefault, [name], props.nodeType.properties, passwordNames)
			}));
		});
		let isHandingOff = false;
		async function onFixWithAssistantClick() {
			if (isHandingOff) return;
			isHandingOff = true;
			try {
				await instanceAiCapability.openWorkflow?.("node_version_banner", {
					message: buildVersionChangeAssistantMessage({
						nodeName: props.node.name,
						fromVersion: props.change.fromVersion,
						toVersion: props.node.typeVersion,
						needsAttention: needsAttentionLabels.value,
						setAside: setAsideRows.value,
						changedDefaults: changedDefaultRows.value
					}),
					prefillType: "handoff_node_version_change"
				});
			} finally {
				isHandingOff = false;
			}
		}
		const headlineKey = computed(() => {
			if (hasIssues.value) return "nodeSettings.versionChange.setHighlighted";
			if (unusedCredentials.value.length > 0) return "nodeSettings.versionChange.setAuthentication";
			return setAsideRows.value.length > 0 ? "nodeSettings.versionChange.updated" : "nodeSettings.versionChange.allSet";
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: isDanger.value ? "danger" : "success",
				iconless: "",
				"aria-atomic": "false",
				"data-test-id": "node-version-change-banner"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(unref(N8nIcon_default), {
					icon: isDanger.value ? "triangle-alert" : "circle-check",
					class: normalizeClass([_ctx.$style.icon, isDanger.value ? _ctx.$style.dangerIcon : _ctx.$style.successIcon])
				}, null, 8, ["icon", "class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.headline) }, [createBaseVNode("div", null, toDisplayString(unref(i18n).baseText(headlineKey.value, { interpolate: { version: String(__props.node.typeVersion) } })), 1), __props.canUndo || canFixWithAssistant.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.actions)
					}, [__props.canUndo ? (openBlock(), createBlock(unref(N8nButton_default), {
						key: 0,
						variant: "outline",
						size: "xsmall",
						"aria-label": unref(i18n).baseText("nodeSettings.versionChange.undoAriaLabel"),
						"data-test-id": "node-version-change-undo",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("undo"))
					}, {
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "undo-2",
							size: "xsmall"
						}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.undo")), 1)]),
						_: 1
					}, 8, ["aria-label"])) : createCommentVNode("", true), canFixWithAssistant.value ? (openBlock(), createElementBlock("div", _hoisted_1$5, [createVNode(unref(InlineAskAssistantButton_default), {
						label: unref(i18n).baseText("nodeSettings.versionChange.fixWithAssistant"),
						onClick: onFixWithAssistantClick
					}, null, 8, ["label"])])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true)], 2),
					needsAttentionLabels.value.length > 0 ? (openBlock(), createElementBlock("details", {
						key: 0,
						class: normalizeClass(_ctx.$style.bucket),
						"data-test-id": "node-version-change-needs-attention"
					}, [createBaseVNode("summary", { class: normalizeClass(_ctx.$style.summary) }, [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.needsAttention.summary", {
						adjustToNumber: needsAttentionLabels.value.length,
						interpolate: { count: needsAttentionLabels.value.length }
					})) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "chevron-down",
						size: "small",
						class: normalizeClass(_ctx.$style.chevron)
					}, null, 8, ["class"])], 2), createBaseVNode("ul", {
						class: normalizeClass(_ctx.$style.rows),
						role: "list"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(needsAttentionLabels.value, (label) => {
						return openBlock(), createElementBlock("li", {
							key: label,
							class: normalizeClass(_ctx.$style.row)
						}, [createBaseVNode("span", null, toDisplayString(label), 1)], 2);
					}), 128))], 2)], 2)) : createCommentVNode("", true),
					setAsideRows.value.length > 0 ? (openBlock(), createElementBlock("details", {
						key: 1,
						class: normalizeClass(_ctx.$style.bucket),
						"data-test-id": "node-version-change-set-aside"
					}, [createBaseVNode("summary", { class: normalizeClass(_ctx.$style.summary) }, [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.setAside.summary", {
						adjustToNumber: setAsideRows.value.length,
						interpolate: { count: setAsideRows.value.length }
					})) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "chevron-down",
						size: "small",
						class: normalizeClass(_ctx.$style.chevron)
					}, null, 8, ["class"])], 2), createBaseVNode("ul", {
						class: normalizeClass(_ctx.$style.rows),
						role: "list"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(setAsideRows.value, (row) => {
						return openBlock(), createElementBlock("li", {
							key: row.name,
							class: normalizeClass(_ctx.$style.row)
						}, [createBaseVNode("span", null, toDisplayString(row.label), 1), createBaseVNode("span", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(row.value), 3)], 2);
					}), 128))], 2)], 2)) : createCommentVNode("", true),
					changedDefaultRows.value.length > 0 ? (openBlock(), createElementBlock("details", {
						key: 2,
						class: normalizeClass(_ctx.$style.bucket),
						"data-test-id": "node-version-change-defaults"
					}, [createBaseVNode("summary", { class: normalizeClass(_ctx.$style.summary) }, [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.changedDefaults.summary", {
						adjustToNumber: changedDefaultRows.value.length,
						interpolate: { count: changedDefaultRows.value.length }
					})) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "chevron-down",
						size: "small",
						class: normalizeClass(_ctx.$style.chevron)
					}, null, 8, ["class"])], 2), createBaseVNode("ul", {
						class: normalizeClass(_ctx.$style.rows),
						role: "list"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(changedDefaultRows.value, (row) => {
						return openBlock(), createElementBlock("li", {
							key: row.name,
							class: normalizeClass(_ctx.$style.row)
						}, [
							createBaseVNode("span", null, toDisplayString(row.label), 1),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(row.oldValue), 3),
							_cache[1] || (_cache[1] = createBaseVNode("span", null, "→", -1)),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(row.newValue), 3)
						], 2);
					}), 128))], 2)], 2)) : createCommentVNode("", true),
					__props.change.removedConnections.length > 0 ? (openBlock(), createElementBlock("details", {
						key: 3,
						class: normalizeClass(_ctx.$style.bucket),
						"data-test-id": "node-version-change-connections"
					}, [createBaseVNode("summary", { class: normalizeClass(_ctx.$style.summary) }, [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.removedConnections.summary", {
						adjustToNumber: __props.change.removedConnections.length,
						interpolate: { count: __props.change.removedConnections.length }
					})) + " ", 1), createVNode(unref(N8nIcon_default), {
						icon: "chevron-down",
						size: "small",
						class: normalizeClass(_ctx.$style.chevron)
					}, null, 8, ["class"])], 2), createBaseVNode("ul", {
						class: normalizeClass(_ctx.$style.rows),
						role: "list"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.change.removedConnections, (pair, index) => {
						return openBlock(), createElementBlock("li", {
							key: index,
							class: normalizeClass(_ctx.$style.row)
						}, [
							createBaseVNode("span", null, toDisplayString(pair[0].node), 1),
							_cache[2] || (_cache[2] = createBaseVNode("span", null, "→", -1)),
							createBaseVNode("span", null, toDisplayString(pair[1].node), 1)
						], 2);
					}), 128))], 2)], 2)) : createCommentVNode("", true),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unusedCredentials.value, (credential) => {
						return openBlock(), createElementBlock("div", {
							key: credential.type,
							"data-test-id": "node-version-change-unused-credential"
						}, [createVNode(unref(I18nT), {
							keypath: "nodeSettings.versionChange.unusedCredential",
							tag: "span",
							scope: "global"
						}, {
							name: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(credential.name), 3)]),
							_: 2
						}, 1024)]);
					}), 128)),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.hint) }, toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.behavior")), 3)
				], 2)], 2)]),
				_: 1
			}, 8, ["theme"]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_9tbih_7",
	headline: "_headline_9tbih_13",
	actions: "_actions_9tbih_20",
	icon: "_icon_9tbih_26",
	dangerIcon: "_dangerIcon_9tbih_31",
	successIcon: "_successIcon_9tbih_35",
	body: "_body_9tbih_39",
	summary: "_summary_9tbih_48",
	bucket: "_bucket_9tbih_64",
	chevron: "_chevron_9tbih_64",
	hint: "_hint_9tbih_68",
	rows: "_rows_9tbih_72",
	row: "_row_9tbih_72",
	chip: "_chip_9tbih_88"
} }]]);
// src/features/ndv/settings/components/NodeVersionPicker.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var NodeVersionPicker_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeVersionPicker",
	props: {
		nodeName: {},
		currentVersion: {},
		latest: {},
		versions: {},
		disabled: { type: Boolean }
	},
	emits: ["update"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const pendingVersion = ref();
		const isConfirmOpen = ref(false);
		const label = computed(() => i18n.baseText("nodeSettings.versionPicker.label", { interpolate: { node: props.nodeName } }));
		const hasDisabledVersion = computed(() => props.versions.some((version) => version < props.currentVersion));
		const items = computed(() => {
			const toItem = (version) => ({
				value: version,
				label: String(version),
				disabled: version < props.currentVersion
			});
			const recommended = props.latest !== void 0 && props.latest >= props.currentVersion ? props.latest : void 0;
			return [{
				type: "group",
				label: i18n.baseText("generic.recommended"),
				items: props.versions.filter((version) => version === recommended).map(toItem)
			}, {
				type: "group",
				label: i18n.baseText("nodeSettings.versionPicker.previousVersions"),
				items: props.versions.filter((version) => version !== recommended).map(toItem)
			}].filter((group) => group.items.length > 0);
		});
		function onSelect(version) {
			if (typeof version !== "number" || version === props.currentVersion) return;
			pendingVersion.value = version;
			isConfirmOpen.value = true;
		}
		function onConfirm() {
			if (!isConfirmOpen.value || pendingVersion.value === void 0) return;
			isConfirmOpen.value = false;
			emit("update", pendingVersion.value);
		}
		function onOpenChange(open) {
			if (!open) isConfirmOpen.value = false;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.picker) }, [createVNode(unref(N8nInputLabel_default), {
				label: label.value,
				bold: false,
				size: "small",
				color: "text-dark"
			}, {
				default: withCtx(() => [createVNode(unref(Select_default), {
					"model-value": __props.currentVersion,
					items: items.value,
					disabled: __props.disabled,
					size: "small",
					"aria-label": label.value,
					"data-test-id": "node-version-select",
					"onUpdate:modelValue": onSelect
				}, createSlots({
					"item-label": withCtx(({ item }) => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.item) }, [
						createTextVNode(toDisplayString(item.label) + " ", 1),
						item.value === __props.latest ? (openBlock(), createBlock(unref(N8nBadge_default), { key: 0 }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.latest")), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						item.value === __props.currentVersion ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							tag: "span",
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionPicker.current")), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					], 2)]),
					_: 2
				}, [hasDisabledVersion.value ? {
					name: "footer",
					fn: withCtx(() => [createVNode(unref(N8nText_default), {
						tag: "div",
						size: "small",
						color: "text-light",
						class: normalizeClass(_ctx.$style.footer)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionPicker.olderDisabled")), 1)]),
						_: 1
					}, 8, ["class"])]),
					key: "0"
				} : void 0]), 1032, [
					"model-value",
					"items",
					"disabled",
					"aria-label"
				])]),
				_: 1
			}, 8, ["label"]), createVNode(unref(AlertDialog_default), {
				open: isConfirmOpen.value,
				title: unref(i18n).baseText("nodeSettings.versionPicker.confirm.title", { interpolate: {
					node: __props.nodeName,
					version: String(pendingVersion.value)
				} }),
				description: unref(i18n).baseText("nodeSettings.versionPicker.confirm.carryOver"),
				"action-label": unref(i18n).baseText("generic.update"),
				"cancel-label": unref(i18n).baseText("generic.cancel"),
				onAction: onConfirm,
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createVNode(unref(N8nText_default), {
					tag: "p",
					size: "small"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionPicker.confirm.undo")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"title",
				"description",
				"action-label",
				"cancel-label"
			])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	picker: "_picker_p1hc2_1",
	item: "_item_p1hc2_6",
	footer: "_footer_p1hc2_12"
} }]]);
// src/features/ndv/settings/components/NodeWebhooks.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$4 = {
	key: 0,
	class: "webhooks"
};
var _hoisted_2$3 = ["title"];
var _hoisted_3$1 = {
	key: 0,
	class: "node-webhooks"
};
var _hoisted_4$1 = {
	key: 0,
	class: "url-selection"
};
var _hoisted_5 = { class: "webhook-wrapper" };
var _hoisted_6 = {
	key: 0,
	class: "http-field"
};
var _hoisted_7 = { class: "http-method" };
var _hoisted_8 = { class: "url-field" };
var _hoisted_9 = ["onClick"];
// src/features/ndv/settings/components/NodeWebhooks.vue
var NodeWebhooks_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeWebhooks",
	props: {
		node: {},
		nodeTypeDescription: {}
	},
	setup(__props) {
		const props = __props;
		const clipboard = useClipboard();
		const workflowHelpers = useWorkflowHelpers();
		const toast = useToast();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const isMinimized = ref(props.nodeTypeDescription && !OPEN_URL_PANEL_TRIGGER_NODE_TYPES.includes(props.nodeTypeDescription.name));
		const showUrlFor = ref("test");
		const isProductionOnly = computed(() => {
			return props.nodeTypeDescription && PRODUCTION_ONLY_TRIGGER_NODE_TYPES.includes(props.nodeTypeDescription.name);
		});
		const urlOptions = computed(() => [...isProductionOnly.value ? [] : [{
			label: baseText.value.testUrl,
			value: "test"
		}], {
			label: baseText.value.productionUrl,
			value: "production"
		}]);
		const webhooksNode = computed(() => {
			if (props.nodeTypeDescription?.webhooks === void 0) return [];
			return props.nodeTypeDescription.webhooks.filter((webhookData) => webhookData.restartWebhook !== true);
		});
		const visibleWebhookUrls = computedAsync(async () => {
			const urlFor = showUrlFor.value;
			const node = props.node;
			const result = [];
			for (const webhook of webhooksNode.value) {
				let isVisible = !webhook.ndvHideUrl;
				if (typeof webhook.ndvHideUrl === "string") isVisible = !await workflowHelpers.getWebhookExpressionValue(webhook, "ndvHideUrl");
				if (!isVisible) continue;
				let url = "";
				if (node) url = await workflowHelpers.getWebhookUrl(webhook, node, isProductionOnly.value ? "production" : urlFor);
				let isMethodVisible = !webhook.ndvHideMethod;
				try {
					const method = await workflowHelpers.getWebhookExpressionValue(webhook, "httpMethod", false);
					if (Array.isArray(method) && method.length !== 1) isMethodVisible = false;
					else if (typeof webhook.ndvHideMethod === "string") isMethodVisible = !await workflowHelpers.getWebhookExpressionValue(webhook, "ndvHideMethod");
				} catch {}
				let httpMethod = "";
				try {
					const method = await workflowHelpers.getWebhookExpressionValue(webhook, "httpMethod", false);
					httpMethod = Array.isArray(method) ? method[0] : method;
				} catch {}
				result.push({
					webhook,
					url,
					httpMethod,
					isMethodVisible
				});
			}
			return result;
		}, []);
		const baseText = computed(() => {
			switch (props.nodeTypeDescription?.name) {
				case CHAT_TRIGGER_NODE_TYPE: return {
					toggleTitle: i18n.baseText("nodeWebhooks.webhookUrls.chatTrigger"),
					clickToDisplay: i18n.baseText("nodeWebhooks.clickToDisplayWebhookUrls.formTrigger"),
					clickToHide: i18n.baseText("nodeWebhooks.clickToHideWebhookUrls.chatTrigger"),
					clickToCopy: i18n.baseText("nodeWebhooks.clickToCopyWebhookUrls.chatTrigger"),
					testUrl: i18n.baseText("nodeWebhooks.testUrl"),
					productionUrl: i18n.baseText("nodeWebhooks.productionUrl"),
					copyTitle: i18n.baseText("nodeWebhooks.showMessage.title.chatTrigger"),
					copyMessage: i18n.baseText("nodeWebhooks.showMessage.message.chatTrigger")
				};
				case FORM_TRIGGER_NODE_TYPE: return {
					toggleTitle: i18n.baseText("nodeWebhooks.webhookUrls.formTrigger"),
					clickToDisplay: i18n.baseText("nodeWebhooks.clickToDisplayWebhookUrls.formTrigger"),
					clickToHide: i18n.baseText("nodeWebhooks.clickToHideWebhookUrls.formTrigger"),
					clickToCopy: i18n.baseText("nodeWebhooks.clickToCopyWebhookUrls.formTrigger"),
					testUrl: i18n.baseText("nodeWebhooks.testUrl"),
					productionUrl: i18n.baseText("nodeWebhooks.productionUrl"),
					copyTitle: i18n.baseText("nodeWebhooks.showMessage.title.formTrigger"),
					copyMessage: i18n.baseText("nodeWebhooks.showMessage.message.formTrigger")
				};
				case MCP_TRIGGER_NODE_TYPE: return {
					toggleTitle: i18n.baseText("nodeWebhooks.webhookUrls.mcpTrigger"),
					clickToDisplay: i18n.baseText("nodeWebhooks.clickToDisplayWebhookUrls.mcpTrigger"),
					clickToHide: i18n.baseText("nodeWebhooks.clickToHideWebhookUrls.mcpTrigger"),
					clickToCopy: i18n.baseText("nodeWebhooks.clickToCopyWebhookUrls.mcpTrigger"),
					testUrl: i18n.baseText("nodeWebhooks.testUrl"),
					productionUrl: i18n.baseText("nodeWebhooks.productionUrl"),
					copyTitle: i18n.baseText("nodeWebhooks.showMessage.title.mcpTrigger"),
					copyMessage: void 0
				};
				default: return {
					toggleTitle: i18n.baseText("nodeWebhooks.webhookUrls"),
					clickToDisplay: i18n.baseText("nodeWebhooks.clickToDisplayWebhookUrls"),
					clickToHide: i18n.baseText("nodeWebhooks.clickToHideWebhookUrls"),
					clickToCopy: i18n.baseText("nodeWebhooks.clickToCopyWebhookUrls"),
					testUrl: i18n.baseText("nodeWebhooks.testUrl"),
					productionUrl: i18n.baseText("nodeWebhooks.productionUrl"),
					copyTitle: i18n.baseText("nodeWebhooks.showMessage.title"),
					copyMessage: void 0
				};
			}
		});
		function copyWebhookUrl(item) {
			clipboard.copy(item.url);
			toast.showMessage({
				title: baseText.value.copyTitle,
				message: baseText.value.copyMessage,
				type: "success"
			});
			telemetry.track("User copied webhook URL", {
				pane: "parameters",
				type: `${showUrlFor.value} url`
			});
		}
		watch(() => props.node, () => {
			isMinimized.value = props.nodeTypeDescription && !OPEN_URL_PANEL_TRIGGER_NODE_TYPES.includes(props.nodeTypeDescription.name);
		});
		return (_ctx, _cache) => {
			return webhooksNode.value.length && unref(visibleWebhookUrls).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_1$4, [createBaseVNode("div", {
				class: normalizeClass(["clickable headline", { expanded: !isMinimized.value }]),
				title: isMinimized.value ? baseText.value.clickToDisplay : baseText.value.clickToHide,
				onClick: _cache[0] || (_cache[0] = ($event) => isMinimized.value = !isMinimized.value)
			}, [createVNode(unref(N8nIcon_default), {
				icon: "chevron-right",
				class: "minimize-button minimize-icon"
			}), createTextVNode(" " + toDisplayString(baseText.value.toggleTitle), 1)], 10, _hoisted_2$3), createVNode(unref(ElCollapseTransition), null, {
				default: withCtx(() => [!isMinimized.value ? (openBlock(), createElementBlock("div", _hoisted_3$1, [!isProductionOnly.value ? (openBlock(), createElementBlock("div", _hoisted_4$1, [createVNode(unref(ElRow), null, {
					default: withCtx(() => [createVNode(unref(ElCol), { span: 24 }, {
						default: withCtx(() => [createVNode(unref(N8nSegmentControl_default), {
							modelValue: showUrlFor.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showUrlFor.value = $event),
							options: urlOptions.value
						}, null, 8, ["modelValue", "options"])]),
						_: 1
					})]),
					_: 1
				})])) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(visibleWebhookUrls), (item, index) => {
					return openBlock(), createBlock(unref(N8nTooltip_default), {
						key: index,
						class: "item",
						content: baseText.value.clickToCopy,
						placement: "left"
					}, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_5, [item.isMethodVisible ? (openBlock(), createElementBlock("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, toDisplayString(item.httpMethod), 1)])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", {
							class: "webhook-url left-ellipsis clickable",
							onClick: ($event) => copyWebhookUrl(item)
						}, toDisplayString(item.url), 9, _hoisted_9)])])]),
						_: 2
					}, 1032, ["content"]);
				}), 128))])) : createCommentVNode("", true)]),
				_: 1
			})])) : createCommentVNode("", true);
		};
	}
}), [["__scopeId", "data-v-bb0652a3"]]);
// src/features/agents/utils/capabilitySummaryTools.ts
/**
* Shape stored tool configs like a capability summary's `tools` so surfaces
* (canvas card chips, NDV summaries) reuse the saved-agent rendering. Stored
* shapes are unvalidated until execution (JsonColumn rows, imported/hand-edited
* node parameters), so malformed entries are skipped instead of crashing the
* render. Custom tools carry only an id — pass `resolveCustomToolName` where a
* source of names (the agent record) is available.
*/
function toCapabilitySummaryTools(tools, resolveCustomToolName) {
	return (tools ?? []).flatMap((tool) => {
		if (tool.type === "node") {
			if (!tool.node) return [];
			return [{
				type: "node",
				name: tool.name,
				nodeType: tool.node.nodeType,
				nodeTypeVersion: tool.node.nodeTypeVersion
			}];
		}
		if (tool.type === "workflow") return [{
			type: "workflow",
			name: tool.name ?? tool.workflow
		}];
		if (tool.type === "custom") return [{
			type: "custom",
			name: resolveCustomToolName?.(tool.id) ?? tool.id
		}];
		return [];
	});
}
var INLINE_AGENT_PARAMETER_NAME = "inlineAgent";
/** Missing/unknown values resolve to 'referenced' — pre-switch nodes have no stored agentSource. */
function readAgentSource(node) {
	return node?.parameters?.["agentSource"] === "inline" ? "inline" : "referenced";
}
function readInlineAgentParameter(node) {
	const raw = node?.parameters?.[INLINE_AGENT_PARAMETER_NAME];
	if (raw && typeof raw === "object" && typeof raw.config === "object") return raw;
	return null;
}
var DEFAULT_INLINE_AGENT_NAME = "AI Agent";
var DEFAULT_INLINE_AGENT_INSTRUCTIONS = "You are a helpful agent";
/** Seed for a node that switches to inline mode before any agent is defined. */
function createDefaultInlineAgent() {
	return { config: {
		name: DEFAULT_INLINE_AGENT_NAME,
		model: "",
		instructions: DEFAULT_INLINE_AGENT_INSTRUCTIONS
	} };
}
/**
* Mirror of the backend's `generateAgentResourceId('skill', …)` for inline
* agents, whose skill ids are minted client-side (there is no entity to POST
* to). Same `skill_<nanoid>` format, same collision retry.
*/
function generateInlineSkillId(existingIds = []) {
	const existing = new Set(existingIds);
	for (let attempt = 0; attempt < 10; attempt++) {
		const id = `skill_${generateNanoId()}`;
		if (!existing.has(id)) return id;
	}
	throw new Error("Could not generate unique skill id");
}
/**
* Shape an inline config like a saved agent's capability summary so surfaces
* (canvas card chips, model row) can reuse the saved-agent rendering.
*/
function inlineAgentToCapabilitySummary(nodeId, inlineAgent) {
	const { config } = inlineAgent;
	const parsedModel = config.model ? parseModelString(config.model) : null;
	const skillBodies = inlineAgent.skills ?? {};
	const skillRefs = (Array.isArray(config.skills) ? config.skills : []).filter((ref) => typeof ref?.id === "string" && ref.id !== "");
	return {
		id: `inline:${nodeId}`,
		name: config.name,
		model: parsedModel ? {
			provider: parsedModel.provider,
			model: parsedModel.name
		} : null,
		channels: [],
		tools: toCapabilitySummaryTools(config.tools),
		mcpServers: (config.mcpServers ?? []).map((server) => ({ name: server.name })),
		skills: skillRefs.map((ref) => ({
			id: ref.id,
			name: (Object.hasOwn(skillBodies, ref.id) ? skillBodies[ref.id]?.name : void 0) ?? ref.id
		})),
		tasks: []
	};
}
// src/features/ndv/agents/composables/useInlineAgentConfig.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* The keys an inline agent may define — mirrors `InlineAgentJsonConfigSchema`
* (strict on the backend). The shared panels can emit out-of-scope keys (e.g.
* model changes normalize `config.webSearch`/`providerTools`); persisting them
* would make the node fail validation at execution time.
*/
var INLINE_CONFIG_KEYS = [
	"name",
	"model",
	"credential",
	"instructions",
	"tools",
	"mcpServers",
	"skills"
];
function pickInlineConfigKeys(source) {
	const picked = {};
	for (const key of INLINE_CONFIG_KEYS) if (key in source && source[key] !== void 0) picked[key] = source[key];
	return picked;
}
/**
* Keep only skill bodies whose id is still referenced by the config — the
* write-time mirror of the backend's `removeUnreferencedSkills`. Removing a
* skill ref therefore GCs its body in the same parameter write. The `skills`
* key is omitted entirely when empty so params without skills stay
* byte-identical to their pre-skills shape.
*/
function withPrunedSkillBodies(config, bodies) {
	const refIds = new Set((config.skills ?? []).map((ref) => ref.id));
	const kept = Object.fromEntries(Object.entries(bodies).filter(([id]) => refIds.has(id)));
	return {
		config,
		...Object.keys(kept).length > 0 ? { skills: kept } : {}
	};
}
/**
* Editing adapter for an *inline* agent — the definition embedded in the
* MessageAnAgent node's hidden `inlineAgent` parameter. Unlike the referenced
* orchestrator there is no fetching and no autosave: reads come straight from
* the node's parameters, and writes ride the standard parameter pipeline
* (`ndvEventBus` → `NodeSettings.valueChanged`), which gives workflow dirty
* state, save-with-workflow, versioning, and duplication/export fidelity.
*/
function useInlineAgentConfig(activeNode, options = {}) {
	const isAgentNode = computed(() => isAgentNodeV2(toValue(activeNode)));
	const projectId = useAgentScopeProjectId();
	/**
	* The effective inline definition: the stored parameter, or a display-only
	* default while the parameter is still empty. The default is NOT written
	* back on read — only the first real edit persists it — so merely opening
	* an inline-mode node never dirties the workflow.
	*/
	const inlineAgent = computed(() => {
		const node = toValue(activeNode);
		if (!node || !isAgentNode.value) return null;
		if (readAgentSource(node) !== "inline") return null;
		return readInlineAgentParameter(node) ?? createDefaultInlineAgent();
	});
	const localConfig = computed(() => inlineAgent.value?.config ?? null);
	/** Skill bodies from the node parameter — the inline stand-in for `agent.skills`. */
	const skillBodies = computed(() => inlineAgent.value?.skills ?? {});
	/**
	* Host identity for the capability modals' confirm guards: a late confirm
	* must not write onto a different node the user switched to meanwhile.
	*/
	const hostId = computed(() => {
		const node = toValue(activeNode);
		return node && isAgentNode.value ? `inline:${node.id}` : "";
	});
	function writeInlineAgent(node, value) {
		ndvEventBus.emit("updateParameterValue", {
			name: `parameters.${INLINE_AGENT_PARAMETER_NAME}`,
			value,
			node: node.name
		});
	}
	/** Write the merged definition to the node parameter (standard pipeline). */
	function scheduleConfigUpdate(updates) {
		const node = toValue(activeNode);
		if (!node || !isAgentNode.value) return;
		const current = readInlineAgentParameter(node) ?? createDefaultInlineAgent();
		writeInlineAgent(node, withPrunedSkillBodies(pickInlineConfigKeys({
			...deepCopy(current.config),
			...deepCopy(pickInlineConfigKeys(updates))
		}), deepCopy(current.skills ?? {})));
	}
	/** Mint an id and land the body + its config ref in one parameter write. */
	function createInlineSkill(skill) {
		const node = toValue(activeNode);
		if (!node || !isAgentNode.value) return;
		const current = readInlineAgentParameter(node) ?? createDefaultInlineAgent();
		const skillId = generateInlineSkillId(Object.keys(current.skills ?? {}));
		writeInlineAgent(node, withPrunedSkillBodies(pickInlineConfigKeys({
			...deepCopy(current.config),
			skills: [...current.config.skills ?? [], {
				type: "skill",
				id: skillId
			}]
		}), {
			...deepCopy(current.skills ?? {}),
			[skillId]: deepCopy(skill)
		}));
	}
	/** Body-only update; the ref is unchanged so the config carries over as-is. */
	function updateInlineSkill(skillId, skill) {
		const node = toValue(activeNode);
		if (!node || !isAgentNode.value) return;
		const current = readInlineAgentParameter(node) ?? createDefaultInlineAgent();
		if (!(current.config.skills ?? []).some((ref) => ref.id === skillId)) return;
		writeInlineAgent(node, withPrunedSkillBodies(pickInlineConfigKeys(deepCopy(current.config)), {
			...deepCopy(current.skills ?? {}),
			[skillId]: deepCopy(skill)
		}));
	}
	const agent = ref(null);
	const connectedTriggers = ref([]);
	return {
		isAgentNode,
		projectId,
		hostId,
		localConfig,
		scheduleConfigUpdate,
		actions: useAgentCapabilitiesActions({
			localConfig,
			agent,
			projectId,
			agentId: hostId,
			connectedTriggers,
			scheduleConfigUpdate,
			scheduleSkillSave: () => {},
			localSkills: {
				bodies: skillBodies,
				createSkill: createInlineSkill,
				updateSkill: updateInlineSkill
			},
			supportsToolApproval: false,
			telemetry: options.telemetry
		})
	};
}
// src/features/agents/composables/useAgentNavigation.ts
/**
* Navigates into the agent feature while remembering the workflow + node the
* user came from, so `AgentView` can render a "Back to workflow" banner.
*/
function useAgentNavigation() {
	const router = useRouter();
	const workflowId = useWorkflowId();
	const routeWorkflowId = useRouteWorkflowId();
	const workflowsStore = useWorkflowsStore();
	const returnContext = useAgentReturnContextStore();
	/**
	* Pass `originNodeId` ONLY when the trip starts from the node's NDV: a set
	* node id makes "Back to workflow" reopen that node's NDV. Canvas-initiated
	* trips omit it so the return lands on the canvas.
	*/
	function rememberOrigin(agentId, originNodeId) {
		const currentRoute = router.currentRoute.value;
		const wfId = workflowId.value || workflowsStore.workflowId;
		if (!wfId) return;
		const isEmbeddedWorkflow = wfId !== routeWorkflowId.value;
		if (!isEmbeddedWorkflow && workflowsStore.isNewWorkflow) return;
		returnContext.set({
			workflowId: wfId,
			nodeId: originNodeId ?? "",
			agentId,
			...isEmbeddedWorkflow ? { returnPath: currentRoute.fullPath } : {}
		});
	}
	async function navigateWithOrigin(name, projectId, agentId, originNodeId) {
		rememberOrigin(agentId, originNodeId);
		try {
			if (await router.push({
				name,
				params: {
					projectId,
					agentId
				}
			})) returnContext.clear();
		} catch (error) {
			returnContext.clear();
			throw error;
		}
	}
	async function openBuilder(projectId, agentId, originNodeId) {
		await navigateWithOrigin(AGENT_BUILDER_VIEW, projectId, agentId, originNodeId);
	}
	async function openAgent(projectId, agentId, originNodeId) {
		await navigateWithOrigin(AGENT_VIEW, projectId, agentId, originNodeId);
	}
	return {
		rememberOrigin,
		openBuilder,
		openAgent
	};
}
// src/features/ndv/agents/composables/useReferencedAgentSummary.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Read-only view of the *saved agent* referenced by the AI Agent node, for the
* NDV's summary section. Fetches the config + agent record and keeps them
* fresh across node switches and cross-surface writes (Agent Builder edits) —
* but never writes anything itself: the shared agent is edited only in the
* builder.
*/
function useReferencedAgentSummary(activeNode) {
	const rootStore = useRootStore();
	const settingsStore = useSettingsStore();
	const nav = useAgentNavigation();
	const agentsDisabled = computed(() => !settingsStore.isAgentsEnabled);
	const isAgentNode = computed(() => isAgentNodeV2(toValue(activeNode)));
	const projectId = useAgentScopeProjectId();
	const agentId = computed(() => {
		if (!isAgentNode.value) return "";
		const node = toValue(activeNode);
		if (readAgentSource(node) === "inline") return "";
		const param = node?.parameters?.agentId;
		if (param && typeof param === "object" && "value" in param) {
			const { value } = param;
			if (typeof value === "string") return value;
		}
		return "";
	});
	const { config, loading, repoint, fetchConfig } = useAgentConfig();
	const agent = ref(null);
	const loadError = ref(null);
	/** Terminal state: the referenced agent was deleted or access was lost. */
	const isUnavailable = ref(false);
	const isPublished = computed(() => Boolean(agent.value?.activeVersionId));
	/** Skill refs resolved against the agent record's skill bodies (for display). */
	const appliedSkills = computed(() => {
		const refs = config.value?.skills ?? [];
		const seen = /* @__PURE__ */ new Set();
		const out = [];
		for (const skillRef of refs) {
			if (!skillRef.id || seen.has(skillRef.id)) continue;
			seen.add(skillRef.id);
			out.push({
				id: skillRef.id,
				skill: agent.value?.skills?.[skillRef.id] ?? {
					name: skillRef.id,
					description: "",
					instructions: ""
				}
			});
		}
		return out;
	});
	function isPermanentError(error) {
		const status = error?.httpStatusCode ?? error?.response?.status;
		return status === 404 || status === 403;
	}
	async function fetchAgent(pId, aId) {
		const fresh = await getAgent(rootStore.restApiContext, pId, aId);
		if (agentId.value === aId && projectId.value === pId) agent.value = fresh;
	}
	async function load(pId, aId) {
		loadError.value = null;
		isUnavailable.value = false;
		try {
			await Promise.all([fetchConfig(pId, aId), fetchAgent(pId, aId)]);
		} catch (error) {
			if (agentId.value !== aId || projectId.value !== pId) return;
			if (isPermanentError(error)) isUnavailable.value = true;
			loadError.value = error;
		}
	}
	watch([agentId, projectId], async ([id, pId], previous) => {
		if (previous) {
			agent.value = null;
			repoint(pId, id);
		}
		if (id && pId && isAgentNode.value && !agentsDisabled.value) await load(pId, id);
	}, { immediate: true });
	function onAgentUpdated(event) {
		if (event?.agentId && event.agentId !== agentId.value) return;
		if (!agentId.value || agentsDisabled.value) return;
		load(projectId.value, agentId.value);
	}
	agentsEventBus.on("agentUpdated", onAgentUpdated);
	onBeforeUnmount(() => agentsEventBus.off("agentUpdated", onAgentUpdated));
	/**
	* Open the referenced agent in the Agent Builder, remembering this node as the
	* origin so the builder shows a "Back to workflow" banner (same round-trip the
	* canvas card's open affordance uses).
	*/
	async function openBuilder() {
		if (!agentId.value) return;
		await nav.openBuilder(projectId.value, agentId.value, toValue(activeNode)?.id);
	}
	return {
		isAgentNode,
		projectId,
		agentId,
		config,
		agent,
		appliedSkills,
		loading,
		loadError,
		isUnavailable,
		agentsDisabled,
		isPublished,
		openBuilder,
		reload: async () => {
			if (agentId.value && !agentsDisabled.value) await load(projectId.value, agentId.value);
		}
	};
}
// src/features/ndv/agents/composables/useNdvAgentConfig.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Mode-switched facade over the AI Agent node's two NDV data sources:
*
* - `referenced` — read-only summary of the saved agent the node points at
*   (`agentSource: 'referenced'`). Edited only in the Agent Builder.
* - `inline` — editing adapter for the agent definition embedded in the
*   node's own parameters (`agentSource: 'inline'`).
*
* Both are instantiated unconditionally (each idles in the other's mode), so
* toggling the node's mode switches surfaces without remounting the NDV.
*
* MUST be created in the stable NDV container (`NodeDetailsView`), NOT in
* `NodeSettings`, so it survives node switches. Provide the return via
* {@link NdvAgentConfigKey}; `NodeSettings` + the NDV agent surfaces inject it.
* No-ops for non-agent nodes, so it is safe to instantiate for every node.
*/
function useNdvAgentConfig(activeNode, options = {}) {
	const isAgentNode = computed(() => isAgentNodeV2(toValue(activeNode)));
	const mode = computed(() => readAgentSource(toValue(activeNode)));
	const referenced = useReferencedAgentSummary(activeNode);
	const inline = useInlineAgentConfig(activeNode, options);
	const agentId = computed(() => mode.value === "referenced" ? referenced.agentId.value : "");
	return {
		isAgentNode,
		mode,
		projectId: referenced.projectId,
		agentId,
		openBuilder: referenced.openBuilder,
		referenced,
		inline
	};
}
/** Provided by `NodeDetailsView`, injected by `NodeSettings` + the NDV agent wrappers. */
var NdvAgentConfigKey = Symbol("NdvAgentConfig");
// src/features/ndv/agents/components/AgentNdvInlineControls.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentNdvInlineControls_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentNdvInlineControls",
	props: { isReadOnly: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		/**
		* Editing controls for an *inline* agent — the definition embedded in the AI
		* Agent node's own parameters — rendered as the "Agent" section of the NDV
		* Parameters tab. Every edit is a plain node-parameter write (workflow dirty
		* state, save-with-workflow, export fidelity), so there is no save status.
		*
		* Scope mirrors the inline schema: model + credential, instructions,
		* tools (incl. MCP servers), and skills (bodies embedded in the node
		* parameter). Memory, channels, sub-agents and tasks are saved-agent
		* features — the builder banner above nudges users there.
		*/
		const props = __props;
		const i18n = useI18n();
		const ndv = inject(NdvAgentConfigKey);
		const inline = ndv?.inline;
		const isAgentNode = computed(() => ndv?.isAgentNode.value ?? false);
		const isInlineMode = computed(() => ndv?.mode.value === "inline");
		const projectId = computed(() => inline?.projectId.value ?? "");
		const localConfig = computed(() => inline?.localConfig.value ?? null);
		const canUpdate = computed(() => !props.isReadOnly);
		const actions = computed(() => inline?.actions);
		const appliedSkills = computed(() => inline?.actions.appliedSkills.value ?? []);
		function onInstructionsUpdate(instructions) {
			inline?.scheduleConfigUpdate({ instructions });
		}
		return (_ctx, _cache) => {
			return isAgentNode.value && isInlineMode.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.inlineControls),
				"data-test-id": "agent-ndv-inline-controls"
			}, [
				createVNode(unref(SectionHeader_default), {
					title: unref(i18n).baseText("agentNode.ndv.section.agent"),
					bordered: ""
				}, null, 8, ["title"]),
				createVNode(AgentInfoPanel_default, {
					config: localConfig.value,
					"project-id": projectId.value,
					disabled: !canUpdate.value,
					embedded: "",
					"show-instructions": false,
					"onUpdate:config": unref(inline)?.scheduleConfigUpdate
				}, null, 8, [
					"config",
					"project-id",
					"disabled",
					"onUpdate:config"
				]),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createVNode(unref(N8nText_default), {
					tag: "label",
					step: "sm",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.agent.instructions.label")), 1)]),
					_: 1
				}), createVNode(unref(MarkdownEditor_default), {
					"model-value": localConfig.value?.instructions ?? "",
					disabled: !canUpdate.value,
					"show-toolbar": "always",
					"max-height": "480px",
					variant: "contained",
					class: normalizeClass(_ctx.$style.markdownEditor),
					"data-testid": "agent-ndv-inline-instructions",
					"onUpdate:modelValue": onInstructionsUpdate
				}, null, 8, [
					"model-value",
					"disabled",
					"class"
				])], 2),
				createVNode(AgentCapabilitiesSection_default, {
					config: localConfig.value,
					tools: localConfig.value?.tools ?? [],
					"custom-tools": {},
					skills: appliedSkills.value,
					"connected-triggers": [],
					disabled: !canUpdate.value,
					"project-id": projectId.value,
					"agent-id": "",
					"is-published": false,
					sections: ["tools", "skills"],
					"show-skill-workflows": false,
					"row-variant": "chipRow",
					onAddTool: actions.value?.onOpenAddToolModal,
					onOpenTool: actions.value?.onOpenToolFromList,
					onRemoveTool: actions.value?.onRemoveTool,
					onAddSkill: actions.value?.onOpenAddSkillModal,
					onOpenSkill: actions.value?.onOpenSkillFromList,
					onRemoveSkill: actions.value?.onRemoveSkill,
					"onUpdate:config": unref(inline)?.scheduleConfigUpdate
				}, null, 8, [
					"config",
					"tools",
					"skills",
					"disabled",
					"project-id",
					"onAddTool",
					"onOpenTool",
					"onRemoveTool",
					"onAddSkill",
					"onOpenSkill",
					"onRemoveSkill",
					"onUpdate:config"
				])
			], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	inlineControls: "_inlineControls_1wz1m_1",
	field: "_field_1wz1m_9",
	markdownEditor: "_markdownEditor_1wz1m_16"
} }]]);
// src/features/workflows/canvas/components/elements/nodes/render-types/parts/canvasNodeAgentChips.utils.ts
var TOOL_ICONS = {
	workflow: "workflow",
	custom: "code",
	node: "wrench"
};
function individualToolChip(tool, index) {
	const activityName = tool.type === "workflow" ? sanitizeAgentToolName(tool.name) : tool.type === "node" ? nodeNameToToolName(tool.name) : tool.name;
	return {
		key: `tool:${tool.type}:${tool.name}:${index}`,
		icon: TOOL_ICONS[tool.type],
		label: formatToolNameForDisplay(tool.name),
		activityKeys: [toolActivityKey(activityName)],
		nodeType: tool.nodeType,
		nodeTypeVersion: tool.nodeTypeVersion
	};
}
/**
* Builds the tool chips, mirroring the edit page's `buildToolRows`: node tools
* of the same (resolved) node type collapse into one "N {NodeType}" chip once
* there are {@link MIN_GROUPED_TOOLS_PER_TYPE} or more; everything else (workflow
* and custom tools, single node tools, and node tools whose type isn't loaded)
* stays an individual humanized chip. Original ordering is preserved.
*/
function buildToolChips(tools, resolveNodeTypeLabel) {
	const ungrouped = [];
	const nodeGroups = /* @__PURE__ */ new Map();
	const nodeTypeLabels = /* @__PURE__ */ new Map();
	tools.forEach((tool, index) => {
		const label = tool.type === "node" && tool.nodeType ? resolveNodeTypeLabel?.(tool.nodeType, tool.nodeTypeVersion) : void 0;
		if (tool.type !== "node" || !tool.nodeType || !label) {
			ungrouped.push({
				index,
				chip: individualToolChip(tool, index)
			});
			return;
		}
		nodeTypeLabels.set(tool.nodeType, label);
		const group = nodeGroups.get(tool.nodeType) ?? [];
		group.push({
			tool,
			index
		});
		nodeGroups.set(tool.nodeType, group);
	});
	const entries = [...ungrouped];
	for (const [nodeType, group] of nodeGroups) if (group.length >= 2) entries.push({
		index: group[0].index,
		chip: {
			key: `tool:node:${nodeType}`,
			icon: TOOL_ICONS.node,
			label: `${group.length} ${nodeTypeLabels.get(nodeType)}`,
			activityKeys: group.map(({ tool }) => toolActivityKey(nodeNameToToolName(tool.name))),
			nodeType,
			nodeTypeVersion: group[0].tool.nodeTypeVersion
		}
	});
	else for (const { tool, index } of group) entries.push({
		index,
		chip: individualToolChip(tool, index)
	});
	return entries.sort((left, right) => left.index - right.index).map((entry) => entry.chip);
}
/**
* Flattens an agent's capability summary into the ordered chip list shown on the
* canvas card: tools first, then MCP servers, then skills — the order the
* capabilities section lists them. Channels and tasks are intentionally
* omitted. Node tools resolve their friendly
* node-type names (and group) via {@link resolveNodeTypeLabel}.
*/
function buildAgentCardChips(summary, resolveNodeTypeLabel) {
	const chips = [];
	chips.push(...buildToolChips(summary.tools, resolveNodeTypeLabel));
	for (const server of summary.mcpServers ?? []) chips.push({
		key: `mcp:${server.name}`,
		icon: "mcp",
		label: formatToolNameForDisplay(server.name),
		activityKeys: []
	});
	for (const skill of summary.skills) chips.push({
		key: `skill:${skill.id}`,
		icon: "sparkles",
		label: skill.name,
		activityKeys: [skillIdActivityKey(skill.id), skillNameActivityKey(skill.name)]
	});
	return chips;
}
// src/features/workflows/canvas/components/elements/nodes/render-types/parts/CanvasNodeAgentChips.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var CanvasNodeAgentChips_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CanvasNodeAgentChips",
	props: {
		chips: {},
		maxInline: { default: 8 },
		isReadOnly: {
			type: Boolean,
			default: false
		},
		activeCapabilityKeys: { default: () => /* @__PURE__ */ new Set() }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const nodeTypesStore = useNodeTypesStore();
		const inlineChips = computed(() => props.chips.slice(0, props.maxInline).map((chip) => ({
			...chip,
			nodeTypeDescription: chip.nodeType ? nodeTypesStore.getNodeType(chip.nodeType, chip.nodeTypeVersion) : null
		})));
		const overflowChips = computed(() => props.chips.slice(props.maxInline));
		const isChipActive = (chip) => (chip.activityKeys ?? []).some((key) => props.activeCapabilityKeys.has(key));
		const isOverflowActive = computed(() => overflowChips.value.some(isChipActive));
		const overflowItems = computed(() => overflowChips.value.map((chip) => ({
			id: chip.key,
			label: chip.label,
			icon: chip.icon
		})));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.chips),
				"data-test-id": "canvas-node-agent-chips"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(inlineChips.value, (chip) => {
				return openBlock(), createBlock(unref(N8nTooltip_default), {
					key: chip.key,
					"as-child": "",
					"show-after": 500,
					placement: "top"
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(chip.label), 1)]),
					default: withCtx(() => [createBaseVNode("span", { class: normalizeClass([_ctx.$style.chipWrapper, { [_ctx.$style.running]: isChipActive(chip) }]) }, [isChipActive(chip) ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.statusRing)
					}, null, 2)) : createCommentVNode("", true), createVNode(AgentChipButton_default, {
						class: normalizeClass(_ctx.$style.chipButton),
						icon: chip.nodeTypeDescription ? void 0 : chip.icon,
						clickable: false,
						"aria-busy": isChipActive(chip),
						"data-test-id": "canvas-node-agent-chip"
					}, createSlots({
						default: withCtx(() => [createTextVNode(" " + toDisplayString(chip.label), 1)]),
						_: 2
					}, [chip.nodeTypeDescription ? {
						name: "icon",
						fn: withCtx(() => [createVNode(NodeIcon_default, {
							"node-type": chip.nodeTypeDescription,
							size: 16,
							class: normalizeClass(_ctx.$style.nodeIcon)
						}, null, 8, ["node-type", "class"])]),
						key: "0"
					} : void 0]), 1032, [
						"class",
						"icon",
						"aria-busy"
					])], 2)]),
					_: 2
				}, 1024);
			}), 128)), overflowChips.value.length && __props.isReadOnly ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass([_ctx.$style.chipWrapper, { [_ctx.$style.running]: isOverflowActive.value }])
			}, [isOverflowActive.value ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.statusRing)
			}, null, 2)) : createCommentVNode("", true), createVNode(AgentChipButton_default, {
				clickable: false,
				"aria-busy": isOverflowActive.value,
				"data-test-id": "canvas-node-agent-chips-overflow"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentNode.card.moreChips", { interpolate: { count: overflowChips.value.length } })), 1)]),
				_: 1
			}, 8, ["aria-busy"])], 2)) : overflowChips.value.length ? (openBlock(), createElementBlock("span", {
				key: 1,
				class: normalizeClass([_ctx.$style.chipWrapper, { [_ctx.$style.running]: isOverflowActive.value }])
			}, [isOverflowActive.value ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.statusRing)
			}, null, 2)) : createCommentVNode("", true), createVNode(unref(N8nActionDropdown_default), {
				items: overflowItems.value,
				placement: "bottom-start",
				class: normalizeClass([
					"nodrag",
					"nowheel",
					_ctx.$style.overflowDropdown
				]),
				"data-test-id": "canvas-node-agent-chips-overflow"
			}, {
				activator: withCtx(() => [createVNode(AgentChipButton_default, { "aria-busy": isOverflowActive.value }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentNode.card.moreChips", { interpolate: { count: overflowChips.value.length } })), 1)]),
					_: 1
				}, 8, ["aria-busy"])]),
				_: 1
			}, 8, ["items", "class"])], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	chips: "_chips_e4pw7_1",
	nodeIcon: "_nodeIcon_e4pw7_8",
	chipWrapper: "_chipWrapper_e4pw7_12",
	chipButton: "_chipButton_e4pw7_21",
	overflowDropdown: "_overflowDropdown_e4pw7_26",
	running: "_running_e4pw7_32",
	statusRing: "_statusRing_e4pw7_38",
	"border-rotate": "_border-rotate_e4pw7_1"
} }]]);
// src/features/ndv/agents/components/AgentNdvReferencedSummary.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentNdvReferencedSummary_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentNdvReferencedSummary",
	props: { isReadOnly: { type: Boolean } },
	setup(__props) {
		/**
		* Read-only summary of the *saved agent* referenced by the AI Agent node,
		* rendered as the "Agent" section of the NDV Parameters tab. The shared agent
		* is edited only in the Agent Builder — the section header links there.
		*
		* Deliberately not the disabled editing panels: a disabled form reads as "no
		* permission" and mounts modal/credential machinery a summary never needs.
		*/
		const props = __props;
		const i18n = useI18n();
		const nodeTypesStore = useNodeTypesStore();
		const { catalog: modelCatalog, ensureLoaded: ensureModelsLoaded } = useModelCatalog();
		const configContentRef = ref(null);
		const { scrollMaskAttrs } = useScrollEdges(configContentRef, { axis: "vertical" });
		const ndv = inject(NdvAgentConfigKey);
		const referenced = ndv?.referenced;
		const isAgentNode = computed(() => ndv?.isAgentNode.value ?? false);
		const agentId = computed(() => referenced?.agentId.value ?? "");
		const projectId = computed(() => referenced?.projectId.value ?? "");
		const config = computed(() => referenced?.config.value ?? null);
		const agentRecord = computed(() => referenced?.agent.value ?? null);
		const appliedSkills = computed(() => referenced?.appliedSkills.value ?? []);
		const loading = computed(() => referenced?.loading.value ?? false);
		const isUnavailable = computed(() => referenced?.isUnavailable.value ?? false);
		const agentsDisabled = computed(() => referenced?.agentsDisabled.value ?? false);
		const parsedModel = computed(() => {
			const model = config.value?.model;
			return model ? parseModelString(model) : null;
		});
		const modelCredentialType = computed(() => {
			const provider = parsedModel.value?.provider;
			return provider && isAgentModelProvider(provider) ? getProviderCredentialTypes(provider)[0] : null;
		});
		const modelName = computed(() => {
			const parsed = parsedModel.value;
			if (!parsed) return "";
			return modelCatalog.value[parsed.provider]?.models[parsed.name]?.name ?? parsed.name;
		});
		const instructions = computed(() => config.value?.instructions?.trim() ?? "");
		function resolveNodeTypeLabel(nodeType, version) {
			return nodeTypesStore.getNodeType(nodeType, version)?.displayName.replace(/ Tool$/, "");
		}
		const chips = computed(() => {
			const cfg = config.value;
			if (!cfg) return [];
			return buildAgentCardChips({
				id: agentId.value,
				name: cfg.name,
				model: null,
				channels: [],
				tools: toCapabilitySummaryTools(cfg.tools, (id) => agentRecord.value?.tools?.[id]?.descriptor.name),
				mcpServers: (cfg.mcpServers ?? []).map((server) => ({ name: server.name })),
				skills: appliedSkills.value.map(({ id, skill }) => ({
					id,
					name: skill.name
				})),
				tasks: []
			}, resolveNodeTypeLabel);
		});
		watch(projectId, (id) => {
			if (!id || agentsDisabled.value) return;
			ensureModelsLoaded(id).catch(() => {});
		}, { immediate: true });
		async function onEditInBuilder() {
			await referenced?.openBuilder();
		}
		return (_ctx, _cache) => {
			return isAgentNode.value && agentId.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.summary),
				"data-test-id": "agent-ndv-referenced-summary"
			}, [agentsDisabled.value ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				class: normalizeClass(_ctx.$style.unavailable),
				color: "danger",
				size: "small",
				"data-test-id": "agent-ndv-agents-disabled"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentNode.agentsDisabled")), 1)]),
				_: 1
			}, 8, ["class"])) : isUnavailable.value ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 1,
				class: normalizeClass(_ctx.$style.unavailable),
				color: "danger",
				size: "small",
				"data-test-id": "agent-ndv-unavailable"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentNode.ndv.unavailable")), 1)]),
				_: 1
			}, 8, ["class"])) : loading.value && !config.value ? (openBlock(), createBlock(unref(N8nLoading_default), {
				key: 2,
				rows: 4,
				"data-test-id": "agent-ndv-loading"
			})) : config.value ? (openBlock(), createElementBlock("div", {
				key: 3,
				class: normalizeClass(_ctx.$style.config)
			}, [createBaseVNode("div", mergeProps({
				ref_key: "configContentRef",
				ref: configContentRef,
				class: _ctx.$style.configContent
			}, unref(scrollMaskAttrs)), [
				!isUnavailable.value && !props.isReadOnly ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					size: "small",
					icon: "external-link",
					variant: "outline",
					class: normalizeClass(_ctx.$style.editButton),
					"data-test-id": "agent-ndv-edit-in-builder",
					onClick: onEditInBuilder
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agentNode.ndv.referenced.editInBuilder")), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true),
				createBaseVNode("header", { class: normalizeClass(_ctx.$style.header) }, [createVNode(AgentPersonalisationIcon_default, {
					personalisation: config.value.personalisation,
					size: 48
				}, null, 8, ["personalisation"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.identityRow) }, [createVNode(unref(N8nText_default), {
					bold: "",
					step: "2xl",
					"data-test-id": "agent-ndv-summary-name"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(config.value.name), 1)]),
					_: 1
				}), createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.modelRow),
					"data-test-id": "agent-ndv-summary-model"
				}, [modelCredentialType.value ? (openBlock(), createBlock(CredentialIcon_default, {
					key: 0,
					"credential-type-name": modelCredentialType.value,
					size: 16
				}, null, 8, ["credential-type-name"])) : createCommentVNode("", true), createVNode(unref(N8nText_default), {
					bold: "",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(modelName.value || unref(i18n).baseText("agentNode.card.noModel")), 1)]),
					_: 1
				})], 2)], 2)], 2),
				instructions.value ? (openBlock(), createBlock(unref(N8nMarkdown_default), {
					key: 1,
					content: instructions.value,
					class: normalizeClass(_ctx.$style.instructions),
					"data-test-id": "agent-ndv-summary-instructions"
				}, null, 8, ["content", "class"])) : createCommentVNode("", true),
				chips.value.length ? (openBlock(), createBlock(CanvasNodeAgentChips_default, {
					key: 2,
					chips: chips.value,
					"is-read-only": props.isReadOnly
				}, null, 8, ["chips", "is-read-only"])) : createCommentVNode("", true)
			], 16)], 2)) : createCommentVNode("", true)], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_1npsx_122",
	summary: "_summary_1npsx_128",
	editButton: "_editButton_1npsx_136",
	config: "_config_1npsx_142",
	configContent: "_configContent_1npsx_151",
	unavailable: "_unavailable_1npsx_196",
	identityRow: "_identityRow_1npsx_200",
	modelRow: "_modelRow_1npsx_206",
	instructions: "_instructions_1npsx_212"
} }]]);
// src/features/workflows/canvas/experimental/components/ExperimentalEmbeddedNdvHeader.vue?vue&type=script&setup=true&lang.ts
var import_get = /* @__PURE__ */ __toESM(require_get(), 1);
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ExperimentalEmbeddedNdvHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ExperimentalEmbeddedNdvHeader",
	props: {
		node: {},
		readOnly: { type: Boolean },
		nodeType: {},
		pushRef: {},
		subTitle: {},
		extraTabsClassName: {},
		selectedTab: {},
		includeAction: { type: Boolean },
		includeCredential: { type: Boolean },
		hasCredentialIssue: { type: Boolean },
		hideTabs: { type: Boolean }
	},
	emits: [
		"name-changed",
		"dblclick-title",
		"tab-changed"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.component, __props.node.disabled ? _ctx.$style.disabled : ""]) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.title),
				onDblclick: _cache[1] || (_cache[1] = ($event) => emit("dblclick-title", $event))
			}, [
				createVNode(NodeIcon_default, {
					"node-type": __props.nodeType,
					size: 16
				}, null, 8, ["node-type"]),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.titleText) }, [createVNode(unref(N8nInlineTextEdit_default), {
					"min-width": 0,
					"model-value": __props.node.name,
					"read-only": __props.readOnly,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("name-changed", $event))
				}, null, 8, ["model-value", "read-only"])], 2),
				createVNode(unref(N8nText_default), {
					bold: "",
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.subTitleText)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.subTitle), 1)]),
					_: 1
				}, 8, ["class"]),
				renderSlot(_ctx.$slots, "actions")
			], 34), !__props.hideTabs ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.tabsContainer)
			}, [createVNode(NodeSettingsTabs_default, {
				class: normalizeClass(__props.extraTabsClassName),
				"model-value": __props.selectedTab,
				"node-type": __props.nodeType,
				"push-ref": __props.pushRef,
				compact: "",
				"include-action": __props.includeAction,
				"include-credential": __props.includeCredential,
				"has-credential-issue": __props.hasCredentialIssue,
				"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => emit("tab-changed", $event))
			}, null, 8, [
				"class",
				"model-value",
				"node-type",
				"push-ref",
				"include-action",
				"include-credential",
				"has-credential-issue"
			])], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	component: "_component_mek4m_1",
	title: "_title_mek4m_5",
	disabled: "_disabled_mek4m_13",
	titleText: "_titleText_mek4m_17",
	subTitleText: "_subTitleText_mek4m_29",
	tabsContainer: "_tabsContainer_mek4m_38"
} }]]);
// src/app/components/NodeActionsList.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$3 = ["onClick"];
var NodeActionsList_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeActionsList",
	props: { node: {} },
	emits: ["actionSelected"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const nodeTypesStore = useNodeTypesStore();
		const { generateMergedNodesAndActions } = useActionsGenerator();
		const { parseCategoryActions, getActionData } = useActions();
		const i18n = useI18n();
		const selectedActionRef = ref();
		const nodeType = computed(() => nodeTypesStore.getNodeType(__props.node.type, __props.node.typeVersion));
		const options = computed(() => {
			const { actions } = generateMergedNodesAndActions(nodeType.value ? [nodeType.value] : [], []);
			return parseCategoryActions(Object.values(actions).flatMap((typeDescriptions) => typeDescriptions.filter(({ actionKey }) => actionKey !== CUSTOM_API_CALL_KEY).map((typeDescription) => ({
				type: "action",
				subcategory: typeDescription.actionKey,
				key: typeDescription.actionKey,
				properties: typeDescription
			}))), i18n.baseText("nodeCreator.actionsCategory.actions"), true).map((action) => {
				if (action.type !== "action") return {
					action,
					isSelected: false
				};
				const data = getActionData(action.properties).value;
				let isSelected = true;
				for (const [key, value] of Object.entries(data)) isSelected = isSelected && __props.node.parameters[key] === value;
				return {
					action,
					isSelected
				};
			});
		});
		function handleClickOption(option) {
			if (option.type !== "action") return;
			emit("actionSelected", getActionData(option.properties).value);
		}
		function handleSelectedItemRef(el) {
			if (el instanceof HTMLDivElement) selectedActionRef.value = el;
		}
		watch(selectedActionRef, (selected) => {
			selected?.scrollIntoView();
		}, { flush: "post" });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.component) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(options.value, (option) => {
				return openBlock(), createElementBlock(Fragment, { key: option.action.key }, [option.action.type === "label" ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					tag: "div",
					class: normalizeClass(_ctx.$style.label),
					size: "xsmall",
					color: "text-base",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(option.action.key), 1)]),
					_: 2
				}, 1032, ["class"])) : option.action.type === "action" ? (openBlock(), createElementBlock("div", {
					key: 1,
					ref_for: true,
					ref: option.isSelected ? handleSelectedItemRef : void 0,
					class: normalizeClass({
						[_ctx.$style.option]: true,
						[_ctx.$style.selected]: option.isSelected
					}),
					role: "button",
					onClick: ($event) => handleClickOption(option.action)
				}, [
					createVNode(NodeIcon_default, {
						size: 20,
						"node-type": nodeType.value
					}, null, 8, ["node-type"]),
					createVNode(unref(N8nText_default), {
						size: "small",
						bold: "",
						class: normalizeClass(_ctx.$style.optionText)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(option.action.properties.displayName), 1)]),
						_: 2
					}, 1032, ["class"]),
					option.isSelected ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 0,
						icon: "check",
						color: "primary"
					})) : createCommentVNode("", true)
				], 10, _hoisted_1$3)) : createCommentVNode("", true)], 64);
			}), 128))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	component: "_component_121y7_1",
	label: "_label_121y7_5",
	option: "_option_121y7_10",
	selected: "_selected_121y7_17",
	optionText: "_optionText_121y7_21"
} }]]);
// src/features/ndv/settings/components/NodeSettingsInvalidNodeWarning.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = { class: "mt-s mb-xs" };
var _hoisted_2$2 = ["href", "textContent"];
var NodeSettingsInvalidNodeWarning_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeSettingsInvalidNodeWarning",
	props: {
		node: {},
		previewMode: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const nodeTypesStore = useNodeTypesStore();
		const uiStore = useUIStore();
		const ndvStore = injectNDVStore();
		const nodeCreatorStore = useNodeCreatorStore();
		const usersStore = useUsersStore();
		const workflowId = useWorkflowId();
		const isCommunityNode = computed(() => isCommunityPackageName(__props.node.type));
		const isVerifiedCommunityNode = computed(() => isCommunityPackageName(__props.node.type) && nodeTypesStore.communityNodeType(__props.node.type)?.isOfficialNode);
		const npmPackage = computed(() => removePreviewToken(__props.node.type.split(".")[0]));
		const isAdminOrOwner = computed(() => usersStore.isAdminOrOwner);
		const { getQuickConnectOptionByPackageName } = useQuickConnect();
		const quickConnect = computed(() => getQuickConnectOptionByPackageName(npmPackage.value));
		const { installNode, loading } = useInstallNode();
		const isNodeDefined = computed(() => !!nodeTypesStore.nodeTypes[__props.node.type]);
		async function onViewDetailsClick() {
			telemetry.track("user clicked cnr docs link", {
				source: "missing node modal source",
				package_name: __props.node.type.split(".")[0],
				node_type: __props.node.type
			});
			if (isVerifiedCommunityNode.value) await nodeCreatorStore.openNodeCreatorWithNode(workflowId.value, __props.node.name);
			else if (npmPackage.value) window.open(`https://www.npmjs.com/package/${npmPackage.value}`, "_blank");
		}
		async function onInstallClick() {
			telemetry.track("user clicked cnr install button", {
				source: "missing node modal source",
				package_name: npmPackage.value,
				node_type: __props.node.type
			});
			if (isVerifiedCommunityNode.value) await installNode({
				type: "verified",
				packageName: npmPackage.value,
				nodeType: __props.node.type,
				telemetry: {
					source: "missing node modal source",
					hasQuickConnect: quickConnect.value !== void 0
				}
			});
			else uiStore.openModalWithData({
				name: COMMUNITY_PACKAGE_INSTALL_MODAL_KEY,
				data: {
					packageName: npmPackage.value,
					disableInput: true,
					hideSuggestion: true,
					nodeType: __props.node.type
				}
			});
		}
		watch(isNodeDefined, () => {
			if (isNodeDefined.value) ndvStore.value.unsetActiveNodeName();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.nodeIsNotValid) }, [
				createBaseVNode("p", { class: normalizeClass(_ctx.$style.warningIcon) }, [createVNode(unref(N8nIcon_default), { icon: "triangle-alert" })], 2),
				createBaseVNode("div", _hoisted_1$2, [createVNode(unref(N8nText_default), {
					size: "large",
					color: "text-dark",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.previewMode ? unref(i18n).baseText("nodeSettings.communityNodeUnknown.title.preview") : unref(i18n).baseText("nodeSettings.communityNodeUnknown.title")), 1)]),
					_: 1
				})]),
				isCommunityNode.value && !__props.previewMode ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.descriptionContainer)
				}, [createVNode(unref(I18nT), {
					keypath: "nodeSettings.communityNodeUnknown.description",
					tag: "span",
					scope: "global"
				}, {
					action: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "medium",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(npmPackage.value), 1)]),
						_: 1
					})]),
					_: 1
				}), isAdminOrOwner.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.communityNodeActionsContainer)
				}, [isAdminOrOwner.value ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					variant: "solid",
					icon: "hard-drive-download",
					"data-test-id": "install-community-node-button",
					loading: unref(loading),
					disabled: unref(loading),
					onClick: onInstallClick
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.communityNodeUnknown.installButton.label")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : createCommentVNode("", true), createVNode(unref(N8nButton_default), {
					variant: "outline",
					icon: "external-link",
					onClick: onViewDetailsClick,
					"data-test-id": "view-details-button"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.communityNodeUnknown.viewDetailsButton.label")), 1)]),
					_: 1
				})], 2)) : (openBlock(), createBlock(ContactAdministratorToInstall_default, {
					key: 1,
					box: false
				}))], 2)) : !__props.previewMode ? (openBlock(), createBlock(unref(I18nT), {
					key: 1,
					keypath: "nodeSettings.nodeTypeUnknown.description",
					tag: "span",
					scope: "global"
				}, {
					action: withCtx(() => [createBaseVNode("a", {
						href: unref(CUSTOM_NODES_DOCS_URL),
						target: "_blank",
						textContent: toDisplayString(unref(i18n).baseText("nodeSettings.nodeTypeUnknown.description.customNode"))
					}, null, 8, _hoisted_2$2)]),
					_: 1
				})) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	communityNodeActionsContainer: "_communityNodeActionsContainer_1h5vy_1",
	nodeIsNotValid: "_nodeIsNotValid_1h5vy_6",
	warningIcon: "_warningIcon_1h5vy_17",
	descriptionContainer: "_descriptionContainer_1h5vy_22"
} }]]);
// src/features/ndv/settings/composables/useNodeVersionPickerFlag.ts
init_runtime_core_esm_bundler();
function useNodeVersionPickerFlag() {
	const posthog = usePostHog();
	return computed(() => posthog.isFeatureEnabled(NODE_VERSION_PICKER_EXPERIMENT.name));
}
// src/features/core/dataTable/components/NodeStorageLimitCallout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = { key: 0 };
var _hoisted_2$1 = { key: 1 };
// src/features/core/dataTable/components/NodeStorageLimitCallout.vue
var NodeStorageLimitCallout_default = /* @__PURE__ */ defineComponent({
	__name: "NodeStorageLimitCallout",
	setup(__props) {
		const i18n = useI18n();
		const nvdStore = injectNDVStore();
		const dataTableStore = useDataTableStore();
		const calloutType = computed(() => {
			if (!DATA_TABLE_NODES.includes(nvdStore.value.activeNode?.type ?? "")) return null;
			switch (dataTableStore.dataTableSizeLimitState) {
				case "error": return "danger";
				case "warn": return "warning";
				default: return null;
			}
		});
		return (_ctx, _cache) => {
			return calloutType.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
				key: 0,
				theme: calloutType.value,
				class: "mt-xs"
			}, {
				default: withCtx(() => [calloutType.value === "danger" ? (openBlock(), createElementBlock("span", _hoisted_1$1, toDisplayString(unref(i18n).baseText("dataTable.banner.storageLimitError.message", { interpolate: { usage: `${unref(dataTableStore).dataTableSize} / ${unref(dataTableStore).maxSizeMB}MB` } })), 1)) : (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(unref(i18n).baseText("dataTable.banner.storageLimitWarning.message", { interpolate: { usage: `${unref(dataTableStore).dataTableSize} / ${unref(dataTableStore).maxSizeMB}MB` } })), 1))]),
				_: 1
			}, 8, ["theme"])) : createCommentVNode("", true);
		};
	}
});
// src/features/ndv/settings/components/NodeSettings.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["data-has-output-connection"];
var _hoisted_2 = {
	key: 4,
	class: "no-parameters"
};
var _hoisted_3 = {
	key: 5,
	class: "parameter-item parameter-notice",
	"data-test-id": "node-parameters-http-notice"
};
var _hoisted_4 = {
	key: 2,
	class: "node-version",
	"data-test-id": "node-version"
};
var NodeSettings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeSettings",
	props: {
		eventBus: {},
		dragging: { type: Boolean },
		pushRef: {},
		readOnly: { type: Boolean },
		foreignCredentials: {},
		blockUI: { type: Boolean },
		executable: { type: Boolean },
		inputSize: { default: 0 },
		activeNode: { default: void 0 },
		isEmbeddedInCanvas: {
			type: Boolean,
			default: false
		},
		subTitle: { default: void 0 },
		extraTabsClassName: {},
		extraParameterWrapperClassName: {},
		hideExecute: {
			type: Boolean,
			default: false
		},
		hideDocs: {
			type: Boolean,
			default: true
		},
		hideSubConnections: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"stopExecution",
		"valueChanged",
		"switchSelectedNode",
		"openConnectionNodeCreator",
		"activate",
		"execute",
		"replaceNode",
		"captureWheelBody",
		"dblclickHeader"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const nodeValues = ref(getNodeSettingsInitialValues());
		const nodeTypesStore = useNodeTypesStore();
		const ndvStore = injectNDVStore();
		const workflowsListStore = useWorkflowsListStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const credentialsStore = useCredentialsStore();
		const historyStore = useHistoryStore();
		const { aiAssistant, instanceAi } = useEditorContext();
		const hideCredentialHelp = computed(() => !aiAssistant.value && !instanceAi.value);
		const telemetry = useTelemetry();
		const nodeHelpers = useNodeHelpers();
		const externalHooks = useExternalHooks();
		const i18n = useI18n();
		const route = useRoute();
		const nodeSettingsParameters = useNodeSettingsParameters();
		const canvasOperations = useCanvasOperations();
		const isVersionPickerEnabled = useNodeVersionPickerFlag();
		const nodeParameterWrapper = useTemplateRef("nodeParameterWrapper");
		const shouldShowStaticScrollbar = ref(false);
		if (props.isEmbeddedInCanvas) useResizeObserver(nodeParameterWrapper, () => {
			shouldShowStaticScrollbar.value = (nodeParameterWrapper.value?.scrollHeight ?? 0) > (nodeParameterWrapper.value?.offsetHeight ?? 0);
		});
		const nodeValid = ref(true);
		const openPanel = ref("params");
		const nodeValuesInitialized = ref(false);
		const hiddenIssuesInputs = ref([]);
		const subConnections = ref(null);
		const isDemoRoute = computed(() => route?.name === VIEWS.DEMO);
		const settingsStore = useSettingsStore();
		const { isPreviewMode } = settingsStore;
		const isDemoPreview = computed(() => isDemoRoute.value && isPreviewMode);
		const currentWorkflow = computed(() => workflowsListStore.getWorkflowById(workflowDocumentStore.value.workflowId));
		const hasForeignCredential = computed(() => props.foreignCredentials.length > 0);
		const isHomeProjectTeam = computed(() => currentWorkflow.value?.homeProject?.type === ProjectTypes.Team);
		const isDeprecated = computed(() => Boolean(nodeType.value?.deprecated));
		const replacementNodeType = computed(() => nodeType.value?.replacedByNodeType ? nodeTypesStore.getNodeType(nodeType.value.replacedByNodeType) : null);
		const deprecatedNotice = computed(() => replacementNodeType.value ? i18n.baseText("node.deprecatedWithReplacement", { interpolate: { nodeTypeName: replacementNodeType.value.displayName } }) : i18n.baseText("node.deprecated"));
		const isReadOnly = computed(() => props.readOnly || isDeprecated.value || hasForeignCredential.value && !isHomeProjectTeam.value);
		const node = computed(() => props.activeNode ?? ndvStore.value.activeNode);
		const { labelOf } = usePolicyViolationLabels();
		const canCheckSubWorkflowPolicy = computed(() => !props.readOnly && workflowDocumentStore.value.scopes.includes("workflow:update"));
		const { isRestricted, restriction } = useNodeTypeRestriction(() => node.value?.type);
		const nodeType = computed(() => node.value ? nodeTypesStore.getNodeType(node.value.type, node.value.typeVersion) : null);
		const { areAllCredentialsSet } = useNodeCredentialOptions(node, nodeType, "");
		const nodeTypeName = computed(() => node.value?.type);
		const { canUpdatePackage, hasUpdateAvailable } = useInstalledCommunityPackage(nodeTypeName);
		const isTriggerNode = computed(() => !!node.value && nodeTypesStore.isTriggerNode(node.value.type));
		const isToolNode = computed(() => !!node.value && nodeTypesStore.isToolNode(node.value.type));
		const isModelNode = computed(() => !!node.value && nodeTypesStore.isModelNode(node.value.type));
		const isExecutable = computed(() => nodeHelpers.isNodeExecutable(node.value, props.executable, props.foreignCredentials));
		const nodeTypeVersions = computed(() => {
			if (!node.value) return [];
			return nodeTypesStore.getNodeVersions(node.value.type);
		});
		const versionChoices = computed(() => {
			const { type, typeVersion } = node.value ?? {};
			if (type === void 0 || typeVersion === void 0) return {
				latest: void 0,
				listed: []
			};
			return getNodeVersionChoices(nodeTypeVersions.value, (version) => nodeTypesStore.getNodeType(type, version)?.hidden === true, typeVersion, nodeType.value?.defaultVersion);
		});
		const showVersionPicker = computed(() => isVersionPickerEnabled.value && !props.isEmbeddedInCanvas && !!node.value && ndvStore.value.activeNodeName === node.value.name && versionChoices.value.listed.length > 1);
		const isSavingVersion = ref(false);
		const isVersionPickerDisabled = computed(() => isReadOnly.value || isRestricted.value || isSavingVersion.value);
		const versionChange = computed(() => {
			const change = node.value ? ndvStore.value.nodeVersionChanges[node.value.id] : void 0;
			return change?.toVersion === node.value?.typeVersion ? change : void 0;
		});
		const undoableVersionChange = computed(() => {
			const command = historyStore.undoStack.at(-1);
			return command instanceof ChangeNodeVersionCommand && command.nodeId === node.value?.id && command.toVersion === node.value.typeVersion ? command : void 0;
		});
		const newParameterPaths = computed(() => {
			if (!isVersionPickerEnabled.value || !versionChange.value || !node.value || !nodeType.value) return /* @__PURE__ */ new Set();
			const { fromVersion } = versionChange.value;
			const oldType = nodeTypesStore.getNodeType(node.value.type, fromVersion);
			if (!oldType) return /* @__PURE__ */ new Set();
			return new Set(getNewParameterPaths(oldType, fromVersion, nodeType.value, node.value.typeVersion).map((path) => `parameters.${path}`));
		});
		provide(NodeVersionNewParameterKey, (path) => isNewParameterPath(newParameterPaths.value, path));
		const hasNewerVersion = computed(() => {
			const { latest } = versionChoices.value;
			return showVersionPicker.value && !isVersionPickerDisabled.value && latest !== void 0 && !!node.value && node.value.typeVersion < latest;
		});
		const latestVersion = computed(() => Math.max(...nodeTypeVersions.value));
		const isLatestNodeVersion = computed(() => !node.value?.typeVersion || latestVersion.value === node.value.typeVersion);
		const executeButtonTooltip = computed(() => {
			if (node.value && isLatestNodeVersion.value && props.inputSize > 1 && !nodeHelpers.isSingleExecution(node.value.type, node.value.parameters)) return i18n.baseText("nodeSettings.executeButtonTooltip.times", { interpolate: { inputSize: props.inputSize } });
			return "";
		});
		const nodeVersionTag = computed(() => {
			if (!nodeType.value || nodeType.value.hidden || nodeType.value.deprecated) return i18n.baseText("nodeSettings.deprecated");
			if (isLatestNodeVersion.value) return i18n.baseText("nodeSettings.latest");
			return i18n.baseText("nodeSettings.latestVersion", { interpolate: { version: latestVersion.value.toString() } });
		});
		const parameters = computed(() => {
			if (nodeType.value === null) return [];
			return nodeType.value?.properties ?? [];
		});
		const parametersByTab = computed(() => collectParametersByTab(parameters.value, props.isEmbeddedInCanvas));
		const isDisplayingCredentials = computed(() => credentialsStore.getCredentialTypesNodeDescriptions("", nodeType.value).filter((credentialTypeDescription) => displayCredentials(credentialTypeDescription)).length > 0);
		const displayedCredentialTypes = computed(() => credentialsStore.getCredentialTypesNodeDescriptions("", nodeType.value).filter((credentialTypeDescription) => displayCredentials(credentialTypeDescription)).map((desc) => desc.name));
		const { getQuickConnectOptionByCredentialTypes } = useQuickConnect();
		const quickConnect = computed(() => getQuickConnectOptionByCredentialTypes(displayedCredentialTypes.value));
		const showQuickConnectBanner = computed(() => quickConnect.value && !areAllCredentialsSet.value && !isReadOnly.value && !isDemoPreview.value && !props.isEmbeddedInCanvas);
		const { promotionText } = useGatewayCreditsPromotion({ nodeType: () => node.value?.type });
		const showGatewayCreditsPromotion = computed(() => !!promotionText.value && !isReadOnly.value && !isDemoPreview.value && !props.isEmbeddedInCanvas);
		const showNoParametersNotice = computed(() => !isDisplayingCredentials.value && (parametersByTab.value.params ?? []).filter((item) => item.type !== "notice").length === 0);
		const outputPanelEditMode = computed(() => ndvStore.value.outputPanelEditMode);
		const isCommunityNode = computed(() => !!node.value && isCommunityPackageName(node.value.type));
		const packageName = computed(() => node.value?.type.split(".")[0] ?? "");
		const usedCredentials = computed(() => Object.values(workflowDocumentStore?.value?.usedCredentials ?? {}).filter((credential) => Object.values(node.value?.credentials || []).find((nodeCredential) => nodeCredential.id === credential.id)));
		const credentialOwnerName = computed(() => {
			const credential = usedCredentials.value ? Object.values(usedCredentials.value).find((credential) => credential.id === props.foreignCredentials[0]) : void 0;
			return credentialsStore.getCredentialOwnerName(credential);
		});
		const featureRequestUrl = computed(() => {
			if (!nodeType.value || settingsStore.isCanvasOnly) return "";
			return `${BASE_NODE_SURVEY_URL}${nodeType.value.name}`;
		});
		const hasOutputConnection = computed(() => {
			if (!node.value) return false;
			const outgoingConnections = workflowDocumentStore?.value?.outgoingConnectionsByNodeName(node.value.name) ?? {};
			return (Object.values(outgoingConnections)?.[0]?.[0] ?? []).length > 0;
		});
		const valueChanged = (parameterData) => {
			if (isRestricted.value || isDeprecated.value) return;
			let newValue;
			if (parameterData.hasOwnProperty("value")) newValue = parameterData.value;
			else newValue = (0, import_get.default)(nodeValues.value, parameterData.name);
			const nodeNameBefore = parameterData.node || node.value?.name;
			if (!nodeNameBefore) return;
			const _node = workflowDocumentStore?.value?.getNodeByName(nodeNameBefore) ?? null;
			if (_node === null) return;
			if (parameterData.name === "name") {
				const sendData = {
					value: newValue,
					oldValue: nodeNameBefore,
					name: parameterData.name
				};
				emit("valueChanged", sendData);
			} else if (parameterData.name === "parameters") {
				const _nodeType = nodeTypesStore.getNodeType(_node.type, _node.typeVersion);
				if (!_nodeType) return;
				let nodeParameters = getNodeParameters(_nodeType.properties, _node.parameters, false, false, _node, _nodeType);
				const oldNodeParameters = Object.assign({}, nodeParameters);
				nodeParameters = deepCopy(nodeParameters);
				if (parameterData.value && typeof parameterData.value === "object") for (const [parameterName, parameterValue] of Object.entries(parameterData.value)) {
					newValue = parameterValue;
					const parameterPath = nodeSettingsParameters.updateParameterByPath(parameterName, newValue, nodeParameters, _nodeType, _node.typeVersion);
					externalHooks.run("nodeSettings.valueChanged", {
						parameterPath,
						newValue,
						parameters: parameters.value,
						oldNodeParameters
					});
				}
				nodeParameters = getNodeParameters(_nodeType.properties, nodeParameters, true, false, _node, _nodeType);
				for (const key of Object.keys(nodeParameters)) if (nodeParameters?.[key] !== null && nodeParameters?.[key] !== void 0) nodeSettingsParameters.setValue(nodeValues, `parameters.${key}`, nodeParameters[key]);
				if (nodeParameters) {
					const updateInformation = {
						name: _node.name,
						value: nodeParameters
					};
					workflowDocumentStore?.value?.setNodeParameters(updateInformation);
					nodeHelpers.updateNodeParameterIssuesByName(_node.name);
					nodeHelpers.updateNodeCredentialIssuesByName(_node.name);
					nodeHelpers.updateNodeInputIssuesByName(_node.name);
				}
			} else if (nameIsParameter(parameterData)) nodeSettingsParameters.updateNodeParameter(nodeValues, parameterData, newValue, _node, isToolNode.value);
			else if (parameterData.name.includes(".") || parameterData.name.includes("[")) {
				const topLevelKey = parameterData.name.split(/[.[]/)[0];
				const valueForSetter = newValue === void 0 ? null : newValue;
				nodeSettingsParameters.setValue(nodeValues, parameterData.name, valueForSetter);
				workflowDocumentStore?.value?.setNodeValue({
					name: _node.name,
					key: topLevelKey,
					value: deepCopy(nodeValues.value[topLevelKey])
				});
			} else {
				nodeValues.value = {
					...nodeValues.value,
					[parameterData.name]: newValue
				};
				const updateInformation = {
					name: _node.name,
					key: parameterData.name,
					value: newValue
				};
				workflowDocumentStore?.value?.setNodeValue(updateInformation);
			}
		};
		const setHttpNodeParameters = (parameters) => {
			try {
				valueChanged({
					node: node.value?.name,
					name: "parameters",
					value: parameters
				});
			} catch (error) {
				console.error("Failed to apply cURL parameters to node:", error);
			}
		};
		const onSwitchSelectedNode = (node) => {
			emit("switchSelectedNode", node);
		};
		const onOpenConnectionNodeCreator = (nodeName, connectionType, connectionIndex = 0) => {
			emit("openConnectionNodeCreator", nodeName, connectionType, connectionIndex);
		};
		const populateHiddenIssuesSet = () => {
			if (!node.value || !workflowDocumentStore?.value?.isNodePristine(node.value.name)) return;
			hiddenIssuesInputs.value.push("credentials");
			parametersByTab.value.params.forEach((parameter) => {
				hiddenIssuesInputs.value.push(parameter.name);
			});
			workflowDocumentStore?.value?.setNodePristine(node.value.name, false);
		};
		const nodeSettings = computed(() => createCommonNodeSettings(isToolNode.value || isModelNode.value, i18n.baseText.bind(i18n), settingsStore.isOtelCustomSpanAttributesEnabled));
		const ndvAgentConfig = inject(NdvAgentConfigKey, null);
		const isAgentNode = computed(() => isAgentNodeV2(node.value));
		const showAgentNdvControls = computed(() => isAgentNode.value && ndvAgentConfig !== null);
		const agentNdvMode = computed(() => ndvAgentConfig?.mode?.value ?? "referenced");
		const skipNodeCredentialsFetch = computed(() => showAgentNdvControls.value && agentNdvMode.value === "inline");
		const onParameterBlur = (parameterName) => {
			hiddenIssuesInputs.value = hiddenIssuesInputs.value.filter((name) => name !== parameterName);
		};
		const onWorkflowActivate = () => {
			hiddenIssuesInputs.value = [];
			emit("activate");
		};
		const onNodeExecute = () => {
			hiddenIssuesInputs.value = [];
			subConnections.value?.showNodeInputsIssues();
			emit("execute");
		};
		const credentialSelected = (updateInformation) => {
			workflowDocumentStore?.value?.updateNodeProperties(updateInformation);
			const node = workflowDocumentStore?.value?.getNodeByName(updateInformation.name) ?? null;
			if (node) nodeHelpers.updateNodeCredentialIssues(node);
			externalHooks.run("nodeSettings.credentialSelected", { updateInformation });
		};
		const nameChanged = (name) => {
			if (node.value) historyStore.pushCommandToUndo(new RenameNodeCommand(node.value.name, name, Date.now()));
			valueChanged({
				value: name,
				name: "name"
			});
		};
		const setNodeValues = () => {
			if (!node.value) {
				nodeValuesInitialized.value = true;
				return;
			}
			if (nodeType.value !== null) {
				nodeValid.value = true;
				nodeValues.value = collectSettings(node.value, nodeSettings.value);
			} else nodeValid.value = false;
			nodeValuesInitialized.value = true;
		};
		const uiStore = useUIStore();
		const workflowSaving = useWorkflowSaving({ router: useRouter() });
		/** Returns whether the node changed version. */
		const setNodeVersion = (targetVersion) => {
			const currentNode = node.value;
			const currentType = nodeType.value;
			if (!currentNode || !currentType) return false;
			const targetType = nodeTypesStore.getNodeType(currentNode.type, targetVersion);
			if (!targetType) return false;
			const savedParameters = getNodeParameters(currentType.properties, currentNode.parameters, false, false, currentNode, currentType);
			const { parameters: carriedParameters, setAside, changedDefaults, droppedCredentials } = carryOverNodeParameters({
				...currentNode,
				parameters: savedParameters ?? {}
			}, currentType, targetType, targetVersion);
			const targetParameters = getNodeParameters(targetType.properties, carriedParameters, true, false, {
				...currentNode,
				typeVersion: targetVersion
			}, targetType);
			const fromVersion = currentNode.typeVersion;
			const before = snapshotNode(currentNode);
			const connectionsBefore = canvasOperations.getNodeConnectionsById(currentNode.name);
			const workflow = { expression: workflowDocumentStore.value.getExpressionHandler() };
			const previousOutputs = getNodeOutputs(workflow, currentNode, currentType);
			workflowDocumentStore.value.setNodeTypeVersion(currentNode.name, targetVersion, targetParameters ?? carriedParameters);
			const updatedNode = workflowDocumentStore.value.getNodeByName(currentNode.name) ?? currentNode;
			const unfitConnections = [targetType.inputs, targetType.outputs].every((ports) => {
				if (Array.isArray(ports)) return true;
				try {
					return Array.isArray(workflow.expression.getSimpleParameterValue(updatedNode, ports, "internal", {}));
				} catch {
					return false;
				}
			}) ? getUnfitNodeConnections(currentNode.name, workflowDocumentStore.value.connectionsBySourceNode, getNodeInputs(workflow, updatedNode, targetType), getNodeOutputs(workflow, updatedNode, targetType), (name) => workflowDocumentStore.value.getNodeByName(name)?.type, previousOutputs) : [];
			const removedConnections = [];
			for (const connection of unfitConnections) {
				const sourceNode = workflowDocumentStore.value.getNodeByName(connection[0].node);
				const targetNode = workflowDocumentStore.value.getNodeByName(connection[1].node);
				if (!sourceNode || !targetNode) continue;
				canvasOperations.deleteConnection(mapLegacyConnectionToCanvasConnection(sourceNode, targetNode, connection), { validateNodeGroups: false });
				removedConnections.push(connection);
			}
			historyStore.pushCommandToUndo(new ChangeNodeVersionCommand(currentNode.id, before, updatedNode, connectionsBefore, canvasOperations.getNodeConnectionsById(currentNode.name), Date.now()));
			if (ndvStore.value.activeNodeName === currentNode.name) ndvStore.value.setNodeVersionChange(currentNode.id, {
				setAside,
				changedDefaults,
				removedConnections,
				droppedCredentials,
				fromVersion,
				toVersion: currentNode.typeVersion
			});
			setNodeValues();
			hiddenIssuesInputs.value = [];
			nodeHelpers.updateNodeParameterIssuesByName(currentNode.name);
			nodeHelpers.updateNodeCredentialIssuesByName(currentNode.name);
			nodeHelpers.updateNodeInputIssuesByName(currentNode.name);
			openPanel.value = "params";
			return true;
		};
		const applyNodeVersion = async (targetVersion) => {
			const nodeId = node.value?.id;
			if (!nodeId || isVersionPickerDisabled.value) return;
			isSavingVersion.value = true;
			try {
				if (uiStore.stateIsDirty && !await workflowSaving.saveCurrentWorkflow()) return;
				if (node.value?.id !== nodeId || !setNodeVersion(targetVersion)) return;
				await workflowSaving.saveCurrentWorkflow();
			} finally {
				isSavingVersion.value = false;
			}
		};
		const undoNodeVersion = async () => {
			const command = undoableVersionChange.value;
			if (!command || props.readOnly || isSavingVersion.value) return;
			historyStore.popUndoableToUndo();
			if (!await historyStore.revertCommand(command, "undo")) return;
			telemetry.track("User hit undo", {
				commands_length: 1,
				commands: [command.name]
			});
			setNodeValues();
			hiddenIssuesInputs.value = [];
		};
		const onStopExecution = () => {
			emit("stopExecution");
		};
		const openSettings = () => {
			openPanel.value = "settings";
		};
		const onTabSelect = (tab) => {
			openPanel.value = tab;
		};
		const onFeatureRequestClick = () => {
			window.open(featureRequestUrl.value, "_blank");
			if (node.value) telemetry.track("User clicked ndv link", {
				node_type: node.value.type,
				workflow_id: workflowDocumentStore.value.workflowId,
				push_ref: props.pushRef,
				pane: NodeConnectionTypes.Main,
				type: "i-wish-this-node-would"
			});
		};
		watch(node, () => {
			setNodeValues();
		});
		onMounted(async () => {
			populateHiddenIssuesSet();
			setNodeValues();
			props.eventBus?.on("openSettings", openSettings);
			if (node.value !== null) nodeHelpers.updateNodeParameterIssues(node.value, nodeType.value);
			importCurlEventBus.on("setHttpNodeParameters", setHttpNodeParameters);
			ndvEventBus.on("updateParameterValue", valueChanged);
		});
		onBeforeUnmount(() => {
			props.eventBus?.off("openSettings", openSettings);
			importCurlEventBus.off("setHttpNodeParameters", setHttpNodeParameters);
			ndvEventBus.off("updateParameterValue", valueChanged);
		});
		function displayCredentials(credentialTypeDescription) {
			if (credentialTypeDescription.displayOptions === void 0) return true;
			return !!node.value && nodeHelpers.displayParameter(node.value.parameters, credentialTypeDescription, "", node.value);
		}
		function handleSelectAction(params) {
			for (const [key, value] of Object.entries(params)) valueChanged({
				name: `parameters.${key}`,
				value
			});
			if (isDisplayingCredentials.value && !areAllCredentialsSet.value) {
				onTabSelect("credential");
				return;
			}
			if (parametersByTab.value.params.length > 0) onTabSelect("params");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass({
					"node-settings": true,
					dragging: __props.dragging,
					embedded: props.isEmbeddedInCanvas
				}),
				"data-has-output-connection": hasOutputConnection.value
			}, [
				__props.isEmbeddedInCanvas && node.value ? (openBlock(), createBlock(ExperimentalEmbeddedNdvHeader_default, {
					key: 0,
					node: node.value,
					"selected-tab": openPanel.value,
					"read-only": isReadOnly.value || unref(isRestricted),
					"hide-tabs": unref(isRestricted),
					"node-type": nodeType.value,
					"push-ref": __props.pushRef,
					"sub-title": __props.subTitle,
					"extra-tabs-class-name": __props.extraTabsClassName,
					"include-action": parametersByTab.value.action.length > 0,
					"include-credential": isDisplayingCredentials.value,
					"has-credential-issue": !unref(areAllCredentialsSet),
					onNameChanged: nameChanged,
					onTabChanged: onTabSelect,
					onDblclickTitle: _cache[0] || (_cache[0] = ($event) => emit("dblclickHeader", $event))
				}, {
					actions: withCtx(() => [renderSlot(_ctx.$slots, "actions", {}, void 0, true)]),
					_: 3
				}, 8, [
					"node",
					"selected-tab",
					"read-only",
					"hide-tabs",
					"node-type",
					"push-ref",
					"sub-title",
					"extra-tabs-class-name",
					"include-action",
					"include-credential",
					"has-credential-issue"
				])) : node.value && nodeValid.value && !unref(isRestricted) ? (openBlock(), createBlock(NodeSettingsHeader_default, {
					key: 1,
					"selected-tab": openPanel.value,
					"node-name": node.value.name,
					"node-type": nodeType.value,
					"execute-button-tooltip": executeButtonTooltip.value,
					"hide-execute": props.hideExecute || !isExecutable.value || __props.blockUI || !node.value || !nodeValid.value || isDeprecated.value,
					"disable-execute": outputPanelEditMode.value.enabled && !isTriggerNode.value,
					"hide-tabs": !nodeValid.value,
					"hide-docs": props.hideDocs,
					"push-ref": __props.pushRef,
					"has-newer-version": hasNewerVersion.value,
					onExecute: onNodeExecute,
					onStopExecution,
					onTabChanged: onTabSelect
				}, null, 8, [
					"selected-tab",
					"node-name",
					"node-type",
					"execute-button-tooltip",
					"hide-execute",
					"disable-execute",
					"hide-tabs",
					"hide-docs",
					"push-ref",
					"has-newer-version"
				])) : createCommentVNode("", true),
				node.value && !nodeValid.value ? (openBlock(), createBlock(NodeSettingsInvalidNodeWarning_default, {
					key: 2,
					node: node.value,
					"preview-mode": isDemoPreview.value
				}, null, 8, ["node", "preview-mode"])) : createCommentVNode("", true),
				node.value && nodeValid.value && unref(isRestricted) ? (openBlock(), createBlock(unref(RestrictedNodePanel_default), {
					key: 3,
					"node-type-name": nodeType.value?.displayName ?? node.value.type,
					restriction: unref(restriction),
					"show-replace": !__props.isEmbeddedInCanvas && !__props.readOnly,
					onReplaceNode: _cache[1] || (_cache[1] = ($event) => emit("replaceNode", node.value.id))
				}, null, 8, [
					"node-type-name",
					"restriction",
					"show-replace"
				])) : node.value && nodeValid.value ? (openBlock(), createElementBlock("div", {
					key: 4,
					ref_key: "nodeParameterWrapper",
					ref: nodeParameterWrapper,
					class: normalizeClass([
						"node-parameters-wrapper",
						"ph-no-capture",
						shouldShowStaticScrollbar.value ? "with-static-scrollbar" : "",
						__props.extraParameterWrapperClassName ?? ""
					]),
					"data-test-id": "node-parameters",
					onWheelCapture: _cache[2] || (_cache[2] = ($event) => emit("captureWheelBody", $event))
				}, [
					isDeprecated.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "danger",
						class: "mt-xs",
						"data-test-id": "node-deprecated-notice"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(deprecatedNotice.value), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					hasForeignCredential.value && !isHomeProjectTeam.value ? (openBlock(), createBlock(unref(N8nNotice_default), {
						key: 1,
						content: unref(i18n).baseText("nodeSettings.hasForeignCredential", { interpolate: { owner: credentialOwnerName.value } })
					}, null, 8, ["content"])) : createCommentVNode("", true),
					createVNode(FreeAiCreditsCallout_default),
					createVNode(NodeStorageLimitCallout_default),
					node.value ? (openBlock(), createBlock(unref(RestrictedSubWorkflowCallout_default), {
						key: 2,
						"parent-workflow-id": unref(workflowDocumentStore).workflowId,
						node: node.value,
						enabled: canCheckSubWorkflowPolicy.value,
						"label-of": unref(labelOf)
					}, null, 8, [
						"parent-workflow-id",
						"node",
						"enabled",
						"label-of"
					])) : createCommentVNode("", true),
					openPanel.value === "action" ? (openBlock(), createBlock(NodeActionsList_default, {
						key: 3,
						class: "action-tab",
						node: node.value,
						onActionSelected: handleSelectAction
					}, null, 8, ["node"])) : createCommentVNode("", true),
					openPanel.value === "credential" ? (openBlock(), createBlock(NodeCredentials_default, {
						key: 4,
						node: node.value,
						readonly: __props.readOnly || isDeprecated.value,
						"show-all": true,
						"hide-issues": hiddenIssuesInputs.value.includes("credentials"),
						"hide-ask-assistant": hideCredentialHelp.value,
						onCredentialSelected: credentialSelected,
						onValueChanged: valueChanged,
						onBlur: onParameterBlur
					}, null, 8, [
						"node",
						"readonly",
						"hide-issues",
						"hide-ask-assistant"
					])) : createCommentVNode("", true),
					withDirectives(createBaseVNode("div", null, [
						unref(isVersionPickerEnabled) && node.value && nodeType.value && versionChange.value ? (openBlock(), createBlock(NodeVersionChangeBanner_default, {
							node: node.value,
							"node-type": nodeType.value,
							key: `${versionChange.value.fromVersion}-${node.value.typeVersion}`,
							change: versionChange.value,
							"can-undo": !__props.readOnly && !isSavingVersion.value && !!undoableVersionChange.value,
							class: normalizeClass(_ctx.$style.versionChangeBanner),
							onUndo: undoNodeVersion
						}, null, 8, [
							"node",
							"node-type",
							"change",
							"can-undo",
							"class"
						])) : createCommentVNode("", true),
						createVNode(NodeWebhooks_default, {
							node: node.value,
							"node-type-description": nodeType.value
						}, null, 8, ["node", "node-type-description"]),
						nodeValuesInitialized.value ? (openBlock(), createBlock(ParameterInputList_default, {
							key: unref(isVersionPickerEnabled) ? node.value?.typeVersion : void 0,
							parameters: parametersByTab.value.params,
							"hide-delete": true,
							"node-values": nodeValues.value,
							"is-read-only": isReadOnly.value,
							"hidden-issues-inputs": hiddenIssuesInputs.value,
							path: "parameters",
							node: props.activeNode,
							onValueChanged: valueChanged,
							onActivate: onWorkflowActivate,
							onParameterBlur
						}, {
							default: withCtx(() => [
								showQuickConnectBanner.value ? (openBlock(), createBlock(QuickConnectBanner_default, {
									key: 0,
									text: quickConnect.value?.text ?? "",
									disclaimer: quickConnect.value?.disclaimer,
									class: normalizeClass(_ctx.$style.quickConnectBanner)
								}, null, 8, [
									"text",
									"disclaimer",
									"class"
								])) : createCommentVNode("", true),
								showGatewayCreditsPromotion.value ? (openBlock(), createBlock(GatewayCreditsPromotion_default, {
									key: 1,
									text: unref(promotionText) ?? "",
									class: normalizeClass(_ctx.$style.gatewayCreditsPromotion)
								}, null, 8, ["text", "class"])) : createCommentVNode("", true),
								!__props.isEmbeddedInCanvas && !isDemoPreview.value ? (openBlock(), createBlock(NodeCredentials_default, {
									key: 2,
									node: node.value,
									readonly: __props.readOnly || isDeprecated.value,
									"show-all": true,
									"skip-credentials-fetch": skipNodeCredentialsFetch.value,
									"hide-issues": hiddenIssuesInputs.value.includes("credentials"),
									"hide-ask-assistant": hideCredentialHelp.value,
									onCredentialSelected: credentialSelected,
									onValueChanged: valueChanged,
									onBlur: onParameterBlur
								}, null, 8, [
									"node",
									"readonly",
									"skip-credentials-fetch",
									"hide-issues",
									"hide-ask-assistant"
								])) : createCommentVNode("", true)
							]),
							_: 1
						}, 8, [
							"parameters",
							"node-values",
							"is-read-only",
							"hidden-issues-inputs",
							"node"
						])) : createCommentVNode("", true),
						showAgentNdvControls.value && agentNdvMode.value === "referenced" ? (openBlock(), createBlock(AgentNdvReferencedSummary_default, {
							key: 2,
							"is-read-only": isReadOnly.value
						}, null, 8, ["is-read-only"])) : createCommentVNode("", true),
						showAgentNdvControls.value && agentNdvMode.value === "inline" ? (openBlock(), createBlock(AgentNdvInlineControls_default, {
							key: 3,
							"is-read-only": isReadOnly.value
						}, null, 8, ["is-read-only"])) : createCommentVNode("", true),
						showNoParametersNotice.value ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(N8nText_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.thisNodeDoesNotHaveAnyParameters")), 1)]),
							_: 1
						})])) : createCommentVNode("", true),
						unref(nodeHelpers).isCustomApiCallSelected(nodeValues.value) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(unref(N8nNotice_default), { content: unref(i18n).baseText("nodeSettings.useTheHttpRequestNode", { interpolate: { nodeTypeDisplayName: nodeType.value?.displayName ?? "" } }) }, null, 8, ["content"])])) : createCommentVNode("", true)
					], 512), [[vShow, openPanel.value === "params"]]),
					withDirectives(createBaseVNode("div", null, [
						unref(canUpdatePackage) && unref(hasUpdateAvailable) ? (openBlock(), createBlock(CommunityNodeUpdateInfo_default, {
							key: 0,
							"data-test-id": "update-available",
							"package-name": packageName.value,
							style: { "margin-top": "var(--spacing--sm)" },
							source: "node settings"
						}, null, 8, ["package-name"])) : createCommentVNode("", true),
						createVNode(ParameterInputList_default, {
							parameters: parametersByTab.value.settings,
							"node-values": nodeValues.value,
							"is-read-only": isReadOnly.value,
							"hide-delete": true,
							"hidden-issues-inputs": hiddenIssuesInputs.value,
							path: "parameters",
							onValueChanged: valueChanged,
							onParameterBlur
						}, null, 8, [
							"parameters",
							"node-values",
							"is-read-only",
							"hidden-issues-inputs"
						]),
						createVNode(ParameterInputList_default, {
							parameters: nodeSettings.value,
							"hide-delete": true,
							"node-values": nodeValues.value,
							"is-read-only": isReadOnly.value,
							"hidden-issues-inputs": hiddenIssuesInputs.value,
							path: "",
							onValueChanged: valueChanged,
							onParameterBlur
						}, null, 8, [
							"parameters",
							"node-values",
							"is-read-only",
							"hidden-issues-inputs"
						]),
						showVersionPicker.value ? (openBlock(), createBlock(NodeVersionPicker_default, {
							key: 1,
							"node-name": nodeType.value?.displayName ?? "",
							"current-version": node.value.typeVersion,
							latest: versionChoices.value.latest,
							versions: versionChoices.value.listed,
							disabled: isVersionPickerDisabled.value,
							onUpdate: applyNodeVersion
						}, null, 8, [
							"node-name",
							"current-version",
							"latest",
							"versions",
							"disabled"
						])) : (openBlock(), createElementBlock("div", _hoisted_4, [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.nodeVersion", { interpolate: {
							node: nodeType.value?.displayName,
							version: (node.value.typeVersion ?? latestVersion.value).toString()
						} })) + " ", 1), createBaseVNode("span", null, "(" + toDisplayString(nodeVersionTag.value) + ")", 1)]))
					], 512), [[vShow, openPanel.value === "settings"]]),
					featureRequestUrl.value && !__props.isEmbeddedInCanvas ? (openBlock(), createElementBlock("div", {
						key: 5,
						"data-test-id": "node-feature-request",
						class: normalizeClass(_ctx.$style.featureRequest)
					}, [createBaseVNode("a", {
						target: "_blank",
						onClick: onFeatureRequestClick
					}, [createVNode(unref(N8nIcon_default), { icon: "lightbulb" }), createTextVNode(" " + toDisplayString(unref(i18n).baseText("ndv.featureRequest")), 1)])], 2)) : createCommentVNode("", true)
				], 34)) : createCommentVNode("", true),
				node.value && !__props.hideSubConnections ? (openBlock(), createBlock(NDVSubConnections_default, {
					key: 5,
					ref_key: "subConnections",
					ref: subConnections,
					"root-node": node.value,
					onSwitchSelectedNode,
					onOpenConnectionNodeCreator
				}, null, 8, ["root-node"])) : createCommentVNode("", true),
				createVNode(unref(N8nBlockUi_default), {
					show: __props.blockUI,
					class: normalizeClass(_ctx.$style.uiBlocker)
				}, null, 8, ["show", "class"]),
				openPanel.value === "settings" && isCommunityNode.value ? (openBlock(), createBlock(CommunityNodeFooter_default, {
					key: 6,
					"package-name": packageName.value,
					"node-type-name": nodeTypeName.value,
					"show-manage": unref(useUsersStore)().isAdminOrOwner
				}, null, 8, [
					"package-name",
					"node-type-name",
					"show-manage"
				])) : createCommentVNode("", true)
			], 10, _hoisted_1);
		};
	}
}), [["__cssModules", { "$style": {
	featureRequest: "_featureRequest_1wvjf_1",
	quickConnectBanner: "_quickConnectBanner_1wvjf_15",
	gatewayCreditsPromotion: "_gatewayCreditsPromotion_1wvjf_19",
	versionChangeBanner: "_versionChangeBanner_1wvjf_23",
	uiBlocker: "_uiBlocker_1wvjf_27"
} }], ["__scopeId", "data-v-4a5f1ef6"]]);
export { useNdvAgentConfig as a, readAgentSource as c, NdvAgentConfigKey as i, readInlineAgentParameter as l, CanvasNodeAgentChips_default as n, useAgentNavigation as o, buildAgentCardChips as r, inlineAgentToCapabilitySummary as s, NodeSettings_default as t, useNodeDocsUrl as u };
