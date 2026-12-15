import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $d as nextTick, Ao as require_dateformat, Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, ep as init_shared_esm_bundler, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, pp as normalizeClass, sf as openBlock, uf as renderSlot, vp as toDisplayString, xf as watch } from "./vendor-BmMVt6si.js";
import { $x as RELEASE_NOTES_URL, CF as N8nHeading_default, CI as N8nButton_default, CT as VERSIONS_MODAL_KEY, Cf as usePageRedirectionHelper, EI as _plugin_vue_export_helper_default, FI as useI18n, GN as DialogBody_default, JN as DialogTitle_default, NT as useUsersStore, QP as N8nMarkdown_default, RF as N8nCallout_default, ST as useVersionsStore, TI as N8nIcon_default, YN as DialogHeader_default, Yv as useUIStore, gF as N8nLink_default, gI as N8nTooltip_default, jT as useTelemetry, qN as Dialog_default, wT as WHATS_NEW_MODAL_KEY, xI as N8nText_default } from "./app-l3tm443v.js";
// src/app/components/WhatsNewModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var import_dateformat = /* @__PURE__ */ __toESM(require_dateformat(), 1);
var _hoisted_1 = ["data-test-id"];
var WhatsNewModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "WhatsNewModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const articleRefs = ref({});
		const pageRedirectionHelper = usePageRedirectionHelper();
		const i18n = useI18n();
		const versionsStore = useVersionsStore();
		const uiStore = useUIStore();
		const usersStore = useUsersStore();
		const telemetry = useTelemetry();
		const modalOpen = computed(() => uiStore.modalsById[WHATS_NEW_MODAL_KEY]?.open === true);
		const nextVersions = computed(() => versionsStore.nextVersions);
		const openUpdatesPanel = () => {
			uiStore.openModal(VERSIONS_MODAL_KEY);
		};
		const onUpdateClick = async () => {
			telemetry.track("User clicked on update button", { source: "whats-new-modal" });
			await pageRedirectionHelper.goToVersions();
		};
		const scrollToItem = async (articleId) => {
			await nextTick(() => {
				const target = articleRefs.value[articleId];
				if (!target) return;
				target.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			});
		};
		function onModalOpened() {
			versionsStore.closeWhatsNewCallout();
			for (const item of versionsStore.whatsNewArticles) if (!versionsStore.isWhatsNewArticleRead(item.id)) versionsStore.setWhatsNewArticleRead(item.id);
			scrollToItem(props.data.articleId);
		}
		watch(modalOpen, (open) => {
			if (open) onModalOpened();
		}, { immediate: true });
		async function closeDialog() {
			uiStore.closeModal(WHATS_NEW_MODAL_KEY);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "2xlarge",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), { class: normalizeClass(_ctx.$style.header) }, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.row) }, [createVNode(unref(N8nIcon_default), {
						icon: "bell",
						color: "primary",
						size: "large"
					}), createVNode(unref(DialogTitle_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(versionsStore).whatsNew.title), 1)]),
						_: 1
					})], 2), unref(versionsStore).hasVersionUpdates ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 0,
						"as-child": "",
						disabled: unref(usersStore).canUserUpdateVersion,
						placement: "bottom"
					}, {
						content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("whatsNew.updateNudgeTooltip")), 1)]),
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							size: "large",
							label: unref(i18n).baseText("whatsNew.update"),
							disabled: !unref(usersStore).canUserUpdateVersion,
							"focusable-when-disabled": "",
							"data-test-id": "whats-new-modal-update-button",
							onClick: onUpdateClick
						}, null, 8, ["label", "disabled"])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.container) }, {
					default: withCtx(() => [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.meta) }, [createVNode(unref(N8nHeading_default), {
							size: "medium",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(import_dateformat.default)(unref(versionsStore).latestVersion.createdAt, `d mmmm, yyyy`)), 1)]),
							_: 1
						}), unref(versionsStore).hasVersionUpdates ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nText_default), {
							size: "medium",
							class: normalizeClass(_ctx.$style.text),
							color: "text-base"
						}, {
							default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("•", -1)])]),
							_: 1
						}, 8, ["class"]), createVNode(unref(N8nLink_default), {
							size: "medium",
							theme: "primary",
							"data-test-id": "whats-new-modal-next-versions-link",
							onClick: openUpdatesPanel
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("whatsNew.versionsBehind", { interpolate: { count: nextVersions.value.length > 99 ? "99+" : nextVersions.value.length } })), 1)]),
							_: 1
						})], 64)) : createCommentVNode("", true)], 2),
						unref(versionsStore).hasSignificantUpdates ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							class: normalizeClass(_ctx.$style.callout),
							theme: "warning"
						}, {
							default: withCtx(() => [renderSlot(_ctx.$slots, "callout-message", {}, () => [createVNode(unref(N8nText_default), { size: "small" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("whatsNew.updateAvailable", { interpolate: {
									currentVersion: unref(versionsStore).currentVersion?.name ?? "unknown",
									latestVersion: unref(versionsStore).latestVersion?.name,
									count: nextVersions.value.length
								} })) + " ", 1), createVNode(unref(N8nLink_default), {
									size: "small",
									underline: true,
									theme: "primary",
									to: unref(RELEASE_NOTES_URL),
									target: "_blank"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("whatsNew.updateAvailable.changelogLink")), 1)]),
									_: 1
								}, 8, ["to"])]),
								_: 1
							})])]),
							_: 3
						}, 8, ["class"])) : createCommentVNode("", true),
						(openBlock(true), createElementBlock(Fragment, null, renderList(unref(versionsStore).whatsNewArticles, (item) => {
							return openBlock(), createElementBlock("div", {
								ref_for: true,
								ref: (el) => {
									if (el) articleRefs.value[item.id] = el;
								},
								key: item.id,
								class: normalizeClass(_ctx.$style.article),
								"data-test-id": `whats-new-item-${item.id}`
							}, [createVNode(unref(N8nHeading_default), {
								bold: "",
								tag: "h2",
								size: "xlarge"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.title), 1)]),
								_: 2
							}, 1024), createVNode(unref(N8nMarkdown_default), {
								content: item.content,
								class: normalizeClass(_ctx.$style.markdown),
								options: {
									markdown: {
										html: true,
										linkify: true,
										typographer: true,
										breaks: true
									},
									tasklists: { enabled: false },
									linkAttributes: { attrs: {
										target: "_blank",
										rel: "noopener"
									} },
									youtube: {
										width: "100%",
										height: "315"
									}
								}
							}, null, 8, ["content", "class"])], 10, _hoisted_1);
						}), 128)),
						unref(versionsStore).whatsNew.footer ? (openBlock(), createBlock(unref(N8nMarkdown_default), {
							key: 1,
							content: unref(versionsStore).whatsNew.footer,
							class: normalizeClass(_ctx.$style.markdown),
							options: {
								markdown: {
									html: true,
									linkify: true,
									typographer: true,
									breaks: true
								},
								tasklists: { enabled: false },
								linkAttributes: { attrs: {
									target: "_blank",
									rel: "noopener"
								} },
								youtube: {
									width: "100%",
									height: "315"
								}
							}
						}, null, 8, ["content", "class"])) : createCommentVNode("", true)
					]),
					_: 3
				}, 8, ["class"])]),
				_: 3
			}, 8, ["open"]);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_132lf_1",
	row: "_row_132lf_6",
	meta: "_meta_132lf_13",
	container: "_container_132lf_21",
	callout: "_callout_132lf_29",
	article: "_article_132lf_29",
	markdown: "_markdown_132lf_33"
} }]]);
export { WhatsNewModal_default as default };
