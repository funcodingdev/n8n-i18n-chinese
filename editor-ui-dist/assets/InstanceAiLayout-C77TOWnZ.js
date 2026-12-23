import { Af as openBlock, Df as onMounted, Kf as withCtx, Pf as resolveComponent, Uo as useRoute, Wf as watch, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, nf as computed, sf as createSlots, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { Rd as usePushConnectionStore, ia as useInstanceAiStore, pf as useLogsStore, uI as BaseLayout_default } from "./app-B14ub3uy.js";
import { t as AppSidebar_default } from "./AppSidebar-Csq5ohE0.js";
// src/app/layouts/InstanceAiLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
var isLogsPanelOpenInArtifact = false;
// src/app/layouts/InstanceAiLayout.vue
var InstanceAiLayout_default = /* @__PURE__ */ defineComponent({
	__name: "InstanceAiLayout",
	setup(__props) {
		const pushConnectionStore = usePushConnectionStore();
		const logsStore = useLogsStore();
		const route = useRoute();
		const instanceAiStore = useInstanceAiStore();
		const showSidebar = computed(() => !instanceAiStore.isOnboardingChromeHidden(String(route.params.threadId ?? "")));
		logsStore.toggleOpen(isLogsPanelOpenInArtifact);
		watch(() => logsStore.isOpen, (isOpen) => {
			isLogsPanelOpenInArtifact = isOpen;
		}, { flush: "sync" });
		onMounted(() => {
			pushConnectionStore.pushConnect();
		});
		onBeforeUnmount(() => {
			pushConnectionStore.pushDisconnect();
		});
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, createSlots({
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 2
			}, [showSidebar.value ? {
				name: "sidebar",
				fn: withCtx(() => [createVNode(AppSidebar_default)]),
				key: "0"
			} : void 0]), 1024);
		};
	}
});
export { InstanceAiLayout_default as default };
