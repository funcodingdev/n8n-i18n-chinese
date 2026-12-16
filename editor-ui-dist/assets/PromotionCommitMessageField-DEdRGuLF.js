import { $d as createElementBlock, Cf as openBlock, Ff as useTemplateRef, Gd as Fragment, Gf as init_reactivity_esm_bundler, Nf as useModel, Pp as toDisplayString, Qd as createCommentVNode, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, op as toValue, pf as mergeModels, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { JI as N8nInputLabel_default, gR as useI18n, nR as N8nText_default, oR as N8nIcon_default, qL as Input_default, qk as PROMOTION_COMMIT_MESSAGE_MAX_LENGTH, sR as _plugin_vue_export_helper_default } from "./app-CZfoQdN6.js";
// ../../modules/promotions/frontend/src/composables/usePromotionUnresolvedSummary.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** A row names this many dependencies. It counts the others. */
var NAMED_DEPENDENCIES = 2;
var dependencyKey = ({ kind, id, name }) => `${kind}:${id ?? name}`;
/**
* What a confirmation says about the dependencies that a Promote or an Apply leaves unresolved.
* The sentence counts the workflows that cannot be published. The rows name those workflows, each
* with the dependencies that it misses. So the user reads the effect first and the cause second.
* `dependencies` must hold only the entries of the workflows that the operation includes.
*/
function usePromotionUnresolvedSummary(dependencies, direction) {
	const i18n = useI18n();
	const names = computed(() => new Map(toValue(dependencies).map((entry) => [dependencyKey(entry), entry.name])));
	const workflows = computed(() => {
		const byId = /* @__PURE__ */ new Map();
		for (const dependency of toValue(dependencies)) for (const { workflows: users } of dependency.consumers) for (const { id, name } of users) {
			const entry = byId.get(id) ?? {
				name,
				missing: /* @__PURE__ */ new Set()
			};
			entry.missing.add(dependencyKey(dependency));
			byId.set(id, entry);
		}
		return [...byId].map(([id, { name, missing }]) => ({
			id,
			name,
			missing: [...missing].flatMap((key) => names.value.get(key) ?? [])
		}));
	});
	function describeMissing(missing) {
		const shown = missing.slice(0, NAMED_DEPENDENCIES).join(", ");
		const more = missing.length - NAMED_DEPENDENCIES;
		return more > 0 ? i18n.baseText("promotions.unresolved.missingMore", { interpolate: {
			names: shown,
			count: String(more)
		} }) : i18n.baseText("promotions.unresolved.missing", { interpolate: { names: shown } });
	}
	return {
		lead: computed(() => {
			const [key, count] = workflows.value.length > 0 ? [`promotions.unresolved.lead.${direction}`, workflows.value.length] : [`promotions.unresolved.lead.none.${direction}`, names.value.size];
			return i18n.baseText(key, {
				adjustToNumber: count,
				interpolate: { count: String(count) }
			});
		}),
		rows: computed(() => workflows.value.length > 0 ? workflows.value.map(({ id, name, missing }) => ({
			key: id,
			name,
			detail: describeMissing(missing)
		})) : [...names.value].map(([key, name]) => ({
			key,
			name
		})))
	};
}
// ../../modules/promotions/frontend/src/components/PromotionUnresolvedSummary.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PromotionUnresolvedSummary_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "PromotionUnresolvedSummary",
	props: {
		lead: {},
		rows: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.summary),
				"data-test-id": "promotion-unresolved-summary"
			}, [
				createVNode(unref(N8nIcon_default), {
					icon: "triangle-alert",
					size: "medium",
					color: "warning",
					class: normalizeClass(_ctx.$style.icon)
				}, null, 8, ["class"]),
				createVNode(unref(N8nText_default), {
					color: "text-base",
					"data-test-id": "promotion-unresolved-lead"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.lead), 1)]),
					_: 1
				}),
				createBaseVNode("ul", {
					class: normalizeClass(_ctx.$style.list),
					"data-test-id": "promotion-unresolved-list"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.rows, (row) => {
					return openBlock(), createElementBlock("li", {
						key: row.key,
						class: normalizeClass(_ctx.$style.row),
						"data-test-id": "promotion-unresolved-row"
					}, [createVNode(unref(N8nText_default), {
						bold: "",
						size: "small",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(row.name), 1)]),
						_: 2
					}, 1024), row.detail ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(row.detail), 1)]),
						_: 2
					}, 1024)) : createCommentVNode("", true)], 2);
				}), 128))], 2)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	summary: "_summary_1clzv_1",
	icon: "_icon_1clzv_7",
	list: "_list_1clzv_11",
	row: "_row_1clzv_24"
} }]]);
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
export { PromotionUnresolvedSummary_default as n, usePromotionUnresolvedSummary as r, PromotionCommitMessageField_default as t };
