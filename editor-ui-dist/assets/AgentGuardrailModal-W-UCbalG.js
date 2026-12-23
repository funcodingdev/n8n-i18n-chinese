import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { Af as openBlock, Cp as init_shared_esm_bundler, Df as onMounted, Ip as normalizeClass, Kf as withCtx, Mf as renderList, Mo as require_dateformat, Qd as Fragment, Qf as init_reactivity_esm_bundler, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, Xd as withKeys, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rf as createBaseVNode, sf as createSlots, uf as createVNode } from "./vendor-DVQduz7e.js";
import { $L as Checkbox_default, IL as N8nInputNumber_default, JL as N8nSwitch_default, Od as generateNanoId, PR as DropdownMenu_default, QR as Input_default, Wj as getGuardrailCheckWorkflowIncompatibilityReason, XL as N8nOption_default, YI as N8nTag_default, YL as N8nSelect_default, cL as N8nSegmentControl_default, cz as N8nIconButton_default, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, lz as N8nButton_default, oN as TOOL_GUARDRAIL_PII_ENTITIES, sz as N8nText_default, wD as VIEWS, xz as useI18n, yR as N8nCallout_default } from "./app-B14ub3uy.js";
import { _ as slugifyGuardrailId, a as guardrailAllowedResponses, c as guardrailDefaultToolEvents, d as guardrailKindLabelKey, g as piiEntityLabelKey, h as guardrailToolEventsAreExclusive, m as guardrailResponseLabelKey, n as TOOL_GUARDRAIL_KINDS, o as guardrailAllowedStages, s as guardrailDefaultResponse, t as GUARDRAIL_RUN_EVENTS, u as guardrailEventsForEntry, v as stageForCheckedEvents } from "./guardrails-DtfmyVID.js";
import { t as AgentModal_default } from "./AgentModal-BCJQRxTE.js";
import { t as AgentApprovalDestinationMenu_default } from "./AgentApprovalDestinationMenu-DlQnv6p4.js";
import { i as useAgentToolCatalog } from "./useAgentToolCatalog-oX2hlfm9.js";
import { n as useCreateAgentSampleWorkflow, r as useCanCreateAgentWorkflow, t as useAgentToolTelemetry } from "./useAgentToolTelemetry-CblYT-fX.js";
// src/features/agents/components/AgentTagInput.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = ["inert"];
var _hoisted_2 = ["title"];
var AgentTagInput_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentTagInput",
	props: {
		modelValue: {},
		placeholder: { default: void 0 },
		disabled: {
			type: Boolean,
			default: false
		},
		testId: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const draft = ref("");
		function add() {
			const value = draft.value.trim();
			if (!value || props.modelValue.includes(value)) return;
			emit("update:modelValue", [...props.modelValue, value]);
			draft.value = "";
		}
		function remove(value) {
			emit("update:modelValue", props.modelValue.filter((entry) => entry !== value));
		}
		function removeLabel(value) {
			return i18n.baseText("agents.builder.guardrails.tagInput.remove", { interpolate: { value } });
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.wrap),
				inert: __props.disabled || void 0
			}, [createVNode(unref(Input_default), {
				"model-value": draft.value,
				placeholder: __props.placeholder,
				disabled: __props.disabled,
				"data-testid": __props.testId,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => draft.value = $event),
				onKeydown: withKeys(withModifiers(add, ["prevent"]), ["enter"])
			}, null, 8, [
				"model-value",
				"placeholder",
				"disabled",
				"data-testid",
				"onKeydown"
			]), __props.modelValue.length ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.tags)
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.modelValue, (value) => {
				return openBlock(), createBlock(unref(N8nTag_default), {
					key: value,
					text: value,
					clickable: false,
					class: normalizeClass(_ctx.$style.tag),
					"data-testid": `${__props.testId}-tag`
				}, {
					tag: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.tagText),
						title: value
					}, toDisplayString(value), 11, _hoisted_2), createVNode(unref(N8nIconButton_default), {
						class: normalizeClass(_ctx.$style.remove),
						icon: "x",
						variant: "ghost",
						size: "xsmall",
						"aria-label": removeLabel(value),
						disabled: __props.disabled,
						"data-testid": `${__props.testId}-tag-remove`,
						onClick: ($event) => remove(value)
					}, null, 8, [
						"class",
						"aria-label",
						"disabled",
						"data-testid",
						"onClick"
					])]),
					_: 2
				}, 1032, [
					"text",
					"class",
					"data-testid"
				]);
			}), 128))], 2)) : createCommentVNode("", true)], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": {
	wrap: "_wrap_mfym0_1",
	tags: "_tags_mfym0_8",
	tag: "_tag_mfym0_8",
	remove: "_remove_mfym0_21",
	tagText: "_tagText_mfym0_27"
} }]]);
// src/features/agents/components/AgentWorkflowPicker.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var import_dateformat = /* @__PURE__ */ __toESM(require_dateformat(), 1);
var _hoisted_1 = ["disabled", "aria-busy"];
var AgentWorkflowPicker_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentWorkflowPicker",
	props: {
		modelValue: {},
		projectId: { default: void 0 },
		disabled: {
			type: Boolean,
			default: false
		},
		forGuardrailCheck: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue", "created"],
	setup(__props, { emit: __emit }) {
		/**
		* Workflow target picker with the list/id modes the workflow tool form uses:
		* list mode offers the project's callable workflows by name, id mode takes a
		* raw id. The saved value stays visible even when the loaded list no longer
		* holds it, so an edit keeps its target.
		*/
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const { availableWorkflows, projectWorkflows, loadWorkflows } = useAgentToolCatalog();
		const canCreateWorkflow = useCanCreateAgentWorkflow(() => props.projectId);
		const { isCreating, createAndOpenWorkflow } = useCreateAgentSampleWorkflow();
		const selectRef = ref(null);
		const isLoading = ref(true);
		const mode = ref("list");
		const enteredId = ref("");
		const isIdUnresolvable = ref(false);
		onMounted(async () => {
			await loadWorkflows(props.projectId);
			isLoading.value = false;
		});
		/** The workflows this picker offers: tool-callable, plus decision-trigger ones for a check. */
		const sourceWorkflows = computed(() => {
			if (!props.forGuardrailCheck) return availableWorkflows.value;
			const seen = new Set(availableWorkflows.value.map((workflow) => workflow.id));
			const decisionWorkflows = projectWorkflows.value.filter((workflow) => !workflow.isArchived && !seen.has(workflow.id) && (workflow.nodes ?? []).some((node) => node.type === "n8n-nodes-base.agentDecisionTrigger" && !node.disabled) && getGuardrailCheckWorkflowIncompatibilityReason(workflow) === null);
			return [...availableWorkflows.value, ...decisionWorkflows];
		});
		/** Options are keyed by id so same-named workflows remain individually selectable. */
		const workflowOptions = computed(() => [...sourceWorkflows.value].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).map((workflow) => ({
			id: workflow.id,
			name: workflow.name,
			meta: [(0, import_dateformat.default)(workflow.updatedAt, "d mmm yyyy, HH:MM"), workflow.description].filter(Boolean).join(" · ")
		})));
		/** A saved target outside the loaded list still displays, so an edit keeps its value. */
		const isKnown = computed(() => workflowOptions.value.some((option) => option.id === props.modelValue));
		function handleModeSwitch(next) {
			mode.value = next;
			isIdUnresolvable.value = false;
			enteredId.value = props.modelValue;
		}
		function handleSelectWorkflow(optionId) {
			const selected = workflowOptions.value.find((option) => option.id === optionId);
			if (selected) emit("update:modelValue", selected.id);
		}
		/** Only workflows this picker offers are valid targets, the same rule as the tool form. */
		function handleEnterWorkflowId(id) {
			const trimmed = id.trim();
			if (!trimmed) return;
			const known = sourceWorkflows.value.find((workflow) => workflow.id === trimmed);
			isIdUnresolvable.value = !known;
			if (known) emit("update:modelValue", known.id);
		}
		function closeSelect() {
			selectRef.value?.innerSelect?.handleClose();
			selectRef.value?.blur();
		}
		/** Same flow as creating a workflow tool: sample sub-workflow, then open it in a new tab. */
		async function handleCreateWorkflow() {
			const projectId = props.projectId;
			if (!projectId || !canCreateWorkflow.value || isCreating.value || props.disabled) return;
			closeSelect();
			const workflow = await createAndOpenWorkflow(projectId, (created) => emit("update:modelValue", created.id));
			if (!workflow) return;
			emit("created", workflow.id);
			await loadWorkflows(projectId);
		}
		function openWorkflow() {
			if (!props.modelValue) return;
			const { href } = router.resolve({
				name: VIEWS.WORKFLOW,
				params: { workflowId: props.modelValue }
			});
			window.open(href, "_blank");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.controlRow) }, [
				createVNode(unref(N8nSelect_default), {
					"model-value": mode.value,
					class: normalizeClass(_ctx.$style.modeSelector),
					disabled: __props.disabled,
					"data-testid": "agent-workflow-picker-mode",
					"onUpdate:modelValue": handleModeSwitch
				}, {
					default: withCtx(() => [createVNode(unref(N8nOption_default), {
						value: "list",
						label: unref(i18n).baseText("resourceLocator.mode.list")
					}, null, 8, ["label"]), createVNode(unref(N8nOption_default), {
						value: "id",
						label: unref(i18n).baseText("resourceLocator.mode.id")
					}, null, 8, ["label"])]),
					_: 1
				}, 8, [
					"model-value",
					"class",
					"disabled"
				]),
				mode.value === "list" ? (openBlock(), createBlock(unref(N8nSelect_default), {
					key: 0,
					ref_key: "selectRef",
					ref: selectRef,
					"model-value": __props.modelValue,
					class: normalizeClass(_ctx.$style.controlInput),
					filterable: "",
					loading: isLoading.value,
					disabled: __props.disabled,
					placeholder: unref(i18n).baseText("agents.toolConfig.workflow.target.placeholder"),
					"popper-class": _ctx.$style.popper,
					"data-testid": "agent-workflow-picker-target",
					"onUpdate:modelValue": handleSelectWorkflow
				}, createSlots({
					default: withCtx(() => [__props.modelValue && !isKnown.value ? (openBlock(), createBlock(unref(N8nOption_default), {
						key: __props.modelValue,
						value: __props.modelValue,
						label: __props.modelValue
					}, null, 8, ["value", "label"])) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(workflowOptions.value, (option) => {
						return openBlock(), createBlock(unref(N8nOption_default), {
							key: option.id,
							value: option.id,
							label: option.name
						}, {
							default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.option) }, [createVNode(unref(N8nText_default), {
								size: "small",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(option.name), 1)]),
								_: 2
							}, 1024), createVNode(unref(N8nText_default), {
								size: "xsmall",
								color: "text-light",
								class: normalizeClass(_ctx.$style.optionMeta)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(option.meta), 1)]),
								_: 2
							}, 1032, ["class"])], 2)]),
							_: 2
						}, 1032, ["value", "label"]);
					}), 128))]),
					_: 2
				}, [unref(canCreateWorkflow) ? {
					name: "footer",
					fn: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.createWorkflow),
						disabled: unref(isCreating) || __props.disabled,
						"aria-busy": unref(isCreating),
						"data-testid": "agent-workflow-picker-create",
						"data-attr": "agent-workflow-picker-create",
						onClick: handleCreateWorkflow
					}, [createVNode(unref(N8nIcon_default), {
						icon: unref(isCreating) ? "loader-circle" : "plus",
						spin: unref(isCreating),
						size: "medium"
					}, null, 8, ["icon", "spin"]), createTextVNode(" " + toDisplayString(unref(i18n).baseText("generic.create.workflow")), 1)], 10, _hoisted_1)]),
					key: "0"
				} : void 0]), 1032, [
					"model-value",
					"class",
					"loading",
					"disabled",
					"placeholder",
					"popper-class"
				])) : (openBlock(), createBlock(unref(Input_default), {
					key: 1,
					"model-value": enteredId.value,
					class: normalizeClass(_ctx.$style.controlInput),
					disabled: __props.disabled,
					placeholder: unref(i18n).baseText("resourceLocator.id.placeholder"),
					"data-testid": "agent-workflow-picker-target-id",
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => enteredId.value = $event),
					onBlur: _cache[1] || (_cache[1] = ($event) => handleEnterWorkflowId(enteredId.value)),
					onKeyup: _cache[2] || (_cache[2] = withKeys(($event) => handleEnterWorkflowId(enteredId.value), ["enter"]))
				}, null, 8, [
					"model-value",
					"class",
					"disabled",
					"placeholder"
				])),
				__props.modelValue ? (openBlock(), createBlock(unref(N8nIconButton_default), {
					key: 2,
					icon: "external-link",
					variant: "ghost",
					size: "small",
					disabled: __props.disabled,
					title: unref(i18n).baseText("agents.toolConfig.workflow.target.open"),
					"aria-label": unref(i18n).baseText("agents.toolConfig.workflow.target.open"),
					"data-testid": "agent-workflow-picker-open",
					onClick: openWorkflow
				}, null, 8, [
					"disabled",
					"title",
					"aria-label"
				])) : createCommentVNode("", true)
			], 2), isIdUnresolvable.value ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				size: "xsmall",
				color: "danger",
				"data-testid": "agent-workflow-picker-unresolvable"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.workflow.checkWorkflow.idNotFound")), 1)]),
				_: 1
			})) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_7egky_1",
	controlRow: "_controlRow_7egky_7",
	modeSelector: "_modeSelector_7egky_13",
	controlInput: "_controlInput_7egky_18",
	popper: "_popper_7egky_23",
	createWorkflow: "_createWorkflow_7egky_31",
	option: "_option_7egky_60",
	optionMeta: "_optionMeta_7egky_67"
} }]]);
// src/features/agents/components/AgentGuardrailModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentGuardrailModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentGuardrailModal",
	props: {
		open: { type: Boolean },
		target: { default: "tool" },
		guardrail: { default: null },
		kind: { default: "keywords" },
		tools: { default: () => [] },
		approvalConfigurations: { default: () => [] },
		approvalContext: { default: void 0 },
		projectId: { default: void 0 },
		agentId: { default: void 0 },
		existingIds: {},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"update:open",
		"save",
		"remove"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toolTelemetry = useAgentToolTelemetry(() => props.agentId);
		const isEditing = computed(() => props.guardrail !== null);
		const name = ref("");
		const selectedKind = ref("keywords");
		const keywords = ref([]);
		const piiType = ref("all");
		const piiEntities = ref([]);
		const permissiveness = ref("balanced");
		const allowedUrls = ref([]);
		const allowedSchemes = ref(["https"]);
		const blockUserinfo = ref(true);
		const allowSubdomains = ref(false);
		const prompt = ref("");
		const threshold = ref();
		const response = ref("block");
		/** The loaded entry stored its response, so an unchanged save keeps writing it. */
		const responseStored = ref(false);
		/** Checked "Where it runs" events. Empty until the form opens. */
		const events = ref([]);
		const approvalConfigurationId = ref("");
		const checkWorkflowId = ref("");
		const toolScope = ref("all");
		const selectedToolKeys = ref([]);
		/** Save validates on submit; errors appear only after a failed attempt. */
		const submitted = ref(false);
		/** True while the form is loaded from the entry, so a kind change does not wipe it. */
		let initializing = false;
		function resetKindFields() {
			keywords.value = [];
			piiType.value = "all";
			piiEntities.value = [];
			permissiveness.value = "balanced";
			allowedUrls.value = [];
			allowedSchemes.value = ["https"];
			blockUserinfo.value = true;
			allowSubdomains.value = false;
			prompt.value = "";
			threshold.value = void 0;
			response.value = guardrailDefaultResponse(selectedKind.value);
			responseStored.value = false;
			events.value = guardrailDefaultToolEvents(selectedKind.value);
			approvalConfigurationId.value = "";
			checkWorkflowId.value = "";
		}
		function toolRefKey(ref) {
			return ref.type === "workflow" ? `workflow:${ref.workflowId}` : `node:${ref.name}`;
		}
		watch(() => props.open, (open) => {
			if (!open) return;
			initializing = true;
			submitted.value = false;
			const guardrail = props.guardrail;
			name.value = guardrail?.name ?? "";
			selectedKind.value = guardrail?.kind ?? props.kind;
			resetKindFields();
			if (guardrail) switch (guardrail.kind) {
				case "keywords":
					keywords.value = [...guardrail.keywords];
					break;
				case "pii":
					piiType.value = guardrail.type;
					piiEntities.value = guardrail.type === "selected" ? [...guardrail.entities ?? []] : [];
					break;
				case "secretKeys":
					permissiveness.value = guardrail.permissiveness;
					break;
				case "urls":
					allowedUrls.value = [...guardrail.allowedUrls ?? []];
					allowedSchemes.value = [...guardrail.allowedSchemes ?? ["https"]];
					blockUserinfo.value = guardrail.blockUserinfo ?? true;
					allowSubdomains.value = guardrail.allowSubdomains ?? false;
					break;
				case "workflow":
					checkWorkflowId.value = guardrail.workflowId;
					break;
				default:
					prompt.value = guardrail.prompt ?? "";
					threshold.value = guardrail.threshold;
			}
			response.value = guardrail?.response ?? guardrailDefaultResponse(selectedKind.value);
			responseStored.value = guardrail?.response !== void 0;
			events.value = guardrail ? guardrailEventsForEntry(selectedKind.value, props.target, guardrail.stage) : guardrailDefaultToolEvents(selectedKind.value);
			approvalConfigurationId.value = guardrail?.approvalConfigurationId ?? "";
			toolScope.value = guardrail?.tools ? "selected" : "all";
			selectedToolKeys.value = (guardrail?.tools ?? []).map(toolRefKey);
			nextTick(() => {
				initializing = false;
			});
		}, { immediate: true });
		/** A kind switch drops the previous kind's options; shared fields stay. */
		watch(selectedKind, () => {
			if (!initializing) resetKindFields();
		});
		const toolOptions = computed(() => props.tools.flatMap((tool) => {
			if (tool.type === "node") return [{
				key: `node:${tool.name}`,
				ref: {
					type: "node",
					name: tool.name
				},
				label: tool.name
			}];
			if (tool.type === "workflow" && tool.workflowId) return [{
				key: `workflow:${tool.workflowId}`,
				ref: {
					type: "workflow",
					workflowId: tool.workflowId
				},
				label: tool.name ?? tool.workflow
			}];
			return [];
		}));
		const selectedTools = computed(() => selectedToolKeys.value.flatMap((key) => {
			const option = toolOptions.value.find((candidate) => candidate.key === key);
			return option ? [option.ref] : [];
		}));
		const kindOptions = computed(() => TOOL_GUARDRAIL_KINDS.map((value) => ({
			value,
			label: i18n.baseText(guardrailKindLabelKey(value))
		})));
		/** Dropdown-menu items for the guardrail type, with the current kind checked. */
		const kindMenuItems = computed(() => kindOptions.value.map(({ value, label }) => ({
			id: value,
			label,
			checked: value === selectedKind.value,
			testId: `agent-guardrail-type-option-${value}`
		})));
		const selectedKindLabel = computed(() => i18n.baseText(guardrailKindLabelKey(selectedKind.value)));
		function onKindMenuSelect(kind) {
			selectedKind.value = kind;
		}
		const permissivenessOptions = computed(() => [
			"strict",
			"balanced",
			"permissive"
		].map((value) => ({
			value,
			label: i18n.baseText(`agents.builder.guardrails.secretKeys.${value}`)
		})));
		const responseOptions = computed(() => guardrailAllowedResponses(selectedKind.value).map((value) => ({
			value,
			label: i18n.baseText(guardrailResponseLabelKey(value))
		})));
		/** A checkbox shows only when that kind can run at that event. */
		const visibleEvents = computed(() => GUARDRAIL_RUN_EVENTS.filter((event) => guardrailAllowedStages(selectedKind.value, event.target).includes(event.stage)));
		const hasToolEvent = computed(() => events.value.some((id) => id === "beforeTool" || id === "afterTool"));
		function setEvent(id, checked) {
			const next = new Set(events.value);
			if (!checked) next.delete(id);
			else {
				if (GUARDRAIL_RUN_EVENTS.find((entry) => entry.id === id)?.target === "tool" && guardrailToolEventsAreExclusive(selectedKind.value)) {
					next.delete("beforeTool");
					next.delete("afterTool");
				}
				next.add(id);
			}
			events.value = [...next];
		}
		function checkedStages(target) {
			return GUARDRAIL_RUN_EVENTS.filter((event) => event.target === target && events.value.includes(event.id)).map((event) => event.stage);
		}
		/** An older or hand-edited config can carry a response that the kind does not allow. */
		const responseInvalid = computed(() => !guardrailAllowedResponses(selectedKind.value).some((value) => value === response.value));
		const approvalConfigurationOptions = computed(() => props.approvalConfigurations.filter((configuration) => configuration.method === "workflow").map((configuration) => ({
			value: configuration.id,
			label: configuration.name
		})));
		/**
		* Saves a picked approval destination into the agent's configurations and
		* selects it for this guardrail — one step, so an empty picker is never a
		* dead end. The configuration list derives from the agent config, so the
		* picker shows the new entry on the next render.
		*/
		function addApprovalConfiguration(destination) {
			if (!props.approvalContext || props.disabled) return;
			if (destination.method !== "workflow") return;
			const configuration = {
				...destination,
				id: generateNanoId()
			};
			props.approvalContext.saveConfiguration(configuration);
			approvalConfigurationId.value = configuration.id;
		}
		const piiEntityOptions = computed(() => TOOL_GUARDRAIL_PII_ENTITIES.map((value) => ({
			value,
			label: i18n.baseText(piiEntityLabelKey(value))
		})));
		/** Light client checks; the backend schema stays the authority on save. */
		const canSave = computed(() => {
			if (events.value.length === 0 || responseInvalid.value) return false;
			if (hasToolEvent.value && toolScope.value === "selected" && selectedTools.value.length === 0) return false;
			if (selectedKind.value === "keywords" && keywords.value.length === 0) return false;
			if (selectedKind.value === "pii" && !(piiType.value === "all" || piiEntities.value.length > 0)) return false;
			if (selectedKind.value === "workflow" && checkWorkflowId.value.trim().length === 0) return false;
			if (response.value === "approval" && approvalConfigurationId.value.length === 0) return false;
			if (threshold.value !== void 0 && (threshold.value < 0 || threshold.value > 1)) return false;
			return true;
		});
		/**
		* Errors appear only after a submit attempt; the failing fields are marked
		* and focused in order.
		*/
		const keywordsError = computed(() => submitted.value && selectedKind.value === "keywords" && keywords.value.length === 0);
		const entitiesError = computed(() => submitted.value && selectedKind.value === "pii" && piiType.value === "selected" && piiEntities.value.length === 0);
		const checkWorkflowError = computed(() => submitted.value && selectedKind.value === "workflow" && checkWorkflowId.value.trim() === "");
		const thresholdError = computed(() => submitted.value && threshold.value !== void 0 && (threshold.value < 0 || threshold.value > 1));
		const approvalTargetError = computed(() => submitted.value && response.value === "approval" && approvalConfigurationId.value.length === 0);
		const eventsError = computed(() => submitted.value && events.value.length === 0);
		const toolsError = computed(() => hasToolEvent.value && submitted.value && toolScope.value === "selected" && selectedTools.value.length === 0);
		/** Focus the first failing control, in field order. */
		function focusFirstInvalid() {
			const testId = keywordsError.value ? "agent-guardrail-keywords" : entitiesError.value ? "agent-guardrail-pii-entities" : checkWorkflowError.value ? "agent-guardrail-check-workflow" : thresholdError.value ? "agent-guardrail-threshold" : approvalTargetError.value ? "agent-guardrail-approval-configuration" : eventsError.value ? "agent-guardrail-events" : toolsError.value ? "agent-guardrail-tools-picker" : responseInvalid.value ? "agent-guardrail-response" : void 0;
			if (!testId) return false;
			const root = document.querySelector(`[data-testid="${testId}"]`);
			if (!root) return false;
			(root.querySelector("input") ?? root).focus();
			return true;
		}
		/**
		* The response field, narrowed to the kind the config carries: the picker only
		* offers the kind's allowed responses, so the cast is a narrowing, not a guess.
		* A kept default writes nothing, unless the loaded entry stored it.
		*/
		function responseField(kind) {
			guardrailAllowedResponses(kind);
			if (!responseStored.value && response.value === guardrailDefaultResponse(kind)) return {};
			return { response: response.value };
		}
		function buildEntry(target, id) {
			const stage = stageForCheckedEvents(selectedKind.value, target, checkedStages(target));
			const shared = {
				id,
				...stage ? { stage } : {},
				...name.value.trim() ? { name: name.value.trim() } : {},
				...response.value === "approval" && approvalConfigurationId.value ? { approvalConfigurationId: approvalConfigurationId.value } : {},
				...target === "tool" && toolScope.value === "selected" ? { tools: selectedTools.value } : {}
			};
			switch (selectedKind.value) {
				case "keywords": return {
					kind: "keywords",
					...responseField("keywords"),
					...shared,
					keywords: keywords.value
				};
				case "pii": return {
					kind: "pii",
					...responseField("pii"),
					...shared,
					type: piiType.value,
					...piiType.value === "selected" ? { entities: piiEntities.value } : {}
				};
				case "secretKeys": return {
					kind: "secretKeys",
					...responseField("secretKeys"),
					...shared,
					permissiveness: permissiveness.value
				};
				case "urls": return {
					kind: "urls",
					...responseField("urls"),
					...shared,
					...allowedUrls.value.length > 0 ? { allowedUrls: allowedUrls.value } : {},
					...allowedSchemes.value.length > 0 ? { allowedSchemes: allowedSchemes.value } : {},
					blockUserinfo: blockUserinfo.value,
					allowSubdomains: allowSubdomains.value
				};
				case "workflow": return {
					kind: "workflow",
					...responseField("workflow"),
					...shared,
					workflowId: checkWorkflowId.value.trim()
				};
				default: return {
					kind: selectedKind.value,
					...responseField("jailbreak"),
					...shared,
					...prompt.value.trim() ? { prompt: prompt.value.trim() } : {},
					...threshold.value !== void 0 ? { threshold: threshold.value } : {}
				};
			}
		}
		function onSave() {
			submitted.value = true;
			if (!canSave.value) {
				focusFirstInvalid();
				return;
			}
			const reserved = [...props.existingIds ?? []];
			const originalId = props.guardrail?.id;
			const originalTarget = props.guardrail ? props.target : void 0;
			const payload = {};
			if (checkedStages("tool").length > 0) {
				const id = originalTarget === "tool" && originalId ? originalId : slugifyGuardrailId(name.value, selectedKind.value, reserved);
				payload.tool = buildEntry("tool", id);
				reserved.push(id);
			}
			if (checkedStages("model").length > 0) payload.model = buildEntry("model", originalTarget === "model" && originalId ? originalId : slugifyGuardrailId(name.value, selectedKind.value, reserved));
			emit("save", payload);
			emit("update:open", false);
		}
		function onRemove() {
			emit("remove");
			emit("update:open", false);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: __props.open,
				size: "medium",
				title: name.value,
				"title-placeholder": unref(i18n).baseText("agents.builder.guardrails.name.placeholder"),
				"editable-title": !__props.disabled,
				"data-testid": "agent-guardrail-modal",
				"onUpdate:open": _cache[15] || (_cache[15] = ($event) => emit("update:open", $event)),
				"onUpdate:title": _cache[16] || (_cache[16] = ($event) => name.value = $event)
			}, createSlots({
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "solid",
					disabled: __props.disabled,
					"data-testid": "agent-guardrail-save",
					onClick: onSave
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(isEditing.value ? unref(i18n).baseText("generic.save") : unref(i18n).baseText("agents.builder.guardrails.create")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.group),
					"data-testid": "agent-guardrail-config-group"
				}, [
					createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.field),
						"data-testid": "agent-guardrail-type-field"
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.inlineRow) }, [createVNode(unref(N8nText_default), {
						size: "medium",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.type.label")), 1)]),
						_: 1
					}), createVNode(unref(DropdownMenu_default), {
						items: kindMenuItems.value,
						disabled: __props.disabled,
						placement: "bottom-end",
						"data-testid": "agent-guardrail-type-menu",
						onSelect: onKindMenuSelect
					}, {
						trigger: withCtx(() => [createVNode(unref(N8nButton_default), {
							variant: "outline",
							size: "small",
							disabled: __props.disabled,
							class: normalizeClass(_ctx.$style.typeTrigger),
							"data-testid": "agent-guardrail-type"
						}, {
							default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.typeTriggerLabel) }, toDisplayString(selectedKindLabel.value), 3), createVNode(unref(N8nIcon_default), {
								icon: "chevron-down",
								size: "small",
								color: "text-light"
							})]),
							_: 1
						}, 8, ["disabled", "class"])]),
						_: 1
					}, 8, ["items", "disabled"])], 2)], 2),
					createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.divider),
						"aria-hidden": "true"
					}, null, 2),
					createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.kindOptions),
						"data-testid": "agent-guardrail-kind-options"
					}, [selectedKind.value === "keywords" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.field)
					}, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.keywords.label")) + " ", 1), createVNode(unref(N8nText_default), {
								color: "primary",
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [..._cache[17] || (_cache[17] = [createTextVNode("*", -1)])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(AgentTagInput_default, {
							modelValue: keywords.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => keywords.value = $event),
							placeholder: unref(i18n).baseText("agents.builder.guardrails.keywords.placeholder"),
							disabled: __props.disabled,
							"aria-invalid": keywordsError.value,
							"aria-describedby": keywordsError.value ? "agent-guardrail-keywords-error" : void 0,
							"test-id": "agent-guardrail-keywords"
						}, null, 8, [
							"modelValue",
							"placeholder",
							"disabled",
							"aria-invalid",
							"aria-describedby"
						]),
						keywords.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							id: "agent-guardrail-keywords-error",
							size: "small",
							color: keywordsError.value ? "danger" : void 0,
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.keywords.hint")), 1)]),
							_: 1
						}, 8, ["color", "class"])) : createCommentVNode("", true)
					], 2)) : selectedKind.value === "pii" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.switchRow) }, [createVNode(unref(N8nText_default), {
						size: "medium",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.pii.label")), 1)]),
						_: 1
					}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.allToggle) }, [createVNode(unref(N8nText_default), { size: "small" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.pii.all")), 1)]),
						_: 1
					}), createVNode(unref(N8nSwitch_default), {
						"model-value": piiType.value === "all",
						disabled: __props.disabled,
						size: "small",
						"aria-label": unref(i18n).baseText("agents.builder.guardrails.pii.all"),
						"data-testid": "agent-guardrail-pii-all",
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => piiType.value = $event ? "all" : "selected")
					}, null, 8, [
						"model-value",
						"disabled",
						"aria-label"
					])], 2)], 2)], 2), piiType.value === "selected" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.field)
					}, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.pii.entities")) + " ", 1), createVNode(unref(N8nText_default), {
								color: "primary",
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [..._cache[18] || (_cache[18] = [createTextVNode("*", -1)])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(unref(N8nSelect_default), {
							"model-value": piiEntities.value,
							multiple: "",
							size: "small",
							disabled: __props.disabled,
							class: normalizeClass(_ctx.$style.tagSelect),
							"aria-invalid": entitiesError.value,
							"aria-describedby": entitiesError.value ? "agent-guardrail-entities-error" : void 0,
							"data-testid": "agent-guardrail-pii-entities",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => piiEntities.value = $event)
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(piiEntityOptions.value, (option) => {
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
							"class",
							"aria-invalid",
							"aria-describedby"
						]),
						entitiesError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							id: "agent-guardrail-entities-error",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.validation.entities")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 2)) : createCommentVNode("", true)], 64)) : selectedKind.value === "secretKeys" ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: normalizeClass(_ctx.$style.field)
					}, [createVNode(unref(N8nText_default), {
						size: "medium",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.secretKeys.label")), 1)]),
						_: 1
					}), createVNode(unref(N8nSegmentControl_default), {
						"model-value": permissiveness.value,
						options: permissivenessOptions.value,
						disabled: __props.disabled,
						"data-testid": "agent-guardrail-permissiveness",
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => permissiveness.value = $event)
					}, null, 8, [
						"model-value",
						"options",
						"disabled"
					])], 2)) : selectedKind.value === "urls" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.urls.allowedUrls.label")), 1)]),
							_: 1
						}), createVNode(AgentTagInput_default, {
							modelValue: allowedUrls.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => allowedUrls.value = $event),
							placeholder: unref(i18n).baseText("agents.builder.guardrails.urls.allowedUrls.placeholder"),
							disabled: __props.disabled,
							"test-id": "agent-guardrail-allowed-urls"
						}, null, 8, [
							"modelValue",
							"placeholder",
							"disabled"
						])], 2),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.urls.allowedSchemes.label")), 1)]),
							_: 1
						}), createVNode(AgentTagInput_default, {
							modelValue: allowedSchemes.value,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => allowedSchemes.value = $event),
							placeholder: unref(i18n).baseText("agents.builder.guardrails.urls.allowedSchemes.placeholder"),
							disabled: __props.disabled,
							"test-id": "agent-guardrail-allowed-schemes"
						}, null, 8, [
							"modelValue",
							"placeholder",
							"disabled"
						])], 2),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.switchRow) }, [createVNode(unref(N8nText_default), { size: "medium" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.urls.blockUserinfo.label")), 1)]),
							_: 1
						}), createVNode(unref(N8nSwitch_default), {
							"model-value": blockUserinfo.value,
							disabled: __props.disabled,
							size: "small",
							"aria-label": unref(i18n).baseText("agents.builder.guardrails.urls.blockUserinfo.label"),
							"data-testid": "agent-guardrail-block-userinfo",
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => blockUserinfo.value = $event)
						}, null, 8, [
							"model-value",
							"disabled",
							"aria-label"
						])], 2),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.switchRow) }, [createVNode(unref(N8nText_default), { size: "medium" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.urls.allowSubdomains.label")), 1)]),
							_: 1
						}), createVNode(unref(N8nSwitch_default), {
							"model-value": allowSubdomains.value,
							disabled: __props.disabled,
							size: "small",
							"aria-label": unref(i18n).baseText("agents.builder.guardrails.urls.allowSubdomains.label"),
							"data-testid": "agent-guardrail-allow-subdomains",
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => allowSubdomains.value = $event)
						}, null, 8, [
							"model-value",
							"disabled",
							"aria-label"
						])], 2)
					], 64)) : selectedKind.value === "workflow" ? (openBlock(), createElementBlock("div", {
						key: 4,
						class: normalizeClass(_ctx.$style.field)
					}, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.workflow.checkWorkflow.label")) + " ", 1), createVNode(unref(N8nText_default), {
								color: "primary",
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [..._cache[19] || (_cache[19] = [createTextVNode("*", -1)])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(AgentWorkflowPicker_default, {
							"model-value": checkWorkflowId.value,
							"project-id": __props.projectId,
							disabled: __props.disabled,
							"for-guardrail-check": "",
							"aria-invalid": checkWorkflowError.value,
							"aria-describedby": checkWorkflowError.value ? "agent-guardrail-check-workflow-error" : void 0,
							"data-testid": "agent-guardrail-check-workflow",
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => checkWorkflowId.value = $event),
							onCreated: unref(toolTelemetry).trackGuardrailCheckWorkflowCreated
						}, null, 8, [
							"model-value",
							"project-id",
							"disabled",
							"aria-invalid",
							"aria-describedby",
							"onCreated"
						]),
						createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.workflow.checkWorkflow.hint")), 1)]),
							_: 1
						}, 8, ["class"]),
						checkWorkflowError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							id: "agent-guardrail-check-workflow-error",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.validation.checkWorkflow")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 2)) : (openBlock(), createElementBlock(Fragment, { key: 5 }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.model.prompt.label")), 1)]),
							_: 1
						}),
						createVNode(unref(Input_default), {
							"model-value": prompt.value,
							type: "textarea",
							rows: 3,
							placeholder: unref(i18n).baseText("agents.builder.guardrails.model.prompt.placeholder"),
							disabled: __props.disabled,
							"data-testid": "agent-guardrail-prompt",
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => prompt.value = $event)
						}, null, 8, [
							"model-value",
							"placeholder",
							"disabled"
						]),
						createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.model.prompt.hint")), 1)]),
							_: 1
						}, 8, ["class"])
					], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.model.threshold.label")), 1)]),
							_: 1
						}),
						createVNode(unref(N8nInputNumber_default), {
							"model-value": threshold.value,
							min: 0,
							max: 1,
							step: .05,
							precision: 2,
							controls: false,
							disabled: __props.disabled,
							class: normalizeClass(_ctx.$style.thresholdInput),
							placeholder: unref(i18n).baseText("agents.builder.guardrails.model.threshold.placeholder"),
							"aria-invalid": thresholdError.value,
							"aria-describedby": thresholdError.value ? "agent-guardrail-threshold-error" : void 0,
							"data-testid": "agent-guardrail-threshold",
							"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => threshold.value = $event ?? void 0)
						}, null, 8, [
							"model-value",
							"disabled",
							"class",
							"placeholder",
							"aria-invalid",
							"aria-describedby"
						]),
						createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.model.threshold.hint")), 1)]),
							_: 1
						}, 8, ["class"]),
						thresholdError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							id: "agent-guardrail-threshold-error",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.validation.threshold")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 2)], 64))], 2)
				], 2), createBaseVNode("div", {
					class: normalizeClass(_ctx.$style.group),
					"data-testid": "agent-guardrail-trigger-group"
				}, [
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.response.label")) + " ", 1), createVNode(unref(N8nText_default), {
								color: "primary",
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [..._cache[20] || (_cache[20] = [createTextVNode("*", -1)])]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(unref(N8nSelect_default), {
							"model-value": response.value,
							size: "small",
							disabled: __props.disabled,
							"aria-invalid": responseInvalid.value,
							"aria-describedby": responseInvalid.value ? "agent-guardrail-response-error" : void 0,
							"data-testid": "agent-guardrail-response",
							"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => response.value = $event)
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(responseOptions.value, (option) => {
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
							"aria-invalid",
							"aria-describedby"
						]),
						responseInvalid.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							id: "agent-guardrail-response-error",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.validation.response")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 2),
					response.value === "approval" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.field)
					}, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.approval.configuration.label")) + " ", 1), createVNode(unref(N8nText_default), {
								color: "primary",
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [..._cache[21] || (_cache[21] = [createTextVNode("*", -1)])]),
								_: 1
							})]),
							_: 1
						}),
						approvalConfigurationOptions.value.length > 0 ? (openBlock(), createBlock(unref(N8nSelect_default), {
							key: 0,
							"model-value": approvalConfigurationId.value,
							size: "small",
							disabled: __props.disabled,
							"aria-invalid": approvalTargetError.value,
							"aria-describedby": approvalTargetError.value ? "agent-guardrail-approval-error" : void 0,
							"data-testid": "agent-guardrail-approval-configuration",
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => approvalConfigurationId.value = $event)
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(approvalConfigurationOptions.value, (option) => {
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
							"aria-invalid",
							"aria-describedby"
						])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.approval.configuration.none")), 1)]),
							_: 1
						}, 8, ["class"])),
						approvalTargetError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							id: "agent-guardrail-approval-error",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.validation.approvalTarget")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true),
						__props.approvalContext ? (openBlock(), createBlock(AgentApprovalDestinationMenu_default, {
							key: 3,
							context: __props.approvalContext,
							"project-id": __props.projectId ?? "",
							disabled: __props.disabled,
							"workflow-only": "",
							class: normalizeClass(_ctx.$style.addReview),
							label: unref(i18n).baseText("agents.builder.guardrails.approval.configuration.add"),
							"data-testid": "agent-guardrail-approval-configuration-add",
							onSelect: addApprovalConfiguration
						}, null, 8, [
							"context",
							"project-id",
							"disabled",
							"class",
							"label"
						])) : createCommentVNode("", true)
					], 2)) : createCommentVNode("", true),
					createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.field),
						"data-testid": "agent-guardrail-events"
					}, [
						createVNode(unref(N8nText_default), {
							size: "medium",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.events.label")) + " ", 1), createVNode(unref(N8nText_default), {
								color: "primary",
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [..._cache[22] || (_cache[22] = [createTextVNode("*", -1)])]),
								_: 1
							})]),
							_: 1
						}),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.events) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(visibleEvents.value, (event) => {
							return openBlock(), createBlock(unref(Checkbox_default), {
								key: event.id,
								label: unref(i18n).baseText(event.labelKey),
								"model-value": events.value.includes(event.id),
								disabled: __props.disabled,
								"data-testid": `agent-guardrail-event-${event.id}`,
								"onUpdate:modelValue": ($event) => setEvent(event.id, $event === true)
							}, null, 8, [
								"label",
								"model-value",
								"disabled",
								"data-testid",
								"onUpdate:modelValue"
							]);
						}), 128))], 2),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: eventsError.value ? "danger" : void 0,
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.events.hint")), 1)]),
							_: 1
						}, 8, ["color", "class"])
					], 2),
					hasToolEvent.value ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.field)
					}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.switchRow) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.switchLabel) }, [createVNode(unref(N8nText_default), {
						size: "medium",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.tools.all")) + " ", 1), createVNode(unref(N8nText_default), {
							color: "primary",
							bold: "",
							size: "small"
						}, {
							default: withCtx(() => [..._cache[23] || (_cache[23] = [createTextVNode("*", -1)])]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(N8nText_default), {
						size: "small",
						class: normalizeClass(_ctx.$style.hint)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.tools.toggleHint")), 1)]),
						_: 1
					}, 8, ["class"])], 2), createVNode(unref(N8nSwitch_default), {
						"model-value": toolScope.value === "all",
						disabled: __props.disabled,
						size: "small",
						"aria-label": unref(i18n).baseText("agents.builder.guardrails.tools.all"),
						"data-testid": "agent-guardrail-tools-all",
						"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => toolScope.value = $event ? "all" : "selected")
					}, null, 8, [
						"model-value",
						"disabled",
						"aria-label"
					])], 2), toolScope.value === "selected" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						createVNode(unref(N8nText_default), {
							size: "small",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.tools.selectedHint")), 1)]),
							_: 1
						}, 8, ["class"]),
						toolOptions.value.length > 0 ? (openBlock(), createBlock(unref(N8nSelect_default), {
							key: 0,
							"model-value": selectedToolKeys.value,
							multiple: "",
							size: "small",
							disabled: __props.disabled,
							class: normalizeClass(_ctx.$style.toolSelect),
							"aria-invalid": toolsError.value,
							"aria-describedby": toolsError.value ? "agent-guardrail-tools-error" : void 0,
							"data-testid": "agent-guardrail-tools-picker",
							"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => selectedToolKeys.value = $event)
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(toolOptions.value, (option) => {
								return openBlock(), createBlock(unref(N8nOption_default), {
									key: option.key,
									value: option.key,
									label: option.label
								}, null, 8, ["value", "label"]);
							}), 128))]),
							_: 1
						}, 8, [
							"model-value",
							"disabled",
							"class",
							"aria-invalid",
							"aria-describedby"
						])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.tools.none")), 1)]),
							_: 1
						}, 8, ["class"])),
						toolsError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							id: "agent-guardrail-tools-error",
							size: "small",
							color: "danger",
							class: normalizeClass(_ctx.$style.hint)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.validation.tools")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)
					], 64)) : createCommentVNode("", true)], 2)) : createCommentVNode("", true),
					hasToolEvent.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 2,
						theme: "info",
						slim: "",
						"data-testid": "agent-guardrail-tools-callout"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("agents.builder.guardrails.tools.callout")), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)], 2)]),
				_: 2
			}, [isEditing.value ? {
				name: "footerLeft",
				fn: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					disabled: __props.disabled,
					"data-testid": "agent-guardrail-remove",
					onClick: onRemove
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "trash-2",
						size: 16
					})]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("agents.builder.guardrails.remove")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				key: "0"
			} : void 0]), 1032, [
				"open",
				"title",
				"title-placeholder",
				"editable-title"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_10tyi_1",
	field: "_field_10tyi_7",
	group: "_group_10tyi_24",
	divider: "_divider_10tyi_33",
	events: "_events_10tyi_40",
	kindOptions: "_kindOptions_10tyi_46",
	inlineRow: "_inlineRow_10tyi_53",
	typeTrigger: "_typeTrigger_10tyi_60",
	typeTriggerLabel: "_typeTriggerLabel_10tyi_65",
	switchRow: "_switchRow_10tyi_71",
	switchLabel: "_switchLabel_10tyi_79",
	allToggle: "_allToggle_10tyi_86",
	thresholdInput: "_thresholdInput_10tyi_92",
	toolSelect: "_toolSelect_10tyi_96",
	tagSelect: "_tagSelect_10tyi_103",
	hint: "_hint_10tyi_109",
	addReview: "_addReview_10tyi_114"
} }]]);
export { AgentGuardrailModal_default as t };
