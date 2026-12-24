import { Af as openBlock, Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, nf as computed, of as createElementBlock, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, ND as useRootStore, ag as useMessage, jR as N8nActionDropdown_default, qO as ResponseError, xu as deleteApp, xz as useI18n, zu as getAppPermissions } from "./app-f9PnIkQ4.js";
// ../../modules/apps/frontend/src/components/AppActions.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = {
	key: 0,
	"data-test-id": "app-actions"
};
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
			id: "delete"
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
			return canDelete.value ? (openBlock(), createElementBlock("span", _hoisted_1, [createVNode(unref(N8nActionDropdown_default), {
				items: actions.value,
				placement: "bottom-end",
				onSelect: onAction
			}, null, 8, ["items"])])) : createCommentVNode("", true);
		};
	}
});
export { AppActions_default as t };
