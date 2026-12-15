import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, Vo as useRoute, af as onUnmounted, eo as defineStore, ep as init_shared_esm_bundler, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString, xf as watch } from "./vendor-BmMVt6si.js";
import { $P as N8nLogo_default, CF as N8nHeading_default, CI as N8nButton_default, DN as STORES, EI as _plugin_vue_export_helper_default, FI as useI18n, IT as useRootStore, JE as ResponseError, KM as MCP_SERVER_CONSENT_TYPE, KP as N8nNotice_default, NT as useUsersStore, RF as N8nCallout_default, TI as N8nIcon_default, TO as consentRefusalDetailsSchema, TT as useToast, ZE as makeRestApiRequest, ZM as mcpServerConnectRefusalSchema, Zn as MCP_SCOPE_GROUPS, gI as N8nTooltip_default, jT as useTelemetry, jp as useDocumentTitle, vF as Checkbox_default, xI as N8nText_default } from "./app-l3tm443v.js";
import { t as ScopesSelector_default } from "./ScopesSelector-D8cFpF_D.js";
// ../@n8n/rest-api-client/src/api/consent.ts
/**
* `flow` is the id the /authorize redirect put in this page's URL. It names the
* pending authorization request, so the screen reads and decides the one
* request it was opened for, even when the browser holds several.
*/
async function getConsentDetails(context, flow) {
	return await makeRestApiRequest(context, "GET", "/consent/details", { flow });
}
async function approveConsent(context, flow, approved, scopes) {
	return await makeRestApiRequest(context, "POST", "/consent/approve", {
		flow,
		approved,
		scopes
	});
}
// src/app/stores/consent.store.ts
init_reactivity_esm_bundler();
var useConsentStore = defineStore(STORES.CONSENT, () => {
	const consentDetails = ref(null);
	const isLoading = ref(false);
	const error = ref(null);
	const errorCode = ref(null);
	const refusal = ref(null);
	const rootStore = useRootStore();
	let latestRequestId = 0;
	const fetchConsentDetails = async (flow) => {
		const requestId = ++latestRequestId;
		isLoading.value = true;
		error.value = null;
		errorCode.value = null;
		refusal.value = null;
		try {
			const response = await getConsentDetails(rootStore.restApiContext, flow);
			if (requestId !== latestRequestId) return consentDetails.value;
			consentDetails.value = response;
			return consentDetails.value;
		} catch (err) {
			if (requestId === latestRequestId) {
				if (err instanceof ResponseError && err.httpStatusCode === 422) errorCode.value = "resource_unavailable";
				else if (err instanceof ResponseError && err.httpStatusCode === 403) {
					errorCode.value = "forbidden";
					const parsed = consentRefusalDetailsSchema.safeParse(err.meta?.refusal);
					refusal.value = parsed.success ? parsed.data : null;
				}
				error.value = err instanceof Error ? err.message : "Failed to load consent details";
			}
			throw err;
		} finally {
			if (requestId === latestRequestId) isLoading.value = false;
		}
	};
	const approveConsent$1 = async (flow, approved, scopes) => {
		isLoading.value = true;
		error.value = null;
		try {
			return await approveConsent(rootStore.restApiContext, flow, approved, scopes);
		} catch (err) {
			error.value = err instanceof Error ? err.message : "Failed to process consent";
			throw err;
		} finally {
			isLoading.value = false;
		}
	};
	const resetState = () => {
		consentDetails.value = null;
		isLoading.value = false;
		error.value = null;
		errorCode.value = null;
		refusal.value = null;
	};
	return {
		fetchConsentDetails,
		approveConsent: approveConsent$1,
		resetState,
		consentDetails,
		isLoading,
		error,
		errorCode,
		refusal
	};
});
// src/app/views/OAuthConsentView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = {
	viewBox: "0 0 64 8",
	preserveAspectRatio: "none"
};
var OAuthConsentView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "OAuthConsentView",
	setup(__props) {
		const consentStore = useConsentStore();
		const usersStore = useUsersStore();
		const route = useRoute();
		const flowId = computed(() => typeof route.query.flow === "string" ? route.query.flow : "");
		const shownFlowId = ref("");
		const i18n = useI18n();
		const documentTitle = useDocumentTitle();
		const toast = useToast();
		const telemetry = useTelemetry();
		const waitingForRedirect = ref(false);
		const autoApprovedRedirect = ref(false);
		const detailsResolved = ref(false);
		const redirectUriTrusted = ref(false);
		const selectedScopes = ref([]);
		let isActive = true;
		onUnmounted(() => {
			isActive = false;
		});
		const error = computed(() => consentStore.error);
		const loading = computed(() => consentStore.isLoading);
		const errorMessage = computed(() => {
			if (consentStore.errorCode === "resource_unavailable") return i18n.baseText("oauth.consentView.error.resourceUnavailable");
			else if (consentStore.errorCode === "forbidden") return i18n.baseText("oauth.consentView.error.insufficientScope");
			return consentStore.error;
		});
		const clientDetails = computed(() => {
			const details = consentStore.consentDetails;
			return details && !details.autoApproved ? details : null;
		});
		const resourceName = computed(() => clientDetails.value?.resourceName);
		const uiHints = computed(() => consentStore.consentDetails?.uiHints ?? consentStore.refusal?.uiHints);
		const isMcpServerConsent = computed(() => uiHints.value?.consentType === MCP_SERVER_CONSENT_TYPE);
		const serverRefusal = computed(() => {
			const refusal = consentStore.refusal;
			if (consentStore.errorCode !== "forbidden" || !refusal) return null;
			if (refusal.uiHints?.consentType !== "mcp-server") return null;
			const reason = mcpServerConnectRefusalSchema.safeParse(refusal.reason);
			if (!reason.success) return null;
			const interpolate = {
				resourceName: refusal.resourceName ?? "",
				projectName: refusal.projectName ?? ""
			};
			return {
				heading: i18n.baseText(`oauth.consentView.mcpServer.refusal.${reason.data}.heading`, { interpolate }),
				description: refusal.projectName ? i18n.baseText(`oauth.consentView.mcpServer.refusal.${reason.data}.description`, { interpolate }) : i18n.baseText(`oauth.consentView.mcpServer.refusal.${reason.data}.description.personal`)
			};
		});
		const allowLabel = computed(() => {
			if (isAppConsent.value) return i18n.baseText("oauth.consentView.app.allow");
			if (isMcpServerConsent.value) return i18n.baseText("generic.allow");
			return i18n.baseText("oauth.consentView.allow");
		});
		const signedInAs = computed(() => {
			const user = usersStore.currentUser;
			if (!user?.email) return null;
			return user.fullName ? i18n.baseText("oauth.consentView.signedInAs", { interpolate: {
				name: user.fullName,
				email: user.email
			} }) : i18n.baseText("oauth.consentView.signedInAsEmail", { interpolate: { email: user.email } });
		});
		const isAppConsent = computed(() => clientDetails.value?.isFirstParty && uiHints.value?.consentType === "app");
		const firstPartyResourceType = computed(() => i18n.baseText(`oauth.consentView.firstParty.type.${clientDetails.value?.uiHints?.consentType ?? "default"}`));
		const availableScopes = computed(() => clientDetails.value?.scopes ?? []);
		const hasScopes = computed(() => availableScopes.value.length > 0);
		const trustRequired = computed(() => !!clientDetails.value?.redirectUri && !clientDetails.value?.isFirstParty);
		const noScopesSelected = computed(() => hasScopes.value && selectedScopes.value.length === 0);
		const allowDisabled = computed(() => loading.value || error.value !== null || !clientDetails.value || trustRequired.value && !redirectUriTrusted.value || noScopesSelected.value);
		const allowDisabledReason = computed(() => {
			if (noScopesSelected.value) return i18n.baseText("oauth.consentView.allowDisabled.noScopes");
			if (trustRequired.value && !redirectUriTrusted.value) return i18n.baseText("oauth.consentView.allowDisabled.trust");
			return null;
		});
		watch(() => clientDetails.value?.redirectUri, () => {
			redirectUriTrusted.value = false;
		});
		watch(availableScopes, (scopes) => {
			const previous = clientDetails.value?.previousScopes ?? [];
			selectedScopes.value = previous.length > 0 ? previous : [...scopes];
		}, { immediate: true });
		const handleAllow = async () => {
			try {
				const response = await consentStore.approveConsent(shownFlowId.value, true, hasScopes.value ? selectedScopes.value : void 0);
				telemetry.track("User approved MCP consent", {
					client_name: clientDetails.value?.clientName,
					selected_scopes: selectedScopes.value,
					selected_scopes_count: selectedScopes.value.length,
					all_scopes_selected: selectedScopes.value.length === availableScopes.value.length
				});
				waitingForRedirect.value = true;
				window.location.href = response.redirectUrl;
			} catch (err) {
				toast.showError(err, i18n.baseText("oauth.consentView.error.allow"));
			}
		};
		const handleDeny = async () => {
			try {
				await consentStore.approveConsent(shownFlowId.value, false);
				telemetry.track("User denied MCP consent", { client_name: clientDetails.value?.clientName });
				window.location.href = window.BASE_PATH ?? "/";
			} catch (err) {
				toast.showError(err, i18n.baseText("oauth.consentView.error.deny"));
			}
		};
		const handleClose = () => {
			window.location.href = window.BASE_PATH ?? "/";
		};
		const loadDetails = async (flow) => {
			try {
				const details = await consentStore.fetchConsentDetails(flow);
				if (!isActive || flow !== flowId.value) return;
				shownFlowId.value = flow;
				detailsResolved.value = true;
				if (details?.autoApproved && details.redirectUrl) {
					autoApprovedRedirect.value = true;
					window.location.href = details.redirectUrl;
					return;
				}
				telemetry.track("User viewed MCP consent screen", {
					client_name: clientDetails.value?.clientName,
					available_scopes_count: availableScopes.value.length
				});
			} catch (err) {
				if (!isActive || flow !== flowId.value) return;
				shownFlowId.value = flow;
				if (serverRefusal.value) return;
				toast.showError(err, i18n.baseText("oauth.consentView.error.fetchDetails"));
			}
		};
		onMounted(() => {
			documentTitle.set(i18n.baseText("oauth.consentView.title"));
		});
		watch(flowId, async (flow) => {
			detailsResolved.value = false;
			shownFlowId.value = "";
			await loadDetails(flow);
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.overlay) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style["consent-dialog"]) }, [
				createBaseVNode("header", { class: normalizeClass(_ctx.$style.header) }, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.logo) }, [uiHints.value?.icon ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 0,
						icon: uiHints.value.icon,
						size: "large",
						color: "text-dark",
						"data-test-id": "consent-client-icon"
					}, null, 8, ["icon"])) : detailsResolved.value || error.value ? (openBlock(), createBlock(unref(N8nIcon_default), {
						key: 1,
						icon: "mcp",
						size: "large",
						color: "text-dark",
						"data-test-id": "consent-client-icon"
					})) : createCommentVNode("", true)], 2),
					createBaseVNode("span", {
						class: normalizeClass([_ctx.$style.connector, { [_ctx.$style.stopped]: error.value }]),
						"aria-hidden": "true",
						"data-test-id": "consent-connector"
					}, [(openBlock(), createElementBlock("svg", _hoisted_1, [createBaseVNode("line", {
						class: normalizeClass(_ctx.$style["connector-line"]),
						x1: "0",
						y1: "4",
						x2: "64",
						y2: "4",
						stroke: "currentColor",
						"stroke-width": "1.5",
						"stroke-linecap": "round",
						"stroke-dasharray": "2 5"
					}, null, 2)])), !error.value ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(_ctx.$style.badge),
						"data-test-id": "consent-connector-spinner"
					}, [createVNode(unref(N8nIcon_default), {
						class: normalizeClass(_ctx.$style["badge-spinner"]),
						icon: "loader-circle",
						size: "large"
					}, null, 8, ["class"])], 2)) : createCommentVNode("", true)], 2),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.logo) }, [createVNode(unref(N8nLogo_default), {
						size: "small",
						collapsed: true,
						"release-channel": "stable"
					})], 2)
				], 2),
				waitingForRedirect.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.success),
					"data-test-id": "consent-success-screen"
				}, [createVNode(unref(N8nHeading_default), {
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.success.title")), 1)]),
					_: 1
				}), createVNode(unref(N8nText_default), { color: "text-base" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.success.description")), 1)]),
					_: 1
				})], 2)) : serverRefusal.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "consent-refusal"
				}, [
					createVNode(unref(N8nHeading_default), {
						tag: "h2",
						size: "large",
						bold: true
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(serverRefusal.value.heading), 1)]),
						_: 1
					}),
					createVNode(unref(N8nText_default), {
						color: "text-base",
						size: "medium"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(serverRefusal.value.description), 1)]),
						_: 1
					}),
					signedInAs.value ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						color: "text-light",
						size: "small",
						"data-test-id": "consent-signed-in-as"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(signedInAs.value), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)) : error.value ? (openBlock(), createElementBlock("div", {
					key: 2,
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "consent-error"
				}, [createVNode(unref(N8nHeading_default), {
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.error.heading")), 1)]),
					_: 1
				}), createVNode(unref(N8nNotice_default), {
					theme: "danger",
					"data-test-id": "consent-error-notice",
					content: errorMessage.value ?? ""
				}, null, 8, ["content"])], 2)) : autoApprovedRedirect.value || !detailsResolved.value ? (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "consent-loading"
				}, null, 2)) : (openBlock(), createElementBlock("div", {
					key: 4,
					class: normalizeClass(_ctx.$style.content),
					"data-test-id": "consent-content"
				}, [isMcpServerConsent.value ? (openBlock(), createBlock(unref(N8nHeading_default), {
					key: 0,
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.mcpServer.heading", { interpolate: {
						clientName: clientDetails.value?.clientName ?? "",
						resourceName: resourceName.value ?? ""
					} })), 1)]),
					_: 1
				})) : clientDetails.value?.isFirstParty ? (openBlock(), createBlock(unref(N8nHeading_default), {
					key: 1,
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(isAppConsent.value ? "oauth.consentView.app.heading" : "oauth.consentView.firstParty.heading", { interpolate: { resourceName: resourceName.value ?? "" } })), 1)]),
					_: 1
				})) : resourceName.value && hasScopes.value ? (openBlock(), createBlock(unref(N8nHeading_default), {
					key: 2,
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.headingWithResource", { interpolate: {
						clientName: clientDetails.value?.clientName ?? "",
						resourceName: resourceName.value
					} })), 1)]),
					_: 1
				})) : resourceName.value ? (openBlock(), createBlock(unref(N8nHeading_default), {
					key: 3,
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.headingWithWorkflow", { interpolate: {
						clientName: clientDetails.value?.clientName ?? "",
						resourceName: resourceName.value
					} })), 1)]),
					_: 1
				})) : (openBlock(), createBlock(unref(N8nHeading_default), {
					key: 4,
					tag: "h2",
					size: "large",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.heading", { interpolate: { clientName: clientDetails.value?.clientName ?? "" } })), 1)]),
					_: 1
				})), createBaseVNode("div", { class: normalizeClass(_ctx.$style["text-content"]) }, [isMcpServerConsent.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(N8nText_default), {
					color: "text-base",
					size: "medium"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.mcpServer.description", { interpolate: { clientName: clientDetails.value?.clientName ?? "" } })), 1)]),
					_: 1
				}), signedInAs.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					color: "text-light",
					size: "small",
					"data-test-id": "consent-signed-in-as"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(signedInAs.value), 1)]),
					_: 1
				})) : createCommentVNode("", true)], 64)) : clientDetails.value?.isFirstParty ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					color: "text-base",
					size: "medium"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(isAppConsent.value ? unref(i18n).baseText("oauth.consentView.app.description") : unref(i18n).baseText("oauth.consentView.firstParty.description", { interpolate: { resourceType: firstPartyResourceType.value } })), 1)]),
					_: 1
				})) : hasScopes.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					color: "text-base",
					size: "medium"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.scopes.description", { interpolate: { clientName: clientDetails.value?.clientName ?? "" } })), 1)]),
					_: 1
				})) : resourceName.value ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 3,
					color: "text-base",
					size: "medium"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.descriptionWithWorkflow", { interpolate: { clientName: clientDetails.value?.clientName ?? "" } })), 1)]),
					_: 1
				})) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 4,
					color: "text-base",
					size: "medium"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("oauth.consentView.description", { interpolate: { clientName: clientDetails.value?.clientName ?? "" } })), 1)]),
					_: 1
				})), hasScopes.value ? (openBlock(), createBlock(unref(ScopesSelector_default), {
					key: 5,
					modelValue: selectedScopes.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedScopes.value = $event),
					"available-scopes": availableScopes.value,
					groups: unref(MCP_SCOPE_GROUPS),
					"scope-tools": clientDetails.value?.scopeTools,
					"i18n-key-prefix": "oauth.consentView.scopes",
					"root-test-id": "consent-scopes"
				}, null, 8, [
					"modelValue",
					"available-scopes",
					"groups",
					"scope-tools"
				])) : !resourceName.value ? (openBlock(), createElementBlock("ul", {
					key: 6,
					class: normalizeClass(_ctx.$style["permission-list"])
				}, [
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.listWorkflows")), 1),
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.workflowDetails")), 1),
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.executeWorkflows")), 1),
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.executionDetails")), 1),
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.createUpdateWorkflows")), 1),
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.createDataTables")), 1),
					createBaseVNode("li", null, toDisplayString(unref(i18n).baseText("oauth.consentView.action.searchProjectsAndFolders")), 1)
				], 2)) : createCommentVNode("", true)], 2)], 2)),
				!waitingForRedirect.value && !autoApprovedRedirect.value && (error.value || detailsResolved.value) ? (openBlock(), createElementBlock("footer", {
					key: 5,
					class: normalizeClass(_ctx.$style.footer)
				}, [!error.value && trustRequired.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.divided)
				}, [createVNode(unref(N8nCallout_default), {
					theme: "secondary",
					iconless: true,
					class: normalizeClass(_ctx.$style["redirect-note"]),
					"data-test-id": "consent-redirect-warning"
				}, {
					default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style["redirect-note-title"]) }, toDisplayString(unref(i18n).baseText("oauth.consentView.redirectWarning.title")), 3), createBaseVNode("code", {
						class: normalizeClass(_ctx.$style["redirect-url"]),
						"data-test-id": "consent-redirect-uri"
					}, toDisplayString(clientDetails.value?.redirectUri), 3)]),
					_: 1
				}, 8, ["class"])], 2)) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass([_ctx.$style["footer-actions"], _ctx.$style.divided]) }, [!error.value && trustRequired.value ? (openBlock(), createBlock(unref(Checkbox_default), {
					key: 0,
					modelValue: redirectUriTrusted.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => redirectUriTrusted.value = $event),
					class: normalizeClass(_ctx.$style["trust-confirm"]),
					label: unref(i18n).baseText("oauth.consentView.redirectWarning.confirm"),
					"data-test-id": "consent-redirect-confirm"
				}, null, 8, [
					"modelValue",
					"class",
					"label"
				])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style["button-group"]) }, [error.value ? (openBlock(), createBlock(unref(N8nButton_default), {
					key: 0,
					variant: "solid",
					"data-test-id": "consent-close-button",
					size: "large",
					onClick: handleClose
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(serverRefusal.value ? unref(i18n).baseText("oauth.consentView.mcpServer.goToN8n") : unref(i18n).baseText("generic.close")), 1)]),
					_: 1
				})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(N8nButton_default), {
					variant: "outline",
					"data-test-id": "consent-deny-button",
					size: "large",
					loading: loading.value,
					disabled: loading.value,
					onClick: handleDeny
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(isMcpServerConsent.value ? "generic.cancel" : "generic.deny")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"]), createVNode(unref(N8nTooltip_default), {
					"as-child": "",
					disabled: !allowDisabled.value || !allowDisabledReason.value
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(allowDisabledReason.value), 1)]),
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "solid",
						"data-test-id": "consent-allow-button",
						size: "large",
						loading: loading.value,
						disabled: allowDisabled.value,
						"focusable-when-disabled": !!allowDisabledReason.value,
						onClick: handleAllow
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(allowLabel.value), 1)]),
						_: 1
					}, 8, [
						"loading",
						"disabled",
						"focusable-when-disabled"
					])]),
					_: 1
				}, 8, ["disabled"])], 64))], 2)], 2)], 2)) : createCommentVNode("", true)
			], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	overlay: "_overlay_73119_1",
	"consent-dialog": "_consent-dialog_73119_14",
	header: "_header_73119_31",
	logo: "_logo_73119_38",
	connector: "_connector_73119_52",
	"connector-line": "_connector-line_73119_69",
	"mcp-connector-dash": "_mcp-connector-dash_73119_1",
	badge: "_badge_73119_79",
	"badge-spinner": "_badge-spinner_73119_96",
	"mcp-connector-spin": "_mcp-connector-spin_73119_1",
	stopped: "_stopped_73119_106",
	content: "_content_73119_116",
	success: "_success_73119_122",
	"text-content": "_text-content_73119_131",
	"permission-list": "_permission-list_73119_137",
	footer: "_footer_73119_151",
	divided: "_divided_73119_150",
	"redirect-note": "_redirect-note_73119_169",
	"redirect-note-title": "_redirect-note-title_73119_177",
	"redirect-url": "_redirect-url_73119_178",
	"footer-actions": "_footer-actions_73119_192",
	"button-group": "_button-group_73119_201",
	"trust-confirm": "_trust-confirm_73119_210"
} }]]);
export { OAuthConsentView_default as default };
