import { Jd as init_runtime_core_esm_bundler, Ld as createElementBlock, Nd as computed, Ud as defineComponent, sf as openBlock, uf as renderSlot } from "./vendor-BmMVt6si.js";
import { FT as useSettingsStore } from "./app-l3tm443v.js";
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
			return openBlock(), createElementBlock("div", null, [canAccess.value ? renderSlot(_ctx.$slots, "default", { key: 0 }) : renderSlot(_ctx.$slots, "fallback", { key: 1 })]);
		};
	}
});
export { EnterpriseEdition_ee_default as t };
