import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Ud as defineComponent, Vd as createVNode, Zd as mergeModels, _f as useModel, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString, yf as useTemplateRef } from "./vendor-BmMVt6si.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, MO as PROMOTION_COMMIT_MESSAGE_MAX_LENGTH, _F as N8nInputLabel_default, fI as Input_default, xI as N8nText_default } from "./app-l3tm443v.js";
// ../../modules/promotions/frontend/src/components/PromotionCharacterCount.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PromotionCharacterCount_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionCharacterCount",
	props: {
		value: {},
		max: {},
		showWhenEmpty: { type: Boolean }
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return __props.value || __props.showWhenEmpty ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				size: "xsmall",
				color: "text-light",
				class: normalizeClass(_ctx.$style.characterCount)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.characterCount", { interpolate: {
					count: String(__props.value.length),
					max: String(__props.max)
				} })), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { characterCount: "_characterCount_alw37_1" } }]]);
// ../../modules/promotions/frontend/src/components/PromotionCommitMessageField.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/promotions/frontend/src/components/PromotionCommitMessageField.vue
var PromotionCommitMessageField_default = /* @__PURE__ */ defineComponent({
	__name: "PromotionCommitMessageField",
	props: /*@__PURE__*/ mergeModels({ disabled: { type: Boolean } }, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		/** Optional. The backend generates the message when the trimmed value is empty. */
		const commitMessage = useModel(__props, "modelValue");
		const i18n = useI18n();
		const input = useTemplateRef("input");
		__expose({ focus: () => input.value?.focus() });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nInputLabel_default), {
				"input-name": "promote-commit-message",
				label: unref(i18n).baseText("promotions.commitMessage.label")
			}, {
				default: withCtx(() => [createVNode(unref(Input_default), {
					id: "promote-commit-message",
					ref_key: "input",
					ref: input,
					modelValue: commitMessage.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => commitMessage.value = $event),
					type: "textarea",
					rows: 3,
					maxlength: unref(PROMOTION_COMMIT_MESSAGE_MAX_LENGTH),
					disabled: __props.disabled,
					placeholder: unref(i18n).baseText("promotions.commitMessage.placeholder"),
					"data-test-id": "promote-commit-message"
				}, null, 8, [
					"modelValue",
					"maxlength",
					"disabled",
					"placeholder"
				]), createVNode(PromotionCharacterCount_default, {
					value: commitMessage.value,
					max: unref(PROMOTION_COMMIT_MESSAGE_MAX_LENGTH),
					"data-test-id": "promote-commit-message-character-count"
				}, null, 8, ["value", "max"])]),
				_: 1
			}, 8, ["label"]);
		};
	}
});
export { PromotionCommitMessageField_default as t };
