const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/UnpublishedWorkflowsReminderCardAction-Rf6squPq.js","assets/vendor-DVQduz7e.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-B14ub3uy.js","assets/app-uqjmYx4Y.css","assets/useUnpublishedWorkflowsReminderHandoff-CHy31vh-.js"])))=>i.map(i=>d[i]);
import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $r as require_debounce, Af as openBlock, Bd as Transition, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Io as RouterLink, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Mo as require_dateformat, Nf as renderSlot, Of as onUnmounted, Pf as resolveComponent, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Xd as withKeys, Yd as vShow, Yi as require_isEqual, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, df as defineAsyncComponent, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, pp as toValue, qf as withDirectives, rf as createBaseVNode, rp as onScopeDispose, sf as createSlots, uf as createVNode, vo as defineStore, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { $E as EnterpriseEditionFeature, $L as Checkbox_default, AD as useUsersStore, AI as N8nInlineTextEdit_default, Bu as foldersEventBus, CC as getDebounceTime, CD as useToast, CI as Dialog_default, Dg as useTypeAvailabilityPoliciesStore, Dn as MCP_SETTINGS_VIEW, ED as useCloudPlanStore, Fi as useAgentPermissions, Hh as WontExecuteFilter_default, IR as N8nLoading_default, IT as LOCAL_STORAGE_EXPERIMENTAL_DISMISSED_SUGGESTED_WORKFLOWS, Ix as MCP_ACCESS_ACTIONS, JI as N8nTags_default, JL as N8nSwitch_default, KE as SURFACE_MCP_TO_NEW_CLOUD_USERS_EXPERIMENT, LL as N8nInfoTip_default, LR as N8nBadge_default, MD as useSettingsStore, MI as N8nBreadcrumbs_default, Mx as FOLDER_LIST_ITEM_ACTIONS, OC as TELEMETRY_EVENT, OD as useTelemetry, OL as NewBadge_default, Oh as removePreviewToken, Om as useWorkflowsStore, Pp as useTrialIntroModalStore, QL as N8nInputLabel_default, QR as Input_default, R_ as useEnvironmentsStore, SC as usePostHog, SI as DialogDescription_default, ST as WORKFLOW_HISTORY_VERSION_UNPUBLISH, TD as useStorage, TI as DialogHeader_default, TT as WORKFLOW_SHARE_MODAL_KEY, UM as getResourcePermissions, Vh as WontExecuteCallout_default, Vu as useFoldersStore, W_ as isSelfHealingEnabled, Wh as parseExecutionBlockCauses, XL as N8nOption_default, YL as N8nSelect_default, Y_ as useProjectsStore, Yb as COMMUNITY_PLUS_ENROLLMENT_MODAL, ZE as WORKFLOW_CARD_MCP_TOGGLE_EXPERIMENT, ZL as N8nLink_default, _n as useMcp, _v as useLatestFetch, _z as __vitePreload, aC as CREDENTIAL_EDIT_MODAL_KEY, a_ as sublimeSearch, ag as useMessage, bI as DialogFooter_default, b_ as useWorkflowsListStore, dD as DEBOUNCE_TIME, dh as useNodeTypesStore, dp as NodeIcon_default, dz as N8nIcon_default, eO as ProjectTypes, eT as DUPLICATE_MODAL_KEY, f as useSelfHealingStatus, fF as NodeConnectionTypes, fz as _plugin_vue_export_helper_default, gp as TimeAgo_default, hR as N8nCard_default, h_ as useTagsStore, id as INSTANCE_AI_NEW_VIEW, it as useOpenWorkflowInAssistantStore, jI as BreadcrumbsCurrentItem_default, jR as N8nActionDropdown_default, kD as useBannersStore, ld as INSTANCE_AI_SOURCE_QUERY, lz as N8nButton_default, nT as EXPERIMENT_TEMPLATE_RECO_V3_KEY, nn as useUnpublishedWorkflowsReminderStore, nv as useSourceControlStore, nz as N8nTooltip_default, on as UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_KEYS, pt as SURFACE_MCP_ONBOARDING_MODAL_KEY, qE as TEMPLATE_ONBOARDING_EXPERIMENT, qm as useDocumentTitle, rI as STORES, rR as N8nEmptyState_default, rv as hasPermission, s_ as useCredentialsStore, sz as N8nText_default, tT as EXPERIMENT_TEMPLATE_RECO_V2_KEY, tm as useTemplatesStore, tv as useFavoritesStore, u as promotionEventBus, uR as createEventBus, um as usePrivateCredentials, vn as useMCPStore, vp as useDataTableStore, wC as useDebounce, wD as VIEWS, wI as DialogTitle_default, wd as useCreateAgent, xI as DialogBody_default, xz as useI18n, yF as jsonParse, yR as N8nCallout_default, z_ as ResourceType, zb as useUIStore, zr as Draggable_default } from "./app-B14ub3uy.js";
import { t as EmptySharedSectionActionBox_default } from "./EmptySharedSectionActionBox-C8CS0ECV.js";
import { t as FolderBreadcrumbs_default } from "./FolderBreadcrumbs-Bxcy8nDu.js";
import { n as FolderCardSubtitle_default, r as FolderCardActions_default, t as PublicationIndicator_default } from "./PublicationIndicator-CCQPVWZK.js";
import { t as ProjectCardBadge_default } from "./ProjectCardBadge-BoyW8Sh6.js";
import { t as ResourcesListEmptyState_default } from "./ResourcesListEmptyState-CDgP1Rx3.js";
import { n as useCredentialsAppSelectionStore, r as ResourcesListLoadingState_default, t as useWorkflowsEmptyState } from "./useWorkflowsEmptyState-DAEM5K08.js";
import { t as ResourcesListLayout_default } from "./ResourcesListLayout-hBfkD5mr.js";
import { t as ProjectHeader_default } from "./ProjectHeader-DZuw4bRA.js";
import { t as DependencyPill_default } from "./DependencyPill-D9VeEdgW.js";
import { t as useWorkflowActivate } from "./useWorkflowActivate-ZhjwtqkB.js";
import { t as PrivateCredentialIcon_default } from "./PrivateCredentialIcon-el9o7DVu.js";
import { t as useDependencies } from "./useDependencies-OUu8LoHZ.js";
import { t as useSelfHealingEntry } from "./useSelfHealingEntry-DnJ2CGw_.js";
import { t as WorkflowTagsDropdown_default } from "./WorkflowTagsDropdown-DkEFEb_G.js";
import { t as useFolders } from "./useFolders-DzaV3zcb.js";
import { t as useProjectPages } from "./useProjectPages-CbobD4Q9.js";
import { t as useAITemplatesStarterCollectionStore } from "./aiTemplatesStarterCollection.store-fSWH8D7f.js";
import { t as useReadyToRunWorkflowsStore } from "./readyToRunWorkflows.store-BhqwN8l-.js";
import { t as usePersonalizedTemplatesV2Store } from "./templateRecoV2.store-BHVZVyA1.js";
import { t as usePersonalizedTemplatesV3Store } from "./personalizedTemplatesV3.store-jaaVLVei.js";
import { t as useSurfaceMcpToNewCloudUsersStore } from "./surfaceMcpToNewCloudUsers.store-CB_zPVJU.js";
import { i as useAgentListStore, r as useEmptyStateDetection, t as useReadyToRunStore } from "./readyToRun.store-BxI16vtK.js";
import { t as useInstallNode } from "./useInstallNode-BDSlupkH.js";
import { t as ContactAdministratorToInstall_default } from "./ContactAdministratorToInstall-Du41j6h2.js";
import { t as verified_default } from "./verified-BhYe9Nsb.js";
import "./src-BjeN2tzu.js";
import { t as useInsightsStore } from "./insights.store-a17Jpp9P.js";
import { t as InsightsSummary_default } from "./InsightsSummary-Devrf_A4.js";
import { t as useUsageStore } from "./usage.store-D192buEn.js";
// src/features/core/folders/components/FolderCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$8 = { "data-test-id": "folder-card" };
var _hoisted_2$2 = { key: 0 };
var FolderCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "FolderCard",
	props: {
		data: {},
		personalProject: {},
		actions: { default: () => [] },
		readOnly: {
			type: Boolean,
			default: true
		},
		showOwnershipBadge: {
			type: Boolean,
			default: false
		},
		showMcpAccessActions: {
			type: Boolean,
			default: false
		}
	},
	emits: ["action", "folderOpened"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const foldersStore = useFoldersStore();
		const emit = __emit;
		const hiddenBreadcrumbsItemsAsync = ref(new Promise(() => {}));
		const cachedHiddenBreadcrumbsItems = ref([]);
		const resourceTypeLabel = computed(() => i18n.baseText("generic.folder").toLowerCase());
		const cardUrl = computed(() => {
			return getFolderUrl(props.data.id);
		});
		const projectName = computed(() => {
			if (props.data.homeProject?.type === ProjectTypes.Personal) return i18n.baseText("projects.menu.personal");
			return props.data.homeProject?.name;
		});
		const cardBreadcrumbs = computed(() => {
			if (props.data.parentFolder) return [{
				id: props.data.parentFolder.id,
				name: props.data.parentFolder.name,
				label: props.data.parentFolder.name,
				href: router.resolve({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId: props.data.homeProject?.id,
						folderId: props.data.parentFolder.id
					}
				}).fullPath
			}];
			return [];
		});
		const showCardBreadcrumbs = computed(() => {
			return props.showOwnershipBadge && cardBreadcrumbs.value.length;
		});
		const getFolderUrl = (folderId) => {
			return router.resolve({
				name: VIEWS.PROJECTS_FOLDERS,
				params: {
					projectId: route.params.projectId,
					folderId
				},
				query: route.query
			}).fullPath;
		};
		const onAction = async (action) => {
			if (action === FOLDER_LIST_ITEM_ACTIONS.OPEN) {
				emit("folderOpened", { folder: props.data });
				await router.push(cardUrl.value);
				return;
			}
			emit("action", {
				action,
				folderId: props.data.id
			});
		};
		const fetchHiddenBreadCrumbsItems = async () => {
			if (!props.data.homeProject?.id || !projectName.value || !props.data.parentFolder) hiddenBreadcrumbsItemsAsync.value = Promise.resolve([]);
			else {
				if (cachedHiddenBreadcrumbsItems.value.length) {
					hiddenBreadcrumbsItemsAsync.value = Promise.resolve(cachedHiddenBreadcrumbsItems.value);
					return;
				}
				const loadedItem = foldersStore.getHiddenBreadcrumbsItems({
					id: props.data.homeProject.id,
					name: projectName.value
				}, props.data.parentFolder.id);
				hiddenBreadcrumbsItemsAsync.value = loadedItem;
				cachedHiddenBreadcrumbsItems.value = await loadedItem;
			}
		};
		const onBreadcrumbItemClick = async (item) => {
			if (item.href) await router.push(item.href);
		};
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createElementBlock("div", _hoisted_1$8, [createVNode(_component_RouterLink, {
				to: cardUrl.value,
				onClick: _cache[1] || (_cache[1] = () => emit("folderOpened", { folder: props.data }))
			}, {
				default: withCtx(() => [createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.card),
					hoverable: ""
				}, {
					prepend: withCtx(() => [createVNode(unref(N8nIcon_default), {
						"data-test-id": "folder-card-icon",
						size: "xlarge",
						class: normalizeClass(_ctx.$style["folder-icon"]),
						icon: "folder"
					}, null, 8, ["class"])]),
					header: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["card-header"]) }, [createVNode(unref(N8nText_default), {
						tag: "h2",
						bold: "",
						step: "sm",
						"data-test-id": "folder-card-name"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.data.name), 1)]),
						_: 1
					}), __props.readOnly ? (openBlock(), createBlock(unref(N8nBadge_default), {
						key: 0,
						class: "ml-3xs",
						variant: "outline"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.item.readonly")), 1)]),
						_: 1
					})) : createCommentVNode("", true)], 2)]),
					footer: withCtx(() => [createVNode(FolderCardSubtitle_default, {
						"resource-count": __props.data.workflowCount,
						"resource-label": unref(i18n).baseText("generic.workflow", { interpolate: { count: __props.data.workflowCount } }),
						"sub-folder-count": __props.data.subFolderCount,
						"updated-at": __props.data.updatedAt,
						"created-at": __props.data.createdAt
					}, null, 8, [
						"resource-count",
						"resource-label",
						"sub-folder-count",
						"updated-at",
						"created-at"
					])]),
					append: withCtx(() => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style["card-actions"]),
						onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop", "prevent"]))
					}, [__props.data.homeProject && __props.showOwnershipBadge ? (openBlock(), createElementBlock("div", _hoisted_2$2, [createVNode(ProjectCardBadge_default, {
						class: normalizeClass({
							[_ctx.$style.cardBadge]: true,
							[_ctx.$style["with-breadcrumbs"]]: showCardBreadcrumbs.value
						}),
						resource: __props.data,
						"resource-type": unref(ResourceType).Workflow,
						"resource-type-label": resourceTypeLabel.value,
						"personal-project": __props.personalProject,
						"show-badge-border": false
					}, {
						default: withCtx(() => [showCardBreadcrumbs.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.breadcrumbs)
						}, [createVNode(unref(N8nBreadcrumbs_default), {
							items: cardBreadcrumbs.value,
							"hidden-items": __props.data.parentFolder?.parentFolderId !== null ? hiddenBreadcrumbsItemsAsync.value : void 0,
							"path-truncated": __props.data.parentFolder?.parentFolderId !== null,
							"highlight-last-item": false,
							"hidden-items-trigger": "hover",
							theme: "small",
							"data-test-id": "folder-card-breadcrumbs",
							onTooltipOpened: fetchHiddenBreadCrumbsItems,
							onItemSelected: onBreadcrumbItemClick
						}, {
							prepend: withCtx(() => [..._cache[2] || (_cache[2] = [])]),
							_: 1
						}, 8, [
							"items",
							"hidden-items",
							"path-truncated"
						])], 2)) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"class",
						"resource",
						"resource-type",
						"resource-type-label",
						"personal-project"
					])])) : createCommentVNode("", true), createVNode(FolderCardActions_default, {
						folder: __props.data,
						actions: __props.actions,
						"show-mcp-access-actions": __props.showMcpAccessActions,
						onAction
					}, null, 8, [
						"folder",
						"actions",
						"show-mcp-access-actions"
					])], 2)]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, ["to"])]);
		};
	}
}), [["__cssModules", { "$style": {
	"folder-icon": "_folder-icon_k84r9_113",
	"card-header": "_card-header_k84r9_120",
	cardBadge: "_cardBadge_k84r9_128",
	"with-breadcrumbs": "_with-breadcrumbs_k84r9_128",
	"card-actions": "_card-actions_k84r9_135",
	card: "_card_k84r9_120"
} }]]);
// src/experiments/openWorkflowInAssistant/composables/useOpenInAssistantCard.ts
var import_dateformat = /* @__PURE__ */ __toESM(require_dateformat(), 1);
/** The experiment only touches cards the user could edit anyway, in a project. */
function canOpenInAssistant(workflow, readOnly) {
	return Boolean(getResourcePermissions(workflow.scopes).workflow.update) && !readOnly && !workflow.isArchived && Boolean(workflow.homeProject?.id);
}
/**
* Intercepts a workflow card click for treatment users. Returns false when the
* card should open the way it always has, so the host keeps its own body.
* Synchronous, because `window.open` must stay in the click's own task.
*/
function useOpenInAssistantCard(props) {
	const router = useRouter();
	const store = useOpenWorkflowInAssistantStore();
	return (event) => {
		if (!canOpenInAssistant(props.data, props.readOnly) || !store.opensInAssistant) return false;
		const route = {
			name: INSTANCE_AI_NEW_VIEW,
			query: { workflowId: props.data.id }
		};
		if (event?.ctrlKey || event?.metaKey) window.open(router.resolve(route).href, "_blank");
		else router.push(route);
		return true;
	};
}
// src/experiments/openWorkflowInAssistant/components/OpenInAssistantCardButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/experiments/openWorkflowInAssistant/components/OpenInAssistantCardButton.vue
var OpenInAssistantCardButton_default = /* @__PURE__ */ defineComponent({
	__name: "OpenInAssistantCardButton",
	props: {
		workflow: {},
		readOnly: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const store = useOpenWorkflowInAssistantStore();
		const show = computed(() => canOpenInAssistant(props.workflow, props.readOnly) && store.showsOptedOutCardButton);
		async function onClick() {
			await router.push({
				name: INSTANCE_AI_NEW_VIEW,
				query: {
					workflowId: props.workflow.id,
					[INSTANCE_AI_SOURCE_QUERY]: "workflow_list_button"
				}
			});
		}
		return (_ctx, _cache) => {
			return show.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				content: unref(i18n).baseText("experiments.openWorkflowInAssistant.cardButtonTooltip"),
				placement: "top"
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					"icon-only": "",
					size: "small",
					"aria-label": unref(i18n).baseText("experiments.openWorkflowInAssistant.cardButtonTooltip"),
					"data-test-id": "workflow-card-open-in-assistant",
					onClick
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "n8n-assistant",
						size: 12
					})]),
					_: 1
				}, 8, ["aria-label"])]),
				_: 1
			}, 8, ["content"])) : createCommentVNode("", true);
		};
	}
});
// src/app/components/WorkflowCardMcpToggle.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var WorkflowCardMcpToggle_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowCardMcpToggle",
	props: {
		workflowId: {},
		availableInMcp: { type: Boolean },
		canEdit: { type: Boolean },
		isMcpEnabled: { type: Boolean },
		isMcpModuleActive: { type: Boolean },
		canManageInstanceMcp: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const locale = useI18n();
		const toast = useToast();
		const uiStore = useUIStore();
		const mcpStore = useMCPStore();
		const mcp = useMcp();
		const optimisticAvailability = ref(null);
		const isAvailableInMCP = computed(() => optimisticAvailability.value ?? props.availableInMcp);
		const showToggle = computed(() => props.isMcpModuleActive && (props.canEdit || isAvailableInMCP.value));
		const switchModelValue = computed(() => props.isMcpEnabled && isAvailableInMCP.value);
		const blockedByMissingAdminScope = computed(() => !props.isMcpEnabled && !props.canManageInstanceMcp);
		const switchDisabled = computed(() => !props.canEdit || blockedByMissingAdminScope.value);
		const tooltipContent = computed(() => {
			if (!props.canEdit) return locale.baseText("workflows.item.availableInMCP");
			if (blockedByMissingAdminScope.value) return locale.baseText("workflows.item.mcpDisabledByInstance");
			return switchModelValue.value ? locale.baseText("workflows.item.disableMCPAccess") : locale.baseText("workflows.item.enableMCPAccess");
		});
		async function toggleMcpAccess(enabled) {
			try {
				await mcpStore.toggleWorkflowMcpAccess(props.workflowId, enabled);
				optimisticAvailability.value = enabled;
				if (enabled) mcp.trackMcpAccessEnabledForWorkflow(props.workflowId);
			} catch (error) {
				toast.showError(error, locale.baseText("workflowSettings.toggleMCP.error.title"));
			}
		}
		async function onSwitchChange(nextValue) {
			if (props.isMcpEnabled) {
				await toggleMcpAccess(nextValue);
				return;
			}
			uiStore.openModalWithData({
				name: SURFACE_MCP_ONBOARDING_MODAL_KEY,
				data: {
					surface: "workflow_card",
					onMcpAccessEnabled: () => {
						if (isAvailableInMCP.value) return;
						toggleMcpAccess(true);
					}
				}
			});
		}
		return (_ctx, _cache) => {
			return showToggle.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				placement: "top",
				content: tooltipContent.value
			}, {
				default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.container) }, [createVNode(unref(N8nIcon_default), {
					class: normalizeClass(_ctx.$style.icon),
					icon: "mcp",
					size: "medium"
				}, null, 8, ["class"]), createVNode(unref(N8nSwitch_default), {
					"model-value": switchModelValue.value,
					disabled: switchDisabled.value,
					size: "small",
					"aria-label": tooltipContent.value,
					"data-test-id": "workflow-card-mcp-toggle",
					"onUpdate:modelValue": onSwitchChange,
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, null, 8, [
					"model-value",
					"disabled",
					"aria-label"
				])], 2)]),
				_: 1
			}, 8, ["content"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_mfjuf_1",
	icon: "_icon_mfjuf_7"
} }]]);
// src/app/components/WorkflowCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$7 = ["aria-label"];
var _hoisted_2$1 = { "data-test-id": "workflow-card-actions" };
var WorkflowCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowCard",
	props: {
		data: {},
		readOnly: {
			type: Boolean,
			default: false
		},
		workflowListEventBus: { default: void 0 },
		showOwnershipBadge: {
			type: Boolean,
			default: false
		},
		isMcpEnabled: {
			type: Boolean,
			default: false
		},
		isMcpModuleActive: {
			type: Boolean,
			default: false
		},
		canManageInstanceMcp: {
			type: Boolean,
			default: false
		},
		isWorkflowCardMcpToggleEnabled: {
			type: Boolean,
			default: false
		},
		areFoldersEnabled: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"expand:tags",
		"click:tag",
		"workflow:deleted",
		"workflow:archived",
		"workflow:unarchived",
		"workflow:unpublished",
		"workflow:published",
		"workflow:active-toggle",
		"action:move-to-folder"
	],
	setup(__props, { emit: __emit }) {
		const WORKFLOW_LIST_ITEM_ACTIONS = {
			OPEN: "open",
			SHARE: "share",
			DUPLICATE: "duplicate",
			DELETE: "delete",
			ARCHIVE: "archive",
			UNARCHIVE: "unarchive",
			MOVE_TO_FOLDER: "moveToFolder",
			ENABLE_MCP_ACCESS: "enableMCPAccess",
			REMOVE_MCP_ACCESS: "removeMCPAccess",
			UNPUBLISH: "unpublish",
			PUBLISH: "publish",
			TOGGLE_FAVORITE: "toggleFavorite",
			CONFIGURE_SELF_HEALING: "configureSelfHealing"
		};
		const props = __props;
		const emit = __emit;
		const toast = useToast();
		const message = useMessage();
		const locale = useI18n();
		const router = useRouter();
		const route = useRoute();
		const telemetry = useTelemetry();
		const { isEnabled: isPrivateCredentialsEnabled } = usePrivateCredentials();
		const { hasDependencies } = useDependencies();
		const selfHealingEntry = useSelfHealingEntry();
		const { getWorkflowStatus } = useSelfHealingStatus();
		const uiStore = useUIStore();
		const usersStore = useUsersStore();
		const workflowsStore = useWorkflowsStore();
		const workflowsListStore = useWorkflowsListStore();
		const projectsStore = useProjectsStore();
		const foldersStore = useFoldersStore();
		const favoritesStore = useFavoritesStore();
		const mcpStore = useMCPStore();
		const mcp = useMcp();
		const workflowActivate = useWorkflowActivate();
		const hiddenBreadcrumbsItemsAsync = ref(new Promise(() => {}));
		const cachedHiddenBreadcrumbsItems = ref([]);
		const resourceTypeLabel = computed(() => locale.baseText("generic.workflow").toLowerCase());
		const currentUser = computed(() => usersStore.currentUser ?? {});
		const workflowPermissions = computed(() => getResourcePermissions(props.data.scopes).workflow);
		const globalPermissions = computed(() => getResourcePermissions(usersStore.currentUser?.globalScopes).workflow);
		const projectPermissions = computed(() => getResourcePermissions(projectsStore.myProjects?.find((p) => props.data.homeProject?.id === p.id)?.scopes).workflow);
		const canCreateWorkflow = computed(() => globalPermissions.value.create ?? projectPermissions.value.create);
		const showCardBreadcrumbs = computed(() => {
			return props.showOwnershipBadge && !isSomeoneElsesWorkflow.value && cardBreadcrumbs.value.length;
		});
		const projectName = computed(() => {
			if (props.data.homeProject?.type === ProjectTypes.Personal) return locale.baseText("projects.menu.personal");
			return props.data.homeProject?.name;
		});
		const cardBreadcrumbs = computed(() => {
			if (props.data.parentFolder) return [{
				id: props.data.parentFolder.id,
				name: props.data.parentFolder.name,
				label: props.data.parentFolder.name,
				href: router.resolve({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId: props.data.homeProject?.id,
						folderId: props.data.parentFolder.id
					}
				}).fullPath
			}];
			return [];
		});
		const actions = computed(() => {
			const items = [{
				label: locale.baseText("workflows.item.open"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.OPEN
			}];
			if (workflowPermissions.value.share) items.push({
				label: locale.baseText("workflows.item.share"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.SHARE
			});
			items.push({
				label: favoritesStore.isFavorite(props.data.id, "workflow") ? locale.baseText("favorites.remove") : locale.baseText("favorites.add"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.TOGGLE_FAVORITE
			});
			if (workflowPermissions.value.read && canCreateWorkflow.value && !props.readOnly && !props.data.isArchived) items.push({
				label: locale.baseText("workflows.item.duplicate"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.DUPLICATE
			});
			if (!props.readOnly && props.areFoldersEnabled && (workflowPermissions.value.update || workflowPermissions.value.move && projectsStore.isTeamProjectFeatureEnabled) && route.name !== VIEWS.SHARED_WORKFLOWS) items.push({
				label: locale.baseText("folders.actions.moveToFolder"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.MOVE_TO_FOLDER
			});
			if (!isWorkflowPublished.value && workflowPermissions.value.publish && !props.readOnly && !props.data.isArchived) items.push({
				label: locale.baseText("menuActions.publish"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.PUBLISH
			});
			if (isWorkflowPublished.value && workflowPermissions.value.unpublish && !props.readOnly && !props.data.isArchived) items.push({
				label: locale.baseText("menuActions.unpublish"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.UNPUBLISH
			});
			if (canConfigureSelfHealing.value) items.push({
				label: locale.baseText("workflows.item.configureSelfHealing"),
				id: WORKFLOW_LIST_ITEM_ACTIONS.CONFIGURE_SELF_HEALING
			});
			if (!props.isWorkflowCardMcpToggleEnabled && props.isMcpEnabled && workflowPermissions.value.update && !props.readOnly && !props.data.isArchived) {
				if (isAvailableInMCP.value) items.push({
					label: locale.baseText("workflows.item.disableMCPAccess"),
					id: WORKFLOW_LIST_ITEM_ACTIONS.REMOVE_MCP_ACCESS,
					divided: true
				});
				else items.push({
					label: locale.baseText("workflows.item.enableMCPAccess"),
					id: WORKFLOW_LIST_ITEM_ACTIONS.ENABLE_MCP_ACCESS,
					divided: true
				});
			}
			if (workflowPermissions.value.delete && !props.readOnly) {
				if (!props.data.isArchived) items.push({
					label: locale.baseText("workflows.item.archive"),
					id: WORKFLOW_LIST_ITEM_ACTIONS.ARCHIVE,
					divided: true
				});
				else {
					items.push({
						label: locale.baseText("workflows.item.delete"),
						id: WORKFLOW_LIST_ITEM_ACTIONS.DELETE,
						divided: true
					});
					items.push({
						label: locale.baseText("workflows.item.unarchive"),
						id: WORKFLOW_LIST_ITEM_ACTIONS.UNARCHIVE
					});
				}
			}
			return items;
		});
		const formattedCreatedAtDate = computed(() => {
			const currentYear = (/* @__PURE__ */ new Date()).getFullYear().toString();
			return (0, import_dateformat.default)(props.data.createdAt, `d mmmm${String(props.data.createdAt).startsWith(currentYear) ? "" : ", yyyy"}`);
		});
		const canEditMcp = computed(() => Boolean(workflowPermissions.value.update) && !props.readOnly && !props.data.isArchived);
		const openInAssistant = useOpenInAssistantCard(props);
		const mcpToggleStatus = ref(null);
		const isAvailableInMCP = computed(() => mcpToggleStatus.value ?? props.data.settings?.availableInMCP ?? false);
		const showLegacyMcpIndicator = computed(() => !props.isWorkflowCardMcpToggleEnabled && props.isMcpEnabled && isAvailableInMCP.value);
		const isSomeoneElsesWorkflow = computed(() => props.data.homeProject?.type !== ProjectTypes.Team && props.data.homeProject?.id !== projectsStore.personalProject?.id);
		const isWorkflowPublished = computed(() => {
			return props.data.activeVersionId !== null;
		});
		const publicationIndicators = {
			published: {
				variant: "success",
				labelKey: "workflows.published"
			},
			partial: {
				variant: "warning",
				labelKey: "workflows.publicationStatus.partial",
				tooltipKey: "workflows.publicationStatus.partial.tooltip"
			},
			failed: {
				variant: "danger",
				labelKey: "workflows.publicationStatus.failed",
				tooltipKey: "workflows.publicationStatus.failed.tooltip"
			}
		};
		const publicationIndicator = computed(() => {
			const state = props.data.publicationStatus ?? (isWorkflowPublished.value ? "published" : null);
			if (state === null) return null;
			const { variant, labelKey, tooltipKey } = publicationIndicators[state];
			return {
				state,
				variant,
				label: locale.baseText(labelKey),
				tooltip: tooltipKey ? locale.baseText(tooltipKey) : null
			};
		});
		const hasDynamicCredentials = computed(() => {
			return isPrivateCredentialsEnabled.value && props.data.hasResolvableCredentials;
		});
		const workflowHasDependencies = computed(() => hasDependencies(props.data.id, "workflow"));
		const selfHealingStatus = computed(() => selfHealingEntry.isEnabled.value ? getWorkflowStatus(props.data.id) : void 0);
		const canConfigureSelfHealing = computed(() => !props.data.isArchived && selfHealingStatus.value !== void 0 && selfHealingEntry.canConfigure(props.data.homeProject));
		const selfHealingOpenFixCount = computed(() => selfHealingStatus.value?.openFixCount ?? 0);
		const isSelfHealingCovered = computed(() => !props.data.isArchived && (selfHealingStatus.value?.covered ?? false));
		const selfHealingFixesLocation = computed(() => selfHealingEntry.getInboxFixLocation(selfHealingStatus.value?.latestOpenFix));
		const selfHealingFixesLabel = computed(() => locale.baseText("workflows.item.selfHealing.fixesToReview", {
			adjustToNumber: selfHealingOpenFixCount.value,
			interpolate: { count: String(selfHealingOpenFixCount.value) }
		}));
		async function onClick(event) {
			if (openInAssistant(event)) return;
			if (event?.ctrlKey || event?.metaKey) {
				const route = router.resolve({
					name: VIEWS.WORKFLOW,
					params: { workflowId: props.data.id }
				});
				window.open(route.href, "_blank");
				return;
			}
			await router.push({
				name: VIEWS.WORKFLOW,
				params: { workflowId: props.data.id }
			});
		}
		function onClickTag(tagId, event) {
			event.stopPropagation();
			emit("click:tag", tagId, event);
		}
		function onExpandTags() {
			emit("expand:tags");
		}
		async function onAction(action) {
			switch (action) {
				case WORKFLOW_LIST_ITEM_ACTIONS.OPEN:
					await onClick();
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.DUPLICATE:
					uiStore.openModalWithData({
						name: DUPLICATE_MODAL_KEY,
						data: {
							id: props.data.id,
							name: props.data.name,
							tags: (props.data.tags ?? []).map((tag) => typeof tag !== "string" && "id" in tag ? tag.id : tag),
							externalEventBus: props.workflowListEventBus,
							parentFolderId: props.data.parentFolder?.id
						}
					});
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.SHARE:
					uiStore.openModalWithData({
						name: WORKFLOW_SHARE_MODAL_KEY,
						data: { id: props.data.id }
					});
					telemetry.track("User opened sharing modal", {
						workflow_id: props.data.id,
						user_id_sharer: currentUser.value.id,
						sub_view: "Workflows listing"
					});
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.DELETE:
					await deleteWorkflow();
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.ARCHIVE:
					await archiveWorkflow();
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.UNARCHIVE:
					await unarchiveWorkflow();
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.MOVE_TO_FOLDER:
					emit("action:move-to-folder", {
						id: props.data.id,
						name: props.data.name,
						parentFolderId: props.data.parentFolder?.id,
						sharedWithProjects: props.data.sharedWithProjects,
						homeProjectId: props.data.homeProject?.id
					});
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.UNPUBLISH:
					await unpublishWorkflow();
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.PUBLISH:
					await publishWorkflow();
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.ENABLE_MCP_ACCESS:
					await toggleMCPAccess(true);
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.REMOVE_MCP_ACCESS:
					await toggleMCPAccess(false);
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.TOGGLE_FAVORITE:
					await favoritesStore.toggleFavorite(props.data.id, "workflow");
					break;
				case WORKFLOW_LIST_ITEM_ACTIONS.CONFIGURE_SELF_HEALING: await configureSelfHealing();
			}
		}
		async function configureSelfHealing() {
			const configurationId = selfHealingStatus.value?.configurationId ?? null;
			if (configurationId !== null) {
				await selfHealingEntry.openConfiguration({
					project: props.data.homeProject,
					configurationId,
					source: "workflow_card_menu",
					workflowId: props.data.id
				});
				return;
			}
			await selfHealingEntry.openNewConfiguration({
				project: props.data.homeProject,
				source: "workflow_card_menu",
				prefill: {
					scope: "selected",
					workflowIds: [props.data.id]
				},
				workflowId: props.data.id
			});
		}
		function onSelfHealingFixesClick() {
			const target = selfHealingStatus.value?.latestOpenFix;
			selfHealingEntry.trackEntry({
				source: "workflow_card_badge",
				action: "view_fix",
				projectId: props.data.homeProject?.id ?? target?.projectId,
				workflowId: props.data.id,
				resultId: target?.resultId
			});
		}
		async function publishWorkflow() {
			const workflow = await workflowsListStore.fetchWorkflow(props.data.id);
			if (!workflow.versionId) {
				toast.showMessage({
					title: locale.baseText("workflows.item.publish.notAvailable"),
					type: "warning"
				});
				return;
			}
			if ((await workflowActivate.publishWorkflow(props.data.id, workflow.versionId, { name: props.data.name })).success) emit("workflow:published", { id: props.data.id });
		}
		async function unpublishWorkflow() {
			if (!props.data.activeVersionId) {
				toast.showMessage({
					title: locale.baseText("workflowHistory.action.unpublish.notAvailable"),
					type: "warning"
				});
				return;
			}
			const unpublishEventBus = createEventBus();
			unpublishEventBus.once("unpublish", async () => {
				const success = await workflowActivate.unpublishWorkflowFromHistory(props.data.id);
				uiStore.closeModal(WORKFLOW_HISTORY_VERSION_UNPUBLISH);
				if (success) {
					emit("workflow:unpublished", { id: props.data.id });
					toast.showMessage({
						title: locale.baseText("workflowHistory.action.unpublish.success.title"),
						type: "success"
					});
				}
			});
			uiStore.openModalWithData({
				name: WORKFLOW_HISTORY_VERSION_UNPUBLISH,
				data: {
					workflowId: props.data.id,
					workflowName: props.data.name,
					eventBus: unpublishEventBus
				}
			});
		}
		async function toggleMCPAccess(enabled) {
			try {
				await mcpStore.toggleWorkflowMcpAccess(props.data.id, enabled);
				mcpToggleStatus.value = enabled;
				if (enabled) mcp.trackMcpAccessEnabledForWorkflow(props.data.id);
			} catch (error) {
				toast.showError(error, locale.baseText("workflowSettings.toggleMCP.error.title"));
			}
		}
		async function deleteWorkflow() {
			await deleteWorkflowById(props.data.id, props.data.name);
		}
		async function deleteWorkflowById(id, name) {
			if (await message.confirm(locale.baseText("mainSidebar.confirmMessage.workflowDelete.message", { interpolate: { workflowName: name } }), locale.baseText("mainSidebar.confirmMessage.workflowDelete.headline"), {
				type: "warning",
				confirmButtonText: locale.baseText("mainSidebar.confirmMessage.workflowDelete.confirmButtonText"),
				cancelButtonText: locale.baseText("mainSidebar.confirmMessage.workflowDelete.cancelButtonText")
			}) !== "confirm") return;
			try {
				await workflowsListStore.deleteWorkflow(id);
			} catch (error) {
				toast.showError(error, locale.baseText("generic.deleteWorkflowError"));
				return;
			}
			toast.showMessage({
				title: locale.baseText("mainSidebar.showMessage.handleSelect1.title", { interpolate: { workflowName: name } }),
				type: "success"
			});
			emit("workflow:deleted");
		}
		async function archiveWorkflow() {
			if (props.data.active) {
				if (await message.confirm(locale.baseText("mainSidebar.confirmMessage.workflowArchive.message", { interpolate: { workflowName: props.data.name } }), locale.baseText("mainSidebar.confirmMessage.workflowArchive.headline"), {
					type: "warning",
					confirmButtonText: locale.baseText("mainSidebar.confirmMessage.workflowArchive.confirmButtonText"),
					cancelButtonText: locale.baseText("mainSidebar.confirmMessage.workflowArchive.cancelButtonText")
				}) !== "confirm") return;
			}
			const archivedWorkflowId = props.data.id;
			const archivedWorkflowName = props.data.name;
			try {
				await workflowsStore.archiveWorkflow(archivedWorkflowId);
			} catch (error) {
				toast.showError(error, locale.baseText("generic.archiveWorkflowError"));
				return;
			}
			toast.showToast({
				title: locale.baseText("mainSidebar.showMessage.handleArchive.title", { interpolate: { workflowName: archivedWorkflowName } }),
				message: `<a href="#" data-test-id="archive-toast-delete-permanently-link">${locale.baseText("mainSidebar.showMessage.handleArchive.message")}</a>`,
				onClick: (event) => {
					if (event?.target instanceof HTMLAnchorElement) {
						event.preventDefault();
						deleteWorkflowById(archivedWorkflowId, archivedWorkflowName);
					}
				},
				type: "success"
			});
			emit("workflow:archived");
		}
		async function unarchiveWorkflow() {
			try {
				await workflowsStore.unarchiveWorkflow(props.data.id);
			} catch (error) {
				toast.showError(error, locale.baseText("generic.unarchiveWorkflowError"));
				return;
			}
			toast.showMessage({
				title: locale.baseText("mainSidebar.showMessage.handleUnarchive.title", { interpolate: { workflowName: props.data.name } }),
				type: "success"
			});
			emit("workflow:unarchived");
		}
		const fetchHiddenBreadCrumbsItems = async () => {
			if (!props.data.homeProject?.id || !projectName.value || !props.data.parentFolder) hiddenBreadcrumbsItemsAsync.value = Promise.resolve([]);
			else {
				if (cachedHiddenBreadcrumbsItems.value.length) {
					hiddenBreadcrumbsItemsAsync.value = Promise.resolve(cachedHiddenBreadcrumbsItems.value);
					return;
				}
				const loadedItem = foldersStore.getHiddenBreadcrumbsItems({
					id: props.data.homeProject.id,
					name: projectName.value
				}, props.data.parentFolder.id);
				hiddenBreadcrumbsItemsAsync.value = loadedItem;
				cachedHiddenBreadcrumbsItems.value = await loadedItem;
			}
		};
		const onBreadcrumbItemClick = async (item) => {
			if (item.href) await router.push(item.href);
		};
		const tags = computed(() => props.data.tags?.map((tag) => typeof tag === "string" ? {
			id: tag,
			name: tag
		} : tag) ?? []);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass({
					[_ctx.$style.cardLink]: true,
					[_ctx.$style.cardArchived]: __props.data.isArchived
				}),
				"data-test-id": "workflow-card",
				hoverable: "",
				onClick
			}, {
				header: withCtx(() => [createVNode(unref(N8nText_default), {
					tag: "h2",
					bold: "",
					class: normalizeClass({
						[_ctx.$style.cardHeading]: true,
						[_ctx.$style.cardHeadingArchived]: __props.data.isArchived
					}),
					"data-test-id": "workflow-card-name"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.data.name) + " ", 1), !workflowPermissions.value.update ? (openBlock(), createBlock(unref(N8nBadge_default), {
						key: 0,
						class: "ml-3xs",
						variant: "outline"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.item.readonly")), 1)]),
						_: 1
					})) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["class"])]),
				append: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.cardActions),
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, [
					workflowHasDependencies.value ? (openBlock(), createBlock(DependencyPill_default, {
						key: 0,
						"resource-type": "workflow",
						"resource-id": __props.data.id,
						source: "workflow_card",
						"data-test-id": "workflow-card-dependencies"
					}, null, 8, ["resource-id"])) : createCommentVNode("", true),
					selfHealingOpenFixCount.value > 0 ? (openBlock(), createBlock(unref(RouterLink), {
						key: 1,
						to: selfHealingFixesLocation.value,
						class: normalizeClass(_ctx.$style.selfHealingFixesLink),
						"data-test-id": "workflow-card-self-healing-fixes",
						"data-attr": "workflow-card-self-healing-fixes",
						onClick: onSelfHealingFixesClick
					}, {
						default: withCtx(() => [createVNode(unref(N8nBadge_default), {
							variant: "warning",
							"leading-icon": "shield-check"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(selfHealingFixesLabel.value), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["to", "class"])) : isSelfHealingCovered.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 2,
						content: unref(locale).baseText("workflows.item.selfHealing.covered"),
						placement: "top",
						"as-child": ""
					}, {
						default: withCtx(() => [createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.selfHealingShield),
							tabindex: "0",
							role: "img",
							"aria-label": unref(locale).baseText("workflows.item.selfHealing.covered"),
							"data-test-id": "workflow-card-self-healing-shield"
						}, [createVNode(unref(N8nIcon_default), {
							icon: "shield-check",
							size: "medium",
							color: "text-light"
						})], 10, _hoisted_1$7)]),
						_: 1
					}, 8, ["content"])) : createCommentVNode("", true),
					__props.showOwnershipBadge ? (openBlock(), createBlock(ProjectCardBadge_default, {
						key: 3,
						class: normalizeClass({
							[_ctx.$style.cardBadge]: true,
							[_ctx.$style["with-breadcrumbs"]]: showCardBreadcrumbs.value
						}),
						resource: __props.data,
						"resource-type": unref(ResourceType).Workflow,
						"resource-type-label": resourceTypeLabel.value,
						"personal-project": unref(projectsStore).personalProject,
						"show-badge-border": false
					}, {
						default: withCtx(() => [showCardBreadcrumbs.value ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.breadcrumbs)
						}, [createVNode(unref(N8nBreadcrumbs_default), {
							items: cardBreadcrumbs.value,
							"hidden-items": __props.data.parentFolder?.parentFolderId !== null ? hiddenBreadcrumbsItemsAsync.value : void 0,
							"path-truncated": __props.data.parentFolder?.parentFolderId !== null,
							"highlight-last-item": false,
							"hidden-items-trigger": "hover",
							theme: "small",
							"data-test-id": "workflow-card-breadcrumbs",
							onTooltipOpened: fetchHiddenBreadCrumbsItems,
							onItemSelected: onBreadcrumbItemClick
						}, {
							prepend: withCtx(() => [..._cache[1] || (_cache[1] = [])]),
							_: 1
						}, 8, [
							"items",
							"hidden-items",
							"path-truncated"
						])], 2)) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"class",
						"resource",
						"resource-type",
						"resource-type-label",
						"personal-project"
					])) : createCommentVNode("", true),
					__props.data.isArchived ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 4,
						color: "text-light",
						size: "small",
						bold: "",
						class: "ml-s mr-s",
						"data-test-id": "workflow-card-archived"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.item.archived")), 1)]),
						_: 1
					})) : publicationIndicator.value ? (openBlock(), createBlock(PublicationIndicator_default, {
						key: 5,
						variant: publicationIndicator.value.variant,
						label: publicationIndicator.value.label,
						tooltip: publicationIndicator.value.tooltip,
						"data-state": publicationIndicator.value.state,
						"data-test-id": "workflow-card-publish-indicator"
					}, null, 8, [
						"variant",
						"label",
						"tooltip",
						"data-state"
					])) : createCommentVNode("", true),
					props.isWorkflowCardMcpToggleEnabled ? (openBlock(), createBlock(WorkflowCardMcpToggle_default, {
						key: 6,
						"workflow-id": __props.data.id,
						"available-in-mcp": __props.data.settings?.availableInMCP ?? false,
						"can-edit": canEditMcp.value,
						"is-mcp-enabled": props.isMcpEnabled,
						"is-mcp-module-active": props.isMcpModuleActive,
						"can-manage-instance-mcp": props.canManageInstanceMcp
					}, null, 8, [
						"workflow-id",
						"available-in-mcp",
						"can-edit",
						"is-mcp-enabled",
						"is-mcp-module-active",
						"can-manage-instance-mcp"
					])) : createCommentVNode("", true),
					createVNode(OpenInAssistantCardButton_default, {
						workflow: __props.data,
						"read-only": __props.readOnly
					}, null, 8, ["workflow", "read-only"]),
					createBaseVNode("span", _hoisted_2$1, [createVNode(unref(N8nActionDropdown_default), {
						items: actions.value,
						placement: "bottom-end",
						"activator-icon-size": "medium",
						onSelect: onAction
					}, null, 8, ["items"])])
				], 2)]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.cardDescription) }, [
					withDirectives(createBaseVNode("span", null, [createTextVNode(toDisplayString(unref(locale).baseText("workflows.item.updated")) + " ", 1), createVNode(TimeAgo_default, { date: String(__props.data.updatedAt) }, null, 8, ["date"])], 512), [[vShow, __props.data]]),
					withDirectives(createBaseVNode("span", { class: normalizeClass(_ctx.$style.divider) }, "|", 2), [[vShow, __props.data]]),
					withDirectives(createBaseVNode("span", null, toDisplayString(unref(locale).baseText("workflows.item.created")) + " " + toDisplayString(formattedCreatedAtDate.value), 513), [[vShow, __props.data]]),
					showLegacyMcpIndicator.value ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.divider)
					}, "|", 2)) : createCommentVNode("", true),
					withDirectives(createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.legacyMcpIndicator),
						"data-test-id": "workflow-card-mcp"
					}, [createVNode(unref(N8nTooltip_default), {
						placement: "right",
						content: unref(locale).baseText("workflows.item.availableInMCP")
					}, {
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "mcp",
							size: "medium"
						})]),
						_: 1
					}, 8, ["content"])], 2), [[vShow, showLegacyMcpIndicator.value]]),
					hasDynamicCredentials.value ? (openBlock(), createElementBlock("span", {
						key: 1,
						class: normalizeClass(_ctx.$style.divider)
					}, "|", 2)) : createCommentVNode("", true),
					hasDynamicCredentials.value ? (openBlock(), createElementBlock("span", {
						key: 2,
						class: normalizeClass(_ctx.$style.privateCredentialIndicator),
						"data-test-id": "workflow-card-private-credential"
					}, [createVNode(PrivateCredentialIcon_default, {
						"tooltip-title": unref(locale).baseText("workflows.dynamic.tooltipTitle"),
						"tooltip-text": unref(locale).baseText("workflows.dynamic.tooltip"),
						size: "small"
					}, null, 8, ["tooltip-title", "tooltip-text"])], 2)) : createCommentVNode("", true),
					__props.data.tags && __props.data.tags.length > 0 ? withDirectives((openBlock(), createElementBlock("span", {
						key: 3,
						class: normalizeClass(_ctx.$style.cardTags)
					}, [createVNode(unref(N8nTags_default), {
						tags: tags.value,
						"truncate-at": 3,
						truncate: "",
						"data-test-id": "workflow-card-tags",
						"onClick:tag": onClickTag,
						onExpand: onExpandTags
					}, null, 8, ["tags"])], 2)), [[vShow, __props.data]]) : createCommentVNode("", true)
				], 2)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	cardLink: "_cardLink_kmb79_119",
	cardHeading: "_cardHeading_kmb79_124",
	cardHeadingArchived: "_cardHeadingArchived_kmb79_132",
	"description-popper": "_description-popper_kmb79_136",
	cardDescription: "_cardDescription_kmb79_140",
	cardTags: "_cardTags_kmb79_150",
	legacyMcpIndicator: "_legacyMcpIndicator_kmb79_155",
	divider: "_divider_kmb79_160",
	privateCredentialIndicator: "_privateCredentialIndicator_kmb79_164",
	selfHealingFixesLink: "_selfHealingFixesLink_kmb79_169",
	selfHealingShield: "_selfHealingShield_kmb79_186",
	cardActions: "_cardActions_kmb79_196",
	cardBadge: "_cardBadge_kmb79_207",
	"with-breadcrumbs": "_with-breadcrumbs_kmb79_212",
	cardArchived: "_cardArchived_kmb79_219",
	breadcrumbs: "_breadcrumbs_kmb79_237"
} }]]);
// src/experiments/unpublishedWorkflowsReminder/composables/useUnpublishedWorkflowsReminderCardWorkflow.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** The reminder for a workflow card: set when the modal showed the workflow. It stays until the workflow is published. */
function useUnpublishedWorkflowsReminderCardWorkflow(workflow, readOnly) {
	const store = useUnpublishedWorkflowsReminderStore();
	return computed(() => {
		const data = toValue(workflow);
		if (toValue(readOnly) || data.readOnly || data.activeVersionId || data.isArchived) return void 0;
		const shown = store.getShownWorkflow(data.id);
		return shown ? {
			...shown,
			name: data.name
		} : void 0;
	});
}
// src/experiments/unpublishedWorkflowsReminder/components/UnpublishedWorkflowsReminderCardHighlight.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$6 = ["data-test-id"];
var UnpublishedWorkflowsReminderCardHighlight_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "UnpublishedWorkflowsReminderCardHighlight",
	props: {
		workflow: {},
		readOnly: { type: Boolean }
	},
	setup(__props) {
		/**
		* Wraps a workflow card. When the unpublished workflows reminder modal showed the workflow, a
		* subtle strip above the card gives its status and the same action as the modal.
		*/
		const UnpublishedWorkflowsReminderCardAction = defineAsyncComponent(async () => await __vitePreload(() => import("./UnpublishedWorkflowsReminderCardAction-Rf6squPq.js"), __vite__mapDeps([0,1,2,3,4,5,6])));
		const props = __props;
		const i18n = useI18n();
		const reminderWorkflow = useUnpublishedWorkflowsReminderCardWorkflow(() => props.workflow, () => props.readOnly);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(unref(reminderWorkflow) ? _ctx.$style.highlight : void 0),
				"data-test-id": unref(reminderWorkflow) ? "unpublished-workflows-reminder-card-highlight" : void 0
			}, [unref(reminderWorkflow) ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.strip)
			}, [createVNode(unref(N8nText_default), {
				step: "xs",
				color: "text-dark"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(unref(UNPUBLISHED_WORKFLOWS_REMINDER_STATUS_KEYS)[unref(reminderWorkflow).status])), 1)]),
				_: 1
			}), createVNode(unref(UnpublishedWorkflowsReminderCardAction), { workflow: unref(reminderWorkflow) }, null, 8, ["workflow"])], 2)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")], 10, _hoisted_1$6);
		};
	}
}), [["__cssModules", { "$style": {
	highlight: "_highlight_elxrm_3",
	strip: "_strip_elxrm_34"
} }]]);
// src/app/composables/useAutoScrollOnDrag.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
var DEFAULT_EDGE = 80;
var DEFAULT_MAX_SPEED = 20;
function useAutoScrollOnDrag(options) {
	let frameId;
	let scrollStep = 0;
	const edgeSize = options.edgeSize ?? DEFAULT_EDGE;
	const maxSpeed = options.maxSpeed ?? DEFAULT_MAX_SPEED;
	const stopScrolling = () => {
		scrollStep = 0;
		if (frameId !== void 0) {
			cancelAnimationFrame(frameId);
			frameId = void 0;
		}
	};
	const step = () => {
		const container = options.container.value;
		if (!container || scrollStep === 0) {
			frameId = void 0;
			return;
		}
		container.scrollBy({ top: scrollStep });
		frameId = requestAnimationFrame(step);
	};
	const startScrolling = (delta) => {
		scrollStep = delta;
		frameId ??= requestAnimationFrame(step);
	};
	const handlePointerMove = (event) => {
		const container = options.container.value;
		if (!container) {
			stopScrolling();
			return;
		}
		const { scrollHeight, clientHeight } = container;
		if (scrollHeight <= clientHeight) {
			stopScrolling();
			return;
		}
		const rect = container.getBoundingClientRect();
		const pointerY = event.clientY;
		let direction = 0;
		let distanceIntoEdge = 0;
		if (pointerY < rect.top) {
			direction = -1;
			distanceIntoEdge = edgeSize;
		} else if (pointerY > rect.bottom) {
			direction = 1;
			distanceIntoEdge = edgeSize;
		} else {
			const distanceToTop = pointerY - rect.top;
			const distanceToBottom = rect.bottom - pointerY;
			const isNearTop = distanceToTop < edgeSize;
			const isNearBottom = distanceToBottom < edgeSize;
			if (isNearTop || isNearBottom) {
				if (!isNearBottom || distanceToTop <= distanceToBottom) {
					direction = -1;
					distanceIntoEdge = edgeSize - Math.min(distanceToTop, edgeSize);
				} else {
					direction = 1;
					distanceIntoEdge = edgeSize - Math.min(distanceToBottom, edgeSize);
				}
			}
		}
		if (direction === 0) {
			stopScrolling();
			return;
		}
		const intensity = Math.min(distanceIntoEdge / edgeSize, 1);
		const delta = direction * Math.max(2, intensity * maxSpeed);
		startScrolling(delta);
	};
	const addListeners = () => {
		window.addEventListener("mousemove", handlePointerMove);
	};
	const removeListeners = () => {
		window.removeEventListener("mousemove", handlePointerMove);
	};
	watch([options.isActive, options.container], ([isActive, container], _prev, onCleanup) => {
		removeListeners();
		stopScrolling();
		if (isActive && container) addListeners();
		onCleanup(() => {
			removeListeners();
			stopScrolling();
		});
	}, { immediate: true });
	onScopeDispose(() => {
		removeListeners();
		stopScrolling();
	});
}
// src/experiments/personalizedTemplates/stores/personalizedTemplates.store.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var SIMPLE_TEMPLATES = [
	6270,
	5271,
	2178
];
var PREDEFINED_TEMPLATES_BY_NODE = {
	"n8n-nodes-base.gmail": [
		5678,
		4722,
		5694
	],
	"n8n-nodes-base.googleSheets": [
		5694,
		5690,
		5906
	],
	"n8n-nodes-base.telegram": [
		5626,
		2114,
		4875
	],
	"@n8n/n8n-nodes-langchain.openAi": [
		2462,
		2722,
		2178
	],
	"@n8n/n8n-nodes-langchain.googleGemini": [
		5993,
		6270,
		5677
	],
	"n8n-nodes-base.googleCalendar": [
		2328,
		3393,
		2110
	],
	"n8n-nodes-base.youTube": [
		3188,
		4846,
		4506
	],
	"n8n-nodes-base.airtable": [
		3053,
		2700,
		2579
	]
};
function getPredefinedFromSelected(selectedApps) {
	return Object.keys(PREDEFINED_TEMPLATES_BY_NODE).filter((node) => selectedApps.includes(node)).reduce((acc, app) => [...acc, ...PREDEFINED_TEMPLATES_BY_NODE[app]], []);
}
function getSuggestedTemplatesForLowCodingSkill(selectedApps) {
	if (selectedApps.length === 0) return SIMPLE_TEMPLATES;
	const predefinedSelected = getPredefinedFromSelected(selectedApps);
	if (predefinedSelected.length > 0) return predefinedSelected;
	return [];
}
function keepTop3Templates(templates) {
	if (templates.length <= 3) return templates;
	return Array.from(new Map(templates.map((t) => [t.id, t])).values()).sort((a, b) => b.totalViews - a.totalViews).slice(0, 3);
}
var usePersonalizedTemplatesStore = defineStore(STORES.PERSONALIZED_TEMPLATES, () => {
	const telemetry = useTelemetry();
	const posthogStore = usePostHog();
	const cloudPlanStore = useCloudPlanStore();
	const templatesStore = useTemplatesStore();
	const allSuggestedWorkflows = ref([]);
	const dismissedSuggestedWorkflowsStorage = useStorage(LOCAL_STORAGE_EXPERIMENTAL_DISMISSED_SUGGESTED_WORKFLOWS);
	const dismissedSuggestedWorkflows = computed(() => {
		return dismissedSuggestedWorkflowsStorage.value ? jsonParse(dismissedSuggestedWorkflowsStorage.value, { fallbackValue: [] }) : [];
	});
	const suggestedWorkflows = computed(() => allSuggestedWorkflows.value.filter(({ id }) => !dismissedSuggestedWorkflows.value.includes(id)));
	const dismissSuggestedWorkflow = (id) => {
		dismissedSuggestedWorkflowsStorage.value = JSON.stringify([...dismissedSuggestedWorkflows.value ?? [], id]);
	};
	const isFeatureEnabled = () => {
		return posthogStore.getVariant(TEMPLATE_ONBOARDING_EXPERIMENT.name) === TEMPLATE_ONBOARDING_EXPERIMENT.variantSuggestedTemplates && cloudPlanStore.userIsTrialing;
	};
	const trackUserWasRecommendedTemplates = (templateIds) => {
		telemetry.track("User was recommended personalized templates", { templateIds });
	};
	const trackUserClickedOnPersonalizedTemplate = (templateId) => {
		telemetry.track("User clicked on personalized template callout", { templateId });
	};
	const trackUserDismissedCallout = (templateId) => {
		telemetry.track("User dismissed personalized template callout", { templateId });
	};
	const fetchSuggestedWorkflows = async (codingSkill, selectedApps) => {
		if (!isFeatureEnabled()) return;
		try {
			if (codingSkill === 1) {
				const predefinedSelected = getSuggestedTemplatesForLowCodingSkill(selectedApps);
				if (predefinedSelected.length > 0) {
					const suggestedWorkflowsPromises = predefinedSelected.map(async (id) => await templatesStore.fetchTemplateById(id.toString()));
					const top3Templates = keepTop3Templates(await Promise.all(suggestedWorkflowsPromises));
					allSuggestedWorkflows.value = top3Templates;
					trackUserWasRecommendedTemplates(top3Templates.map((t) => t.id));
					return;
				}
			}
			const suggestedWorkflowsPromises = (await templatesStore.getWorkflows({
				categories: [],
				search: "",
				sort: "rank:desc",
				nodes: selectedApps.length > 0 ? selectedApps : void 0,
				combineWith: "or"
			})).slice(0, 3).map((workflow) => workflow.id).map(async (id) => await templatesStore.fetchTemplateById(id.toString()));
			const top3Templates = keepTop3Templates(await Promise.all(suggestedWorkflowsPromises));
			allSuggestedWorkflows.value = top3Templates;
			trackUserWasRecommendedTemplates(top3Templates.map((t) => t.id));
		} catch (error) {}
	};
	const getTemplateRoute = (id) => {
		return {
			name: VIEWS.TEMPLATE,
			params: { id }
		};
	};
	watch(() => cloudPlanStore.currentUserCloudInfo, async (userInfo) => {
		if (!userInfo) return;
		const codingSkill = cloudPlanStore.codingSkill;
		const selectedApps = cloudPlanStore.selectedApps ?? [];
		await fetchSuggestedWorkflows(codingSkill, selectedApps);
	});
	return {
		isFeatureEnabled,
		suggestedWorkflows,
		dismissSuggestedWorkflow,
		trackUserClickedOnPersonalizedTemplate,
		trackUserDismissedCallout,
		getTemplateRoute
	};
});
// src/experiments/personalizedTemplates/components/SuggestedWorkflowCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SuggestedWorkflowCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SuggestedWorkflowCard",
	props: { data: {} },
	setup(__props) {
		const { data } = __props;
		const { dismissSuggestedWorkflow, getTemplateRoute, trackUserClickedOnPersonalizedTemplate, trackUserDismissedCallout } = usePersonalizedTemplatesStore();
		const locale = useI18n();
		const onDismissCallout = () => {
			trackUserDismissedCallout(data.id);
			dismissSuggestedWorkflow(data.id);
		};
		const onTryTemplate = () => {
			trackUserClickedOnPersonalizedTemplate(data.id);
			dismissSuggestedWorkflow(data.id);
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCallout_default), {
				theme: "secondary",
				iconless: true,
				class: normalizeClass(_ctx.$style["suggested-workflow-callout"]),
				slim: true
			}, {
				trailingContent: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["callout-trailing-content"]) }, [createVNode(unref(N8nLink_default), {
					"data-test-id": "suggested-workflow-button",
					size: "small",
					to: unref(getTemplateRoute)(unref(data).id),
					onClick: onTryTemplate
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.itemSuggestion.try")), 1)]),
					_: 1
				}, 8, ["to"]), createVNode(unref(N8nIcon_default), {
					size: "small",
					icon: "x",
					title: unref(locale).baseText("generic.dismiss"),
					class: "clickable",
					onClick: onDismissCallout
				}, null, 8, ["title"])], 2)]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["callout-content"]) }, toDisplayString(unref(data).name), 3)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	"suggested-workflow-callout": "_suggested-workflow-callout_1qywe_1",
	"callout-content": "_callout-content_1qywe_7",
	"callout-trailing-content": "_callout-trailing-content_1qywe_11"
} }]]);
// src/experiments/personalizedTemplates/components/SuggestedWorkflows.vue?vue&type=style&index=0&lang.module.scss
var SuggestedWorkflows_vue_vue_type_style_index_0_lang_module_default = { "suggested-workflows": "_suggested-workflows_zdnx8_1" };
// src/experiments/personalizedTemplates/components/SuggestedWorkflows.vue
init_runtime_core_esm_bundler();
var _sfc_main$1 = {};
var _hoisted_1$5 = {
	class: "suggested-workflows",
	"data-test-id": "suggested-workflows"
};
function _sfc_render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("div", _hoisted_1$5, [renderSlot(_ctx.$slots, "default")]);
}
var SuggestedWorkflows_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__cssModules", { "$style": SuggestedWorkflows_vue_vue_type_style_index_0_lang_module_default }]]);
// src/experiments/templateRecoV2/components/NodeRecommendationCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var NodeRecommendationCard_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeRecommendationCard",
	props: { nodeName: {} },
	setup(__props) {
		const props = __props;
		const uiStore = useUIStore();
		const nodeTypesStore = useNodeTypesStore();
		const { trackMinicardClick } = usePersonalizedTemplatesV2Store();
		const nodeType = computed(() => nodeTypesStore.getNodeType(props.nodeName));
		const openModal = () => {
			trackMinicardClick(nodeType.value?.displayName ?? props.nodeName);
			uiStore.openModalWithData({
				name: EXPERIMENT_TEMPLATE_RECO_V2_KEY,
				data: { nodeName: props.nodeName }
			});
		};
		onMounted(async () => {
			await nodeTypesStore.loadNodeTypesIfNotLoaded();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createVNode(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.nodeCard),
				hoverable: "",
				onClick: openModal
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.emptyStateCardContent) }, [createVNode(NodeIcon_default, {
					"node-type": nodeType.value,
					class: normalizeClass(_ctx.$style.nodeIcon),
					"stroke-width": 1.5
				}, null, 8, ["node-type", "class"]), createVNode(unref(N8nText_default), {
					size: "xsmall",
					class: "mt-xs pl-2xs pr-2xs",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(nodeType.value?.displayName), 1)]),
					_: 1
				})], 2)]),
				_: 1
			}, 8, ["class"])]);
		};
	}
}), [["__cssModules", { "$style": {
	nodeCard: "_nodeCard_6qsbl_1",
	nodeIcon: "_nodeIcon_6qsbl_11",
	emptyStateCardContent: "_emptyStateCardContent_6qsbl_15"
} }]]);
// src/experiments/templateRecoV2/components/TemplateRecommendationV2.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$4 = {
	key: 0,
	class: "text-center mt-3xl",
	"data-test-id": "list-empty-state"
};
var TemplateRecommendationV2_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TemplateRecommendationV2",
	setup(__props) {
		const templateRecoV2Store = usePersonalizedTemplatesV2Store();
		const locale = useI18n();
		return (_ctx, _cache) => {
			return unref(templateRecoV2Store).nodes.length ? (openBlock(), createElementBlock("div", _hoisted_1$4, [createVNode(unref(N8nText_default), {
				tag: "h2",
				step: "md",
				class: "mb-2xs",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("workflows.templateRecoV2.exploreTemplates")), 1)]),
				_: 1
			}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.nodeCardsContainer) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(templateRecoV2Store).nodes, (node) => {
				return openBlock(), createBlock(NodeRecommendationCard_default$1, {
					key: node,
					"node-name": node
				}, null, 8, ["node-name"]);
			}), 128))], 2)])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { nodeCardsContainer: "_nodeCardsContainer_1am3x_1" } }]]);
// src/experiments/personalizedTemplatesV3/components/NodeRecommendationCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var NodeRecommendationCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "NodeRecommendationCard",
	props: { nodeName: {} },
	setup(__props) {
		const props = __props;
		const uiStore = useUIStore();
		const nodeTypesStore = useNodeTypesStore();
		const { trackPersonalizationCardClick, markTemplateRecommendationInteraction } = usePersonalizedTemplatesV3Store();
		const nodeType = computed(() => nodeTypesStore.getNodeType(props.nodeName));
		const openModal = () => {
			trackPersonalizationCardClick();
			markTemplateRecommendationInteraction();
			uiStore.openModalWithData({
				name: EXPERIMENT_TEMPLATE_RECO_V3_KEY,
				data: { nodeName: props.nodeName }
			});
		};
		onMounted(async () => {
			await nodeTypesStore.loadNodeTypesIfNotLoaded();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createVNode(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.nodeCard),
				hoverable: "",
				onClick: openModal
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.emptyStateCardContent) }, [createVNode(NodeIcon_default, {
					"node-type": nodeType.value,
					class: normalizeClass(_ctx.$style.nodeIcon),
					"stroke-width": 1.5
				}, null, 8, ["node-type", "class"]), createVNode(unref(N8nText_default), {
					size: "xsmall",
					class: "mt-xs pl-2xs pr-2xs",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(nodeType.value?.displayName), 1)]),
					_: 1
				})], 2)]),
				_: 1
			}, 8, ["class"])]);
		};
	}
}), [["__cssModules", { "$style": {
	nodeCard: "_nodeCard_6qsbl_1",
	nodeIcon: "_nodeIcon_6qsbl_11",
	emptyStateCardContent: "_emptyStateCardContent_6qsbl_15"
} }]]);
// src/experiments/personalizedTemplatesV3/components/TemplateRecommendationV3.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$3 = {
	key: 0,
	class: "text-center mt-3xl",
	"data-test-id": "list-empty-state"
};
var TemplateRecommendationV3_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TemplateRecommendationV3",
	setup(__props) {
		const personalizedTemplateStore = usePersonalizedTemplatesV3Store();
		const locale = useI18n();
		return (_ctx, _cache) => {
			return unref(personalizedTemplateStore).hasChosenHubSpot ? (openBlock(), createElementBlock("div", _hoisted_1$3, [createVNode(unref(N8nText_default), {
				tag: "h2",
				step: "md",
				class: "mb-2xs",
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("experiments.personalizedTemplatesV3.exploreTemplates")), 1)]),
				_: 1
			}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.nodeCardsContainer) }, [createVNode(NodeRecommendationCard_default, { "node-name": "n8n-nodes-base.hubspot" })], 2)])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { nodeCardsContainer: "_nodeCardsContainer_1am3x_1" } }]]);
// src/experiments/surfaceMcpToNewCloudUsers/composables/useSurfaceMcpToNewCloudUsersEligibility.ts
init_runtime_core_esm_bundler();
function useSurfaceMcpToNewCloudUsersEligibility() {
	const usersStore = useUsersStore();
	const { isTrulyEmpty } = useEmptyStateDetection();
	const settingsStore = useSettingsStore();
	const cloudPlanStore = useCloudPlanStore();
	return { isEligible: computed(() => settingsStore.isCloudDeployment && cloudPlanStore.userIsTrialing && usersStore.isAdminOrOwner && isTrulyEmpty()) };
}
// src/experiments/surfaceMcpToNewCloudUsers/composables/useSurfaceMcpEmptyState.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function useSurfaceMcpEmptyState({ canCreateWorkflow, showAppSelection }) {
	const mcpStore = useMCPStore();
	const surfaceMcpStore = useSurfaceMcpToNewCloudUsersStore();
	const { isEligible } = useSurfaceMcpToNewCloudUsersEligibility();
	const hasTrackedEntryPointViewed = ref(false);
	const hasTrackedOpportunityViewed = ref(false);
	const showOpportunity = computed(() => isEligible.value && surfaceMcpStore.isEnabled);
	const suppressedBy = computed(() => {
		if (!showOpportunity.value) return null;
		if (!canCreateWorkflow.value) return "no_create_permission";
		if (showAppSelection.value) return "app_selection";
		return null;
	});
	const showTile = computed(() => showOpportunity.value && surfaceMcpStore.isTileVariant && suppressedBy.value === null);
	watch(showOpportunity, (value) => {
		if (value && !hasTrackedOpportunityViewed.value) {
			hasTrackedOpportunityViewed.value = true;
			surfaceMcpStore.trackOpportunityViewed("tile", "empty_state_tile", showTile.value, suppressedBy.value, mcpStore.mcpAccessEnabled);
		}
	}, { immediate: true });
	watch(showTile, (value, previousValue) => {
		if (value && !previousValue && !hasTrackedEntryPointViewed.value) {
			hasTrackedEntryPointViewed.value = true;
			surfaceMcpStore.trackEntryPointViewed("tile", "empty_state_tile", mcpStore.mcpAccessEnabled);
		}
	}, { immediate: true });
	return {
		showOpportunity,
		suppressedBy,
		showTile
	};
}
// src/experiments/credentialsAppSelection/composables/useAppCredentials.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var EXCLUDED_CREDENTIAL_TYPES = /* @__PURE__ */ new Set([
	"oAuth2Api",
	"oAuth1Api",
	"httpBasicAuth",
	"httpDigestAuth",
	"httpHeaderAuth",
	"httpQueryAuth",
	"httpCustomAuth",
	"noAuth"
]);
var BUNDLED_APP_POPULARITY = {
	gmail: 1,
	googlesheets: 2,
	googledrive: 3,
	googlecalendar: 4,
	googledocs: 5,
	microsoftoutlook: 6,
	microsoftexcel: 7,
	microsoftonedrive: 8,
	microsoftteams: 9,
	slack: 10,
	discord: 11,
	telegram: 12,
	notion: 13,
	airtable: 14,
	trello: 15,
	asana: 16,
	todoist: 17,
	hubspot: 18,
	salesforce: 19,
	pipedrive: 20,
	github: 21,
	gitlab: 22,
	jira: 23,
	linear: 24,
	stripe: 25,
	shopify: 26,
	twilio: 27,
	sendgrid: 28,
	mailchimp: 29,
	dropbox: 30,
	zoom: 31,
	calendly: 32,
	typeform: 33,
	intercom: 34,
	zendesk: 35,
	freshdesk: 36,
	clickup: 37,
	mondaycom: 38,
	baserow: 39,
	supabase: 40
};
var EXCLUDED_NODE_NAMES = [
	"n8n-nodes-base.httpRequest",
	"n8n-nodes-base.webhook",
	"n8n-nodes-base.code",
	"n8n-nodes-base.scheduleTrigger",
	"n8n-nodes-base.emailSend",
	"n8n-nodes-base.set",
	"n8n-nodes-base.if",
	"n8n-nodes-base.switch",
	"n8n-nodes-base.merge",
	"n8n-nodes-base.splitInBatches",
	"n8n-nodes-base.noOp",
	"n8n-nodes-base.start",
	"n8n-nodes-base.stickyNote",
	"n8n-nodes-base.executeWorkflow",
	"n8n-nodes-base.executeWorkflowTrigger",
	"n8n-nodes-base.respondToWebhook",
	"n8n-nodes-base.manualTrigger",
	"n8n-nodes-base.errorTrigger"
];
var isLangChainNode = (nodeName) => {
	return nodeName.startsWith("@n8n/n8n-nodes-langchain.");
};
var isExcludedNode = (nodeName) => {
	return EXCLUDED_NODE_NAMES.includes(nodeName) || isLangChainNode(nodeName);
};
var isTriggerNode = (nodeType) => {
	return nodeType.group?.includes("trigger") ?? false;
};
var isToolNode = (nodeType) => {
	if (!nodeType.outputs || !Array.isArray(nodeType.outputs)) return false;
	return nodeType.outputs.map((output) => typeof output === "string" ? output : output.type).includes(NodeConnectionTypes.AiTool);
};
function useAppCredentials() {
	const credentialsStore = useCredentialsStore();
	const nodeTypesStore = useNodeTypesStore();
	const isLoading = ref(true);
	const error = ref(null);
	nodeTypesStore.fetchCommunityNodePreviews();
	const isOAuth2CredentialType = (credType) => {
		if (!credType.extends) return false;
		return credType.extends.includes("oAuth2Api") || credType.extends.includes("googleOAuth2Api") || credType.extends.includes("microsoftOAuth2Api") || credType.extends.includes("atlassianOAuth2Api");
	};
	const isOAuth1CredentialType = (credType) => credType.extends?.includes("oAuth1Api") ?? false;
	const isOAuthCredentialType = (credType) => isOAuth2CredentialType(credType) || isOAuth1CredentialType(credType);
	const isGoogleOAuthType = (credType) => {
		if (!credType.extends) return false;
		return credType.extends.includes("googleOAuth2Api");
	};
	const isMicrosoftOAuthType = (credType) => {
		if (!credType.extends) return false;
		return credType.extends.includes("microsoftOAuth2Api");
	};
	const hasInstantOAuth = (credType) => {
		if (!isOAuthCredentialType(credType)) return false;
		if (isGoogleOAuthType(credType)) return true;
		if (isMicrosoftOAuthType(credType)) return true;
		const overwrittenProperties = credType.__overwrittenProperties;
		if (!overwrittenProperties || !Array.isArray(overwrittenProperties)) return false;
		return overwrittenProperties.includes("clientId") && overwrittenProperties.includes("clientSecret");
	};
	const getCredentialPriority = (credType) => {
		const isGoogle = isGoogleOAuthType(credType);
		const isMicrosoft = isMicrosoftOAuthType(credType);
		const isOAuth2 = isOAuth2CredentialType(credType);
		const isOAuth1 = isOAuth1CredentialType(credType);
		const hasInstant = hasInstantOAuth(credType);
		if (isGoogle || isMicrosoft) return 6;
		if (isOAuth2 && hasInstant) return 5;
		if (isOAuth1 && hasInstant) return 4;
		if (isOAuth2) return 3;
		if (isOAuth1) return 2;
		return 1;
	};
	const buildAppInfo = (nodeType) => {
		let icon;
		let iconDark;
		if (typeof nodeType.icon === "string") icon = nodeType.icon;
		else if (nodeType.icon && typeof nodeType.icon === "object" && "light" in nodeType.icon) {
			icon = nodeType.icon.light;
			iconDark = nodeType.icon.dark;
		}
		let iconUrl;
		let iconUrlDark;
		if (typeof nodeType.iconUrl === "string") iconUrl = nodeType.iconUrl;
		else if (nodeType.iconUrl && typeof nodeType.iconUrl === "object" && "light" in nodeType.iconUrl) {
			iconUrl = nodeType.iconUrl.light;
			iconUrlDark = nodeType.iconUrl.dark;
		}
		return {
			name: nodeType.name,
			displayName: nodeType.displayName,
			icon,
			iconDark,
			iconUrl,
			iconUrlDark,
			iconColor: nodeType.iconColor
		};
	};
	const findCredentialsForNode = (nodeType, allCredentialTypes) => {
		const nodeCredentialNames = nodeType.credentials?.map((c) => c.name) ?? [];
		return allCredentialTypes.filter((credType) => nodeCredentialNames.includes(credType.name) && !EXCLUDED_CREDENTIAL_TYPES.has(credType.name));
	};
	const appEntries = computed(() => {
		const allCredentialTypes = credentialsStore.allCredentialTypes;
		const visibleNodes = nodeTypesStore.visibleNodeTypes;
		if (allCredentialTypes.length === 0 || visibleNodes.length === 0) return [];
		const nodeToEntry = /* @__PURE__ */ new Map();
		const processNode = (nodeType, isInstalled, isBundled, packageName, communityDownloads, communityNodeInfo) => {
			if (isExcludedNode(nodeType.name)) return;
			if (isTriggerNode(nodeType)) return;
			if (isToolNode(nodeType)) return;
			const credentials = findCredentialsForNode(nodeType, allCredentialTypes);
			const hasCredentials = nodeType.credentials && nodeType.credentials.length > 0;
			if (isInstalled && !hasCredentials) return;
			if (isInstalled && credentials.length === 0) return;
			let bestCredential;
			if (credentials.length > 0) {
				credentials.sort((a, b) => getCredentialPriority(b) - getCredentialPriority(a));
				bestCredential = credentials[0];
			}
			const simpleName = nodeType.name.split(".").pop()?.replace(/V\d+$/, "").toLowerCase() ?? nodeType.name;
			const popularity = isBundled ? BUNDLED_APP_POPULARITY[simpleName] : communityDownloads;
			const existing = nodeToEntry.get(simpleName);
			if (!existing || bestCredential && (!existing.credentialType || getCredentialPriority(bestCredential) > getCredentialPriority(existing.credentialType))) nodeToEntry.set(simpleName, {
				app: buildAppInfo(nodeType),
				credentialType: bestCredential,
				supportsInstantOAuth: bestCredential ? hasInstantOAuth(bestCredential) : false,
				installed: isInstalled,
				isBundled,
				packageName,
				popularity,
				communityNodeInfo
			});
		};
		for (const nodeType of visibleNodes) {
			const communityInfo = nodeTypesStore.communityNodeType(nodeType.name) ?? nodeTypesStore.communityNodeType(removePreviewToken(nodeType.name));
			if (communityInfo && !communityInfo.isOfficialNode) continue;
			const isInstalled = nodeTypesStore.getIsNodeInstalled(nodeType.name);
			const isBundled = !communityInfo;
			const communityDownloads = communityInfo?.numberOfDownloads;
			const packageName = communityInfo?.packageName;
			processNode(nodeType, isInstalled, isBundled, packageName, communityDownloads, communityInfo);
		}
		const entries = Array.from(nodeToEntry.values());
		entries.sort((a, b) => {
			if (a.isBundled && !b.isBundled) return -1;
			if (!a.isBundled && b.isBundled) return 1;
			if (a.isBundled && b.isBundled) {
				const hasPopA = a.popularity !== void 0;
				const hasPopB = b.popularity !== void 0;
				if (hasPopA && !hasPopB) return -1;
				if (!hasPopA && hasPopB) return 1;
				if (hasPopA && hasPopB) return (a.popularity ?? 0) - (b.popularity ?? 0);
				return a.app.displayName.localeCompare(b.app.displayName);
			}
			const hasPopA = a.popularity !== void 0;
			const hasPopB = b.popularity !== void 0;
			if (hasPopA && !hasPopB) return -1;
			if (!hasPopA && hasPopB) return 1;
			if (hasPopA && hasPopB) return (b.popularity ?? 0) - (a.popularity ?? 0);
			return a.app.displayName.localeCompare(b.app.displayName);
		});
		return entries;
	});
	watch(() => ({
		nodeTypes: nodeTypesStore.visibleNodeTypes,
		credentialTypes: credentialsStore.allCredentialTypes
	}), ({ nodeTypes, credentialTypes }) => {
		if (nodeTypes.length > 0 && credentialTypes.length > 0) isLoading.value = false;
	}, { immediate: true });
	return {
		appEntries,
		isLoading,
		error
	};
}
// src/experiments/credentialsAppSelection/components/AppSelectionCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$2 = [
	"data-test-id",
	"tabindex",
	"onKeydown"
];
var AppSelectionCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppSelectionCard",
	props: {
		app: {},
		state: {},
		supportsInstantOAuth: { type: Boolean },
		skeleton: { type: Boolean },
		installed: { type: Boolean },
		showWarning: { type: Boolean },
		showBadge: { type: Boolean },
		isOwner: { type: Boolean }
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const nodeTypesStore = useNodeTypesStore();
		const i18n = useI18n();
		const isInstalled = computed(() => props.installed);
		const installBadgeTooltip = computed(() => {
			if (props.isOwner) return i18n.baseText("credentialsAppSelection.installToConnect");
			return i18n.baseText("credentialsAppSelection.askAdminToInstall");
		});
		const isClickable = computed(() => !props.skeleton && (props.state === "default" || props.state === "error" || props.state === "connected" || props.state === void 0));
		const handleClick = () => {
			if (isClickable.value) emit("click");
		};
		const nodeTypeForIcon = computed(() => {
			const { app } = props;
			if (!app) return null;
			const nodeType = nodeTypesStore.getNodeType(app.name);
			if (nodeType) return nodeType;
			const cleanedName = removePreviewToken(app.name);
			const communityNode = nodeTypesStore.communityNodeType(cleanedName);
			if (communityNode?.nodeDescription) return communityNode.nodeDescription;
			if (app.iconUrl || app.icon) return {
				name: app.name,
				displayName: app.displayName,
				iconUrl: app.iconUrl,
				icon: app.icon,
				iconColor: app.iconColor,
				group: [],
				outputs: [],
				defaults: { name: app.displayName },
				description: ""
			};
			return null;
		});
		return (_ctx, _cache) => {
			return __props.skeleton ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass([_ctx.$style.card, _ctx.$style.skeleton]),
				"data-test-id": "app-selection-card-skeleton"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.iconContainer) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.skeletonIcon) }, null, 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.skeletonText) }, null, 2)], 2)) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass([_ctx.$style.card, {
					[_ctx.$style.clickable]: isClickable.value,
					[_ctx.$style.connected]: __props.state === "connected" && !__props.showWarning,
					[_ctx.$style.warning]: __props.state === "connected" && __props.showWarning,
					[_ctx.$style.error]: __props.state === "error",
					[_ctx.$style.loading]: __props.state === "loading"
				}]),
				"data-test-id": `app-selection-card-${__props.app?.name}`,
				role: "button",
				tabindex: isClickable.value ? 0 : -1,
				onClick: handleClick,
				onKeydown: [withKeys(handleClick, ["enter"]), withKeys(withModifiers(handleClick, ["prevent"]), ["space"])]
			}, [
				createVNode(Transition, { name: "fade" }, {
					default: withCtx(() => [__props.showBadge && __props.showWarning && __props.state === "connected" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.warningBadgeWrapper)
					}, [createVNode(unref(N8nTooltip_default), {
						placement: "top",
						"show-after": 300
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("credentialsAppSelection.credentialsNotValid")), 1)]),
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.warningBadge) }, [createVNode(unref(N8nIcon_default), {
							icon: "triangle-alert",
							class: normalizeClass(_ctx.$style.badgeIcon)
						}, null, 8, ["class"])], 2)]),
						_: 1
					})], 2)) : __props.showBadge && __props.state === "connected" ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.connectedBadge)
					}, [createVNode(unref(N8nIcon_default), {
						icon: "check",
						class: normalizeClass(_ctx.$style.badgeIcon)
					}, null, 8, ["class"])], 2)) : createCommentVNode("", true)]),
					_: 1
				}),
				!isInstalled.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.installBadgeWrapper)
				}, [createVNode(unref(N8nTooltip_default), {
					placement: "top",
					"show-after": 300
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(installBadgeTooltip.value), 1)]),
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.installBadge) }, [createVNode(unref(N8nIcon_default), {
						icon: "download",
						class: normalizeClass(_ctx.$style.installBadgeIcon)
					}, null, 8, ["class"])], 2)]),
					_: 1
				})], 2)) : createCommentVNode("", true),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.iconContainer) }, [createVNode(NodeIcon_default, {
					"node-type": nodeTypeForIcon.value,
					size: 32,
					class: normalizeClass(_ctx.$style.icon)
				}, null, 8, ["node-type", "class"])], 2),
				createVNode(unref(N8nText_default), {
					class: normalizeClass(_ctx.$style.name),
					size: "small"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.app?.displayName), 1)]),
					_: 1
				}, 8, ["class"])
			], 42, _hoisted_1$2));
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_1hhpo_450",
	clickable: "_clickable_1hhpo_467",
	connected: "_connected_1hhpo_477",
	warning: "_warning_1hhpo_488",
	error: "_error_1hhpo_499",
	loading: "_loading_1hhpo_507",
	skeleton: "_skeleton_1hhpo_512",
	skeletonIcon: "_skeletonIcon_1hhpo_516",
	"skeleton-pulse": "_skeleton-pulse_1hhpo_1",
	skeletonText: "_skeletonText_1hhpo_532",
	iconContainer: "_iconContainer_1hhpo_548",
	icon: "_icon_1hhpo_548",
	connectedBadge: "_connectedBadge_1hhpo_568",
	warningBadgeWrapper: "_warningBadgeWrapper_1hhpo_581",
	warningBadge: "_warningBadge_1hhpo_581",
	badgeIcon: "_badgeIcon_1hhpo_595",
	name: "_name_1hhpo_605",
	installBadgeWrapper: "_installBadgeWrapper_1hhpo_617",
	installBadge: "_installBadge_1hhpo_617",
	installBadgeIcon: "_installBadgeIcon_1hhpo_634",
	shimmer: "_shimmer_1hhpo_1",
	spin: "_spin_1hhpo_1",
	opacityPulse: "_opacityPulse_1hhpo_1",
	popoverIn: "_popoverIn_1hhpo_1",
	fadeIn: "_fadeIn_1hhpo_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1hhpo_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1hhpo_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1hhpo_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1hhpo_1",
	blurSwapIn: "_blurSwapIn_1hhpo_1",
	blurSwapOut: "_blurSwapOut_1hhpo_1",
	pulse: "_pulse_1hhpo_1",
	pulseGlow: "_pulseGlow_1hhpo_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1hhpo_1",
	fade: "_fade_1hhpo_1",
	fadeInUp: "_fadeInUp_1hhpo_1",
	fadeInDown: "_fadeInDown_1hhpo_1",
	fadeInLeft: "_fadeInLeft_1hhpo_1",
	fadeInRight: "_fadeInRight_1hhpo_1",
	fadeOut: "_fadeOut_1hhpo_1",
	fadeOutDown: "_fadeOutDown_1hhpo_1",
	fadeOutUp: "_fadeOutUp_1hhpo_1",
	fadeOutLeft: "_fadeOutLeft_1hhpo_1",
	fadeOutRight: "_fadeOutRight_1hhpo_1",
	ping: "_ping_1hhpo_1",
	blinkBackground: "_blinkBackground_1hhpo_1",
	typingBlink: "_typingBlink_1hhpo_1"
} }]]);
// src/experiments/credentialsAppSelection/components/AppSelectionGrid.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var SKELETON_COUNT = 20;
var ICONS_TO_PRELOAD = 20;
var MIN_SEARCH_SCORE = 0;
var AppSelectionGrid_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppSelectionGrid",
	props: {
		appEntries: {},
		invalidCredentials: {},
		validatedCredentials: {},
		searchQuery: {},
		loading: { type: Boolean },
		isOwner: { type: Boolean }
	},
	emits: ["card-click"],
	setup(__props, { emit: __emit }) {
		const credentialsStore = useCredentialsStore();
		const nodeTypesStore = useNodeTypesStore();
		const SEARCH_KEYS = [{
			key: "app.displayName",
			weight: 1
		}];
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const hasCredential = (entry) => {
			if (!entry.credentialType) return false;
			return credentialsStore.allCredentials.some((c) => c.type === entry.credentialType?.name);
		};
		const sortConnectedFirst = (entries) => {
			return [...entries].sort((a, b) => {
				const aConnected = hasCredential(a);
				const bConnected = hasCredential(b);
				if (aConnected && !bConnected) return -1;
				if (!aConnected && bConnected) return 1;
				return 0;
			});
		};
		const filteredAppEntries = computed(() => {
			if (!props.searchQuery.trim()) return sortConnectedFirst(props.appEntries);
			const filtered = sublimeSearch(props.searchQuery, props.appEntries, SEARCH_KEYS).filter(({ score }) => score >= MIN_SEARCH_SCORE).map(({ item }) => item);
			return sortConnectedFirst(filtered);
		});
		const getCardState = (entry) => {
			if (hasCredential(entry)) return "connected";
			return "default";
		};
		const isCredentialInvalid = (entry) => {
			const key = entry.credentialType?.name ?? entry.app.name;
			const hasExistingCredential = hasCredential(entry);
			if (props.invalidCredentials[key]) return true;
			if (hasExistingCredential && !props.validatedCredentials[key]) return true;
			return false;
		};
		const isCredentialValidated = (entry) => {
			const key = entry.credentialType?.name ?? entry.app.name;
			return props.validatedCredentials[key] || hasCredential(entry);
		};
		const handleCardClick = (entry) => {
			emit("card-click", entry);
		};
		const iconsLoaded = ref(false);
		const getIconUrl = (entry) => {
			const { app } = entry;
			const nodeType = nodeTypesStore.getNodeType(app.name);
			if (nodeType?.iconUrl) return typeof nodeType.iconUrl === "string" ? nodeType.iconUrl : nodeType.iconUrl.light;
			const cleanedName = removePreviewToken(app.name);
			const communityNode = nodeTypesStore.communityNodeType(cleanedName);
			if (communityNode?.nodeDescription?.iconUrl) {
				const iconUrl = communityNode.nodeDescription.iconUrl;
				return typeof iconUrl === "string" ? iconUrl : iconUrl.light;
			}
			if (app.iconUrl) return app.iconUrl;
			return null;
		};
		const preloadIcons = async (entries) => {
			const iconUrls = entries.slice(0, ICONS_TO_PRELOAD).map(getIconUrl).filter((url) => url !== null);
			if (iconUrls.length === 0) {
				iconsLoaded.value = true;
				return;
			}
			const loadPromises = iconUrls.map(async (url) => {
				await new Promise((resolve) => {
					const img = new Image();
					img.onload = () => resolve();
					img.onerror = () => resolve();
					img.src = url;
				});
			});
			await Promise.all(loadPromises);
			iconsLoaded.value = true;
		};
		watch(() => ({
			entries: props.appEntries,
			loading: props.loading
		}), async ({ entries, loading }, oldValue) => {
			if (oldValue && entries !== oldValue.entries) iconsLoaded.value = false;
			if (entries.length > 0 && !loading && !iconsLoaded.value) await preloadIcons(entries);
		}, { immediate: true });
		const isLoading = computed(() => props.loading || !iconsLoaded.value && props.appEntries.length > 0);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [isLoading.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.grid)
			}, [(openBlock(), createElementBlock(Fragment, null, renderList(SKELETON_COUNT, (i) => {
				return createVNode(AppSelectionCard_default, {
					key: `skeleton-${i}`,
					skeleton: ""
				});
			}), 64))], 2)) : filteredAppEntries.value.length === 0 ? (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.emptyState)
			}, [createVNode(unref(N8nText_default), { color: "text-light" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("appSelection.noResults")), 1)]),
				_: 1
			})], 2)) : (openBlock(), createElementBlock("div", {
				key: 2,
				class: normalizeClass(_ctx.$style.grid)
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredAppEntries.value, (entry) => {
				return openBlock(), createBlock(AppSelectionCard_default, {
					key: entry.app.name,
					app: entry.app,
					"supports-instant-o-auth": entry.supportsInstantOAuth,
					state: getCardState(entry),
					installed: entry.installed,
					"show-warning": isCredentialInvalid(entry),
					"show-badge": isCredentialValidated(entry),
					"is-owner": __props.isOwner,
					onClick: ($event) => handleCardClick(entry)
				}, null, 8, [
					"app",
					"supports-instant-o-auth",
					"state",
					"installed",
					"show-warning",
					"show-badge",
					"is-owner",
					"onClick"
				]);
			}), 128))], 2))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_1g6kg_1",
	grid: "_grid_1g6kg_5",
	emptyState: "_emptyState_1g6kg_22"
} }]]);
// src/experiments/credentialsAppSelection/components/AppInstallModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$1 = ["href"];
var APP_INSTALL_MODAL_KEY$1 = "appInstallModal";
var AppInstallModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "AppInstallModal",
	props: {
		appEntry: {},
		modalName: {}
	},
	emits: ["close", "installed"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const usersStore = useUsersStore();
		const nodeTypesStore = useNodeTypesStore();
		const uiStore = useUIStore();
		const { installNode, loading } = useInstallNode();
		const resolvedModalName = computed(() => props.modalName ?? APP_INSTALL_MODAL_KEY$1);
		const modalOpen = computed(() => uiStore.modalsById[resolvedModalName.value]?.open === true);
		const isAdminOrOwner = computed(() => usersStore.isAdminOrOwner);
		const publisherName = ref(void 0);
		const downloads = ref(null);
		const isOfficial = ref(false);
		const description = ref("");
		const npmPackageUrl = computed(() => {
			if (!props.appEntry?.packageName) return void 0;
			return `https://www.npmjs.com/package/${props.appEntry.packageName}`;
		});
		const formatNumber = (number) => {
			if (!number) return null;
			return new Intl.NumberFormat("en-US").format(number);
		};
		const resetData = () => {
			publisherName.value = void 0;
			downloads.value = null;
			isOfficial.value = false;
			description.value = "";
		};
		const fetchCommunityNodeData = async () => {
			if (!props.appEntry) return;
			resetData();
			const nodeKey = removePreviewToken(props.appEntry.app.name);
			let cachedInfo = props.appEntry.communityNodeInfo;
			if (!cachedInfo) cachedInfo = nodeTypesStore.communityNodeType(nodeKey) ?? void 0;
			if (cachedInfo) {
				publisherName.value = cachedInfo.companyName ?? cachedInfo.authorName;
				downloads.value = formatNumber(cachedInfo.numberOfDownloads);
				isOfficial.value = cachedInfo.isOfficialNode;
				description.value = cachedInfo.description ?? "";
			}
			const attributes = await nodeTypesStore.getCommunityNodeAttributes(nodeKey);
			if (attributes) {
				publisherName.value = attributes.companyName ?? attributes.authorName;
				downloads.value = formatNumber(attributes.numberOfDownloads);
				isOfficial.value = attributes.isOfficialNode;
				description.value = attributes.description ?? description.value;
			}
		};
		const nodeTypeForIcon = computed(() => {
			if (!props.appEntry) return null;
			const { app } = props.appEntry;
			const nodeType = nodeTypesStore.getNodeType(app.name);
			if (nodeType) return nodeType;
			const cleanedName = removePreviewToken(app.name);
			const communityNode = nodeTypesStore.communityNodeType(cleanedName);
			if (communityNode?.nodeDescription) return communityNode.nodeDescription;
			if (app.iconUrl || app.icon) return {
				name: app.name,
				displayName: app.displayName,
				iconUrl: app.iconUrl,
				icon: app.icon,
				iconColor: app.iconColor,
				group: [],
				outputs: [],
				defaults: { name: app.displayName },
				description: ""
			};
			return null;
		});
		const handleInstall = async () => {
			if (!props.appEntry?.packageName || !isAdminOrOwner.value) return;
			if ((await installNode({
				type: "verified",
				packageName: props.appEntry.packageName,
				nodeType: props.appEntry.app.name
			})).success) {
				const installedNodeName = removePreviewToken(props.appEntry.app.name);
				const credentialTypeName = nodeTypesStore.getNodeType(installedNodeName)?.credentials?.[0]?.name;
				if (credentialTypeName) emit("installed", credentialTypeName);
				else emit("close");
			}
		};
		const handleClose = () => {
			if (loading.value) return;
			emit("close");
		};
		async function closeDialog() {
			if (loading.value) return;
			uiStore.closeModal(resolvedModalName.value);
			handleClose();
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		function preventCloseWhileLoading(event) {
			if (loading.value) event.preventDefault();
		}
		watch(() => props.appEntry, () => {
			if (props.appEntry) fetchCommunityNodeData();
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "large",
				"onUpdate:open": onDialogOpenUpdate,
				onInteractOutside: preventCloseWhileLoading,
				onEscapeKeyDown: preventCloseWhileLoading
			}, {
				default: withCtx(() => [
					createVNode(unref(DialogHeader_default), null, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [
							nodeTypeForIcon.value ? (openBlock(), createBlock(NodeIcon_default, {
								key: 0,
								class: normalizeClass(_ctx.$style.nodeIcon),
								"node-type": nodeTypeForIcon.value,
								size: 40,
								circle: false,
								"show-tooltip": false
							}, null, 8, ["class", "node-type"])) : createCommentVNode("", true),
							createVNode(unref(DialogTitle_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.appEntry?.app.displayName), 1)]),
								_: 1
							}),
							isOfficial.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
								key: 1,
								placement: "bottom",
								"show-after": 500
							}, {
								content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.officialNode.tooltip", { interpolate: { author: publisherName.value || __props.appEntry?.app.displayName || "" } })), 1)]),
								default: withCtx(() => [createVNode(unref(verified_default), { class: normalizeClass(_ctx.$style.officialIcon) }, null, 8, ["class"])]),
								_: 1
							})) : createCommentVNode("", true)
						], 2)]),
						_: 1
					}),
					createVNode(unref(DialogBody_default), null, {
						default: withCtx(() => [createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.content),
							"data-test-id": "app-install-modal"
						}, [
							description.value ? (openBlock(), createBlock(unref(DialogDescription_default), { key: 0 }, {
								default: withCtx(() => [createTextVNode(toDisplayString(description.value), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.separator) }, null, 2),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.info) }, [
								createVNode(unref(N8nTooltip_default), { placement: "top" }, {
									content: withCtx(() => [createTextVNode(toDisplayString(isOfficial.value ? unref(i18n).baseText("communityNodeInfo.officialApproved") : unref(i18n).baseText("communityNodeInfo.approved")), 1)]),
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.infoItem) }, [createVNode(unref(N8nIcon_default), {
										class: normalizeClass(_ctx.$style.infoIcon),
										icon: "shield-half"
									}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
										color: "text-light",
										size: "small"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("communityNodeInfo.approved.label")), 1)]),
										_: 1
									})], 2)]),
									_: 1
								}),
								downloads.value ? (openBlock(), createElementBlock("div", {
									key: 0,
									class: normalizeClass(_ctx.$style.infoItem)
								}, [createVNode(unref(N8nIcon_default), {
									class: normalizeClass(_ctx.$style.infoIcon),
									icon: "hard-drive-download"
								}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
									color: "text-light",
									size: "small"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("communityNodeInfo.downloads", { interpolate: { downloads: downloads.value } })), 1)]),
									_: 1
								})], 2)) : createCommentVNode("", true),
								publisherName.value ? (openBlock(), createElementBlock("div", {
									key: 1,
									class: normalizeClass(_ctx.$style.infoItem)
								}, [createVNode(unref(N8nIcon_default), {
									class: normalizeClass(_ctx.$style.infoIcon),
									icon: "user"
								}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
									color: "text-light",
									size: "small"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("communityNodeInfo.publishedBy", { interpolate: { publisherName: publisherName.value } })), 1)]),
									_: 1
								})], 2)) : createCommentVNode("", true),
								npmPackageUrl.value ? (openBlock(), createElementBlock("a", {
									key: 2,
									href: npmPackageUrl.value,
									target: "_blank",
									rel: "noopener noreferrer",
									class: normalizeClass([_ctx.$style.infoItem, _ctx.$style.docsLink])
								}, [createVNode(unref(N8nIcon_default), {
									class: normalizeClass(_ctx.$style.infoIcon),
									icon: "external-link"
								}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
									color: "text-light",
									size: "small"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.docs")), 1)]),
									_: 1
								})], 10, _hoisted_1$1)) : createCommentVNode("", true)
							], 2),
							!isAdminOrOwner.value ? (openBlock(), createBlock(ContactAdministratorToInstall_default, { key: 1 })) : createCommentVNode("", true)
						], 2)]),
						_: 1
					}),
					createVNode(unref(DialogFooter_default), null, {
						default: withCtx(() => [isAdminOrOwner.value ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							label: unref(i18n).baseText("communityNodeDetails.install"),
							icon: "download",
							loading: unref(loading),
							class: normalizeClass(_ctx.$style.installButton),
							"data-test-id": "install-community-node-button",
							onClick: handleInstall
						}, null, 8, [
							"label",
							"loading",
							"class"
						])) : createCommentVNode("", true)]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_no1gh_1",
	nodeIcon: "_nodeIcon_no1gh_6",
	officialIcon: "_officialIcon_no1gh_11",
	content: "_content_no1gh_19",
	separator: "_separator_no1gh_24",
	info: "_info_no1gh_30",
	infoItem: "_infoItem_no1gh_38",
	infoIcon: "_infoIcon_no1gh_44",
	docsLink: "_docsLink_no1gh_50",
	installButton: "_installButton_no1gh_61"
} }]]);
// src/experiments/credentialsAppSelection/components/AppSelectionPage.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var APP_INSTALL_MODAL_KEY = "appInstallModal";
var AppSelectionPage_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AppSelectionPage",
	emits: ["continue"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const { debounce } = useDebounce();
		const credentialsStore = useCredentialsStore();
		const uiStore = useUIStore();
		const appSelectionStore = useCredentialsAppSelectionStore();
		const usersStore = useUsersStore();
		const { appEntries, isLoading } = useAppCredentials();
		const searchQuery = ref("");
		const invalidCredentials = ref({});
		const validatedCredentials = ref({});
		const isValidatingCredentials = ref(false);
		const credentialsFetched = ref(false);
		const pendingCredentialType = ref(null);
		const pendingCredentialId = ref(null);
		const appToInstall = ref(null);
		const firstName = computed(() => usersStore.currentUser?.firstName ?? "");
		const isOwner = computed(() => usersStore.isInstanceOwner);
		const gridLoading = computed(() => isLoading.value || !credentialsFetched.value || isValidatingCredentials.value);
		const heading = computed(() => {
			if (firstName.value) return i18n.baseText("appSelection.heading", { interpolate: { name: firstName.value } });
			return i18n.baseText("appSelection.heading.noName");
		});
		const continueButtonLabel = computed(() => {
			const count = appSelectionStore.connectedCount;
			if (count === 0) return i18n.baseText("appSelection.continue");
			return i18n.baseText("appSelection.continueWithCount", { interpolate: { count: String(count) } });
		});
		const trackSearch = (query) => {
			if (query.trim()) {
				const filteredCount = appEntries.value.filter((entry) => entry.app.displayName.toLowerCase().includes(query.toLowerCase())).length;
				appSelectionStore.trackSearchPerformed(query, filteredCount);
			}
		};
		const debouncedTrackSearch = debounce(trackSearch, { debounceTime: 500 });
		const handleSearchInput = (value) => {
			searchQuery.value = value;
			debouncedTrackSearch(value);
		};
		const handleCardClick = (appEntry) => {
			const { credentialType, installed } = appEntry;
			if (credentialType) {
				const existingCredential = credentialsStore.allCredentials.find((c) => c.type === credentialType.name);
				if (existingCredential) {
					pendingCredentialType.value = credentialType.name;
					pendingCredentialId.value = existingCredential.id;
					uiStore.openExistingCredential(existingCredential.id);
					return;
				}
			}
			if (!installed) {
				appToInstall.value = appEntry;
				uiStore.openModal(APP_INSTALL_MODAL_KEY);
				return;
			}
			if (!credentialType) return;
			openCredentialModal(credentialType.name);
		};
		const openCredentialModal = (credentialTypeName) => {
			credentialsCountBefore.value = credentialsStore.allCredentials.filter((c) => c.type === credentialTypeName).length;
			pendingCredentialType.value = credentialTypeName;
			pendingCredentialId.value = null;
			uiStore.openNewCredential(credentialTypeName, true);
		};
		const handleInstallModalClose = () => {
			uiStore.closeModal(APP_INSTALL_MODAL_KEY);
			appToInstall.value = null;
			document.activeElement?.blur();
		};
		const handleNodeInstalled = (credentialTypeName) => {
			uiStore.closeModal(APP_INSTALL_MODAL_KEY);
			appToInstall.value = null;
			openCredentialModal(credentialTypeName);
		};
		const handleContinue = () => {
			const connectedApps = credentialsStore.allCredentials.map((credential) => ({
				credential_type: credential.type,
				is_valid: !invalidCredentials.value[credential.type]
			}));
			appSelectionStore.trackCompleted(connectedApps);
			emit("continue");
		};
		const credentialsCountBefore = ref(0);
		watch(() => credentialsStore.allCredentials, (credentials) => {
			const existingTypes = new Set(credentials.map((c) => c.type));
			for (const typeName of Object.keys(invalidCredentials.value)) if (!existingTypes.has(typeName)) delete invalidCredentials.value[typeName];
			for (const typeName of Object.keys(validatedCredentials.value)) if (!existingTypes.has(typeName)) delete validatedCredentials.value[typeName];
		}, { deep: true });
		let wasModalOpenOnKeyDown = false;
		const handleKeyDownCapture = (event) => {
			if (event.key === "Escape") wasModalOpenOnKeyDown = Object.values(uiStore.isModalActiveById).some((isActive) => isActive);
		};
		const handleKeyDown = (event) => {
			if (event.key !== "Escape" || !searchQuery.value) return;
			if (wasModalOpenOnKeyDown) return;
			searchQuery.value = "";
		};
		const validateCredential = async (credentialId, credentialTypeName) => {
			try {
				const credentialData = await credentialsStore.getCredentialData({ id: credentialId });
				if (credentialData && typeof credentialData.data === "object") {
					const isOAuth = credentialsStore.getCredentialTypeByName(credentialTypeName)?.extends?.some((ext) => [
						"oAuth2Api",
						"oAuth1Api",
						"googleOAuth2Api",
						"microsoftOAuth2Api",
						"atlassianOAuth2Api"
					].includes(ext));
					let isValid = false;
					if (isOAuth) isValid = Boolean(credentialData.data.oauthTokenData);
					else isValid = (await credentialsStore.testCredential(credentialData)).status === "OK";
					if (isValid) {
						const { [credentialTypeName]: _, ...rest } = invalidCredentials.value;
						invalidCredentials.value = rest;
					} else invalidCredentials.value = {
						...invalidCredentials.value,
						[credentialTypeName]: true
					};
				}
			} catch {
				invalidCredentials.value = {
					...invalidCredentials.value,
					[credentialTypeName]: true
				};
			} finally {
				validatedCredentials.value = {
					...validatedCredentials.value,
					[credentialTypeName]: true
				};
			}
		};
		const validateExistingCredentials = async () => {
			try {
				const credentials = credentialsStore.allCredentials;
				const appCredentialTypes = new Set(appEntries.value.map((entry) => entry.credentialType?.name).filter(Boolean));
				const seenTypes = /* @__PURE__ */ new Set();
				const credentialsToValidate = credentials.filter((c) => {
					if (!appCredentialTypes.has(c.type) || seenTypes.has(c.type)) return false;
					seenTypes.add(c.type);
					return true;
				});
				if (credentialsToValidate.length === 0) return;
				await Promise.all(credentialsToValidate.map(async (credential) => {
					await validateCredential(credential.id, credential.type);
				}));
			} finally {
				isValidatingCredentials.value = false;
			}
		};
		onMounted(async () => {
			appSelectionStore.trackPageViewed();
			document.addEventListener("keydown", handleKeyDownCapture, true);
			document.addEventListener("keydown", handleKeyDown);
			await credentialsStore.fetchAllCredentials();
			credentialsFetched.value = true;
		});
		const hasValidatedOnLoad = ref(false);
		watch(() => ({
			loading: isLoading.value,
			fetched: credentialsFetched.value
		}), async ({ loading, fetched }) => {
			if (!loading && fetched && !hasValidatedOnLoad.value) {
				hasValidatedOnLoad.value = true;
				isValidatingCredentials.value = true;
				try {
					await validateExistingCredentials();
				} catch {
					isValidatingCredentials.value = false;
				}
			}
		}, { immediate: true });
		onUnmounted(() => {
			document.removeEventListener("keydown", handleKeyDownCapture, true);
			document.removeEventListener("keydown", handleKeyDown);
		});
		const isCredentialModalOpen = computed(() => uiStore.isModalActiveById[CREDENTIAL_EDIT_MODAL_KEY]);
		watch(isCredentialModalOpen, async (isOpen, wasOpen) => {
			if (!isOpen && wasOpen && pendingCredentialType.value) {
				if (pendingCredentialId.value) await validateCredential(pendingCredentialId.value, pendingCredentialType.value);
				else {
					const credentialsOfType = credentialsStore.allCredentials.filter((c) => c.type === pendingCredentialType.value);
					if (credentialsOfType.length > credentialsCountBefore.value) {
						const newCredential = credentialsOfType[credentialsOfType.length - 1];
						await validateCredential(newCredential.id, pendingCredentialType.value);
					}
				}
				pendingCredentialType.value = null;
				pendingCredentialId.value = null;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.container),
				"data-test-id": "app-selection-page"
			}, [createVNode(AppInstallModal_default, {
				"app-entry": appToInstall.value,
				"modal-name": APP_INSTALL_MODAL_KEY,
				onClose: handleInstallModalClose,
				onInstalled: handleNodeInstalled
			}, null, 8, ["app-entry"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [
				createVNode(unref(N8nText_default), {
					tag: "h1",
					step: "xl",
					class: normalizeClass(_ctx.$style.heading)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(heading.value), 1)]),
					_: 1
				}, 8, ["class"]),
				createVNode(unref(N8nText_default), {
					class: normalizeClass(_ctx.$style.subheading),
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("appSelection.subheading")), 1)]),
					_: 1
				}, 8, ["class"]),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.searchContainer) }, [createVNode(unref(Input_default), {
					"model-value": searchQuery.value,
					placeholder: unref(i18n).baseText("appSelection.searchPlaceholder"),
					size: "large",
					"data-test-id": "app-selection-search",
					"onUpdate:modelValue": handleSearchInput
				}, {
					prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
					suffix: withCtx(() => [searchQuery.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 0,
						icon: "x",
						class: normalizeClass(_ctx.$style.clearIcon),
						"data-test-id": "app-selection-search-clear",
						onClick: _cache[0] || (_cache[0] = ($event) => searchQuery.value = "")
					}, null, 8, ["class"])) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["model-value", "placeholder"])], 2),
				createVNode(AppSelectionGrid_default, {
					"app-entries": unref(appEntries),
					"invalid-credentials": invalidCredentials.value,
					"validated-credentials": validatedCredentials.value,
					"search-query": searchQuery.value,
					loading: gridLoading.value,
					"is-owner": isOwner.value,
					onCardClick: handleCardClick
				}, null, 8, [
					"app-entries",
					"invalid-credentials",
					"validated-credentials",
					"search-query",
					"loading",
					"is-owner"
				]),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [unref(appSelectionStore).connectedCount > 0 ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					label: continueButtonLabel.value,
					size: "large",
					"data-test-id": "app-selection-continue",
					onClick: handleContinue
				}, null, 8, ["label"])) : (openBlock(), createBlock(unref(N8nButton_default), {
					key: 1,
					label: unref(i18n).baseText("appSelection.connectLater"),
					size: "large",
					"data-test-id": "app-selection-skip",
					onClick: handleContinue
				}, null, 8, ["label"]))], 2)
			], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_1ni2s_1",
	content: "_content_1ni2s_11",
	heading: "_heading_1ni2s_19",
	subheading: "_subheading_1ni2s_24",
	searchContainer: "_searchContainer_1ni2s_29",
	clearIcon: "_clearIcon_1ni2s_35",
	footer: "_footer_1ni2s_44"
} }]]);
var SurfaceMcpTileLogos_vue_vue_type_style_index_0_lang_module_default = {
	logoRow: "_logoRow_5zt6q_1",
	logoChip: "_logoChip_5zt6q_8",
	claudeIcon: "_claudeIcon_5zt6q_21",
	openAiIcon: "_openAiIcon_5zt6q_22"
};
// src/experiments/surfaceMcpToNewCloudUsers/components/SurfaceMcpTileLogos.vue
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var _sfc_main = {};
function _sfc_render(_ctx, _cache) {
	return openBlock(), createElementBlock("div", {
		class: normalizeClass(_ctx.$style.logoRow),
		"data-test-id": "mcp-tile-logo-row",
		"aria-hidden": "true"
	}, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.logoChip) }, [(openBlock(), createElementBlock("svg", {
		class: normalizeClass(_ctx.$style.claudeIcon),
		viewBox: "0 0 24 24",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		"data-test-id": "mcp-tile-claude-logo"
	}, [..._cache[0] || (_cache[0] = [createBaseVNode("path", {
		d: "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 0 1-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z",
		fill: "#D97757"
	}, null, -1)])], 2))], 2), createBaseVNode("span", { class: normalizeClass(_ctx.$style.logoChip) }, [(openBlock(), createElementBlock("svg", {
		class: normalizeClass(_ctx.$style.openAiIcon),
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"fill-rule": "evenodd",
		xmlns: "http://www.w3.org/2000/svg",
		"data-test-id": "mcp-tile-openai-logo"
	}, [..._cache[1] || (_cache[1] = [createBaseVNode("path", { d: "M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" }, null, -1)])], 2))], 2)], 2);
}
var SurfaceMcpTileLogos_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__cssModules", { "$style": SurfaceMcpTileLogos_vue_vue_type_style_index_0_lang_module_default }]]);
// src/experiments/surfaceMcpToNewCloudUsers/components/SurfaceMcpEmptyStateTile.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SurfaceMcpEmptyStateTile_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SurfaceMcpEmptyStateTile",
	setup(__props) {
		const i18n = useI18n();
		const uiStore = useUIStore();
		const mcpStore = useMCPStore();
		const surfaceMcpStore = useSurfaceMcpToNewCloudUsersStore();
		const ctaKey = computed(() => surfaceMcpStore.currentVariant === SURFACE_MCP_TO_NEW_CLOUD_USERS_EXPERIMENT.variant2 ? "experiments.surfaceMcpToNewCloudUsers.emptyState.tile.variant2.cta" : "experiments.surfaceMcpToNewCloudUsers.emptyState.tile.variant1.cta");
		const badgeKey = computed(() => mcpStore.mcpAccessEnabled ? "experiments.surfaceMcpToNewCloudUsers.emptyState.tile.badge.enabled" : "experiments.surfaceMcpToNewCloudUsers.emptyState.tile.badge.new");
		function openOnboarding() {
			surfaceMcpStore.trackOpened("tile", {
				entryPoint: "empty_state_tile",
				mcpAccessEnabled: mcpStore.mcpAccessEnabled
			});
			uiStore.openModalWithData({
				name: SURFACE_MCP_ONBOARDING_MODAL_KEY,
				data: { surface: "tile" }
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.card),
				hoverable: "",
				"data-test-id": "mcp-onboarding-card",
				onClick: openOnboarding
			}, {
				default: withCtx(() => [!unref(mcpStore).mcpAccessEnabled ? (openBlock(), createBlock(unref(NewBadge_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.newBadge),
					text: unref(i18n).baseText(badgeKey.value),
					"data-test-id": "mcp-onboarding-badge"
				}, null, 8, ["class", "text"])) : (openBlock(), createElementBlock("span", {
					key: 1,
					class: normalizeClass(_ctx.$style.badge),
					"data-test-id": "mcp-onboarding-badge"
				}, [createVNode(unref(N8nIcon_default), {
					icon: "check",
					size: "xsmall",
					"stroke-width": 2.5
				}), createTextVNode(" " + toDisplayString(unref(i18n).baseText(badgeKey.value)), 1)], 2)), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(SurfaceMcpTileLogos_default), createVNode(unref(N8nText_default), {
					size: "large",
					bold: true,
					class: normalizeClass(_ctx.$style.cta)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(ctaKey.value)), 1)]),
					_: 1
				}, 8, ["class"])], 2)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_1v1r4_1",
	content: "_content_1v1r4_5",
	cta: "_cta_1v1r4_15",
	newBadge: "_newBadge_1v1r4_19",
	badge: "_badge_1v1r4_20"
} }]]);
// src/app/components/layouts/EmptyStateLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var EmptyStateLayout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "EmptyStateLayout",
	emits: ["click:add"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const route = useRoute();
		const bannersStore = useBannersStore();
		const projectsStore = useProjectsStore();
		const projectPages = useProjectPages();
		const credentialsAppSelectionStore = useCredentialsAppSelectionStore();
		const readyToRunStore = useReadyToRunStore();
		const settingsStore = useSettingsStore();
		const { createAgent } = useCreateAgent();
		const { showAppSelection, emptyStateHeading, emptyStateDescription, canCreateWorkflow } = useWorkflowsEmptyState();
		const { showTile: showMcpTile } = useSurfaceMcpEmptyState({
			canCreateWorkflow: computed(() => Boolean(canCreateWorkflow.value)),
			showAppSelection: computed(() => Boolean(showAppSelection.value))
		});
		const addWorkflow = () => {
			emit("click:add");
		};
		const showReadyToRunCard = computed(() => {
			return readyToRunStore.userCanClaimOpenAiCredits && canCreateWorkflow.value && !showMcpTile.value;
		});
		const builderProjectId = computed(() => projectPages.isOverviewSubPage ? projectsStore.personalProject?.id : route.params.projectId);
		const { canCreate } = useAgentPermissions(builderProjectId);
		const showBuildAgentCard = computed(() => {
			return settingsStore.isAgentsEnabled && canCreate.value;
		});
		const handleReadyToRunClick = async () => {
			try {
				await readyToRunStore.claimCreditsAndOpenWorkflow("card", builderParentFolderId.value, builderProjectId.value);
			} catch {}
		};
		const handleBuildAgentClick = () => {
			createAgent("card", builderProjectId.value ?? projectsStore.personalProject?.id ?? "");
		};
		const containerStyle = computed(() => ({ minHeight: `calc(100vh - ${bannersStore.bannersHeight}px)` }));
		const builderParentFolderId = computed(() => route.params.folderId);
		const handleAppSelectionContinue = () => {
			credentialsAppSelectionStore.dismiss();
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass([_ctx.$style.emptyStateLayout, { [_ctx.$style.builderLayout]: unref(showAppSelection) }]),
				style: normalizeStyle(containerStyle.value)
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [unref(showAppSelection) ? (openBlock(), createBlock(AppSelectionPage_default, {
				key: 0,
				onContinue: handleAppSelectionContinue
			})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(N8nText_default), {
				tag: "h1",
				step: "2xl",
				bold: "",
				class: normalizeClass([_ctx.$style.welcomeTitle, _ctx.$style.fallbackHeading])
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(emptyStateHeading)), 1)]),
				_: 1
			}, 8, ["class"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.fallbackContent) }, [!unref(canCreateWorkflow) ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				tag: "p",
				size: "large",
				color: "text-base",
				class: normalizeClass(_ctx.$style.fallbackDescription)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(emptyStateDescription)), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true), unref(canCreateWorkflow) ? (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass([_ctx.$style.actionCardsContainer, { [_ctx.$style.singleCard]: !showReadyToRunCard.value && !unref(showMcpTile) && !showBuildAgentCard.value }])
			}, [
				unref(showMcpTile) ? (openBlock(), createBlock(SurfaceMcpEmptyStateTile_default, {
					key: 0,
					class: normalizeClass(_ctx.$style.actionCard)
				}, null, 8, ["class"])) : createCommentVNode("", true),
				showReadyToRunCard.value ? (openBlock(), createBlock(unref(N8nCard_default), {
					key: 1,
					class: normalizeClass(_ctx.$style.actionCard),
					hoverable: "",
					"data-test-id": "ready-to-run-card",
					onClick: handleReadyToRunClick
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.cardContent) }, [createVNode(unref(N8nIcon_default), {
						class: normalizeClass(_ctx.$style.cardIcon),
						icon: "zap",
						color: "foreground-dark",
						"stroke-width": 1.5
					}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
						size: "large",
						class: "mt-xs"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.empty.tryAiWorkflow")), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true),
				showBuildAgentCard.value ? (openBlock(), createBlock(unref(N8nCard_default), {
					key: 2,
					class: normalizeClass(_ctx.$style.actionCard),
					hoverable: "",
					"data-test-id": "build-agent-card",
					onClick: handleBuildAgentClick
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.cardContent) }, [createVNode(unref(N8nIcon_default), {
						class: normalizeClass(_ctx.$style.cardIcon),
						icon: "robot",
						color: "foreground-dark",
						"stroke-width": 1.5
					}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
						size: "large",
						class: "mt-xs"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.empty.buildAgent")), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true),
				createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.actionCard),
					hoverable: "",
					"data-test-id": "new-workflow-card",
					onClick: addWorkflow
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.cardContent) }, [createVNode(unref(N8nIcon_default), {
						class: normalizeClass(_ctx.$style.cardIcon),
						icon: "workflow",
						color: "foreground-dark",
						"stroke-width": 1.5
					}, null, 8, ["class"]), createVNode(unref(N8nText_default), {
						size: "large",
						class: "mt-xs"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.empty.buildWorkflow")), 1)]),
						_: 1
					})], 2)]),
					_: 1
				}, 8, ["class"])
			], 2)) : createCommentVNode("", true)], 2)], 64))], 2)], 6);
		};
	}
}), [["__cssModules", { "$style": {
	emptyStateLayout: "_emptyStateLayout_173qe_1",
	builderLayout: "_builderLayout_173qe_16",
	content: "_content_173qe_22",
	welcomeTitle: "_welcomeTitle_173qe_29",
	fallbackContent: "_fallbackContent_173qe_33",
	fallbackDescription: "_fallbackDescription_173qe_41",
	contentDropIn: "_contentDropIn_173qe_1",
	fallbackHeading: "_fallbackHeading_173qe_45",
	headingLift: "_headingLift_173qe_1",
	actionCardsContainer: "_actionCardsContainer_173qe_49",
	singleCard: "_singleCard_173qe_56",
	actionCard: "_actionCard_173qe_49",
	actionCardIn: "_actionCardIn_173qe_1",
	cardIcon: "_cardIcon_173qe_80",
	cardContent: "_cardContent_173qe_131"
} }]]);
// src/app/views/WorkflowsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var import_debounce = /* @__PURE__ */ __toESM(require_debounce(), 1);
var import_isEqual = /* @__PURE__ */ __toESM(require_isEqual(), 1);
var _hoisted_1 = {
	key: 0,
	"data-test-id": "trial-intro-background-placeholder"
};
var _hoisted_2 = { key: 1 };
var _hoisted_3 = { class: "mb-s" };
var _hoisted_4 = { class: "mb-s" };
var _hoisted_5 = { class: "mb-s" };
var _hoisted_6 = {
	key: 0,
	class: "mb-s"
};
var FILTERS_DEBOUNCE_TIME = 100;
var WorkflowsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowsView",
	setup(__props) {
		const SEARCH_DEBOUNCE_TIME = getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH);
		const StatusFilter = {
			ALL: "",
			ACTIVE: "active",
			DEACTIVATED: "deactivated"
		};
		/** Maps sort values from the ResourcesListLayout component to values expected by workflows endpoint */
		const WORKFLOWS_SORT_MAP = {
			lastUpdated: "updatedAt:desc",
			lastCreated: "createdAt:desc",
			nameAsc: "name:asc",
			nameDesc: "name:desc"
		};
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const message = useMessage();
		const toast = useToast();
		const folderHelpers = useFolders();
		const sourceControlStore = useSourceControlStore();
		const usersStore = useUsersStore();
		const workflowsStore = useWorkflowsStore();
		const workflowsListStore = useWorkflowsListStore();
		const credentialsStore = useCredentialsStore();
		const environmentsStore = useEnvironmentsStore();
		const dataTableStore = useDataTableStore();
		const mcpStore = useMCPStore();
		const settingsStore = useSettingsStore();
		const projectsStore = useProjectsStore();
		const telemetry = useTelemetry();
		const uiStore = useUIStore();
		const tagsStore = useTagsStore();
		const foldersStore = useFoldersStore();
		const favoritesStore = useFavoritesStore();
		const posthogStore = usePostHog();
		const usageStore = useUsageStore();
		const insightsStore = useInsightsStore();
		const aiStarterTemplatesStore = useAITemplatesStarterCollectionStore();
		const personalizedTemplatesStore = usePersonalizedTemplatesStore();
		const readyToRunWorkflowsStore = useReadyToRunWorkflowsStore();
		const personalizedTemplatesV2Store = usePersonalizedTemplatesV2Store();
		const personalizedTemplatesV3Store = usePersonalizedTemplatesV3Store();
		const readyToRunStore = useReadyToRunStore();
		const agentListStore = useAgentListStore();
		const trialIntroModalStore = useTrialIntroModalStore();
		const typeAvailabilityPoliciesStore = useTypeAvailabilityPoliciesStore();
		const documentTitle = useDocumentTitle();
		const { callDebounced } = useDebounce();
		const projectPages = useProjectPages();
		const { next: nextFetch } = useLatestFetch();
		const { fetchDependencyCounts } = useDependencies();
		const { fetchWorkflowStatuses } = useSelfHealingStatus();
		const { readOnlyEnv, projectPermissions } = useWorkflowsEmptyState();
		const { hasKnownInstanceContent } = useEmptyStateDetection();
		const emptinessResolved = ref(false);
		const deferChromeForOnboarding = computed(() => projectPages.isOverviewSubPage && !hasKnownInstanceContent.value && !emptinessResolved.value);
		const loading = ref(true);
		const breadcrumbsLoading = ref(false);
		const filters = ref({
			search: "",
			homeProject: "",
			status: StatusFilter.ALL,
			showArchived: false,
			tags: [],
			executionBlockedBy: []
		});
		const workflowListEventBus = createEventBus();
		const resourcesListLayoutRef = useTemplateRef("resourcesListLayout");
		const workflowsAndFolders = ref([]);
		const currentPage = ref(1);
		const pageSize = ref(50);
		const currentSort = ref("updatedAt:desc");
		const currentFolderId = ref(null);
		const showCardsBadge = ref(false);
		/**
		* Folder actions
		* These can appear on the list header, and then they are applied to current folder
		* or on each folder card, and then they are applied to the clicked folder
		* 'onlyAvailableOn' is used to specify where the action should be available, if not specified it will be available on both
		*/
		const folderActions = computed(() => [
			{
				label: i18n.baseText("generic.open"),
				value: FOLDER_LIST_ITEM_ACTIONS.OPEN,
				disabled: false,
				onlyAvailableOn: "card"
			},
			{
				label: i18n.baseText("folders.actions.create"),
				value: FOLDER_LIST_ITEM_ACTIONS.CREATE,
				disabled: readOnlyEnv.value || !hasPermissionToCreateFolders.value
			},
			{
				label: i18n.baseText("folders.actions.create.workflow"),
				value: FOLDER_LIST_ITEM_ACTIONS.CREATE_WORKFLOW,
				disabled: readOnlyEnv.value || !hasPermissionToCreateWorkflows.value
			},
			{
				label: currentFolder.value && favoritesStore.isFavorite(currentFolder.value.id, "folder") ? i18n.baseText("favorites.remove") : i18n.baseText("favorites.add"),
				value: FOLDER_LIST_ITEM_ACTIONS.TOGGLE_FAVORITE,
				disabled: false,
				onlyAvailableOn: "mainBreadcrumbs"
			},
			{
				label: i18n.baseText("generic.rename"),
				value: FOLDER_LIST_ITEM_ACTIONS.RENAME,
				disabled: readOnlyEnv.value || !hasPermissionToUpdateFolders.value,
				suppressCloseAutoFocus: true
			},
			{
				label: i18n.baseText("folders.actions.moveToFolder"),
				value: FOLDER_LIST_ITEM_ACTIONS.MOVE,
				disabled: readOnlyEnv.value || !hasPermissionToUpdateFolders.value
			},
			{
				label: i18n.baseText("generic.delete"),
				value: FOLDER_LIST_ITEM_ACTIONS.DELETE,
				disabled: readOnlyEnv.value || !hasPermissionToDeleteFolders.value
			}
		]);
		const folderCardActions = computed(() => folderActions.value.filter((action) => !action.onlyAvailableOn || action.onlyAvailableOn === "card"));
		const mainBreadcrumbsActions = computed(() => folderActions.value.filter((action) => !action.onlyAvailableOn || action.onlyAvailableOn === "mainBreadcrumbs"));
		const isShareable = computed(() => settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.Sharing]);
		const foldersEnabled = computed(() => {
			return settingsStore.isFoldersFeatureEnabled;
		});
		const mcpModuleActive = computed(() => settingsStore.isModuleActive("mcp"));
		const mcpEnabled = computed(() => {
			return mcpModuleActive.value && settingsStore.moduleSettings.mcp?.mcpAccessEnabled;
		});
		const canManageInstanceMcp = computed(() => hasPermission(["rbac"], { rbac: { scope: ["mcp:manage"] } }));
		const isWorkflowCardMcpToggleEnabled = computed(() => posthogStore.isVariantEnabled(WORKFLOW_CARD_MCP_TOGGLE_EXPERIMENT.name, WORKFLOW_CARD_MCP_TOGGLE_EXPERIMENT.variant));
		const showFolders = computed(() => {
			return foldersEnabled.value && !projectPages.isOverviewSubPage && !projectPages.isSharedSubPage;
		});
		const currentFolder = computed(() => {
			return currentFolderId.value ? foldersStore.breadcrumbsCache[currentFolderId.value] : null;
		});
		const currentFolderParent = computed(() => {
			return currentFolder.value?.parentFolder ? foldersStore.breadcrumbsCache[currentFolder.value.parentFolder] : null;
		});
		const showMainBreadcrumbs = computed(() => {
			return showFolders.value && (!currentFolderId.value || currentFolder.value !== null);
		});
		const isDragging = computed(() => {
			return foldersStore.draggedElement !== null;
		});
		const isDragNDropEnabled = computed(() => {
			return !readOnlyEnv.value && hasPermissionToUpdateFolders.value;
		});
		const listScrollContainer = computed(() => {
			return resourcesListLayoutRef.value?.getScrollContainer?.() ?? null;
		});
		useAutoScrollOnDrag({
			isActive: computed(() => isDragging.value && isDragNDropEnabled.value),
			container: listScrollContainer
		});
		const hasPermissionToCreateFolders = computed(() => {
			const project = currentProject.value ?? projectsStore.personalProject;
			if (!project) return false;
			return getResourcePermissions(project.scopes).folder.create === true;
		});
		const hasPermissionToUpdateFolders = computed(() => {
			const project = currentProject.value ?? projectsStore.personalProject;
			if (!project) return false;
			return getResourcePermissions(project.scopes).folder.update === true;
		});
		const hasPermissionToDeleteFolders = computed(() => {
			const project = currentProject.value ?? projectsStore.personalProject;
			if (!project) return false;
			return getResourcePermissions(project.scopes).folder.delete === true;
		});
		const hasPermissionToCreateWorkflows = computed(() => {
			if (!currentProject.value) return false;
			return getResourcePermissions(currentProject.value.scopes).workflow.create === true;
		});
		const hasPermissionToUpdateWorkflows = computed(() => {
			const project = currentProject.value ?? projectsStore.personalProject;
			if (!project) return false;
			return getResourcePermissions(project.scopes).workflow.update === true;
		});
		const currentProject = computed(() => projectsStore.currentProject);
		const currentBreadcrumbsProject = computed(() => currentProject.value ?? projectsStore.personalProject);
		const currentBreadcrumbsProjectName = computed(() => {
			const project = currentBreadcrumbsProject.value;
			if (!project) return void 0;
			return project.type === ProjectTypes.Personal ? i18n.baseText("projects.menu.personal") : project.name;
		});
		const projectRootBreadcrumbsActions = computed(() => {
			const project = currentBreadcrumbsProject.value;
			if (!project) return [];
			const actions = [{
				label: i18n.baseText("folders.actions.create"),
				value: FOLDER_LIST_ITEM_ACTIONS.CREATE,
				disabled: readOnlyEnv.value || !hasPermissionToCreateFolders.value
			}];
			if (project.type !== ProjectTypes.Personal) actions.push({
				label: favoritesStore.isFavorite(project.id, "project") ? i18n.baseText("favorites.remove") : i18n.baseText("favorites.add"),
				value: FOLDER_LIST_ITEM_ACTIONS.TOGGLE_FAVORITE,
				disabled: false
			});
			return actions;
		});
		const mcpAccessScope = computed(() => {
			if (currentFolderId.value) {
				if (!currentFolder.value) return null;
				return {
					type: "folder",
					id: currentFolder.value.id,
					name: currentFolder.value.name
				};
			}
			const project = currentBreadcrumbsProject.value;
			const name = currentBreadcrumbsProjectName.value;
			if (!project?.id || !name) return null;
			return {
				type: "project",
				id: project.id,
				name
			};
		});
		const showMcpAccessActions = computed(() => mcpModuleActive.value && mcpAccessScope.value !== null && !projectPages.isOverviewSubPage && !projectPages.isSharedSubPage && !readOnlyEnv.value && hasPermissionToUpdateWorkflows.value);
		const settingsLink = computed(() => router.resolve({ name: MCP_SETTINGS_VIEW }).href);
		const mcpAccessBreadcrumbsAction = computed(() => {
			if (!showMcpAccessActions.value || !mcpAccessScope.value) return null;
			return {
				label: i18n.baseText("resourceActions.mcpAccess.manage"),
				value: MCP_ACCESS_ACTIONS.MANAGE,
				disabled: false,
				children: [{
					label: i18n.baseText("resourceActions.mcpAccess.enable"),
					value: MCP_ACCESS_ACTIONS.ENABLE,
					disabled: false,
					tooltip: i18n.baseText("resourceActions.mcpAccess.enable.tooltip", { interpolate: { scopeName: mcpAccessScope.value.name } })
				}, {
					label: i18n.baseText("resourceActions.mcpAccess.disable"),
					value: MCP_ACCESS_ACTIONS.DISABLE,
					disabled: false,
					tooltip: i18n.baseText("resourceActions.mcpAccess.disable.tooltip", { interpolate: { scopeName: mcpAccessScope.value.name } })
				}]
			};
		});
		const breadcrumbsActions = computed(() => {
			const actions = currentFolder.value ? mainBreadcrumbsActions.value : projectRootBreadcrumbsActions.value;
			const mcpAction = mcpAccessBreadcrumbsAction.value;
			return mcpAction ? [...actions, mcpAction] : actions;
		});
		const personalProject = computed(() => {
			return projectsStore.personalProject;
		});
		const workflowListResources = computed(() => {
			return (workflowsAndFolders.value || []).map((resource) => {
				if (resource.resource === "folder") return {
					resourceType: "folder",
					id: resource.id,
					name: resource.name,
					createdAt: resource.createdAt.toString(),
					updatedAt: resource.updatedAt.toString(),
					homeProject: resource.homeProject,
					workflowCount: resource.workflowCount,
					subFolderCount: resource.subFolderCount,
					parentFolder: resource.parentFolder
				};
				else return {
					resourceType: "workflow",
					id: resource.id,
					name: resource.name,
					description: resource.description,
					active: resource.active ?? false,
					activeVersionId: resource.activeVersionId,
					isArchived: resource.isArchived,
					updatedAt: resource.updatedAt.toString(),
					createdAt: resource.createdAt.toString(),
					homeProject: resource.homeProject,
					scopes: resource.scopes,
					sharedWithProjects: resource.sharedWithProjects,
					readOnly: !getResourcePermissions(resource.scopes).workflow.update,
					tags: resource.tags,
					parentFolder: resource.parentFolder,
					settings: resource.settings,
					hasResolvableCredentials: resource.hasResolvableCredentials,
					publicationStatus: resource.publicationStatus
				};
			});
		});
		const statusFilterOptions = computed(() => [
			{
				label: i18n.baseText("workflows.filters.status.all"),
				value: StatusFilter.ALL
			},
			{
				label: i18n.baseText("workflows.filters.status.active"),
				value: StatusFilter.ACTIVE
			},
			{
				label: i18n.baseText("workflows.filters.status.deactivated"),
				value: StatusFilter.DEACTIVATED
			}
		]);
		const showReadyToRunWorkflowsCallout = computed(() => {
			const isEnabled = readyToRunWorkflowsStore.isFeatureEnabled;
			const isDismissed = readyToRunWorkflowsStore.isCalloutDismissed;
			return isEnabled && !isDismissed && !loading.value && !readOnlyEnv.value && (projectPages.isOverviewSubPage || hasPermissionToCreateFolders.value && hasPermissionToCreateWorkflows.value);
		});
		const isWontExecuteFilterActive = computed(() => typeAvailabilityPoliciesStore.isEnabled && filters.value.executionBlockedBy.length > 0);
		const showWontExecuteCallout = computed(() => isWontExecuteFilterActive.value && !loading.value && workflowsListStore.totalWorkflowCount > 0);
		const hasFilters = computed(() => {
			return !!(filters.value.search || filters.value.status !== StatusFilter.ALL || filters.value.showArchived || filters.value.tags.length || isWontExecuteFilterActive.value);
		});
		const showArchivedOnlyHint = computed(() => {
			return workflowsAndFolders.value.length === 0 && !hasFilters.value && !filters.value.showArchived && foldersStore.totalWorkflowCount > 0;
		});
		const isSelfHostedDeployment = computed(() => settingsStore.deploymentType === "default");
		const canUserRegisterCommunityPlus = computed(() => getResourcePermissions(usersStore.currentUser?.globalScopes).community.register);
		const showRegisteredCommunityCTA = computed(() => isSelfHostedDeployment.value && !foldersEnabled.value && canUserRegisterCommunityPlus.value);
		const showAIStarterCollectionCallout = computed(() => {
			return !loading.value && aiStarterTemplatesStore.isFeatureEnabled && !aiStarterTemplatesStore.calloutDismissed && !readOnlyEnv.value && (projectPages.isOverviewSubPage || hasPermissionToCreateFolders.value && hasPermissionToCreateWorkflows.value);
		});
		const showPersonalizedTemplates = computed(() => !loading.value && personalizedTemplatesStore.isFeatureEnabled());
		const shouldUseSimplifiedLayout = computed(() => {
			const simplifiedLayoutVisible = readyToRunStore.getSimplifiedLayoutVisibility(route);
			return !loading.value && simplifiedLayoutVisible;
		});
		const hasActiveCallouts = computed(() => {
			return showAIStarterCollectionCallout.value || showPersonalizedTemplates.value || showReadyToRunWorkflowsCallout.value;
		});
		/**
		* WATCHERS, STORE SUBSCRIPTIONS AND EVENT BUS HANDLERS
		*/
		const visibleWorkflowIds = computed(() => workflowsAndFolders.value.filter((r) => r.resource === "workflow" || r.resource === void 0).map((r) => r.id));
		watch([() => isSelfHealingEnabled(), visibleWorkflowIds], ([enabled, workflowIds]) => {
			if (enabled && workflowIds.length > 0) fetchWorkflowStatuses(workflowIds);
		}, { immediate: true });
		watch([() => route.params?.projectId, () => route.name], async () => {
			loading.value = true;
			emptinessResolved.value = false;
			if (deferChromeForOnboarding.value) initialize();
		});
		let isClearingSearchOnFolderChange = false;
		watch(() => route.params?.folderId, async (newVal) => {
			currentFolderId.value = newVal;
			filters.value.search = "";
			isClearingSearchOnFolderChange = true;
			try {
				await saveFiltersOnQueryString();
			} finally {
				isClearingSearchOnFolderChange = false;
			}
			await Promise.all([fetchWorkflows(), foldersStore.fetchTotalWorkflowsAndFoldersCount(route.params.projectId, currentFolderId.value ?? void 0)]);
		});
		sourceControlStore.$onAction(({ name, after }) => {
			if (name !== "pullWorkfolder") return;
			after(async () => await initialize());
		});
		/** The project header leaves the page when the package removed this project. */
		async function onPromotionApplied() {
			await initialize();
		}
		const refreshWorkflows = async () => {
			await Promise.all([fetchWorkflows(), foldersStore.fetchTotalWorkflowsAndFoldersCount(route.params.projectId, currentFolderId.value ?? void 0)]);
		};
		const onFolderCreated = async (payload) => {
			if (currentBreadcrumbsProject.value?.id !== payload.projectId) return;
			await refreshWorkflows();
		};
		const onFolderDeleted = async (payload) => {
			const folderInfo = foldersStore.getCachedFolder(payload.folderId);
			foldersStore.deleteFoldersFromCache([payload.folderId, folderInfo?.parentFolder ?? ""]);
			const nextFolderId = currentFolderId.value === payload.folderId ? folderInfo?.parentFolder ?? null : currentFolderId.value;
			await foldersStore.fetchTotalWorkflowsAndFoldersCount(route.params.projectId, nextFolderId ?? void 0);
			if (currentFolderId.value === payload.folderId) router.push({
				name: VIEWS.PROJECTS_FOLDERS,
				params: {
					projectId: route.params.projectId,
					folderId: folderInfo?.parentFolder ?? ""
				}
			});
			else await fetchWorkflows();
			telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_DELETED_FOLDER, {
				resource_type: "workflow",
				folder_id: payload.folderId,
				deleted_sub_folders: payload.folderCount,
				deleted_sub_workflows: payload.workflowCount
			});
		};
		const showInsights = computed(() => {
			return projectPages.isOverviewSubPage && insightsStore.isSummaryEnabled && (workflowListResources.value.length > 0 || !personalizedTemplatesV2Store.isFeatureEnabled() && !personalizedTemplatesV3Store.isFeatureEnabled());
		});
		const showTemplateRecommendationV2 = computed(() => {
			return personalizedTemplatesV2Store.isFeatureEnabled() && !loading.value;
		});
		const showTemplateRecommendationV3 = computed(() => {
			return personalizedTemplatesV3Store.isFeatureEnabled() && !loading.value;
		});
		/**
		* LIFE-CYCLE HOOKS
		*/
		onMounted(async () => {
			documentTitle.set(i18n.baseText("workflows.heading"));
			usersStore.showPersonalizationSurvey();
			if (deferChromeForOnboarding.value) initialize();
			workflowListEventBus.on("resource-moved", fetchWorkflows);
			workflowListEventBus.on("workflow-duplicated", fetchWorkflows);
			workflowListEventBus.on("folder-deleted", onFolderDeleted);
			workflowListEventBus.on("folder-moved", moveFolder);
			workflowListEventBus.on("folder-transferred", onFolderTransferred);
			workflowListEventBus.on("workflow-moved", onWorkflowMoved);
			workflowListEventBus.on("workflow-transferred", onWorkflowTransferred);
			foldersEventBus.on("folder-created", onFolderCreated);
			promotionEventBus.on("applied", onPromotionApplied);
		});
		onBeforeUnmount(() => {
			promotionEventBus.off("applied", onPromotionApplied);
			workflowListEventBus.off("resource-moved", fetchWorkflows);
			workflowListEventBus.off("workflow-duplicated", fetchWorkflows);
			workflowListEventBus.off("folder-deleted", onFolderDeleted);
			workflowListEventBus.off("folder-moved", moveFolder);
			workflowListEventBus.off("folder-transferred", onFolderTransferred);
			workflowListEventBus.off("workflow-moved", onWorkflowMoved);
			workflowListEventBus.off("workflow-transferred", onWorkflowTransferred);
			foldersEventBus.off("folder-created", onFolderCreated);
		});
		/**
		* METHODS
		*/
		const isInitializing = ref(false);
		let initializeQueued = false;
		const fetchEmptyStateData = async () => {
			const variablesEnabled = settingsStore.isEnterpriseFeatureEnabled[EnterpriseEditionFeature.Variables];
			const dataTablesEnabled = settingsStore.isDataTableFeatureEnabled;
			try {
				await Promise.all([
					credentialsStore.fetchAllCredentials(),
					variablesEnabled ? environmentsStore.fetchAllVariables() : Promise.resolve(),
					dataTablesEnabled ? dataTableStore.fetchDataTables("", 1, 1) : Promise.resolve(),
					settingsStore.isAgentsEnabled ? agentListStore.fetchTotalCount() : Promise.resolve()
				]);
			} catch (error) {
				toast.showError(error, i18n.baseText("workflows.list.error.fetching.emptyStateData"));
			}
		};
		const initialize = async () => {
			if (isInitializing.value) {
				initializeQueued = true;
				return;
			}
			isInitializing.value = true;
			try {
				loading.value = true;
				await setFiltersFromQueryString();
				currentFolderId.value = route.params.folderId;
				const emptinessUnknown = projectPages.isOverviewSubPage && !hasKnownInstanceContent.value;
				await Promise.all([
					fetchWorkflows(),
					workflowsListStore.fetchActiveWorkflows(),
					usageStore.getLicenseInfo(),
					foldersStore.fetchTotalWorkflowsAndFoldersCount(route.params.projectId, currentFolderId.value ?? void 0),
					...emptinessUnknown ? [fetchEmptyStateData()] : []
				]);
				if (!emptinessUnknown && foldersStore.totalWorkflowCount === 0 && projectPages.isOverviewSubPage) {
					loading.value = true;
					await fetchEmptyStateData();
				}
				breadcrumbsLoading.value = false;
			} finally {
				loading.value = false;
				isInitializing.value = false;
				emptinessResolved.value = true;
				if (initializeQueued) {
					initializeQueued = false;
					initialize();
				}
			}
		};
		/**
		* Fetches:
		* - Current workflows and folders page
		* - Total count of workflows and folders in the current project
		* - Path to the current folder (if not cached)
		*/
		const fetchWorkflows = async () => {
			const isCurrent = nextFetch();
			const delayedLoading = (0, import_debounce.default)(() => {
				loading.value = true;
			}, 300);
			const routeProjectId = route.params?.projectId;
			const homeProjectFilter = filters.value.homeProject || void 0;
			const parentFolder = route.params?.folderId || void 0;
			const tags = filters.value.tags.length ? filters.value.tags.map((tagId) => tagsStore.tagsById[tagId]?.name) : [];
			const activeFilter = filters.value.status === StatusFilter.ALL ? void 0 : filters.value.status === StatusFilter.ACTIVE;
			const archivedFilter = filters.value.showArchived ? void 0 : false;
			const executionBlockedBy = isWontExecuteFilterActive.value ? filters.value.executionBlockedBy : void 0;
			const fetchFolders = showFolders.value && !tags.length && activeFilter === void 0 && !executionBlockedBy;
			try {
				const fetchedResources = await workflowsListStore.fetchWorkflowsPage(routeProjectId ?? homeProjectFilter, currentPage.value, pageSize.value, currentSort.value, {
					query: filters.value.search || void 0,
					active: activeFilter,
					isArchived: archivedFilter,
					tags: tags.length ? tags : void 0,
					executionBlockedBy,
					parentFolderId: getParentFolderId(parentFolder)
				}, fetchFolders, projectPages.isSharedSubPage);
				if (!isCurrent()) return [];
				foldersStore.cacheFolders(fetchedResources.filter((resource) => resource.resource === "folder").map((r) => ({
					id: r.id,
					name: r.name,
					parentFolder: r.parentFolder?.id
				})));
				const isCurrentFolderCached = foldersStore.breadcrumbsCache[parentFolder ?? ""] !== void 0;
				if (parentFolder && !isCurrentFolderCached && routeProjectId) {
					breadcrumbsLoading.value = true;
					await foldersStore.getFolderPath(routeProjectId, parentFolder);
					breadcrumbsLoading.value = false;
				}
				workflowsAndFolders.value = fetchedResources;
				const workflowIds = fetchedResources.filter((r) => r.resource === "workflow" || r.resource === void 0).map((r) => r.id);
				if (workflowIds.length > 0) fetchDependencyCounts(workflowIds, "workflow");
				showCardsBadge.value = projectPages.isOverviewSubPage || projectPages.isSharedSubPage || filters.value.search !== "" || filters.value.tags.length > 0 || isWontExecuteFilterActive.value;
				return fetchedResources;
			} catch (error) {
				if (!isCurrent()) return [];
				toast.showError(error, i18n.baseText("workflows.list.error.fetching"));
				router.push({
					name: VIEWS.PROJECTS_FOLDERS,
					params: { projectId: routeProjectId }
				});
				return [];
			} finally {
				delayedLoading.cancel();
				if (isCurrent()) {
					loading.value = false;
					if (breadcrumbsLoading.value) breadcrumbsLoading.value = false;
				}
			}
		};
		/**
		* Get parent folder id for filtering requests
		*/
		const getParentFolderId = (routeId) => {
			if (routeId !== null && routeId !== void 0) return routeId;
			if (projectPages.isOverviewSubPage || projectPages.isSharedSubPage || filters?.value.search) return;
			if (filters.value.tags.length > 0 || isWontExecuteFilterActive.value) return;
			return "0";
		};
		const onFiltersUpdated = async () => {
			currentPage.value = 1;
			saveFiltersOnQueryString();
			if (!loading.value) await callDebounced(fetchWorkflows, {
				debounceTime: FILTERS_DEBOUNCE_TIME,
				trailing: true
			});
		};
		const onSearchUpdated = async (search) => {
			currentPage.value = 1;
			saveFiltersOnQueryString();
			if (search) await callDebounced(fetchWorkflows, {
				debounceTime: SEARCH_DEBOUNCE_TIME,
				trailing: true
			});
			else await fetchWorkflows();
		};
		const setPaginationAndSort = async (payload) => {
			if (payload.page) currentPage.value = payload.page;
			if (payload.pageSize) pageSize.value = payload.pageSize;
			if (payload.sort) currentSort.value = WORKFLOWS_SORT_MAP[payload.sort] ?? "updatedAt:desc";
			if (!loading.value) await callDebounced(fetchWorkflows, {
				debounceTime: FILTERS_DEBOUNCE_TIME,
				trailing: true
			});
		};
		const onClickTag = async (tagId) => {
			if (!filters.value.tags.includes(tagId)) {
				filters.value.tags.push(tagId);
				currentPage.value = 1;
				saveFiltersOnQueryString();
				await fetchWorkflows();
			}
		};
		const saveFiltersOnQueryString = async () => {
			const currentQuery = { ...route.query };
			if (filters.value.search) currentQuery.search = filters.value.search;
			else delete currentQuery.search;
			if (filters.value.status !== StatusFilter.ALL) currentQuery.status = (filters.value.status === StatusFilter.ACTIVE).toString();
			else delete currentQuery.status;
			if (filters.value.showArchived) currentQuery.showArchived = "true";
			else delete currentQuery.showArchived;
			if (filters.value.tags.length) currentQuery.tags = filters.value.tags.join(",");
			else delete currentQuery.tags;
			if (filters.value.executionBlockedBy.length) currentQuery.executionBlockedBy = filters.value.executionBlockedBy.join(",");
			else delete currentQuery.executionBlockedBy;
			if (filters.value.homeProject) currentQuery.homeProject = filters.value.homeProject;
			else delete currentQuery.homeProject;
			await router.replace({ query: Object.keys(currentQuery).length ? currentQuery : void 0 });
		};
		const setFiltersFromQueryString = async () => {
			const { fullPath } = route;
			const newQuery = { ...route.query };
			const { tags, status, search, homeProject, sort, showArchived, executionBlockedBy } = route.query ?? {};
			const isValidString = (value) => typeof value === "string" && value.trim().length > 0;
			if (isValidString(homeProject)) {
				await projectsStore.getAvailableProjects();
				if (isValidProjectId(homeProject)) {
					newQuery.homeProject = homeProject;
					filters.value.homeProject = homeProject;
				} else delete newQuery.homeProject;
			} else delete newQuery.homeProject;
			if (isValidString(search) && !isClearingSearchOnFolderChange) {
				newQuery.search = search;
				filters.value.search = search;
			} else delete newQuery.search;
			if (isValidString(tags)) {
				await tagsStore.fetchAll();
				const validTags = tags.split(",").filter((tag) => tagsStore.allTags.map((t) => t.id).includes(tag));
				if (validTags.length) {
					newQuery.tags = validTags.join(",");
					filters.value.tags = validTags;
				} else delete newQuery.tags;
			} else delete newQuery.tags;
			const validCauses = typeAvailabilityPoliciesStore.isEnabled && isValidString(executionBlockedBy) ? parseExecutionBlockCauses(executionBlockedBy.split(",")) : [];
			if (validCauses.length) newQuery.executionBlockedBy = validCauses.join(",");
			else delete newQuery.executionBlockedBy;
			filters.value.executionBlockedBy = validCauses;
			if (isValidString(status)) {
				newQuery.status = status;
				filters.value.status = status === "true" ? StatusFilter.ACTIVE : StatusFilter.DEACTIVATED;
			} else delete newQuery.status;
			if (isValidString(sort)) {
				const newSort = WORKFLOWS_SORT_MAP[sort] ?? "updatedAt:desc";
				newQuery.sort = sort;
				currentSort.value = newSort;
			} else delete newQuery.sort;
			if (isValidString(showArchived)) {
				newQuery.showArchived = showArchived;
				filters.value.showArchived = showArchived === "true";
			} else {
				delete newQuery.showArchived;
				filters.value.showArchived = false;
			}
			if (route.fullPath !== fullPath) return;
			if (!(0, import_isEqual.default)(newQuery, route.query)) router.replace({ query: newQuery });
		};
		const addWorkflow = () => {
			uiStore.nodeViewInitialized = false;
			router.push({
				name: VIEWS.NEW_WORKFLOW,
				query: {
					projectId: route.params?.projectId,
					parentFolderId: route.params?.folderId
				}
			});
			telemetry.track("User clicked add workflow button", { source: "Workflows list" });
			trackEmptyCardClick("blank");
		};
		const trackEmptyCardClick = (option) => {
			telemetry.track("User clicked empty page option", { option });
		};
		function isValidProjectId(projectId) {
			return projectsStore.availableProjects.some((project) => project.id === projectId);
		}
		const createAIStarterWorkflows = async (source) => {
			try {
				const projectId = projectPages.isOverviewSubPage ? personalProject.value?.id : route.params.projectId;
				if (typeof projectId !== "string") {
					toast.showError(/* @__PURE__ */ new Error(), i18n.baseText("workflows.ai.starter.collection.error"));
					return;
				}
				const newFolder = await aiStarterTemplatesStore.createStarterWorkflows(projectId, currentFolderId.value ?? void 0);
				if (projectPages.isOverviewSubPage) await router.push({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId,
						folderId: newFolder.id
					}
				});
				else workflowsAndFolders.value.unshift({
					id: newFolder.id,
					name: newFolder.name,
					resource: "folder",
					createdAt: newFolder.createdAt,
					updatedAt: newFolder.updatedAt,
					subFolderCount: 0,
					workflowCount: 3,
					parentFolder: newFolder.parentFolder
				});
				aiStarterTemplatesStore.trackUserCreatedStarterCollection(source);
			} catch (error) {
				toast.showError(error, i18n.baseText("workflows.ai.starter.collection.error"));
				return;
			}
		};
		const handleCreateReadyToRunWorkflows = async (source) => {
			try {
				const projectId = projectPages.isOverviewSubPage ? personalProject.value?.id : route.params.projectId;
				if (typeof projectId !== "string") {
					toast.showError(/* @__PURE__ */ new Error(), i18n.baseText("workflows.readyToRunWorkflows.error"));
					return;
				}
				const newFolder = await readyToRunWorkflowsStore.createWorkflows(projectId, currentFolderId.value ?? void 0);
				readyToRunWorkflowsStore.trackCreateWorkflows(source);
				if (projectPages.isOverviewSubPage) await router.push({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId,
						folderId: newFolder.id
					}
				});
				else workflowsAndFolders.value.unshift({
					id: newFolder.id,
					name: newFolder.name,
					resource: "folder",
					createdAt: newFolder.createdAt,
					updatedAt: newFolder.updatedAt,
					subFolderCount: 0,
					workflowCount: 4,
					parentFolder: newFolder.parentFolder
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("workflows.readyToRunWorkflows.error"));
				return;
			}
		};
		const dismissStarterCollectionCallout = () => {
			aiStarterTemplatesStore.dismissCallout();
			aiStarterTemplatesStore.trackUserDismissedCallout();
		};
		const onShowArchived = async () => {
			filters.value.showArchived = true;
			await onFiltersUpdated();
		};
		const onClearWontExecuteFilter = async () => {
			filters.value.executionBlockedBy = [];
			telemetry.track(TELEMETRY_EVENT.TYPE_AVAILABILITY_POLICIES.USER_CHANGED_WILL_NOT_EXECUTE_FILTER, { selected_causes: [] });
			await onFiltersUpdated();
		};
		const handleDismissReadyToRunCallout = () => {
			readyToRunWorkflowsStore.dismissCallout();
			readyToRunWorkflowsStore.trackDismissCallout();
		};
		const onWorkflowActiveToggle = async (data) => {
			const workflow = workflowsAndFolders.value.find((w) => w.id === data.id);
			if (!workflow) return;
			workflow.active = data.active;
			workflow.activeVersionId = data.active ? workflow.versionId : null;
			workflow.publicationStatus = void 0;
			try {
				const updatedWorkflow = await workflowsListStore.fetchWorkflow(data.id);
				if (updatedWorkflow.settings) workflow.settings = updatedWorkflow.settings;
			} catch (error) {
				toast.showError(error, i18n.baseText("workflows.list.error.fetching.one"));
			}
		};
		const onWorkflowUnpublished = async (data) => {
			const workflow = workflowsAndFolders.value.find((w) => w.id === data.id);
			if (!workflow) return;
			workflow.activeVersionId = null;
			workflow.publicationStatus = void 0;
		};
		const onWorkflowPublished = async (data) => {
			const workflow = workflowsAndFolders.value.find((w) => w.id === data.id);
			if (!workflow) return;
			const updated = await workflowsListStore.fetchWorkflow(data.id).catch(() => null);
			if (!updated) return;
			workflow.activeVersionId = updated.activeVersionId ?? null;
		};
		const getFolderListItem = (folderId) => {
			return workflowsAndFolders.value.find((resource) => resource.resource === "folder" && resource.id === folderId);
		};
		const getFolderContent = async (folderId) => {
			const folderListItem = getFolderListItem(folderId);
			if (folderListItem) return {
				workflowCount: folderListItem.workflowCount,
				subFolderCount: folderListItem.subFolderCount
			};
			try {
				const content = await foldersStore.fetchFolderContent(currentProject.value?.id ?? "", folderId);
				return {
					workflowCount: content.totalWorkflows,
					subFolderCount: content.totalSubFolders
				};
			} catch (error) {
				toast.showMessage({
					title: i18n.baseText("folders.delete.error.message"),
					message: i18n.baseText("folders.not.found.message"),
					type: "error"
				});
				return {
					workflowCount: 0,
					subFolderCount: 0
				};
			}
		};
		const onFolderCardDrop = async (event) => {
			const { draggedResource, dropTarget } = folderHelpers.handleDrop(event);
			if (!draggedResource || !dropTarget) return;
			await moveResourceOnDrop(draggedResource, dropTarget);
		};
		const onBreadCrumbsItemDrop = async (item) => {
			if (!foldersStore.draggedElement) return;
			await moveResourceOnDrop({
				id: foldersStore.draggedElement.id,
				type: foldersStore.draggedElement.type,
				name: foldersStore.draggedElement.name
			}, {
				id: item.id,
				type: "folder",
				name: item.label
			});
			folderHelpers.onDragEnd();
		};
		const moveFolderToProjectRoot = async (id, name) => {
			if (!foldersStore.draggedElement) return;
			await moveResourceOnDrop({
				id: foldersStore.draggedElement.id,
				type: foldersStore.draggedElement.type,
				name: foldersStore.draggedElement.name
			}, {
				id,
				type: "project",
				name
			});
			folderHelpers.onDragEnd();
		};
		/**
		* Perform resource move on drop, also handles toast messages and updating the UI
		* @param draggedResource
		* @param dropTarget
		*/
		const moveResourceOnDrop = async (draggedResource, dropTarget) => {
			if (draggedResource.type === "folder") {
				await moveFolder({
					folder: {
						id: draggedResource.id,
						name: draggedResource.name
					},
					newParent: {
						id: dropTarget.id,
						name: dropTarget.name,
						type: dropTarget.type
					},
					options: {
						skipFetch: true,
						skipNavigation: true
					}
				});
				workflowsAndFolders.value = workflowsAndFolders.value.filter((folder) => folder.id !== draggedResource.id);
				const targetFolder = getFolderListItem(dropTarget.id);
				if (targetFolder) targetFolder.subFolderCount += 1;
			} else if (draggedResource.type === "workflow") {
				await onWorkflowMoved({
					workflow: {
						id: draggedResource.id,
						name: draggedResource.name,
						oldParentId: currentFolderId.value ?? ""
					},
					newParent: {
						id: dropTarget.id,
						name: dropTarget.name,
						type: dropTarget.type
					},
					options: { skipFetch: true }
				});
				workflowsAndFolders.value = workflowsAndFolders.value.filter((workflow) => workflow.id !== draggedResource.id);
				const targetFolder = getFolderListItem(dropTarget.id);
				if (targetFolder) targetFolder.workflowCount += 1;
			}
		};
		const onBreadcrumbItemClick = (item) => {
			if (item.href) {
				loading.value = true;
				router.push(item.href).then(() => {
					currentFolderId.value = item.id;
					loading.value = false;
				}).catch((error) => {
					toast.showError(error, i18n.baseText("folders.open.error.title"));
				});
			}
		};
		const onBreadCrumbsAction = async (action) => {
			switch (action) {
				case MCP_ACCESS_ACTIONS.ENABLE:
					await toggleMcpAccess(true);
					break;
				case MCP_ACCESS_ACTIONS.DISABLE:
					await toggleMcpAccess(false);
					break;
				case FOLDER_LIST_ITEM_ACTIONS.CREATE:
					if (!currentBreadcrumbsProject.value) return;
					const currentParent = currentFolder.value?.name || currentBreadcrumbsProjectName.value;
					if (!currentParent) return;
					await createFolder({
						id: route.params.folderId ?? "-1",
						name: currentParent,
						type: currentFolder.value ? "folder" : "project"
					});
					break;
				case FOLDER_LIST_ITEM_ACTIONS.CREATE_WORKFLOW:
					addWorkflow();
					break;
				case FOLDER_LIST_ITEM_ACTIONS.DELETE:
					if (!route.params.folderId) return;
					const content = await getFolderContent(route.params.folderId);
					await deleteFolder(route.params.folderId, content.workflowCount, content.subFolderCount);
					break;
				case FOLDER_LIST_ITEM_ACTIONS.TOGGLE_FAVORITE:
					if (currentFolder.value) await favoritesStore.toggleFavorite(currentFolder.value.id, "folder");
					else if (currentBreadcrumbsProject.value) await favoritesStore.toggleFavorite(currentBreadcrumbsProject.value.id, "project");
					break;
				case FOLDER_LIST_ITEM_ACTIONS.RENAME:
					onNameToggle();
					break;
				case FOLDER_LIST_ITEM_ACTIONS.MOVE:
					if (!currentFolder.value) return;
					uiStore.openMoveToFolderModal("folder", {
						id: currentFolder.value?.id,
						name: currentFolder.value?.name,
						parentFolderId: currentFolder.value?.parentFolder
					}, workflowListEventBus);
			}
		};
		function getMcpAccessTarget(scope = mcpAccessScope.value) {
			if (!scope) return null;
			return scope.type === "folder" ? { folderId: scope.id } : { projectId: scope.id };
		}
		function openSettingsFromToast(event) {
			if (!(event?.target instanceof HTMLAnchorElement)) return;
			event.preventDefault();
			router.push(settingsLink.value);
		}
		function getMCPAccessUpdatedSummary(enabled, count, scopeName) {
			return enabled ? i18n.baseText("resourceActions.mcpAccess.summary.updated.enabled", {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					scopeName
				}
			}) : i18n.baseText("resourceActions.mcpAccess.summary.updated.disabled", {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					scopeName
				}
			});
		}
		function getMCPAccessUnchangedSummary(enabled, count, scopeName) {
			return enabled ? i18n.baseText("resourceActions.mcpAccess.summary.unchanged.enabled", {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					scopeName
				}
			}) : i18n.baseText("resourceActions.mcpAccess.summary.unchanged.disabled", {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					scopeName
				}
			});
		}
		function getMCPAccessSkippedSummary(count, scopeName) {
			return i18n.baseText("resourceActions.mcpAccess.summary.skipped", {
				adjustToNumber: count,
				interpolate: {
					count: String(count),
					scopeName
				}
			});
		}
		function getMCPAccessOutcomeMessage(enabled, response, scopeName) {
			const summaries = [];
			if (response.updatedCount > 0) summaries.push(getMCPAccessUpdatedSummary(enabled, response.updatedCount, scopeName));
			if (response.unchangedCount > 0) summaries.push(getMCPAccessUnchangedSummary(enabled, response.unchangedCount, scopeName));
			if (response.skippedCount > 0) summaries.push(getMCPAccessSkippedSummary(response.skippedCount, scopeName));
			if (summaries.length === 0) return i18n.baseText("resourceActions.mcpAccess.noWorkflows.message", { interpolate: {
				link: settingsLink.value,
				scopeName
			} });
			return i18n.baseText("resourceActions.mcpAccess.outcome.message", { interpolate: {
				link: settingsLink.value,
				summary: `${summaries.join(". ")}.`
			} });
		}
		function showMCPAccessOutcomeToast(enabled, response, scopeName) {
			const hasUpdated = response.updatedCount > 0;
			const hasSkipped = response.skippedCount > 0;
			const hasUnchanged = response.unchangedCount > 0;
			let title = i18n.baseText("resourceActions.mcpAccess.noWorkflows.title");
			let type = "info";
			if (hasSkipped) {
				title = i18n.baseText("resourceActions.mcpAccess.partial.title");
				type = "warning";
			} else if (hasUpdated) {
				title = enabled ? i18n.baseText("resourceActions.mcpAccess.success.enabled.title") : i18n.baseText("resourceActions.mcpAccess.success.disabled.title");
				type = "success";
			} else if (hasUnchanged) title = i18n.baseText("resourceActions.mcpAccess.noChanges.title");
			toast.showToast({
				title,
				message: getMCPAccessOutcomeMessage(enabled, response, scopeName),
				onClick: openSettingsFromToast,
				type
			});
		}
		function showMCPAccessErrorToast(enabled, scopeName) {
			const title = enabled ? i18n.baseText("resourceActions.mcpAccess.error.enabled.title") : i18n.baseText("resourceActions.mcpAccess.error.disabled.title");
			const message = enabled ? i18n.baseText("resourceActions.mcpAccess.error.enabled.message", { interpolate: {
				link: settingsLink.value,
				scopeName
			} }) : i18n.baseText("resourceActions.mcpAccess.error.disabled.message", { interpolate: {
				link: settingsLink.value,
				scopeName
			} });
			toast.showToast({
				title,
				message,
				onClick: openSettingsFromToast,
				type: "error",
				duration: 0
			});
		}
		function showMCPAccessDisabledToast() {
			toast.showToast({
				title: i18n.baseText("resourceActions.mcpAccess.disabled.title"),
				message: i18n.baseText("resourceActions.mcpAccess.disabled.message", { interpolate: { link: settingsLink.value } }),
				onClick: openSettingsFromToast,
				type: "warning"
			});
		}
		async function toggleMcpAccess(enabled, scope = mcpAccessScope.value) {
			if (!mcpEnabled.value) {
				showMCPAccessDisabledToast();
				return;
			}
			if (!scope) return;
			const target = getMcpAccessTarget(scope);
			if (!target) return;
			try {
				const response = await mcpStore.toggleWorkflowsMcpAccess(target, enabled);
				await fetchWorkflows();
				if (response.failedCount > 0) {
					showMCPAccessErrorToast(enabled, scope.name);
					return;
				}
				showMCPAccessOutcomeToast(enabled, response, scope.name);
			} catch {
				showMCPAccessErrorToast(enabled, scope.name);
			}
		}
		const onFolderCardAction = async (payload) => {
			const clickedFolder = foldersStore.getCachedFolder(payload.folderId);
			if (!clickedFolder) return;
			switch (payload.action) {
				case MCP_ACCESS_ACTIONS.ENABLE:
					await toggleMcpAccess(true, {
						type: "folder",
						id: clickedFolder.id,
						name: clickedFolder.name
					});
					break;
				case MCP_ACCESS_ACTIONS.DISABLE:
					await toggleMcpAccess(false, {
						type: "folder",
						id: clickedFolder.id,
						name: clickedFolder.name
					});
					break;
				case FOLDER_LIST_ITEM_ACTIONS.CREATE:
					await createFolder({
						id: clickedFolder.id,
						name: clickedFolder.name,
						type: "folder"
					}, { openAfterCreate: true });
					break;
				case FOLDER_LIST_ITEM_ACTIONS.CREATE_WORKFLOW:
					currentFolderId.value = clickedFolder.id;
					router.push({
						name: VIEWS.NEW_WORKFLOW,
						query: {
							projectId: route.params?.projectId,
							parentFolderId: clickedFolder.id
						}
					});
					break;
				case FOLDER_LIST_ITEM_ACTIONS.DELETE: {
					const content = await getFolderContent(clickedFolder.id);
					await deleteFolder(clickedFolder.id, content.workflowCount, content.subFolderCount);
					break;
				}
				case FOLDER_LIST_ITEM_ACTIONS.RENAME:
					await renameFolder(clickedFolder.id);
					break;
				case FOLDER_LIST_ITEM_ACTIONS.MOVE: uiStore.openMoveToFolderModal("folder", {
					id: clickedFolder.id,
					name: clickedFolder.name,
					parentFolderId: clickedFolder.parentFolder
				}, workflowListEventBus);
			}
		};
		const createFolder = async (parent, options = { openAfterCreate: false }) => {
			const projectId = currentBreadcrumbsProject.value?.id;
			if (!projectId) return;
			uiStore.openCreateFolderModal(parent.name, async (folderName) => {
				try {
					const newFolder = await foldersStore.createFolder(folderName, projectId, parent.type === "folder" ? parent.id : void 0);
					const newFolderURL = router.resolve({
						name: VIEWS.PROJECTS_FOLDERS,
						params: {
							projectId,
							folderId: newFolder.id
						}
					}).href;
					toast.showToast({
						title: i18n.baseText("folders.add.success.title"),
						message: i18n.baseText("folders.add.success.message", { interpolate: {
							link: newFolderURL,
							folderName: newFolder.name
						} }),
						onClick: (event) => {
							if (event?.target instanceof HTMLAnchorElement) {
								event.preventDefault();
								router.push(newFolderURL);
							}
						},
						type: "success"
					});
					telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_CREATED_FOLDER, {
						resource_type: "workflow",
						folder_id: newFolder.id
					});
					if (options.openAfterCreate) await router.push({
						name: VIEWS.PROJECTS_FOLDERS,
						params: {
							projectId,
							folderId: parent.id
						}
					});
					else if (!workflowsAndFolders.value.length) {
						workflowsAndFolders.value = [{
							id: newFolder.id,
							name: newFolder.name,
							resource: "folder",
							createdAt: newFolder.createdAt,
							updatedAt: newFolder.updatedAt,
							homeProject: currentBreadcrumbsProject.value,
							workflowCount: 0,
							subFolderCount: 0
						}];
						foldersStore.cacheFolders([{
							id: newFolder.id,
							name: newFolder.name,
							parentFolder: currentFolder.value?.id
						}]);
					} else await fetchWorkflows();
				} catch (error) {
					toast.showError(error, i18n.baseText("folders.create.error.title"));
				}
			});
		};
		const renameFolder = async (folderId) => {
			const folder = foldersStore.getCachedFolder(folderId);
			if (!folder || !currentProject.value) return;
			const promptResponse = await message.prompt(i18n.baseText("folders.rename.message", { interpolate: { folderName: folder.name } }), {
				confirmButtonText: i18n.baseText("generic.rename"),
				cancelButtonText: i18n.baseText("generic.cancel"),
				inputValue: folder.name,
				customClass: "rename-folder-modal",
				inputValidator: folderHelpers.validateFolderName
			});
			if (promptResponse.action === "confirm") {
				const newFolderName = promptResponse.value;
				try {
					await foldersStore.renameFolder(currentProject.value?.id, folderId, newFolderName);
					foldersStore.breadcrumbsCache[folderId].name = newFolderName;
					toast.showMessage({
						title: i18n.baseText("folders.rename.success.message", { interpolate: { folderName: newFolderName } }),
						type: "success"
					});
					await fetchWorkflows();
					telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_RENAMED_FOLDER, {
						resource_type: "workflow",
						folder_id: folderId
					});
				} catch (error) {
					toast.showError(error, i18n.baseText("folders.rename.error.title"));
				}
			}
		};
		const createFolderInCurrent = async () => {
			if (showRegisteredCommunityCTA.value) {
				uiStore.openModalWithData({
					name: COMMUNITY_PLUS_ENROLLMENT_MODAL,
					data: { customHeading: i18n.baseText("folders.registeredCommunity.cta.heading") }
				});
				return;
			}
			if (!currentBreadcrumbsProject.value) return;
			const currentParent = currentFolder.value?.name || currentBreadcrumbsProjectName.value;
			if (!currentParent) return;
			await createFolder({
				id: route.params.folderId ?? "-1",
				name: currentParent,
				type: currentFolder.value ? "folder" : "project"
			});
		};
		const deleteFolder = async (folderId, workflowCount, subFolderCount) => {
			if (subFolderCount || workflowCount) uiStore.openDeleteFolderModal(folderId, workflowListEventBus, {
				workflowCount,
				subFolderCount
			});
			else {
				await foldersStore.deleteFolder(route.params.projectId, folderId);
				toast.showMessage({
					title: i18n.baseText("folders.delete.success.message"),
					type: "success"
				});
				await onFolderDeleted({
					folderId,
					workflowCount,
					folderCount: subFolderCount
				});
			}
		};
		const moveFolder = async (payload) => {
			if (!route.params.projectId) return;
			loading.value = true;
			try {
				if (!payload.options?.skipApiCall) await foldersStore.moveFolder(route.params.projectId, payload.folder.id, payload.newParent.type === "folder" ? payload.newParent.id : "0");
				const isCurrentFolder = currentFolderId.value === payload.folder.id;
				const newFolderURL = router.resolve({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId: route.params.projectId,
						folderId: payload.newParent.type === "folder" ? payload.newParent.id : void 0
					}
				}).href;
				if (isCurrentFolder && !payload.options?.skipNavigation) {
					router.push(newFolderURL);
					toast.showMessage({
						title: i18n.baseText("folders.move.success.title"),
						message: i18n.baseText("folders.move.success.messageNoAccess", { interpolate: {
							folderName: payload.folder.name,
							newFolderName: payload.newParent.name
						} }),
						type: "success"
					});
				} else {
					toast.showToast({
						title: i18n.baseText("folders.move.success.title"),
						message: i18n.baseText("folders.move.success.message", { interpolate: {
							folderName: payload.folder.name,
							newFolderName: payload.newParent.name
						} }),
						onClick: (event) => {
							if (event?.target instanceof HTMLAnchorElement) {
								event.preventDefault();
								router.push(newFolderURL);
							}
						},
						type: "success"
					});
					if (!payload.options?.skipFetch) await fetchWorkflows();
				}
			} catch (error) {
				toast.showError(error, i18n.baseText("folders.move.error.title"));
			} finally {
				loading.value = false;
			}
		};
		const onFolderTransferred = async (payload) => {
			loading.value = true;
			try {
				const isCurrentFolder = currentFolderId.value === payload.source.folder.id;
				const newFolderURL = router.resolve({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId: payload.destination.canAccess ? payload.destination.projectId : payload.source.projectId,
						folderId: payload.destination.canAccess ? payload.source.folder.id : void 0
					}
				}).href;
				if (isCurrentFolder) {
					if (payload.destination.canAccess) router.push(newFolderURL);
					else router.push({
						name: VIEWS.PROJECTS_WORKFLOWS,
						params: { projectId: payload.source.projectId }
					});
				} else {
					await refreshWorkflows();
					if (payload.destination.canAccess) toast.showToast({
						title: i18n.baseText("folders.move.success.title"),
						message: i18n.baseText("folders.move.success.message", { interpolate: {
							folderName: payload.source.folder.name,
							newFolderName: payload.destination.parentFolder.name
						} }),
						onClick: (event) => {
							if (event?.target instanceof HTMLAnchorElement) {
								event.preventDefault();
								router.push(newFolderURL);
							}
						},
						type: "success"
					});
					else toast.showToast({
						title: i18n.baseText("folders.move.success.title"),
						message: i18n.baseText("folders.move.success.messageNoAccess", { interpolate: {
							folderName: payload.source.folder.name,
							newFolderName: payload.destination.parentFolder.name
						} }),
						type: "success"
					});
				}
			} catch (error) {
				toast.showError(error, i18n.baseText("folders.move.error.title"));
			} finally {
				loading.value = false;
			}
		};
		const moveWorkflowToFolder = async (payload) => {
			if (showRegisteredCommunityCTA.value) {
				uiStore.openModalWithData({
					name: COMMUNITY_PLUS_ENROLLMENT_MODAL,
					data: { customHeading: i18n.baseText("folders.registeredCommunity.cta.heading") }
				});
				return;
			}
			uiStore.openMoveToFolderModal("workflow", {
				id: payload.id,
				name: payload.name,
				parentFolderId: payload.parentFolderId,
				sharedWithProjects: payload.sharedWithProjects,
				homeProjectId: payload.homeProjectId
			}, workflowListEventBus);
		};
		const onWorkflowTransferred = async (payload) => {
			loading.value = true;
			try {
				await refreshWorkflows();
				if (payload.destination.canAccess) toast.showToast({
					title: i18n.baseText("folders.move.workflow.success.title"),
					message: i18n.baseText("folders.move.workflow.success.message", { interpolate: {
						workflowName: payload.source.workflow.name,
						newFolderName: payload.destination.parentFolder.name
					} }),
					onClick: (event) => {
						if (event?.target instanceof HTMLAnchorElement) {
							event.preventDefault();
							router.push({
								name: VIEWS.PROJECTS_FOLDERS,
								params: {
									projectId: payload.destination.projectId,
									folderId: payload.destination.parentFolder.id
								}
							});
						}
					},
					type: "success"
				});
				else toast.showToast({
					title: i18n.baseText("folders.move.workflow.success.title"),
					message: i18n.baseText("folders.move.workflow.success.messageNoAccess", { interpolate: {
						workflowName: payload.source.workflow.name,
						newFolderName: payload.destination.parentFolder.name
					} }),
					type: "success"
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("folders.move.workflow.error.title"));
			} finally {
				loading.value = false;
			}
		};
		const onWorkflowMoved = async (payload) => {
			if (!route.params.projectId) return;
			loading.value = true;
			try {
				const newFolderURL = router.resolve({
					name: VIEWS.PROJECTS_FOLDERS,
					params: {
						projectId: route.params.projectId,
						folderId: payload.newParent.type === "folder" ? payload.newParent.id : void 0
					}
				}).href;
				if (!payload.options?.skipApiCall) {
					const workflowResource = workflowsAndFolders.value.find((resource) => resource.id === payload.workflow.id);
					await workflowsStore.updateWorkflow(payload.workflow.id, {
						parentFolderId: payload.newParent.type === "folder" ? payload.newParent.id : "0",
						versionId: workflowResource?.versionId
					});
				}
				if (!payload.options?.skipFetch) await fetchWorkflows();
				toast.showToast({
					title: i18n.baseText("folders.move.workflow.success.title"),
					message: i18n.baseText("folders.move.workflow.success.message", { interpolate: {
						workflowName: payload.workflow.name,
						newFolderName: payload.newParent.name
					} }),
					onClick: (event) => {
						if (event?.target instanceof HTMLAnchorElement) {
							event.preventDefault();
							router.push(newFolderURL);
						}
					},
					type: "success"
				});
				telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_MOVED_CONTENT, {
					resource_type: "workflow",
					workflow_id: payload.workflow.id,
					source_folder_id: payload.workflow.oldParentId,
					destination_folder_id: payload.newParent.id
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("folders.move.workflow.error.title"));
			} finally {
				loading.value = false;
			}
		};
		const onCreateWorkflowClick = () => {
			router.push({
				name: VIEWS.NEW_WORKFLOW,
				query: {
					projectId: currentProject.value?.id,
					parentFolderId: route.params.folderId
				}
			});
		};
		const renameInput = useTemplateRef("renameInput");
		function onNameToggle() {
			renameInput.value?.forceFocus();
		}
		const onNameSubmit = async (name) => {
			if (!currentFolder.value || !currentProject.value) return;
			const newName = name.trim();
			if (!newName) {
				toast.showMessage({
					title: i18n.baseText("renameAction.emptyName.title"),
					message: i18n.baseText("renameAction.emptyName.message"),
					type: "error"
				});
				return;
			}
			if (newName === currentFolder.value.name) {
				renameInput.value?.forceCancel();
				return;
			}
			const validationResult = folderHelpers.validateFolderName(newName);
			if (typeof validationResult === "string") {
				toast.showMessage({
					title: i18n.baseText("renameAction.invalidName.title"),
					message: validationResult,
					type: "error"
				});
				renameInput.value?.forceCancel();
				return;
			} else try {
				await foldersStore.renameFolder(currentProject.value?.id, currentFolder.value.id, newName);
				foldersStore.breadcrumbsCache[currentFolder.value.id].name = newName;
				toast.showMessage({
					title: i18n.baseText("folders.rename.success.message", { interpolate: { folderName: newName } }),
					type: "success"
				});
				telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_RENAMED_FOLDER, {
					resource_type: "workflow",
					folder_id: currentFolder.value.id
				});
			} catch (error) {
				toast.showError(error, i18n.baseText("folders.rename.error.title"));
				renameInput.value?.forceCancel();
			}
		};
		return (_ctx, _cache) => {
			return unref(trialIntroModalStore).shouldSuppressTrialBackground ? (openBlock(), createElementBlock("div", _hoisted_1)) : deferChromeForOnboarding.value ? (openBlock(), createBlock(ResourcesListLoadingState_default, {
				key: 1,
				"data-test-id": "workflows-onboarding-loading"
			})) : shouldUseSimplifiedLayout.value ? (openBlock(), createBlock(EmptyStateLayout_default, {
				key: 2,
				"onClick:add": addWorkflow
			})) : (openBlock(), createBlock(ResourcesListLayout_default, {
				key: 3,
				ref: "resourcesListLayout",
				filters: filters.value,
				"onUpdate:filters": [_cache[3] || (_cache[3] = ($event) => filters.value = $event), onFiltersUpdated],
				"resource-key": "workflows",
				type: "list-paginated",
				resources: workflowListResources.value,
				"type-props": { itemSize: 80 },
				shareable: isShareable.value,
				initialize,
				disabled: unref(readOnlyEnv) || !unref(projectPermissions).workflow.create,
				loading: false,
				"resources-refreshing": loading.value,
				"custom-page-size": unref(50),
				"total-items": unref(workflowsListStore).totalWorkflowCount,
				"dont-perform-sorting-and-filtering": true,
				"has-empty-state": unref(foldersStore).totalWorkflowCount === 0 && !currentFolderId.value,
				"onClick:add": addWorkflow,
				"onUpdate:search": onSearchUpdated,
				"onUpdate:paginationAndSort": setPaginationAndSort,
				onMouseleave: unref(folderHelpers).resetDropTarget
			}, {
				header: withCtx(() => [createVNode(ProjectHeader_default, {
					"has-active-callouts": hasActiveCallouts.value,
					onCreateFolder: createFolderInCurrent
				}, {
					default: withCtx(() => [showInsights.value ? (openBlock(), createBlock(unref(InsightsSummary_default), {
						key: 0,
						loading: unref(insightsStore).weeklySummary.isLoading,
						summary: unref(insightsStore).weeklySummary.state,
						"time-range": "week"
					}, null, 8, ["loading", "summary"])) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["has-active-callouts"])]),
				callout: withCtx(() => [
					showWontExecuteCallout.value ? (openBlock(), createBlock(unref(WontExecuteCallout_default), {
						key: 0,
						count: unref(workflowsListStore).totalWorkflowCount,
						causes: filters.value.executionBlockedBy,
						class: normalizeClass(_ctx.$style["easy-ai-workflow-callout"]),
						onClear: onClearWontExecuteFilter
					}, null, 8, [
						"count",
						"causes",
						"class"
					])) : createCommentVNode("", true),
					showAIStarterCollectionCallout.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 1,
						theme: "secondary",
						icon: "gift",
						class: normalizeClass(_ctx.$style["easy-ai-workflow-callout"])
					}, {
						trailingContent: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["callout-trailing-content"]) }, [createVNode(unref(N8nButton_default), {
							variant: "outline",
							"data-test-id": "easy-ai-button",
							size: "small",
							onClick: _cache[0] || (_cache[0] = ($event) => createAIStarterWorkflows("callout"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.startNow")), 1)]),
							_: 1
						}), createVNode(unref(N8nIcon_default), {
							size: "small",
							icon: "x",
							title: unref(i18n).baseText("generic.dismiss"),
							class: "clickable",
							onClick: dismissStarterCollectionCallout
						}, null, 8, ["title"])], 2)]),
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.ai.starter.collection.callout")) + " ", 1)]),
						_: 1
					}, 8, ["class"])) : showPersonalizedTemplates.value ? (openBlock(), createBlock(SuggestedWorkflows_default, { key: 2 }, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(personalizedTemplatesStore).suggestedWorkflows, (workflow) => {
							return openBlock(), createBlock(SuggestedWorkflowCard_default, {
								key: workflow.id,
								"data-test-id": "resource-list-item-suggested-workflow",
								data: {
									id: workflow.id,
									name: workflow.name
								}
							}, null, 8, ["data"]);
						}), 128))]),
						_: 1
					})) : createCommentVNode("", true),
					showReadyToRunWorkflowsCallout.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 3,
						theme: "secondary",
						icon: "bolt-filled",
						class: normalizeClass(_ctx.$style["easy-ai-workflow-callout"])
					}, {
						trailingContent: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style["callout-trailing-content"]) }, [createVNode(unref(N8nButton_default), {
							variant: "outline",
							"data-test-id": "easy-ai-button",
							size: "small",
							onClick: _cache[1] || (_cache[1] = ($event) => handleCreateReadyToRunWorkflows("callout"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.startNow")), 1)]),
							_: 1
						}), createVNode(unref(N8nIcon_default), {
							size: "small",
							icon: "x",
							title: unref(i18n).baseText("generic.dismiss"),
							class: "clickable",
							onClick: handleDismissReadyToRunCallout
						}, null, 8, ["title"])], 2)]),
						default: withCtx(() => [createTextVNode(toDisplayString(unref(readyToRunWorkflowsStore).getCalloutText()) + " ", 1)]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)
				]),
				breadcrumbs: withCtx(() => [breadcrumbsLoading.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style["breadcrumbs-loading"])
				}, [createVNode(unref(N8nLoading_default), {
					loading: breadcrumbsLoading.value,
					rows: 1,
					variant: "p"
				}, null, 8, ["loading"])], 2)) : showMainBreadcrumbs.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style["breadcrumbs-container"]),
					"data-test-id": "main-breadcrumbs"
				}, [createVNode(FolderBreadcrumbs_default, {
					"current-folder": currentFolderParent.value,
					actions: breadcrumbsActions.value,
					"hidden-items-trigger": isDragging.value ? "hover" : "click",
					"current-folder-as-link": true,
					onItemSelected: onBreadcrumbItemClick,
					onAction: onBreadCrumbsAction,
					onItemDrop: onBreadCrumbsItemDrop,
					onProjectDrop: moveFolderToProjectRoot
				}, createSlots({ _: 2 }, [currentFolder.value ? {
					name: "append",
					fn: withCtx(() => [createVNode(unref(BreadcrumbsCurrentItem_default), null, {
						default: withCtx(() => [(openBlock(), createBlock(unref(N8nInlineTextEdit_default), {
							ref_key: "renameInput",
							ref: renameInput,
							key: currentFolder.value?.id,
							"data-test-id": "breadcrumbs-item-current",
							placeholder: unref(i18n).baseText("folders.rename.placeholder"),
							"model-value": currentFolder.value.name,
							"max-length": 30,
							"read-only": unref(readOnlyEnv) || !hasPermissionToUpdateFolders.value,
							class: normalizeClass({ [_ctx.$style["pointer-disabled"]]: isDragging.value }),
							"onUpdate:modelValue": onNameSubmit
						}, null, 8, [
							"placeholder",
							"model-value",
							"read-only",
							"class"
						]))]),
						_: 1
					})]),
					key: "0"
				} : void 0]), 1032, [
					"current-folder",
					"actions",
					"hidden-items-trigger"
				])], 2)) : createCommentVNode("", true)]),
				item: withCtx(({ item: data, index }) => [data.resourceType === "folder" ? (openBlock(), createBlock(Draggable_default, {
					key: `folder-${index}`,
					disabled: !isDragNDropEnabled.value,
					type: "move",
					"target-data-key": "folder",
					onDragstart: unref(folderHelpers).onDragStart,
					onDragend: unref(folderHelpers).onDragEnd
				}, {
					preview: withCtx(() => [createVNode(unref(N8nCard_default), null, {
						default: withCtx(() => [createVNode(unref(N8nText_default), {
							tag: "h2",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(data.name), 1)]),
							_: 2
						}, 1024)]),
						_: 2
					}, 1024)]),
					default: withCtx(() => [createVNode(FolderCard_default, {
						data,
						actions: folderCardActions.value,
						"read-only": unref(readOnlyEnv) || !hasPermissionToDeleteFolders.value && !hasPermissionToCreateFolders.value,
						"personal-project": personalProject.value,
						"data-resourceid": data.id,
						"data-resourcename": data.name,
						class: normalizeClass([{
							["mb-2xs"]: true,
							[_ctx.$style["drag-active"]]: isDragging.value,
							[_ctx.$style.dragging]: unref(foldersStore).draggedElement?.type === "folder" && unref(foldersStore).draggedElement?.id === data.id,
							[_ctx.$style["drop-active"]]: unref(foldersStore).activeDropTarget?.id === data.id
						}, "mb-2xs"]),
						"show-ownership-badge": showCardsBadge.value,
						"show-mcp-access-actions": showMcpAccessActions.value,
						"data-target": "folder",
						"data-droppable": "",
						onAction: onFolderCardAction,
						onMouseenter: unref(folderHelpers).onDragEnter,
						onMouseup: onFolderCardDrop
					}, null, 8, [
						"data",
						"actions",
						"read-only",
						"personal-project",
						"data-resourceid",
						"data-resourcename",
						"class",
						"show-ownership-badge",
						"show-mcp-access-actions",
						"onMouseenter"
					])]),
					_: 2
				}, 1032, [
					"disabled",
					"onDragstart",
					"onDragend"
				])) : (openBlock(), createBlock(Draggable_default, {
					key: `workflow-${index}`,
					disabled: !isDragNDropEnabled.value,
					type: "move",
					"target-data-key": "workflow",
					onDragstart: unref(folderHelpers).onDragStart,
					onDragend: unref(folderHelpers).onDragEnd
				}, {
					preview: withCtx(() => [createVNode(unref(N8nCard_default), null, {
						default: withCtx(() => [createVNode(unref(N8nText_default), {
							tag: "h2",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(data.name), 1)]),
							_: 2
						}, 1024)]),
						_: 2
					}, 1024)]),
					default: withCtx(() => [createVNode(UnpublishedWorkflowsReminderCardHighlight_default, {
						workflow: data,
						"read-only": unref(readOnlyEnv)
					}, {
						default: withCtx(() => [createVNode(WorkflowCard_default, {
							"data-test-id": "resources-list-item-workflow",
							"data-target": "workflow",
							class: normalizeClass({
								["mb-2xs"]: true,
								[_ctx.$style["drag-active"]]: isDragging.value,
								[_ctx.$style.dragging]: unref(foldersStore).draggedElement?.type === "workflow" && unref(foldersStore).draggedElement?.id === data.id
							}),
							data,
							"workflow-list-event-bus": unref(workflowListEventBus),
							"read-only": unref(readOnlyEnv),
							"data-resourceid": data.id,
							"data-resourcename": data.name,
							"show-ownership-badge": showCardsBadge.value,
							"are-folders-enabled": unref(settingsStore).isFoldersFeatureEnabled,
							"is-mcp-enabled": mcpEnabled.value,
							"is-mcp-module-active": mcpModuleActive.value,
							"can-manage-instance-mcp": canManageInstanceMcp.value,
							"is-workflow-card-mcp-toggle-enabled": isWorkflowCardMcpToggleEnabled.value,
							"onClick:tag": onClickTag,
							"onWorkflow:deleted": refreshWorkflows,
							"onWorkflow:archived": refreshWorkflows,
							"onWorkflow:unarchived": refreshWorkflows,
							"onWorkflow:moved": fetchWorkflows,
							"onWorkflow:duplicated": fetchWorkflows,
							"onWorkflow:unpublished": onWorkflowUnpublished,
							"onWorkflow:published": onWorkflowPublished,
							"onWorkflow:activeToggle": onWorkflowActiveToggle,
							"onAction:moveToFolder": moveWorkflowToFolder,
							onMouseenter: _cache[2] || (_cache[2] = ($event) => isDragging.value ? unref(folderHelpers).resetDropTarget() : {})
						}, null, 8, [
							"class",
							"data",
							"workflow-list-event-bus",
							"read-only",
							"data-resourceid",
							"data-resourcename",
							"show-ownership-badge",
							"are-folders-enabled",
							"is-mcp-enabled",
							"is-mcp-module-active",
							"can-manage-instance-mcp",
							"is-workflow-card-mcp-toggle-enabled"
						])]),
						_: 2
					}, 1032, ["workflow", "read-only"])]),
					_: 2
				}, 1032, [
					"disabled",
					"onDragstart",
					"onDragend"
				]))]),
				empty: withCtx(() => [unref(projectPages).isSharedSubPage && personalProject.value ? (openBlock(), createBlock(EmptySharedSectionActionBox_default, {
					key: 0,
					"personal-project": personalProject.value,
					"resource-type": "workflows"
				}, null, 8, ["personal-project"])) : (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(ResourcesListEmptyState_default, {
					"resource-key": "workflows",
					"button-disabled": unref(readOnlyEnv) || !unref(projectPermissions).workflow.create,
					"disabled-tooltip-text": unref(readOnlyEnv) ? unref(i18n).baseText("readOnlyEnv.cantAdd.workflow") : void 0,
					"onClick:button": addWorkflow
				}, null, 8, ["button-disabled", "disabled-tooltip-text"]), showTemplateRecommendationV3.value ? (openBlock(), createBlock(TemplateRecommendationV3_default, { key: 0 })) : showTemplateRecommendationV2.value ? (openBlock(), createBlock(TemplateRecommendationV2_default, { key: 1 })) : createCommentVNode("", true)]))]),
				filters: withCtx(({ setKeyValue }) => [
					createBaseVNode("div", _hoisted_3, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("workflows.filters.tags"),
						bold: false,
						size: "small",
						color: "text-base",
						class: "mb-3xs"
					}, null, 8, ["label"]), createVNode(WorkflowTagsDropdown_default, {
						placeholder: unref(i18n).baseText("workflowOpen.filterWorkflows"),
						"model-value": filters.value.tags,
						"create-enabled": false,
						"onUpdate:modelValue": ($event) => setKeyValue("tags", $event)
					}, null, 8, [
						"placeholder",
						"model-value",
						"onUpdate:modelValue"
					])]),
					createBaseVNode("div", _hoisted_4, [createVNode(unref(N8nInputLabel_default), {
						label: unref(i18n).baseText("workflows.filters.status"),
						bold: false,
						size: "small",
						color: "text-base",
						class: "mb-3xs"
					}, null, 8, ["label"]), createVNode(unref(N8nSelect_default), {
						"data-test-id": "status-dropdown",
						"model-value": filters.value.status,
						"onUpdate:modelValue": ($event) => setKeyValue("status", $event)
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(statusFilterOptions.value, (option) => {
							return openBlock(), createBlock(unref(N8nOption_default), {
								key: option.label,
								label: option.label,
								value: option.value,
								"data-test-id": "status"
							}, null, 8, ["label", "value"]);
						}), 128))]),
						_: 1
					}, 8, ["model-value", "onUpdate:modelValue"])]),
					createBaseVNode("div", _hoisted_5, [createVNode(unref(Checkbox_default), {
						label: unref(i18n).baseText("workflows.filters.showArchived"),
						"model-value": filters.value.showArchived || false,
						"data-test-id": "show-archived-checkbox",
						"onUpdate:modelValue": ($event) => setKeyValue("showArchived", $event)
					}, null, 8, [
						"label",
						"model-value",
						"onUpdate:modelValue"
					])]),
					unref(typeAvailabilityPoliciesStore).isEnabled ? (openBlock(), createElementBlock("div", _hoisted_6, [createVNode(unref(WontExecuteFilter_default), {
						"model-value": filters.value.executionBlockedBy,
						"onUpdate:modelValue": ($event) => setKeyValue("executionBlockedBy", $event)
					}, null, 8, ["model-value", "onUpdate:modelValue"])])) : createCommentVNode("", true)
				]),
				postamble: withCtx(() => [workflowsAndFolders.value.length === 0 && !hasFilters.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style["empty-folder-container"]),
					"data-test-id": "empty-folder-container"
				}, [showArchivedOnlyHint.value ? (openBlock(), createBlock(unref(N8nInfoTip_default), {
					key: 0,
					bold: false
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.archivedOnly.hint")) + " ", 1), createVNode(unref(N8nLink_default), {
						size: "small",
						"data-test-id": "show-archived-link",
						onClick: onShowArchived
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("workflows.archivedOnly.hint.link")), 1)]),
						_: 1
					})]),
					_: 1
				})) : createCommentVNode("", true), unref(projectPages).isSharedSubPage && personalProject.value ? (openBlock(), createBlock(EmptySharedSectionActionBox_default, {
					key: 1,
					"personal-project": personalProject.value,
					"resource-type": "workflows"
				}, null, 8, ["personal-project"])) : currentFolder.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
					key: 2,
					"data-test-id": "empty-folder-action-box",
					heading: unref(i18n).baseText("folders.empty.actionbox.title", { interpolate: { folderName: currentFolder.value.name } }),
					"button-text": unref(i18n).baseText("generic.create.workflow"),
					"button-type": "secondary",
					"button-disabled": unref(readOnlyEnv) || !unref(projectPermissions).workflow.create,
					"onClick:button": onCreateWorkflowClick
				}, {
					disabledButtonTooltip: withCtx(() => [createTextVNode(toDisplayString(unref(readOnlyEnv) ? unref(i18n).baseText("readOnlyEnv.cantAdd.workflow") : unref(i18n).baseText("generic.missing.permissions")), 1)]),
					_: 1
				}, 8, [
					"heading",
					"button-text",
					"button-disabled"
				])) : showArchivedOnlyHint.value ? (openBlock(), createBlock(ResourcesListEmptyState_default, {
					key: 3,
					"resource-key": "workflows",
					"button-disabled": unref(readOnlyEnv) || !unref(projectPermissions).workflow.create,
					"disabled-tooltip-text": unref(readOnlyEnv) ? unref(i18n).baseText("readOnlyEnv.cantAdd.workflow") : void 0,
					"onClick:button": addWorkflow
				}, null, 8, ["button-disabled", "disabled-tooltip-text"])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true)]),
				_: 1
			}, 8, [
				"filters",
				"resources",
				"shareable",
				"disabled",
				"resources-refreshing",
				"custom-page-size",
				"total-items",
				"has-empty-state",
				"onMouseleave"
			]));
		};
	}
}), [["__cssModules", { "$style": {
	"easy-ai-workflow-callout": "_easy-ai-workflow-callout_16ri5_1",
	"callout-trailing-content": "_callout-trailing-content_16ri5_6",
	"breadcrumbs-container": "_breadcrumbs-container_16ri5_12",
	"breadcrumbs-loading": "_breadcrumbs-loading_16ri5_18",
	"empty-folder-container": "_empty-folder-container_16ri5_24",
	"drag-active": "_drag-active_16ri5_28",
	dragging: "_dragging_16ri5_33",
	"drop-active": "_drop-active_16ri5_40",
	"pointer-disabled": "_pointer-disabled_16ri5_45"
} }]]);
export { WorkflowsView_default as default };
