import { $d as createElementBlock, $f as ref, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Lo as useRoute, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, jd as I18nT, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, HE as useUsersStore, M as getMcpServerShare, W as trackMcpServerPublicShareClick, aR as N8nSpinner_default, gR as useI18n, iO as ResponseError, j as getMcpServerPublicShare, kI as N8nLogo_default, lL as N8nCard_default, nR as N8nText_default, oP as mcpServerSlugSchema, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default, vm as useDocumentTitle } from "./app-CZfoQdN6.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { i as claude_default, n as openai_default, r as cursor_default, t as McpServerClientSetup_default } from "./McpServerClientSetup-DnrhYmPc.js";
// ../../modules/mcp-servers/frontend/src/views/McpServerShareView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var McpServerShareView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerShareView",
	setup(__props) {
		const i18n = useI18n();
		const route = useRoute();
		const rootStore = useRootStore();
		const usersStore = useUsersStore();
		const documentTitle = useDocumentTitle();
		const share = ref(null);
		const state = ref("loading");
		const slug = computed(() => String(route.params.slug ?? ""));
		const latestFetch = useLatestFetch();
		const signedIn = computed(() => !!usersStore.currentUser);
		/**
		* A signed-in person reads the signed-in route, which gives the tools to a person who can
		* connect. A person who is not signed in reads the public route: a 401 from any REST call
		* would send a signed-in person to "Session expired".
		*/
		async function load() {
			const isLatest = latestFetch.next();
			share.value = null;
			state.value = "loading";
			if (!mcpServerSlugSchema.safeParse(slug.value).success) {
				state.value = "notFound";
				documentTitle.set(i18n.baseText("mcpServers.share.title"));
				return;
			}
			try {
				const response = signedIn.value ? await getMcpServerShare(rootStore.restApiContext, slug.value) : await getMcpServerPublicShare(rootStore.restApiContext, slug.value);
				if (!isLatest()) return;
				share.value = response;
				state.value = "ready";
				documentTitle.set(share.value.name);
			} catch (error) {
				if (!isLatest()) return;
				state.value = error instanceof ResponseError && error.httpStatusCode === 404 ? "notFound" : "error";
				documentTitle.set(i18n.baseText("mcpServers.share.title"));
			}
		}
		watch(slug, load, { immediate: true });
		const failureText = computed(() => state.value === "notFound" ? {
			title: i18n.baseText("mcpServers.share.notFound.title"),
			description: i18n.baseText("mcpServers.share.notFound.description")
		} : {
			title: i18n.baseText("mcpServers.share.error.title"),
			description: i18n.baseText("mcpServers.share.error.description")
		});
		const serverUrl = computed(() => share.value ? new URL(share.value.serverUrl) : null);
		function onPublicClick(payload) {
			if (!share.value || signedIn.value) return;
			trackMcpServerPublicShareClick(rootStore.restApiContext, share.value.slug, payload).catch(() => void 0);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.page),
				"data-test-id": "mcp-share-page"
			}, [state.value === "loading" ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.center)
			}, [createVNode(unref(N8nSpinner_default), {
				type: "dots",
				size: "large"
			})], 2)) : state.value !== "ready" || !share.value ? (openBlock(), createBlock(unref(N8nCard_default), {
				key: 1,
				class: normalizeClass(_ctx.$style.card)
			}, {
				default: withCtx(() => [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.message),
					"data-test-id": "mcp-share-not-found"
				}, [
					createVNode(unref(N8nIcon_default), {
						icon: "circle-help",
						size: "xlarge"
					}),
					createVNode(unref(N8nText_default), {
						tag: "h1",
						step: "lg",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(failureText.value.title), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), { color: "text-light" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(failureText.value.description), 1)]),
						_: 1
					})
				], 2)]),
				_: 1
			}, 8, ["class"])) : (openBlock(), createBlock(unref(N8nCard_default), {
				key: 2,
				class: normalizeClass(_ctx.$style.card)
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [
					createBaseVNode("header", { class: normalizeClass(_ctx.$style.header) }, [
						createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.pair),
							"aria-hidden": "true"
						}, [
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.end) }, [createBaseVNode("div", { class: normalizeClass([_ctx.$style.tile, _ctx.$style.clients]) }, [
								createVNode(unref(claude_default), { class: normalizeClass(_ctx.$style.clientIcon) }, null, 8, ["class"]),
								createVNode(unref(openai_default), { class: normalizeClass([_ctx.$style.clientIcon, _ctx.$style.monochrome]) }, null, 8, ["class"]),
								createVNode(unref(cursor_default), { class: normalizeClass([_ctx.$style.clientIcon, _ctx.$style.monochrome]) }, null, 8, ["class"]),
								createVNode(unref(N8nIcon_default), {
									icon: "mcp",
									class: normalizeClass(_ctx.$style.clientIcon)
								}, null, 8, ["class"])
							], 2), createVNode(unref(N8nText_default), {
								size: "xsmall",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.pair.client")), 1)]),
								_: 1
							})], 2),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.connector) }, null, 2),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.end) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.tile) }, [createVNode(unref(N8nLogo_default), {
								size: "small",
								collapsed: true,
								"release-channel": "stable"
							})], 2), createVNode(unref(N8nText_default), {
								size: "xsmall",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.pair.n8n")), 1)]),
								_: 1
							})], 2)
						], 2),
						createVNode(unref(N8nText_default), {
							tag: "h1",
							step: "xl",
							bold: "",
							"data-test-id": "mcp-share-name"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.heading", { interpolate: { name: share.value.name } })), 1)]),
							_: 1
						}),
						createVNode(unref(N8nText_default), {
							color: "text-light",
							"data-test-id": "mcp-share-who"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.kind")) + " ", 1), share.value.projectType === "team" || share.value.projectName ? (openBlock(), createBlock(unref(I18nT), {
								key: 0,
								keypath: share.value.projectType === "team" ? "mcpServers.share.who.team" : "mcpServers.share.who.personal",
								scope: "global"
							}, {
								project: withCtx(() => [createBaseVNode("strong", { class: normalizeClass(_ctx.$style.emphasis) }, toDisplayString(share.value.projectName), 3)]),
								owner: withCtx(() => [createBaseVNode("strong", { class: normalizeClass(_ctx.$style.emphasis) }, toDisplayString(share.value.projectName), 3)]),
								_: 1
							}, 8, ["keypath"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.who.personalUnnamed")), 1)], 64))]),
							_: 1
						}),
						createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.host),
							"data-test-id": "mcp-share-host"
						}, [serverUrl.value?.protocol === "https:" ? (openBlock(), createBlock(unref(N8nIcon_default), {
							key: 0,
							icon: "lock",
							size: "small",
							color: "success",
							"data-test-id": "mcp-share-host-lock"
						})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(serverUrl.value?.host), 1)], 2),
						share.value.canConnect && share.value.description ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(share.value.description), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					], 2),
					createBaseVNode("section", { class: normalizeClass(_ctx.$style.section) }, [createVNode(McpServerClientSetup_default, {
						server: share.value,
						surface: "share_page",
						"signed-in": signedIn.value,
						onPublicClick
					}, null, 8, ["server", "signed-in"])], 2),
					share.value.canConnect ? (openBlock(), createElementBlock("section", {
						key: 0,
						class: normalizeClass(_ctx.$style.section),
						"data-test-id": "mcp-share-tools"
					}, [
						createVNode(unref(N8nText_default), {
							tag: "h2",
							step: "md",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.tools.title")), 1)]),
							_: 1
						}),
						share.value.tools.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("mcpServers.share.tools.empty")), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						(openBlock(true), createElementBlock(Fragment, null, renderList(share.value.tools, (tool) => {
							return openBlock(), createElementBlock("div", {
								key: tool.toolName,
								class: normalizeClass(_ctx.$style.tool)
							}, [createVNode(unref(N8nText_default), {
								size: "small",
								class: normalizeClass(_ctx.$style.toolName)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(tool.toolName), 1)]),
								_: 2
							}, 1032, ["class"]), createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(tool.description), 1)]),
								_: 2
							}, 1024)], 2);
						}), 128))
					], 2)) : createCommentVNode("", true)
				], 2)]),
				_: 1
			}, 8, ["class"]))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	page: "_page_1455p_1",
	center: "_center_1455p_14",
	card: "_card_1455p_21",
	message: "_message_1455p_27",
	body: "_body_1455p_37",
	header: "_header_1455p_45",
	section: "_section_1455p_46",
	pair: "_pair_1455p_63",
	end: "_end_1455p_70",
	tile: "_tile_1455p_78",
	clients: "_clients_1455p_88",
	clientIcon: "_clientIcon_1455p_94",
	monochrome: "_monochrome_1455p_100",
	connector: "_connector_1455p_104",
	host: "_host_1455p_122",
	emphasis: "_emphasis_1455p_131",
	tool: "_tool_1455p_135",
	toolName: "_toolName_1455p_143"
} }]]);
export { McpServerShareView_default as default };
