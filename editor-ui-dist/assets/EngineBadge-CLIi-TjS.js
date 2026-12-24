import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed } from "./vendor-DVQduz7e.js";
import { LR as N8nBadge_default, MD as useSettingsStore, fz as _plugin_vue_export_helper_default, xz as useI18n } from "./app-f9PnIkQ4.js";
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
