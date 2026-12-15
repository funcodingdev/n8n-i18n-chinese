import { Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Nd as computed, Rd as createSlots, Ud as defineComponent, Vd as createVNode, Vo as useRoute, df as resolveComponent, if as onMounted, sf as openBlock, tf as onBeforeUnmount, xf as watch } from "./vendor-BmMVt6si.js";
import { Du as usePushConnectionStore, Ji as useInstanceAiStore, ON as BaseLayout_default, nd as useLogsStore } from "./app-l3tm443v.js";
import { t as AppSidebar_default } from "./AppSidebar-Bwtneu1Z.js";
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
