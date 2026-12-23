import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, CI as Dialog_default, Dl as useInstanceRegistryStore, El as useDebugInfo, FL as Item_default, Kw as ABOUT_MODAL_KEY, ND as useRootStore, PL as ItemGroup_default, Si as useClipboard, VD as getThirdPartyLicenses, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, xI as DialogBody_default, xz as useI18n, zb as useUIStore } from "./app-B14ub3uy.js";
// src/app/components/AboutModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SOURCE_CODE_HOST = "github.com/n8n-io/n8n";
var AboutModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "AboutModal",
	setup(__props) {
		const SOURCE_CODE_URL = `https://${SOURCE_CODE_HOST}`;
		const LICENSE_URL = `${SOURCE_CODE_URL}/blob/master/LICENSE.md`;
		const toast = useToast();
		const i18n = useI18n();
		const debugInfo = useDebugInfo();
		const clipboard = useClipboard();
		const rootStore = useRootStore();
		const instanceRegistryStore = useInstanceRegistryStore();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[ABOUT_MODAL_KEY]?.open === true);
		onMounted(async () => {
			await instanceRegistryStore.fetchClusterInfo();
		});
		function onDialogOpenUpdate(open) {
			if (!open) uiStore.closeModal(ABOUT_MODAL_KEY);
		}
		const copyInstanceId = async () => {
			await clipboard.copy(rootStore.instanceId);
			toast.showMessage({
				title: i18n.baseText("about.instanceID.copied"),
				type: "success"
			});
		};
		const downloadThirdPartyLicenses = async () => {
			try {
				const thirdPartyLicenses = await getThirdPartyLicenses(rootStore.restApiContext);
				const blob = new File([thirdPartyLicenses], "THIRD_PARTY_LICENSES.md", { type: "text/markdown" });
				window.open(URL.createObjectURL(blob));
			} catch (error) {
				toast.showToast({
					title: i18n.baseText("about.thirdPartyLicenses.downloadError"),
					message: error.message,
					type: "error"
				});
			}
		};
		const copyDebugInfoToClipboard = async () => {
			toast.showToast({
				title: i18n.baseText("about.debug.toast.title"),
				message: i18n.baseText("about.debug.toast.message"),
				type: "info",
				duration: 5e3
			});
			await clipboard.copy(debugInfo.generateDebugInfo());
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "large",
				header: unref(i18n).baseText("about.aboutN8n"),
				"aria-description": unref(i18n).baseText("about.ariaDescription"),
				"data-test-id": "about-modal",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(ItemGroup_default), { class: normalizeClass(_ctx.$style.group) }, {
						default: withCtx(() => [
							createVNode(unref(Item_default), { title: unref(i18n).baseText("about.n8nVersion") }, {
								actions: withCtx(() => [createVNode(unref(N8nText_default), {
									step: "sm",
									color: "text-dark",
									"data-test-id": "about-modal-version"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(rootStore).versionCli), 1)]),
									_: 1
								})]),
								_: 1
							}, 8, ["title"]),
							createVNode(unref(Item_default), {
								title: unref(i18n).baseText("about.instanceID"),
								description: unref(rootStore).instanceId,
								"description-lines": 1
							}, {
								actions: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									size: "medium",
									icon: "copy",
									label: unref(i18n).baseText("generic.copy"),
									"data-test-id": "about-modal-copy-instance-id",
									onClick: copyInstanceId
								}, null, 8, ["label"])]),
								_: 1
							}, 8, ["title", "description"]),
							createVNode(unref(Item_default), {
								title: unref(i18n).baseText("about.sourceCode"),
								description: SOURCE_CODE_HOST
							}, {
								actions: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									size: "medium",
									href: SOURCE_CODE_URL,
									target: "_blank"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.open")) + " ", 1), createVNode(unref(N8nIcon_default), {
										icon: "external-link",
										size: "small"
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["title"]),
							createVNode(unref(Item_default), {
								title: unref(i18n).baseText("about.license"),
								description: unref(i18n).baseText("about.n8nLicense")
							}, {
								actions: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									size: "medium",
									href: LICENSE_URL,
									target: "_blank"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.open")) + " ", 1), createVNode(unref(N8nIcon_default), {
										icon: "external-link",
										size: "small"
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["title", "description"]),
							createVNode(unref(Item_default), {
								title: unref(i18n).baseText("about.thirdPartyLicenses"),
								description: unref(i18n).baseText("about.thirdPartyLicenses.description")
							}, {
								actions: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									size: "medium",
									"data-test-id": "about-modal-third-party-licenses",
									onClick: downloadThirdPartyLicenses
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.open")) + " ", 1), createVNode(unref(N8nIcon_default), {
										icon: "external-link",
										size: "small"
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["title", "description"]),
							createVNode(unref(Item_default), {
								title: unref(i18n).baseText("about.debug.title"),
								description: unref(i18n).baseText("about.debug.description")
							}, {
								actions: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									size: "medium",
									icon: "copy",
									label: unref(i18n).baseText("generic.copy"),
									"data-test-id": "about-modal-copy-debug-info",
									onClick: copyDebugInfoToClipboard
								}, null, 8, ["label"])]),
								_: 1
							}, 8, ["title", "description"])
						]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"aria-description"
			]);
		};
	}
}), [["__cssModules", { "$style": { group: "_group_vd7ob_1" } }]]);
export { AboutModal_default as default };
