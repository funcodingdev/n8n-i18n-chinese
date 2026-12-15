import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, FT as useSettingsStore, rI as N8nBadge_default } from "./app-l3tm443v.js";
// src/app/components/EngineBadge.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var EngineBadge_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "EngineBadge",
	props: {
		engine: {},
		size: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const settingsStore = useSettingsStore();
		const label = computed(() => i18n.baseText("generic.engine", { interpolate: { engine: props.engine } }));
		return (_ctx, _cache) => {
			return unref(settingsStore).isEngineV2Enabled ? (openBlock(), createBlock(unref(N8nBadge_default), {
				key: 0,
				size: props.size,
				class: normalizeClass(_ctx.$style.badge)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(label.value), 1)]),
				_: 1
			}, 8, ["size", "class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { badge: "_badge_r5fzu_1" } }]]);
export { EngineBadge_default as t };
