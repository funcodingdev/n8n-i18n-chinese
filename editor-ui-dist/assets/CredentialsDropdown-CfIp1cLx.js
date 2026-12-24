import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { XL as N8nOption_default, YL as N8nSelect_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, ni as AiGatewayCredentialOption_default, nz as N8nTooltip_default, ri as AiGatewayBalanceIndicator_default, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
// src/features/credentials/components/CredentialPicker/CredentialsDropdown.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["disabled"];
var CredentialsDropdown_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CredentialsDropdown",
	props: {
		credentialOptions: {},
		selectedCredentialId: {},
		permissions: {},
		placeholder: {},
		loading: { type: Boolean },
		disabled: { type: Boolean },
		teleported: { type: Boolean },
		size: {},
		managedOption: {}
	},
	emits: ["credentialSelected", "newCredential"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const selectRefs = ref(null);
		const filter = ref("");
		function matches(needle, haystack) {
			return haystack.toLocaleLowerCase().includes(needle.toLocaleLowerCase());
		}
		const filteredOptions = computed(() => {
			if (!filter.value) return props.credentialOptions;
			return props.credentialOptions.filter((option) => matches(filter.value, option.name) || option.homeProject?.name && matches(filter.value, option.homeProject.name));
		});
		const showManagedOption = computed(() => props.managedOption && (!filter.value || matches(filter.value, props.managedOption.label)));
		const isManagedSelected = computed(() => !!props.managedOption && props.selectedCredentialId === props.managedOption.value);
		const selectedPrefixIcon = computed(() => {
			if (isManagedSelected.value) return "wallet";
			if (props.selectedCredentialId) return "key-round";
		});
		const onFilter = (newFilter = "") => {
			filter.value = newFilter;
		};
		const onVisibleChange = (visible) => {
			if (!visible) filter.value = "";
		};
		const closeSelect = () => {
			selectRefs.value?.innerSelect?.handleClose();
			selectRefs.value?.blur();
		};
		const onCredentialSelected = (credentialId) => {
			closeSelect();
			emit("credentialSelected", credentialId);
		};
		const onCreateNewCredential = async () => {
			closeSelect();
			await nextTick();
			emit("newCredential");
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.selectContainer) }, [createVNode(unref(N8nSelect_default), {
				ref_key: "selectRefs",
				ref: selectRefs,
				size: props.size ?? "small",
				filterable: "",
				"filter-method": onFilter,
				"model-value": props.selectedCredentialId,
				placeholder: props.placeholder,
				loading: props.loading,
				disabled: props.disabled,
				teleported: props.teleported ?? false,
				"fit-input-width": "",
				class: normalizeClass({
					[_ctx.$style.selectWithIcon]: !!selectedPrefixIcon.value,
					[_ctx.$style.selectWithBalance]: isManagedSelected.value && __props.managedOption?.pill
				}),
				"popper-class": _ctx.$style.selectPopper,
				"onUpdate:modelValue": onCredentialSelected,
				onVisibleChange
			}, createSlots({
				empty: withCtx(() => []),
				footer: withCtx(() => [createVNode(unref(N8nTooltip_default), {
					disabled: props.permissions.create,
					content: unref(i18n).baseText("nodeCredentials.createNew.permissionDenied"),
					placement: "top"
				}, {
					default: withCtx(() => [createBaseVNode("button", {
						type: "button",
						"data-test-id": "node-credentials-select-item-new",
						class: normalizeClass([_ctx.$style.newCredential]),
						disabled: !props.permissions.create,
						onClick: _cache[0] || (_cache[0] = ($event) => onCreateNewCredential())
					}, [createVNode(unref(N8nIcon_default), {
						size: "large",
						icon: "plus",
						class: normalizeClass(_ctx.$style.optionIcon)
					}, null, 8, ["class"]), createTextVNode(" " + toDisplayString(unref(i18n).baseText("nodeCredentials.createNew")), 1)], 10, _hoisted_1)]),
					_: 1
				}, 8, ["disabled", "content"])]),
				default: withCtx(() => [showManagedOption.value && __props.managedOption ? (openBlock(), createBlock(unref(N8nOption_default), {
					key: __props.managedOption.value,
					"data-test-id": `node-credentials-select-item-${__props.managedOption.value}`,
					label: __props.managedOption.label,
					value: __props.managedOption.value,
					onClick: closeSelect
				}, {
					default: withCtx(() => [createVNode(AiGatewayCredentialOption_default, {
						label: __props.managedOption.label,
						pill: __props.managedOption.pill,
						selected: isManagedSelected.value
					}, null, 8, [
						"label",
						"pill",
						"selected"
					])]),
					_: 1
				}, 8, [
					"data-test-id",
					"label",
					"value"
				])) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(filteredOptions.value, (item) => {
					return openBlock(), createBlock(unref(N8nOption_default), {
						key: item.id,
						"data-test-id": `node-credentials-select-item-${item.id}`,
						label: item.name,
						value: item.id,
						onClick: closeSelect
					}, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.credentialOption) }, [
							createVNode(unref(N8nIcon_default), {
								icon: "key-round",
								size: "large",
								class: normalizeClass(_ctx.$style.optionIcon)
							}, null, 8, ["class"]),
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.optionText) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.optionPrimary) }, [createVNode(unref(N8nText_default), { class: normalizeClass(_ctx.$style.optionName) }, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
								_: 2
							}, 1032, ["class"]), item.typeDisplayName ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								color: "text-light",
								class: normalizeClass(_ctx.$style.optionType)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.typeDisplayName), 1)]),
								_: 2
							}, 1032, ["class"])) : createCommentVNode("", true)], 2), item.homeProject?.name ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								color: "text-light",
								class: normalizeClass(_ctx.$style.optionOwner)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(item.homeProject.name), 1)]),
								_: 2
							}, 1032, ["class"])) : createCommentVNode("", true)], 2),
							props.selectedCredentialId === item.id ? (openBlock(), createBlock(unref(N8nIcon_default), {
								key: 0,
								icon: "check",
								size: "large",
								class: normalizeClass(_ctx.$style.checkIcon)
							}, null, 8, ["class"])) : createCommentVNode("", true)
						], 2)]),
						_: 2
					}, 1032, [
						"data-test-id",
						"label",
						"value"
					]);
				}), 128))]),
				_: 2
			}, [selectedPrefixIcon.value ? {
				name: "prefix",
				fn: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: selectedPrefixIcon.value,
					size: "large",
					class: normalizeClass(_ctx.$style.optionIcon)
				}, null, 8, ["icon", "class"])]),
				key: "0"
			} : void 0]), 1032, [
				"size",
				"model-value",
				"placeholder",
				"loading",
				"disabled",
				"teleported",
				"class",
				"popper-class"
			]), isManagedSelected.value && __props.managedOption?.pill && !filter.value ? (openBlock(), createBlock(AiGatewayBalanceIndicator_default, {
				key: 0,
				label: __props.managedOption.label,
				pill: __props.managedOption.pill
			}, null, 8, ["label", "pill"])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	selectContainer: "_selectContainer_16nte_1",
	selectWithIcon: "_selectWithIcon_16nte_29",
	selectWithBalance: "_selectWithBalance_16nte_33",
	selectPopper: "_selectPopper_16nte_37",
	newCredential: "_newCredential_16nte_60",
	credentialOption: "_credentialOption_16nte_70",
	optionText: "_optionText_16nte_78",
	optionPrimary: "_optionPrimary_16nte_85",
	optionIcon: "_optionIcon_16nte_92",
	optionName: "_optionName_16nte_99",
	optionType: "_optionType_16nte_108",
	optionOwner: "_optionOwner_16nte_113",
	checkIcon: "_checkIcon_16nte_120"
} }]]);
export { CredentialsDropdown_default as t };
