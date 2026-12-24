import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Cp as init_shared_esm_bundler, Cr as require_startCase, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, uf as createVNode } from "./vendor-DVQduz7e.js";
import { t as ParameterInputExpanded_default } from "./ParameterInputExpanded-DzOvJxWP.js";
import { t as CredentialInputs_default } from "./CredentialInputs-DKmQvrlk.js";
import { a as extractTemplateMarkers, d as parseTemplatedAuthField, f as storedPlaceholderValue, l as parsePlaceholderDefs, n as cleanPlaceholderValue, u as parsePlaceholderValues } from "./templatedAuth.utils-BjMHdWHn.js";
import { JL as N8nSwitch_default, OF as CREDENTIAL_BLANKING_VALUE, QL as N8nInputLabel_default, QR as Input_default, cL as N8nSegmentControl_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
// src/features/credentials/components/CredentialEdit/TemplatedAuthSimpleView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var import_startCase = /* @__PURE__ */ __toESM(require_startCase(), 1);
var TemplatedAuthSimpleView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TemplatedAuthSimpleView",
	props: {
		credentialData: {},
		compact: { type: Boolean },
		showValidationWarnings: { type: Boolean }
	},
	emits: ["update"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const templateText = computed(() => typeof props.credentialData.template === "string" ? props.credentialData.template : "");
		const template = computed(() => parseTemplatedAuthField(props.credentialData.template, {}));
		const markers = computed(() => extractTemplateMarkers(template.value));
		const defsByName = computed(() => {
			const defs = parsePlaceholderDefs(props.credentialData.placeholderDefs);
			return new Map(defs.map((def) => [def.name, def]));
		});
		const savedValues = computed(() => parsePlaceholderValues(props.credentialData.placeholderValues));
		const editing = ref(markers.value.length === 0);
		const userDrivenState = ref(false);
		watch(markers, (next) => {
			if (!userDrivenState.value) editing.value = next.length === 0;
		});
		function setEditing(value) {
			userDrivenState.value = true;
			editing.value = value;
		}
		const editedValues = ref({ ...savedValues.value });
		function isRequired(name) {
			return defsByName.value.get(name)?.optional !== true;
		}
		const inputNameFor = (index) => `marker_${index}`;
		const markerFor = (inputName) => markers.value[Number(inputName.slice(7))];
		/** One native credential parameter per template marker; defs give the UI.
		*  The def's info renders in the label's tooltip bubble like every other
		*  credential field's help text. */
		const placeholderProperties = computed(() => markers.value.map((name, index) => {
			const def = defsByName.value.get(name);
			return {
				displayName: def?.title || (0, import_startCase.default)(name),
				name: inputNameFor(index),
				type: "string",
				default: "",
				required: isRequired(name),
				...def?.info ? { description: def.info } : {},
				...def?.type === "plain" ? {} : { typeOptions: { password: true } }
			};
		}));
		const parameterValues = computed(() => Object.fromEntries(markers.value.map((name, index) => {
			const value = editedValues.value[name] ?? "";
			const masked = defsByName.value.get(name)?.type !== "plain";
			return [inputNameFor(index), value === "***" && masked ? CREDENTIAL_BLANKING_VALUE : value];
		})));
		function onParameterUpdate(update) {
			const marker = markerFor(update.name);
			if (!marker) return;
			editedValues.value[marker] = storedPlaceholderValue(String(update.value ?? ""));
			const composed = {};
			for (const name of markers.value) {
				const edited = editedValues.value[name] ?? savedValues.value[name] ?? "";
				const cleaned = cleanPlaceholderValue(template.value, name, edited);
				if (cleaned === "" && !isRequired(name)) continue;
				composed[name] = cleaned;
			}
			emit("update", {
				name: "placeholderValues",
				value: JSON.stringify(composed, null, 2)
			});
		}
		function chipLabel(name) {
			return "{{" + name + "}}";
		}
		function emitSetupUpdate(name, value) {
			userDrivenState.value = true;
			emit("update", {
				name,
				value
			});
		}
		function defFor(name) {
			return defsByName.value.get(name) ?? {
				name,
				title: ""
			};
		}
		function setDefField(name, patch) {
			const defs = markers.value.map((marker) => {
				const existing = defFor(marker);
				return marker === name ? {
					...existing,
					...patch
				} : existing;
			});
			emitSetupUpdate("placeholderDefs", JSON.stringify(defs, null, 2));
		}
		function onTemplateInput(value) {
			emitSetupUpdate("template", value);
		}
		const testUrlText = computed(() => typeof props.credentialData.testUrl === "string" ? props.credentialData.testUrl : "");
		const docsUrlText = computed(() => typeof props.credentialData.docsUrl === "string" ? props.credentialData.docsUrl : "");
		const codesText = ref(parseTemplatedAuthField(props.credentialData.acceptedStatusCodes, []).join(", "));
		function onCodesInput(value) {
			codesText.value = value;
			const codes = value.split(/[\s,]+/).map(Number).filter((code) => Number.isInteger(code) && code > 0);
			emitSetupUpdate("acceptedStatusCodes", codes.length ? JSON.stringify(codes) : "");
		}
		const typeOptions = [{
			label: i18n.baseText("credentialEdit.templatedAuth.fieldType.secret"),
			value: "password"
		}, {
			label: i18n.baseText("credentialEdit.templatedAuth.fieldType.plain"),
			value: "plain"
		}];
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.view),
				"data-test-id": "templated-auth-simple-view",
				onKeydown: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"]))
			}, [__props.compact || !editing.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [__props.compact && markers.value.length ? (openBlock(), createBlock(CredentialInputs_default, {
				key: 0,
				compact: "",
				"credential-properties": placeholderProperties.value,
				"credential-data": parameterValues.value,
				"show-validation-warnings": __props.showValidationWarnings,
				"documentation-url": "",
				onUpdate: onParameterUpdate
			}, null, 8, [
				"credential-properties",
				"credential-data",
				"show-validation-warnings"
			])) : markers.value.length ? (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(placeholderProperties.value, (parameter) => {
				return openBlock(), createElementBlock("form", {
					key: parameter.name,
					class: normalizeClass(_ctx.$style.field),
					autocomplete: "off",
					"data-test-id": "templated-auth-value-input",
					onSubmit: _cache[0] || (_cache[0] = withModifiers(() => {}, ["prevent"]))
				}, [createVNode(ParameterInputExpanded_default, {
					parameter,
					value: parameterValues.value[parameter.name],
					"node-values": parameterValues.value,
					label: { size: "medium" },
					"documentation-url": "",
					"event-source": "credentials",
					onUpdate: onParameterUpdate
				}, null, 8, [
					"parameter",
					"value",
					"node-values"
				])], 34);
			}), 128)) : (openBlock(), createElementBlock("div", {
				key: 2,
				class: normalizeClass(_ctx.$style.empty),
				"data-test-id": "templated-auth-empty"
			}, toDisplayString(unref(i18n).baseText("credentialEdit.templatedAuth.noFieldsYet")), 3)), !__props.compact ? (openBlock(), createElementBlock("div", {
				key: 3,
				class: normalizeClass(_ctx.$style.provenance)
			}, [createVNode(unref(N8nButton_default), {
				variant: "outline",
				size: "small",
				"data-test-id": "templated-auth-edit-setup",
				onClick: _cache[1] || (_cache[1] = ($event) => setEditing(true))
			}, {
				default: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "pen",
					size: "xsmall"
				}), createTextVNode(" " + toDisplayString(unref(i18n).baseText("credentialEdit.templatedAuth.editSetup")), 1)]),
				_: 1
			})], 2)) : createCommentVNode("", true)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.editHead) }, [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "small",
					"icon-only": "",
					"aria-label": unref(i18n).baseText("credentialEdit.templatedAuth.backToForm"),
					"data-test-id": "templated-auth-back",
					onClick: _cache[2] || (_cache[2] = ($event) => setEditing(false))
				}, {
					default: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "arrow-left" })]),
					_: 1
				}, 8, ["aria-label"]), createVNode(unref(N8nText_default), {
					size: "medium",
					color: "text-dark",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("credentialEdit.templatedAuth.editSetup")), 1)]),
					_: 1
				})], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("credentialEdit.templatedAuth.template"),
					"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.template.tooltip"),
					bold: false,
					size: "medium"
				}, {
					default: withCtx(() => [createVNode(unref(Input_default), {
						"model-value": templateText.value,
						type: "textarea",
						rows: 6,
						class: normalizeClass(_ctx.$style.mono),
						"data-test-id": "templated-auth-template-input",
						"onUpdate:modelValue": onTemplateInput
					}, null, 8, ["model-value", "class"])]),
					_: 1
				}, 8, ["label", "tooltip-text"])], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("credentialEdit.templatedAuth.fields"),
					"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.fields.tooltip"),
					bold: false,
					size: "medium"
				}, {
					default: withCtx(() => [markers.value.length ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.defs)
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(markers.value, (name) => {
						return openBlock(), createElementBlock("div", {
							key: name,
							class: normalizeClass(_ctx.$style.defCard),
							"data-test-id": "templated-auth-def-card"
						}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.defTop) }, [createBaseVNode("code", { class: normalizeClass(_ctx.$style.chip) }, toDisplayString(chipLabel(name)), 3), createVNode(unref(N8nSwitch_default), {
							"model-value": isRequired(name),
							label: unref(i18n).baseText("credentialEdit.templatedAuth.fieldRequired"),
							size: "small",
							"onUpdate:modelValue": ($event) => setDefField(name, { optional: $event ? void 0 : true })
						}, null, 8, [
							"model-value",
							"label",
							"onUpdate:modelValue"
						])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.defGrid) }, [
							createVNode(unref(N8nInputLabel_default), {
								label: unref(i18n).baseText("credentialEdit.templatedAuth.fieldLabel"),
								"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.fieldLabel.tooltip"),
								bold: false,
								size: "small"
							}, {
								default: withCtx(() => [createVNode(unref(Input_default), {
									size: "small",
									"model-value": defFor(name).title,
									placeholder: unref(import_startCase.default)(name),
									"onUpdate:modelValue": ($event) => setDefField(name, { title: $event })
								}, null, 8, [
									"model-value",
									"placeholder",
									"onUpdate:modelValue"
								])]),
								_: 2
							}, 1032, ["label", "tooltip-text"]),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.typePick) }, [createVNode(unref(N8nSegmentControl_default), {
								size: "small",
								"model-value": defFor(name).type === "plain" ? "plain" : "password",
								options: typeOptions,
								"onUpdate:modelValue": ($event) => setDefField(name, { type: $event === "plain" ? "plain" : "password" })
							}, null, 8, ["model-value", "onUpdate:modelValue"])], 2),
							createVNode(unref(N8nInputLabel_default), {
								label: unref(i18n).baseText("credentialEdit.templatedAuth.fieldHint"),
								"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.fieldHint.tooltip"),
								bold: false,
								size: "small",
								class: normalizeClass(_ctx.$style.defWide)
							}, {
								default: withCtx(() => [createVNode(unref(Input_default), {
									size: "small",
									"model-value": defFor(name).info ?? "",
									"onUpdate:modelValue": ($event) => setDefField(name, { info: $event || void 0 })
								}, null, 8, ["model-value", "onUpdate:modelValue"])]),
								_: 2
							}, 1032, [
								"label",
								"tooltip-text",
								"class"
							])
						], 2)], 2);
					}), 128))], 2)) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.empty)
					}, toDisplayString(unref(i18n).baseText("credentialEdit.templatedAuth.fields.empty")), 3))]),
					_: 1
				}, 8, ["label", "tooltip-text"])], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("credentialEdit.templatedAuth.testUrl"),
					"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.testUrl.tooltip"),
					bold: false,
					size: "medium"
				}, {
					default: withCtx(() => [createVNode(unref(Input_default), {
						size: "small",
						"model-value": testUrlText.value,
						placeholder: unref(i18n).baseText("credentialEdit.templatedAuth.testUrl.placeholder"),
						class: normalizeClass(_ctx.$style.mono),
						"data-test-id": "templated-auth-test-url-input",
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => emitSetupUpdate("testUrl", $event))
					}, null, 8, [
						"model-value",
						"placeholder",
						"class"
					])]),
					_: 1
				}, 8, ["label", "tooltip-text"])], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("credentialEdit.templatedAuth.codes"),
					"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.codes.tooltip"),
					bold: false,
					size: "medium"
				}, {
					default: withCtx(() => [createVNode(unref(Input_default), {
						size: "small",
						"model-value": codesText.value,
						placeholder: unref(i18n).baseText("credentialEdit.templatedAuth.codes.placeholder"),
						class: normalizeClass([_ctx.$style.mono, _ctx.$style.narrow]),
						"data-test-id": "templated-auth-codes-input",
						"onUpdate:modelValue": onCodesInput
					}, null, 8, [
						"model-value",
						"placeholder",
						"class"
					])]),
					_: 1
				}, 8, ["label", "tooltip-text"])], 2),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.section) }, [createVNode(unref(N8nInputLabel_default), {
					label: unref(i18n).baseText("credentialEdit.templatedAuth.docsUrl"),
					"tooltip-text": unref(i18n).baseText("credentialEdit.templatedAuth.docsUrl.tooltip"),
					bold: false,
					size: "medium"
				}, {
					default: withCtx(() => [createVNode(unref(Input_default), {
						size: "small",
						"model-value": docsUrlText.value,
						placeholder: unref(i18n).baseText("credentialEdit.templatedAuth.docsUrl.placeholder"),
						class: normalizeClass(_ctx.$style.mono),
						"data-test-id": "templated-auth-docs-url-input",
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => emitSetupUpdate("docsUrl", $event))
					}, null, 8, [
						"model-value",
						"placeholder",
						"class"
					])]),
					_: 1
				}, 8, ["label", "tooltip-text"])], 2)
			], 64))], 34);
		};
	}
}), [["__cssModules", { "$style": {
	view: "_view_rbl8e_1",
	field: "_field_rbl8e_7",
	empty: "_empty_rbl8e_12",
	provenance: "_provenance_rbl8e_21",
	editHead: "_editHead_rbl8e_29",
	section: "_section_rbl8e_35",
	mono: "_mono_rbl8e_40",
	narrow: "_narrow_rbl8e_49",
	defs: "_defs_rbl8e_53",
	defCard: "_defCard_rbl8e_59",
	defTop: "_defTop_rbl8e_66",
	chip: "_chip_rbl8e_74",
	defGrid: "_defGrid_rbl8e_83",
	typePick: "_typePick_rbl8e_90",
	defWide: "_defWide_rbl8e_96"
} }]]);
export { TemplatedAuthSimpleView_default as t };
