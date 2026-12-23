import { Ad as useDebounceFn, Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, op as ref, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CC as getDebounceTime, QR as Input_default, dD as DEBOUNCE_TIME, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, oR as N8nPagination_default, rR as N8nEmptyState_default, sz as N8nText_default, xz as useI18n } from "./app-B14ub3uy.js";
import { n as useN8nChatAgents, t as N8nChatAgentGrid_default } from "./N8nChatAgentGrid-DY6hC75j.js";
import { t as N8nChatPageLayout_default } from "./N8nChatPageLayout-DrOIxB2s.js";
// src/features/agents/n8nChatPage/N8nChatAgentLibraryView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var N8nChatAgentLibraryView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "N8nChatAgentLibraryView",
	setup(__props) {
		const i18n = useI18n();
		const searchInput = ref("");
		const query = ref("");
		const page = ref(1);
		const pageSize = ref(50);
		const PAGE_SIZE_OPTIONS = [
			10,
			25,
			50,
			100
		];
		const { agents, count, isLoading, loadFailed, retry } = useN8nChatAgents({
			query,
			page,
			pageSize
		});
		const onSearch = useDebounceFn((value) => {
			const trimmed = value.trim();
			if (trimmed === query.value) return;
			query.value = trimmed;
			page.value = 1;
		}, getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH));
		function onSearchInput(value) {
			searchInput.value = value;
			onSearch(value);
		}
		const hasSearch = computed(() => query.value.length > 0);
		const showPagination = computed(() => count.value > 0);
		const showEmptyState = computed(() => !isLoading.value && !loadFailed.value && count.value === 0);
		function onPageSizeChange(size) {
			pageSize.value = size;
			page.value = 1;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(N8nChatPageLayout_default, null, {
				default: withCtx(() => [
					createVNode(unref(N8nText_default), {
						tag: "h1",
						size: "xlarge",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.n8nChatPage.library.title")), 1)]),
						_: 1
					}),
					createVNode(unref(Input_default), {
						"model-value": searchInput.value,
						placeholder: unref(i18n).baseText("agents.n8nChatPage.library.search.placeholder"),
						maxlength: unref(128),
						size: "medium",
						clearable: "",
						"data-testid": "n8n-chat-library-search",
						"onUpdate:modelValue": onSearchInput
					}, {
						prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
						_: 1
					}, 8, [
						"model-value",
						"placeholder",
						"maxlength"
					]),
					unref(loadFailed) ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
						key: 0,
						"data-testid": "n8n-chat-library-error",
						icon: {
							type: "icon",
							value: "circle-alert"
						},
						heading: unref(i18n).baseText("agents.n8nChatPage.library.loadFailed.title"),
						"button-text": unref(i18n).baseText("generic.retry"),
						"onClick:button": unref(retry)
					}, null, 8, [
						"heading",
						"button-text",
						"onClick:button"
					])) : showEmptyState.value ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
						key: 1,
						"data-testid": "n8n-chat-library-empty",
						icon: {
							type: "icon",
							value: "bot"
						},
						heading: hasSearch.value ? unref(i18n).baseText("agents.n8nChatPage.library.empty.noResults.title") : unref(i18n).baseText("agents.n8nChatPage.library.empty.noAgents.title")
					}, null, 8, ["heading"])) : (openBlock(), createBlock(N8nChatAgentGrid_default, {
						key: 2,
						agents: unref(agents),
						loading: unref(isLoading),
						source: "library",
						onAgentMadeAvailable: unref(retry)
					}, null, 8, [
						"agents",
						"loading",
						"onAgentMadeAvailable"
					])),
					showPagination.value ? (openBlock(), createBlock(unref(N8nPagination_default), {
						key: 3,
						page: page.value,
						"onUpdate:page": _cache[0] || (_cache[0] = ($event) => page.value = $event),
						class: normalizeClass(_ctx.$style.pagination),
						"items-per-page": pageSize.value,
						total: unref(count),
						"page-sizes": PAGE_SIZE_OPTIONS,
						"data-test-id": "n8n-chat-agent-library-pagination",
						"onUpdate:itemsPerPage": onPageSizeChange
					}, null, 8, [
						"page",
						"class",
						"items-per-page",
						"total"
					])) : createCommentVNode("", true)
				]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": { pagination: "_pagination_14wbs_1" } }]]);
export { N8nChatAgentLibraryView_default as default };
