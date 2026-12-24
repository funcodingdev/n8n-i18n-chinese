import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, rf as createBaseVNode, uf as createVNode, vf as inject } from "./vendor-DVQduz7e.js";
import { n as ASSISTANT_ARTIFACT_CARDS, r as ASSISTANT_NODE_VERSION_CHANGES, t as ArtifactCard_default, v as useArtifactThread } from "./ArtifactCard-BLPvHHyE.js";
import { dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, hR as N8nCard_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
// src/features/ai/instanceAi/assistantAgent/AssistantArtifactCard.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/ai/instanceAi/assistantAgent/AssistantArtifactCard.vue
var AssistantArtifactCard_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantArtifactCard",
	props: { toolCall: {} },
	setup(__props) {
		const props = __props;
		const thread = useArtifactThread();
		const cards = inject(ASSISTANT_ARTIFACT_CARDS, void 0);
		const artifact = computed(() => cards?.value.get(props.toolCall.toolCallId));
		const entry = computed(() => artifact.value ? thread.producedArtifacts.get(artifact.value.resourceId) : void 0);
		const completedAt = computed(() => props.toolCall.endTime === void 0 ? void 0 : new Date(props.toolCall.endTime).toISOString());
		return (_ctx, _cache) => {
			return artifact.value ? (openBlock(), createBlock(ArtifactCard_default, {
				key: 0,
				type: artifact.value.type,
				name: entry.value?.name ?? artifact.value.name,
				"resource-id": artifact.value.resourceId,
				"project-id": artifact.value.projectId,
				archived: entry.value?.archived,
				"completed-at": completedAt.value
			}, null, 8, [
				"type",
				"name",
				"resource-id",
				"project-id",
				"archived",
				"completed-at"
			])) : createCommentVNode("", true);
		};
	}
});
// src/features/ai/instanceAi/assistantAgent/AssistantNodeVersionChanges.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var _hoisted_2 = ["aria-label"];
var AssistantNodeVersionChanges_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantNodeVersionChanges",
	props: { changes: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const KINDS = [
			"setAside",
			"changedDefault",
			"mapped"
		];
		const BUCKETS = {
			setAside: {
				summaryKey: "nodeSettings.versionChange.setAside.summary",
				testId: "assistant-node-version-set-aside"
			},
			changedDefault: {
				summaryKey: "nodeSettings.versionChange.changedDefaults.summary",
				testId: "assistant-node-version-defaults"
			},
			mapped: {
				summaryKey: "nodeSettings.versionChange.mapped.summary",
				testId: "assistant-node-version-mapped"
			}
		};
		const entries = computed(() => props.changes.map((change) => ({
			...change,
			buckets: KINDS.map((kind) => ({
				kind,
				...BUCKETS[kind],
				rows: change.outcomes.filter((outcome) => outcome.kind === kind)
			})).filter((bucket) => bucket.rows.length > 0)
		})));
		const countText = (key, count) => i18n.baseText(key, {
			adjustToNumber: count,
			interpolate: { count }
		});
		function formatValue(value) {
			if (typeof value !== "boolean") return value;
			return i18n.baseText(value ? "nodeSettings.versionChange.on" : "nodeSettings.versionChange.off");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nCard_default), {
				class: normalizeClass(_ctx.$style.card),
				"data-test-id": "assistant-node-version-changes"
			}, {
				default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(entries.value, (entry, entryIndex) => {
					return openBlock(), createElementBlock("div", {
						key: entryIndex,
						class: normalizeClass(_ctx.$style.body),
						"data-test-id": "assistant-node-version-change"
					}, [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createVNode(unref(N8nText_default), {
							step: "2xs",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(entry.nodeName), 1)]),
							_: 2
						}, 1024), createVNode(unref(N8nText_default), { step: "2xs" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.updated", { interpolate: { version: String(entry.toVersion) } })), 1)]),
							_: 2
						}, 1024)], 2),
						(openBlock(true), createElementBlock(Fragment, null, renderList(entry.buckets, (bucket) => {
							return openBlock(), createElementBlock("details", {
								key: bucket.kind,
								class: normalizeClass(_ctx.$style.bucket),
								"data-test-id": bucket.testId
							}, [createBaseVNode("summary", { class: normalizeClass(_ctx.$style.summary) }, [createVNode(unref(N8nText_default), { step: "2xs" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(countText(bucket.summaryKey, bucket.rows.length)), 1)]),
								_: 2
							}, 1024), createVNode(unref(N8nIcon_default), {
								icon: "chevron-down",
								size: "small",
								class: normalizeClass(_ctx.$style.chevron)
							}, null, 8, ["class"])], 2), createBaseVNode("ul", {
								class: normalizeClass(_ctx.$style.rows),
								role: "list"
							}, [(openBlock(true), createElementBlock(Fragment, null, renderList(bucket.rows, (row, rowIndex) => {
								return openBlock(), createElementBlock("li", {
									key: rowIndex,
									class: normalizeClass(_ctx.$style.row)
								}, [
									createVNode(unref(N8nText_default), { step: "2xs" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(row.label), 1)]),
										_: 2
									}, 1024),
									createBaseVNode("span", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(formatValue(row.oldValue)), 3),
									row.newValue !== void 0 ? (openBlock(), createElementBlock("span", {
										key: 0,
										class: normalizeClass(_ctx.$style.change)
									}, [createBaseVNode("span", {
										role: "img",
										"aria-label": unref(i18n).baseText("nodeSettings.versionChange.changedTo")
									}, "→", 8, _hoisted_2), createBaseVNode("span", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(formatValue(row.newValue)), 3)], 2)) : createCommentVNode("", true)
								], 2);
							}), 128))], 2)], 10, _hoisted_1);
						}), 128)),
						entry.outcomesOmitted ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							step: "2xs"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(countText("nodeSettings.versionChange.omitted", entry.outcomesOmitted)), 1)]),
							_: 2
						}, 1024)) : createCommentVNode("", true),
						createVNode(unref(N8nText_default), {
							step: "2xs",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("nodeSettings.versionChange.behavior")), 1)]),
							_: 1
						})
					], 2);
				}), 128))]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	card: "_card_b1v8j_7",
	body: "_body_b1v8j_11",
	header: "_header_b1v8j_19",
	summary: "_summary_b1v8j_26",
	bucket: "_bucket_b1v8j_42",
	chevron: "_chevron_b1v8j_42",
	rows: "_rows_b1v8j_46",
	row: "_row_b1v8j_46",
	change: "_change_b1v8j_63",
	chip: "_chip_b1v8j_70"
} }]]);
// src/features/ai/instanceAi/assistantAgent/AssistantToolFooter.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var AssistantToolFooter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantToolFooter",
	props: { toolCall: {} },
	setup(__props) {
		const props = __props;
		const versionChanges = inject(ASSISTANT_NODE_VERSION_CHANGES, void 0);
		const changes = computed(() => versionChanges?.value.get(props.toolCall.toolCallId));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(AssistantArtifactCard_default, { "tool-call": __props.toolCall }, null, 8, ["tool-call"]), changes.value ? (openBlock(), createBlock(AssistantNodeVersionChanges_default, {
				key: 0,
				changes: changes.value
			}, null, 8, ["changes"])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": { footer: "_footer_14d57_1" } }]]);
export { AssistantToolFooter_default as default };
