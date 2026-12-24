import { Af as openBlock, Cp as init_shared_esm_bundler, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Xd as withKeys, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, pp as toValue, rf as createBaseVNode, uf as createVNode, zf as useId } from "./vendor-DVQduz7e.js";
import { CD as useToast, IM as mcpServerSlugFromName, LM as mcpServerSlugInput, ND as useRootStore, OC as TELEMETRY_EVENT, OD as useTelemetry, QL as N8nInputLabel_default, QR as Input_default, Rl as checkMcpServerSlug, Si as useClipboard, _v as useLatestFetch, dD as DEBOUNCE_TIME, fz as _plugin_vue_export_helper_default, gu as MCP_SERVER_SHARE_PATH, sz as N8nText_default, wC as useDebounce, xz as useI18n } from "./app-f9PnIkQ4.js";
// ../../modules/mcp-servers/frontend/src/composables/useMcpServerUrl.ts
/** The server URL is `<instance>/mcp-servers/<slug>`. */
function useMcpServerUrl() {
	const rootStore = useRootStore();
	const i18n = useI18n();
	const toast = useToast();
	const telemetry = useTelemetry();
	const { copy } = useClipboard();
	const editorBase = () => rootStore.urlBaseEditor.replace(/\/+$/, "");
	function serverUrl(slug) {
		return `${editorBase()}/mcp-servers/${slug}`;
	}
	/** The page that tells a colleague how to add the server to an AI client. */
	function shareUrl(slug) {
		return `${editorBase()}${MCP_SERVER_SHARE_PATH}/${slug}`;
	}
	/** Each toast says who can connect, so the builder knows who can use the link. */
	async function copyServerUrl(server, source) {
		trackCopy(server, "url", source);
		await copy(serverUrl(server.slug));
		showCopied(server, "mcpServers.copyUrl.toast.title");
	}
	async function copyShareLink(server, source) {
		trackCopy(server, "share_link", source);
		await copy(shareUrl(server.slug));
		showCopied(server, "mcpServers.copyShareLink.toast.title");
	}
	function trackCopy(server, link, source) {
		telemetry.track(TELEMETRY_EVENT.CUSTOM_MCP_SERVERS.USER_COPIED_CUSTOM_MCP_SERVER_URL, {
			server_id: server.id,
			link,
			source
		});
	}
	function showCopied(server, title) {
		toast.showMessage({
			type: "success",
			title: i18n.baseText(title),
			message: server.project.type === "personal" ? i18n.baseText("mcpServers.copyUrl.toast.personalProject") : i18n.baseText("mcpServers.copyUrl.toast.teamProject", { interpolate: { project: server.project.name } })
		});
	}
	return {
		serverUrl,
		shareUrl,
		copyServerUrl,
		copyShareLink
	};
}
// ../../modules/mcp-servers/frontend/src/composables/useMcpServerSlugField.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/**
* Shared slug input, sanitization, and debounced availability check for the create and rename
* dialogs. Both dialogs enforce the same slug rules and errors.
*/
function useMcpServerSlugField(options) {
	const i18n = useI18n();
	const rootStore = useRootStore();
	const { debounce } = useDebounce();
	const latestCheck = useLatestFetch();
	const slug = ref("");
	const slugEdited = ref(false);
	const availability = ref(null);
	const slugCheckFailed = ref(false);
	let pendingCheck = null;
	const finalSlug = computed(() => mcpServerSlugFromName(slug.value));
	const slugError = computed(() => {
		if (toValue(options.showEmptyError) && finalSlug.value === "") return i18n.baseText("mcpServers.create.url.empty");
		if (availability.value?.reason === "taken") return i18n.baseText("mcpServers.create.url.taken");
		if (availability.value?.reason === "reserved") return i18n.baseText("mcpServers.create.url.reserved");
		return null;
	});
	async function onSlugInput(value) {
		if (value === slug.value) return;
		slugEdited.value = true;
		const cleaned = mcpServerSlugInput(value);
		if (cleaned === slug.value) {
			slug.value = value;
			await nextTick();
		}
		slug.value = cleaned;
	}
	async function checkSlug() {
		const isLatest = latestCheck.next();
		const value = finalSlug.value;
		const id = toValue(options.projectId);
		const serverId = toValue(options.serverId);
		const current = toValue(options.currentSlug);
		if (!value || !id || !toValue(options.enabled) || value === current) return;
		const request = (async () => {
			try {
				const result = serverId ? await checkMcpServerSlug(rootStore.restApiContext, id, value, serverId) : await checkMcpServerSlug(rootStore.restApiContext, id, value);
				if (isLatest()) availability.value = result;
			} catch {
				if (isLatest()) slugCheckFailed.value = true;
			}
		})();
		pendingCheck = request;
		try {
			await request;
		} finally {
			if (pendingCheck === request) pendingCheck = null;
		}
	}
	const checkSlugDebounced = debounce(checkSlug, {
		debounceTime: DEBOUNCE_TIME.INPUT.VALIDATION,
		trailing: true
	});
	async function checkNow() {
		checkSlugDebounced.cancel();
		if (pendingCheck) {
			await pendingCheck;
			return;
		}
		if (availability.value !== null || slugCheckFailed.value) return;
		await checkSlug();
	}
	watch([
		finalSlug,
		() => toValue(options.projectId),
		() => toValue(options.serverId),
		() => toValue(options.enabled),
		() => toValue(options.currentSlug)
	], async () => {
		latestCheck.invalidate();
		pendingCheck = null;
		availability.value = null;
		slugCheckFailed.value = false;
		await checkSlugDebounced();
	});
	function setConflict(reason = "taken") {
		checkSlugDebounced.cancel();
		latestCheck.invalidate();
		pendingCheck = null;
		availability.value = {
			available: false,
			reason
		};
		slugCheckFailed.value = false;
	}
	function reset(initialSlug = "") {
		checkSlugDebounced.cancel();
		latestCheck.invalidate();
		pendingCheck = null;
		slug.value = initialSlug;
		slugEdited.value = false;
		availability.value = null;
		slugCheckFailed.value = false;
	}
	return {
		slug,
		slugEdited,
		finalSlug,
		availability,
		slugCheckFailed,
		slugError,
		onSlugInput,
		checkNow,
		setConflict,
		reset
	};
}
// ../../modules/mcp-servers/frontend/src/components/McpServerSlugField.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var McpServerSlugField_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "McpServerSlugField",
	props: {
		slug: {},
		finalSlug: {},
		slugError: {},
		slugCheckFailed: { type: Boolean },
		hintText: {},
		checkFailedText: {},
		inputId: {},
		testIdPrefix: {},
		disabled: { type: Boolean }
	},
	emits: ["update:slug", "submit"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const { serverUrl } = useMcpServerUrl();
		const helperId = useId();
		const slugInput = useTemplateRef("slugInput");
		__expose({ focus: () => slugInput.value?.focus() });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.root) }, [
				createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("mcpServers.create.url"),
					bold: false,
					size: "small",
					"input-name": __props.inputId
				}, {
					default: withCtx(() => [createVNode(unref(Input_default), {
						id: __props.inputId,
						ref_key: "slugInput",
						ref: slugInput,
						"model-value": __props.slug,
						placeholder: unref(i18n).baseText("mcpServers.create.url.placeholder"),
						maxlength: unref(64),
						disabled: __props.disabled,
						"aria-invalid": __props.slugError ? "true" : void 0,
						"aria-describedby": unref(helperId),
						"data-test-id": `${__props.testIdPrefix}-slug`,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:slug", $event)),
						onKeydown: _cache[1] || (_cache[1] = withKeys(($event) => emit("submit"), ["enter"]))
					}, null, 8, [
						"id",
						"model-value",
						"placeholder",
						"maxlength",
						"disabled",
						"aria-invalid",
						"aria-describedby",
						"data-test-id"
					])]),
					_: 1
				}, 8, ["label", "input-name"]),
				createBaseVNode("code", {
					class: normalizeClass(_ctx.$style.url),
					"data-test-id": `${__props.testIdPrefix}-url`
				}, toDisplayString(unref(serverUrl)(__props.finalSlug || unref(i18n).baseText("mcpServers.create.url.placeholder"))), 11, _hoisted_1),
				__props.slugError ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					id: unref(helperId),
					size: "small",
					color: "danger",
					class: normalizeClass(_ctx.$style.helper),
					"data-test-id": `${__props.testIdPrefix}-slug-error`
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.slugError), 1)]),
					_: 1
				}, 8, [
					"id",
					"class",
					"data-test-id"
				])) : __props.slugCheckFailed ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					id: unref(helperId),
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.helper),
					"data-test-id": `${__props.testIdPrefix}-slug-unchecked`
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.checkFailedText), 1)]),
					_: 1
				}, 8, [
					"id",
					"class",
					"data-test-id"
				])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					id: unref(helperId),
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.helper)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.hintText), 1)]),
					_: 1
				}, 8, ["id", "class"]))
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	root: "_root_jayzp_1",
	url: "_url_jayzp_6",
	helper: "_helper_jayzp_14"
} }]]);
export { useMcpServerSlugField as n, useMcpServerUrl as r, McpServerSlugField_default as t };
