import { Cf as openBlock, Ef as renderSlot, Gf as init_reactivity_esm_bundler, Pp as toDisplayString, Qd as createCommentVNode, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { gR as useI18n, nR as N8nText_default, oR as N8nIcon_default, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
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
