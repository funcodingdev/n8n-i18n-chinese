import { Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kf as withCtx, Lp as normalizeProps, Mf as renderList, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bf as mergeModels, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, mf as guardReactiveProps, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { PL as ItemGroup_default, PR as DropdownMenu_default, XL as N8nOption_default, YL as N8nSelect_default, b_ as useWorkflowsListStore, cz as N8nIconButton_default, dh as useNodeTypesStore, dp as NodeIcon_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, nz as N8nTooltip_default, sR as Select_default, sz as N8nText_default, wD as VIEWS, xz as useI18n } from "./app-f9PnIkQ4.js";
import { a as hitlToolKey, i as hitlMcpServerKey, n as hitlConfigurationToolKeys, o as hitlToolKeys } from "./useAgentApprovalDestinationsEnabled-Da5jAZqp.js";
import { t as formatToolNameForDisplay } from "./toolDisplayName-CWePeLQD.js";
import { t as AgentChipButton_default } from "./AgentChipButton-CUf0Gbqb.js";
import { d as guardrailKindLabelKey, n as TOOL_GUARDRAIL_KINDS } from "./guardrails-CVENdrKO.js";
import { t as AgentModal_default } from "./AgentModal-nrTqIxPC.js";
import { n as approvalName, t as AgentApprovalDestinationMenu_default } from "./AgentApprovalDestinationMenu-dIo0cyDf.js";
import { t as AgentFormSettingRow_default } from "./AgentFormSettingRow-BUoc8fJF.js";
// src/features/agents/components/AgentPillField.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["aria-label", "data-testid"];
var _hoisted_2 = ["disabled", "onClick"];
var AgentPillField_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentPillField",
	props: /*@__PURE__*/ mergeModels({
		label: {},
		description: {},
		addLabel: {},
		items: {},
		showItems: {
			type: Boolean,
			default: true
		},
		hideLabel: { type: Boolean },
		hideAdd: { type: Boolean },
		showAddLabel: { type: Boolean },
		pills: {},
		disabled: { type: Boolean },
		embedded: { type: Boolean },
		testId: { default: "agent-pill-field" }
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"select",
		"remove",
		"edit"
	], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		function select(value) {
			if (props.disabled || typeof value !== "string") return;
			emit("select", value);
			open.value = false;
		}
		watch(() => props.disabled || !props.showItems, (inactive) => {
			if (inactive) open.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass([_ctx.$style.field, {
					[_ctx.$style.embedded]: __props.embedded,
					[_ctx.$style.withoutLabel]: __props.hideLabel
				}]),
				role: "group",
				"aria-label": __props.label,
				"data-testid": __props.testId
			}, [_ctx.$slots.header ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.fullRow)
			}, [renderSlot(_ctx.$slots, "header")], 2)) : createCommentVNode("", true), __props.showItems ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				!__props.hideLabel ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.labelInfo)
				}, [createVNode(unref(N8nText_default), {
					bold: "",
					size: "medium",
					class: normalizeClass(_ctx.$style.label)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.label), 1)]),
					_: 1
				}, 8, ["class"]), __props.description ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					class: normalizeClass(_ctx.$style.description)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
					_: 1
				}, 8, ["class"])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true),
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.pills) }, [renderSlot(_ctx.$slots, "leading-pill"), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.pills, (pill) => {
					return openBlock(), createBlock(AgentChipButton_default, {
						key: pill.value,
						clickable: false,
						deactivated: __props.disabled,
						invalid: pill.invalid,
						icon: pill.icon,
						class: normalizeClass([_ctx.$style.pill, _ctx.$style.removablePill]),
						title: pill.label,
						"data-testid": `${__props.testId}-pill`
					}, createSlots({
						default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.pillContent) }, [pill.editable ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: normalizeClass(_ctx.$style.pillName),
							disabled: __props.disabled,
							onClick: ($event) => !__props.disabled && emit("edit", pill.value)
						}, toDisplayString(pill.label), 11, _hoisted_2)) : (openBlock(), createElementBlock("span", {
							key: 1,
							class: normalizeClass(_ctx.$style.pillName)
						}, toDisplayString(pill.label), 3)), createVNode(unref(N8nIconButton_default), {
							icon: "x",
							variant: "ghost",
							size: "small",
							disabled: __props.disabled,
							"aria-label": unref(i18n).baseText("agents.pillField.remove", { interpolate: { name: pill.label } }),
							"data-testid": `${__props.testId}-remove`,
							onClick: ($event) => !__props.disabled && emit("remove", pill.value)
						}, null, 8, [
							"disabled",
							"aria-label",
							"data-testid",
							"onClick"
						])], 2)]),
						_: 2
					}, [_ctx.$slots["pill-icon"] ? {
						name: "icon",
						fn: withCtx(() => [renderSlot(_ctx.$slots, "pill-icon", { item: pill })]),
						key: "0"
					} : void 0]), 1032, [
						"deactivated",
						"invalid",
						"icon",
						"class",
						"title",
						"data-testid"
					]);
				}), 128))], 2),
				!__props.hideAdd && _ctx.$slots.add ? renderSlot(_ctx.$slots, "add", {}, void 0, void 0, 1) : !__props.hideAdd ? (openBlock(), createBlock(unref(DropdownMenu_default), {
					key: 2,
					modelValue: open.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => open.value = $event),
					items: __props.items,
					disabled: __props.disabled || !__props.items.length,
					teleported: false,
					modal: false,
					placement: "bottom-end",
					width: "var(--spacing--5xl)",
					onSelect: select
				}, createSlots({
					trigger: withCtx(() => [createVNode(unref(N8nTooltip_default), {
						"as-child": "",
						disabled: open.value || __props.disabled || !__props.items.length,
						"content-class": _ctx.$style.addTooltip,
						"disable-hoverable-content": true,
						content: __props.addLabel,
						teleported: true
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "ghost",
							size: "small",
							"icon-only": !__props.showAddLabel,
							disabled: __props.disabled || !__props.items.length,
							"aria-label": __props.addLabel,
							"data-testid": `${__props.testId}-add`
						}, {
							icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
								icon: "plus",
								size: 16
							})]),
							default: withCtx(() => [__props.showAddLabel ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(__props.addLabel), 1)], 64)) : createCommentVNode("", true)]),
							_: 1
						}, 8, [
							"icon-only",
							"disabled",
							"aria-label",
							"data-testid"
						])]),
						_: 1
					}, 8, [
						"disabled",
						"content-class",
						"content"
					])]),
					_: 2
				}, [_ctx.$slots["item-leading"] ? {
					name: "item-leading",
					fn: withCtx((slotProps) => [renderSlot(_ctx.$slots, "item-leading", normalizeProps(guardReactiveProps(slotProps)))]),
					key: "0"
				} : void 0]), 1032, [
					"modelValue",
					"items",
					"disabled"
				])) : createCommentVNode("", true)
			], 64)) : createCommentVNode("", true)], 10, _hoisted_1);
		};
	}
}), [["__cssModules", { "$style": {
	field: "_field_1o39v_7",
	withoutLabel: "_withoutLabel_1o39v_18",
	pills: "_pills_1o39v_23",
	embedded: "_embedded_1o39v_30",
	labelInfo: "_labelInfo_1o39v_36",
	description: "_description_1o39v_43",
	label: "_label_1o39v_36",
	pill: "_pill_1o39v_23",
	removablePill: "_removablePill_1o39v_67",
	pillContent: "_pillContent_1o39v_71",
	pillName: "_pillName_1o39v_79",
	addTooltip: "_addTooltip_1o39v_97",
	fullRow: "_fullRow_1o39v_105"
} }]]);
// src/features/agents/components/AgentHitlToolsSelect.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/agents/components/AgentHitlToolsSelect.vue
var AgentHitlToolsSelect_default = /* @__PURE__ */ defineComponent({
	__name: "AgentHitlToolsSelect",
	props: {
		modelValue: {},
		config: {},
		disabled: { type: Boolean },
		embedded: { type: Boolean },
		getCustomToolName: { type: Function }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const nodeTypesStore = useNodeTypesStore();
		const options = computed(() => [...(props.config?.tools ?? []).map((tool) => ({
			value: hitlToolKey(tool),
			label: formatToolNameForDisplay(tool.type === "custom" ? props.getCustomToolName?.(tool.id) ?? tool.id : tool.type === "workflow" ? tool.name ?? tool.workflow : tool.name),
			icon: tool.type === "workflow" ? "workflow" : tool.type === "custom" ? "code" : "globe",
			nodeType: tool.type === "node" ? nodeTypesStore.getNodeType(tool.node.nodeType, tool.node.nodeTypeVersion) ?? null : null
		})), ...(props.config?.mcpServers ?? []).map((server) => ({
			value: hitlMcpServerKey(server.name),
			label: formatToolNameForDisplay(server.name),
			icon: "mcp",
			nodeType: nodeTypesStore.getNodeType(server.metadata?.nodeTypeName ?? "@n8n/n8n-nodes-langchain.mcpClientTool") ?? null
		}))]);
		const optionByValue = computed(() => new Map(options.value.map((option) => [option.value, option])));
		const selected = computed(() => props.modelValue.map((value) => optionByValue.value.get(value)).filter((option) => !!option));
		const available = computed(() => options.value.filter((option) => !props.modelValue.includes(option.value)).map((option) => ({
			id: option.value,
			label: option.label,
			icon: {
				type: "icon",
				value: option.icon
			}
		})));
		function add(value) {
			if (props.disabled || props.modelValue.includes(value) || !optionByValue.value.has(value)) return;
			emit("update:modelValue", [...props.modelValue, value]);
		}
		function remove(value) {
			if (!props.disabled) emit("update:modelValue", props.modelValue.filter((key) => key !== value));
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentPillField_default, {
				label: unref(i18n).baseText("agents.hitl.tools"),
				"add-label": unref(i18n).baseText("agents.hitl.addTool"),
				"show-add-label": "",
				pills: selected.value,
				items: available.value,
				disabled: __props.disabled,
				embedded: __props.embedded,
				"test-id": "agent-hitl-tool",
				onSelect: add,
				onRemove: remove
			}, {
				"pill-icon": withCtx(({ item }) => [optionByValue.value.get(item.value)?.nodeType ? (openBlock(), createBlock(NodeIcon_default, {
					key: 0,
					"node-type": optionByValue.value.get(item.value)?.nodeType,
					size: 16
				}, null, 8, ["node-type"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					icon: item.icon ?? "globe",
					size: 16
				}, null, 8, ["icon"]))]),
				"item-leading": withCtx(({ item, ui }) => [optionByValue.value.get(item.id)?.nodeType ? (openBlock(), createBlock(NodeIcon_default, {
					key: 0,
					"node-type": optionByValue.value.get(item.id)?.nodeType,
					size: 16,
					class: normalizeClass(ui.class)
				}, null, 8, ["node-type", "class"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					icon: optionByValue.value.get(item.id)?.icon ?? "globe",
					size: 16,
					class: normalizeClass(ui.class)
				}, null, 8, ["icon", "class"]))]),
				_: 1
			}, 8, [
				"label",
				"add-label",
				"pills",
				"items",
				"disabled",
				"embedded"
			]);
		};
	}
});
// src/features/agents/components/AgentHitlConfigurationModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentHitlConfigurationModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentHitlConfigurationModal",
	props: {
		projectId: {},
		context: {},
		configuration: {},
		hideRemove: { type: Boolean }
	},
	emits: [
		"save",
		"close",
		"remove"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const workflowList = useWorkflowsListStore();
		const destination = ref({
			...props.configuration,
			name: props.configuration.method === "channel" ? props.configuration.recipient.name ?? props.configuration.recipient.id : approvalName(props.configuration)
		});
		const customName = ref(props.configuration.nameOverridden ? props.configuration.name : "");
		const name = computed({
			get: () => customName.value.trim() || destination.value.name,
			set: (value) => {
				customName.value = value;
			}
		});
		const expiry = ref(props.configuration.expirySeconds);
		const expiryOptions = [
			{
				value: "none",
				label: i18n.baseText("agents.hitl.expiry.none")
			},
			{
				value: "3600",
				label: i18n.baseText("agents.hitl.expiry.hour")
			},
			{
				value: "86400",
				label: i18n.baseText("agents.hitl.expiry.day")
			},
			{
				value: "604800",
				label: i18n.baseText("agents.hitl.expiry.week")
			}
		];
		const toolKeys = ref(hitlConfigurationToolKeys(props.context.getConfig(), props.configuration.id));
		const toolsChanged = ref(false);
		const hasTools = computed(() => hitlToolKeys(props.context.getConfig()).length > 0);
		const usedByGuardrails = computed(() => {
			const guardrails = props.context.getConfig()?.config?.guardrails;
			const id = props.configuration.id;
			return [...guardrails?.tools ?? [], ...guardrails?.main ?? []].filter((guardrail) => guardrail.approvalConfigurationId === id);
		});
		onMounted(async () => {
			const selected = destination.value;
			if (selected.method !== "workflow") return;
			try {
				const [workflow] = await workflowList.searchWorkflows({
					projectId: props.projectId,
					ids: [selected.workflowId],
					select: ["id", "name"]
				});
				if (workflow && destination.value === selected) selected.name = workflow.name;
			} catch {}
		});
		function updateExpiry(value) {
			const seconds = Number(value);
			if (value === "none") expiry.value = void 0;
			else if (seconds === 3600 || seconds === 86400 || seconds === 604800) expiry.value = seconds;
		}
		function openWorkflow() {
			if (destination.value.method !== "workflow" || !destination.value.workflowId) return;
			const { href } = router.resolve({
				name: VIEWS.WORKFLOW,
				params: { workflowId: destination.value.workflowId }
			});
			window.open(href, "_blank", "noopener,noreferrer");
		}
		function save() {
			emit("save", {
				...destination.value,
				id: props.configuration.id,
				name: name.value.trim(),
				nameOverridden: Boolean(customName.value.trim()),
				expirySeconds: expiry.value
			}, toolsChanged.value ? toolKeys.value : void 0);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: true,
				title: name.value,
				"onUpdate:title": _cache[3] || (_cache[3] = ($event) => name.value = $event),
				"editable-title": "",
				stacked: "",
				"onUpdate:open": _cache[4] || (_cache[4] = ($event) => emit("close"))
			}, createSlots({
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					label: unref(i18n).baseText("agents.hitl.save"),
					"data-testid": "agent-hitl-save",
					onClick: save
				}, null, 8, ["label"])]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.fields) }, [createVNode(unref(ItemGroup_default), {
					divider: "none",
					class: normalizeClass(_ctx.$style.group)
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.row) }, [createVNode(AgentFormSettingRow_default, {
						"action-max-width": "50%",
						title: unref(i18n).baseText("agents.hitl.mcpRoute"),
						description: unref(i18n).baseText("agents.hitl.destinationHint")
					}, {
						default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.destinationControl) }, [createVNode(AgentApprovalDestinationMenu_default, {
							context: __props.context,
							"project-id": __props.projectId,
							"workflow-only": usedByGuardrails.value.length > 0,
							placement: "bottom-end",
							label: unref(i18n).baseText("agents.hitl.mcpRoute"),
							onSelect: _cache[0] || (_cache[0] = ($event) => destination.value = $event)
						}, {
							trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
								variant: "outline",
								size: "small",
								class: normalizeClass(_ctx.$style.selectTrigger),
								"data-testid": "agent-hitl-destination"
							}, {
								default: withCtx(() => [
									createVNode(unref(N8nIcon_default), {
										icon: destination.value.method === "workflow" ? "workflow" : destination.value.channel,
										size: "small",
										class: normalizeClass(_ctx.$style.selectIcon),
										"aria-hidden": "true"
									}, null, 8, ["icon", "class"]),
									createBaseVNode("span", { class: normalizeClass(_ctx.$style.selectLabel) }, toDisplayString(destination.value.name), 3),
									createVNode(unref(N8nIcon_default), {
										icon: "chevron-down",
										size: "small",
										color: "text-light",
										class: normalizeClass(_ctx.$style.selectChevron),
										"aria-hidden": "true"
									}, null, 8, ["class"])
								]),
								_: 1
							}, 8, ["class"])]),
							_: 1
						}, 8, [
							"context",
							"project-id",
							"workflow-only",
							"label"
						]), destination.value.method === "workflow" && destination.value.workflowId ? (openBlock(), createBlock(unref(N8nIconButton_default), {
							key: 0,
							icon: "external-link",
							variant: "ghost",
							size: "small",
							class: normalizeClass(_ctx.$style.openWorkflowButton),
							title: unref(i18n).baseText("agents.toolConfig.workflow.target.open"),
							"aria-label": unref(i18n).baseText("agents.toolConfig.workflow.target.open"),
							"data-testid": "agent-hitl-destination-open",
							onClick: openWorkflow
						}, null, 8, [
							"class",
							"title",
							"aria-label"
						])) : createCommentVNode("", true)], 2)]),
						_: 1
					}, 8, ["title", "description"]), usedByGuardrails.value.length > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						class: normalizeClass(_ctx.$style.hint),
						"data-testid": "agent-hitl-guardrail-destination-hint"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.hitl.guardrailDestinationHint")), 1)]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true)], 2)]),
					_: 1
				}, 8, ["class"]), createVNode(unref(ItemGroup_default), {
					divider: "none",
					class: normalizeClass(_ctx.$style.group)
				}, {
					default: withCtx(() => [hasTools.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.row)
					}, [createVNode(AgentHitlToolsSelect_default, {
						embedded: "",
						"model-value": toolKeys.value,
						config: __props.context.getConfig(),
						"get-custom-tool-name": __props.context.getCustomToolName,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => {
							toolKeys.value = $event;
							toolsChanged.value = true;
						})
					}, null, 8, [
						"model-value",
						"config",
						"get-custom-tool-name"
					])], 2)) : createCommentVNode("", true), createVNode(AgentFormSettingRow_default, {
						class: normalizeClass(_ctx.$style.row),
						title: unref(i18n).baseText("agents.hitl.expiry")
					}, {
						default: withCtx(() => [createVNode(unref(Select_default), {
							"model-value": String(expiry.value ?? "none"),
							items: expiryOptions,
							teleported: false,
							"aria-label": unref(i18n).baseText("agents.hitl.expiry"),
							"data-testid": "agent-hitl-expiry",
							"onUpdate:modelValue": updateExpiry
						}, null, 8, ["model-value", "aria-label"])]),
						_: 1
					}, 8, ["class", "title"])]),
					_: 1
				}, 8, ["class"])], 2)]),
				_: 2
			}, [!__props.hideRemove ? {
				name: "footerLeft",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					icon: "trash-2",
					"data-testid": "agent-hitl-remove",
					onClick: _cache[2] || (_cache[2] = ($event) => emit("remove"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.tools.remove")), 1)]),
					_: 1
				})]),
				key: "0"
			} : void 0]), 1032, ["title"]);
		};
	}
}), [["__cssModules", { "$style": {
	fields: "_fields_nahwu_1",
	group: "_group_nahwu_7",
	row: "_row_nahwu_13",
	destinationControl: "_destinationControl_nahwu_21",
	selectTrigger: "_selectTrigger_nahwu_29",
	selectIcon: "_selectIcon_nahwu_40",
	selectLabel: "_selectLabel_nahwu_44",
	selectChevron: "_selectChevron_nahwu_51",
	openWorkflowButton: "_openWorkflowButton_nahwu_56",
	hint: "_hint_nahwu_60"
} }]]);
// src/features/agents/components/AgentApprovalSelector.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AgentApprovalSelector_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentApprovalSelector",
	props: {
		modelValue: {},
		options: {},
		label: {},
		hint: {},
		placeholder: {},
		testIdPrefix: {},
		loading: { type: Boolean },
		error: {},
		selectionOnly: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: [
		"update:modelValue",
		"update:valid",
		"update:mode"
	],
	setup(__props, { emit: __emit }) {
		/**
		* Mode picker plus tag list for a human-in-the-loop approval selection.
		* Shared by MCP servers, whose entries are tool names, and channels, whose
		* entries are action names.
		*
		* The caller owns where the entries come from: MCP fetches them from the
		* server, a channel takes them from the integration catalog.
		*/
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const approvalMode = ref("disabled");
		const selectedEntries = ref([]);
		const modeOptions = computed(() => [
			{
				label: i18n.baseText("agents.toolConfig.mcpApproval.disabled"),
				value: "disabled"
			},
			{
				label: i18n.baseText("agents.toolConfig.mcpApproval.askAll"),
				value: "global"
			},
			{
				label: i18n.baseText("agents.toolConfig.mcpApproval.askSelected"),
				value: "selected"
			}
		]);
		const displayedEntries = computed(() => props.selectionOnly && approvalMode.value === "global" ? props.options.map((option) => option.value) : selectedEntries.value);
		const isValid = computed(() => approvalMode.value !== "selected" || selectedEntries.value.length > 0);
		watch(() => props.modelValue, (approval) => {
			if (!approval) {
				approvalMode.value = "disabled";
				selectedEntries.value = [];
				return;
			}
			approvalMode.value = approval.mode;
			selectedEntries.value = approval.mode === "selected" ? approval.tools : [];
		}, { immediate: true });
		watch(isValid, (valid) => emit("update:valid", valid), { immediate: true });
		watch([() => props.modelValue, () => props.options], ([, options]) => {
			if (approvalMode.value !== "selected" || options.length === 0) return;
			const available = new Set(options.map((option) => option.value));
			const pruned = selectedEntries.value.filter((entry) => available.has(entry));
			if (pruned.length !== selectedEntries.value.length) {
				selectedEntries.value = pruned;
				emitApproval();
			}
		}, { immediate: true });
		function toStringArray(value) {
			return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
		}
		function toApprovalMode(value) {
			return value === "global" || value === "selected" ? value : "disabled";
		}
		function emitApproval() {
			if (approvalMode.value === "global") {
				emit("update:modelValue", { mode: "global" });
				return;
			}
			if (approvalMode.value === "selected") {
				emit("update:modelValue", {
					mode: "selected",
					tools: selectedEntries.value
				});
				return;
			}
			emit("update:modelValue", void 0);
		}
		function handleModeUpdate(value) {
			approvalMode.value = toApprovalMode(value);
			emitApproval();
			emit("update:mode", approvalMode.value);
		}
		function handleSelectedUpdate(value) {
			selectedEntries.value = toStringArray(value);
			if (props.selectionOnly) approvalMode.value = "selected";
			emitApproval();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([_ctx.$style.approvalRow, { [_ctx.$style.selectionOnly]: props.selectionOnly }]) }, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.approvalText) }, [createVNode(unref(N8nText_default), {
					tag: "label",
					for: `${props.testIdPrefix}-tools`,
					size: "small",
					bold: true
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.label), 1)]),
					_: 1
				}, 8, ["for"]), props.hint ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					size: "small",
					color: "text-light"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.hint), 1)]),
					_: 1
				})) : createCommentVNode("", true)], 2),
				!props.selectionOnly ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.controls)
				}, [createVNode(unref(N8nSelect_default), {
					"model-value": approvalMode.value,
					disabled: props.disabled,
					size: "small",
					"data-test-id": `${props.testIdPrefix}-mode`,
					class: normalizeClass(_ctx.$style.modeSelect),
					"onUpdate:modelValue": handleModeUpdate
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(modeOptions.value, (option) => {
						return openBlock(), createBlock(unref(N8nOption_default), {
							key: option.value,
							value: option.value,
							label: option.label
						}, null, 8, ["value", "label"]);
					}), 128))]),
					_: 1
				}, 8, [
					"model-value",
					"disabled",
					"data-test-id",
					"class"
				]), renderSlot(_ctx.$slots, "controls", { mode: approvalMode.value })], 2)) : createCommentVNode("", true),
				props.selectionOnly || approvalMode.value === "selected" ? (openBlock(), createBlock(unref(N8nSelect_default), {
					key: 1,
					id: `${props.testIdPrefix}-tools`,
					"model-value": displayedEntries.value,
					multiple: "",
					filterable: "",
					disabled: props.disabled,
					size: props.selectionOnly ? "medium" : "small",
					teleported: !props.selectionOnly,
					"aria-label": props.label,
					loading: props.loading,
					placeholder: props.placeholder,
					"data-test-id": `${props.testIdPrefix}-tools`,
					"onUpdate:modelValue": handleSelectedUpdate
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(props.options, (option) => {
						return openBlock(), createBlock(unref(N8nOption_default), {
							key: option.value,
							value: option.value,
							label: option.label
						}, null, 8, ["value", "label"]);
					}), 128))]),
					_: 1
				}, 8, [
					"id",
					"model-value",
					"disabled",
					"size",
					"teleported",
					"aria-label",
					"loading",
					"placeholder",
					"data-test-id"
				])) : createCommentVNode("", true),
				props.error && approvalMode.value === "selected" ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 2,
					size: "xsmall",
					color: "danger"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.error), 1)]),
					_: 1
				})) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__cssModules", { "$style": {
	approvalRow: "_approvalRow_1xe68_1",
	approvalText: "_approvalText_1xe68_9",
	selectionOnly: "_selectionOnly_1xe68_16",
	controls: "_controls_1xe68_21",
	modeSelect: "_modeSelect_1xe68_27"
} }]]);
// src/features/agents/components/AgentGuardrailAddMenu.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentGuardrailAddMenu_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentGuardrailAddMenu",
	props: {
		testId: {},
		iconOnly: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const label = computed(() => i18n.baseText("agents.builder.guardrails.add"));
		const items = computed(() => TOOL_GUARDRAIL_KINDS.map((kind) => ({
			id: kind,
			label: i18n.baseText(guardrailKindLabelKey(kind)),
			testId: `${props.testId}-${kind}`
		})));
		const button = useTemplateRef("button");
		const anchor = computed(() => {
			const element = button.value?.$el;
			return element instanceof HTMLButtonElement ? element : void 0;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DropdownMenu_default), {
				items: items.value,
				reference: anchor.value,
				disabled: __props.disabled,
				placement: "bottom-start",
				"content-test-id": `${__props.testId}-menu`,
				onSelect: _cache[0] || (_cache[0] = ($event) => emit("select", $event))
			}, {
				trigger: withCtx(() => [createVNode(unref(N8nTooltip_default), {
					"as-child": "",
					content: label.value,
					disabled: !__props.iconOnly,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						ref_key: "button",
						ref: button,
						class: normalizeClass(!__props.iconOnly && _ctx.$style.emptyAddButton),
						variant: "ghost",
						"icon-only": __props.iconOnly,
						"aria-label": label.value,
						disabled: __props.disabled,
						"data-testid": __props.testId
					}, {
						icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "plus",
							size: 16,
							color: __props.iconOnly ? "text-light" : void 0
						}, null, 8, ["color"])]),
						default: withCtx(() => [!__props.iconOnly ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(label.value), 1)], 64)) : createCommentVNode("", true)]),
						_: 1
					}, 8, [
						"class",
						"icon-only",
						"aria-label",
						"disabled",
						"data-testid"
					])]),
					_: 1
				}, 8, ["content", "disabled"])]),
				_: 1
			}, 8, [
				"items",
				"reference",
				"disabled",
				"content-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": { emptyAddButton: "_emptyAddButton_1yws6_1" } }]]);
export { AgentPillField_default as i, AgentApprovalSelector_default as n, AgentHitlConfigurationModal_default as r, AgentGuardrailAddMenu_default as t };
