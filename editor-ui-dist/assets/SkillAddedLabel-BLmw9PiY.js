import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, sz as N8nText_default, xz as useI18n } from "./app-B14ub3uy.js";
// src/features/shared/skills/SkillAddedLabel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SkillAddedLabel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillAddedLabel",
	props: { scopes: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const addedTo = computed(() => {
			const scope = new Intl.ListFormat(i18n.locale, {
				type: "unit",
				style: "short"
			}).format(props.scopes?.map(({ label }) => label) ?? []);
			return i18n.baseText("settings.context.skills.catalog.addedTo", { interpolate: { scope } });
		});
		return (_ctx, _cache) => {
			return __props.scopes?.length || _ctx.$slots.default ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				class: normalizeClass(_ctx.$style.label),
				color: "success",
				size: "small"
			}, {
				default: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "check",
					size: "small",
					"aria-hidden": "true"
				}), createBaseVNode("span", null, [renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString(addedTo.value), 1)])])]),
				_: 3
			}, 8, ["class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { label: "_label_moo01_1" } }]]);
export { SkillAddedLabel_default as t };
