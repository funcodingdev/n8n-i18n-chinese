import { Af as openBlock, Cp as init_shared_esm_bundler, Gi as v4, Ip as normalizeClass, Kf as withCtx, Nf as renderSlot, Qd as Fragment, Qf as init_reactivity_esm_bundler, Vp as toDisplayString, Wf as watch, Wo as useRouter, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, ip as reactive, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, uf as createVNode, wf as onBeforeUnmount } from "./vendor-DVQduz7e.js";
import { CC as getDebounceTime, CD as useToast, FR as DropdownMenuItem_default, Js as getAgentHitlChannels, ND as useRootStore, Om as useWorkflowsStore, PR as DropdownMenu_default, _N as AGENT_DECISION_TRIGGER_NODE_TYPE, b_ as useWorkflowsListStore, dD as DEBOUNCE_TIME, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, kw as NO_OP_NODE_TYPE, lz as N8nButton_default, qs as getAgentHitlChannelOptions, wD as VIEWS, xz as useI18n } from "./app-f9PnIkQ4.js";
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
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var PAGE_SIZE = 20;
var WORKFLOW_SOURCE_ID = "source:workflow";
var AgentApprovalDestinationMenu_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentApprovalDestinationMenu",
	props: {
		context: {},
		projectId: {},
		disabled: { type: Boolean },
		existing: { type: Boolean },
		excludeIds: {},
		iconOnly: { type: Boolean },
		chipRow: { type: Boolean },
		teleported: { type: Boolean },
		workflowOnly: { type: Boolean },
		placement: { default: "bottom-start" },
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
		const searchDebounceMs = getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH);
		const open = ref(false);
		const busy = ref(false);
		const searchQuery = ref("");
		const channels = ref([]);
		const channelsLoading = ref(false);
		const selectedGuilds = reactive({});
		const pages = reactive({});
		const inFlightRequests = /* @__PURE__ */ new Map();
		let menuSession = 0;
		const agentId = computed(() => props.context.agentId);
		const existingApprovers = computed(() => (props.context.getConfig()?.hitlConfigurations ?? []).filter(({ id, method }) => !props.excludeIds?.includes(id) && (!props.workflowOnly || method === "workflow")));
		function channelKey(channel) {
			return `${channel.channel}:${channel.credentialId}`;
		}
		function channelSourceId(channel) {
			return `source:channel:${channelKey(channel)}`;
		}
		function hasGuildField(channel) {
			return channel.fields.some((field) => field.name === "guild");
		}
		function isTextChannel(channel) {
			return channel.fields.some((field) => field.type === "text");
		}
		function getPageKey(source, guildId, query) {
			const sourceKey = source === "workflow" ? source : channelKey(source);
			return JSON.stringify([
				sourceKey,
				guildId ?? "",
				query
			]);
		}
		function getOrCreatePage(source, guildId, query) {
			const trimmed = query.trim().slice(0, 200);
			const key = getPageKey(source, guildId, trimmed);
			let entry = pages[key];
			if (!entry) {
				pages[key] = {
					source,
					guildId,
					agentId: agentId.value,
					query: trimmed,
					options: [],
					hasMore: true,
					loading: false,
					failed: false,
					target: PAGE_SIZE
				};
				entry = pages[key];
			}
			return {
				key,
				entry
			};
		}
		function resetState() {
			menuSession++;
			searchQuery.value = "";
			channels.value = [];
			channelsLoading.value = false;
			inFlightRequests.clear();
			for (const key of Object.keys(pages)) delete pages[key];
			for (const key of Object.keys(selectedGuilds)) delete selectedGuilds[key];
		}
		onBeforeUnmount(() => {
			menuSession++;
		});
		watch([
			open,
			agentId,
			() => props.projectId
		], async ([isOpen, id, projectId], _, onCleanup) => {
			resetState();
			let active = true;
			onCleanup(() => {
				active = false;
			});
			if (!isOpen || !id || props.workflowOnly) return;
			channelsLoading.value = true;
			try {
				const result = await getAgentHitlChannels(api, projectId, id);
				if (active) {
					channels.value = result;
					if (searchQuery.value.trim()) runRootSearch(searchQuery.value);
				}
			} catch (error) {
				if (active) toast.showError(error, i18n.baseText("agents.hitl.loadFailed"));
			} finally {
				if (active) channelsLoading.value = false;
			}
		});
		async function fetchPage(entry) {
			if (!open.value || !entry.hasMore) return;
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
						const field = !entry.guildId && hasGuildField(selected) ? "guild" : "recipient";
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
		function loadPage(entry) {
			const key = getPageKey(entry.source, entry.guildId, entry.query);
			const existing = inFlightRequests.get(key);
			if (existing) return existing;
			if (!open.value || !entry.hasMore) return Promise.resolve();
			const promise = fetchPage(entry).finally(() => {
				if (inFlightRequests.get(key) === promise) inFlightRequests.delete(key);
			});
			inFlightRequests.set(key, promise);
			return promise;
		}
		function buildWorkflowDestination(row) {
			return {
				method: "workflow",
				workflowId: row.id,
				name: row.name
			};
		}
		function buildChannelDestination(channel, row, guildId) {
			if (!row.kind) return void 0;
			return {
				method: "channel",
				channel: channel.channel,
				credentialId: channel.credentialId,
				guildId,
				recipient: {
					id: row.id,
					kind: row.kind,
					name: row.name
				},
				name: row.name
			};
		}
		function buildPageChildren(source, guildId, pageKey, entry, registerAction) {
			const children = [];
			const visible = entry.options.slice(0, entry.target);
			if (typeof source === "object" && guildId) {
				const cKey = channelKey(source);
				if ((pages[getPageKey(source, void 0, "")]?.options.length ?? 0) > 1) {
					const guildName = selectedGuilds[cKey]?.name ?? i18n.baseText("agents.hitl.server");
					children.push({
						id: registerAction(`guild-back:${cKey}`, {
							kind: "guild-back",
							channelKey: cKey
						}),
						label: guildName,
						icon: {
							type: "icon",
							value: "arrow-left"
						},
						keepOpen: true
					});
				}
			}
			if (source === "workflow") for (const row of visible) children.push({
				id: registerAction(`wf:${row.id}`, {
					kind: "select",
					destination: buildWorkflowDestination(row)
				}),
				label: row.name
			});
			else if (hasGuildField(source) && !guildId) {
				const cKey = channelKey(source);
				if (visible.length > 0) {
					children.push({
						id: `header:guild:${cKey}`,
						label: i18n.baseText("agents.hitl.server"),
						header: true
					});
					for (const row of visible) children.push({
						id: registerAction(`guild:${cKey}:${row.id}`, {
							kind: "guild",
							channelKey: cKey,
							guild: row
						}),
						label: row.name,
						keepOpen: true
					});
				}
			} else {
				const cKey = channelKey(source);
				const users = visible.filter((row) => row.kind === "user");
				const channelRows = visible.filter((row) => row.kind === "channel");
				const showDiscordHint = source.channel === "discord" && !entry.loading && !entry.failed && users.length === 0;
				if (users.length > 0 || showDiscordHint) {
					children.push({
						id: `header:people:${cKey}`,
						label: i18n.baseText("agents.hitl.people"),
						header: true,
						divided: children.length > 0
					});
					if (showDiscordHint) children.push({
						id: `hint:discord-people:${cKey}`,
						label: i18n.baseText("agents.hitl.discordPeopleSearchHint"),
						disabled: true
					});
					for (const row of users) {
						const destination = buildChannelDestination(source, row, guildId);
						if (!destination) continue;
						children.push({
							id: registerAction(`recipient:${cKey}:${guildId ?? ""}:user:${row.id}`, {
								kind: "select",
								destination
							}),
							label: row.name
						});
					}
				}
				if (channelRows.length > 0) {
					children.push({
						id: `header:channels:${cKey}`,
						label: i18n.baseText("agents.hitl.channels"),
						header: true,
						divided: children.length > 0
					});
					for (const row of channelRows) {
						const destination = buildChannelDestination(source, row, guildId);
						if (!destination) continue;
						children.push({
							id: registerAction(`recipient:${cKey}:${guildId ?? ""}:channel:${row.id}`, {
								kind: "select",
								destination
							}),
							label: row.name
						});
					}
				}
			}
			if (entry.failed) {
				children.push({
					id: `failed:${pageKey}`,
					label: i18n.baseText("agents.hitl.destinationLoadFailed"),
					disabled: true,
					divided: children.length > 0
				});
				children.push({
					id: registerAction(`retry:${pageKey}`, {
						kind: "retry",
						pageKeys: [pageKey]
					}),
					label: i18n.baseText("agents.hitl.retry"),
					keepOpen: true
				});
			} else if (!entry.loading && visible.length === 0 && children.length === 0) children.push({
				id: `empty:${pageKey}`,
				label: i18n.baseText("agents.hitl.noDestinations"),
				disabled: true
			});
			else if (entry.hasMore || entry.options.length > entry.target) children.push({
				id: registerAction(`more:${pageKey}`, {
					kind: "load-more",
					pageKeys: [pageKey]
				}),
				label: i18n.baseText("agents.hitl.loadMore"),
				keepOpen: true,
				divided: true,
				disabled: entry.loading
			});
			return children;
		}
		const trimmedSearch = computed(() => searchQuery.value.trim().slice(0, 200));
		function buildBrowseItems(registerAction) {
			const items = [];
			if (props.existing && existingApprovers.value.length > 0) for (const configuration of existingApprovers.value) items.push({
				id: registerAction(`attach:${configuration.id}`, {
					kind: "attach",
					id: configuration.id
				}),
				label: approvalName(configuration),
				icon: {
					type: "icon",
					value: configuration.method === "workflow" ? "workflow" : configuration.channel
				}
			});
			const workflowPageKey = getPageKey("workflow", void 0, "");
			const workflowPage = pages[workflowPageKey];
			const workflowLoading = !workflowPage || workflowPage.loading && workflowPage.options.length === 0;
			items.push({
				id: WORKFLOW_SOURCE_ID,
				label: i18n.baseText("agents.hitl.workflowMethod"),
				icon: {
					type: "icon",
					value: "workflow"
				},
				divided: items.length > 0,
				disabled: busy.value,
				loading: workflowLoading,
				children: workflowPage ? buildPageChildren("workflow", void 0, workflowPageKey, workflowPage, registerAction) : []
			});
			if (!props.workflowOnly) for (const channel of channels.value) {
				const cKey = channelKey(channel);
				if (isTextChannel(channel)) {
					items.push({
						id: channelSourceId(channel),
						label: channel.label,
						icon: {
							type: "icon",
							value: channel.channel
						},
						disabled: busy.value,
						children: [{
							id: `hint:text:${cKey}`,
							label: i18n.baseText("agents.hitl.telegramUserId"),
							disabled: true
						}]
					});
					continue;
				}
				const guildId = hasGuildField(channel) ? selectedGuilds[cKey]?.id : void 0;
				const pageKey = getPageKey(channel, guildId, "");
				const entry = pages[pageKey];
				const isLoading = !entry || entry.loading && entry.options.length === 0;
				items.push({
					id: channelSourceId(channel),
					label: channel.label,
					icon: {
						type: "icon",
						value: channel.channel
					},
					disabled: busy.value,
					loading: isLoading,
					children: entry ? buildPageChildren(channel, guildId, pageKey, entry, registerAction) : []
				});
			}
			return items;
		}
		function getSearchChannelGuildIds(channel) {
			const cKey = channelKey(channel);
			const selected = selectedGuilds[cKey];
			if (selected) return [selected.id];
			return (pages[getPageKey(channel, void 0, "")]?.options ?? []).map((guild) => guild.id);
		}
		function buildSearchItems(registerAction) {
			const query = trimmedSearch.value;
			const lowerQuery = query.toLowerCase();
			const items = [];
			if (props.existing && existingApprovers.value.length > 0) {
				const matchingExisting = existingApprovers.value.filter((cfg) => approvalName(cfg).toLowerCase().includes(lowerQuery));
				for (const configuration of matchingExisting) items.push({
					id: registerAction(`attach:${configuration.id}`, {
						kind: "attach",
						id: configuration.id
					}),
					label: approvalName(configuration),
					icon: {
						type: "icon",
						value: configuration.method === "workflow" ? "workflow" : configuration.channel
					}
				});
			}
			const workflowPageKey = getPageKey("workflow", void 0, query);
			const workflowPage = pages[workflowPageKey];
			if (workflowPage && (workflowPage.options.length > 0 || workflowPage.failed)) {
				items.push({
					id: "search-header:workflows",
					label: i18n.baseText("agents.hitl.workflows"),
					header: true,
					divided: items.length > 0
				});
				for (const row of workflowPage.options.slice(0, workflowPage.target)) items.push({
					id: registerAction(`search:wf:${row.id}`, {
						kind: "select",
						destination: buildWorkflowDestination(row)
					}),
					label: row.name,
					icon: {
						type: "icon",
						value: "workflow"
					}
				});
				if (workflowPage.failed) {
					items.push({
						id: `search-failed:${workflowPageKey}`,
						label: i18n.baseText("agents.hitl.destinationLoadFailed"),
						disabled: true
					});
					items.push({
						id: registerAction(`search-retry:${workflowPageKey}`, {
							kind: "retry",
							pageKeys: [workflowPageKey]
						}),
						label: i18n.baseText("agents.hitl.retry"),
						keepOpen: true
					});
				} else if (workflowPage.hasMore || workflowPage.options.length > workflowPage.target) items.push({
					id: registerAction(`search-more:${workflowPageKey}`, {
						kind: "load-more",
						pageKeys: [workflowPageKey]
					}),
					label: i18n.baseText("agents.hitl.loadMore"),
					keepOpen: true,
					disabled: workflowPage.loading
				});
			}
			if (!props.workflowOnly) for (const channel of channels.value) {
				const cKey = channelKey(channel);
				if (isTextChannel(channel)) {
					if (/^\d+$/.test(query)) {
						const destination = buildChannelDestination(channel, {
							id: query,
							name: query,
							kind: "user"
						});
						if (destination) {
							items.push({
								id: `search-header:${cKey}`,
								label: channel.label,
								header: true,
								divided: items.length > 0
							});
							items.push({
								id: registerAction(`search:text:${cKey}:${query}`, {
									kind: "select",
									destination
								}),
								label: `${i18n.baseText("agents.hitl.useTelegramId")}: ${query}`,
								icon: {
									type: "icon",
									value: channel.channel
								}
							});
						}
					}
					continue;
				}
				if (hasGuildField(channel) && !selectedGuilds[cKey]) {
					const guildPageKey = getPageKey(channel, void 0, "");
					if (pages[guildPageKey]?.failed) {
						items.push({
							id: `search-header:${cKey}`,
							label: channel.label,
							header: true,
							divided: items.length > 0
						});
						items.push({
							id: `search-failed:${guildPageKey}`,
							label: i18n.baseText("agents.hitl.destinationLoadFailed"),
							disabled: true
						});
						items.push({
							id: registerAction(`search-retry:${guildPageKey}`, {
								kind: "retry",
								pageKeys: [guildPageKey]
							}),
							label: i18n.baseText("agents.hitl.retry"),
							keepOpen: true
						});
						continue;
					}
				}
				const guildIds = hasGuildField(channel) ? getSearchChannelGuildIds(channel) : [void 0];
				const channelMatches = [];
				const failedPageKeys = [];
				const loadMorePages = [];
				for (const guildId of guildIds) {
					const pageKey = getPageKey(channel, guildId, query);
					const entry = pages[pageKey];
					if (!entry) continue;
					for (const row of entry.options.slice(0, entry.target)) {
						if (!row.kind) continue;
						channelMatches.push({
							row,
							guildId
						});
					}
					if (entry.failed) failedPageKeys.push(pageKey);
					else if (entry.hasMore || entry.options.length > entry.target) loadMorePages.push({
						pageKey,
						loading: entry.loading
					});
				}
				if (channelMatches.length > 0 || failedPageKeys.length > 0) {
					items.push({
						id: `search-header:${cKey}`,
						label: channel.label,
						header: true,
						divided: items.length > 0
					});
					for (const { row, guildId } of channelMatches) {
						const destination = buildChannelDestination(channel, row, guildId);
						if (!destination) continue;
						items.push({
							id: registerAction(`search:recipient:${cKey}:${guildId ?? ""}:${row.kind}:${row.id}`, {
								kind: "select",
								destination
							}),
							label: row.name,
							icon: {
								type: "icon",
								value: channel.channel
							}
						});
					}
					if (failedPageKeys.length > 0) {
						items.push({
							id: `search-failed:${cKey}`,
							label: i18n.baseText("agents.hitl.destinationLoadFailed"),
							disabled: true
						});
						items.push({
							id: registerAction(`search-retry:${cKey}`, {
								kind: "retry",
								pageKeys: failedPageKeys
							}),
							label: i18n.baseText("agents.hitl.retry"),
							keepOpen: true
						});
					} else if (loadMorePages.length > 0) items.push({
						id: registerAction(`search-more:${cKey}`, {
							kind: "load-more",
							pageKeys: loadMorePages.map((item) => item.pageKey)
						}),
						label: i18n.baseText("agents.hitl.loadMore"),
						keepOpen: true,
						disabled: loadMorePages.every((item) => item.loading)
					});
				}
			}
			return items;
		}
		const isSearchLoading = computed(() => {
			const query = trimmedSearch.value;
			if (!query) return false;
			if (channelsLoading.value) return true;
			if (pages[getPageKey("workflow", void 0, query)]?.loading) return true;
			if (!props.workflowOnly) for (const channel of channels.value) {
				if (isTextChannel(channel)) continue;
				if (hasGuildField(channel)) {
					if (pages[getPageKey(channel, void 0, "")]?.loading) return true;
					for (const guildId of getSearchChannelGuildIds(channel)) if (pages[getPageKey(channel, guildId, query)]?.loading) return true;
				} else if (pages[getPageKey(channel, void 0, query)]?.loading) return true;
			}
			return false;
		});
		const menuState = computed(() => {
			const actionMap = /* @__PURE__ */ new Map();
			const register = (id, action) => {
				actionMap.set(id, action);
				return id;
			};
			return {
				items: trimmedSearch.value ? buildSearchItems(register) : buildBrowseItems(register),
				actionMap
			};
		});
		const menuItems = computed(() => menuState.value.items);
		const rootLoading = computed(() => trimmedSearch.value ? isSearchLoading.value && menuItems.value.length === 0 : false);
		async function runRootSearch(term) {
			const query = term.trim().slice(0, 200);
			if (!query || !open.value) return;
			const session = menuSession;
			const fetches = [];
			const { entry: wfEntry } = getOrCreatePage("workflow", void 0, query);
			fetches.push(loadPage(wfEntry));
			if (!props.workflowOnly) for (const channel of channels.value) {
				if (isTextChannel(channel)) continue;
				if (hasGuildField(channel)) {
					const cKey = channelKey(channel);
					const selected = selectedGuilds[cKey];
					if (selected) {
						const { entry } = getOrCreatePage(channel, selected.id, query);
						fetches.push(loadPage(entry));
					} else fetches.push((async () => {
						const { entry: guildEntry } = getOrCreatePage(channel, void 0, "");
						await loadPage(guildEntry);
						if (session !== menuSession || !open.value) return;
						await Promise.all(guildEntry.options.slice(0, 5).map((guild) => {
							const { entry } = getOrCreatePage(channel, guild.id, query);
							return loadPage(entry);
						}));
					})());
				} else {
					const { entry } = getOrCreatePage(channel, void 0, query);
					fetches.push(loadPage(entry));
				}
			}
			await Promise.all(fetches);
		}
		function onSearch(term) {
			searchQuery.value = term;
			if (term.trim()) runRootSearch(term);
		}
		function onSubmenuToggle(itemId, isOpen) {
			if (!isOpen || !open.value) return;
			if (itemId === WORKFLOW_SOURCE_ID) {
				const { entry } = getOrCreatePage("workflow", void 0, "");
				loadPage(entry);
				return;
			}
			const channel = channels.value.find((ch) => channelSourceId(ch) === itemId);
			if (!channel || isTextChannel(channel)) return;
			const { entry } = getOrCreatePage(channel, hasGuildField(channel) ? selectedGuilds[channelKey(channel)]?.id : void 0, "");
			loadPage(entry);
		}
		function onSelect(itemId) {
			if (busy.value || props.disabled) return;
			const action = menuState.value.actionMap.get(itemId);
			if (!action) return;
			switch (action.kind) {
				case "attach":
					emit("attach", action.id);
					break;
				case "select":
					emit("select", action.destination);
					break;
				case "guild": {
					selectedGuilds[action.channelKey] = action.guild;
					const channel = channels.value.find((ch) => channelKey(ch) === action.channelKey);
					if (channel) {
						const { entry } = getOrCreatePage(channel, action.guild.id, "");
						loadPage(entry);
					}
					break;
				}
				case "guild-back":
					delete selectedGuilds[action.channelKey];
					break;
				case "load-more":
					for (const pageKey of action.pageKeys) {
						const entry = pages[pageKey];
						if (entry && !entry.loading) {
							entry.target += PAGE_SIZE;
							loadPage(entry);
						}
					}
					break;
				case "retry": for (const pageKey of action.pageKeys) {
					const entry = pages[pageKey];
					if (!entry) continue;
					entry.failed = false;
					const retryPromise = loadPage(entry);
					if (typeof entry.source === "object" && hasGuildField(entry.source) && !entry.guildId && trimmedSearch.value) retryPromise.then(() => {
						if (open.value && trimmedSearch.value) runRootSearch(trimmedSearch.value);
					});
				}
			}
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
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DropdownMenu_default), {
				modelValue: open.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				items: menuItems.value,
				loading: rootLoading.value,
				disabled: __props.disabled || busy.value,
				teleported: __props.teleported ?? false,
				placement: __props.placement,
				searchable: "",
				"search-placeholder": unref(i18n).baseText("agents.hitl.searchDestinations"),
				"search-debounce": unref(searchDebounceMs),
				"empty-text": unref(i18n).baseText("agents.hitl.noDestinations"),
				onSearch,
				"onSubmenu:toggle": onSubmenuToggle,
				onSelect
			}, {
				trigger: withCtx(() => [renderSlot(_ctx.$slots, "trigger", {}, () => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "medium",
					"icon-only": __props.iconOnly,
					disabled: __props.disabled || busy.value,
					loading: busy.value,
					"aria-label": __props.label,
					class: normalizeClass({
						[_ctx.$style.emptyAddButton]: !__props.iconOnly,
						[_ctx.$style.chipRowEmpty]: !__props.iconOnly && __props.chipRow
					}),
					"data-testid": __props.testId
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "plus",
						size: 16,
						color: __props.iconOnly ? "text-light" : void 0
					}, null, 8, ["color"])]),
					default: withCtx(() => [!__props.iconOnly ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(__props.label), 1)], 64)) : createCommentVNode("", true)]),
					_: 1
				}, 8, [
					"icon-only",
					"disabled",
					"loading",
					"aria-label",
					"class",
					"data-testid"
				])])]),
				footer: withCtx(() => [!trimmedSearch.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.footer)
				}, [createVNode(unref(DropdownMenuItem_default), {
					id: "create-workflow",
					label: unref(i18n).baseText("agents.hitl.createWorkflow"),
					icon: {
						type: "icon",
						value: "plus"
					},
					disabled: busy.value || __props.disabled,
					"close-on-select": false,
					"test-id": "approval-create-workflow",
					onSelect: create
				}, null, 8, ["label", "disabled"])], 2)) : createCommentVNode("", true)]),
				_: 3
			}, 8, [
				"modelValue",
				"items",
				"loading",
				"disabled",
				"teleported",
				"placement",
				"search-placeholder",
				"search-debounce",
				"empty-text"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	emptyAddButton: "_emptyAddButton_gcado_1",
	chipRowEmpty: "_chipRowEmpty_gcado_9",
	footer: "_footer_gcado_14"
} }]]);
export { approvalName as n, AgentApprovalDestinationMenu_default as t };
