import { Cf as openBlock, Gf as init_reactivity_esm_bundler, Qd as createCommentVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { GE as useRootStore, PE as useToast, TL as N8nActionToggle_default, _u as getAppPermissions, eu as deleteApp, gR as useI18n, iO as ResponseError, kh as useMessage } from "./app-CZfoQdN6.js";
// ../../modules/apps/frontend/src/components/AppActions.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/apps/frontend/src/components/AppActions.vue
var AppActions_default = /* @__PURE__ */ defineComponent({
	__name: "AppActions",
	props: { app: {} },
	emits: ["deleted"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const message = useMessage();
		const rootStore = useRootStore();
		const canDelete = computed(() => getAppPermissions(props.app.projectId).canDelete);
		const actions = computed(() => [{
			label: i18n.baseText("generic.delete"),
			value: "delete"
		}]);
		async function onAction(action) {
			if (action !== "delete") return;
			if (await message.confirm(i18n.baseText("apps.delete.message", { interpolate: { name: props.app.name } }), i18n.baseText("apps.delete.title"), {
				confirmButtonText: i18n.baseText("generic.delete"),
				cancelButtonText: i18n.baseText("generic.cancel"),
				type: "warning"
			}) !== "confirm") return;
			try {
				await deleteApp(rootStore.restApiContext, props.app.projectId, props.app.id);
				emit("deleted", props.app.id);
			} catch (error) {
				if (error instanceof ResponseError && error.httpStatusCode === 404) {
					emit("deleted", props.app.id);
					return;
				}
				toast.showError(error, i18n.baseText("apps.delete.error"));
			}
		}
		return (_ctx, _cache) => {
			return canDelete.value ? (openBlock(), createBlock(unref(N8nActionToggle_default), {
				key: 0,
				actions: actions.value,
				theme: "dark",
				"data-test-id": "app-actions",
				onAction
			}, null, 8, ["actions"])) : createCommentVNode("", true);
		};
	}
});
export { AppActions_default as t };
