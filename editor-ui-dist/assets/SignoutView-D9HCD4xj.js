import { Af as openBlock, Df as onMounted, Wo as useRouter, _f as init_runtime_core_esm_bundler, ff as defineComponent, of as createElementBlock } from "./vendor-DVQduz7e.js";
import { AD as useUsersStore, CD as useToast, wD as VIEWS, xt as useSSOStore, xz as useI18n } from "./app-B14ub3uy.js";
// src/features/core/auth/views/SignoutView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/core/auth/views/SignoutView.vue
var SignoutView_default = /* @__PURE__ */ defineComponent({
	__name: "SignoutView",
	setup(__props) {
		const usersStore = useUsersStore();
		const ssoStore = useSSOStore();
		const toast = useToast();
		const router = useRouter();
		const i18n = useI18n();
		const logout = async () => {
			try {
				const viaOidc = ssoStore.isDefaultAuthenticationOidc;
				const { redirectUrl } = await usersStore.logout({ viaOidc });
				window.location.href = redirectUrl ?? router.resolve({ name: VIEWS.SIGNIN }).href;
			} catch (e) {
				toast.showError(e, i18n.baseText("auth.signout.error"));
			}
		};
		onMounted(() => {
			logout();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div");
		};
	}
});
export { SignoutView_default as default };
