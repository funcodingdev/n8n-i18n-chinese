import { Af as openBlock, Nf as renderSlot, _f as init_runtime_core_esm_bundler, ff as defineComponent, nf as computed, of as createElementBlock } from "./vendor-DVQduz7e.js";
import { MD as useSettingsStore } from "./app-B14ub3uy.js";
// src/app/components/EnterpriseEdition.ee.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/components/EnterpriseEdition.ee.vue
var EnterpriseEdition_ee_default = /* @__PURE__ */ defineComponent({
	__name: "EnterpriseEdition.ee",
	props: { features: { default: () => [] } },
	setup(__props) {
		const props = __props;
		const settingsStore = useSettingsStore();
		const canAccess = computed(() => props.features.reduce((acc, feature) => acc && !!settingsStore.isEnterpriseFeatureEnabled[feature], true));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [canAccess.value ? renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 0) : renderSlot(_ctx.$slots, "fallback", {}, void 0, void 0, 1)]);
		};
	}
});
export { EnterpriseEdition_ee_default as t };
