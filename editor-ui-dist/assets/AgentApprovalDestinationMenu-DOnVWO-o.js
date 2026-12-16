import { $d as createElementBlock, $f as ref, Cd as useDebounceFn, Cf as openBlock, Ef as renderSlot, Gd as Fragment, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Lf as watch, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Ud as withKeys, Wd as withModifiers, Xd as createBaseVNode, Yd as computed, Zd as createBlock, Zf as reactive, _f as onBeforeUnmount, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, hf as nextTick, kp as normalizeClass, nf as createTextVNode, np as shallowRef, rf as createVNode, uf as init_runtime_core_esm_bundler, xa as v4, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $p as useWorkflowsStore, CE as DEBOUNCE_TIME, FE as APP_Z_INDEXES, GE as useRootStore, IE as VIEWS, IP as AGENT_DECISION_TRIGGER_NODE_TYPE, LS as getDebounceTime, PE as useToast, Ug as useWorkflowsListStore, WC as NO_OP_NODE_TYPE, _c as getAgentHitlChannels, gR as useI18n, gc as getAgentHitlChannelOptions, iR as N8nButton_default, oR as N8nIcon_default, qL as Input_default, sR as _plugin_vue_export_helper_default, uI as N8nPopover_default } from "./app-CZfoQdN6.js";
// src/features/agents/composables/useCreateApprovalWorkflow.ts
function useCreateApprovalWorkflow() {
	const router = useRouter();
	const i18n = useI18n();
	const workflowsStore = useWorkflowsStore();
	const workflowList = useWorkflowsListStore();
	return async (projectId, agentName) => {
		const tab = window.open("", "_blank");
		try {
			const triggerId = v4();
			const triggerName = i18n.baseText("agents.hitl.workflowRequestNodeName");
			const placeholder = {
				id: v4(),
				name: i18n.baseText("nodeView.replaceMe"),
				type: NO_OP_NODE_TYPE,
				typeVersion: 1,
				position: [256, 0],
				parameters: {},
				placeholder: true
			};
			const responseName = i18n.baseText("agents.hitl.workflowResponseNodeName");
			const name = agentName ?? i18n.baseText("agents.hitl.unnamedAgent");
			const existing = await workflowList.searchWorkflows({
				projectId,
				select: ["name"]
			});
			let workflowNumber = 1;
			const workflowName = (value) => i18n.baseText("agents.hitl.workflowDefaultName", { interpolate: {
				agent: name,
				number: String(value)
			} });
			while (existing.some((workflow) => workflow.name === workflowName(workflowNumber))) workflowNumber++;
			const workflow = await workflowsStore.createNewWorkflow({
				name: workflowName(workflowNumber),
				projectId,
				nodes: [
					{
						id: triggerId,
						name: triggerName,
						type: AGENT_DECISION_TRIGGER_NODE_TYPE,
						typeVersion: 1,
						position: [0, 0],
						parameters: {}
					},
					placeholder,
					{
						id: v4(),
						name: responseName,
						type: "n8n-nodes-base.agentDecisionResponse",
						typeVersion: 1,
						position: [512, 0],
						parameters: { approved: false }
					}
				],
				connections: {
					[triggerName]: { main: [[{
						node: placeholder.name,
						type: "main",
						index: 0
					}]] },
					[placeholder.name]: { main: [[{
						node: responseName,
						type: "main",
						index: 0
					}]] }
				}
			});
			const { href } = router.resolve({
				name: VIEWS.WORKFLOW,
				params: { workflowId: workflow.id }
			});
			if (tab) {
				tab.opener = null;
				tab.location.href = href;
			} else window.open(href, "_blank");
			return workflow;
		} catch (error) {
			tab?.close();
			throw error;
		}
	};
}
// src/features/agents/utils/approvalDestination.ts
function approvalName(configuration) {
	if (configuration.method !== "channel" || configuration.nameOverridden) return configuration.name;
	return configuration.recipient.name ?? configuration.recipient.id;
}
// src/features/agents/components/AgentApprovalDestinationMenu.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = ["onClick"];
var _hoisted_2 = ["aria-expanded", "disabled"];
var _hoisted_3 = [
	"aria-expanded",
	"disabled",
	"onPointerenter",
	"onClick",
	"onKeydown"
];
var _hoisted_4 = ["disabled"];
var _hoisted_5 = ["disabled"];
var _hoisted_6 = ["onClick"];
var PAGE_SIZE = 20;
var AgentApprovalDestinationMenu_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentApprovalDestinationMenu",
	props: {
		context: {},
		projectId: {},
		disabled: { type: Boolean },
		existing: { type: Boolean },
		excludeIds: {},
		iconOnly: { type: Boolean },
		teleported: { type: Boolean },
		workflowOnly: { type: Boolean },
		label: {},
		testId: {}
	},
	emits: ["select", "attach"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const toast = useToast();
		const api = useRootStore().restApiContext;
		const workflows = useWorkflowsListStore();
		const createWorkflow = useCreateApprovalWorkflow();
		const existingApprovers = computed(() => (props.context.getConfig()?.hitlConfigurations ?? []).filter(({ id, method }) => !props.excludeIds?.includes(id) && (!props.workflowOnly || method === "workflow")));
		const builderMenuZIndex = APP_Z_INDEXES.DIALOGS - 2;
		const open = ref(false);
		const agentId = computed(() => props.context.agentId);
		const busy = ref(false);
		const channels = ref([]);
		const source = ref();
		const guild = ref();
		const query = ref("");
		const cache = /* @__PURE__ */ new Map();
		let menuSession = 0;
		const page = shallowRef();
		const options = computed(() => page.value?.options.slice(0, page.value.target) ?? []);
		const loading = computed(() => page.value?.loading ?? false);
		const failed = computed(() => page.value?.failed ?? false);
		const searchArea = ref();
		const sources = ref();
		const list = ref();
		const requiresGuild = computed(() => typeof source.value === "object" && source.value.fields.some((field) => field.name === "guild") && !guild.value);
		const textDestination = computed(() => typeof source.value === "object" && source.value.fields.some((field) => field.type === "text"));
		onBeforeUnmount(() => {
			menuSession++;
		});
		const showDiscordSearchHint = computed(() => typeof source.value === "object" && source.value.channel === "discord" && !requiresGuild.value && !query.value.trim() && !loading.value && !failed.value && !options.value.some((row) => row.kind === "user"));
		const groups = computed(() => {
			const visible = options.value;
			if (source.value === "workflow") return [{
				label: i18n.baseText("agents.hitl.workflows"),
				rows: visible
			}];
			if (requiresGuild.value) return [{
				label: i18n.baseText("agents.hitl.server"),
				rows: visible
			}];
			return [{
				label: i18n.baseText("agents.hitl.people"),
				rows: visible.filter((row) => row.kind === "user"),
				hint: showDiscordSearchHint.value ? i18n.baseText("agents.hitl.discordPeopleSearchHint") : void 0
			}, {
				label: i18n.baseText("agents.hitl.channels"),
				rows: visible.filter((row) => row.kind === "channel")
			}];
		});
		const telegramId = computed(() => {
			const id = query.value.trim();
			return /^\d+$/.test(id) ? id : void 0;
		});
		watch([
			open,
			agentId,
			() => props.projectId
		], async ([value, id, projectId], _, onCleanup) => {
			menuSession++;
			cache.clear();
			page.value = void 0;
			source.value = void 0;
			channels.value = [];
			let active = true;
			onCleanup(() => {
				active = false;
			});
			if (!value || !id) return;
			if (props.workflowOnly) {
				channels.value = [];
				return;
			}
			try {
				const result = await getAgentHitlChannels(api, projectId, id);
				if (active) channels.value = result;
			} catch (error) {
				if (active) toast.showError(error, i18n.baseText("agents.hitl.loadFailed"));
			}
		});
		function currentPage() {
			const selected = source.value;
			if (!selected || textDestination.value) return void 0;
			const guildId = guild.value?.id;
			const search = query.value.trim().slice(0, 200);
			const sourceKey = selected === "workflow" ? selected : [selected.channel, selected.credentialId];
			const key = JSON.stringify([
				sourceKey,
				guildId,
				search
			]);
			let entry = cache.get(key);
			if (!entry) {
				entry = reactive({
					source: selected,
					guildId,
					agentId: agentId.value,
					query: search,
					options: [],
					hasMore: true,
					loading: false,
					failed: false,
					target: PAGE_SIZE
				});
				cache.set(key, entry);
			}
			return entry;
		}
		async function load(entry = page.value) {
			if (!entry || !open.value || entry.loading || !entry.hasMore) return;
			const selected = entry.source;
			const session = menuSession;
			const projectId = props.projectId;
			entry.loading = true;
			entry.failed = false;
			try {
				while (open.value && entry.hasMore && entry.options.length < entry.target) {
					if (selected === "workflow") {
						const rows = await workflows.searchWorkflows({
							projectId,
							query: entry.query,
							triggerNodeTypes: [AGENT_DECISION_TRIGGER_NODE_TYPE],
							isArchived: false,
							select: ["id", "name"],
							options: {
								take: PAGE_SIZE,
								skip: entry.options.length,
								sortBy: "name:asc",
								includeScopes: false
							}
						});
						entry.options.push(...rows.map(({ id, name }) => ({
							id,
							name
						})));
						entry.hasMore = rows.length === PAGE_SIZE;
					} else if (entry.agentId) {
						const field = !entry.guildId && selected.fields.some((item) => item.name === "guild") ? "guild" : "recipient";
						const result = await getAgentHitlChannelOptions(api, projectId, entry.agentId, {
							channel: selected.channel,
							credentialId: selected.credentialId,
							field,
							query: entry.query,
							cursor: entry.cursor,
							guildId: entry.guildId
						});
						entry.options.push(...result.options.filter((row) => !entry.options.some((option) => row.id === option.id && row.kind === option.kind)));
						entry.hasMore = !!result.nextCursor && result.nextCursor !== entry.cursor;
						entry.cursor = result.nextCursor;
					} else entry.hasMore = false;
					if (session !== menuSession) return;
				}
			} catch {
				entry.failed = true;
			} finally {
				entry.loading = false;
			}
		}
		const search = useDebounceFn((entry) => {
			if (entry === page.value) load(entry);
		}, getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH));
		function showPage(debounce = false) {
			page.value = currentPage();
			if (list.value) list.value.scrollTop = 0;
			if (debounce) search(page.value);
			else load();
		}
		function setQuery(value) {
			query.value = String(value);
			showPage(true);
		}
		function activate(value) {
			if (busy.value || source.value === value) return;
			source.value = value;
			guild.value = void 0;
			query.value = "";
			showPage();
		}
		function onScroll(event) {
			const target = event.currentTarget;
			const entry = page.value;
			if (entry && (entry.hasMore || entry.options.length > entry.target) && !entry.loading && !entry.failed && target instanceof HTMLElement && target.scrollHeight - target.scrollTop - target.clientHeight < 40) {
				entry.target += PAGE_SIZE;
				load(entry);
			}
		}
		function choose(row) {
			if (busy.value || props.disabled) return;
			const selected = source.value;
			if (selected === "workflow") emit("select", {
				method: "workflow",
				workflowId: row.id,
				name: row.name
			});
			else if (selected) {
				if (requiresGuild.value) {
					guild.value = row;
					query.value = "";
					showPage();
					return;
				}
				if (!row.kind) return;
				emit("select", {
					method: "channel",
					channel: selected.channel,
					credentialId: selected.credentialId,
					guildId: guild.value?.id,
					recipient: {
						id: row.id,
						kind: row.kind,
						name: row.name
					},
					name: row.name
				});
			}
			open.value = false;
		}
		function chooseTelegram() {
			const id = telegramId.value;
			if (id) choose({
				id,
				name: id,
				kind: "user"
			});
		}
		async function create() {
			if (busy.value || props.disabled) return;
			busy.value = true;
			const session = menuSession;
			const isCurrent = () => open.value && menuSession === session && !props.disabled;
			try {
				const workflow = await createWorkflow(props.projectId, props.context.getConfig()?.name);
				if (!isCurrent()) return;
				emit("select", {
					method: "workflow",
					workflowId: workflow.id,
					name: workflow.name
				});
				open.value = false;
			} catch (error) {
				if (isCurrent()) toast.showError(error, i18n.baseText("agents.hitl.createFailed"));
			} finally {
				busy.value = false;
			}
		}
		function focusSourceFromResult(event) {
			if (event.target instanceof HTMLInputElement) return;
			event.preventDefault();
			sources.value?.querySelector("button[aria-expanded=\"true\"]")?.focus();
		}
		async function enter(value) {
			activate(value);
			await nextTick();
			searchArea.value?.querySelector("input")?.focus();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nPopover_default), {
				open: open.value,
				"onUpdate:open": _cache[7] || (_cache[7] = ($event) => open.value = $event),
				teleported: __props.teleported ?? false,
				"z-index": __props.teleported ? builderMenuZIndex : void 0,
				"position-strategy": "fixed",
				"enable-scrolling": false
			}, {
				trigger: withCtx(() => [renderSlot(_ctx.$slots, "trigger", {}, () => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					icon: "plus",
					"icon-only": __props.iconOnly,
					disabled: __props.disabled || busy.value,
					loading: busy.value,
					"aria-label": __props.label,
					"data-testid": __props.testId
				}, {
					default: withCtx(() => [!__props.iconOnly ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(__props.label), 1)], 64)) : createCommentVNode("", true)]),
					_: 1
				}, 8, [
					"icon-only",
					"disabled",
					"loading",
					"aria-label",
					"data-testid"
				])])]),
				content: withCtx(() => [createBaseVNode("div", null, [createBaseVNode("div", {
					ref_key: "sources",
					ref: sources,
					class: normalizeClass(_ctx.$style.sources)
				}, [
					__props.existing && existingApprovers.value.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [(openBlock(true), createElementBlock(Fragment, null, renderList(existingApprovers.value, (configuration) => {
						return openBlock(), createElementBlock("button", {
							key: configuration.id,
							type: "button",
							class: normalizeClass(_ctx.$style.item),
							onPointerenter: _cache[0] || (_cache[0] = ($event) => activate(void 0)),
							onClick: ($event) => {
								emit("attach", configuration.id);
								open.value = false;
							}
						}, [createVNode(unref(N8nIcon_default), { icon: configuration.method === "workflow" ? "workflow" : configuration.channel }, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(unref(approvalName)(configuration)), 1)], 42, _hoisted_1);
					}), 128)), createBaseVNode("hr", { class: normalizeClass(_ctx.$style.separator) }, null, 2)], 64)) : createCommentVNode("", true),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(_ctx.$style.item),
						"aria-expanded": source.value === "workflow",
						disabled: busy.value,
						onPointerenter: _cache[1] || (_cache[1] = ($event) => activate("workflow")),
						onClick: _cache[2] || (_cache[2] = ($event) => enter("workflow")),
						onKeydown: _cache[3] || (_cache[3] = withKeys(withModifiers(($event) => enter("workflow"), ["prevent"]), ["right"]))
					}, [
						createVNode(unref(N8nIcon_default), { icon: "workflow" }),
						createTextVNode(toDisplayString(unref(i18n).baseText("agents.hitl.workflowMethod")) + " ", 1),
						createVNode(unref(N8nIcon_default), {
							icon: "chevron-right",
							class: normalizeClass(_ctx.$style.chevron)
						}, null, 8, ["class"])
					], 42, _hoisted_2),
					(openBlock(true), createElementBlock(Fragment, null, renderList(__props.workflowOnly ? [] : channels.value, (channel) => {
						return openBlock(), createElementBlock("button", {
							key: `${channel.channel}:${channel.credentialId}`,
							type: "button",
							class: normalizeClass(_ctx.$style.item),
							"aria-expanded": source.value === channel,
							disabled: busy.value,
							onPointerenter: ($event) => activate(channel),
							onClick: ($event) => enter(channel),
							onKeydown: withKeys(withModifiers(($event) => enter(channel), ["prevent"]), ["right"])
						}, [
							createVNode(unref(N8nIcon_default), { icon: channel.channel }, null, 8, ["icon"]),
							createTextVNode(toDisplayString(channel.label) + " ", 1),
							createVNode(unref(N8nIcon_default), {
								icon: "chevron-right",
								class: normalizeClass(_ctx.$style.chevron)
							}, null, 8, ["class"])
						], 42, _hoisted_3);
					}), 128))
				], 2), source.value ? (openBlock(), createBlock(unref(N8nPopover_default), {
					key: 0,
					open: true,
					reference: sources.value,
					side: "right",
					"side-offset": 0,
					teleported: false,
					"enable-scrolling": false,
					"enable-slide-in": false,
					"suppress-auto-focus": "",
					"onUpdate:open": _cache[6] || (_cache[6] = ($event) => !$event && activate(void 0))
				}, {
					content: withCtx(() => [createBaseVNode("div", {
						ref_key: "searchArea",
						ref: searchArea,
						class: normalizeClass(_ctx.$style.destination),
						onKeydown: withKeys(focusSourceFromResult, ["left"])
					}, [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.search) }, [createVNode(unref(Input_default), {
							"model-value": query.value,
							maxlength: 200,
							placeholder: unref(i18n).baseText(textDestination.value ? "agents.hitl.telegramUserId" : "generic.search"),
							"aria-label": unref(i18n).baseText(textDestination.value ? "agents.hitl.telegramUserId" : "generic.search"),
							"onUpdate:modelValue": setQuery,
							onKeydown: _cache[4] || (_cache[4] = withKeys(withModifiers(($event) => textDestination.value && chooseTelegram(), ["prevent"]), ["enter"]))
						}, null, 8, [
							"model-value",
							"placeholder",
							"aria-label"
						])], 2),
						source.value === "workflow" ? (openBlock(), createElementBlock("button", {
							key: 0,
							class: normalizeClass(_ctx.$style.item),
							type: "button",
							disabled: busy.value,
							onClick: create
						}, [createVNode(unref(N8nIcon_default), { icon: "plus" }), createTextVNode(toDisplayString(unref(i18n).baseText("agents.hitl.createWorkflow")), 1)], 10, _hoisted_4)) : createCommentVNode("", true),
						textDestination.value ? (openBlock(), createElementBlock("button", {
							key: 1,
							class: normalizeClass(_ctx.$style.item),
							type: "button",
							disabled: !telegramId.value,
							onClick: chooseTelegram
						}, toDisplayString(unref(i18n).baseText("agents.hitl.useTelegramId")), 11, _hoisted_5)) : (openBlock(), createElementBlock("div", {
							key: 2,
							ref_key: "list",
							ref: list,
							"data-testid": "approval-destination-results",
							class: normalizeClass(_ctx.$style.results),
							onScroll
						}, [
							(openBlock(true), createElementBlock(Fragment, null, renderList(groups.value.filter((entry) => entry.rows.length || entry.hint), (group) => {
								return openBlock(), createElementBlock("div", {
									key: group.label,
									class: normalizeClass(_ctx.$style.group)
								}, [
									createBaseVNode("div", { class: normalizeClass(_ctx.$style.caption) }, toDisplayString(group.label), 3),
									group.hint ? (openBlock(), createElementBlock("div", {
										key: 0,
										class: normalizeClass(_ctx.$style.caption)
									}, toDisplayString(group.hint), 3)) : createCommentVNode("", true),
									(openBlock(true), createElementBlock(Fragment, null, renderList(group.rows, (row) => {
										return openBlock(), createElementBlock("button", {
											key: row.id,
											class: normalizeClass(_ctx.$style.item),
											type: "button",
											onClick: ($event) => choose(row)
										}, toDisplayString(row.name), 11, _hoisted_6);
									}), 128))
								], 2);
							}), 128)),
							failed.value ? (openBlock(), createElementBlock("div", {
								key: 0,
								class: normalizeClass(_ctx.$style.caption)
							}, toDisplayString(unref(i18n).baseText("agents.hitl.destinationLoadFailed")), 3)) : loading.value ? (openBlock(), createElementBlock("div", {
								key: 1,
								class: normalizeClass(_ctx.$style.caption),
								role: "status"
							}, toDisplayString(unref(i18n).baseText("agents.hitl.loading")), 3)) : !options.value.length && !showDiscordSearchHint.value ? (openBlock(), createElementBlock("div", {
								key: 2,
								class: normalizeClass(_ctx.$style.caption)
							}, toDisplayString(unref(i18n).baseText("agents.hitl.noDestinations")), 3)) : createCommentVNode("", true),
							failed.value ? (openBlock(), createElementBlock("button", {
								key: 3,
								class: normalizeClass(_ctx.$style.item),
								type: "button",
								onClick: _cache[5] || (_cache[5] = ($event) => load())
							}, toDisplayString(unref(i18n).baseText("agents.hitl.retry")), 3)) : createCommentVNode("", true)
						], 34))
					], 34)]),
					_: 1
				}, 8, ["reference"])) : createCommentVNode("", true)])]),
				_: 3
			}, 8, [
				"open",
				"teleported",
				"z-index"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	sources: "_sources_14ydi_1",
	destination: "_destination_14ydi_2",
	results: "_results_14ydi_7",
	separator: "_separator_14ydi_23",
	search: "_search_14ydi_29",
	group: "_group_14ydi_30",
	caption: "_caption_14ydi_35",
	item: "_item_14ydi_47",
	chevron: "_chevron_14ydi_68"
} }]]);
export { approvalName as n, AgentApprovalDestinationMenu_default as t };
