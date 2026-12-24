import { Af as openBlock, Cf as onBeforeMount, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Pf as resolveComponent, Qd as Fragment, Qf as init_reactivity_esm_bundler, Rp as normalizeStyle, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode, wf as onBeforeUnmount, zf as useId } from "./vendor-DVQduz7e.js";
import { t as McpDiscoveryEntry_default } from "./McpDiscoveryEntry-Dk-3LcpM.js";
import { AD as useUsersStore, An as usePromotionsEnabled, B as isInboxRoute, DI as VisuallyHidden_default, DL as N8nMenuItem_default, ED as useCloudPlanStore, FR as DropdownMenuItem_default, Fp as usePageRedirectionHelper, GE as SIDEBAR_EXPANDED_EXPERIMENT, Hi as mergeRecentChats, Ir as useCalloutHelpers, Kw as ABOUT_MODAL_KEY, MD as useSettingsStore, ND as useRootStore, OC as TELEMETRY_EVENT, OD as useTelemetry, Ol as EXTERNAL_LINKS, PR as DropdownMenu_default, Qb as DEFAULT_PROJECT_ICON, RI as N8nScrollArea_default, Ri as chatItemRoute, SC as usePostHog, Sy as PROJECT_AGENTS, Td as useAgentTelemetry, Tl as useBugReporting, UM as getResourcePermissions, YT as LOCAL_STORAGE_SIDEBAR_WIDTH, Y_ as useProjectsStore, Ya as useInstanceAiSettingsStore, _y as AGENT_BUILDER_VIEW, am as TemplateClickSource, bD as VERSIONS_MODAL_KEY, br as useDocumentVisibility, cm as trackTemplatesClick, dd as INSTANCE_AI_THREADS_VIEW, dz as N8nIcon_default, eh as injectWorkflowDocumentStore, et as INBOX_VIEW, fz as _plugin_vue_export_helper_default, hd as INSTANCE_AI_VIEW, iL as N8nResizeWrapper_default, ia as useInstanceAiStore, jp as DATA_TABLE_DETAILS, kl as useGlobalEntityCreation, lz as N8nButton_default, nm as useInstanceAiAvailable, np as CHAT_VIEW, nv as useSourceControlStore, nz as N8nTooltip_default, pL as N8nPopover_default, pd as INSTANCE_AI_THREAD_VIEW, q as useInboxStore, qi as useAssistantAgentThreadsStore, rv as hasPermission, sz as N8nText_default, tm as useTemplatesStore, tv as useFavoritesStore, u as promotionEventBus, wD as VIEWS, wR as N8nAvatar_default, xD as WHATS_NEW_MODAL_KEY, xz as useI18n, yD as useVersionsStore, zb as useUIStore, zi as chatItemTitle } from "./app-f9PnIkQ4.js";
import { t as useKeybindings } from "./useKeybindings-D2qTZ6Wh.js";
import { t as useSidebarLayout } from "./useSidebarLayout-Df_GEExW.js";
import { t as useSettingsItems } from "./useSettingsItems-B7HUDIq2.js";
import { n as BottomMenu_default, t as MainSidebarHeader_default } from "./MainSidebarHeader-Dh_gfPR5.js";
import { t as useElementOverflow } from "./useElementOverflow-PZbSBzhq.js";
import { t as sourceControlEventBus } from "./sourceControl.eventBus-Cse8NtkC.js";
import { t as N8nChatHintPopover_default } from "./N8nChatHintPopover-ggyxnWu7.js";
import { n as useAgentsN8nChatAvailable, r as useAgentsN8nChatEntry, t as RecentChatIcon_default } from "./RecentChatIcon-CyzNmIDP.js";
import { t as useAgentN8nChatThreadsStore } from "./n8nChatThreads.store-BdZF6TfV.js";
import { t as useResourceCenterStore } from "./resourceCenter.store-DZSzUafr.js";
// src/app/components/MainSidebarCloudConsolePreview.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = ["aria-label"];
var MainSidebarCloudConsolePreview_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MainSidebarCloudConsolePreview",
	props: {
		showWhatsNew: { type: Boolean },
		hasUnread: { type: Boolean }
	},
	setup(__props) {
		const i18n = useI18n();
		const usersStore = useUsersStore();
		const user = computed(() => usersStore.currentUser);
		const NAV_ROW_WIDTHS = [
			44,
			58,
			36
		];
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass([_ctx.$style.preview, { [_ctx.$style.withoutWhatsNew]: !__props.showWhatsNew }]),
				role: "img",
				"aria-label": unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.previewLabel"),
				"data-test-id": "cloud-console-coachmark-preview"
			}, [
				createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.sidebar),
					"aria-hidden": "true"
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.navRows) }, [(openBlock(), createElementBlock(Fragment, null, renderList(NAV_ROW_WIDTHS, (width) => {
					return createBaseVNode("span", {
						key: width,
						class: normalizeClass(_ctx.$style.navRow)
					}, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.navIcon) }, null, 2), createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.navText),
						style: normalizeStyle({ width: `${width}px` })
					}, null, 6)], 2);
				}), 64))], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.bottom) }, [createBaseVNode("span", { class: normalizeClass([_ctx.$style.row, _ctx.$style.oldRow]) }, [createVNode(unref(N8nIcon_default), {
					icon: "cloud",
					size: "xsmall"
				}), createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(unref(i18n).baseText("mainSidebar.cloudConsole")), 3)], 2), createBaseVNode("span", { class: normalizeClass([_ctx.$style.row, _ctx.$style.userRow]) }, [
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.avatar) }, [createVNode(unref(N8nAvatar_default), {
						"first-name": user.value?.firstName,
						"last-name": user.value?.lastName,
						size: "xxsmall"
					}, null, 8, ["first-name", "last-name"]), __props.hasUnread ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass([_ctx.$style.dot, _ctx.$style.avatarDot])
					}, null, 2)) : createCommentVNode("", true)], 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(user.value?.fullName), 3),
					createVNode(unref(N8nIcon_default), {
						icon: "chevrons-up-down",
						size: "xsmall",
						class: normalizeClass(_ctx.$style.trailing)
					}, null, 8, ["class"])
				], 2)], 2)], 2),
				createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.stage),
					"aria-hidden": "true"
				}, [
					createBaseVNode("span", { class: normalizeClass([_ctx.$style.step, _ctx.$style.stepBefore]) }, toDisplayString(unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.before")), 3),
					createBaseVNode("span", { class: normalizeClass([_ctx.$style.step, _ctx.$style.stepNow]) }, toDisplayString(unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.now")), 3),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.node) }, null, 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.connection) }, null, 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.node) }, null, 2)
				], 2),
				createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.menu),
					"aria-hidden": "true"
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.menuHeader) }, [createVNode(unref(N8nAvatar_default), {
					"first-name": user.value?.firstName,
					"last-name": user.value?.lastName,
					size: "xxsmall"
				}, null, 8, ["first-name", "last-name"]), createBaseVNode("span", { class: normalizeClass(_ctx.$style.identity) }, [createBaseVNode("span", { class: normalizeClass([_ctx.$style.label, _ctx.$style.menuName]) }, toDisplayString(user.value?.fullName), 3), createBaseVNode("span", { class: normalizeClass([_ctx.$style.label, _ctx.$style.menuEmail]) }, toDisplayString(user.value?.email), 3)], 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.menuItems) }, [
					createBaseVNode("span", { class: normalizeClass([_ctx.$style.menuRow, _ctx.$style.menuCloudConsole]) }, [
						createVNode(unref(N8nIcon_default), {
							icon: "cloud",
							size: "xsmall"
						}),
						createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(unref(i18n).baseText("mainSidebar.cloudConsole")), 3),
						createVNode(unref(N8nIcon_default), {
							icon: "external-link",
							size: "xsmall",
							class: normalizeClass(_ctx.$style.trailing)
						}, null, 8, ["class"])
					], 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.separator) }, null, 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.menuRow) }, [createVNode(unref(N8nIcon_default), {
						icon: "circle-user-round",
						size: "xsmall"
					}), createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(unref(i18n).baseText("mainSidebar.personalSettings")), 3)], 2),
					__props.showWhatsNew ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.menuRow)
					}, [
						createVNode(unref(N8nIcon_default), {
							icon: "bell",
							size: "xsmall"
						}),
						createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(unref(i18n).baseText("mainSidebar.whatsNew")), 3),
						__props.hasUnread ? (openBlock(), createElementBlock("span", {
							key: 0,
							class: normalizeClass([_ctx.$style.dot, _ctx.$style.trailing])
						}, null, 2)) : createCommentVNode("", true)
					], 2)) : createCommentVNode("", true),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.menuRow) }, [
						createVNode(unref(N8nIcon_default), {
							icon: "circle-help",
							size: "xsmall"
						}),
						createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(unref(i18n).baseText("mainSidebar.help")), 3),
						createVNode(unref(N8nIcon_default), {
							icon: "chevron-right",
							size: "xsmall",
							class: normalizeClass(_ctx.$style.trailing)
						}, null, 8, ["class"])
					], 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.separator) }, null, 2),
					createBaseVNode("span", { class: normalizeClass(_ctx.$style.menuRow) }, [createVNode(unref(N8nIcon_default), {
						icon: "log-out",
						size: "xsmall"
					}), createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(unref(i18n).baseText("auth.signout")), 3)], 2)
				], 2)], 2),
				createVNode(unref(N8nIcon_default), {
					icon: "mouse-pointer",
					size: "small",
					class: normalizeClass(_ctx.$style.cursor),
					"aria-hidden": "true"
				}, null, 8, ["class"])
			], 10, _hoisted_1$2);
		};
	}
}), [["__cssModules", { "$style": {
	preview: "_preview_v6p8s_457",
	withoutWhatsNew: "_withoutWhatsNew_v6p8s_470",
	sidebar: "_sidebar_v6p8s_474",
	navRows: "_navRows_v6p8s_483",
	navRow: "_navRow_v6p8s_483",
	navIcon: "_navIcon_v6p8s_497",
	navText: "_navText_v6p8s_504",
	bottom: "_bottom_v6p8s_510",
	row: "_row_v6p8s_518",
	label: "_label_v6p8s_530",
	trailing: "_trailing_v6p8s_538",
	avatar: "_avatar_v6p8s_543",
	dot: "_dot_v6p8s_548",
	avatarDot: "_avatarDot_v6p8s_555",
	oldRow: "_oldRow_v6p8s_563",
	userRow: "_userRow_v6p8s_575",
	stage: "_stage_v6p8s_593",
	step: "_step_v6p8s_601",
	stepBefore: "_stepBefore_v6p8s_614",
	stepNow: "_stepNow_v6p8s_625",
	node: "_node_v6p8s_636",
	connection: "_connection_v6p8s_644",
	menu: "_menu_v6p8s_649",
	menuHeader: "_menuHeader_v6p8s_668",
	identity: "_identity_v6p8s_676",
	menuName: "_menuName_v6p8s_682",
	menuEmail: "_menuEmail_v6p8s_689",
	menuItems: "_menuItems_v6p8s_695",
	menuRow: "_menuRow_v6p8s_702",
	separator: "_separator_v6p8s_714",
	menuCloudConsole: "_menuCloudConsole_v6p8s_719",
	cursor: "_cursor_v6p8s_734",
	shimmer: "_shimmer_v6p8s_1",
	spin: "_spin_v6p8s_1",
	"skeleton-pulse": "_skeleton-pulse_v6p8s_1",
	opacityPulse: "_opacityPulse_v6p8s_1",
	popoverIn: "_popoverIn_v6p8s_1",
	fadeIn: "_fadeIn_v6p8s_1",
	collapsibleSlideDown: "_collapsibleSlideDown_v6p8s_1",
	collapsibleSlideUp: "_collapsibleSlideUp_v6p8s_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_v6p8s_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_v6p8s_1",
	blurSwapIn: "_blurSwapIn_v6p8s_1",
	blurSwapOut: "_blurSwapOut_v6p8s_1",
	pulse: "_pulse_v6p8s_1",
	pulseGlow: "_pulseGlow_v6p8s_1",
	pulseGlowDelayed: "_pulseGlowDelayed_v6p8s_1",
	fade: "_fade_v6p8s_1",
	fadeInUp: "_fadeInUp_v6p8s_1",
	fadeInDown: "_fadeInDown_v6p8s_1",
	fadeInLeft: "_fadeInLeft_v6p8s_1",
	fadeInRight: "_fadeInRight_v6p8s_1",
	fadeOut: "_fadeOut_v6p8s_1",
	fadeOutDown: "_fadeOutDown_v6p8s_1",
	fadeOutUp: "_fadeOutUp_v6p8s_1",
	fadeOutLeft: "_fadeOutLeft_v6p8s_1",
	fadeOutRight: "_fadeOutRight_v6p8s_1",
	ping: "_ping_v6p8s_1",
	blinkBackground: "_blinkBackground_v6p8s_1",
	typingBlink: "_typingBlink_v6p8s_1"
} }]]);
// src/app/components/MainSidebarCloudConsoleCoachmark.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MainSidebarCloudConsoleCoachmark_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MainSidebarCloudConsoleCoachmark",
	props: {
		open: { type: Boolean },
		reference: {},
		showWhatsNew: { type: Boolean },
		hasUnread: { type: Boolean }
	},
	emits: ["showMe", "dismiss"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				open: __props.open,
				reference: __props.reference,
				side: "right",
				align: "end",
				"side-offset": 12,
				"collision-padding": 12,
				"show-arrow": true,
				"enable-scrolling": false,
				"suppress-auto-focus": true,
				"z-index": 2200,
				width: "296px",
				"content-class": _ctx.$style.coachmark
			}, {
				content: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "cloud-console-coachmark"
				}, [
					createVNode(MainSidebarCloudConsolePreview_default, {
						"show-whats-new": __props.showWhatsNew,
						"has-unread": __props.hasUnread
					}, null, 8, ["show-whats-new", "has-unread"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.text) }, [createVNode(unref(N8nText_default), {
						tag: "p",
						bold: "",
						size: "medium",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.title")), 1)]),
						_: 1
					}), createVNode(unref(N8nText_default), {
						tag: "p",
						size: "small",
						color: "text-base"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.body")), 1)]),
						_: 1
					})], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.actions) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						label: unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.gotIt"),
						"data-test-id": "cloud-console-coachmark-dismiss",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("dismiss"))
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						variant: "solid",
						size: "small",
						label: unref(i18n).baseText("mainSidebar.cloudConsoleCoachmark.showMe"),
						"data-test-id": "cloud-console-coachmark-show-me",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("showMe"))
					}, null, 8, ["label"])], 2)
				], 2)]),
				_: 1
			}, 8, [
				"open",
				"reference",
				"content-class"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	coachmark: "_coachmark_1t6x5_1",
	content: "_content_1t6x5_5",
	text: "_text_1t6x5_11",
	actions: "_actions_1t6x5_20"
} }]]);
// src/app/composables/useCloudConsoleCoachmark.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var CLOUD_CONSOLE_COACHMARK_KEY = "cloud-console-moved-coachmark";
/** The account menu shipped in 2.49.0 and 3.3.0; accounts created later never saw the old row. */
var ACCOUNT_MENU_RELEASED_AT = Date.parse("2026-11-17T00:00:00Z");
function isPreviewForced() {
	return false;
}
function useCloudConsoleCoachmark() {
	const settingsStore = useSettingsStore();
	const usersStore = useUsersStore();
	const versionsStore = useVersionsStore();
	const { isCalloutDismissed, dismissCallout } = useCalloutHelpers();
	const canOpenCloudConsole = computed(() => settingsStore.isCloudDeployment && hasPermission(["instanceOwner"]));
	const usedPreviousSidebar = computed(() => {
		const createdAt = usersStore.currentUser?.createdAt;
		if (!createdAt) return true;
		return Date.parse(createdAt) < ACCOUNT_MENU_RELEASED_AT;
	});
	const isDismissed = ref(false);
	const shouldShow = computed(() => {
		if (!canOpenCloudConsole.value || isDismissed.value) return false;
		if (versionsStore.isWhatsNewCalloutOpen) return false;
		if (isPreviewForced()) return true;
		return usedPreviousSidebar.value && !isCalloutDismissed("cloud-console-moved-coachmark");
	});
	async function dismiss() {
		if (isDismissed.value || !canOpenCloudConsole.value) return;
		if (!isPreviewForced()) {
			if (!usedPreviousSidebar.value || isCalloutDismissed("cloud-console-moved-coachmark")) return;
		}
		isDismissed.value = true;
		await dismissCallout(CLOUD_CONSOLE_COACHMARK_KEY);
	}
	return {
		shouldShow,
		dismiss
	};
}
// src/app/components/MainSidebarAccountMenu.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["aria-label"];
var MainSidebarAccountMenu_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MainSidebarAccountMenu",
	props: { isCollapsed: { type: Boolean } },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const telemetry = useTelemetry();
		const pageRedirectionHelper = usePageRedirectionHelper();
		const { getReportingURL } = useBugReporting();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const uiStore = useUIStore();
		const usersStore = useUsersStore();
		const versionsStore = useVersionsStore();
		const workflowDocumentStore = injectWorkflowDocumentStore();
		const isOpen = ref(false);
		watch(isOpen, (open) => {
			if (!open) return;
			telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_OPENED_ACCOUNT_MENU, { sidebar_collapsed: props.isCollapsed });
		});
		const user = computed(() => usersStore.currentUser);
		const fullName = computed(() => user.value?.fullName ?? "");
		const email = computed(() => user.value?.email ?? "");
		const nameEl = ref(null);
		const headerNameEl = ref(null);
		const headerEmailEl = ref(null);
		const { isOverflowing: isNameTruncated } = useElementOverflow(nameEl, "x", [fullName]);
		const { isOverflowing: isHeaderNameTruncated } = useElementOverflow(headerNameEl, "x", [fullName]);
		const { isOverflowing: isHeaderEmailTruncated } = useElementOverflow(headerEmailEl, "x", [email]);
		const showNameTooltip = computed(() => !isOpen.value && (props.isCollapsed || isNameTruncated.value));
		const showCloudConsole = computed(() => settingsStore.isCloudDeployment && hasPermission(["instanceOwner"]));
		const accountEl = ref();
		const cloudConsoleCoachmark = useCloudConsoleCoachmark();
		const isCoachmarkOpen = computed(() => cloudConsoleCoachmark.shouldShow.value && !isOpen.value);
		const spotlightCloudConsole = ref(false);
		watch(isOpen, (open) => {
			if (open) {
				cloudConsoleCoachmark.dismiss();
				return;
			}
			spotlightCloudConsole.value = false;
		});
		function onCoachmarkShowMe() {
			spotlightCloudConsole.value = true;
			isOpen.value = true;
		}
		const whatsNewArticles = computed(() => versionsStore.whatsNewArticles);
		const firstUnreadArticle = computed(() => whatsNewArticles.value.find((article) => !versionsStore.isWhatsNewArticleRead(article.id)));
		const hasWhatsNew = computed(() => whatsNewArticles.value.length > 0 || versionsStore.hasVersionUpdates);
		const hasUnread = computed(() => firstUnreadArticle.value !== void 0 || versionsStore.hasVersionUpdates);
		const helpEntries = computed(() => [
			{
				id: "quickstart",
				testId: "main-sidebar-help-quickstart",
				label: i18n.baseText("mainSidebar.helpMenuItems.quickstart"),
				icon: {
					type: "icon",
					value: "video"
				},
				data: { href: EXTERNAL_LINKS.QUICKSTART_VIDEO }
			},
			{
				id: "docs",
				testId: "main-sidebar-help-docs",
				label: i18n.baseText("mainSidebar.helpMenuItems.documentation"),
				icon: {
					type: "icon",
					value: "book-open"
				},
				data: { href: EXTERNAL_LINKS.DOCUMENTATION }
			},
			{
				id: "forum",
				testId: "main-sidebar-help-forum",
				label: i18n.baseText("mainSidebar.helpMenuItems.forum"),
				icon: {
					type: "icon",
					value: "book"
				},
				data: { href: EXTERNAL_LINKS.FORUM }
			},
			{
				id: "examples",
				testId: "main-sidebar-help-examples",
				label: i18n.baseText("mainSidebar.helpMenuItems.course"),
				icon: {
					type: "icon",
					value: "graduation-cap"
				},
				data: { href: EXTERNAL_LINKS.COURSES }
			},
			...settingsStore.isCloudDeployment ? [{
				id: "contact-support",
				testId: "main-sidebar-help-contact-support",
				label: i18n.baseText("mainSidebar.helpMenuItems.contactSupport"),
				icon: {
					type: "icon",
					value: "life-buoy"
				},
				data: { href: EXTERNAL_LINKS.SUPPORT }
			}] : [],
			{
				id: "report-bug",
				testId: "main-sidebar-help-report-bug",
				label: i18n.baseText("mainSidebar.helpMenuItems.reportBug"),
				icon: {
					type: "icon",
					value: "bug"
				},
				data: { href: getReportingURL() }
			},
			{
				id: "about",
				testId: "main-sidebar-help-about",
				divided: true,
				label: i18n.baseText("mainSidebar.aboutN8n"),
				icon: {
					type: "icon",
					value: "info"
				},
				data: { caption: i18n.baseText("mainSidebar.accountMenu.version", { interpolate: { version: rootStore.versionCli } }) }
			}
		]);
		function track(item) {
			telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_CLICKED_ACCOUNT_MENU_ITEM, {
				item,
				sidebar_collapsed: props.isCollapsed
			});
		}
		function onCloudConsole() {
			track("cloud_console");
			pageRedirectionHelper.goToDashboard();
		}
		function onPersonalSettings() {
			track("personal_settings");
			router.push({ name: VIEWS.PERSONAL_SETTINGS });
		}
		function onWhatsNew() {
			track("whats_new");
			const article = firstUnreadArticle.value ?? whatsNewArticles.value[0];
			if (article) {
				telemetry.track("User clicked on what's new section", { article_id: article.id });
				uiStore.openModalWithData({
					name: WHATS_NEW_MODAL_KEY,
					data: { articleId: article.id }
				});
				return;
			}
			uiStore.openModal(VERSIONS_MODAL_KEY);
		}
		function onHelpSelect(id) {
			telemetry.track("User clicked help resource", {
				type: id,
				workflow_id: workflowDocumentStore.value.workflowId
			});
			if (id === "about") {
				uiStore.openModal(ABOUT_MODAL_KEY);
				return;
			}
			const href = helpEntries.value.find((entry) => entry.id === id)?.data?.href;
			if (href) window.open(href, "_blank", "noopener");
		}
		function onSignOut() {
			track("sign_out");
			router.push({ name: VIEWS.SIGNOUT });
		}
		useKeybindings({ ctrl_alt_o: () => onHelpSelect("about") });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "accountEl",
				ref: accountEl,
				class: normalizeClass([_ctx.$style.account, { [_ctx.$style.collapsed]: __props.isCollapsed }]),
				"data-test-id": "main-sidebar-account"
			}, [createVNode(MainSidebarCloudConsoleCoachmark_default, {
				open: isCoachmarkOpen.value,
				reference: accountEl.value,
				"show-whats-new": hasWhatsNew.value,
				"has-unread": hasUnread.value,
				onShowMe: onCoachmarkShowMe,
				onDismiss: unref(cloudConsoleCoachmark).dismiss
			}, null, 8, [
				"open",
				"reference",
				"show-whats-new",
				"has-unread",
				"onDismiss"
			]), createVNode(unref(N8nTooltip_default), {
				disabled: !showNameTooltip.value,
				content: fullName.value,
				placement: "right",
				"show-after": 500
			}, {
				default: withCtx(() => [createVNode(unref(DropdownMenu_default), {
					modelValue: isOpen.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isOpen.value = $event),
					modal: false,
					items: [],
					placement: __props.isCollapsed ? "right-end" : "top-start",
					width: "var(--spacing--5xl)",
					"extra-popper-class": _ctx.$style.menu,
					"content-test-id": "main-sidebar-account-menu"
				}, {
					trigger: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.trigger),
						"aria-label": __props.isCollapsed ? fullName.value : void 0,
						"data-test-id": "main-sidebar-account-trigger"
					}, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.avatar) }, [createVNode(unref(N8nAvatar_default), {
						"first-name": user.value?.firstName,
						"last-name": user.value?.lastName,
						size: __props.isCollapsed ? "small" : "xxsmall"
					}, null, 8, [
						"first-name",
						"last-name",
						"size"
					]), hasUnread.value ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass([_ctx.$style.dot, _ctx.$style.unreadDot]),
						"data-test-id": "main-sidebar-account-unread"
					}, null, 2)) : createCommentVNode("", true)], 2), !__props.isCollapsed ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("span", {
						ref_key: "nameEl",
						ref: nameEl,
						class: normalizeClass(_ctx.$style.name),
						"data-test-id": "main-sidebar-account-name"
					}, toDisplayString(fullName.value), 3), createVNode(unref(N8nIcon_default), {
						icon: "chevrons-up-down",
						size: "large",
						class: normalizeClass(_ctx.$style.chevron)
					}, null, 8, ["class"])], 64)) : createCommentVNode("", true)], 10, _hoisted_1$1)]),
					content: withCtx(() => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.header),
						"data-test-id": "main-sidebar-account-header"
					}, [createVNode(unref(N8nAvatar_default), {
						"first-name": user.value?.firstName,
						"last-name": user.value?.lastName,
						size: "small"
					}, null, 8, ["first-name", "last-name"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.identity) }, [createVNode(unref(N8nTooltip_default), {
						disabled: !unref(isHeaderNameTruncated),
						content: fullName.value,
						placement: "top-start",
						"show-after": 500
					}, {
						default: withCtx(() => [createBaseVNode("span", {
							ref_key: "headerNameEl",
							ref: headerNameEl,
							class: normalizeClass(_ctx.$style.line),
							"data-test-id": "main-sidebar-account-header-name"
						}, [createVNode(unref(N8nText_default), {
							size: "medium",
							bold: "",
							color: "text-dark"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(fullName.value), 1)]),
							_: 1
						})], 2)]),
						_: 1
					}, 8, ["disabled", "content"]), createVNode(unref(N8nTooltip_default), {
						disabled: !unref(isHeaderEmailTruncated),
						content: email.value,
						placement: "top-start",
						"show-after": 500
					}, {
						default: withCtx(() => [createBaseVNode("span", {
							ref_key: "headerEmailEl",
							ref: headerEmailEl,
							class: normalizeClass(_ctx.$style.line),
							"data-test-id": "main-sidebar-account-header-email"
						}, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(email.value), 1)]),
							_: 1
						})], 2)]),
						_: 1
					}, 8, ["disabled", "content"])], 2)], 2), createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.items),
						"data-menu-items": ""
					}, [
						showCloudConsole.value ? (openBlock(), createBlock(unref(DropdownMenuItem_default), {
							key: 0,
							id: "cloud-console",
							"test-id": "main-sidebar-account-cloud-console",
							class: normalizeClass({ [_ctx.$style.spotlight]: spotlightCloudConsole.value }),
							label: unref(i18n).baseText("mainSidebar.cloudConsole"),
							icon: {
								type: "icon",
								value: "cloud"
							},
							onSelect: onCloudConsole
						}, {
							"item-trailing": withCtx(({ ui }) => [createVNode(unref(N8nIcon_default), {
								icon: "external-link",
								size: "small",
								class: normalizeClass([ui.class, _ctx.$style.external])
							}, null, 8, ["class"])]),
							_: 1
						}, 8, ["class", "label"])) : createCommentVNode("", true),
						createVNode(unref(DropdownMenuItem_default), {
							id: "personal-settings",
							"test-id": "main-sidebar-account-personal-settings",
							divided: showCloudConsole.value,
							label: unref(i18n).baseText("mainSidebar.personalSettings"),
							icon: {
								type: "icon",
								value: "circle-user-round"
							},
							onSelect: onPersonalSettings
						}, null, 8, ["divided", "label"]),
						hasWhatsNew.value ? (openBlock(), createBlock(unref(DropdownMenuItem_default), {
							key: 1,
							id: "whats-new",
							"test-id": "main-sidebar-account-whats-new",
							label: unref(i18n).baseText("mainSidebar.whatsNew"),
							icon: {
								type: "icon",
								value: "bell"
							},
							onSelect: onWhatsNew
						}, {
							"item-trailing": withCtx(({ ui }) => [hasUnread.value ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass([ui.class, _ctx.$style.dot]),
								"data-test-id": "main-sidebar-account-whats-new-unread"
							}, null, 2)) : createCommentVNode("", true)]),
							_: 1
						}, 8, ["label"])) : createCommentVNode("", true),
						createVNode(unref(DropdownMenuItem_default), {
							id: "help",
							"test-id": "main-sidebar-account-help",
							label: unref(i18n).baseText("mainSidebar.help"),
							icon: {
								type: "icon",
								value: "circle-help"
							},
							children: helpEntries.value,
							onSelect: onHelpSelect
						}, {
							"item-trailing": withCtx(({ item, ui }) => [item.data?.caption ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								size: "small",
								color: "text-light",
								class: normalizeClass([ui.class, _ctx.$style.caption])
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.data.caption), 1)]),
								_: 2
							}, 1032, ["class"])) : item.data?.href ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 1,
								icon: "external-link",
								size: "small",
								class: normalizeClass([ui.class, _ctx.$style.external])
							}, null, 8, ["class"])) : createCommentVNode("", true)]),
							_: 1
						}, 8, ["label", "children"]),
						createVNode(unref(DropdownMenuItem_default), {
							id: "sign-out",
							"test-id": "main-sidebar-log-out",
							divided: "",
							label: unref(i18n).baseText("auth.signout"),
							icon: {
								type: "icon",
								value: "log-out"
							},
							onSelect: onSignOut
						}, null, 8, ["label"])
					], 2)]),
					_: 1
				}, 8, [
					"modelValue",
					"placement",
					"extra-popper-class"
				])]),
				_: 1
			}, 8, ["disabled", "content"])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	account: "_account_1o84v_456",
	collapsed: "_collapsed_1o84v_463",
	trigger: "_trigger_1o84v_470",
	chevron: "_chevron_1o84v_489",
	avatar: "_avatar_1o84v_517",
	dot: "_dot_1o84v_531",
	unreadDot: "_unreadDot_1o84v_538",
	name: "_name_1o84v_549",
	menu: "_menu_1o84v_571",
	header: "_header_1o84v_575",
	identity: "_identity_1o84v_584",
	line: "_line_1o84v_595",
	items: "_items_1o84v_603",
	external: "_external_1o84v_610",
	spotlight: "_spotlight_1o84v_614",
	caption: "_caption_1o84v_633",
	shimmer: "_shimmer_1o84v_1",
	spin: "_spin_1o84v_1",
	"skeleton-pulse": "_skeleton-pulse_1o84v_1",
	opacityPulse: "_opacityPulse_1o84v_1",
	popoverIn: "_popoverIn_1o84v_1",
	fadeIn: "_fadeIn_1o84v_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1o84v_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1o84v_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1o84v_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1o84v_1",
	blurSwapIn: "_blurSwapIn_1o84v_1",
	blurSwapOut: "_blurSwapOut_1o84v_1",
	pulse: "_pulse_1o84v_1",
	pulseGlow: "_pulseGlow_1o84v_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1o84v_1",
	fade: "_fade_1o84v_1",
	fadeInUp: "_fadeInUp_1o84v_1",
	fadeInDown: "_fadeInDown_1o84v_1",
	fadeInLeft: "_fadeInLeft_1o84v_1",
	fadeInRight: "_fadeInRight_1o84v_1",
	fadeOut: "_fadeOut_1o84v_1",
	fadeOutDown: "_fadeOutDown_1o84v_1",
	fadeOutUp: "_fadeOutUp_1o84v_1",
	fadeOutLeft: "_fadeOutLeft_1o84v_1",
	fadeOutRight: "_fadeOutRight_1o84v_1",
	ping: "_ping_1o84v_1",
	blinkBackground: "_blinkBackground_1o84v_1",
	typingBlink: "_typingBlink_1o84v_1"
} }]]);
// src/app/components/MainSidebarSourceControl.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MainSidebarSourceControl_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MainSidebarSourceControl",
	props: { isCollapsed: { type: Boolean } },
	setup(__props) {
		const sourceControlStore = useSourceControlStore();
		const projectStore = useProjectsStore();
		const { isEnabled: isPromotionsEnabled } = usePromotionsEnabled();
		const i18n = useI18n();
		const route = useRoute();
		const router = useRouter();
		const tooltipOpenDelay = ref(300);
		const pullReasonId = useId();
		const pushReasonId = useId();
		const currentBranch = computed(() => {
			return sourceControlStore.preferences.branchName;
		});
		const hasPushPermission = computed(() => {
			return hasPermission(["rbac"], { rbac: { scope: "sourceControl:push" } }) || projectStore.myProjects.some((project) => project.type === "team" && getResourcePermissions(project?.scopes)?.sourceControl?.push);
		});
		const hasPullPermission = computed(() => {
			return hasPermission(["rbac"], { rbac: { scope: "sourceControl:pull" } });
		});
		const sourceControlAvailable = computed(() => sourceControlStore.isEnterpriseSourceControlEnabled && !isPromotionsEnabled.value && (hasPullPermission.value || hasPushPermission.value));
		function getAccessibleTextColor(backgroundColor) {
			const hex = backgroundColor.replace("#", "");
			const r = parseInt(hex.slice(0, 2), 16) / 255;
			const g = parseInt(hex.slice(2, 4), 16) / 255;
			const b = parseInt(hex.slice(4, 6), 16) / 255;
			const getLuminance = (channel) => {
				return channel <= .03928 ? channel / 12.92 : Math.pow((channel + .055) / 1.055, 2.4);
			};
			return .2126 * getLuminance(r) + .7152 * getLuminance(g) + .0722 * getLuminance(b) > .5 ? "#000000" : "#ffffff";
		}
		const accessibleTextColor = computed(() => {
			return getAccessibleTextColor(sourceControlStore.preferences.branchColor);
		});
		async function pushWorkfolder() {
			router.push({ query: {
				...route.query,
				sourceControl: "push"
			} });
		}
		function pullWorkfolder() {
			router.push({ query: {
				...route.query,
				sourceControl: "pull"
			} });
		}
		return (_ctx, _cache) => {
			return sourceControlAvailable.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass({
					[_ctx.$style.sync]: true,
					[_ctx.$style.collapsed]: __props.isCollapsed,
					[_ctx.$style.isConnected]: unref(sourceControlStore).isEnterpriseSourceControlEnabled
				}),
				"data-test-id": "main-sidebar-source-control"
			}, [unref(sourceControlStore).preferences.connected && unref(sourceControlStore).preferences.branchName ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.connected),
				"data-test-id": "main-sidebar-source-control-connected"
			}, [__props.isCollapsed ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 0,
				"show-after": tooltipOpenDelay.value,
				placement: "right",
				"avoid-collisions": false
			}, {
				content: withCtx(() => [createBaseVNode("div", null, toDisplayString(currentBranch.value), 1)]),
				default: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.icon),
					style: normalizeStyle({
						color: accessibleTextColor.value,
						background: unref(sourceControlStore).preferences.branchColor
					})
				}, [createVNode(unref(N8nIcon_default), {
					icon: "git-branch",
					size: "small"
				})], 6)]),
				_: 1
			}, 8, ["show-after"])) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.icon),
				style: normalizeStyle({
					color: accessibleTextColor.value,
					background: unref(sourceControlStore).preferences.branchColor
				})
			}, [createVNode(unref(N8nIcon_default), {
				icon: "git-branch",
				size: "small"
			}), createVNode(unref(N8nText_default), {
				bold: "",
				size: "small",
				class: normalizeClass(_ctx.$style.branchName)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(currentBranch.value), 1)]),
				_: 1
			}, 8, ["class"])], 6)), createBaseVNode("div", { class: normalizeClass(_ctx.$style.buttonContainer) }, [
				createVNode(unref(N8nTooltip_default), {
					disabled: !__props.isCollapsed && hasPullPermission.value,
					"as-child": "",
					"show-after": tooltipOpenDelay.value,
					placement: __props.isCollapsed ? "right" : "top"
				}, {
					content: withCtx(() => [createBaseVNode("div", null, toDisplayString(!hasPullPermission.value ? unref(i18n).baseText("settings.sourceControl.button.pull.forbidden") : unref(i18n).baseText("settings.sourceControl.button.pull")), 1)]),
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "xsmall",
						"data-test-id": "main-sidebar-source-control-pull",
						icon: "arrow-down",
						disabled: !hasPullPermission.value,
						"focusable-when-disabled": "",
						"aria-describedby": !hasPullPermission.value ? unref(pullReasonId) : void 0,
						"aria-label": unref(i18n).baseText("settings.sourceControl.button.pull"),
						label: __props.isCollapsed ? "" : unref(i18n).baseText("settings.sourceControl.button.pull"),
						onClick: pullWorkfolder
					}, null, 8, [
						"disabled",
						"aria-describedby",
						"aria-label",
						"label"
					])]),
					_: 1
				}, 8, [
					"disabled",
					"show-after",
					"placement"
				]),
				!hasPullPermission.value ? (openBlock(), createBlock(unref(VisuallyHidden_default), {
					key: 0,
					id: unref(pullReasonId)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.button.pull.forbidden")), 1)]),
					_: 1
				}, 8, ["id"])) : createCommentVNode("", true),
				createVNode(unref(N8nTooltip_default), {
					disabled: !__props.isCollapsed && !unref(sourceControlStore).preferences.branchReadOnly && hasPushPermission.value,
					"as-child": "",
					"show-after": tooltipOpenDelay.value,
					placement: __props.isCollapsed ? "right" : "top"
				}, {
					content: withCtx(() => [createBaseVNode("div", null, toDisplayString(unref(sourceControlStore).preferences.branchReadOnly || !hasPushPermission.value ? unref(i18n).baseText("settings.sourceControl.button.push.forbidden") : unref(i18n).baseText("settings.sourceControl.button.push")), 1)]),
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						size: "xsmall",
						"data-test-id": "main-sidebar-source-control-push",
						icon: "arrow-up",
						label: __props.isCollapsed ? "" : unref(i18n).baseText("settings.sourceControl.button.push"),
						disabled: unref(sourceControlStore).preferences.branchReadOnly || !hasPushPermission.value,
						"focusable-when-disabled": "",
						"aria-describedby": unref(sourceControlStore).preferences.branchReadOnly || !hasPushPermission.value ? unref(pushReasonId) : void 0,
						"aria-label": unref(i18n).baseText("settings.sourceControl.button.push"),
						onClick: pushWorkfolder
					}, null, 8, [
						"label",
						"disabled",
						"aria-describedby",
						"aria-label"
					])]),
					_: 1
				}, 8, [
					"disabled",
					"show-after",
					"placement"
				]),
				unref(sourceControlStore).preferences.branchReadOnly || !hasPushPermission.value ? (openBlock(), createBlock(unref(VisuallyHidden_default), {
					key: 1,
					id: unref(pushReasonId)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.sourceControl.button.push.forbidden")), 1)]),
					_: 1
				}, 8, ["id"])) : createCommentVNode("", true)
			], 2)], 2)) : createCommentVNode("", true)], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	sync: "_sync_zvc60_1",
	collapsed: "_collapsed_zvc60_8",
	icon: "_icon_zvc60_12",
	buttonContainer: "_buttonContainer_zvc60_22",
	connected: "_connected_zvc60_28",
	branchName: "_branchName_zvc60_36"
} }]]);
// src/features/collaboration/projects/composables/useFavoriteNavItems.ts
init_runtime_core_esm_bundler();
function useFavoriteNavItems() {
	const favoritesStore = useFavoritesStore();
	const projectsStore = useProjectsStore();
	const favoriteWorkflowItems = computed(() => favoritesStore.favorites.filter((f) => f.resourceType === "workflow").map((f) => ({
		menuItem: {
			id: `favorite-workflow-${f.resourceId}`,
			label: f.resourceName,
			icon: "log-in",
			route: { to: {
				name: VIEWS.WORKFLOW,
				params: { workflowId: f.resourceId }
			} }
		},
		resourceId: f.resourceId,
		resourceType: "workflow"
	})));
	const favoriteProjectItems = computed(() => favoritesStore.favorites.filter((f) => f.resourceType === "project").map((f) => {
		const project = projectsStore.myProjects.find((p) => p.id === f.resourceId);
		return {
			menuItem: {
				id: f.resourceId,
				label: f.resourceName,
				icon: project?.icon ?? DEFAULT_PROJECT_ICON,
				route: { to: {
					name: VIEWS.PROJECTS_WORKFLOWS,
					params: { projectId: f.resourceId }
				} }
			},
			resourceId: f.resourceId,
			resourceType: "project"
		};
	}));
	const favoriteDataTableItems = computed(() => favoritesStore.favorites.filter((f) => f.resourceType === "dataTable" && f.resourceProjectId).map((f) => ({
		menuItem: {
			id: `favorite-datatable-${f.resourceId}`,
			label: f.resourceName,
			icon: "table",
			route: { to: {
				name: DATA_TABLE_DETAILS,
				params: {
					projectId: f.resourceProjectId,
					id: f.resourceId
				}
			} }
		},
		resourceId: f.resourceId,
		resourceType: "dataTable"
	})));
	const favoriteFolderItems = computed(() => favoritesStore.favorites.filter((f) => f.resourceType === "folder" && f.resourceProjectId).map((f) => ({
		menuItem: {
			id: `favorite-folder-${f.resourceId}`,
			label: f.resourceName,
			icon: "folder",
			route: { to: { ...f.folderResourceType === "agent" ? {
				name: PROJECT_AGENTS,
				params: { projectId: f.resourceProjectId },
				query: { folderId: f.resourceId }
			} : {
				name: VIEWS.PROJECTS_FOLDERS,
				params: {
					projectId: f.resourceProjectId,
					folderId: f.resourceId
				}
			} } }
		},
		resourceId: f.resourceId,
		resourceType: "folder"
	})));
	const favoriteAgentItems = computed(() => favoritesStore.favorites.filter((f) => f.resourceType === "agent" && f.resourceProjectId).map((f) => ({
		menuItem: {
			id: `favorite-agent-${f.resourceId}`,
			label: f.resourceName,
			icon: "robot",
			route: { to: {
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: f.resourceProjectId,
					agentId: f.resourceId
				}
			} }
		},
		resourceId: f.resourceId,
		resourceType: "agent"
	})));
	const favoriteGroups = computed(() => {
		const groups = [];
		if (favoriteProjectItems.value.length > 0) groups.push({
			type: "project",
			items: favoriteProjectItems.value
		});
		if (favoriteFolderItems.value.length > 0) groups.push({
			type: "folder",
			items: favoriteFolderItems.value
		});
		if (favoriteWorkflowItems.value.length > 0) groups.push({
			type: "workflow",
			items: favoriteWorkflowItems.value
		});
		if (favoriteDataTableItems.value.length > 0) groups.push({
			type: "dataTable",
			items: favoriteDataTableItems.value
		});
		if (favoriteAgentItems.value.length > 0) groups.push({
			type: "agent",
			items: favoriteAgentItems.value
		});
		return groups;
	});
	const activeTabId = computed(() => {
		const id = projectsStore.projectNavActiveId;
		return (Array.isArray(id) ? id[0] : id) ?? void 0;
	});
	function onFavoriteProjectClick(itemId) {
		const project = projectsStore.myProjects.find((p) => p.id === itemId);
		if (project) projectsStore.setCurrentProject(project);
	}
	function onFavoriteWorkflowClick() {
		projectsStore.setCurrentProject(null);
	}
	async function onUnpinFavorite(resourceId, resourceType) {
		await favoritesStore.toggleFavorite(resourceId, resourceType);
	}
	return {
		favoriteWorkflowItems,
		favoriteProjectItems,
		favoriteDataTableItems,
		favoriteFolderItems,
		favoriteAgentItems,
		favoriteGroups,
		activeTabId,
		onFavoriteProjectClick,
		onFavoriteWorkflowClick,
		onUnpinFavorite
	};
}
// src/features/agents/n8nChatPage/useRecentChats.ts
init_runtime_core_esm_bundler();
var asRouteParam = (value) => typeof value === "string" ? value : void 0;
/**
* The sidebar recent-chats list merges Instance AI threads with agent n8n Chat threads.
* Agent threads stay out while n8n Chat is unavailable for this user.
* Assistant agent threads merge in while the Assistant agent is on.
*/
function useRecentChats() {
	const route = useRoute();
	const isAgentsN8nChatAvailable = useAgentsN8nChatAvailable();
	const instanceAiStore = useInstanceAiStore();
	const agentThreadsStore = useAgentN8nChatThreadsStore();
	const assistantAgentThreadsStore = useAssistantAgentThreadsStore();
	const instanceAiSettingsStore = useInstanceAiSettingsStore();
	const openThreadId = computed(() => {
		if (route.name === "InstanceAiThread") return asRouteParam(route.params.threadId);
		if (route.name === "AgentN8nChatView") return asRouteParam(route.params.agentThreadId);
	});
	return { recentChats: computed(() => mergeRecentChats(instanceAiStore.threads, isAgentsN8nChatAvailable.value ? agentThreadsStore.knownThreads : [], {
		limit: 5,
		openThreadId: openThreadId.value,
		assistantAgentThreads: instanceAiSettingsStore.isAssistantAgentEnabled ? assistantAgentThreadsStore.knownThreads : []
	})) };
}
// src/features/collaboration/projects/components/ProjectNavigation.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["onClick"];
var _hoisted_2 = ["aria-label", "onClick"];
var _hoisted_3 = ["aria-expanded"];
var PROJECTS_COLLAPSED_KEY = "n8n:sidebar:projects-collapsed";
var INSTANCE_AI_CHATS_COLLAPSED_KEY = "n8n:sidebar:instance-ai-chats-collapsed";
var SIDEBAR_HINT_SIDE_OFFSET = 13;
var ProjectNavigation_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectNavigation",
	props: {
		collapsed: { type: Boolean },
		planName: {}
	},
	setup(__props) {
		const props = __props;
		const locale = useI18n();
		const route = useRoute();
		const globalEntityCreation = useGlobalEntityCreation();
		const projectsStore = useProjectsStore();
		const inboxStore = useInboxStore();
		const settingsStore = useSettingsStore();
		const usersStore = useUsersStore();
		const favoritesStore = useFavoritesStore();
		const instanceAiStore = useInstanceAiStore();
		const agentThreadsStore = useAgentN8nChatThreadsStore();
		const isAgentsN8nChatEntry = useAgentsN8nChatEntry();
		const isAgentsN8nChatAvailable = useAgentsN8nChatAvailable();
		const assistantAgentThreadsStore = useAssistantAgentThreadsStore();
		const instanceAiSettingsStore = useInstanceAiSettingsStore();
		const agentTelemetry = useAgentTelemetry();
		const { favoriteGroups, activeTabId, onFavoriteProjectClick, onFavoriteWorkflowClick, onUnpinFavorite } = useFavoriteNavItems();
		const displayProjects = computed(() => globalEntityCreation.displayProjects.value);
		const isFoldersFeatureEnabled = computed(() => settingsStore.isFoldersFeatureEnabled);
		const isChatLinkAvailable = computed(() => settingsStore.isChatFeatureEnabled && hasPermission(["rbac"], { rbac: { scope: "chatHub:message" } }));
		const isInstanceAiNavVisible = useInstanceAiAvailable();
		const hasMultipleVerifiedUsers = computed(() => usersStore.allUsers.filter((user) => !user.isPendingUser).length > 1);
		const FAVORITES_COLLAPSED_KEY = computed(() => `n8n:sidebar:${usersStore.currentUser?.id ?? "anonymous"}:favorites-collapsed`);
		const favoritesCollapsed = ref(localStorage.getItem(FAVORITES_COLLAPSED_KEY.value) === "true");
		const projectsCollapsed = ref(localStorage.getItem(PROJECTS_COLLAPSED_KEY) === "true");
		const instanceAiChatsCollapsed = ref(localStorage.getItem(INSTANCE_AI_CHATS_COLLAPSED_KEY) === "true");
		watch(isInstanceAiNavVisible, (visible) => {
			if (visible) instanceAiStore.loadThreads();
		}, { immediate: true });
		watch([isInstanceAiNavVisible, isAgentsN8nChatAvailable], ([visible, available]) => {
			if (visible && available) agentThreadsStore.fetchRecent(10);
		}, { immediate: true });
		watch([isInstanceAiNavVisible, () => instanceAiSettingsStore.isAssistantAgentEnabled], ([visible, enabled]) => {
			if (visible && enabled) assistantAgentThreadsStore.fetchRecent();
		}, { immediate: true });
		const { onDocumentVisible } = useDocumentVisibility();
		onDocumentVisible(() => {
			if (!isInstanceAiNavVisible.value) return;
			instanceAiStore.loadThreads();
			if (isAgentsN8nChatAvailable.value) agentThreadsStore.fetchRecent(10);
			if (instanceAiSettingsStore.isAssistantAgentEnabled) assistantAgentThreadsStore.fetchRecent();
		});
		watch(favoritesCollapsed, (val) => localStorage.setItem(FAVORITES_COLLAPSED_KEY.value, String(val)));
		watch(projectsCollapsed, (val) => localStorage.setItem(PROJECTS_COLLAPSED_KEY, String(val)));
		watch(instanceAiChatsCollapsed, (val) => localStorage.setItem(INSTANCE_AI_CHATS_COLLAPSED_KEY, String(val)));
		const home = computed(() => ({
			id: "home",
			label: locale.baseText("projects.menu.overview"),
			icon: "house",
			route: { to: { name: VIEWS.HOMEPAGE } }
		}));
		const shared = computed(() => ({
			id: "shared",
			label: locale.baseText("projects.menu.shared"),
			icon: "share",
			route: { to: { name: VIEWS.SHARED_WITH_ME } }
		}));
		const getProjectMenuItem = (project) => ({
			id: project.id,
			label: project.name ?? "",
			icon: project.icon ?? DEFAULT_PROJECT_ICON,
			route: { to: {
				name: VIEWS.PROJECTS_WORKFLOWS,
				params: { projectId: project.id }
			} }
		});
		const personalProject = computed(() => ({
			id: projectsStore.personalProject?.id ?? "",
			label: locale.baseText("projects.menu.personal"),
			icon: "user",
			route: { to: {
				name: VIEWS.PROJECTS_WORKFLOWS,
				params: { projectId: projectsStore.personalProject?.id }
			} }
		}));
		const hasFavorites = computed(() => favoritesStore.favorites.length > 0);
		const instanceAi = computed(() => ({
			id: "instance-ai",
			icon: isAgentsN8nChatEntry.value ? "message-square-plus" : "n8n-assistant",
			label: isAgentsN8nChatEntry.value ? locale.baseText("instanceAi.thread.new") : locale.baseText("projects.menu.instanceAi"),
			route: { to: { name: INSTANCE_AI_VIEW } }
		}));
		function onNewChatClick() {
			agentTelemetry.trackClickedSidebarItem({ item: "new_chat" });
		}
		const isInstanceAiThreadView = computed(() => route.name === INSTANCE_AI_THREAD_VIEW);
		const isAgentN8nChatThreadView = computed(() => route.name === "AgentN8nChatView" && typeof route.params.agentThreadId === "string");
		const { recentChats } = useRecentChats();
		const sidebarActiveTabId = computed(() => isInstanceAiThreadView.value ? void 0 : activeTabId.value);
		const CHAT_MENU_ITEM_ID_PREFIX = {
			assistant: "instance-ai-thread-",
			"assistant-agent": "assistant-agent-thread-",
			agent: "agent-n8n-chat-thread-"
		};
		const getChatMenuItem = (item) => ({
			id: `${CHAT_MENU_ITEM_ID_PREFIX[item.kind]}${item.thread.id}`,
			icon: "message-circle",
			label: chatItemTitle(item, locale),
			route: { to: chatItemRoute(item) }
		});
		function onChatItemClick(item) {
			agentTelemetry.trackClickedSidebarItem({
				item: "chat",
				chatType: item.kind === "agent" ? "agent" : "assistant"
			});
		}
		const isInboxVisible = computed(() => inboxStore.enabled);
		function refreshInboxCount() {
			if (isInboxVisible.value && !isInboxRoute(route)) inboxStore.fetchSummary();
		}
		watch(isInboxVisible, refreshInboxCount, { immediate: true });
		onDocumentVisible(refreshInboxCount);
		const inbox = computed(() => ({
			id: "inbox",
			icon: "inbox",
			label: locale.baseText("inbox.title"),
			route: { to: { name: INBOX_VIEW } }
		}));
		const chat = computed(() => ({
			id: "chat",
			icon: "message-circle",
			label: locale.baseText("projects.menu.chat"),
			position: "bottom",
			route: { to: { name: CHAT_VIEW } }
		}));
		/** A pull or an applied package can create and delete projects behind the sidebar. */
		async function reloadMyProjects() {
			await projectsStore.getMyProjects();
		}
		onBeforeMount(async () => {
			await usersStore.fetchUsers({
				filter: { isPending: false },
				take: 2
			});
			sourceControlEventBus.on("pull", reloadMyProjects);
			promotionEventBus.on("applied", reloadMyProjects);
			promotionEventBus.on("projectRemoved", reloadMyProjects);
		});
		onBeforeUnmount(() => {
			sourceControlEventBus.off("pull", reloadMyProjects);
			promotionEventBus.off("applied", reloadMyProjects);
			promotionEventBus.off("projectRemoved", reloadMyProjects);
		});
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.projects) }, [
				createBaseVNode("div", { class: normalizeClass([_ctx.$style.home, props.collapsed ? _ctx.$style.collapsed : ""]) }, [
					unref(isInstanceAiNavVisible) ? (openBlock(), createBlock(N8nChatHintPopover_default, {
						key: 0,
						hint: "new_chat_sidebar",
						active: unref(isAgentsN8nChatAvailable) && !props.collapsed,
						title: unref(locale).baseText("agents.n8nChatHint.newChatSidebar.title"),
						body: unref(locale).baseText("agents.n8nChatHint.newChatSidebar.body"),
						side: "right",
						"side-offset": SIDEBAR_HINT_SIDE_OFFSET
					}, {
						default: withCtx(() => [createVNode(unref(N8nMenuItem_default), {
							item: instanceAi.value,
							compact: props.collapsed,
							active: unref(activeTabId) === "instance-ai" && !isInstanceAiThreadView.value && !isAgentN8nChatThreadView.value,
							class: normalizeClass({ [_ctx.$style.instanceAiParentInactive]: isInstanceAiThreadView.value || isAgentN8nChatThreadView.value }),
							"data-test-id": "project-instance-ai-menu-item",
							onClick: onNewChatClick
						}, null, 8, [
							"item",
							"compact",
							"active",
							"class"
						])]),
						_: 1
					}, 8, [
						"active",
						"title",
						"body"
					])) : createCommentVNode("", true),
					createVNode(unref(N8nMenuItem_default), {
						item: home.value,
						compact: props.collapsed,
						active: sidebarActiveTabId.value === "home",
						"data-test-id": "project-home-menu-item"
					}, null, 8, [
						"item",
						"compact",
						"active"
					]),
					unref(projectsStore).personalProject?.id && (unref(projectsStore).isTeamProjectFeatureEnabled || isFoldersFeatureEnabled.value) ? (openBlock(), createBlock(unref(N8nMenuItem_default), {
						key: 1,
						item: personalProject.value,
						compact: props.collapsed,
						active: sidebarActiveTabId.value === personalProject.value.id,
						"data-test-id": "project-personal-menu-item"
					}, null, 8, [
						"item",
						"compact",
						"active"
					])) : createCommentVNode("", true),
					(unref(projectsStore).isTeamProjectFeatureEnabled || isFoldersFeatureEnabled.value) && hasMultipleVerifiedUsers.value ? (openBlock(), createBlock(unref(N8nMenuItem_default), {
						key: 2,
						item: shared.value,
						compact: props.collapsed,
						active: sidebarActiveTabId.value === "shared",
						"data-test-id": "project-shared-menu-item"
					}, null, 8, [
						"item",
						"compact",
						"active"
					])) : createCommentVNode("", true),
					isInboxVisible.value ? (openBlock(), createBlock(unref(N8nMenuItem_default), {
						key: 3,
						item: inbox.value,
						count: unref(inboxStore).openCount ?? void 0,
						compact: props.collapsed,
						active: sidebarActiveTabId.value === "inbox",
						"data-test-id": "project-inbox-menu-item"
					}, null, 8, [
						"item",
						"count",
						"compact",
						"active"
					])) : createCommentVNode("", true),
					isChatLinkAvailable.value ? (openBlock(), createBlock(unref(N8nMenuItem_default), {
						key: 4,
						item: chat.value,
						compact: props.collapsed,
						active: sidebarActiveTabId.value === "chat",
						"data-test-id": "project-chat-menu-item"
					}, null, 8, [
						"item",
						"compact",
						"active"
					])) : createCommentVNode("", true)
				], 2),
				hasFavorites.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [!props.collapsed ? (openBlock(), createElementBlock("button", {
					key: 0,
					class: normalizeClass(_ctx.$style.sectionHeader),
					onClick: _cache[0] || (_cache[0] = ($event) => favoritesCollapsed.value = !favoritesCollapsed.value)
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					bold: "",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("favorites.menu.title")), 1)]),
					_: 1
				}), createVNode(unref(N8nIcon_default), {
					icon: "chevron-down",
					size: "xsmall",
					class: normalizeClass([_ctx.$style.chevron, favoritesCollapsed.value ? _ctx.$style.chevronCollapsed : ""])
				}, null, 8, ["class"])], 2)) : createCommentVNode("", true), props.collapsed || !favoritesCollapsed.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.projectItems)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(favoriteGroups), (group, groupIndex) => {
					return openBlock(), createElementBlock(Fragment, { key: group.type }, [!props.collapsed && groupIndex > 0 ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.groupSpacer)
					}, null, 2)) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(group.items, (entry) => {
						return openBlock(), createElementBlock("div", {
							key: entry.menuItem.id,
							class: normalizeClass([_ctx.$style.favoriteItem, props.collapsed && _ctx.$style.collapsed]),
							onClick: ($event) => group.type === "project" ? unref(onFavoriteProjectClick)(entry.resourceId) : group.type === "workflow" ? unref(onFavoriteWorkflowClick)() : void 0
						}, [createVNode(unref(N8nMenuItem_default), {
							item: entry.menuItem,
							compact: props.collapsed,
							active: sidebarActiveTabId.value === entry.menuItem.id
						}, null, 8, [
							"item",
							"compact",
							"active"
						]), !props.collapsed ? (openBlock(), createElementBlock("button", {
							key: 0,
							class: normalizeClass(_ctx.$style.unpinButton),
							"aria-label": unref(locale).baseText("favorites.remove"),
							"data-test-id": "favorite-unpin-button",
							onClick: withModifiers(($event) => unref(onUnpinFavorite)(entry.resourceId, entry.resourceType), ["stop", "prevent"])
						}, [createVNode(unref(N8nIcon_default), {
							icon: "x",
							size: "small"
						})], 10, _hoisted_2)) : createCommentVNode("", true)], 10, _hoisted_1);
					}), 128))], 64);
				}), 128))], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
				unref(isInstanceAiNavVisible) && !props.collapsed && unref(recentChats).length > 0 ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.instanceAiSidebar),
					"data-test-id": "instance-ai-sidebar-chats"
				}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.instanceAiChatsHeader) }, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(_ctx.$style.instanceAiChatsToggle),
					"aria-expanded": !instanceAiChatsCollapsed.value,
					onClick: _cache[1] || (_cache[1] = ($event) => instanceAiChatsCollapsed.value = !instanceAiChatsCollapsed.value)
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					bold: "",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("instanceAi.threads.chats")), 1)]),
					_: 1
				}), createVNode(unref(N8nIcon_default), {
					icon: "chevron-down",
					size: 12,
					class: normalizeClass([_ctx.$style.chevron, instanceAiChatsCollapsed.value ? _ctx.$style.chevronCollapsed : ""])
				}, null, 8, ["class"])], 10, _hoisted_3), createVNode(_component_RouterLink, {
					to: { name: unref(INSTANCE_AI_THREADS_VIEW) },
					class: normalizeClass(_ctx.$style.instanceAiChatsViewAll)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("instanceAi.threads.viewAll")), 1)]),
					_: 1
				}, 8, ["to", "class"])], 2), !instanceAiChatsCollapsed.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.instanceAiChatItems)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(recentChats), (item) => {
					return openBlock(), createBlock(unref(N8nMenuItem_default), {
						key: item.thread.id,
						item: getChatMenuItem(item),
						"scroll-label-on-overflow": "",
						onClick: ($event) => onChatItemClick(item)
					}, createSlots({ _: 2 }, [unref(isAgentsN8nChatEntry) ? {
						name: "icon",
						fn: withCtx(() => [createVNode(RecentChatIcon_default, { item }, null, 8, ["item"])]),
						key: "0"
					} : void 0]), 1032, ["item", "onClick"]);
				}), 128))], 2)) : createCommentVNode("", true)], 2)) : createCommentVNode("", true),
				unref(projectsStore).isTeamProjectFeatureEnabled && displayProjects.value.length > 0 ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [!props.collapsed ? (openBlock(), createElementBlock("button", {
					key: 0,
					class: normalizeClass(_ctx.$style.sectionHeader),
					onClick: _cache[2] || (_cache[2] = ($event) => projectsCollapsed.value = !projectsCollapsed.value)
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					bold: "",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(locale).baseText("projects.menu.title")), 1)]),
					_: 1
				}), createVNode(unref(N8nIcon_default), {
					icon: "chevron-down",
					size: "small",
					class: normalizeClass([_ctx.$style.chevron, projectsCollapsed.value ? _ctx.$style.chevronCollapsed : ""])
				}, null, 8, ["class"])], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
				(unref(projectsStore).isTeamProjectFeatureEnabled || isFoldersFeatureEnabled.value) && (!unref(projectsStore).isTeamProjectFeatureEnabled || !projectsCollapsed.value || props.collapsed) ? (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(_ctx.$style.projectItems)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(displayProjects.value, (project) => {
					return openBlock(), createBlock(unref(N8nMenuItem_default), {
						key: project.id,
						class: normalizeClass({ [_ctx.$style.collapsed]: props.collapsed }),
						item: getProjectMenuItem(project),
						compact: props.collapsed,
						active: sidebarActiveTabId.value === project.id,
						"data-test-id": "project-menu-item"
					}, null, 8, [
						"class",
						"item",
						"compact",
						"active"
					]);
				}), 128))], 2)) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	projects: "_projects_15wfv_7",
	plusBtn: "_plusBtn_15wfv_12",
	projectItems: "_projectItems_15wfv_16",
	instanceAiSidebar: "_instanceAiSidebar_15wfv_20",
	instanceAiParentInactive: "_instanceAiParentInactive_15wfv_27",
	instanceAiChatsHeader: "_instanceAiChatsHeader_15wfv_35",
	chevron: "_chevron_15wfv_48",
	instanceAiChatsToggle: "_instanceAiChatsToggle_15wfv_52",
	instanceAiChatsViewAll: "_instanceAiChatsViewAll_15wfv_69",
	upgradeLink: "_upgradeLink_15wfv_94",
	sectionHeader: "_sectionHeader_15wfv_99",
	chevronCollapsed: "_chevronCollapsed_15wfv_130",
	projectsLabel: "_projectsLabel_15wfv_134",
	collapsed: "_collapsed_15wfv_144",
	addFirstProjectBtn: "_addFirstProjectBtn_15wfv_157",
	home: "_home_15wfv_166",
	groupSpacer: "_groupSpacer_15wfv_174",
	favoriteItem: "_favoriteItem_15wfv_178",
	unpinButton: "_unpinButton_15wfv_181"
} }]]);
// src/experiments/sidebarExpanded/useSidebarExpandedExperiment.ts
function useSidebarExpandedExperiment() {
	const posthogStore = usePostHog();
	const uiStore = useUIStore();
	const applyExperiment = () => {
		if (uiStore.sidebarMenuCollapsed === null) {
			const isVariant = posthogStore.getVariant(SIDEBAR_EXPANDED_EXPERIMENT.name) === SIDEBAR_EXPANDED_EXPERIMENT.variant;
			uiStore.sidebarMenuCollapsed = !isVariant;
			if (isVariant) localStorage.setItem(LOCAL_STORAGE_SIDEBAR_WIDTH, "200");
		}
	};
	return { applyExperiment };
}
// src/app/components/MainSidebar.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var MainSidebar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "MainSidebar",
	setup(__props) {
		const cloudPlanStore = useCloudPlanStore();
		const rootStore = useRootStore();
		const settingsStore = useSettingsStore();
		const templatesStore = useTemplatesStore();
		const uiStore = useUIStore();
		const resourceCenterStore = useResourceCenterStore();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const { applyExperiment: applySidebarExpandedExperiment } = useSidebarExpandedExperiment();
		applySidebarExpandedExperiment();
		if (resourceCenterStore.shouldAutoExpandSidebar) {
			if (uiStore.sidebarMenuCollapsed) {
				uiStore.sidebarMenuCollapsed = false;
				localStorage.setItem(LOCAL_STORAGE_SIDEBAR_WIDTH, "200");
			}
			resourceCenterStore.markSidebarAutoExpanded();
		}
		const { isCollapsed, isResizing, sidebarWidth, onResizeStart, onResize, onResizeEnd, toggleCollapse } = useSidebarLayout();
		const { settingsItems } = useSettingsItems();
		const basePath = ref("");
		const scrollAreaRef = ref();
		const hasOverflow = ref(false);
		const hasScrolledFromTop = ref(false);
		let resizeObserver = null;
		const isResourceCenterEnabled = computed(() => resourceCenterStore.isFeatureEnabled());
		const instanceSettingsRoute = computed(() => settingsItems.value.find((item) => item.section !== "personal" && item.route)?.route);
		const mainMenuItems = computed(() => [
			{
				id: "resource-center",
				icon: {
					type: "icon",
					value: "lightbulb",
					color: "primary"
				},
				label: i18n.baseText("experiments.resourceCenter.sidebar"),
				position: "bottom",
				available: isResourceCenterEnabled.value,
				route: { to: { name: VIEWS.RESOURCE_CENTER } }
			},
			{
				id: "templates",
				icon: "grid-2x2",
				label: i18n.baseText("generic.templates"),
				position: "bottom",
				available: settingsStore.isTemplatesEnabled && templatesStore.hasCustomTemplatesHost && !isResourceCenterEnabled.value,
				route: { to: { name: VIEWS.TEMPLATES } }
			},
			{
				id: "templates",
				icon: "grid-2x2",
				label: i18n.baseText("generic.templates"),
				position: "bottom",
				available: settingsStore.isTemplatesEnabled && !templatesStore.hasCustomTemplatesHost && !isResourceCenterEnabled.value,
				link: {
					href: templatesStore.websiteTemplateRepositoryURL,
					target: "_blank"
				}
			},
			{
				id: "insights",
				icon: "chart-column-decreasing",
				label: i18n.baseText("mainSidebar.insights"),
				position: "bottom",
				route: { to: { name: VIEWS.INSIGHTS } },
				available: settingsStore.isModuleActive("insights") && hasPermission(["rbac"], { rbac: { scope: "insights:list" } })
			},
			{
				id: "settings",
				label: i18n.baseText("mainSidebar.instanceSettings"),
				icon: "wrench",
				position: "bottom",
				available: instanceSettingsRoute.value !== void 0,
				route: instanceSettingsRoute.value
			}
		]);
		const visibleMenuItems = computed(() => mainMenuItems.value.filter((item) => item.available !== false));
		const checkOverflow = () => {
			const position = scrollAreaRef.value?.getScrollPosition();
			if (position && scrollAreaRef.value?.$el) {
				const element = scrollAreaRef.value.$el;
				const hasVerticalOverflow = position.height > element.clientHeight;
				hasOverflow.value = hasVerticalOverflow;
				hasScrolledFromTop.value = hasVerticalOverflow && position.top > 0;
			}
		};
		watch(isCollapsed, () => {
			nextTick(() => {
				checkOverflow();
			});
		});
		onMounted(() => {
			basePath.value = rootStore.baseUrl;
			nextTick(() => {
				checkOverflow();
				if (scrollAreaRef.value?.$el) {
					const element = scrollAreaRef.value.$el;
					resizeObserver = new ResizeObserver(() => {
						checkOverflow();
					});
					resizeObserver.observe(element);
					checkOverflow();
				}
			});
			window.addEventListener("resize", checkOverflow);
		});
		onBeforeUnmount(() => {
			if (resizeObserver) {
				resizeObserver.disconnect();
				resizeObserver = null;
			}
			window.removeEventListener("resize", checkOverflow);
		});
		function openCommandBar(event) {
			event.stopPropagation();
			nextTick(() => {
				const keyboardEvent = new KeyboardEvent("keydown", {
					key: "k",
					code: "KeyK",
					metaKey: true,
					bubbles: true,
					cancelable: true
				});
				document.dispatchEvent(keyboardEvent);
			});
		}
		const handleSelect = (key) => {
			switch (key) {
				case "templates":
					trackTemplatesClick(TemplateClickSource.sidebarButton);
					break;
				case "insights":
					telemetry.track("User clicked insights link from side menu");
					break;
				case "settings": telemetry.track(TELEMETRY_EVENT.PLATFORM.USER_CLICKED_INSTANCE_SETTINGS_LINK, { sidebar_collapsed: isCollapsed.value });
			}
		};
		useKeybindings({ ["bracketleft"]: () => toggleCollapse() });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nResizeWrapper_default), {
				id: "side-menu",
				class: normalizeClass({
					[_ctx.$style.sideMenu]: true,
					[_ctx.$style.sideMenuCollapsed]: unref(isCollapsed),
					[_ctx.$style.sideMenuResizing]: unref(isResizing)
				}),
				width: unref(sidebarWidth),
				style: normalizeStyle(unref(isCollapsed) ? {} : { width: `${unref(sidebarWidth)}px` }),
				"supported-directions": ["right"],
				"min-width": unref(200),
				"max-width": unref(500),
				"grid-size": 8,
				onResizestart: unref(onResizeStart),
				onResize: unref(onResize),
				onResizeend: unref(onResizeEnd)
			}, {
				default: withCtx(() => [
					createVNode(MainSidebarHeader_default, {
						"is-collapsed": unref(isCollapsed),
						onCollapse: unref(toggleCollapse),
						onOpenCommandBar: openCommandBar
					}, null, 8, ["is-collapsed", "onCollapse"]),
					createBaseVNode("div", { class: normalizeClass({
						[_ctx.$style.scrollAreaWrapper]: true,
						[_ctx.$style.scrollAreaWrapperWithBottomBorder]: hasOverflow.value && !unref(isCollapsed),
						[_ctx.$style.scrollAreaWrapperWithTopBorder]: hasScrolledFromTop.value && !unref(isCollapsed)
					}) }, [createVNode(unref(N8nScrollArea_default), {
						ref_key: "scrollAreaRef",
						ref: scrollAreaRef,
						onScrollCapture: checkOverflow
					}, {
						default: withCtx(() => [createVNode(ProjectNavigation_default, {
							collapsed: unref(isCollapsed),
							"plan-name": unref(cloudPlanStore).currentPlanData?.displayName
						}, null, 8, ["collapsed", "plan-name"])]),
						_: 1
					}, 512)], 2),
					createVNode(McpDiscoveryEntry_default, {
						placement: "sidebar",
						collapsed: unref(isCollapsed)
					}, null, 8, ["collapsed"]),
					createVNode(BottomMenu_default, {
						items: visibleMenuItems.value,
						"is-collapsed": unref(isCollapsed),
						onSelect: handleSelect
					}, null, 8, ["items", "is-collapsed"]),
					createVNode(MainSidebarSourceControl_default, { "is-collapsed": unref(isCollapsed) }, null, 8, ["is-collapsed"]),
					createVNode(MainSidebarAccountMenu_default, { "is-collapsed": unref(isCollapsed) }, null, 8, ["is-collapsed"])
				]),
				_: 1
			}, 8, [
				"class",
				"width",
				"style",
				"min-width",
				"max-width",
				"onResizestart",
				"onResize",
				"onResizeend"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	sideMenu: "_sideMenu_7ioga_1",
	sideMenuCollapsed: "_sideMenuCollapsed_7ioga_11",
	sideMenuResizing: "_sideMenuResizing_7ioga_15",
	scrollAreaWrapper: "_scrollAreaWrapper_7ioga_19",
	scrollAreaWrapperWithBottomBorder: "_scrollAreaWrapperWithBottomBorder_7ioga_28",
	scrollAreaWrapperWithTopBorder: "_scrollAreaWrapperWithTopBorder_7ioga_32"
} }]]);
// src/app/components/app/AppSidebar.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/components/app/AppSidebar.vue
var AppSidebar_default = /* @__PURE__ */ defineComponent({
	__name: "AppSidebar",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(MainSidebar_default);
		};
	}
});
export { AppSidebar_default as t };
