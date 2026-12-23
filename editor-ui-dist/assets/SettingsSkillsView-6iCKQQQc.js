const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/SkillCatalog-D-0FyMuJ.js","assets/vendor-DVQduz7e.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-B14ub3uy.js","assets/app-uqjmYx4Y.css","assets/skills.utils-BQvvarnO.js","assets/SkillAddedLabel-BLmw9PiY.js","assets/SkillAddedLabel-lhL5iX77.css","assets/SkillCatalog-CB_qExUr.css"])))=>i.map(i=>d[i]);
import { o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { $l as CollapsibleTrigger_default, Ad as useDebounceFn, Af as openBlock, Bf as useModel, Cp as init_shared_esm_bundler, Df as onMounted, Hf as useTemplateRef, Ip as normalizeClass, Kd as useCssModule, Kf as withCtx, Ki as validate, Ld as whenever, Mf as renderList, Nf as renderSlot, Pd as useTimeoutFn, Qd as Fragment, Qf as init_reactivity_esm_bundler, Qu as useEventListener, Sf as nextTick, Ud as init_runtime_dom_esm_bundler, Uo as useRoute, Vp as toDisplayString, Wf as watch, Wo as useRouter, Xd as withKeys, Yd as vShow, Zd as withModifiers, _f as init_runtime_core_esm_bundler, af as createCommentVNode, bf as mergeModels, df as defineAsyncComponent, ff as defineComponent, hf as h, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, qf as withDirectives, rd as useLocalStorage, rf as createBaseVNode, sf as createSlots, td as useFocus, tp as isRef, tu as CollapsibleRoot_default, uf as createVNode, ur as require_FileSaver_min, wf as onBeforeUnmount, zf as useId } from "./vendor-DVQduz7e.js";
import { $L as Checkbox_default, AD as useUsersStore, CC as getDebounceTime, CD as useToast, CI as Dialog_default, Cl as PREFERENCES_PAGE_SIZES, Gk as skillSourceDeleteBlockSchema, Ho as base64ToBytes, JL as N8nSwitch_default, Kk as skillSourceMovePreviewSchema, LI as N8nUserInfo_default, LR as N8nBadge_default, MD as useSettingsStore, ML as ListboxItem_default, NL as Listbox_default, OC as TELEMETRY_EVENT, OD as useTelemetry, OI as isRecord, PR as DropdownMenu_default, QL as N8nInputLabel_default, QR as Input_default, SC as usePostHog, SL as SettingsLayout_default, TI as DialogHeader_default, UM as getResourcePermissions, WI as AnimatedCollapsibleContent_default, Wk as isGitHubSkillSourceCredentialType, XI as Tabs_default, XL as N8nOption_default, YL as N8nSelect_default, Y_ as useProjectsStore, ZL as N8nLink_default, _A as MCP_SKILLS_EXTENSION_FLAG, _v as useLatestFetch, _y as AGENT_BUILDER_VIEW, _z as __vitePreload, ag as useMessage, av as useRBACStore, bI as DialogFooter_default, bl as toSortOption, ci as useCredentialOAuth, cz as N8nIconButton_default, dD as DEBOUNCE_TIME, dz as N8nIcon_default, fI as Combobox_default, fz as _plugin_vue_export_helper_default, gl as preferenceUserName, gp as TimeAgo_default, hR as N8nCard_default, jR as N8nActionDropdown_default, ll as canWriteProjectSkillScope, lz as N8nButton_default, nL as N8nStatusDot_default, nv as useSourceControlStore, nz as N8nTooltip_default, pL as N8nPopover_default, pl as keepSortOnClear, qO as ResponseError, qm as useDocumentTitle, qv as AGENT_SKILL_MODAL_KEY, rl as useSkillTelemetry, sR as Select_default, s_ as useCredentialsStore, sg as N8nDataTableServer_default, sl as canWriteInstanceSkillScope, sz as N8nText_default, tL as Sidebar_default, ul as getSkillCatalogTargets, uz as N8nSpinner_default, vA as SKILLS_SORT_OPTIONS, vI as Loading_default, wD as VIEWS, wI as DialogTitle_default, xA as skillScopeSchema, xI as DialogBody_default, xL as SettingsPageHeader_default, xl as CONTEXT_DEFAULT_SORT_BY, xz as useI18n, yL as EnterpriseReadinessBadge_default, yR as N8nCallout_default, zb as useUIStore } from "./app-B14ub3uy.js";
import { t as ResourceFiltersDropdown_default } from "./ResourceFiltersDropdown-f5C5BM7O.js";
import { t as SkillAddedLabel_default } from "./SkillAddedLabel-BLmw9PiY.js";
import { a as useRecommendedSkillsExperiment, c as isSelectableSkill, d as useSkillSyncEnabled, f as SkillScopeBadge_default, i as useRecommendedSkillLoader, l as resolveBlockedDuplicate, n as diffText, o as RECOMMENDED_SKILLS, r as RecommendedSkillSource_default, s as groupByFolder, t as SkillDiffCount_default, u as sourceLineOf } from "./SkillDiffCount-BkNrcumI.js";
import { i as stringify, r as useAgentSkillImport, t as AgentSkillImportError } from "./useAgentSkillImport-Bmklqjzj.js";
import { n as isSkillNameTakenError } from "./agentSkill-w7E2ydFL.js";
import { t as useSkillsStore } from "./skills.store-BDNZwohJ.js";
import { a as useSkillDeleteRule, i as toScopeItem, n as SKIPPED_FILE_RULES, o as useSkillScopeDisplay, r as parseScope, s as useSkillSourceReasons, t as PROJECT_SCOPE_PREFIX } from "./skills.utils-BQvvarnO.js";
import { t as NodeDiff_default } from "./NodeDiff-DnNS2ROa.js";
// src/experiments/recommendedSkills/components/RecommendedSkillCards.vue?vue&type=script&setup=true&lang.ts
var import_FileSaver_min = /* @__PURE__ */ __toESM(require_FileSaver_min(), 1);
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var RecommendedSkillCards_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RecommendedSkillCards",
	props: { entryPoint: {} },
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { addedSkillIds, trackCardsShown } = useRecommendedSkillsExperiment();
		const { loadingId, loadRecommendedSkill } = useRecommendedSkillLoader();
		async function selectSkill(recommended) {
			const skill = await loadRecommendedSkill(recommended);
			if (skill) emit("select", {
				id: recommended.id,
				skill
			});
		}
		onMounted(() => {
			trackCardsShown(props.entryPoint);
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("ul", {
				class: normalizeClass(_ctx.$style.grid),
				"data-test-id": "recommended-skill-cards"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(RECOMMENDED_SKILLS), (recommended) => {
				return openBlock(), createElementBlock("li", { key: recommended.id }, [createVNode(unref(N8nCard_default), {
					class: normalizeClass(_ctx.$style.card),
					"data-test-id": `recommended-skill-${recommended.id}`
				}, {
					header: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.name) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.icon) }, [createVNode(unref(N8nIcon_default), {
						icon: recommended.icon,
						size: "small"
					}, null, 8, ["icon"])], 2), createVNode(unref(N8nText_default), {
						bold: "",
						color: "text-dark"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(recommended.name), 1)]),
						_: 2
					}, 1024)], 2), __props.entryPoint === "create_menu" && unref(addedSkillIds).includes(recommended.id) ? (openBlock(), createBlock(SkillAddedLabel_default, {
						key: 0,
						"data-test-id": "recommended-skill-added"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("tools.connection.action.added")), 1)]),
						_: 1
					})) : createCommentVNode("", true)]),
					footer: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						size: "small",
						loading: unref(loadingId) === recommended.id,
						"data-test-id": "recommended-skill-use-button",
						"data-attr": `recommended-skill-use-${recommended.id}`,
						onClick: ($event) => selectSkill(recommended)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("experiments.recommendedSkills.use")), 1)]),
						_: 1
					}, 8, [
						"loading",
						"data-attr",
						"onClick"
					])]),
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						tag: "p",
						size: "small",
						color: "text-base",
						class: normalizeClass(_ctx.$style.cardText)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(recommended.cardTextKey)), 1)]),
						_: 2
					}, 1032, ["class"]), createVNode(RecommendedSkillSource_default, {
						skill: recommended,
						class: normalizeClass(_ctx.$style.source)
					}, null, 8, ["skill", "class"])]),
					_: 2
				}, 1032, ["class", "data-test-id"])]);
			}), 128))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	grid: "_grid_1iz3j_1",
	card: "_card_1iz3j_12",
	name: "_name_1iz3j_17",
	icon: "_icon_1iz3j_23",
	cardText: "_cardText_1iz3j_34",
	source: "_source_1iz3j_39"
} }]]);
// src/experiments/recommendedSkills/components/RecommendedSkillsDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var RecommendedSkillsDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RecommendedSkillsDialog",
	props: {
		"open": {
			type: Boolean,
			required: true
		},
		"openModifiers": {}
	},
	emits: /*@__PURE__*/ mergeModels(["select"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		function onSelect(recommended) {
			open.value = false;
			emit("select", recommended);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				size: "full",
				"container-class": _ctx.$style.dialog,
				header: unref(i18n).baseText("experiments.recommendedSkills.dialog.title"),
				"data-test-id": "recommended-skills-dialog"
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						tag: "p",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("experiments.recommendedSkills.description")), 1)]),
						_: 1
					}), open.value ? (openBlock(), createBlock(RecommendedSkillCards_default, {
						key: 0,
						"entry-point": "create_menu",
						onSelect
					})) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["class"])]),
				_: 1
			}, 8, [
				"open",
				"container-class",
				"header"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	dialog: "_dialog_rnt5e_2",
	body: "_body_rnt5e_6"
} }]]);
// src/features/agents/utils/agentSkillExport.ts
var SKILL_FILE_NAME = "SKILL.md";
/** The SKILL.md text that the skill upload reads back: YAML frontmatter, then the instructions. */
function agentSkillToMarkdown(skill) {
	return `---\n${stringify({
		name: skill.name,
		description: skill.description
	})}---\n\n${skill.instructions.trim()}\n`;
}
/**
* A lone SKILL.md, or a zip with a `<name>/` folder when the skill has reference files.
* The upload reads the SKILL.md, or the folder once the zip is unzipped.
*/
async function exportAgentSkill(skill) {
	const markdown = agentSkillToMarkdown(skill);
	const safeName = skill.name.trim().replace(/[\\/:*?"<>|]+/g, "-");
	const baseName = /^\.*$/.test(safeName) ? "skill" : safeName;
	const references = skill.references ?? [];
	if (references.length === 0) return {
		blob: new Blob([markdown], { type: "text/markdown" }),
		fileName: SKILL_FILE_NAME,
		format: "markdown"
	};
	const { strToU8, zipSync } = await __vitePreload(async () => {
		const { strToU8, zipSync } = await import("./browser-uQd-m531.js");
		return {
			strToU8,
			zipSync
		};
	}, []);
	const files = { [`${baseName}/${SKILL_FILE_NAME}`]: strToU8(markdown) };
	for (const reference of references) files[`${baseName}/${reference.path}`] = reference.isBinary ? base64ToBytes(reference.content) : strToU8(reference.content);
	return {
		blob: new Blob([zipSync(files)], { type: "application/zip" }),
		fileName: `${baseName}.zip`,
		format: "zip"
	};
}
// src/features/settings/context/components/SkillSourceMoveDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$9 = ["id", "for"];
var _hoisted_2$4 = ["id", "for"];
var _hoisted_3$3 = ["href"];
var NONE = "__none__";
var SkillSourceMoveDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceMoveDialog",
	props: {
		open: { type: Boolean },
		source: {},
		scopeOptions: {}
	},
	emits: ["update:open", "moved"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const skillsStore = useSkillsStore();
		const scope = ref("");
		const credentialId = ref("");
		const credentials = ref([]);
		const preview = ref(null);
		const checking = ref(false);
		const loadingCredentials = ref(false);
		const moving = ref(false);
		const error = ref("");
		const credentialError = ref(false);
		const previewFetch = useLatestFetch();
		const credentialsFetch = useLatestFetch();
		const scopeLabelId = useId();
		const credentialLabelId = useId();
		const scopeItems = computed(() => props.scopeOptions.filter((option) => option.value !== (props.source.projectId ? `${PROJECT_SCOPE_PREFIX}${props.source.projectId}` : "instance")).map((option) => ({
			value: option.value,
			label: option.label,
			icon: {
				type: "icon",
				value: option.icon
			}
		})));
		const destinationLabel = computed(() => scopeItems.value.find(({ value }) => value === scope.value)?.label ?? scope.value);
		const currentScope = computed(() => ({
			scope: props.source.projectId ? "project" : "instance",
			projectId: props.source.projectId,
			projectName: props.source.projectName,
			projectType: props.source.projectType,
			projectIcon: props.source.projectIcon
		}));
		const credentialItems = computed(() => [{
			value: NONE,
			label: i18n.baseText("settings.context.skills.moveSource.credential.none")
		}, ...credentials.value.map(({ id, name }) => ({
			value: id,
			label: name
		}))]);
		const canMove = computed(() => !!scope.value && preview.value?.canMove && !checking.value && !moving.value);
		const blockedDuplicate = computed(() => {
			const dup = preview.value?.duplicate;
			if (dup?.kind !== "blocked") return null;
			const { overlap, existingLine } = resolveBlockedDuplicate(dup, props.source, skillsStore.sources);
			if (overlap) {
				const message = existingLine ? dup.where === "global" ? i18n.baseText("settings.context.skills.moveSource.overlapGlobal", { interpolate: {
					source: props.source.label,
					existing: existingLine
				} }) : i18n.baseText("settings.context.skills.moveSource.overlap", { interpolate: {
					source: props.source.label,
					existing: existingLine,
					scope: destinationLabel.value
				} }) : dup.where === "global" ? i18n.baseText("settings.context.skills.moveSource.overlapGlobalUnknown", { interpolate: { source: props.source.label } }) : i18n.baseText("settings.context.skills.moveSource.overlapUnknown", { interpolate: {
					source: props.source.label,
					scope: destinationLabel.value
				} });
				return {
					title: i18n.baseText("settings.context.skills.moveSource.overlapTitle"),
					message
				};
			}
			return {
				title: i18n.baseText("settings.context.skills.moveSource.duplicateTitle"),
				message: i18n.baseText(dup.where === "global" ? "settings.context.skills.moveSource.duplicateGlobal" : "settings.context.skills.moveSource.duplicate", { interpolate: {
					source: props.source.label,
					scope: dup.where === "global" ? i18n.baseText("settings.context.skills.scope.instance") : destinationLabel.value
				} })
			};
		});
		function payload() {
			return {
				...parseScope(scope.value),
				fromProjectId: props.source.projectId,
				...credentialId.value ? { credentialId: credentialId.value } : {}
			};
		}
		async function validate() {
			const isLatest = previewFetch.next();
			preview.value = null;
			if (!props.open || !scope.value) {
				checking.value = false;
				return;
			}
			checking.value = true;
			error.value = "";
			try {
				const result = await skillsStore.previewSourceMove(props.source.id, payload());
				if (isLatest() && props.open) preview.value = result;
			} catch (cause) {
				if (isLatest() && props.open) error.value = cause instanceof Error ? cause.message : i18n.baseText("settings.context.skills.moveSource.error");
			} finally {
				if (isLatest()) checking.value = false;
			}
		}
		async function loadCredentials() {
			const isLatest = credentialsFetch.next();
			if (!props.open || !scope.value) {
				loadingCredentials.value = false;
				return;
			}
			loadingCredentials.value = true;
			credentialError.value = false;
			try {
				const result = await skillsStore.fetchSourceCredentials(parseScope(scope.value));
				if (isLatest() && props.open) credentials.value = result;
			} catch {
				if (isLatest() && props.open) credentialError.value = true;
			} finally {
				if (isLatest()) loadingCredentials.value = false;
			}
		}
		watch(() => [props.open, props.source.id], () => {
			previewFetch.invalidate();
			credentialsFetch.invalidate();
			scope.value = "";
			credentialId.value = "";
			preview.value = null;
			credentials.value = [];
			error.value = "";
			credentialError.value = false;
			checking.value = false;
			loadingCredentials.value = false;
		}, { immediate: true });
		watch(scope, () => {
			credentialId.value = "";
			credentials.value = [];
			loadCredentials();
		});
		watch([scope, credentialId], () => {
			validate();
		});
		function recheck() {
			if (!props.open || moving.value) return;
			loadCredentials();
			validate();
		}
		useEventListener(window, "focus", recheck);
		function skillHref(skillId) {
			return router.resolve({ query: { skillId } }).href;
		}
		async function move() {
			if (!canMove.value) return;
			moving.value = true;
			error.value = "";
			try {
				await skillsStore.moveSource(props.source.id, payload());
				emit("moved", props.source.id);
				emit("update:open", false);
			} catch (cause) {
				const submitted = skillSourceMovePreviewSchema.safeParse(cause instanceof ResponseError ? cause.meta?.preview : void 0);
				if (submitted.success) {
					previewFetch.invalidate();
					preview.value = submitted.data;
				} else await validate();
				if (!preview.value || preview.value.canMove) error.value = cause instanceof Error ? cause.message : i18n.baseText("settings.context.skills.moveSource.error");
			} finally {
				moving.value = false;
			}
		}
		function focusSelect(id) {
			document.getElementById(id)?.focus();
		}
		function close(open) {
			if (!moving.value) emit("update:open", open);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				header: unref(i18n).baseText("settings.context.skills.moveSource.action"),
				size: "large",
				"data-test-id": "skill-source-move-dialog",
				"onUpdate:open": close
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.sourceSummary) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.entity) }, [createVNode(unref(N8nIcon_default), {
							icon: "git-branch",
							size: "medium"
						}), createVNode(unref(N8nText_default), {
							bold: true,
							class: normalizeClass(_ctx.$style.entityName)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.source.label), 1)]),
							_: 1
						}, 8, ["class"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.currentScope) }, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.currentScope")), 1)]),
							_: 1
						}), createVNode(SkillScopeBadge_default, { skill: currentScope.value }, null, 8, ["skill"])], 2)], 2),
						createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.description")), 1)]),
							_: 1
						}),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createBaseVNode("label", {
							id: unref(scopeLabelId),
							for: `${unref(scopeLabelId)}-select`,
							onClick: _cache[0] || (_cache[0] = withModifiers(($event) => focusSelect(`${unref(scopeLabelId)}-select`), ["prevent"]))
						}, [createVNode(unref(N8nText_default), { bold: true }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.scope.label")), 1)]),
							_: 1
						})], 8, _hoisted_1$9), createVNode(unref(Select_default), {
							id: `${unref(scopeLabelId)}-select`,
							"aria-labelledby": unref(scopeLabelId),
							"model-value": scope.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => scope.value = String($event ?? "")),
							items: scopeItems.value,
							disabled: moving.value,
							placeholder: unref(i18n).baseText("settings.context.skills.moveSource.scope.placeholder"),
							"data-test-id": "source-move-scope"
						}, null, 8, [
							"id",
							"aria-labelledby",
							"model-value",
							"items",
							"disabled",
							"placeholder"
						])], 2),
						scopeItems.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), { key: 0 }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.noScopes")), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						scope.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
							createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createBaseVNode("label", {
								id: unref(credentialLabelId),
								for: `${unref(credentialLabelId)}-select`,
								onClick: _cache[2] || (_cache[2] = withModifiers(($event) => focusSelect(`${unref(credentialLabelId)}-select`), ["prevent"]))
							}, [createVNode(unref(N8nText_default), { bold: true }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.credential.label")), 1)]),
								_: 1
							})], 8, _hoisted_2$4), createVNode(unref(Select_default), {
								id: `${unref(credentialLabelId)}-select`,
								"aria-labelledby": unref(credentialLabelId),
								"model-value": credentialId.value || NONE,
								items: credentialItems.value,
								disabled: moving.value || loadingCredentials.value,
								"data-test-id": "source-move-credential",
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => credentialId.value = $event === NONE ? "" : String($event ?? ""))
							}, null, 8, [
								"id",
								"aria-labelledby",
								"model-value",
								"items",
								"disabled"
							])], 2),
							checking.value ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								role: "status"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.checking")), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							credentialError.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 1,
								theme: "danger"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.credential.error")), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							preview.value ? (openBlock(), createElementBlock("div", {
								key: 2,
								"aria-live": "polite",
								class: normalizeClass(_ctx.$style.results)
							}, [
								preview.value.credential.reason ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "warning",
									icon: "key-round"
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.message) }, [createBaseVNode("strong", null, toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.credential.title")), 1), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText(preview.value.credential.reason === "credential_missing" ? "settings.context.skills.moveSource.credential.required" : "settings.context.skills.moveSource.credential.ineligible")), 1)], 2)]),
									_: 1
								})) : createCommentVNode("", true),
								blockedDuplicate.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 1,
									theme: "danger",
									icon: "git-branch"
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.message) }, [createBaseVNode("strong", null, toDisplayString(blockedDuplicate.value.title), 1), createBaseVNode("span", null, toDisplayString(blockedDuplicate.value.message), 1)], 2)]),
									_: 1
								})) : createCommentVNode("", true),
								preview.value.duplicate.kind === "warning" ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 2,
									theme: "warning",
									icon: "git-branch"
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.message) }, [createBaseVNode("strong", null, toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.duplicateWarning")), 1), createBaseVNode("div", { class: normalizeClass(_ctx.$style.entities) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(preview.value.duplicate.projects, (project) => {
										return openBlock(), createBlock(unref(N8nBadge_default), {
											key: project.id,
											"leading-icon": "layers"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(project.name), 1)]),
											_: 2
										}, 1024);
									}), 128))], 2)], 2)]),
									_: 1
								})) : createCommentVNode("", true),
								preview.value.nameConflicts.length ? (openBlock(), createElementBlock("section", {
									key: 3,
									class: normalizeClass(_ctx.$style.conflict),
									"data-test-id": "source-move-name-conflicts"
								}, [
									createVNode(unref(N8nCallout_default), {
										theme: "danger",
										"round-corners": false,
										"only-bottom-border": ""
									}, {
										default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.message) }, [createBaseVNode("strong", null, toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.nameConflicts.title")), 1), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.nameConflicts")), 1)], 2)]),
										_: 1
									}),
									createBaseVNode("ul", { class: normalizeClass(_ctx.$style.conflictList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(preview.value.nameConflicts, (conflict, index) => {
										return openBlock(), createElementBlock("li", {
											key: index,
											class: normalizeClass(_ctx.$style.conflictRow)
										}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.conflictEntity) }, [createVNode(unref(N8nText_default), {
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.movingSkill")), 1)]),
											_: 1
										}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.entity) }, [createVNode(unref(N8nIcon_default), {
											icon: "book-open",
											size: "small"
										}), createVNode(unref(N8nText_default), { class: normalizeClass(_ctx.$style.entityName) }, {
											default: withCtx(() => [createTextVNode(toDisplayString(conflict.moving.name ?? unref(i18n).baseText("settings.context.skills.moveSource.hiddenSkill")), 1)]),
											_: 2
										}, 1032, ["class"])], 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.conflictEntity) }, [createVNode(unref(N8nText_default), {
											size: "small",
											color: "text-light"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.existingSkill", { interpolate: { scope: destinationLabel.value } })), 1)]),
											_: 1
										}), conflict.existing ? (openBlock(), createElementBlock("a", {
											key: 0,
											href: skillHref(conflict.existing.id),
											target: "_blank",
											rel: "noopener noreferrer",
											class: normalizeClass([_ctx.$style.entity, _ctx.$style.skillLink]),
											"data-test-id": "source-move-existing-skill"
										}, [
											createVNode(unref(N8nIcon_default), {
												icon: "book-open",
												size: "small"
											}),
											createBaseVNode("span", { class: normalizeClass(_ctx.$style.entityName) }, toDisplayString(conflict.existing.name), 3),
											createVNode(unref(N8nIcon_default), {
												icon: "external-link",
												size: "small"
											})
										], 10, _hoisted_3$3)) : (openBlock(), createBlock(unref(N8nText_default), { key: 1 }, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.hiddenSkill")), 1)]),
											_: 1
										}))], 2)], 2);
									}), 128))], 2),
									createVNode(unref(N8nText_default), {
										class: normalizeClass(_ctx.$style.conflictHint),
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.syncedNames")), 1)]),
										_: 1
									}, 8, ["class"])
								], 2)) : createCommentVNode("", true),
								preview.value.usageConflicts.length ? (openBlock(), createElementBlock("section", {
									key: 4,
									class: normalizeClass(_ctx.$style.conflict),
									"data-test-id": "source-move-agent-conflicts"
								}, [createVNode(unref(N8nCallout_default), {
									theme: "danger",
									"round-corners": false,
									"only-bottom-border": ""
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.message) }, [createBaseVNode("strong", null, toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.agentConflicts.title")), 1), createBaseVNode("span", null, toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.agentConflicts")), 1)], 2)]),
									_: 1
								}), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.conflictList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(preview.value.usageConflicts, (conflict) => {
									return openBlock(), createElementBlock("li", {
										key: conflict.skill.id,
										class: normalizeClass(_ctx.$style.conflictRow)
									}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.conflictEntity) }, [createVNode(unref(N8nText_default), {
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.movingSkill")), 1)]),
										_: 1
									}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.entity) }, [createVNode(unref(N8nIcon_default), {
										icon: "book-open",
										size: "small"
									}), createVNode(unref(N8nText_default), { class: normalizeClass(_ctx.$style.entityName) }, {
										default: withCtx(() => [createTextVNode(toDisplayString(conflict.skill.name ?? unref(i18n).baseText("settings.context.skills.moveSource.hiddenSkill")), 1)]),
										_: 2
									}, 1032, ["class"])], 2)], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.conflictEntity) }, [createVNode(unref(N8nText_default), {
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.usedBy")), 1)]),
										_: 1
									}), createBaseVNode("div", { class: normalizeClass(_ctx.$style.entities) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(conflict.agents, (agent) => {
										return openBlock(), createBlock(unref(N8nBadge_default), {
											key: agent.id,
											"leading-icon": "bot"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(agent.name), 1)]),
											_: 2
										}, 1024);
									}), 128)), conflict.hiddenAgents ? (openBlock(), createBlock(unref(N8nText_default), {
										key: 0,
										size: "small",
										color: "text-light"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.hiddenAgents", {
											interpolate: { count: conflict.hiddenAgents },
											adjustToNumber: conflict.hiddenAgents
										})), 1)]),
										_: 2
									}, 1024)) : createCommentVNode("", true)], 2)], 2)], 2);
								}), 128))], 2)], 2)) : createCommentVNode("", true)
							], 2)) : createCommentVNode("", true)
						], 64)) : createCommentVNode("", true),
						error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 2,
							theme: "danger",
							role: "alert"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(error.value), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [
						createVNode(unref(N8nButton_default), {
							variant: "ghost",
							disabled: moving.value,
							onClick: _cache[4] || (_cache[4] = ($event) => close(false))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						scope.value ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "ghost",
							disabled: moving.value || checking.value,
							"data-test-id": "source-move-recheck",
							onClick: recheck
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.recheck")), 1)]),
							_: 1
						}, 8, ["disabled"])) : createCommentVNode("", true),
						createVNode(unref(N8nButton_default), {
							disabled: !canMove.value,
							loading: moving.value,
							"data-test-id": "source-move-submit",
							"data-attr": "source-move-submit",
							onClick: move
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.moveSource.action")), 1)]),
							_: 1
						}, 8, ["disabled", "loading"])
					]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1uqbt_113",
	results: "_results_1uqbt_114",
	field: "_field_1uqbt_120",
	sourceSummary: "_sourceSummary_1uqbt_126",
	conflict: "_conflict_1uqbt_127",
	currentScope: "_currentScope_1uqbt_142",
	entity: "_entity_1uqbt_143",
	entities: "_entities_1uqbt_144",
	entityName: "_entityName_1uqbt_164",
	message: "_message_1uqbt_169",
	conflictEntity: "_conflictEntity_1uqbt_170",
	conflictList: "_conflictList_1uqbt_177",
	conflictRow: "_conflictRow_1uqbt_183",
	skillLink: "_skillLink_1uqbt_202",
	conflictHint: "_conflictHint_1uqbt_208"
} }]]);
// src/features/settings/context/components/SkillSourceDialogHeader.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$8 = ["title"];
var SkillSourceDialogHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceDialogHeader",
	props: {
		title: {},
		sourceLine: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogHeader_default), { class: normalizeClass(_ctx.$style.header) }, {
				default: withCtx(() => [
					createVNode(unref(DialogTitle_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
						_: 1
					}),
					__props.sourceLine ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "text-light",
						class: normalizeClass(_ctx.$style.source),
						"data-test-id": "skill-source-summary"
					}, {
						default: withCtx(() => [createVNode(unref(N8nIcon_default), {
							icon: "git-branch",
							size: "small"
						}), createBaseVNode("span", {
							class: normalizeClass(_ctx.$style.sourceLabel),
							title: __props.sourceLine
						}, toDisplayString(__props.sourceLine), 11, _hoisted_1$8)]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true),
					renderSlot(_ctx.$slots, "trailing"),
					_ctx.$slots.details ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(_ctx.$style.details)
					}, [renderSlot(_ctx.$slots, "details")], 2)) : createCommentVNode("", true)
				]),
				_: 3
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	header: "_header_f1nbo_1",
	source: "_source_f1nbo_8",
	sourceLabel: "_sourceLabel_f1nbo_16",
	details: "_details_f1nbo_23"
} }]]);
// src/features/settings/context/components/SkillSourceFilesView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$7 = ["aria-busy"];
var _hoisted_2$3 = ["inert"];
var _hoisted_3$2 = ["href", "onClick"];
var _hoisted_4$2 = ["href"];
var _hoisted_5$1 = {
	key: 3,
	"data-test-id": "skill-source-finding-reason"
};
var _hoisted_6$1 = {
	key: 0,
	"data-test-id": "skill-source-skipped-scripts"
};
var _hoisted_7$1 = ["href"];
var _hoisted_8 = ["id", "aria-label"];
var _hoisted_9 = ["data-line"];
var _hoisted_10 = ["aria-hidden"];
var _hoisted_11 = ["title"];
var _hoisted_12 = ["id", "aria-label"];
/** The unchanged lines that a diff shows around each change. The viewer folds the rest. */
var DIFF_CONTEXT = 3;
/** The cell that opens a folded part of a diff. The diff viewer has no API to open one. */
var DIFF_FOLD = "td.blob-num-hunk[colspan]";
var LOADING_INDICATOR_DELAY = 200;
var SkillSourceFilesView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceFilesView",
	props: {
		skill: {},
		diffFiles: {},
		loading: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const styles = useCssModule();
		const { ruleText } = useSkillSourceReasons();
		const statusLabels = {
			added: "settings.context.skills.updates.fileAdded",
			removed: "settings.context.skills.updates.fileRemoved",
			modified: "agents.builder.skills.versions.fileModified"
		};
		const findings = computed(() => props.skill.check?.findings ?? []);
		const fileSections = useTemplateRef("fileSections");
		const fileIdPrefix = useId();
		/** Keep fast reads free of loading indicators. */
		const showLoading = ref(false);
		const loadingTimeout = useTimeoutFn(() => {
			showLoading.value = true;
		}, LOADING_INDICATOR_DELAY, { immediate: false });
		watch(() => props.loading, (loading) => {
			loadingTimeout.stop();
			showLoading.value = false;
			if (loading) loadingTimeout.start();
		}, { immediate: true });
		/** The paths of the open files. Each file starts closed. */
		const openFiles = ref([]);
		watch(() => props.skill.key, () => {
			openFiles.value = [];
		});
		function setFileOpen(path, open) {
			openFiles.value = open ? [.../* @__PURE__ */ new Set([...openFiles.value, path])] : openFiles.value.filter((openPath) => openPath !== path);
		}
		function fileId(path) {
			return `${fileIdPrefix}-${encodeURIComponent(path)}`;
		}
		/** The number of a diff row in the new file. A removed line and a folded part have none. */
		function diffLineOf(row) {
			return Number(row.children[1]?.textContent) || 0;
		}
		function rowOf(section, line) {
			return section.querySelector(`[data-line="${line}"]`) ?? Array.from(section.querySelectorAll("tr")).find((row) => diffLineOf(row) === line);
		}
		/** The folded parts of a diff: the cell that opens each one, and the lines of the new file that it hides. */
		function foldsOf(root, lineCount = Infinity) {
			const rows = Array.from(root.querySelectorAll("tr"));
			let before = 0;
			return rows.flatMap((row, index) => {
				const cell = row.querySelector(DIFF_FOLD);
				if (!cell) {
					before = diffLineOf(row) || before;
					return [];
				}
				const after = rows.slice(index + 1).map(diffLineOf).find((number) => number > 0);
				return [{
					cell,
					row,
					first: before + 1,
					last: (after ?? lineCount + 1) - 1
				}];
			});
		}
		/** Opens the folded part of a diff that holds a line. Returns false when no fold holds it. */
		function unfoldLine(section, line) {
			const fold = foldsOf(section).find(({ first, last }) => line >= first && line <= last);
			fold?.cell.click();
			return !!fold;
		}
		/** The open animation moves the content of a file, so a scroll waits for its end. */
		async function settled(section) {
			const animations = section.getAnimations?.({ subtree: true }) ?? [];
			await Promise.allSettled(animations.map(async (animation) => await animation.finished));
		}
		async function goToFile(path, line) {
			setFileOpen(path, true);
			await nextTick();
			const section = fileSections.value?.find((element) => element.id === fileId(path));
			if (!section) return;
			await settled(section);
			let row = line ? rowOf(section, line) : void 0;
			if (line && !row && unfoldLine(section, line)) {
				await nextTick();
				const file = files.value.find((candidate) => candidate.path === path);
				const diff = section.querySelector("[data-test-id=\"skill-source-file-diff\"]");
				if (file && diff) decorateDiff(diff, file);
				row = rowOf(section, line);
			}
			(row ?? section).scrollIntoView({
				block: row ? "center" : "start",
				inline: "nearest"
			});
			section.focus({ preventScroll: true });
		}
		/** The full path of a file in the source, as the user knows it from GitHub. */
		function pathInSource(path) {
			const folder = props.skill.location.replace(/^\/+|\/+$/g, "");
			return folder ? `${folder}/${path}` : path;
		}
		/** The page of a file on GitHub. The skill links to its folder (`tree`), a file uses `blob`. */
		function fileUrl(path) {
			const encoded = path.split("/").map(encodeURIComponent).join("/");
			return `${props.skill.webUrl.replace(/\/$/, "").replace("/tree/", "/blob/")}/${encoded}`;
		}
		/** The skipped files, each with why n8n leaves it out. */
		const skippedFiles = computed(() => props.skill.skippedFiles.map((path) => {
			const rule = findings.value.find(({ file, rule }) => file === path && SKIPPED_FILE_RULES.has(rule))?.rule ?? "file_skipped";
			return {
				path,
				label: rule === "file_skipped" ? pathInSource(path) : `${pathInSource(path)} · ${ruleText(rule)}`
			};
		}));
		function findingText(finding) {
			const text = ruleText(finding.rule);
			return finding.file ? i18n.baseText("settings.context.skills.connect.check.findingInFile", { interpolate: {
				finding: text,
				file: finding.location ? `${finding.file}:${finding.location.line}` : finding.file
			} }) : text;
		}
		const SEVERITY_ORDER = {
			blocked: 0,
			needs_review: 1,
			info: 2
		};
		/**
		* Splits one line at the marks of its findings. Where marks start at the same place, the most
		* severe one shows. A mark that overlaps an earlier one is dropped.
		*/
		function segmentsOf(text, marks, offset = 0) {
			const sorted = [...marks].sort((a, b) => (a.location?.start ?? 0) - (b.location?.start ?? 0) || SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
			const segments = [];
			let at = 0;
			for (const finding of sorted) {
				const start = Math.max(0, Math.min((finding.location?.start ?? 0) - offset, text.length));
				const end = Math.max(0, Math.min((finding.location?.end ?? 0) - offset, text.length));
				if (start < at || end <= start) continue;
				if (start > at) segments.push({ text: text.slice(at, start) });
				segments.push({
					text: text.slice(start, end),
					finding
				});
				at = end;
			}
			if (at < text.length || segments.length === 0) segments.push({ text: text.slice(at) });
			return segments;
		}
		function markClass(finding) {
			return styles[finding.severity === "blocked" ? "blocked" : finding.severity === "needs_review" ? "warning" : "info"];
		}
		function markFindings(element, value) {
			for (const mark of element.querySelectorAll("[data-test-id=\"skill-source-finding-mark\"]")) {
				const parent = mark.parentNode;
				mark.replaceWith(document.createTextNode(mark.textContent ?? ""));
				parent?.normalize();
			}
			if (!value.length) return;
			for (const row of element.querySelectorAll("tr")) {
				const line = diffLineOf(row);
				const marks = value.filter((finding) => finding.location?.line === line);
				const code = row.querySelector(".blob-code-inner");
				if (!marks.length || !code) continue;
				const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
				const nodes = [];
				while (walker.nextNode()) if (walker.currentNode instanceof Text) nodes.push(walker.currentNode);
				let offset = 0;
				for (const node of nodes) {
					const fragment = document.createDocumentFragment();
					for (const segment of segmentsOf(node.data, marks, offset)) if (segment.finding) {
						const mark = document.createElement("mark");
						mark.className = markClass(segment.finding);
						mark.title = ruleText(segment.finding.rule);
						mark.dataset.testId = "skill-source-finding-mark";
						mark.textContent = segment.text;
						fragment.append(mark);
					} else fragment.append(document.createTextNode(segment.text));
					offset += node.length;
					node.replaceWith(fragment);
				}
			}
		}
		function decorateDiff(diff, file) {
			markFindings(diff, file.marks);
			const lineCount = file.after.replace(/\n$/, "").split("\n").length;
			for (const { row, first, last } of foldsOf(diff, lineCount)) {
				const count = last - first + 1;
				const label = i18n.baseText("settings.context.skills.connect.review.unchangedLines", {
					interpolate: { count },
					adjustToNumber: count
				});
				const attributes = {
					"data-label": label,
					"aria-label": label,
					role: "button",
					tabindex: "0"
				};
				for (const [name, value] of Object.entries(attributes)) row.lastElementChild?.setAttribute(name, value);
			}
		}
		const vDiffDecor = (element, { value }) => decorateDiff(element, value);
		/**
		* Opens a folded part from a click or a key on its row. Only the first cell of the viewer listens
		* for a click. The viewer shows the lines without an update of this component, so the new rows
		* get their marks and labels here.
		*/
		async function onFoldAction(event, file) {
			const { currentTarget: diff, target } = event;
			const cell = target instanceof Element ? target.closest("tr")?.querySelector(DIFF_FOLD) : null;
			if (!(diff instanceof HTMLElement) || !(target instanceof Node) || !cell) return;
			if (event instanceof KeyboardEvent) event.preventDefault();
			if (!cell.contains(target) || event instanceof KeyboardEvent) cell.click();
			await nextTick();
			decorateDiff(diff, file);
		}
		const reviewFiles = computed(() => props.diffFiles ?? props.skill.previewFiles.map((file) => ({
			path: file.path,
			before: file.text,
			after: file.text,
			beforeIsBinary: file.isBinary ? true : void 0,
			afterIsBinary: file.isBinary ? true : void 0
		})));
		const files = computed(() => reviewFiles.value.map((file) => {
			const marks = findings.value.filter((finding) => finding.file === file.path && finding.location);
			const lines = props.diffFiles || file.afterIsBinary ? [] : file.after.split("\n").map((text, index) => ({
				number: index + 1,
				segments: segmentsOf(text, marks.filter((finding) => finding.location?.line === index + 1))
			}));
			const { added, removed } = props.diffFiles && file.before !== file.after ? diffText(file.before, file.after) : {
				added: 0,
				removed: 0
			};
			return {
				...file,
				change: {
					added,
					removed
				},
				hasBinary: file.beforeIsBinary || file.afterIsBinary,
				hasText: file.status !== "added" && !file.beforeIsBinary || file.status !== "removed" && !file.afterIsBinary,
				marks,
				lines
			};
		}));
		const isSkippedScript = (finding) => finding.rule === "file_skipped" && finding.severity !== "info";
		/** The skipped section lists each left-out script, so the notice has one line for all of them. */
		const reviewFindings = computed(() => findings.value.filter((finding) => finding.severity !== "info" && !isSkippedScript(finding)));
		const skippedScriptCount = computed(() => findings.value.filter(isSkippedScript).length);
		const issueCount = computed(() => reviewFindings.value.length + (skippedScriptCount.value ? 1 : 0));
		const skippedSection = useTemplateRef("skippedSection");
		function goToSkipped() {
			skippedSection.value?.scrollIntoView({
				block: "start",
				inline: "nearest"
			});
			skippedSection.value?.focus({ preventScroll: true });
		}
		const LIMIT_KEYS = {
			name: "settings.context.skills.connect.check.limit.name",
			description: "settings.context.skills.connect.check.limit.description",
			instructions: "settings.context.skills.connect.check.limit.instructions",
			frontmatter: "settings.context.skills.connect.check.limit.frontmatter",
			referenceCount: "settings.context.skills.connect.check.limit.referenceCount",
			referencePath: "settings.context.skills.connect.check.limit.referencePath",
			referenceContent: "settings.context.skills.connect.check.limit.referenceContent",
			referencesTotal: "settings.context.skills.connect.check.limit.referencesTotal"
		};
		/** Why a finding blocks the skill, in more words than the name of its rule. */
		function blockedReason(finding) {
			if (finding.severity !== "blocked") return "";
			if (finding.limit) return i18n.baseText(LIMIT_KEYS[finding.limit.field], { interpolate: {
				max: finding.limit.max,
				current: finding.limit.current
			} });
			return finding.rule === "invalid_skill" ? finding.detail : "";
		}
		function hasPreview(finding) {
			return reviewFiles.value.some((file) => file.path === finding.file && (!finding.location || finding.location.line <= file.after.split("\n").length));
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.pane),
				"aria-busy": __props.loading || void 0,
				"data-test-id": "skill-source-preview"
			}, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.content),
				inert: __props.loading || void 0,
				"data-test-id": "skill-source-file-content"
			}, [
				issueCount.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
					key: 0,
					theme: __props.skill.check?.verdict === "blocked" ? "danger" : "warning",
					"data-test-id": "skill-source-findings"
				}, {
					default: withCtx(() => [createVNode(unref(N8nText_default), {
						size: "small",
						bold: ""
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.review.issues", {
							interpolate: { count: issueCount.value },
							adjustToNumber: issueCount.value
						})), 1)]),
						_: 1
					}), createBaseVNode("ul", { class: normalizeClass(_ctx.$style.findings) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(reviewFindings.value, (finding, index) => {
						return openBlock(), createElementBlock("li", {
							key: index,
							"data-test-id": "skill-source-finding"
						}, [finding.file && hasPreview(finding) ? (openBlock(), createElementBlock("a", {
							key: 0,
							href: `#${encodeURIComponent(fileId(finding.file))}`,
							class: normalizeClass(_ctx.$style.findingLink),
							onClick: withModifiers(($event) => goToFile(finding.file, finding.location?.line), ["prevent"])
						}, toDisplayString(findingText(finding)), 11, _hoisted_3$2)) : finding.file ? (openBlock(), createElementBlock("a", {
							key: 1,
							href: fileUrl(finding.file),
							class: normalizeClass(_ctx.$style.findingLink),
							target: "_blank",
							rel: "noopener noreferrer"
						}, toDisplayString(findingText(finding)) + " · " + toDisplayString(unref(i18n).baseText("settings.context.skills.synced.openInGithub")), 11, _hoisted_4$2)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createTextVNode(toDisplayString(findingText(finding)), 1)], 64)), blockedReason(finding) ? (openBlock(), createElementBlock("div", _hoisted_5$1, toDisplayString(blockedReason(finding)), 1)) : createCommentVNode("", true)]);
					}), 128)), skippedScriptCount.value ? (openBlock(), createElementBlock("li", _hoisted_6$1, [createBaseVNode("a", {
						href: `#${encodeURIComponent(fileId("skipped"))}`,
						class: normalizeClass(_ctx.$style.findingLink),
						onClick: withModifiers(goToSkipped, ["prevent"])
					}, toDisplayString(unref(i18n).baseText("settings.context.skills.connect.review.skippedScripts", {
						interpolate: { count: skippedScriptCount.value },
						adjustToNumber: skippedScriptCount.value
					})), 11, _hoisted_7$1)])) : createCommentVNode("", true)], 2)]),
					_: 1
				}, 8, ["theme"])) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(files.value, (file) => {
					return openBlock(), createElementBlock("section", {
						id: fileId(file.path),
						key: file.path,
						ref_for: true,
						ref_key: "fileSections",
						ref: fileSections,
						class: normalizeClass(_ctx.$style.file),
						"aria-label": file.path,
						tabindex: "-1",
						"data-test-id": "skill-source-file"
					}, [createVNode(unref(CollapsibleRoot_default), {
						open: openFiles.value.includes(file.path),
						"unmount-on-hide": false,
						"onUpdate:open": ($event) => setFileOpen(file.path, $event)
					}, {
						default: withCtx(() => [createBaseVNode("header", { class: normalizeClass([_ctx.$style.fileHeader, openFiles.value.includes(file.path) && _ctx.$style.fileHeaderOpen]) }, [
							createVNode(unref(CollapsibleTrigger_default), { "as-child": "" }, {
								default: withCtx(() => [createBaseVNode("button", {
									type: "button",
									class: normalizeClass(_ctx.$style.fileToggle),
									"data-test-id": "skill-source-file-toggle"
								}, [
									createVNode(unref(N8nIcon_default), {
										icon: openFiles.value.includes(file.path) ? "chevron-down" : "chevron-right",
										size: "small",
										color: "text-light"
									}, null, 8, ["icon"]),
									createVNode(unref(N8nIcon_default), {
										icon: "file-text",
										size: "small",
										color: "text-light"
									}),
									createVNode(unref(N8nText_default), {
										size: "small",
										class: normalizeClass(_ctx.$style.path),
										"data-test-id": "skill-source-file-path"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(file.path), 1)]),
										_: 2
									}, 1032, ["class"])
								], 2)]),
								_: 2
							}, 1024),
							file.status ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								size: "small",
								"data-test-id": "skill-source-file-status"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(statusLabels[file.status])), 1)]),
								_: 2
							}, 1024)) : createCommentVNode("", true),
							createVNode(SkillDiffCount_default, {
								class: normalizeClass(_ctx.$style.counts),
								count: file.change,
								"hide-zero": !!file.status,
								title: unref(i18n).baseText("settings.context.skills.updates.lines", { interpolate: file.change }),
								"data-test-id": "skill-source-file-changes"
							}, null, 8, [
								"class",
								"count",
								"hide-zero",
								"title"
							]),
							__props.skill.webUrl && file.status !== "removed" ? (openBlock(), createBlock(unref(N8nTooltip_default), {
								key: 1,
								"as-child": "",
								content: unref(i18n).baseText("settings.context.skills.synced.openInGithub"),
								placement: "top"
							}, {
								default: withCtx(() => [createVNode(unref(N8nIconButton_default), {
									icon: "external-link",
									variant: "ghost",
									size: "small",
									href: fileUrl(file.path),
									target: "_blank",
									"aria-label": unref(i18n).baseText("settings.context.skills.synced.openInGithub"),
									"data-test-id": "skill-source-file-link"
								}, null, 8, ["href", "aria-label"])]),
								_: 2
							}, 1032, ["content"])) : createCommentVNode("", true)
						], 2), createVNode(unref(AnimatedCollapsibleContent_default), null, {
							default: withCtx(() => [
								file.hasBinary ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									size: "small",
									class: normalizeClass(_ctx.$style.binary)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(file.hasText ? "agents.builder.skills.versions.binarySide" : "agents.builder.skills.files.binary")), 1)]),
									_: 2
								}, 1032, ["class"])) : createCommentVNode("", true),
								!__props.diffFiles && file.lines.length ? (openBlock(), createElementBlock("pre", {
									key: 1,
									class: normalizeClass(_ctx.$style.text)
								}, [createBaseVNode("code", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(file.lines, (line) => {
									return openBlock(), createElementBlock("span", {
										key: line.number,
										"data-line": line.number,
										class: normalizeClass(_ctx.$style.line)
									}, [createBaseVNode("span", {
										class: normalizeClass(_ctx.$style.number),
										"aria-hidden": !__props.diffFiles
									}, toDisplayString(line.number), 11, _hoisted_10), createBaseVNode("span", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(line.segments, (segment, index) => {
										return openBlock(), createElementBlock(Fragment, { key: index }, [segment.finding ? (openBlock(), createElementBlock("mark", {
											key: 0,
											class: normalizeClass(markClass(segment.finding)),
											title: unref(ruleText)(segment.finding.rule),
											"data-test-id": "skill-source-finding-mark"
										}, toDisplayString(segment.text), 11, _hoisted_11)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(segment.text), 1)], 64))], 64);
									}), 128))])], 10, _hoisted_9);
								}), 128))])], 2)) : createCommentVNode("", true),
								__props.diffFiles && file.hasText ? withDirectives((openBlock(), createBlock(NodeDiff_default, {
									key: 2,
									class: normalizeClass(_ctx.$style.diff),
									"old-string": file.before,
									"new-string": file.after,
									language: "plaintext",
									context: DIFF_CONTEXT,
									"data-test-id": "skill-source-file-diff",
									onClick: ($event) => onFoldAction($event, file),
									onKeydown: withKeys(($event) => onFoldAction($event, file), ["enter", "space"])
								}, null, 8, [
									"class",
									"old-string",
									"new-string",
									"onClick",
									"onKeydown"
								])), [[vDiffDecor, file]]) : createCommentVNode("", true)
							]),
							_: 2
						}, 1024)]),
						_: 2
					}, 1032, ["open", "onUpdate:open"])], 10, _hoisted_8);
				}), 128)),
				__props.skill.previewTruncated ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: "text-light",
					"data-test-id": "skill-source-preview-truncated"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.review.truncated")), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				skippedFiles.value.length > 0 ? (openBlock(), createElementBlock("section", {
					key: 2,
					id: fileId("skipped"),
					ref_key: "skippedSection",
					ref: skippedSection,
					class: normalizeClass(_ctx.$style.skipped),
					"aria-label": unref(i18n).baseText("settings.context.skills.connect.review.skippedFiles"),
					tabindex: "-1"
				}, [createVNode(unref(N8nText_default), {
					size: "small",
					bold: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.review.skippedFiles")), 1)]),
					_: 1
				}), createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(skippedFiles.value, (file) => {
					return openBlock(), createElementBlock("li", {
						key: file.path,
						class: normalizeClass(_ctx.$style.skippedFile),
						"data-test-id": "skill-source-skipped-file"
					}, [createVNode(unref(N8nLink_default), {
						href: fileUrl(file.path),
						"new-window": "",
						theme: "text",
						size: "small"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(file.label), 1)]),
						_: 2
					}, 1032, ["href"])], 2);
				}), 128))])], 10, _hoisted_12)) : createCommentVNode("", true),
				renderSlot(_ctx.$slots, "footer")
			], 10, _hoisted_2$3), showLoading.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.loading),
				"data-test-id": "skill-source-detail-loading"
			}, [createVNode(unref(N8nSpinner_default), {
				type: "brand",
				size: "xxlarge"
			})], 2)) : createCommentVNode("", true)], 10, _hoisted_1$7);
		};
	}
}), [["__cssModules", { "$style": {
	pane: "_pane_1w2uo_2",
	loading: "_loading_1w2uo_10",
	content: "_content_1w2uo_19",
	findings: "_findings_1w2uo_29",
	skipped: "_skipped_1w2uo_30",
	findingLink: "_findingLink_1w2uo_37",
	skippedFile: "_skippedFile_1w2uo_47",
	file: "_file_1w2uo_53",
	diff: "_diff_1w2uo_60",
	warning: "_warning_1w2uo_124",
	fileHeader: "_fileHeader_1w2uo_136",
	fileHeaderOpen: "_fileHeaderOpen_1w2uo_143",
	counts: "_counts_1w2uo_148",
	fileToggle: "_fileToggle_1w2uo_152",
	path: "_path_1w2uo_169",
	binary: "_binary_1w2uo_176",
	text: "_text_1w2uo_181",
	line: "_line_1w2uo_192",
	number: "_number_1w2uo_201",
	blocked: "_blocked_1w2uo_222",
	info: "_info_1w2uo_227"
} }]]);
// src/features/settings/context/components/SkillSourceReview.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$6 = ["aria-busy"];
var _hoisted_2$2 = ["data-folder"];
var _hoisted_3$1 = ["aria-expanded", "onClick"];
var _hoisted_4$1 = { key: 0 };
var SkillSourceReview_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceReview",
	props: /*@__PURE__*/ mergeModels({
		discovery: {},
		disabled: { type: Boolean },
		unscanned: { type: Boolean },
		loading: { type: Boolean },
		disabledSkillKeys: {},
		scopeLabel: {},
		projectId: {}
	}, {
		"selected": { required: true },
		"selectedModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["preview"], ["update:selected"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		/** The keys of the ticked skills. */
		const selected = useModel(__props, "selected");
		const i18n = useI18n();
		const projectsStore = useProjectsStore();
		const { reasonText, findingsText, linkedDomainsText } = useSkillSourceReasons();
		const TABS = [
			"warning",
			"passed",
			"blocked"
		];
		const TAB_LABELS = {
			warning: "settings.context.skills.connect.tab.warning",
			passed: "settings.context.skills.connect.tab.passed",
			blocked: "settings.context.skills.connect.tab.blocked"
		};
		/** A skill that the user cannot tick is in Blocked, whatever the reason. */
		function tabOf(skill) {
			if (!canSelectSkill(skill)) return "blocked";
			return skill.check?.verdict === "needs_review" ? "warning" : "passed";
		}
		const skillsByTab = computed(() => {
			const tabs = {
				warning: [],
				passed: [],
				blocked: []
			};
			for (const skill of props.discovery.skills) tabs[tabOf(skill)].push(skill);
			return tabs;
		});
		const tabOptions = computed(() => TABS.map((tab) => ({
			value: tab,
			label: i18n.baseText(TAB_LABELS[tab], { interpolate: { count: skillsByTab.value[tab].length } }),
			disabled: props.loading
		})));
		const review = useTemplateRef("review");
		__expose({ focus: () => review.value?.focus() });
		const activeTab = ref("warning");
		const search = ref("");
		const searchOpen = ref(false);
		const searchInput = useTemplateRef("searchInput");
		const searchToggle = useTemplateRef("searchToggle");
		const { focused: searchToggleFocused } = useFocus(searchToggle);
		/** The skill that the right pane shows. */
		const previewKey = ref(null);
		/** The folders that the user closed. A folder is open until then. */
		const collapsedFolders = ref([]);
		/**
		* The listbox moves the focus to its selected row when the value changes from outside. Each
		* tab gets a new listbox, so a change of tab leaves the focus on the tab.
		*/
		const listKey = ref(0);
		async function toggleSearch() {
			searchOpen.value = !searchOpen.value;
			search.value = "";
			await nextTick();
			if (searchOpen.value) searchInput.value?.focus();
			else searchToggleFocused.value = true;
		}
		/** A new tab shows its first skill, so the right pane is never empty when a tab has skills. */
		function selectTab(tab) {
			activeTab.value = tab;
			previewKey.value = visibleSkills.value[0]?.key ?? null;
			listKey.value += 1;
		}
		function onPreview(key) {
			if (key) previewKey.value = key;
		}
		function toggleFolder(folder) {
			collapsedFolders.value = collapsedFolders.value.includes(folder) ? collapsedFolders.value.filter((closed) => closed !== folder) : [...collapsedFolders.value, folder];
		}
		/** Only Tab leaves the header of a folder, so its keys do not move or select a row. */
		function stopListKeys(event) {
			if (event.key !== "Tab") event.stopPropagation();
		}
		function matches(skill, term) {
			return [
				skill.name,
				skill.description,
				skill.location
			].some((text) => text?.toLowerCase().includes(term));
		}
		const visibleSkills = computed(() => {
			const term = search.value.trim().toLowerCase();
			const skills = props.unscanned ? props.discovery.skills : skillsByTab.value[activeTab.value];
			return term ? skills.filter((skill) => matches(skill, term)) : skills;
		});
		/**
		* A folder with one skill shows that skill as a plain row. A header and an indent say nothing
		* more than the row does.
		*/
		const groups = computed(() => groupByFolder(visibleSkills.value).map((group) => ({
			...group,
			hasHeader: group.skills.length > 1,
			open: !collapsedFolders.value.includes(group.folder)
		})));
		watch(search, (term) => {
			if (term.trim()) collapsedFolders.value = [];
		});
		watch(() => props.discovery, () => {
			search.value = "";
			searchOpen.value = false;
			collapsedFolders.value = [];
			selectTab(TABS.find((tab) => skillsByTab.value[tab].length > 0) ?? "warning");
		}, { immediate: true });
		watch(previewKey, (key) => emit("preview", key), { immediate: true });
		const previewSkill = computed(() => props.discovery.skills.find((skill) => skill.key === previewKey.value) ?? null);
		function canSelectSkill(skill) {
			return isSelectableSkill(skill) && !props.disabledSkillKeys?.includes(skill.key);
		}
		/** The state of a checkbox that ticks every selectable skill of a list. */
		function stateOf(skills) {
			const keys = skills.filter(canSelectSkill).map((skill) => skill.key);
			const picked = keys.filter((key) => selected.value.includes(key)).length;
			return {
				keys,
				checked: keys.length > 0 && picked === keys.length,
				indeterminate: picked > 0 && picked < keys.length
			};
		}
		const selectAll = computed(() => stateOf(visibleSkills.value));
		/** Ticks every skill of the list, or none when all are ticked already. */
		function toggleAll(skills) {
			const { keys, checked } = stateOf(skills);
			selected.value = checked ? selected.value.filter((key) => !keys.includes(key)) : [.../* @__PURE__ */ new Set([...selected.value, ...keys])];
		}
		function toggle(key, checked) {
			selected.value = checked ? [...selected.value, key] : selected.value.filter((selectedKey) => selectedKey !== key);
		}
		/** A skill that n8n cannot read has no name, so the row names its folder. */
		function titleOf(skill) {
			return skill.name ?? skill.location.split("/").filter(Boolean).pop() ?? skill.location;
		}
		/** The name of a personal project holds the email of its owner, so the reason does not show it. */
		const takenScopeLabel = computed(() => props.projectId && props.projectId === projectsStore.personalProject?.id ? i18n.baseText("settings.context.skills.connect.credential.created.personal") : props.scopeLabel);
		/**
		* Why a skill cannot be ticked, in translated text. The check names the cause of a SKILL.md
		* that n8n cannot read, so its findings come before the read error.
		*/
		function blockedReason(skill) {
			if (skill.nameTaken) return i18n.baseText("settings.context.skills.connect.nameTaken.reason", { interpolate: {
				name: titleOf(skill),
				scope: takenScopeLabel.value
			} });
			if (skill.error?.reason === "name_clash") return i18n.baseText("settings.context.skills.updates.agentNameClash", { interpolate: { name: titleOf(skill) } });
			const findings = skill.check ? findingsText(skill.check.findings) : "";
			if (findings) return findings;
			if (props.disabledSkillKeys?.includes(skill.key)) return i18n.baseText("settings.context.skills.updates.importNotAllowed");
			return skill.error ? reasonText(skill.error.reason) : "";
		}
		const warningsByKey = computed(() => Object.fromEntries(props.discovery.skills.map((skill) => [skill.key, skill.check?.findings.filter((finding) => finding.severity === "needs_review") ?? []])));
		function warningLabel(key) {
			const count = warningsByKey.value[key].length;
			return i18n.baseText("settings.context.skills.connect.review.warnings", {
				interpolate: { count },
				adjustToNumber: count
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "review",
				ref: review,
				class: normalizeClass(_ctx.$style.review),
				"aria-busy": __props.loading || void 0,
				"data-test-id": "skill-source-review"
			}, [!__props.unscanned ? (openBlock(), createBlock(unref(Tabs_default), {
				key: 0,
				class: normalizeClass(_ctx.$style.tabs),
				"model-value": activeTab.value,
				options: tabOptions.value,
				"data-test-id": "skill-source-tabs",
				"onUpdate:modelValue": selectTab
			}, null, 8, [
				"class",
				"model-value",
				"options"
			])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.panes) }, [createVNode(unref(Sidebar_default), {
				class: normalizeClass(_ctx.$style.sidebar),
				width: 320,
				"min-width": 240,
				"max-width": 560,
				"width-storage-id": "n8n-skills-review-sidebar-width",
				label: unref(i18n).baseText("settings.context.skills.title")
			}, {
				header: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.listHeader) }, [
					createVNode(unref(Checkbox_default), {
						"model-value": selectAll.value.checked,
						indeterminate: selectAll.value.indeterminate,
						disabled: __props.loading || __props.disabled || selectAll.value.keys.length === 0,
						label: searchOpen.value ? void 0 : unref(i18n).baseText("settings.context.skills.title"),
						"aria-label": unref(i18n).baseText("settings.context.skills.connect.review.selectAll"),
						"data-test-id": "skill-source-select-all",
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => toggleAll(visibleSkills.value))
					}, null, 8, [
						"model-value",
						"indeterminate",
						"disabled",
						"label",
						"aria-label"
					]),
					searchOpen.value ? (openBlock(), createBlock(unref(Input_default), {
						key: 0,
						ref_key: "searchInput",
						ref: searchInput,
						modelValue: search.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => search.value = $event),
						size: "small",
						class: normalizeClass(_ctx.$style.search),
						placeholder: unref(i18n).baseText("settings.context.skills.connect.review.search"),
						"aria-label": unref(i18n).baseText("settings.context.skills.connect.review.search"),
						"data-test-id": "skill-source-search",
						onKeydown: withKeys(withModifiers(toggleSearch, ["stop", "prevent"]), ["esc"])
					}, null, 8, [
						"modelValue",
						"class",
						"placeholder",
						"aria-label",
						"onKeydown"
					])) : createCommentVNode("", true),
					createVNode(unref(N8nTooltip_default), {
						"as-child": "",
						placement: "bottom",
						enterable: false,
						content: unref(i18n).baseText(searchOpen.value ? "generic.close" : "settings.context.skills.connect.review.search")
					}, {
						default: withCtx(() => [createVNode(unref(N8nButton_default), {
							ref_key: "searchToggle",
							ref: searchToggle,
							variant: "ghost",
							size: "small",
							"icon-only": "",
							icon: searchOpen.value ? "x" : "search",
							"aria-label": unref(i18n).baseText(searchOpen.value ? "generic.close" : "settings.context.skills.connect.review.search"),
							"aria-expanded": searchOpen.value,
							disabled: __props.loading,
							"data-test-id": "skill-source-search-toggle",
							onClick: toggleSearch
						}, null, 8, [
							"icon",
							"aria-label",
							"aria-expanded",
							"disabled"
						])]),
						_: 1
					}, 8, ["content"])
				], 2)]),
				default: withCtx(() => [__props.loading ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.listLoading),
					"data-test-id": "skill-source-list-loading"
				}, [createVNode(unref(Loading_default), {
					rows: 6,
					"shrink-last": false
				})], 2)) : (openBlock(), createBlock(unref(Listbox_default), {
					key: listKey.value,
					"model-value": previewKey.value ?? void 0,
					label: unref(i18n).baseText("settings.context.skills.title"),
					"data-test-id": "skill-source-skills",
					"onUpdate:modelValue": onPreview
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
						return openBlock(), createElementBlock("div", {
							key: group.folder,
							class: normalizeClass(_ctx.$style.group),
							"data-folder": group.folder,
							"data-test-id": "skill-source-group"
						}, [group.hasHeader ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(_ctx.$style.groupHeader),
							onKeydown: stopListKeys
						}, [createVNode(unref(Checkbox_default), {
							"model-value": stateOf(group.skills).checked,
							indeterminate: stateOf(group.skills).indeterminate,
							disabled: __props.disabled || stateOf(group.skills).keys.length === 0,
							"aria-label": group.folder,
							"data-test-id": "skill-source-group-checkbox",
							"onUpdate:modelValue": ($event) => toggleAll(group.skills)
						}, null, 8, [
							"model-value",
							"indeterminate",
							"disabled",
							"aria-label",
							"onUpdate:modelValue"
						]), createBaseVNode("button", {
							type: "button",
							class: normalizeClass(_ctx.$style.groupToggle),
							"aria-expanded": group.open,
							"data-test-id": "skill-source-group-toggle",
							onClick: ($event) => toggleFolder(group.folder)
						}, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light",
							bold: "",
							class: normalizeClass(_ctx.$style.folder)
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(group.folder), 1)]),
							_: 2
						}, 1032, ["class"]), createVNode(unref(N8nIcon_default), {
							icon: group.open ? "chevron-down" : "chevron-right",
							size: "xsmall",
							color: "text-light"
						}, null, 8, ["icon"])], 10, _hoisted_3$1)], 34)) : createCommentVNode("", true), !group.hasHeader || group.open ? (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass([_ctx.$style.groupSkills, group.hasHeader && _ctx.$style.nested])
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(group.skills, (item) => {
							return openBlock(), createBlock(unref(ListboxItem_default), {
								key: item.key,
								value: item.key,
								"data-skill-key": item.key,
								"data-test-id": "skill-source-skill"
							}, createSlots({
								leading: withCtx(() => [createVNode(unref(Checkbox_default), {
									"model-value": canSelectSkill(item) && selected.value.includes(item.key),
									disabled: __props.disabled || !canSelectSkill(item),
									"aria-label": titleOf(item),
									"data-test-id": "skill-source-skill-checkbox",
									"onUpdate:modelValue": ($event) => toggle(item.key, $event),
									onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"])),
									onKeydown: [_cache[3] || (_cache[3] = withKeys(withModifiers(() => {}, ["stop"]), ["enter"])), _cache[4] || (_cache[4] = withKeys(withModifiers(() => {}, ["stop"]), ["space"]))]
								}, null, 8, [
									"model-value",
									"disabled",
									"aria-label",
									"onUpdate:modelValue"
								])]),
								default: withCtx(() => [createVNode(unref(N8nText_default), {
									bold: "",
									size: "small"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(titleOf(item)), 1)]),
									_: 2
								}, 1024), activeTab.value === "blocked" ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 0,
									size: "small",
									color: "danger",
									class: normalizeClass(_ctx.$style.reason),
									"data-test-id": "skill-source-skill-reason"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(blockedReason(item)), 1)]),
									_: 2
								}, 1032, ["class"])) : activeTab.value === "passed" && unref(linkedDomainsText)(item.check?.findings ?? []) ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 1,
									size: "small",
									color: "text-light",
									class: normalizeClass(_ctx.$style.reason),
									"data-test-id": "skill-source-skill-findings"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(linkedDomainsText)(item.check?.findings ?? [])), 1)]),
									_: 2
								}, 1032, ["class"])) : createCommentVNode("", true)]),
								_: 2
							}, [_ctx.$slots["row-trailing"] || activeTab.value === "warning" && warningsByKey.value[item.key].length ? {
								name: "trailing",
								fn: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.rowTrailing) }, [renderSlot(_ctx.$slots, "row-trailing", { skill: item }), activeTab.value === "warning" && warningsByKey.value[item.key].length ? (openBlock(), createBlock(unref(N8nTooltip_default), {
									key: 0,
									"as-child": "",
									placement: "right"
								}, {
									content: withCtx(() => [createBaseVNode("div", null, [
										createTextVNode(toDisplayString(warningLabel(item.key)) + " ", 1),
										createBaseVNode("ul", { class: normalizeClass(_ctx.$style.warningList) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(warningsByKey.value[item.key], (finding, index) => {
											return openBlock(), createElementBlock("li", { key: index }, toDisplayString(unref(findingsText)([finding])), 1);
										}), 128))], 2),
										createTextVNode(" " + toDisplayString(unref(linkedDomainsText)(item.check?.findings ?? [])), 1)
									])]),
									default: withCtx(() => [createVNode(unref(N8nButton_default), {
										variant: "ghost",
										size: "xsmall",
										class: normalizeClass(_ctx.$style.warning),
										"aria-label": warningLabel(item.key),
										"data-test-id": "skill-source-skill-warnings",
										onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"])),
										onKeydown: [_cache[6] || (_cache[6] = withKeys(withModifiers(() => {}, ["stop"]), ["enter"])), _cache[7] || (_cache[7] = withKeys(withModifiers(() => {}, ["stop"]), ["space"]))]
									}, {
										default: withCtx(() => [warningsByKey.value[item.key].length > 1 ? (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(warningsByKey.value[item.key].length), 1)) : createCommentVNode("", true), createVNode(unref(N8nIcon_default), {
											icon: "triangle-alert",
											size: "small"
										})]),
										_: 2
									}, 1032, ["class", "aria-label"])]),
									_: 2
								}, 1024)) : createCommentVNode("", true)], 2)]),
								key: "0"
							} : void 0]), 1032, ["value", "data-skill-key"]);
						}), 128))], 2)) : createCommentVNode("", true)], 10, _hoisted_2$2);
					}), 128))]),
					_: 3
				}, 8, ["model-value", "label"])), !__props.loading && (visibleSkills.value.length === 0 || __props.discovery.truncated || __props.discovery.tooDeep) ? (openBlock(), createElementBlock("div", {
					key: 2,
					class: normalizeClass(_ctx.$style.notices)
				}, [
					visibleSkills.value.length === 0 ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "small",
						color: "text-light"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(search.value ? unref(i18n).baseText("settings.context.skills.connect.review.noMatch") : unref(i18n).baseText("settings.context.skills.connect.review.empty")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					__props.discovery.truncated ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "small",
						color: "text-light",
						"data-test-id": "skill-source-truncated"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(reasonText)("too_many_skills")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					__props.discovery.tooDeep ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 2,
						size: "small",
						color: "text-light",
						"data-test-id": "skill-source-too-deep"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(reasonText)("too_deep")), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)) : createCommentVNode("", true)]),
				_: 3
			}, 8, ["class", "label"]), createBaseVNode("div", { class: normalizeClass(_ctx.$style.preview) }, [__props.loading ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.previewLoading),
				"data-test-id": "skill-source-preview-loading"
			}, [createVNode(unref(Loading_default), { rows: 8 })], 2)) : previewSkill.value ? renderSlot(_ctx.$slots, "preview", { skill: previewSkill.value }, () => [(openBlock(), createBlock(SkillSourceFilesView_default, {
				key: previewSkill.value.key,
				skill: previewSkill.value
			}, null, 8, ["skill"]))], void 0, 1) : createCommentVNode("", true)], 2)], 2)], 10, _hoisted_1$6);
		};
	}
}), [["__cssModules", { "$style": {
	review: "_review_1hatw_2",
	tabs: "_tabs_1hatw_10",
	panes: "_panes_1hatw_17",
	sidebar: "_sidebar_1hatw_25",
	preview: "_preview_1hatw_30",
	listLoading: "_listLoading_1hatw_38",
	previewLoading: "_previewLoading_1hatw_42",
	listHeader: "_listHeader_1hatw_48",
	search: "_search_1hatw_58",
	group: "_group_1hatw_63",
	groupSkills: "_groupSkills_1hatw_64",
	groupHeader: "_groupHeader_1hatw_70",
	groupToggle: "_groupToggle_1hatw_78",
	folder: "_folder_1hatw_95",
	nested: "_nested_1hatw_101",
	reason: "_reason_1hatw_107",
	notices: "_notices_1hatw_112",
	rowTrailing: "_rowTrailing_1hatw_119",
	warning: "_warning_1hatw_125",
	warningList: "_warningList_1hatw_134"
} }]]);
// src/features/settings/context/components/SkillSourceUpdatesDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SkillSourceUpdatesDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceUpdatesDialog",
	props: {
		source: {},
		mode: {}
	},
	emits: ["close", "changed"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const isImport = computed(() => props.mode === "new");
		const emit = __emit;
		const i18n = useI18n();
		const store = useSkillsStore();
		const sourceControlStore = useSourceControlStore();
		const isProtectedInstance = computed(() => sourceControlStore.preferences.branchReadOnly);
		const { showMessage } = useToast();
		const { reasonText } = useSkillSourceReasons();
		const updates = ref([]);
		const selected = ref([]);
		const reviewed = ref(false);
		const loading = ref(true);
		const saving = ref(false);
		const hiding = ref(false);
		const error = ref("");
		const previewKey = ref(null);
		const detail = ref(null);
		/** Keep the last preview on screen until the next one is ready. */
		const previewedSkill = ref(null);
		const detailLoading = ref(false);
		const detailError = ref("");
		const commit = ref(null);
		let previewRequest = 0;
		let listRequest = 0;
		let loaded = false;
		let closed = false;
		const EMPTY_DISCOVERY = {
			skills: [],
			truncated: false
		};
		const acceptable = (update) => !isProtectedInstance.value && update.check.verdict !== "blocked" && !update.nameClash && (!update.newSkill || props.source.canImport);
		const disabledImportKeys = computed(() => props.source.canImport ? [] : updates.value.filter((update) => update.newSkill).map(({ skillId }) => skillId));
		/** The import button names the scope, as in the import of a new source. */
		const importLabel = computed(() => i18n.baseText(props.source.projectId ? "settings.context.skills.connect.importProject" : "settings.context.skills.connect.importGlobal", {
			interpolate: {
				count: selectedUpdates.value.length,
				project: scopeLabel.value
			},
			adjustToNumber: selectedUpdates.value.length
		}));
		const selectedUpdates = computed(() => updates.value.filter((update) => selected.value.includes(update.skillId) && acceptable(update)));
		const selectedNew = computed(() => selectedUpdates.value.filter((update) => update.newSkill));
		const needsReview = computed(() => selectedUpdates.value.some((update) => update.check.verdict === "needs_review"));
		const focused = computed(() => updates.value.find((update) => update.skillId === previewKey.value));
		const byId = computed(() => new Map(updates.value.map((update) => [update.skillId, update])));
		const discovery = computed(() => ({
			skills: updates.value.map((update) => ({
				key: update.skillId,
				name: update.name,
				description: update.newSkill?.description ?? null,
				location: update.location,
				webUrl: update.webUrl,
				check: update.check,
				skippedFiles: update.check.findings.flatMap((finding) => SKIPPED_FILE_RULES.has(finding.rule) && finding.file ? [finding.file] : []),
				previewFiles: update.newSkill?.previewFiles ?? [],
				previewTruncated: update.newSkill?.previewTruncated ?? false,
				nameTaken: update.nameClash?.where === "scope",
				error: update.nameClash?.where === "agent" ? {
					reason: "name_clash",
					message: ""
				} : null
			})),
			truncated: false
		}));
		const scopeLabel = computed(() => props.source.projectName ?? i18n.baseText("settings.context.skills.scope.instance"));
		const commitDate = computed(() => {
			if (!commit.value?.date) return "";
			const date = new Date(commit.value.date);
			return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(i18n.locale, {
				dateStyle: "medium",
				timeStyle: "short"
			});
		});
		const commitTitle = computed(() => commit.value?.message?.split("\n")[0] || commit.value?.revision.slice(0, 12));
		const sourceLine = computed(() => [props.source.label, props.source.ref].filter(Boolean).join(" · "));
		const impact = computed(() => detail.value ? impactText(detail.value) : "");
		function impactText({ agents, hiddenAgentCount }) {
			if (!agents.length && !hiddenAgentCount) return i18n.baseText("settings.context.skills.updates.noFollowers");
			return [agents.length ? i18n.baseText("settings.context.skills.updates.followers", { interpolate: { agents: agents.map(({ name }) => name).join(", ") } }) : "", hiddenAgentCount ? i18n.baseText("settings.context.skills.updates.hiddenFollowers", {
				interpolate: { count: hiddenAgentCount },
				adjustToNumber: hiddenAgentCount
			}) : ""].filter(Boolean).join(" ");
		}
		function isStale(cause) {
			return cause instanceof ResponseError && cause.meta?.reason === "stale";
		}
		function errorText(cause) {
			const reason = cause instanceof ResponseError ? cause.meta?.reason : cause;
			return typeof reason === "string" && reasonText(reason) || i18n.baseText(isImport.value ? "settings.context.skills.newSkills.error" : "settings.context.skills.updates.error");
		}
		async function load() {
			const request = ++listRequest;
			++previewRequest;
			loading.value = true;
			detailLoading.value = false;
			reviewed.value = false;
			try {
				const result = await store.fetchSourceUpdates(props.source.id);
				if (closed || request !== listRequest) return;
				updates.value = [...isImport.value ? [] : result.updates, ...(isImport.value && result.newSkills || []).map((skill) => ({
					skillId: skill.key,
					name: skill.name ?? skill.location,
					location: skill.location,
					webUrl: skill.webUrl,
					contentHash: skill.contentHash,
					baseVersionId: "",
					revision: skill.revision,
					revisionUrl: null,
					check: skill.check ?? {
						verdict: "blocked",
						findings: []
					},
					nameClash: skill.nameTaken ? {
						name: skill.name ?? "",
						where: "scope"
					} : null,
					changes: {
						added: 0,
						removed: 0
					},
					nextVersion: 1,
					newSkill: skill
				}))];
				selected.value = updates.value.filter((update) => acceptable(update) && (!loaded && !update.newSkill || selected.value.includes(update.skillId))).map(({ skillId }) => skillId);
				loaded = true;
				if (isImport.value && result.newSkillsError) error.value = errorText(result.newSkillsError.reason);
				if (commit.value?.revision !== result.commit?.revision) commit.value = result.commit;
			} catch (cause) {
				if (!closed && request === listRequest) error.value = errorText(cause);
			} finally {
				if (request === listRequest) loading.value = false;
			}
		}
		async function loadPreview() {
			const update = focused.value;
			const skill = discovery.value.skills.find((item) => item.key === update?.skillId);
			const request = ++previewRequest;
			detailError.value = "";
			detailLoading.value = false;
			if (!update || !skill) {
				detail.value = null;
				previewedSkill.value = null;
				return;
			}
			if (!previewedSkill.value || update.newSkill) {
				previewedSkill.value = skill;
				detail.value = null;
			}
			if (update.newSkill) return;
			detailLoading.value = true;
			try {
				const result = await store.fetchSourceUpdate(props.source.id, update.skillId, {
					contentHash: update.contentHash,
					baseVersionId: update.baseVersionId
				});
				if (!closed && request === previewRequest) {
					detail.value = result;
					previewedSkill.value = skill;
				}
			} catch (cause) {
				if (closed || request !== previewRequest) return;
				if (isStale(cause)) {
					error.value = reasonText("stale");
					await load();
				} else {
					detail.value = null;
					previewedSkill.value = skill;
					detailError.value = errorText(cause);
				}
			} finally {
				if (request === previewRequest) detailLoading.value = false;
			}
		}
		watch(focused, loadPreview);
		watch(() => focused.value?.revision, async (revision) => {
			if (!revision || isImport.value) return;
			commit.value = {
				revision,
				webUrl: focused.value?.revisionUrl ?? null,
				message: null,
				author: null,
				date: null
			};
			try {
				const result = await store.fetchSourceCommit(props.source.id, revision);
				if (!closed && focused.value?.revision === revision) commit.value = result;
			} catch {}
		});
		watch(selected, () => {
			reviewed.value = false;
		}, { deep: true });
		function close() {
			if (saving.value) return;
			closed = true;
			++previewRequest;
			++listRequest;
			emit("close");
		}
		async function accept() {
			if (saving.value || !selectedUpdates.value.length || needsReview.value && !reviewed.value) return;
			saving.value = true;
			error.value = "";
			try {
				const result = await store.acceptSourceUpdates(props.source.id, {
					updates: selectedUpdates.value.filter((update) => !update.newSkill).map(({ skillId, contentHash, baseVersionId }) => ({
						skillId,
						contentHash,
						baseVersionId
					})),
					newSkills: selectedNew.value.flatMap(({ newSkill, contentHash }) => newSkill ? [{
						key: newSkill.key,
						contentHash
					}] : []),
					skippedNewSkills: [],
					reviewedWarnings: reviewed.value
				});
				const description = result.updatedCount ? [impactText(result), i18n.baseText("settings.context.skills.updates.publishedUnchanged")].join(" ") : "";
				showMessage({
					type: "success",
					dangerouslyUseHTMLString: false,
					title: [result.importedCount ? i18n.baseText("settings.context.skills.updates.imported", {
						interpolate: { count: result.importedCount },
						adjustToNumber: result.importedCount
					}) : "", result.updatedCount ? i18n.baseText("settings.context.skills.updates.success", {
						interpolate: { count: result.updatedCount },
						adjustToNumber: result.updatedCount
					}) : ""].filter(Boolean).join("; "),
					message: description
				});
				emit("changed");
				saving.value = false;
				close();
			} catch (cause) {
				error.value = errorText(cause);
				if (cause instanceof ResponseError && cause.httpStatusCode === 409) await load();
			} finally {
				saving.value = false;
			}
		}
		async function hideNewSkill() {
			const update = focused.value;
			if (!update?.newSkill || saving.value) return;
			saving.value = true;
			hiding.value = true;
			error.value = "";
			try {
				await store.acceptSourceUpdates(props.source.id, {
					updates: [],
					newSkills: [],
					skippedNewSkills: [{
						key: update.newSkill.key,
						contentHash: update.contentHash
					}],
					reviewedWarnings: false
				});
				update.newSkill.skipped = true;
				if (selected.value.includes(update.skillId)) selected.value = selected.value.filter((id) => id !== update.skillId);
				showMessage({
					type: "success",
					title: i18n.baseText("settings.context.skills.updates.hiddenNew")
				});
				emit("changed");
			} catch (cause) {
				error.value = errorText(cause);
				if (cause instanceof ResponseError && cause.httpStatusCode === 409) await load();
			} finally {
				saving.value = false;
				hiding.value = false;
			}
		}
		async function retry() {
			error.value = "";
			await load();
		}
		load();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: true,
				"aria-description": isImport.value ? void 0 : unref(i18n).baseText("settings.context.skills.updates.description"),
				size: "full",
				"container-class": _ctx.$style.wide,
				"data-test-id": isImport.value ? "skill-source-new-skills-dialog" : "skill-source-updates-dialog",
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => !$event && close())
			}, {
				default: withCtx(() => [
					createVNode(SkillSourceDialogHeader_default, {
						title: unref(i18n).baseText(isImport.value ? "settings.context.skills.connect.title" : "settings.context.skills.updates.title"),
						"source-line": sourceLine.value
					}, createSlots({ _: 2 }, [isImport.value ? {
						name: "trailing",
						fn: withCtx(() => [createVNode(SkillScopeBadge_default, {
							skill: {
								...__props.source,
								scope: __props.source.projectId ? "project" : "instance"
							},
							label: scopeLabel.value
						}, null, 8, ["skill", "label"])]),
						key: "0"
					} : void 0, commit.value || loading.value && !isImport.value ? {
						name: "details",
						fn: withCtx(() => [!commit.value ? (openBlock(), createBlock(unref(Loading_default), {
							key: 0,
							variant: "text",
							"data-test-id": "skill-update-commit-loading"
						})) : (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(_ctx.$style.commit),
							"data-test-id": "skill-update-commit"
						}, [commit.value.webUrl ? (openBlock(), createBlock(unref(N8nLink_default), {
							key: 0,
							href: commit.value.webUrl,
							title: commitTitle.value,
							size: "small",
							theme: "text",
							underline: false,
							class: normalizeClass(_ctx.$style.commitLink),
							"new-window": ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(commitTitle.value), 1)]),
							_: 1
						}, 8, [
							"href",
							"title",
							"class"
						])) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.commitLink),
							title: commitTitle.value
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(commitTitle.value), 1)]),
							_: 1
						}, 8, ["class", "title"])), commit.value.author || commitDate.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							size: "small",
							color: "text-light",
							class: normalizeClass(_ctx.$style.commitDetails)
						}, {
							default: withCtx(() => [createTextVNode(" · " + toDisplayString([commit.value.author, commitDate.value].filter(Boolean).join(" · ")), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)], 2))]),
						key: "1"
					} : void 0]), 1032, ["title", "source-line"]),
					createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
						default: withCtx(() => [
							isProtectedInstance.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 0,
								theme: "info",
								"data-test-id": "skill-updates-protected"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.updates.protected")), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 1,
								theme: "warning",
								"data-test-id": "skill-updates-error"
							}, createSlots({
								default: withCtx(() => [createTextVNode(toDisplayString(error.value) + " ", 1)]),
								_: 2
							}, [!loading.value && !updates.value.length ? {
								name: "trailingContent",
								fn: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "ghost",
									size: "small",
									label: unref(i18n).baseText("generic.retry"),
									"data-test-id": "skill-updates-retry",
									onClick: retry
								}, null, 8, ["label"])]),
								key: "0"
							} : void 0]), 1024)) : createCommentVNode("", true),
							loading.value || updates.value.length ? (openBlock(), createBlock(SkillSourceReview_default, {
								key: 2,
								selected: selected.value,
								"onUpdate:selected": _cache[0] || (_cache[0] = ($event) => selected.value = $event),
								discovery: loading.value && !updates.value.length ? EMPTY_DISCOVERY : discovery.value,
								loading: loading.value && !updates.value.length,
								"scope-label": scopeLabel.value,
								"project-id": __props.source.projectId,
								disabled: saving.value || isProtectedInstance.value,
								"disabled-skill-keys": disabledImportKeys.value,
								onPreview: _cache[1] || (_cache[1] = ($event) => previewKey.value = $event)
							}, {
								"row-trailing": withCtx(({ skill }) => [createVNode(SkillDiffCount_default, {
									class: normalizeClass(_ctx.$style.counts),
									count: byId.value.get(skill.key)?.changes,
									title: unref(i18n).baseText("settings.context.skills.updates.lines", { interpolate: {
										added: byId.value.get(skill.key)?.changes.added ?? 0,
										removed: byId.value.get(skill.key)?.changes.removed ?? 0
									} }),
									"data-test-id": "skill-update-counts"
								}, null, 8, [
									"class",
									"count",
									"title"
								])]),
								preview: withCtx(({ skill }) => [createVNode(SkillSourceFilesView_default, {
									skill: {
										...previewedSkill.value ?? skill,
										...detail.value?.preview
									},
									loading: detailLoading.value,
									"diff-files": detail.value?.preview || focused.value?.newSkill ? void 0 : detail.value?.files ?? []
								}, {
									footer: withCtx(() => [
										detailError.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
											key: 0,
											theme: "warning",
											"data-test-id": "skill-update-detail-error"
										}, {
											trailingContent: withCtx(() => [createVNode(unref(N8nButton_default), {
												variant: "ghost",
												size: "small",
												label: unref(i18n).baseText("generic.retry"),
												onClick: loadPreview
											}, null, 8, ["label"])]),
											default: withCtx(() => [createTextVNode(toDisplayString(detailError.value) + " ", 1)]),
											_: 1
										})) : createCommentVNode("", true),
										detail.value && !focused.value?.newSkill && skill.check?.verdict !== "blocked" ? (openBlock(), createBlock(unref(N8nText_default), {
											key: 1,
											size: "small",
											color: "text-light",
											"data-test-id": "skill-update-impact"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(impact.value) + " " + toDisplayString(unref(i18n).baseText("settings.context.skills.updates.publishedUnchanged")), 1)]),
											_: 1
										})) : createCommentVNode("", true),
										skill.check?.verdict === "blocked" && !skill.check.findings.length ? (openBlock(), createBlock(unref(N8nCallout_default), {
											key: 2,
											theme: "danger",
											"data-test-id": "skill-update-blocked"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.updates.blocked")), 1)]),
											_: 1
										})) : createCommentVNode("", true),
										focused.value?.newSkill ? (openBlock(), createElementBlock("div", {
											key: 3,
											class: normalizeClass(_ctx.$style.detailActions)
										}, [
											!__props.source.canImport ? (openBlock(), createBlock(unref(N8nText_default), {
												key: 0,
												size: "small",
												color: "text-light"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.updates.importNotAllowed")), 1)]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode(unref(N8nText_default), {
												size: "small",
												color: "text-light"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.updates.newHint")), 1)]),
												_: 1
											}),
											createVNode(unref(N8nButton_default), {
												variant: "ghost",
												loading: hiding.value,
												disabled: saving.value || focused.value.newSkill.skipped,
												label: unref(i18n).baseText(focused.value.newSkill.skipped ? "settings.context.skills.updates.hiddenNew" : "settings.context.skills.updates.hideNew"),
												"data-test-id": "skill-new-hide",
												"data-attr": "skill-new-hide",
												onClick: hideNewSkill
											}, null, 8, [
												"loading",
												"disabled",
												"label"
											])
										], 2)) : createCommentVNode("", true)
									]),
									_: 2
								}, 1032, [
									"skill",
									"loading",
									"diff-files"
								])]),
								_: 1
							}, 8, [
								"selected",
								"discovery",
								"loading",
								"scope-label",
								"project-id",
								"disabled",
								"disabled-skill-keys"
							])) : !error.value ? (openBlock(), createBlock(unref(N8nText_default), { key: 3 }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(isImport.value ? "settings.context.skills.newSkills.empty" : "settings.context.skills.updates.empty")), 1)]),
								_: 1
							})) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, ["class"]),
					createVNode(unref(DialogFooter_default), { class: normalizeClass(_ctx.$style.footer) }, {
						default: withCtx(() => [
							needsReview.value ? (openBlock(), createBlock(unref(Checkbox_default), {
								key: 0,
								modelValue: reviewed.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => reviewed.value = $event),
								disabled: saving.value,
								label: unref(i18n).baseText("settings.context.skills.connect.check.reviewed"),
								"data-test-id": "skill-update-reviewed-warnings"
							}, null, 8, [
								"modelValue",
								"disabled",
								"label"
							])) : createCommentVNode("", true),
							createVNode(unref(N8nButton_default), {
								variant: "outline",
								disabled: saving.value,
								label: unref(i18n).baseText("generic.cancel"),
								onClick: close
							}, null, 8, ["disabled", "label"]),
							createVNode(unref(N8nButton_default), {
								loading: saving.value && !hiding.value,
								disabled: loading.value || saving.value || selectedUpdates.value.length === 0 || needsReview.value && !reviewed.value,
								label: isImport.value ? importLabel.value : unref(i18n).baseText("settings.context.skills.updates.accept", {
									interpolate: { count: selectedUpdates.value.length },
									adjustToNumber: selectedUpdates.value.length
								}),
								"data-test-id": "skill-updates-accept",
								onClick: accept
							}, null, 8, [
								"loading",
								"disabled",
								"label"
							])
						]),
						_: 1
					}, 8, ["class"])
				]),
				_: 1
			}, 8, [
				"aria-description",
				"container-class",
				"data-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_1g8t1_1",
	detailActions: "_detailActions_1g8t1_2",
	commit: "_commit_1g8t1_8",
	commitLink: "_commitLink_1g8t1_16",
	commitDetails: "_commitDetails_1g8t1_26",
	counts: "_counts_1g8t1_31",
	footer: "_footer_1g8t1_35",
	wide: "_wide_1g8t1_48"
} }]]);
// src/features/settings/context/components/SkillSourceConnectDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$5 = ["id"];
var _hoisted_2$1 = { key: 1 };
var OAUTH2_CREDENTIAL_TYPE = "githubOAuth2Api";
/** The options of the credential select that create a credential instead of picking one. */
var NEW_CREDENTIAL_PREFIX = "__new__:";
var NO_CREDENTIAL = "__none__";
var SkillSourceConnectDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceConnectDialog",
	props: {
		open: { type: Boolean },
		scopeOptions: {},
		preset: {},
		telemetryContext: {}
	},
	emits: [
		"update:open",
		"connected",
		"openSource",
		"reviewSource"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		/** A loose check only: the server reads the link and answers with the exact reason. */
		const GITHUB_LINK = /^https?:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+([/?#].*)?$/i;
		/** A web link to another host, such as GitLab. */
		const OTHER_HOST_LINK = /^https?:\/\/(?!(www\.)?github\.com([/?#:]|$))[^\s/?#]+/i;
		/** GitHub OAuth2 has a fixed scope with write access to the repositories of the account. */
		const newCredentialValue = (type) => `${NEW_CREDENTIAL_PREFIX}${type}`;
		const NEW_OAUTH2_CREDENTIAL = newCredentialValue(OAUTH2_CREDENTIAL_TYPE);
		/** "None, the repository is public". The select needs a value for it. */
		function parseCredentialSelect(value) {
			if (value === NO_CREDENTIAL) return { kind: "none" };
			if (!value.startsWith(NEW_CREDENTIAL_PREFIX)) return {
				kind: "pick",
				id: value
			};
			const type = value.slice(8);
			return isGitHubSkillSourceCredentialType(type) ? {
				kind: "new",
				type
			} : { kind: "none" };
		}
		/** The repository field also takes a link. `github.com/…` without a protocol gets one. */
		function asLink(text) {
			const value = text.trim();
			if (/^https?:\/\//i.test(value)) return value;
			if (/^(www\.)?github\.com\//i.test(value)) return `https://${value}`;
			return null;
		}
		function repositoryKey(repository) {
			return `${repository.owner}/${repository.name}`;
		}
		const i18n = useI18n();
		const { showError } = useToast();
		const skillsStore = useSkillsStore();
		const { reasonText } = useSkillSourceReasons();
		const projectsStore = useProjectsStore();
		const uiStore = useUIStore();
		const credentialsStore = useCredentialsStore();
		const credentialOAuth = useCredentialOAuth();
		const step = ref("repository");
		const dialogTitle = computed(() => {
			if (!props.preset) return i18n.baseText("settings.context.skills.connect.title");
			return i18n.baseText(step.value === "review" ? "settings.context.skills.connect.catalog.review" : "settings.context.skills.connect.catalog.title");
		});
		const showCredential = ref(false);
		const credentialOptionsId = useId();
		const scope = ref("");
		const discovering = ref(false);
		const connecting = ref(false);
		const linkError = ref("");
		const discovery = ref(null);
		const selected = ref([]);
		/** The link and credential that the shown discovery read, which connect sends again. */
		const discovered = ref(null);
		const EMPTY_DISCOVERY = {
			skills: [],
			truncated: false
		};
		/** `''` is "None, the repository is public". */
		const credentialId = ref("");
		const credentials = ref([]);
		const credentialsLoading = ref(false);
		/** The credential that the user created from this dialog, for the success box. */
		const createdCredential = ref(null);
		const repositories = ref([]);
		const repositoriesTruncated = ref(false);
		const repositoriesLoading = ref(false);
		/** `owner/name` of a listed repository, or a link. */
		const repository = ref("");
		/** The text in the repository field, to offer a typed link as an option. */
		const repositorySearch = ref("");
		/** "I have reviewed the warnings", for the picked skills that need review. */
		const reviewed = ref(false);
		/** Counts the reads, so the answer of a read from before a change or a close is dropped. */
		let discoverRun = 0;
		let credentialsRun = 0;
		let repositoriesRun = 0;
		/** Counts the opens and closes, so a credential made for an earlier session is dropped. */
		let dialogSession = 0;
		/** A GitHub sign-in is open. The OAuth helper holds one at a time, so the select waits. */
		const signingIn = ref(false);
		/** Closing via View source moves focus to the source row instead of restoring dialog focus. */
		let openingSource = false;
		function resetRepositories() {
			repositoriesRun += 1;
			repositories.value = [];
			repositoriesTruncated.value = false;
			repositoriesLoading.value = false;
		}
		/** A repository picked from the list stays only while the list of the credential has it. */
		function keepRepositoryIn(list) {
			if (asLink(repository.value)) return;
			if (!list.some((option) => repositoryKey(option) === repository.value)) repository.value = "";
		}
		/**
		* The quick-connect check reads the credential types, which the settings page may not have.
		* The credential select waits for them, so "Sign in with GitHub" never opens the form by mistake.
		*/
		const credentialTypesLoading = ref(false);
		async function loadCredentialTypes() {
			credentialTypesLoading.value = true;
			try {
				await credentialsStore.fetchCredentialTypes(false);
			} catch {} finally {
				credentialTypesLoading.value = false;
			}
		}
		watch(() => props.open, (open) => {
			dialogSession += 1;
			signingIn.value = false;
			if (!open) {
				credentialOAuth.cancelAuthorize();
				return;
			}
			openingSource = false;
			discoverRun += 1;
			credentialsRun += 1;
			discovering.value = false;
			step.value = "repository";
			showCredential.value = false;
			scope.value = props.scopeOptions[0]?.value ?? "";
			linkError.value = "";
			discovery.value = null;
			discovered.value = null;
			selected.value = [];
			credentialId.value = "";
			credentials.value = [];
			credentialsLoading.value = false;
			createdCredential.value = null;
			repository.value = props.preset?.url ?? "";
			repositorySearch.value = props.preset?.url ?? "";
			resetRepositories();
			reviewed.value = false;
		}, { immediate: true });
		watch(() => props.open && (!props.preset || showCredential.value || !!credentialId.value) && scope.value, (target, previous) => {
			if (!target) return;
			if (!previous) loadCredentialTypes();
			loadCredentials();
		}, { immediate: true });
		onBeforeUnmount(() => credentialOAuth.cancelAuthorize());
		watch([
			scope,
			credentialId,
			repository
		], () => {
			discoverRun += 1;
			discovering.value = false;
			linkError.value = "";
			discovery.value = null;
		});
		const selectedScope = computed(() => props.scopeOptions.find((option) => option.value === scope.value));
		const scopeSkill = computed(() => {
			const target = parseScope(scope.value);
			return {
				scope: target.scope,
				projectId: target.projectId ?? null,
				projectName: selectedScope.value?.label ?? null,
				projectType: null,
				projectIcon: selectedScope.value?.projectIcon ?? null
			};
		});
		const scopeItems = computed(() => props.scopeOptions.map(toScopeItem));
		const scopeLabel = computed(() => i18n.baseText(props.preset ? "settings.context.skills.connect.catalog.scope" : "settings.context.skills.connect.scope.label"));
		const scopeHint = computed(() => {
			const option = selectedScope.value;
			if (!option || option.value === "instance") return i18n.baseText("settings.context.skills.connect.scope.hint.instance");
			if (option.icon === "user") return i18n.baseText("settings.context.skills.connect.scope.hint.personal");
			return i18n.baseText("settings.context.skills.connect.scope.hint.project", { interpolate: { project: option.label } });
		});
		/**
		* Each reason has its own text. With a credential picked, `not_found` means the credential cannot
		* read the repository. An error without a reason, such as a 404 when skill sync is off, gets
		* `fallback`.
		*/
		function discoverErrorText(error, link, fallback = "settings.context.skills.connect.error.discover") {
			const reason = error instanceof ResponseError ? error.meta?.reason : void 0;
			if (reason === void 0) return i18n.baseText(fallback);
			return reasonText(reason, link, { withCredential: !!credentialId.value });
		}
		const credentialHint = computed(() => {
			const option = selectedScope.value;
			if (!option || option.value === "instance") return i18n.baseText("settings.context.skills.connect.credential.hint.instance");
			if (option.icon === "user") return i18n.baseText("settings.context.skills.connect.credential.hint.personal");
			return i18n.baseText("settings.context.skills.connect.credential.hint.project", { interpolate: { project: option.label } });
		});
		/**
		* Where a credential made from this dialog lives: the project of a project source, or the
		* personal project of the admin for a Global source, since Global uses credentials that
		* admins own.
		*/
		const credentialProject = computed(() => {
			const target = parseScope(scope.value);
			const projectId = target.scope === "instance" ? projectsStore.personalProject?.id : target.projectId;
			if (!projectId) return null;
			if (projectsStore.personalProject?.id === projectId) return projectsStore.personalProject;
			return projectsStore.myProjects.find((project) => project.id === projectId) ?? null;
		});
		const canCreateCredential = computed(() => !!credentialProject.value && !!getResourcePermissions(credentialProject.value.scopes).credential.create);
		const credentialItems = computed(() => [
			{
				value: NO_CREDENTIAL,
				label: i18n.baseText("settings.context.skills.connect.credential.none")
			},
			...credentials.value.map((credential) => ({
				value: credential.id,
				label: credential.name
			})),
			...canCreateCredential.value ? [
				{ type: "separator" },
				{
					value: newCredentialValue("githubApi"),
					label: i18n.baseText("settings.context.skills.connect.credential.new")
				},
				{
					value: newCredentialValue("githubAppApi"),
					label: i18n.baseText("settings.context.skills.connect.credential.newApp")
				},
				{
					value: NEW_OAUTH2_CREDENTIAL,
					label: i18n.baseText("settings.context.skills.connect.credential.newOAuth2")
				}
			] : []
		]);
		const oauth2Picked = computed(() => credentials.value.find((credential) => credential.id === credentialId.value)?.type === OAUTH2_CREDENTIAL_TYPE);
		/** Reads the credentials of the scope; `select` picks one, such as a credential just made. */
		async function loadCredentials(select) {
			const requestedScope = scope.value;
			const run = ++credentialsRun;
			credentialsLoading.value = true;
			try {
				const list = await skillsStore.fetchSourceCredentials(parseScope(requestedScope));
				if (run !== credentialsRun) return;
				credentials.value = list;
				const ids = list.map((credential) => credential.id);
				if (select && ids.includes(select)) credentialId.value = select;
				else if (!ids.includes(credentialId.value)) credentialId.value = "";
			} catch (error) {
				if (run !== credentialsRun) return;
				credentials.value = [];
				credentialId.value = "";
				showError(error, i18n.baseText("settings.context.skills.connect.credential.error.load"));
			} finally {
				if (run === credentialsRun) credentialsLoading.value = false;
			}
		}
		async function loadRepositories() {
			resetRepositories();
			if (props.preset) return;
			const id = credentialId.value;
			if (!id) {
				keepRepositoryIn([]);
				return;
			}
			const requestedScope = scope.value;
			const run = repositoriesRun;
			repositoriesLoading.value = true;
			try {
				const list = await skillsStore.fetchSourceRepositories({
					...parseScope(requestedScope),
					credentialId: id
				});
				if (run !== repositoriesRun) return;
				repositories.value = list.repositories;
				repositoriesTruncated.value = list.truncated;
				keepRepositoryIn(list.repositories);
			} catch (error) {
				if (run !== repositoriesRun) return;
				linkError.value = discoverErrorText(error, void 0, "settings.context.skills.connect.repository.error.load");
			} finally {
				if (run === repositoriesRun) repositoriesLoading.value = false;
			}
		}
		watch([credentialId, scope], async () => await loadRepositories());
		const selectedRepository = computed(() => repositories.value.find((option) => repositoryKey(option) === repository.value));
		/** A typed link, and a link picked before, show as the first options of the list. */
		const repositoryItems = computed(() => {
			const links = /* @__PURE__ */ new Set();
			const typed = asLink(repositorySearch.value);
			if (typed) links.add(typed);
			if (!selectedRepository.value && asLink(repository.value)) links.add(repository.value);
			return [...[...links].map((link) => ({
				value: link,
				label: link,
				icon: {
					type: "icon",
					value: "link"
				}
			})), ...repositories.value.map((option) => ({
				value: repositoryKey(option),
				label: repositoryKey(option)
			}))];
		});
		const repositoryPlaceholder = computed(() => credentialId.value ? i18n.baseText("settings.context.skills.connect.repository.placeholder") : i18n.baseText("settings.context.skills.connect.repository.placeholder.link"));
		const repositoryEmptyText = computed(() => {
			if (!credentialId.value) return i18n.baseText("settings.context.skills.connect.repository.noCredential");
			return repositories.value.length === 0 ? i18n.baseText("settings.context.skills.connect.repository.empty") : i18n.baseText("settings.context.skills.connect.repository.noMatch");
		});
		function isPrivateRepository(key) {
			return repositories.value.some((option) => repositoryKey(option) === key && option.private);
		}
		/** A typed link is the value at once, so the user can go on without a pick. */
		function onRepositorySearch(term) {
			repositorySearch.value = term;
			const link = asLink(term);
			if (link) repository.value = link;
		}
		function onRepositoryChange(value) {
			repository.value = typeof value === "string" ? value : "";
		}
		/** The link that discover reads: the one of the picked repository, or the typed one. */
		const sourceUrl = computed(() => selectedRepository.value?.url ?? asLink(repository.value) ?? "");
		function onScopeChange(value) {
			scope.value = value;
			createdCredential.value = null;
		}
		const credentialModalOpen = computed(() => uiStore.isModalActiveById?.["editCredential"] ?? false);
		/** Where a credential made from this dialog goes, and what its success box says. */
		function newCredentialTarget() {
			const project = credentialProject.value;
			if (!project || !canCreateCredential.value) return null;
			const requestedScope = scope.value;
			const scopeLabel = parseScope(requestedScope).scope === "instance" ? i18n.baseText("settings.context.skills.connect.credential.created.personal") : selectedScope.value?.label ?? "";
			return {
				projectId: project.id,
				requestedScope,
				scopeLabel,
				session: dialogSession
			};
		}
		function openCredentialModal(type, target) {
			uiStore.openNewCredential(type, false, false, target.projectId, void 0, void 0, void 0, {
				hideAskAssistant: true,
				appendToBody: true,
				closeOnSave: true,
				onCredentialCreated: (credential) => {
					onCredentialCreated(credential.id, target);
				}
			});
		}
		async function onCredentialCreated(id, target) {
			if (!props.open || target.session !== dialogSession || step.value !== "repository" || target.requestedScope !== scope.value) return;
			await loadCredentials(id);
			if (credentialId.value === id) createdCredential.value = {
				id,
				scopeLabel: target.scopeLabel
			};
		}
		/**
		* With a managed GitHub OAuth2 app on the instance, n8n creates the credential and opens the
		* GitHub sign-in at once, with no credential form. Call this in the select handler, so that the
		* browser allows the popup.
		*/
		async function signInWithGitHub(target) {
			if (signingIn.value) return;
			signingIn.value = true;
			try {
				const credential = await credentialOAuth.createAndAuthorize(OAUTH2_CREDENTIAL_TYPE, void 0, { projectId: target.projectId });
				if (credential) await onCredentialCreated(credential.id, target);
			} finally {
				if (target.session === dialogSession) signingIn.value = false;
			}
		}
		function createCredential(type) {
			const target = newCredentialTarget();
			if (!target) return;
			if (type === OAUTH2_CREDENTIAL_TYPE && credentialOAuth.canOAuthCredentialQuickConnect(OAUTH2_CREDENTIAL_TYPE)) signInWithGitHub(target);
			else openCredentialModal(type, target);
		}
		function onCredentialSelect(value) {
			const action = parseCredentialSelect(value);
			if (action.kind === "new") {
				createCredential(action.type);
				return;
			}
			credentialId.value = action.kind === "pick" ? action.id : "";
			createdCredential.value = null;
		}
		const sourceLine = computed(() => {
			if (discovery.value) return sourceLineOf(discovery.value.source);
			return selectedRepository.value ? repositoryKey(selectedRepository.value) : repository.value;
		});
		const duplicate = computed(() => discovery.value?.duplicate ?? { kind: "none" });
		const isBlocked = computed(() => duplicate.value.kind === "blocked");
		const duplicateSourceId = computed(() => duplicate.value.kind === "blocked" ? duplicate.value.sourceId : null);
		const catalogDuplicate = computed(() => {
			const dup = duplicate.value;
			if (!props.preset || dup.kind !== "blocked") return;
			const source = skillsStore.sources.find(({ id }) => id === dup.sourceId);
			if (dup.sourceId && (!source || source.path.startsWith(`${props.preset.location}/`))) return;
			const reviewSource = source?.canReview && source.canImport ? source : void 0;
			const scopeLabel = dup.where === "global" ? i18n.baseText("settings.context.skills.scope.instance") : selectedScope.value?.label ?? "";
			return {
				reviewSource,
				message: i18n.baseText(reviewSource ? "settings.context.skills.connect.catalog.connected" : "settings.context.skills.connect.catalog.connectedAsk", { interpolate: { scope: scopeLabel } })
			};
		});
		/** A repository that is already connected in Global or in the scope is an error of the field. */
		const duplicateError = computed(() => {
			const dup = duplicate.value;
			if (dup.kind !== "blocked" || !discovery.value) return "";
			const scope = selectedScope.value?.label ?? "";
			const { overlap, existingLine } = resolveBlockedDuplicate(dup, discovery.value.source, skillsStore.sources);
			if (overlap) {
				const repo = sourceLine.value;
				if (existingLine) return dup.where === "global" ? i18n.baseText("settings.context.skills.connect.duplicate.overlapGlobal", { interpolate: {
					repo,
					existing: existingLine
				} }) : i18n.baseText("settings.context.skills.connect.duplicate.overlapScope", { interpolate: {
					repo,
					existing: existingLine,
					scope
				} });
				return dup.where === "global" ? i18n.baseText("settings.context.skills.connect.duplicate.overlapGlobalUnknown", { interpolate: { repo } }) : i18n.baseText("settings.context.skills.connect.duplicate.overlapScopeUnknown", { interpolate: {
					repo,
					scope
				} });
			}
			const repo = existingLine ?? sourceLine.value;
			return dup.where === "global" ? i18n.baseText("settings.context.skills.connect.duplicate.global", { interpolate: { repo } }) : i18n.baseText("settings.context.skills.connect.duplicate.scope", { interpolate: {
				repo,
				scope
			} });
		});
		const canGoNext = computed(() => !!sourceUrl.value && !!selectedScope.value && !discovering.value && !isBlocked.value);
		const needsReviewKeys = computed(() => discovery.value?.skills.filter((skill) => selected.value.includes(skill.key) && skill.check?.verdict === "needs_review").map((skill) => skill.key) ?? []);
		const needsReview = computed(() => needsReviewKeys.value.length > 0);
		watch(needsReview, (needed) => {
			if (!needed) reviewed.value = false;
		});
		const canImport = computed(() => !!selectedScope.value && selected.value.length > 0 && (!needsReview.value || reviewed.value));
		async function onNext() {
			const link = sourceUrl.value;
			if (!GITHUB_LINK.test(link)) {
				linkError.value = reasonText(OTHER_HOST_LINK.test(link) ? "unsupported_provider" : "invalid_url");
				return;
			}
			const requestedScope = scope.value;
			const requestedCredential = credentialId.value;
			const run = ++discoverRun;
			const isCurrent = () => run === discoverRun && link === sourceUrl.value && requestedScope === scope.value && requestedCredential === credentialId.value;
			const target = {
				url: link,
				...props.telemetryContext ? { telemetry: props.telemetryContext } : {},
				...requestedCredential ? { credentialId: requestedCredential } : {}
			};
			discovery.value = null;
			discovered.value = null;
			selected.value = [];
			reviewed.value = false;
			discovering.value = true;
			try {
				let result = await skillsStore.discoverSource({
					...target,
					...parseScope(requestedScope)
				});
				if (!isCurrent()) return;
				if (props.preset) {
					result = {
						...result,
						skills: result.skills.filter((skill) => skill.location === props.preset?.location)
					};
					if (result.skills.length === 0) {
						linkError.value = reasonText("not_found");
						return;
					}
				}
				discovery.value = result;
				discovered.value = target;
				if (result.duplicate.kind === "blocked") return;
				step.value = "review";
				selected.value = result.skills.filter(isSelectableSkill).map((skill) => skill.key);
				reviewed.value = false;
			} catch (error) {
				if (isCurrent()) {
					linkError.value = discoverErrorText(error, link);
					step.value = "repository";
				}
			} finally {
				if (run === discoverRun) discovering.value = false;
			}
		}
		function onBack() {
			discoverRun += 1;
			discovering.value = false;
			step.value = "repository";
		}
		/** The scope of a source in the other projects that the user can see. It does not block. */
		const alsoConnected = computed(() => {
			const dup = duplicate.value;
			if (dup.kind !== "warning") return "";
			return i18n.baseText("settings.context.skills.connect.duplicate.warning", { interpolate: { projects: dup.projects.map((project) => project.name).join(", ") } });
		});
		/** The import button names the scope, so the review needs no "Add to" line. */
		const importLabel = computed(() => {
			const count = selected.value.length;
			return parseScope(scope.value).scope === "instance" ? i18n.baseText("settings.context.skills.connect.importGlobal", {
				interpolate: { count },
				adjustToNumber: count
			}) : i18n.baseText("settings.context.skills.connect.importProject", {
				interpolate: {
					count,
					project: selectedScope.value?.label ?? ""
				},
				adjustToNumber: count
			});
		});
		/** A skill that n8n could not read has no name in the answer, so it gets the name in the list. */
		function withSkillName(failure) {
			if (failure.name) return failure;
			const skill = discovery.value?.skills.find((item) => item.key === failure.key);
			return {
				...failure,
				name: skill ? skill.name ?? skill.location : null
			};
		}
		async function onImport() {
			const target = discovered.value;
			if (!discovery.value || !target || !canImport.value) return;
			connecting.value = true;
			try {
				const response = await skillsStore.connectSource({
					...target,
					...parseScope(scope.value),
					skillKeys: selected.value,
					...needsReview.value ? { reviewedSkillKeys: needsReviewKeys.value } : {}
				});
				emit("connected", {
					response: {
						...response,
						failed: response.failed.map(withSkillName)
					},
					sourceLabel: sourceLine.value,
					scopeLabel: selectedScope.value?.label ?? ""
				});
				emit("update:open", false);
			} catch (error) {
				showError(new Error(discoverErrorText(error, void 0, "settings.context.skills.connect.error.connectFailed")), i18n.baseText("settings.context.skills.connect.error.connect"));
			} finally {
				connecting.value = false;
			}
		}
		/**
		* The import runs on the server until it answers, so the dialog stays open until then. It
		* also stays open under the credential modal, which an Escape or a click there must not close.
		*/
		function onOpenChange(open) {
			if (!open && (connecting.value || credentialModalOpen.value)) return;
			emit("update:open", open);
		}
		function onInteractOutside(event) {
			if (credentialModalOpen.value) event.preventDefault();
		}
		function onOpenExistingSource(sourceId) {
			openingSource = true;
			emit("openSource", sourceId);
		}
		function onCloseAutoFocus(event) {
			if (openingSource) event.preventDefault();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				size: step.value === "review" ? "full" : "xlarge",
				"container-class": step.value === "review" ? _ctx.$style.wide : void 0,
				"trap-focus": !credentialModalOpen.value,
				"disable-outside-pointer-events": !credentialModalOpen.value,
				"data-test-id": "skill-source-connect-dialog",
				"onUpdate:open": onOpenChange,
				onInteractOutside,
				onCloseAutoFocus
			}, {
				default: withCtx(() => [
					createVNode(SkillSourceDialogHeader_default, {
						title: dialogTitle.value,
						"source-line": step.value === "review" ? sourceLine.value : void 0
					}, createSlots({ _: 2 }, [step.value === "review" ? {
						name: "trailing",
						fn: withCtx(() => [createVNode(SkillScopeBadge_default, {
							skill: scopeSkill.value,
							label: selectedScope.value?.label
						}, null, 8, ["skill", "label"])]),
						key: "0"
					} : void 0]), 1032, ["title", "source-line"]),
					step.value === "repository" ? (openBlock(), createBlock(unref(DialogBody_default), {
						key: 0,
						class: normalizeClass(_ctx.$style.body)
					}, {
						default: withCtx(() => [
							__props.preset ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", {
								class: normalizeClass(_ctx.$style.catalogSelection),
								"data-test-id": "skill-source-catalog-selection"
							}, [createVNode(unref(N8nText_default), {
								tag: "h3",
								step: "lg",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.preset.name), 1)]),
								_: 1
							}), createVNode(unref(N8nText_default), {
								size: "medium",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.preset.description), 1)]),
								_: 1
							})], 2), createVNode(unref(N8nText_default), { color: "text-base" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(__props.scopeOptions.length ? "settings.context.skills.connect.catalog.description" : "settings.context.skills.catalog.noPermission")), 1)]),
								_: 1
							})], 64)) : createCommentVNode("", true),
							createdCredential.value && createdCredential.value.id === credentialId.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 1,
								theme: "success",
								"data-test-id": "skill-source-credential-created"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.credential.created", { interpolate: { scope: createdCredential.value.scopeLabel } })), 1)]),
								_: 1
							})) : createCommentVNode("", true),
							__props.scopeOptions.length ? (openBlock(), createElementBlock("div", {
								key: 2,
								class: normalizeClass(_ctx.$style.field)
							}, [createVNode(unref(N8nInputLabel_default), {
								label: scopeLabel.value,
								color: "text-dark",
								"input-name": "skill-source-scope"
							}, {
								default: withCtx(() => [createVNode(unref(Select_default), {
									id: "skill-source-scope",
									"model-value": scope.value,
									"aria-label": scopeLabel.value,
									items: scopeItems.value,
									size: "large",
									"data-test-id": "skill-source-scope-select",
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => onScopeChange(String($event ?? "")))
								}, null, 8, [
									"model-value",
									"aria-label",
									"items"
								])]),
								_: 1
							}, 8, ["label"]), createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light",
								"data-test-id": "skill-source-scope-hint"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(scopeHint.value), 1)]),
								_: 1
							})], 2)) : createCommentVNode("", true),
							__props.preset && __props.scopeOptions.length ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 3,
								class: normalizeClass(_ctx.$style.credentialToggle),
								variant: "ghost",
								size: "small",
								icon: showCredential.value ? "chevron-down" : "chevron-right",
								label: unref(i18n).baseText("settings.context.skills.connect.catalog.credential"),
								"aria-expanded": showCredential.value,
								"aria-controls": unref(credentialOptionsId),
								onClick: _cache[1] || (_cache[1] = ($event) => showCredential.value = !showCredential.value)
							}, null, 8, [
								"class",
								"icon",
								"label",
								"aria-expanded",
								"aria-controls"
							])) : createCommentVNode("", true),
							withDirectives(createBaseVNode("div", {
								id: unref(credentialOptionsId),
								class: normalizeClass(_ctx.$style.field)
							}, [
								createVNode(unref(N8nInputLabel_default), {
									label: unref(i18n).baseText("settings.context.skills.connect.credential.label"),
									color: "text-dark"
								}, {
									default: withCtx(() => [createVNode(unref(Select_default), {
										"model-value": credentialId.value || NO_CREDENTIAL,
										items: credentialItems.value,
										size: "large",
										disabled: credentialsLoading.value || credentialTypesLoading.value || signingIn.value,
										"data-test-id": "skill-source-credential-select",
										"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => onCredentialSelect(String($event ?? "")))
									}, {
										"item-label": withCtx(({ item }) => [item.value === unref(NEW_OAUTH2_CREDENTIAL) ? (openBlock(), createElementBlock("span", {
											key: 0,
											class: normalizeClass(_ctx.$style.itemStack)
										}, [createBaseVNode("span", null, toDisplayString(item.label), 1), createVNode(unref(N8nText_default), {
											tag: "span",
											size: "small",
											color: "warning"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.credential.newOAuth2.note")), 1)]),
											_: 1
										})], 2)) : (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(item.label), 1))]),
										_: 1
									}, 8, [
										"model-value",
										"items",
										"disabled"
									])]),
									_: 1
								}, 8, ["label"]),
								createVNode(unref(N8nText_default), {
									size: "small",
									color: "text-light",
									"data-test-id": "skill-source-credential-hint"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(credentialHint.value), 1)]),
									_: 1
								}),
								oauth2Picked.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
									key: 0,
									theme: "warning",
									"data-test-id": "skill-source-oauth-warning"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.credential.oauth2Warning")), 1)]),
									_: 1
								})) : createCommentVNode("", true)
							], 10, _hoisted_1$5), [[vShow, __props.scopeOptions.length && (!__props.preset || showCredential.value)]]),
							catalogDuplicate.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 4,
								theme: "info",
								role: "status"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(catalogDuplicate.value.message), 1)]),
								_: 1
							})) : !__props.preset || duplicateError.value ? (openBlock(), createElementBlock("div", {
								key: 5,
								class: normalizeClass(_ctx.$style.field)
							}, [
								!__props.preset ? (openBlock(), createBlock(unref(N8nInputLabel_default), {
									key: 0,
									label: unref(i18n).baseText("settings.context.skills.connect.repository.label"),
									color: "text-dark"
								}, {
									default: withCtx(() => [createVNode(unref(Combobox_default), {
										"model-value": repository.value || void 0,
										items: repositoryItems.value,
										size: "large",
										clearable: "",
										loading: repositoriesLoading.value,
										placeholder: repositoryPlaceholder.value,
										"empty-text": repositoryEmptyText.value,
										"aria-invalid": duplicateError.value ? "true" : void 0,
										"data-test-id": "skill-source-repository-select",
										"onUpdate:modelValue": onRepositoryChange,
										"onUpdate:searchTerm": onRepositorySearch
									}, {
										"item-trailing": withCtx(({ item }) => [isPrivateRepository(item.value) ? (openBlock(), createBlock(unref(N8nIcon_default), {
											key: 0,
											icon: "lock",
											size: "small",
											title: unref(i18n).baseText("settings.context.skills.connect.repository.private")
										}, null, 8, ["title"])) : createCommentVNode("", true)]),
										_: 1
									}, 8, [
										"model-value",
										"items",
										"loading",
										"placeholder",
										"empty-text",
										"aria-invalid"
									])]),
									_: 1
								}, 8, ["label"])) : createCommentVNode("", true),
								duplicateError.value ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 1,
									size: "small",
									color: "danger",
									"data-test-id": "skill-source-duplicate"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(duplicateError.value) + " ", 1), duplicateSourceId.value ? (openBlock(), createBlock(unref(N8nButton_default), {
										key: 0,
										variant: "ghost",
										size: "small",
										label: unref(i18n).baseText("settings.context.skills.sources.view"),
										"data-test-id": "skill-source-view-existing",
										onClick: _cache[3] || (_cache[3] = ($event) => onOpenExistingSource(duplicateSourceId.value))
									}, null, 8, ["label"])) : createCommentVNode("", true)]),
									_: 1
								})) : !__props.preset ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 2,
									size: "small",
									color: "text-light"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.repository.hint")), 1)]),
									_: 1
								})) : createCommentVNode("", true),
								!__props.preset && repositoriesTruncated.value ? (openBlock(), createBlock(unref(N8nText_default), {
									key: 3,
									size: "small",
									color: "text-light",
									"data-test-id": "skill-source-repositories-truncated"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.repository.truncated")), 1)]),
									_: 1
								})) : createCommentVNode("", true)
							], 2)) : createCommentVNode("", true),
							linkError.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
								key: 6,
								theme: "danger",
								"data-test-id": "skill-source-link-error"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(linkError.value), 1)]),
								_: 1
							})) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, ["class"])) : step.value === "review" ? (openBlock(), createBlock(unref(DialogBody_default), {
						key: 1,
						class: normalizeClass(_ctx.$style.body)
					}, {
						default: withCtx(() => [alsoConnected.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							size: "small",
							color: "text-light",
							"data-test-id": "skill-source-also-connected"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(alsoConnected.value), 1)]),
							_: 1
						})) : createCommentVNode("", true), createVNode(SkillSourceReview_default, {
							selected: selected.value,
							"onUpdate:selected": _cache[4] || (_cache[4] = ($event) => selected.value = $event),
							discovery: discovery.value ?? EMPTY_DISCOVERY,
							loading: discovering.value,
							"scope-label": selectedScope.value?.label ?? "",
							"project-id": scopeSkill.value.projectId
						}, null, 8, [
							"selected",
							"discovery",
							"loading",
							"scope-label",
							"project-id"
						])]),
						_: 1
					}, 8, ["class"])) : createCommentVNode("", true),
					createVNode(unref(DialogFooter_default), { class: normalizeClass(_ctx.$style.footer) }, {
						default: withCtx(() => [
							step.value === "review" ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 0,
								variant: "ghost",
								label: unref(i18n).baseText("generic.back"),
								disabled: connecting.value,
								"data-test-id": "skill-source-back",
								onClick: onBack
							}, null, 8, ["label", "disabled"])) : createCommentVNode("", true),
							createBaseVNode("span", { class: normalizeClass(_ctx.$style.spacer) }, null, 2),
							step.value === "review" && needsReview.value ? (openBlock(), createBlock(unref(Checkbox_default), {
								key: 1,
								modelValue: reviewed.value,
								"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => reviewed.value = $event),
								label: unref(i18n).baseText("settings.context.skills.connect.check.reviewed"),
								"data-test-id": "skill-source-reviewed-warnings"
							}, null, 8, ["modelValue", "label"])) : createCommentVNode("", true),
							step.value === "repository" ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 2,
								variant: "outline",
								label: unref(i18n).baseText("generic.cancel"),
								disabled: connecting.value,
								"data-test-id": "skill-source-cancel",
								onClick: _cache[6] || (_cache[6] = ($event) => onOpenChange(false))
							}, null, 8, ["label", "disabled"])) : createCommentVNode("", true),
							catalogDuplicate.value?.reviewSource ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 3,
								label: unref(i18n).baseText("settings.context.skills.sources.reviewSkills"),
								onClick: _cache[7] || (_cache[7] = ($event) => emit("reviewSource", catalogDuplicate.value.reviewSource))
							}, null, 8, ["label"])) : step.value === "repository" && !catalogDuplicate.value ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 4,
								label: unref(i18n).baseText(__props.preset ? discovering.value ? "settings.context.skills.catalog.loading" : "settings.context.skills.connect.catalog.review" : "generic.next"),
								disabled: !canGoNext.value,
								loading: discovering.value,
								"data-test-id": "skill-source-next",
								onClick: onNext
							}, null, 8, [
								"label",
								"disabled",
								"loading"
							])) : step.value === "review" ? (openBlock(), createBlock(unref(N8nButton_default), {
								key: 5,
								label: importLabel.value,
								disabled: !canImport.value,
								loading: connecting.value,
								"data-test-id": "skill-source-import",
								onClick: onImport
							}, null, 8, [
								"label",
								"disabled",
								"loading"
							])) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, ["class"])
				]),
				_: 1
			}, 8, [
				"open",
				"size",
				"container-class",
				"trap-focus",
				"disable-outside-pointer-events"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_efinn_1",
	catalogSelection: "_catalogSelection_efinn_6",
	field: "_field_efinn_10",
	credentialToggle: "_credentialToggle_efinn_27",
	itemStack: "_itemStack_efinn_38",
	footer: "_footer_efinn_44",
	wide: "_wide_efinn_51",
	spacer: "_spacer_efinn_55"
} }]]);
// src/features/settings/context/components/SkillAgentsCell.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$4 = ["aria-label"];
var HIDDEN_AGENTS_ITEM = "hidden-agents";
var USED_BY_HEADER = "used-by";
var SkillAgentsCell_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillAgentsCell",
	props: { skill: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const skillsStore = useSkillsStore();
		const { showError } = useToast();
		const usage = ref(null);
		const loading = ref(false);
		/** The version an agent draft runs, as the design shows it. */
		function versionBadge(draft, published) {
			if (draft.pinned) return {
				label: i18n.baseText("settings.context.skills.versions.agents.pinned", { interpolate: { version: draft.version } }),
				variant: "outline",
				pinned: true
			};
			const label = i18n.baseText("settings.context.skills.versions.agents.latest", { interpolate: { version: draft.version } });
			if (published !== null && published !== void 0 && published !== draft.version) return {
				label,
				variant: "warning",
				pinned: false,
				tooltip: i18n.baseText("settings.context.skills.versions.agents.publishedUses", { interpolate: { version: published } })
			};
			return {
				label,
				variant: "success",
				pinned: false
			};
		}
		/** A draft and a published version of the same agent count once, as `usedByAgents` does. */
		const agents = computed(() => {
			const published = new Map((usage.value?.pins ?? []).map((pin) => [pin.agentId, pin.version]));
			const byId = /* @__PURE__ */ new Map();
			for (const draft of usage.value?.drafts ?? []) byId.set(draft.agentId, {
				agentName: draft.agentName,
				projectId: draft.projectId,
				badge: versionBadge(draft, published.get(draft.agentId))
			});
			for (const pin of usage.value?.pins ?? []) if (!byId.has(pin.agentId)) byId.set(pin.agentId, pin);
			return byId;
		});
		const items = computed(() => {
			const list = [{
				id: USED_BY_HEADER,
				label: i18n.baseText("settings.context.skills.versions.agents.title"),
				header: true
			}, ...[...agents.value].map(([id, agent]) => ({
				id,
				label: agent.agentName,
				icon: {
					type: "icon",
					value: "bot"
				},
				data: agent
			}))];
			const hidden = usage.value?.hiddenAgents ?? 0;
			if (hidden > 0) list.push({
				id: HIDDEN_AGENTS_ITEM,
				label: i18n.baseText("settings.context.skills.agents.hidden", {
					interpolate: { count: hidden },
					adjustToNumber: hidden
				}),
				disabled: true
			});
			return list;
		});
		/** The list row has the count only, so the names load when the menu first opens. */
		async function onOpenChange(open) {
			if (!open || usage.value || loading.value) return;
			loading.value = true;
			try {
				usage.value = (await skillsStore.fetchSkill(props.skill.id)).usedBy;
			} catch (error) {
				showError(error, i18n.baseText("settings.context.skills.error.agents"));
			} finally {
				loading.value = false;
			}
		}
		/** Opens the agent in a new tab, so the skills list keeps its search and page. */
		function onSelect(agentId) {
			const agent = agents.value.get(agentId);
			if (!agent) return;
			const { href } = router.resolve({
				name: AGENT_BUILDER_VIEW,
				params: {
					projectId: agent.projectId,
					agentId
				}
			});
			window.open(href, "_blank", "noopener");
		}
		return (_ctx, _cache) => {
			return props.skill.usedByAgents > 0 ? (openBlock(), createElementBlock("span", {
				key: 0,
				onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
			}, [createVNode(unref(DropdownMenu_default), {
				items: items.value,
				loading: loading.value,
				"loading-item-count": Math.min(props.skill.usedByAgents, 3),
				modal: false,
				placement: "bottom-start",
				"content-test-id": "skill-agents-menu",
				"onUpdate:modelValue": onOpenChange,
				onSelect
			}, {
				"item-trailing": withCtx(({ item }) => [item.data?.badge ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 0,
					content: item.data.badge.tooltip,
					disabled: !item.data.badge.tooltip,
					placement: "top"
				}, {
					default: withCtx(() => [createVNode(unref(N8nBadge_default), {
						variant: item.data.badge.variant,
						"leading-icon": item.data.badge.pinned ? "pin" : void 0,
						size: "xsmall",
						"data-variant": item.data.badge.variant,
						"data-test-id": "skill-agents-version"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.data.badge.label), 1)]),
						_: 2
					}, 1032, [
						"variant",
						"leading-icon",
						"data-variant"
					])]),
					_: 2
				}, 1032, ["content", "disabled"])) : createCommentVNode("", true)]),
				trigger: withCtx(() => [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(_ctx.$style.trigger),
					"aria-label": unref(i18n).baseText("settings.context.skills.agents.label"),
					"data-test-id": "skill-agents-trigger"
				}, [createVNode(unref(N8nText_default), {
					class: normalizeClass(_ctx.$style.count),
					size: "small",
					color: "text-base"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.skill.usedByAgents), 1)]),
					_: 1
				}, 8, ["class"]), createVNode(unref(N8nIcon_default), {
					icon: "chevron-down",
					size: "small",
					color: "text-light"
				})], 10, _hoisted_1$4)]),
				_: 1
			}, 8, [
				"items",
				"loading",
				"loading-item-count"
			])])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	trigger: "_trigger_wmujs_1",
	count: "_count_wmujs_18"
} }]]);
// src/features/settings/context/components/SkillSourceHealth.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$3 = ["aria-label"];
var SkillSourceHealth_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceHealth",
	props: { source: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const variant = computed(() => props.source.health === "delayed" ? "warning" : "danger");
		const lastCheck = computed(() => props.source.lastCheckedAt ? i18n.baseText("settings.context.skills.sources.health.lastChecked", { interpolate: { time: new Date(props.source.lastCheckedAt).toLocaleString(i18n.locale, {
			dateStyle: "medium",
			timeStyle: "short",
			hour12: false
		}) } }) : i18n.baseText("settings.context.skills.sources.health.neverChecked"));
		const details = computed(() => [
			props.source.health !== "connected" ? i18n.baseText(`settings.context.skills.sources.health.${props.source.health}.description`) : null,
			lastCheck.value,
			i18n.baseText("settings.context.skills.sources.health.schedule"),
			props.source.missingSkills?.length ? i18n.baseText("settings.context.skills.sources.health.missingSkills", { interpolate: { names: props.source.missingSkills.join(", ") } }) : null
		].filter(Boolean).join("\n"));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nTooltip_default), { "as-child": "" }, {
				content: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.details) }, toDisplayString(details.value), 3)]),
				default: withCtx(() => [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(_ctx.$style.trigger),
					"aria-label": unref(i18n).baseText(`settings.context.skills.sources.health.${__props.source.health}`),
					"data-test-id": "skill-source-health",
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, [__props.source.health !== "connected" ? (openBlock(), createBlock(unref(N8nBadge_default), {
					key: 0,
					variant: variant.value,
					"data-test-id": "skill-source-health-badge"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(`settings.context.skills.sources.health.${__props.source.health}`)), 1)]),
					_: 1
				}, 8, ["variant"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					icon: "info",
					size: "small",
					color: "text-light"
				}))], 10, _hoisted_1$3)]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	trigger: "_trigger_njhnx_1",
	details: "_details_njhnx_10"
} }]]);
// src/features/settings/context/components/SkillsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = { "data-test-id": "skills-table" };
var _hoisted_2 = ["id", "onBlur"];
var _hoisted_3 = [
	"aria-expanded",
	"aria-label",
	"aria-describedby",
	"onClick"
];
var _hoisted_4 = ["onClick"];
var _hoisted_5 = ["onClick"];
var _hoisted_6 = { "data-test-id": "skill-group-updates" };
var _hoisted_7 = ["aria-label"];
var SkillsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillsTable",
	props: /*@__PURE__*/ mergeModels({
		skills: {},
		itemsLength: {},
		pageCount: {},
		loading: { type: Boolean },
		showAssistantAvailability: { type: Boolean },
		showEmpty: { type: Boolean },
		showMcpAvailability: { type: Boolean },
		sources: {},
		collapsedSourceIds: {},
		collapsedSources: {},
		sourceRanges: {},
		checkingSourceIds: {},
		focusedSourceId: {}
	}, {
		"tableOptions": { default: () => ({
			page: 0,
			itemsPerPage: 10,
			sortBy: []
		}) },
		"tableOptionsModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"open",
		"timeline",
		"download",
		"toggleSource",
		"checkSource",
		"moveSource",
		"reviewSource",
		"importNewSkills",
		"deleteSource",
		"replaceCredential",
		"stopSyncing",
		"delete",
		"clearFocusedSource",
		"update:options"
	], ["update:tableOptions"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const tableOptions = useModel(__props, "tableOptions");
		const i18n = useI18n();
		const $style = useCssModule();
		const { deleteBlockedReason } = useSkillDeleteRule();
		const usersStore = useUsersStore();
		function actionsFor(skill) {
			const deleteBlocked = deleteBlockedReason(skill);
			return [
				{
					id: "edit",
					label: i18n.baseText(skill.canEdit ? "settings.context.skills.actions.edit" : "settings.context.skills.actions.view"),
					icon: skill.canEdit ? "pencil" : "eye"
				},
				{
					id: "timeline",
					label: i18n.baseText("settings.context.skills.actions.timeline"),
					icon: "history"
				},
				{
					id: "download",
					label: i18n.baseText("settings.context.skills.actions.download"),
					icon: "download"
				},
				...skill.canStopSyncing ? [{
					id: "stopSyncing",
					label: i18n.baseText("settings.context.skills.stopSyncing.action"),
					icon: "unlink"
				}] : [],
				{
					id: "delete",
					label: i18n.baseText("settings.context.skills.actions.delete"),
					icon: "trash-2",
					disabled: deleteBlocked !== void 0,
					tooltip: deleteBlocked,
					customClass: $style.deleteAction
				}
			];
		}
		function onAction(skill, action) {
			if (action === "edit") emit("open", skill);
			else if (action === "timeline") emit("timeline", skill);
			else if (action === "download") emit("download", skill);
			else if (action === "stopSyncing") emit("stopSyncing", skill);
			else emit("delete", skill);
		}
		const sourcesById = computed(() => new Map((props.sources ?? []).map((source) => [source.id, source])));
		const collapsed = computed(() => new Set(props.collapsedSourceIds ?? []));
		const sourceRangesById = computed(() => new Map((props.sourceRanges ?? []).map((range) => [range.sourceId, range])));
		const collapsedSourceCounts = computed(() => new Map((props.collapsedSources ?? []).map(({ sourceId, skillCount }) => [sourceId, skillCount])));
		function groupOf(skill) {
			return skill.sourceId ?? void 0;
		}
		const extraGroups = computed(() => (props.collapsedSources ?? []).map(({ sourceId, index }) => ({
			group: sourceId,
			index
		})));
		/** A source with no synced skills has nothing to fold. */
		function canFold(sourceId) {
			return collapsedSourceCounts.value.get(sourceId) !== 0;
		}
		function sourceNote(sourceId) {
			const range = sourceRangesById.value.get(sourceId);
			if (collapsed.value.has(sourceId)) {
				const count = range?.total ?? collapsedSourceCounts.value.get(sourceId) ?? sourcesById.value.get(sourceId)?.skillCount;
				if (!count) return void 0;
				return i18n.baseText("settings.context.skills.sources.collapsedCount", {
					interpolate: { count: count.toLocaleString(i18n.locale) },
					adjustToNumber: count
				});
			}
			if (!range || range.start === 1 && range.end === range.total) return void 0;
			return i18n.baseText(range.start === range.end ? "settings.context.skills.sources.pagePosition" : "settings.context.skills.sources.pageRange", { interpolate: {
				start: range.start.toLocaleString(i18n.locale),
				end: range.end.toLocaleString(i18n.locale),
				count: range.total.toLocaleString(i18n.locale)
			} });
		}
		function toggleSource(sourceId) {
			if (canFold(sourceId)) emit("toggleSource", sourceId);
		}
		/** `owner/repository · branch`, the one format for a repository everywhere. */
		function sourceName(sourceId) {
			const source = sourcesById.value.get(sourceId);
			if (!source) return i18n.baseText("settings.context.skills.sources.unknown");
			return [source.label, source.ref].filter(Boolean).join(" · ");
		}
		function scopeOf(source) {
			return {
				scope: source.projectId ? "project" : "instance",
				projectId: source.projectId,
				projectName: source.projectName,
				projectType: source.projectType
			};
		}
		/** The updates that wait for review. Users without update rights see no count. */
		function updateCount(source) {
			return source.canReview ? source.updatesAvailable + source.updatesBlocked : 0;
		}
		function sourceActions(source) {
			const items = [];
			if (source.canReview) {
				items.push({
					id: "reviewSkills",
					label: i18n.baseText("settings.context.skills.sources.reviewSkills"),
					icon: "book-open"
				});
				items.push({
					id: "checkNow",
					label: i18n.baseText("settings.context.skills.checkForUpdates.action"),
					icon: "refresh-cw"
				});
			}
			if (source.canMove) items.push({
				id: "changeScope",
				label: i18n.baseText("settings.context.skills.moveSource.action"),
				icon: "folder"
			});
			items.push({
				id: "openInGitHub",
				label: i18n.baseText("settings.context.skills.sources.openInGitHub"),
				icon: "external-link"
			});
			if (source.canReplaceCredential) items.push({
				id: "replaceCredential",
				label: i18n.baseText("settings.context.skills.sources.replaceCredential.action"),
				icon: "key-round"
			});
			if (source.canDelete) items.push({
				id: "deleteSource",
				label: i18n.baseText("settings.context.skills.sources.delete.action"),
				icon: "trash-2",
				variant: "destructive"
			});
			return items;
		}
		function onSourceAction(source, action) {
			if (action === "checkNow") emit("checkSource", source);
			else if (action === "reviewSkills") emit("importNewSkills", source);
			else if (action === "changeScope") emit("moveSource", source);
			else if (action === "deleteSource") emit("deleteSource", source);
			else if (action === "replaceCredential") emit("replaceCredential", source);
			else window.open(source.webUrl, "_blank", "noopener,noreferrer");
		}
		function isNested(skill) {
			return !!props.sources && !!skill.sourceId;
		}
		function groupRowProps(sourceId) {
			return { class: canFold(sourceId) ? $style.groupRowFoldable : void 0 };
		}
		function onGroupClick(_event, { group }) {
			toggleSource(group);
		}
		function onGroupBlur(sourceId) {
			if (props.focusedSourceId === sourceId) emit("clearFocusedSource");
		}
		function onRowClick(_event, payload) {
			emit("open", payload.item);
		}
		const headers = computed(() => [
			{
				title: i18n.baseText("settings.context.skills.columns.skill"),
				key: "name",
				width: 300
			},
			{
				title: i18n.baseText("settings.context.skills.columns.scope"),
				key: "scope",
				width: 220,
				disableSort: true
			},
			{
				title: i18n.baseText("settings.context.skills.columns.agents"),
				key: "usedByAgents",
				width: 110,
				disableSort: true
			},
			{
				title: i18n.baseText("settings.context.skills.columns.createdBy"),
				key: "createdBy",
				width: 220,
				disableSort: true
			},
			{
				title: i18n.baseText("settings.context.skills.columns.updatedAt"),
				key: "updatedAt",
				width: props.sources ? 240 : 130
			},
			{
				title: "",
				key: "actions",
				align: "end",
				width: 64,
				disableSort: true,
				resize: false,
				value: () => void 0
			}
		]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [createVNode(unref(N8nDataTableServer_default), {
				page: tableOptions.value.page,
				"onUpdate:page": _cache[2] || (_cache[2] = ($event) => tableOptions.value.page = $event),
				"items-per-page": tableOptions.value.itemsPerPage,
				"onUpdate:itemsPerPage": _cache[3] || (_cache[3] = ($event) => tableOptions.value.itemsPerPage = $event),
				"sort-by": tableOptions.value.sortBy,
				headers: headers.value,
				items: props.skills,
				"items-length": props.itemsLength,
				"page-count": props.pageCount,
				loading: props.loading,
				"page-sizes": unref(PREFERENCES_PAGE_SIZES),
				"row-props": { class: unref($style).row },
				"group-by": props.sources ? groupOf : void 0,
				"extra-groups": extraGroups.value,
				"collapsed-groups": props.collapsedSourceIds ?? [],
				"group-row-props": groupRowProps,
				"pin-columns": props.sources ? 1 : 0,
				"pin-end-columns": props.sources ? 2 : 0,
				"onUpdate:options": _cache[4] || (_cache[4] = ($event) => emit("update:options", $event)),
				"onClick:row": onRowClick,
				"onClick:group": onGroupClick
			}, createSlots({
				[`group.name`]: withCtx(({ group }) => [createBaseVNode("div", {
					id: `skill-source-${group}`,
					tabindex: "-1",
					class: normalizeClass([unref($style).group, props.focusedSourceId === group && unref($style).groupFocused]),
					"data-test-id": "skill-group-header",
					onBlur: ($event) => onGroupBlur(group)
				}, [
					canFold(group) ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: normalizeClass(unref($style).groupToggle),
						"aria-expanded": !collapsed.value.has(group),
						"aria-label": sourceName(group),
						"aria-describedby": sourceNote(group) ? `skill-source-count-${group}` : void 0,
						"data-test-id": "skill-group-toggle",
						onClick: withModifiers(($event) => toggleSource(group), ["stop"])
					}, [createVNode(unref(N8nIcon_default), {
						icon: collapsed.value.has(group) ? "chevron-right" : "chevron-down",
						size: "small",
						color: "text-light"
					}, null, 8, ["icon"])], 10, _hoisted_3)) : (openBlock(), createElementBlock("span", {
						key: 1,
						class: normalizeClass(unref($style).groupToggleSpace)
					}, null, 2)),
					createVNode(unref(N8nIcon_default), {
						icon: "git-branch",
						size: "small",
						color: "text-light"
					}),
					createBaseVNode("div", { class: normalizeClass(unref($style).groupLabel) }, [createVNode(unref(N8nText_default), {
						size: "small",
						color: "text-dark",
						bold: "",
						class: normalizeClass(unref($style).groupTitle),
						title: sourceName(group),
						"data-test-id": "skill-group-title"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(sourceName(group)), 1)]),
						_: 2
					}, 1032, ["class", "title"]), !canFold(group) ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						size: "xsmall",
						color: "text-light",
						class: normalizeClass(unref($style).groupNote),
						"data-test-id": "skill-group-empty"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.noSyncedSkills")), 1)]),
						_: 1
					}, 8, ["class"])) : sourceNote(group) ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						id: `skill-source-count-${group}`,
						size: "xsmall",
						color: "text-light",
						class: normalizeClass(unref($style).groupNote),
						"data-test-id": "skill-group-count"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(sourceNote(group)), 1)]),
						_: 2
					}, 1032, ["id", "class"])) : createCommentVNode("", true)], 2)
				], 42, _hoisted_2)]),
				[`group.scope`]: withCtx(({ group }) => [sourcesById.value.get(group) ? (openBlock(), createBlock(SkillScopeBadge_default, {
					key: 0,
					skill: scopeOf(sourcesById.value.get(group)),
					"project-icon": sourcesById.value.get(group).projectIcon
				}, null, 8, ["skill", "project-icon"])) : createCommentVNode("", true)]),
				[`group.updatedAt`]: withCtx(({ group }) => [sourcesById.value.get(group) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(unref($style).sourceStatus)
				}, [
					createVNode(SkillSourceHealth_default, { source: sourcesById.value.get(group) }, null, 8, ["source"]),
					props.checkingSourceIds?.includes(group) ? (openBlock(), createBlock(unref(N8nSpinner_default), {
						key: 0,
						size: "small",
						"data-test-id": "skill-group-checking"
					})) : createCommentVNode("", true),
					sourcesById.value.get(group).canReview && sourcesById.value.get(group).newSkillsAvailable > 0 ? (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: normalizeClass(unref($style).updateButton),
						"data-test-id": "skill-group-review-new",
						"data-attr": "skill-group-review-new",
						onClick: withModifiers(($event) => emit("importNewSkills", sourcesById.value.get(group)), ["stop"])
					}, [createVNode(unref(N8nBadge_default), {
						variant: "outline",
						"data-test-id": "skill-group-new"
					}, {
						leading: withCtx(() => [createVNode(unref(N8nStatusDot_default), {
							variant: "success",
							"data-test-id": "skill-group-new-dot"
						})]),
						default: withCtx(() => [createTextVNode(" " + toDisplayString(unref(i18n).baseText("settings.context.skills.sources.new", { interpolate: { count: sourcesById.value.get(group).newSkillsAvailable } })), 1)]),
						_: 2
					}, 1024)], 10, _hoisted_4)) : createCommentVNode("", true),
					!props.checkingSourceIds?.includes(group) && updateCount(sourcesById.value.get(group)) > 0 ? (openBlock(), createElementBlock("button", {
						key: 2,
						type: "button",
						class: normalizeClass(unref($style).updateButton),
						"data-test-id": "skill-group-review-updates",
						"data-attr": "skill-group-review-updates",
						onClick: withModifiers(($event) => emit("reviewSource", sourcesById.value.get(group)), ["stop"])
					}, [createVNode(unref(N8nBadge_default), { variant: "outline" }, {
						leading: withCtx(() => [createVNode(unref(N8nStatusDot_default), {
							variant: sourcesById.value.get(group).updatesAvailable > 0 ? "warning" : "danger",
							"data-test-id": "skill-group-update-status"
						}, null, 8, ["variant"])]),
						default: withCtx(() => [createBaseVNode("span", _hoisted_6, toDisplayString(unref(i18n).baseText(sourcesById.value.get(group).updatesAvailable > 0 ? "settings.context.skills.sources.updates" : "settings.context.skills.sources.updatesBlocked", {
							interpolate: { count: updateCount(sourcesById.value.get(group)) },
							adjustToNumber: updateCount(sourcesById.value.get(group))
						})), 1)]),
						_: 2
					}, 1024)], 10, _hoisted_5)) : createCommentVNode("", true)
				], 2)) : createCommentVNode("", true)]),
				[`group.actions`]: withCtx(({ group }) => [sourcesById.value.get(group) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(unref($style).actions),
					"data-test-id": "skill-group-actions",
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, [createVNode(unref(N8nActionDropdown_default), {
					items: sourceActions(sourcesById.value.get(group)),
					"aria-label": unref(i18n).baseText("settings.context.skills.sources.actions", { interpolate: { source: sourceName(group) } }),
					placement: "bottom-end",
					onSelect: (action) => onSourceAction(sourcesById.value.get(group), action)
				}, null, 8, [
					"items",
					"aria-label",
					"onSelect"
				])], 2)) : createCommentVNode("", true)]),
				[`item.name`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass([unref($style).skillCell, isNested(item) && unref($style).nested]) }, [createBaseVNode("div", { class: normalizeClass(unref($style).skillTitle) }, [
					createVNode(unref(N8nText_default), {
						size: "medium",
						color: "text-dark",
						"data-test-id": "skill-name"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
						_: 2
					}, 1024),
					props.showAssistantAvailability && item.availableToAssistant ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 0,
						content: unref(i18n).baseText("settings.context.skills.assistant.label")
					}, {
						default: withCtx(() => [createVNode(unref(N8nBadge_default), {
							variant: "secondary",
							"leading-icon": "n8n-assistant",
							"data-test-id": "skill-assistant-badge"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.assistant.badge")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["content"])) : createCommentVNode("", true),
					props.showMcpAvailability && item.availableToMCP ? (openBlock(), createBlock(unref(N8nTooltip_default), {
						key: 1,
						placement: "right",
						content: unref(i18n).baseText("settings.context.skills.modal.mcp.label")
					}, {
						default: withCtx(() => [createBaseVNode("span", {
							role: "img",
							"aria-label": unref(i18n).baseText("settings.context.skills.modal.mcp.label"),
							"data-test-id": "skill-available-to-mcp-icon"
						}, [createVNode(unref(N8nIcon_default), {
							icon: "mcp",
							size: "medium",
							color: "text-light"
						})], 8, _hoisted_7)]),
						_: 1
					}, 8, ["content"])) : createCommentVNode("", true)
				], 2), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					class: normalizeClass(unref($style).description)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.description), 1)]),
					_: 2
				}, 1032, ["class"])], 2)]),
				[`item.scope`]: withCtx(({ item }) => [createVNode(SkillScopeBadge_default, { skill: item }, null, 8, ["skill"])]),
				[`item.usedByAgents`]: withCtx(({ item }) => [createVNode(SkillAgentsCell_default, { skill: item }, null, 8, ["skill"])]),
				[`item.createdBy`]: withCtx(({ item }) => [item.createdBy ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(unref($style).creator),
					"data-test-id": "skill-created-by"
				}, [createVNode(unref(N8nUserInfo_default), {
					"first-name": item.createdBy.firstName,
					"last-name": item.createdBy.lastName,
					email: item.createdBy.email,
					"is-current-user": item.createdBy.id === unref(usersStore).currentUserId,
					"hide-avatar": ""
				}, null, 8, [
					"first-name",
					"last-name",
					"email",
					"is-current-user"
				])], 2)) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "small",
					color: "text-light",
					"data-test-id": "skill-created-by-none"
				}, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" — ", -1)])]),
					_: 1
				}))]),
				[`item.updatedAt`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					"data-test-id": "skill-updated-at"
				}, {
					default: withCtx(() => [createVNode(TimeAgo_default, { date: item.updatedAt }, null, 8, ["date"])]),
					_: 2
				}, 1024)]),
				[`item.actions`]: withCtx(({ item }) => [createBaseVNode("div", {
					class: normalizeClass(unref($style).actions),
					"data-test-id": "skill-actions",
					onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
				}, [createVNode(unref(N8nActionDropdown_default), {
					items: actionsFor(item),
					placement: "bottom-end",
					onSelect: (action) => onAction(item, action)
				}, null, 8, ["items", "onSelect"])], 2)]),
				_: 2
			}, [props.showEmpty ? {
				name: "cover",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "empty")]),
				key: "0"
			} : void 0]), 1032, [
				"page",
				"items-per-page",
				"sort-by",
				"headers",
				"items",
				"items-length",
				"page-count",
				"loading",
				"page-sizes",
				"row-props",
				"group-by",
				"extra-groups",
				"collapsed-groups",
				"pin-columns",
				"pin-end-columns"
			])]);
		};
	}
}), [["__cssModules", { "$style": {
	deleteAction: "_deleteAction_io8tx_7",
	skillCell: "_skillCell_io8tx_11",
	creator: "_creator_io8tx_18",
	skillTitle: "_skillTitle_io8tx_23",
	description: "_description_io8tx_30",
	actions: "_actions_io8tx_36",
	row: "_row_io8tx_41",
	nested: "_nested_io8tx_45",
	group: "_group_io8tx_49",
	groupFocused: "_groupFocused_io8tx_63",
	groupLabel: "_groupLabel_io8tx_69",
	groupTitle: "_groupTitle_io8tx_76",
	groupNote: "_groupNote_io8tx_83",
	groupToggle: "_groupToggle_io8tx_88",
	groupToggleSpace: "_groupToggleSpace_io8tx_96",
	groupRowFoldable: "_groupRowFoldable_io8tx_101",
	updateButton: "_updateButton_io8tx_105",
	sourceStatus: "_sourceStatus_io8tx_115"
} }]]);
// src/features/settings/context/components/SkillSourceDeleteDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = { key: 0 };
var SkillSourceDeleteDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceDeleteDialog",
	props: { source: {} },
	emits: ["close", "deleted"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const skillsStore = useSkillsStore();
		const { showError, showMessage } = useToast();
		/** The action that runs, so that only its button shows progress. */
		const pending = ref();
		const block = ref();
		async function deleteSource(keepSkills = false) {
			if (pending.value || !props.source.canDelete) return;
			pending.value = keepSkills ? "keep" : "delete";
			try {
				if (keepSkills) await skillsStore.deleteSource(props.source.id, { keepSkills: true });
				else await skillsStore.deleteSource(props.source.id);
				showMessage({
					title: i18n.baseText(keepSkills ? "settings.context.skills.sources.delete.keep.success" : "settings.context.skills.sources.delete.success"),
					type: "success"
				});
				emit("deleted");
			} catch (error) {
				const parsed = skillSourceDeleteBlockSchema.safeParse(error instanceof ResponseError && error.httpStatusCode === 409 ? error.meta : void 0);
				if (parsed.success) block.value = parsed.data;
				else showError(error, i18n.baseText("settings.context.skills.sources.delete.error"));
			} finally {
				pending.value = void 0;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				header: unref(i18n).baseText(block.value ? "settings.context.skills.sources.delete.blocked.title" : "settings.context.skills.sources.delete.title"),
				"data-test-id": "skill-source-delete-dialog",
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => !$event && !pending.value && emit("close"))
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), {
					"aria-live": "polite",
					class: normalizeClass(_ctx.$style.message)
				}, {
					default: withCtx(() => [
						block.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
							createVNode(unref(N8nText_default), { tag: "p" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.delete.blocked.message")), 1)]),
								_: 1
							}),
							block.value.agents.length ? (openBlock(), createElementBlock("ul", _hoisted_1$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(block.value.agents, (agent) => {
								return openBlock(), createElementBlock("li", { key: agent.agentId }, toDisplayString(agent.agentName) + " · " + toDisplayString(agent.projectName), 1);
							}), 128))])) : createCommentVNode("", true),
							block.value.hiddenAgents ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 1,
								tag: "p"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.agents.hidden", {
									interpolate: { count: block.value.hiddenAgents },
									adjustToNumber: block.value.hiddenAgents
								})), 1)]),
								_: 1
							})) : createCommentVNode("", true)
						], 64)) : (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.delete.message", {
								interpolate: {
									source: __props.source.label,
									count: __props.source.skillCount
								},
								adjustToNumber: __props.source.skillCount
							})), 1)]),
							_: 1
						})),
						__props.source.skillCount ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 2,
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.delete.keep.message")), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						__props.source.skillCount ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 3,
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.stopSyncing.confirm.keep", { adjustToNumber: __props.source.skillCount })), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						__props.source.skillCount ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 4,
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.stopSyncing.confirm.updates")), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [
						createVNode(unref(N8nButton_default), {
							variant: "outline",
							disabled: !!pending.value,
							onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(block.value ? "generic.close" : "generic.cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						__props.source.skillCount ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 0,
							variant: "outline",
							loading: pending.value === "keep",
							disabled: !!pending.value || !__props.source.canDelete,
							onClick: _cache[1] || (_cache[1] = ($event) => deleteSource(true))
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.stopSyncing.action")), 1)]),
							_: 1
						}, 8, ["loading", "disabled"])) : createCommentVNode("", true),
						!block.value ? (openBlock(), createBlock(unref(N8nButton_default), {
							key: 1,
							variant: "destructive",
							loading: pending.value === "delete",
							disabled: !!pending.value || !__props.source.canDelete,
							onClick: _cache[2] || (_cache[2] = ($event) => deleteSource())
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText(__props.source.skillCount ? "settings.context.skills.sources.delete.skills" : "settings.context.skills.sources.delete.action")), 1)]),
							_: 1
						}, 8, ["loading", "disabled"])) : createCommentVNode("", true)
					]),
					_: 1
				})]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__cssModules", { "$style": { message: "_message_1dkxt_2" } }]]);
// src/features/settings/context/components/SkillSourceCredentialDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var SkillSourceCredentialDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillSourceCredentialDialog",
	props: { source: {} },
	emits: ["close", "replaced"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const store = useSkillsStore();
		const { showError, showMessage } = useToast();
		const { reasonText } = useSkillSourceReasons();
		const credentials = ref([]);
		const credentialId = ref("");
		const loading = ref(true);
		const saving = ref(false);
		const errorText = ref("");
		const items = computed(() => credentials.value.map(({ id, name }) => ({
			value: id,
			label: name
		})));
		let isOpen = true;
		onBeforeUnmount(() => {
			isOpen = false;
		});
		onMounted(async () => {
			try {
				credentials.value = await store.fetchReplacementCredentials(props.source);
			} catch (error) {
				if (isOpen) showError(error, i18n.baseText("settings.context.skills.connect.credential.error.load"));
			} finally {
				loading.value = false;
			}
		});
		function onSelect(value) {
			credentialId.value = typeof value === "string" ? value : "";
			errorText.value = "";
		}
		async function replace() {
			if (saving.value || !credentialId.value || !props.source.canReplaceCredential) return;
			saving.value = true;
			errorText.value = "";
			try {
				await store.replaceSourceCredential(props.source, credentialId.value);
				showMessage({
					title: i18n.baseText("settings.context.skills.sources.replaceCredential.success"),
					type: "success"
				});
				emit("replaced");
			} catch (error) {
				const reason = error instanceof ResponseError ? error.meta?.reason : void 0;
				errorText.value = reason ? reasonText(reason, void 0, { withCredential: true }) : i18n.baseText("settings.context.skills.sources.replaceCredential.error");
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				header: unref(i18n).baseText("settings.context.skills.sources.replaceCredential.action"),
				"data-test-id": "skill-source-credential-dialog",
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => !$event && !saving.value && emit("close"))
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("form", {
						id: "replace-source-credential",
						class: normalizeClass(_ctx.$style.form),
						onSubmit: withModifiers(replace, ["prevent"])
					}, [
						createVNode(unref(N8nText_default), { tag: "p" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.replaceCredential.message", { interpolate: { source: __props.source.label } })), 1)]),
							_: 1
						}),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("settings.context.skills.connect.credential.label"),
							"input-name": "source-replacement-credential"
						}, {
							default: withCtx(() => [createVNode(unref(Select_default), {
								id: "source-replacement-credential",
								"model-value": credentialId.value,
								items: items.value,
								disabled: loading.value || saving.value,
								placeholder: unref(i18n).baseText("settings.context.skills.sources.replaceCredential.placeholder"),
								"data-test-id": "skill-source-credential-select",
								"onUpdate:modelValue": onSelect
							}, null, 8, [
								"model-value",
								"items",
								"disabled",
								"placeholder"
							])]),
							_: 1
						}, 8, ["label"]),
						!loading.value && !credentials.value.length ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							tag: "p"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.replaceCredential.empty")), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						errorText.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							role: "alert",
							color: "danger"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(errorText.value), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					], 34)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						disabled: saving.value,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
						_: 1
					}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
						type: "submit",
						form: "replace-source-credential",
						disabled: loading.value || !credentialId.value,
						loading: saving.value,
						"data-test-id": "skill-source-credential-save",
						"data-attr": "skill-source-credential-save"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.sources.replaceCredential.action")), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__cssModules", { "$style": { form: "_form_1o8s8_1" } }]]);
// src/features/settings/context/components/SkillZipImportDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["id", "for"];
var SkillZipImportDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillZipImportDialog",
	props: {
		skills: {},
		scopeOptions: {},
		telemetry: {}
	},
	emits: ["close", "imported"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const skillsStore = useSkillsStore();
		const scopeLabelId = useId();
		const selectionErrorId = useId();
		const selectionError = ref(false);
		const review = useTemplateRef("review");
		/** The skills still to import. A failed import keeps only the skills that did not come in. */
		const pending = ref(props.skills);
		const selected = ref(props.skills.map(({ location }) => location));
		const discovery = computed(() => ({
			truncated: false,
			skills: pending.value.map(({ location, skill }) => ({
				key: location,
				location,
				name: skill.name,
				description: skill.description,
				previewFiles: [{
					path: "SKILL.md",
					text: agentSkillToMarkdown(skill)
				}, ...(skill.references ?? []).map(({ path, content }) => ({
					path,
					text: content
				}))],
				skippedFiles: [],
				previewTruncated: false,
				nameTaken: false,
				error: null,
				check: null,
				webUrl: ""
			}))
		}));
		const scope = ref(props.scopeOptions[0]?.value ?? "");
		const importing = ref(false);
		const error = ref("");
		const scopeItems = computed(() => props.scopeOptions.map(toScopeItem));
		function failureReason(cause) {
			if (isSkillNameTakenError(cause)) return i18n.baseText("settings.context.skills.error.nameTaken");
			return cause instanceof Error && cause.message ? cause.message : i18n.baseText("settings.context.skills.error.save");
		}
		async function importSkills() {
			if (importing.value || !scope.value) return;
			if (!selected.value.length) {
				selectionError.value = true;
				await nextTick();
				review.value?.focus();
				return;
			}
			importing.value = true;
			error.value = "";
			const failed = [];
			let imported = 0;
			for (const entry of pending.value) {
				if (!selected.value.includes(entry.location)) continue;
				try {
					await skillsStore.createSkill({
						...parseScope(scope.value),
						skill: entry.skill,
						method: "upload",
						telemetry: props.telemetry
					});
					imported++;
				} catch (cause) {
					failed.push({
						entry,
						reason: failureReason(cause)
					});
				}
			}
			importing.value = false;
			if (imported > 0) emit("imported", imported);
			if (failed.length === 0) {
				emit("close");
				return;
			}
			pending.value = failed.map(({ entry }) => entry);
			selected.value = pending.value.map(({ location }) => location);
			error.value = i18n.baseText("settings.context.skills.zipImport.failed", { interpolate: { names: failed.map(({ entry, reason }) => i18n.baseText("settings.context.skills.connect.failed.item", { interpolate: {
				name: entry.skill.name,
				reason
			} })).join(", ") } });
		}
		function close() {
			if (!importing.value) emit("close");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				size: "full",
				"container-class": _ctx.$style.wide,
				header: unref(i18n).baseText("settings.context.skills.zipImport.title"),
				"data-test-id": "skill-zip-import-dialog",
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => !$event && close())
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createVNode(unref(N8nText_default), { tag: "p" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.zipImport.description")), 1)]),
							_: 1
						}),
						createBaseVNode("div", { class: normalizeClass(_ctx.$style.field) }, [createBaseVNode("label", {
							id: unref(scopeLabelId),
							for: `${unref(scopeLabelId)}-select`
						}, [createVNode(unref(N8nText_default), { bold: "" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.connect.scope.label")), 1)]),
							_: 1
						})], 8, _hoisted_1), createVNode(unref(Select_default), {
							id: `${unref(scopeLabelId)}-select`,
							"aria-labelledby": unref(scopeLabelId),
							"model-value": scope.value,
							items: scopeItems.value,
							disabled: importing.value,
							"data-test-id": "skill-zip-import-scope",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => scope.value = String($event ?? ""))
						}, null, 8, [
							"id",
							"aria-labelledby",
							"model-value",
							"items",
							"disabled"
						])], 2),
						error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							theme: "danger",
							role: "alert"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(error.value), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						selectionError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 1,
							id: unref(selectionErrorId),
							tag: "p",
							color: "danger"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.zipImport.selectionRequired")), 1)]),
							_: 1
						}, 8, ["id"])) : createCommentVNode("", true),
						createVNode(SkillSourceReview_default, {
							ref_key: "review",
							ref: review,
							selected: selected.value,
							"onUpdate:selected": [_cache[1] || (_cache[1] = ($event) => selected.value = $event), _cache[2] || (_cache[2] = ($event) => selectionError.value = false)],
							role: "group",
							tabindex: "-1",
							"aria-label": unref(i18n).baseText("settings.context.skills.title"),
							"aria-invalid": selectionError.value || void 0,
							"aria-describedby": selectionError.value ? unref(selectionErrorId) : void 0,
							discovery: discovery.value,
							unscanned: "",
							disabled: importing.value,
							"scope-label": __props.scopeOptions.find((option) => option.value === scope.value)?.label ?? "",
							"project-id": unref(parseScope)(scope.value).projectId ?? null
						}, null, 8, [
							"selected",
							"aria-label",
							"aria-invalid",
							"aria-describedby",
							"discovery",
							"disabled",
							"scope-label",
							"project-id"
						])
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						disabled: importing.value,
						onClick: close
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
						_: 1
					}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
						loading: importing.value,
						disabled: importing.value || !scope.value,
						"data-test-id": "skill-zip-import-submit",
						"data-attr": "skill-zip-import-submit",
						onClick: importSkills
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.zipImport.submit")), 1)]),
						_: 1
					}, 8, ["loading", "disabled"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["container-class", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	wide: "_wide_ip3lk_1",
	body: "_body_ip3lk_5",
	field: "_field_ip3lk_11"
} }]]);
// src/features/settings/context/views/SettingsSkillsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var INSTANCE_SCOPE = "instance";
var SettingsSkillsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsSkillsView",
	setup(__props) {
		const FILTER_KEYS = [
			"scope",
			"agentId",
			"createdById",
			"sourceIds"
		];
		const NO_FILTERS = {
			scope: "",
			agentId: "",
			createdById: "",
			sourceIds: []
		};
		const SkillCatalog = defineAsyncComponent(async () => await __vitePreload(() => import("./SkillCatalog-D-0FyMuJ.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9])));
		const i18n = useI18n();
		const $style = useCssModule();
		const router = useRouter();
		const route = useRoute();
		const documentTitle = useDocumentTitle();
		const message = useMessage();
		const uiStore = useUIStore();
		const projectsStore = useProjectsStore();
		const skillsStore = useSkillsStore();
		const settingsStore = useSettingsStore();
		const sourceControlStore = useSourceControlStore();
		const isProtectedInstance = computed(() => sourceControlStore.preferences.branchReadOnly);
		const assistantSkillsEnabled = computed(() => settingsStore.moduleSettings["instance-ai"]?.enabled === true);
		const posthogStore = usePostHog();
		const { deleteBlockedReason } = useSkillDeleteRule();
		const telemetry = useTelemetry();
		const skillTelemetry = useSkillTelemetry(route.query.skillsFrom);
		const { showError, showMessage } = useToast();
		const { scopeDisplay } = useSkillScopeDisplay();
		const { failedSkillReason, reasonText } = useSkillSourceReasons();
		const skillSyncEnabled = useSkillSyncEnabled();
		const rbacStore = useRBACStore();
		const canManageSkillSync = computed(() => rbacStore.hasScope("skill:manage"));
		const skillSyncManagedByEnv = computed(() => settingsStore.moduleSettings.skills?.skillSyncManagedByEnv === true);
		const skillSyncSaving = ref(false);
		async function isSkillSyncTurnedOff() {
			await settingsStore.getModuleSettings().catch(() => void 0);
			return !skillSyncEnabled.value;
		}
		async function onSkillSyncEnabledChange(enabled) {
			skillSyncSaving.value = true;
			try {
				await skillsStore.setSkillSyncEnabled(enabled);
			} catch (error) {
				showError(error, i18n.baseText("settings.context.skills.skillSync.saveError"));
			} finally {
				skillSyncSaving.value = false;
			}
		}
		const { showRecommendedSkills, showDiscovery, hasVariant: hasRecommendedSkillsVariant, trackExposure: trackRecommendedSkillsExposure, trackSkillAdded: trackRecommendedSkillAdded, forgetDeletedSkill: forgetDeletedRecommendedSkill } = useRecommendedSkillsExperiment();
		const catalogTargets = computed(getSkillCatalogTargets);
		const catalogEnabled = computed(() => skillSyncEnabled.value && showDiscovery.value && catalogTargets.value.length > 0);
		const connectOpen = ref(false);
		const catalogPreset = ref();
		const catalogSourcesState = ref("loading");
		const connectTelemetry = ref();
		const activeView = computed(() => catalogEnabled.value && (route.query.view === "discover" || typeof route.query.catalogSkill === "string") ? "discover" : "installed");
		const catalogDetailOpen = computed(() => catalogEnabled.value && activeView.value === "discover" && !!route.query.catalogSkill);
		const viewTabs = computed(() => [{
			value: "installed",
			label: i18n.baseText("settings.context.skills.catalog.installed")
		}, {
			value: "discover",
			label: i18n.baseText("settings.context.skills.catalog.discover")
		}]);
		async function onViewChange(view) {
			if (view === activeView.value) return;
			await router.push({ query: { view } });
		}
		function onCatalogSelect(entry) {
			if (uploadBusy.value) return;
			dropPendingUpload();
			connectTelemetry.value = skillTelemetry.startAdding("discover_detail", { catalog_skill_id: entry.id });
			catalogPreset.value = {
				name: entry.name,
				description: i18n.baseText(entry.descriptionKey),
				url: entry.url,
				location: entry.location
			};
			connectOpen.value = true;
		}
		const movingSource = ref(null);
		const focusedSourceId = ref(null);
		const recommendedOpen = ref(false);
		const sourceToDelete = ref();
		const sourceToReplaceCredential = ref();
		const usersStore = useUsersStore();
		const defaultTableOptions = {
			page: 0,
			itemsPerPage: 10,
			sortBy: CONTEXT_DEFAULT_SORT_BY
		};
		const tableOptions = useLocalStorage(() => `n8n-skills-pagination:${usersStore.currentUserId ?? "anonymous"}`, { ...defaultTableOptions }, {
			listenToStorageChanges: false,
			serializer: {
				read(value) {
					const saved = JSON.parse(value);
					if (!isRecord(saved)) return { ...defaultTableOptions };
					return {
						page: typeof saved.page === "number" && Number.isSafeInteger(saved.page) && saved.page >= 0 ? saved.page : 0,
						itemsPerPage: typeof saved.itemsPerPage === "number" && PREFERENCES_PAGE_SIZES.includes(saved.itemsPerPage) ? saved.itemsPerPage : 10,
						sortBy: CONTEXT_DEFAULT_SORT_BY
					};
				},
				write: ({ page, itemsPerPage }) => JSON.stringify({
					page,
					itemsPerPage
				})
			}
		});
		const search = ref("");
		const filters = ref({ ...NO_FILTERS });
		const agentOptions = ref([]);
		const selectedAgent = ref(null);
		const agentsLoading = ref(false);
		const agentFilterOptions = computed(() => selectedAgent.value && !agentOptions.value.some((agent) => agent.id === selectedAgent.value?.id) ? [selectedAgent.value, ...agentOptions.value] : agentOptions.value);
		const creators = ref([]);
		const loadFailed = ref(false);
		const mcpSkillsEnabled = computed(() => posthogStore.isFeatureEnabled(MCP_SKILLS_EXTENSION_FLAG));
		const loadedFiltered = ref(false);
		const hasLoaded = ref(false);
		const showLoading = computed(() => skillsStore.loading && !hasLoaded.value);
		const emptyState = computed(() => {
			if (!hasLoaded.value || loadFailed.value || skillsStore.count > 0) return "none";
			return loadedFiltered.value ? "noResults" : "noSkills";
		});
		const scopeFilterOptions = computed(() => [["instance", "settings.context.skills.filter.instance"], ["project", "settings.context.skills.filter.project"]].map(([value, key]) => ({
			value,
			label: i18n.baseText(key)
		})));
		/** The name of a creator, or the email when the name is unknown. */
		function creatorLabel(creator) {
			return preferenceUserName(creator) || creator.id;
		}
		const sourceFilterOptions = computed(() => skillsStore.sources.map((source) => {
			const { label: scope } = scopeDisplay({
				...source,
				scope: source.projectId ? "project" : "instance"
			});
			return {
				value: source.id,
				label: `${sourceLineOf(source)} · ${scope}`
			};
		}).sort((a, b) => a.label.localeCompare(b.label)));
		function scopeQuery(scope) {
			const parsed = skillScopeSchema.safeParse(scope);
			return parsed.success ? { scope: parsed.data } : {};
		}
		function listQuery(page, itemsPerPage) {
			const term = search.value.trim();
			const { scope, agentId, createdById, sourceIds } = filters.value;
			const sortBy = toSortOption(tableOptions.value.sortBy, SKILLS_SORT_OPTIONS);
			return {
				skip: page * itemsPerPage,
				take: itemsPerPage,
				...term ? { search: term } : {},
				...scopeQuery(scope),
				...agentId ? { agentId } : {},
				...createdById ? { createdById } : {},
				...sortBy ? { sortBy } : {},
				...skillSyncEnabled.value ? {
					groupBy: "source",
					page,
					...sourceIds.length > 0 ? { sourceIds: sourceIds.join(",") } : {},
					...collapsedSourceIds.value.length > 0 ? { collapsedSourceIds: collapsedSourceIds.value.join(",") } : {}
				} : {}
			};
		}
		/**
		* Where a new skill can live: the instance, the personal project and the team projects
		* that the user may write to.
		*/
		const scopeOptions = computed(() => {
			if (isProtectedInstance.value) return [];
			const options = [];
			if (canWriteInstanceSkillScope()) options.push({
				value: INSTANCE_SCOPE,
				label: i18n.baseText("settings.context.skills.scope.instance"),
				icon: "globe",
				target: { projectId: null }
			});
			const personalProject = projectsStore.personalProject;
			if (personalProject && canWriteProjectSkillScope(personalProject.id)) options.push({
				value: `${PROJECT_SCOPE_PREFIX}${personalProject.id}`,
				label: i18n.baseText("settings.context.skills.scope.personalProject"),
				icon: "user",
				projectIcon: personalProject.icon,
				target: { projectId: personalProject.id }
			});
			for (const project of projectsStore.myProjects) {
				if (project.type !== "team" || !canWriteProjectSkillScope(project.id)) continue;
				options.push({
					value: `${PROJECT_SCOPE_PREFIX}${project.id}`,
					label: project.name ?? project.id,
					icon: "layers",
					projectIcon: project.icon,
					target: { projectId: project.id }
				});
			}
			return options;
		});
		const catalogScopeOptions = computed(() => {
			if (catalogSourcesState.value !== "ready") return [];
			const installedScopes = skillsStore.sources.filter((source) => source.catalogSkills?.some((skill) => skill.catalogSkillId === route.query.catalogSkill)).map((source) => source.projectId);
			if (installedScopes.includes(null)) return [];
			return scopeOptions.value.filter(({ target }) => target && catalogTargets.value.includes(target.projectId) && !installedScopes.includes(target.projectId));
		});
		const { next: nextLoad } = useLatestFetch();
		async function load(focusSourceId) {
			const isLatest = nextLoad();
			const { page = 0, itemsPerPage = 10 } = tableOptions.value;
			const query = {
				...listQuery(page, itemsPerPage),
				...focusSourceId ? { focusSourceId } : {}
			};
			const filtered = [
				query.search,
				query.scope,
				query.agentId,
				query.createdById,
				query.sourceIds
			].some((value) => value !== void 0);
			try {
				await skillsStore.fetchSkills(query);
				if (!isLatest()) return;
				const lastPage = Math.max(0, (skillsStore.pageCount ?? Math.ceil(skillsStore.count / itemsPerPage)) - 1);
				if (skillsStore.page !== void 0 && skillsStore.page !== page) tableOptions.value = {
					...tableOptions.value,
					page: skillsStore.page
				};
				if (skillsStore.page === void 0 && page > lastPage) {
					tableOptions.value = {
						...tableOptions.value,
						page: lastPage
					};
					await skillsStore.fetchSkills(listQuery(lastPage, itemsPerPage));
					if (!isLatest()) return;
				}
				loadFailed.value = false;
				loadedFiltered.value = filtered;
			} catch (error) {
				if (!isLatest()) return;
				if (query.groupBy === "source" && await isSkillSyncTurnedOff()) return;
				if (!isLatest()) return;
				loadFailed.value = true;
				showError(error, i18n.baseText("settings.context.skills.error.load"));
			} finally {
				if (isLatest()) hasLoaded.value = true;
			}
		}
		async function onOptionsUpdate(options) {
			tableOptions.value = {
				...options,
				sortBy: keepSortOnClear(tableOptions.value.sortBy, options.sortBy)
			};
			await load();
		}
		/** A new filter starts at the first page. */
		async function resetPage() {
			tableOptions.value = {
				...tableOptions.value,
				page: 0
			};
			await load();
		}
		const onSearch = useDebounceFn(resetPage, getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH));
		async function setFilter(key, value) {
			filters.value = {
				...filters.value,
				[key]: typeof value === "string" ? value : ""
			};
			await resetPage();
		}
		/** Keeps the picked agent, so its name still shows when a later search leaves it out. */
		async function onAgentFilter(value) {
			selectedAgent.value = agentFilterOptions.value.find((agent) => agent.id === value) ?? null;
			await setFilter("agentId", value);
		}
		const { next: nextAgentSearch } = useLatestFetch();
		/** The agent filter searches on the server and lists a capped page of matches. */
		async function searchAgents(term = "") {
			const isLatest = nextAgentSearch();
			agentsLoading.value = true;
			try {
				const agents = await skillsStore.fetchAgents(term.trim() ? { search: term.trim() } : {});
				if (isLatest()) agentOptions.value = agents;
			} catch {} finally {
				if (isLatest()) agentsLoading.value = false;
			}
		}
		const onAgentSearch = useDebounceFn(searchAgents, getDebounceTime(DEBOUNCE_TIME.INPUT.SEARCH));
		const { next: nextCreatorsLoad } = useLatestFetch();
		async function loadCreators() {
			const isLatest = nextCreatorsLoad();
			try {
				const users = await skillsStore.fetchCreators();
				if (!isLatest()) return;
				creators.value = [...users].sort((a, b) => creatorLabel(a).localeCompare(creatorLabel(b)));
			} catch {}
		}
		async function resetFilters() {
			filters.value = { ...NO_FILTERS };
			selectedAgent.value = null;
			await resetPage();
		}
		const initialLoadComplete = ref(false);
		whenever(() => initialLoadComplete.value && activeView.value === "installed", async () => await Promise.all([searchAgents(), loadCreators()]), { once: true });
		function openModal(data) {
			dropPendingUpload();
			uiStore.openModalWithData({
				name: AGENT_SKILL_MODAL_KEY,
				data
			});
		}
		/**
		* Opens the create modal. Without `preset` it starts at the SKILL.md upload step, which also
		* offers "Add manually". The create menu presets the form step, or a skill the user uploaded.
		*/
		function openCreateModal(preset = {}, onCreated, attribution) {
			const options = scopeOptions.value;
			if (options.length === 0) return;
			const createTelemetry = attribution ?? skillTelemetry.startAdding(createEntryPoint());
			openModal({
				...preset,
				scopeOptions: options,
				initialScope: options[0].value,
				...mcpSkillsEnabled.value ? { availableToMCP: false } : {},
				existingSkillNames: [],
				getDefaultName: async (scopeValue) => await skillsStore.fetchNewSkillName({
					...parseScope(scopeValue),
					name: i18n.baseText("agents.builder.skills.defaultName")
				}),
				onConfirm: async ({ skill, scope, method, availableToMCP }) => await onCreate(skill, scope ?? options[0].value, method, availableToMCP, onCreated, createTelemetry)
			});
		}
		function onRecommendedSkillSelect(entryPoint, recommended) {
			openCreateModal({ skill: recommended.skill }, (skillId) => trackRecommendedSkillAdded(recommended.id, skillId, entryPoint), skillTelemetry.startAdding(entryPoint === "empty_state" ? "recommended_empty_state" : "recommended_dialog", { recommended_skill_id: recommended.id }));
		}
		function createEntryPoint() {
			return emptyState.value === "noSkills" ? "skills_empty_state" : "skills_create_menu";
		}
		const uploadBusy = ref(false);
		let pendingUpload = null;
		function dropPendingUpload() {
			pendingUpload = null;
			uploadBusy.value = false;
		}
		onBeforeUnmount(dropPendingUpload);
		const createMenuItems = computed(() => [
			...skillSyncEnabled.value ? [{
				id: "github",
				label: i18n.baseText("settings.context.skills.actions.connectGithub"),
				icon: "git-branch",
				testId: "skills-create-github"
			}] : [],
			{
				id: "uploadFolder",
				label: i18n.baseText("settings.context.skills.actions.uploadFolder"),
				icon: "folder-open",
				testId: "skills-create-upload-folder",
				disabled: uploadBusy.value
			},
			{
				id: "uploadFile",
				label: i18n.baseText("settings.context.skills.actions.uploadSkillFile"),
				icon: "file-text",
				testId: "skills-create-upload-file",
				disabled: uploadBusy.value
			},
			{
				id: "uploadZip",
				label: i18n.baseText("settings.context.skills.actions.uploadZip"),
				icon: "file-archive",
				testId: "skills-create-upload-zip",
				disabled: uploadBusy.value
			},
			{
				id: "manual",
				label: i18n.baseText("settings.context.skills.actions.createManually"),
				icon: "pen",
				testId: "skills-create-manual"
			},
			...showRecommendedSkills.value ? [{
				id: "recommended",
				label: i18n.baseText("experiments.recommendedSkills.menuItem"),
				icon: "sparkles",
				testId: "skills-create-recommended"
			}] : []
		]);
		const recommendedSkillsEligible = computed(() => activeView.value === "installed" && emptyState.value === "noSkills" && skillsStore.collapsedSources.length === 0 && scopeOptions.value.length > 0);
		const showRecommendedEmptyState = computed(() => recommendedSkillsEligible.value && showRecommendedSkills.value);
		watch(() => recommendedSkillsEligible.value && hasRecommendedSkillsVariant.value, (eligible) => {
			if (eligible) trackRecommendedSkillsExposure();
		});
		const emptyStateCreateMenuItems = computed(() => createMenuItems.value.filter(({ id }) => id !== "recommended"));
		const skillFolderInput = useTemplateRef("skillFolderInput");
		const skillFileInput = useTemplateRef("skillFileInput");
		const skillZipInput = useTemplateRef("skillZipInput");
		const { importSkillFiles, importSkillZip } = useAgentSkillImport();
		/** A ZIP with more than one skill: the import dialog lists them. */
		const zipImport = ref();
		function onCreateMenuSelect(action) {
			if (action === "uploadFolder") skillFolderInput.value?.click();
			else if (action === "uploadFile") skillFileInput.value?.click();
			else if (action === "uploadZip") skillZipInput.value?.click();
			else if (action === "manual") openCreateModal({ initialStep: "manual" });
			else {
				dropPendingUpload();
				if (action === "recommended") recommendedOpen.value = true;
				else {
					catalogPreset.value = void 0;
					connectTelemetry.value = skillTelemetry.startAdding(createEntryPoint());
					connectOpen.value = true;
				}
			}
		}
		/**
		* Reads the picked files. One skill opens the form for review. More skills, which only a ZIP
		* can hold, open the import dialog.
		*/
		async function readUpload(event, read) {
			const input = event.target;
			if (!(input instanceof HTMLInputElement)) return;
			const files = Array.from(input.files ?? []);
			input.value = "";
			if (files.length === 0 || uploadBusy.value) return;
			const attribution = skillTelemetry.startAdding(createEntryPoint());
			const request = {};
			pendingUpload = request;
			uploadBusy.value = true;
			try {
				const skills = await read(files);
				if (pendingUpload !== request) return;
				if (skills.length === 1) openCreateModal({
					skill: skills[0].skill,
					initialMethod: "upload"
				}, void 0, attribution);
				else zipImport.value = {
					skills,
					telemetry: attribution
				};
			} catch (error) {
				if (pendingUpload !== request) return;
				showError(new Error(importErrorMessage(error)), i18n.baseText("settings.context.skills.upload.error"));
			} finally {
				if (pendingUpload === request) dropPendingUpload();
			}
		}
		/** The same texts as the upload step in the modal, so both paths read alike. */
		function importErrorMessage(error) {
			if (!(error instanceof AgentSkillImportError)) return i18n.baseText("agents.builder.skills.import.invalidFolder");
			const reason = i18n.baseText(error.i18nKey, { interpolate: error.interpolate });
			if (!error.skillPath) return reason;
			return i18n.baseText("settings.context.skills.upload.zipSkillError", { interpolate: {
				path: error.skillPath,
				reason
			} });
		}
		async function onSkillFilesPicked(event) {
			await readUpload(event, async (files) => [{
				location: "/",
				skill: await importSkillFiles(files)
			}]);
		}
		async function onSkillZipPicked(event) {
			await readUpload(event, async (files) => await importSkillZip(files[0]));
		}
		async function onZipSkillsImported(count) {
			showMessage({
				title: i18n.baseText("settings.context.skills.zipImport.success", {
					interpolate: { count },
					adjustToNumber: count
				}),
				type: "success"
			});
			loadCreators();
			await load();
		}
		function failedNames(failed) {
			return failed.map((item) => i18n.baseText("settings.context.skills.connect.failed.item", { interpolate: {
				name: item.name ?? item.key,
				reason: failedSkillReason(item.reason)
			} })).join(", ");
		}
		/** The imported skills are new rows, so the list reloads. Skills that did not come in are named. */
		async function onSourceConnected({ response, sourceLabel, scopeLabel }) {
			const failed = response.failed.length > 0 ? failedNames(response.failed) : "";
			if (response.imported.length > 0) {
				await onViewChange("installed");
				showMessage({
					title: i18n.baseText("settings.context.skills.connect.success", {
						interpolate: {
							count: response.imported.length,
							scope: scopeLabel,
							repo: sourceLabel
						},
						adjustToNumber: response.imported.length
					}),
					...failed ? { message: i18n.baseText("settings.context.skills.connect.failed", { interpolate: { names: failed } }) } : {},
					type: failed ? "warning" : "success"
				});
			} else showMessage({
				title: i18n.baseText("settings.context.skills.connect.error.connect"),
				message: i18n.baseText("settings.context.skills.connect.failed", { interpolate: { names: failed } }),
				type: "error"
			});
			loadCreators();
			await Promise.all([load(), loadSources()]);
		}
		/**
		* The row is the feedback for a create or a save, as on the preferences page. The list
		* keeps the search and the scope filter, so a skill they hide gets a message instead.
		*/
		function confirmIfHidden(skillId, key) {
			if (skillsStore.skills.some((item) => item.id === skillId)) return;
			showMessage({
				title: i18n.baseText(key === "created" ? "settings.context.skills.create.hidden" : "settings.context.skills.save.hidden"),
				type: "success"
			});
		}
		/**
		* A refused save keeps the modal open, so the user keeps what they typed. A taken name
		* shows on the name field, any other error in a toast.
		*/
		function saveFailed(error) {
			if (isSkillNameTakenError(error)) return {
				saved: false,
				nameError: i18n.baseText("settings.context.skills.error.nameTaken")
			};
			showError(error, i18n.baseText("settings.context.skills.error.save"));
			return { saved: false };
		}
		async function onCreate(skill, scopeValue, method, availableToMCP, onCreated, attribution) {
			let createdId;
			try {
				createdId = (await skillsStore.createSkill({
					...parseScope(scopeValue),
					skill,
					...method ? { method } : {},
					availableToMCP,
					telemetry: attribution
				})).id;
			} catch (error) {
				return saveFailed(error);
			}
			onCreated?.(createdId);
			loadCreators();
			await load();
			confirmIfHidden(createdId, "created");
		}
		/** The value of the scope picker for a saved skill. */
		function scopeValueOf(skill) {
			if (skill.scope === "project" && skill.projectId) return `${PROJECT_SCOPE_PREFIX}${skill.projectId}`;
			return skill.scope;
		}
		/**
		* Why the scope of a saved skill cannot change, if it cannot. A move needs the delete
		* permission where the skill is, because it takes the skill out of that scope. A skill in
		* use can still move: the modal warns about a scope that drops an agent.
		*/
		function scopeLock(detail) {
			if (detail.syncedFrom) return { scopeLockedReason: i18n.baseText("settings.context.skills.synced.scopeLocked", { interpolate: { repo: detail.syncedFrom.label } }) };
			if (!detail.canDelete) return { scopeLockedReason: i18n.baseText("settings.context.skills.modal.scope.noDelete") };
			return {};
		}
		/** `show` opens the editor with the Versions panel. */
		async function openEditModal(item, show) {
			try {
				const detail = await skillsStore.fetchSkill(item.id);
				telemetry.track(TELEMETRY_EVENT.CONTEXT.USER_OPENED_SKILL, {
					skill_id: detail.id,
					scope: detail.scope,
					...detail.projectId ? { project_id: detail.projectId } : {},
					read_only: !detail.canEdit
				});
				const currentValue = scopeValueOf(detail);
				const options = scopeOptions.value.some((option) => option.value === currentValue) ? scopeOptions.value : [{
					value: currentValue,
					...scopeDisplay(detail),
					projectIcon: detail.projectIcon
				}, ...scopeOptions.value];
				let baseSkillHash = detail.skillHash;
				openModal({
					skill: detail.skill,
					skillId: detail.id,
					readOnly: !detail.canEdit,
					...detail.syncedFrom ? { syncedFrom: detail.syncedFrom } : {},
					...assistantSkillsEnabled.value ? { availableToAssistant: detail.availableToAssistant } : {},
					scopeOptions: options,
					initialScope: currentValue,
					projectType: detail.projectType,
					projectIcon: detail.projectIcon,
					...mcpSkillsEnabled.value ? { availableToMCP: detail.availableToMCP } : {},
					...scopeLock(detail),
					usedBy: detail.usedBy,
					existingSkillNames: [],
					latestVersion: detail.latestVersion,
					initialVersionsOpen: show === "versions",
					onDelete: async () => await onDelete(detail, () => uiStore.closeModal(AGENT_SKILL_MODAL_KEY)),
					deleteDisabledReason: deleteBlockedReason(detail),
					...detail.syncedFrom?.canStopSyncing ? { onStopSyncing: async () => await onStopSyncing(detail, () => uiStore.closeModal(AGENT_SKILL_MODAL_KEY)) } : {},
					onConfirm: async ({ skill, scope, availableToAssistant, availableToMCP }) => await onSave(detail.id, detail.syncedFrom ? void 0 : skill, baseSkillHash, scope !== currentValue ? scope : void 0, availableToAssistant, availableToMCP, (skillHash) => baseSkillHash = skillHash)
				});
			} catch (error) {
				showError(error, i18n.baseText("settings.context.skills.error.loadOne"));
			}
		}
		/** Saves the next version. There are no drafts: what the modal shows is what gets saved. */
		/** `newScope` is set when the user picked another scope: the save also moves the skill. */
		/** Without `skill`, the save keeps the content and changes only the other fields. */
		async function onSave(id, skill, baseSkillHash, newScope, availableToAssistant, availableToMCP, onSaved) {
			let created;
			try {
				const saved = await skillsStore.saveSkill(id, {
					...skill ? {
						name: skill.name,
						description: skill.description,
						instructions: skill.instructions,
						references: skill.references ?? []
					} : {},
					baseSkillHash,
					...newScope ? parseScope(newScope) : {},
					...availableToAssistant !== void 0 ? { availableToAssistant } : {},
					availableToMCP
				});
				created = saved.created;
				onSaved?.(saved.skillHash);
			} catch (error) {
				return saveFailed(error);
			}
			if (created || newScope !== void 0 || availableToAssistant !== void 0 || availableToMCP !== void 0) {
				await load();
				confirmIfHidden(id, "saved");
			} else showMessage({
				title: i18n.baseText("settings.context.skills.save.noChanges"),
				type: "info"
			});
		}
		/** The list row has no content, so the download reads the latest version first. */
		async function onDownload(item) {
			try {
				const detail = await skillsStore.fetchSkill(item.id);
				const { blob, fileName, format } = await exportAgentSkill(detail.skill);
				(0, import_FileSaver_min.saveAs)(blob, fileName);
				telemetry.track(TELEMETRY_EVENT.CONTEXT.USER_DOWNLOADED_SKILL, {
					skill_id: detail.id,
					scope: detail.scope,
					...detail.projectId ? { project_id: detail.projectId } : {},
					format
				});
			} catch (error) {
				showError(error, i18n.baseText("settings.context.skills.error.download"));
			}
		}
		/** `onDeleted` runs as soon as the delete succeeds, before the list reloads. */
		async function onDelete(skill, onDeleted) {
			const source = skillsStore.sources.find((item) => skillSyncEnabled.value && item.id === skill.sourceId && item.skillCount === 1 && item.canDelete);
			let removeSource = false;
			const warning = i18n.baseText("settings.context.skills.delete.confirm.message");
			if (await message.confirm(source ? h("div", { class: $style.confirmation }, [h("p", warning), h(Checkbox_default, {
				label: i18n.baseText("settings.context.skills.delete.removeSource", { interpolate: { source: source.label } }),
				"onUpdate:modelValue": (checked) => {
					removeSource = checked;
				}
			})]) : warning, i18n.baseText("settings.context.skills.delete.confirm.title"), {
				type: "warning",
				confirmButtonText: i18n.baseText("settings.context.skills.delete.confirm.button"),
				cancelButtonText: i18n.baseText("settings.context.skills.delete.cancel")
			}) !== "confirm") return;
			try {
				if (source && removeSource) await skillsStore.deleteSource(source.id, { onlySkillId: skill.id });
				else await skillsStore.deleteSkill(skill.id);
				forgetDeletedRecommendedSkill(skill.id);
				onDeleted?.();
				showMessage({
					title: i18n.baseText("settings.context.skills.delete.success"),
					type: "success"
				});
			} catch (error) {
				const block = skillSourceDeleteBlockSchema.safeParse(error instanceof ResponseError && error.httpStatusCode === 409 ? error.meta : void 0);
				if (block.success) {
					const count = block.data.agents.length + block.data.hiddenAgents;
					showMessage({
						title: i18n.baseText("settings.context.skills.error.delete"),
						message: i18n.baseText("settings.context.skills.delete.inUse", {
							interpolate: { count },
							adjustToNumber: count
						}),
						type: "error",
						duration: 0
					});
				} else showError(error, i18n.baseText("settings.context.skills.error.delete"));
			}
			loadCreators();
			await Promise.all([load(), loadSources()]);
		}
		/**
		* The skill keeps its versions and becomes a normal skill that the user can edit. The row
		* menu and the modal both use this. The modal closes, as in the prototype, and the list
		* reloads with the row editable.
		*/
		async function onStopSyncing(skill, onStopped) {
			const name = skill.name;
			if (await message.confirm(h("div", { class: $style.confirmation }, [
				h("p", i18n.baseText("settings.context.skills.stopSyncing.confirm.message", { interpolate: { scope: scopeDisplay(skill).label } })),
				h("p", i18n.baseText("settings.context.skills.stopSyncing.confirm.keep", { adjustToNumber: 1 })),
				h("p", i18n.baseText("settings.context.skills.stopSyncing.confirm.updates"))
			]), i18n.baseText("settings.context.skills.stopSyncing.confirm.title", { interpolate: { name } }), {
				confirmButtonText: i18n.baseText("settings.context.skills.stopSyncing.action"),
				cancelButtonText: i18n.baseText("generic.cancel")
			}) !== "confirm") return;
			try {
				await skillsStore.stopSyncingSkill(skill.id);
			} catch (error) {
				showError(error, i18n.baseText("settings.context.skills.stopSyncing.error"));
				return;
			}
			onStopped?.();
			showMessage({
				title: i18n.baseText("settings.context.skills.stopSyncing.success", { interpolate: { name } }),
				type: "success"
			});
			await Promise.all([load(), loadSources()]);
		}
		/** The sources that the user folded, kept in this browser, so the table opens as it was left. */
		const collapsedSourceIds = useLocalStorage(() => `n8n-skills-collapsed-sources:${usersStore.currentUserId ?? "anonymous"}`, [], { listenToStorageChanges: false });
		/** The sources with a check that runs, so their rows show progress. */
		const checkingSourceIds = ref([]);
		const reviewSource = ref(null);
		/** The source whose new skills the import dialog shows. */
		const importSource = ref(null);
		function onReviewConnectedSource(source) {
			connectOpen.value = false;
			importSource.value = source;
		}
		async function onSourceUpdatesChanged() {
			await Promise.all([load(), loadSources()]);
		}
		const tableSources = computed(() => skillSyncEnabled.value ? skillsStore.sources : void 0);
		async function onSourceDeleted() {
			sourceToDelete.value = void 0;
			loadCreators();
			await loadSources();
			await load();
		}
		async function onSourceCredentialReplaced() {
			sourceToReplaceCredential.value = void 0;
			await loadSources();
		}
		const { next: nextSourcesLoad } = useLatestFetch();
		async function loadSources() {
			if (!skillSyncEnabled.value) return;
			const isLatest = nextSourcesLoad();
			const includeCatalogSkills = activeView.value === "discover";
			catalogSourcesState.value = "loading";
			try {
				const sources = await skillsStore.fetchSources(includeCatalogSkills ? { includeCatalogSkills: true } : void 0);
				if (!sources || !isLatest()) return;
				if (includeCatalogSkills) catalogSourcesState.value = "ready";
				const known = new Set(sources.map(({ id }) => id));
				const kept = collapsedSourceIds.value.filter((id) => known.has(id));
				if (kept.length !== collapsedSourceIds.value.length) collapsedSourceIds.value = kept;
			} catch (error) {
				if (await isSkillSyncTurnedOff() || !isLatest()) return;
				if (includeCatalogSkills) catalogSourcesState.value = "error";
				else showError(error, i18n.baseText("settings.context.skills.sources.error.load"));
			}
		}
		async function onToggleSource(sourceId) {
			const ids = new Set(collapsedSourceIds.value);
			if (ids.has(sourceId)) ids.delete(sourceId);
			else ids.add(sourceId);
			collapsedSourceIds.value = [...ids];
			await load();
		}
		/** Check for updates on a source: progress on its row, then a toast with the result. */
		async function onCheckSource(source) {
			if (checkingSourceIds.value.includes(source.id)) return;
			checkingSourceIds.value = [...checkingSourceIds.value, source.id];
			let result;
			try {
				result = await skillsStore.checkSource(source.id);
			} catch (error) {
				const reason = error instanceof ResponseError ? error.meta?.reason : void 0;
				if (reason === "rate_limited") {
					showMessage({
						title: i18n.baseText("settings.context.skills.sources.health.delayed"),
						message: i18n.baseText("settings.context.skills.sources.health.delayed.description"),
						type: "info"
					});
					return;
				}
				const text = reason === "credential_missing" ? i18n.baseText("settings.context.skills.checkForUpdates.error.credentialMissing") : reason !== void 0 ? reasonText(reason) : void 0;
				showError(text ? new Error(text) : error, i18n.baseText("settings.context.skills.checkForUpdates.error"));
				return;
			} finally {
				checkingSourceIds.value = checkingSourceIds.value.filter((id) => id !== source.id);
				await loadSources();
			}
			const { label, updatesFound, newSkillsFound = 0, throttled } = result;
			showMessage({
				title: throttled ? i18n.baseText("settings.context.skills.checkForUpdates.throttled", { interpolate: { label } }) : i18n.baseText("settings.context.skills.checkForUpdates.checked", { interpolate: { label } }),
				message: [updatesFound === 0 && newSkillsFound === 0 ? i18n.baseText("settings.context.skills.checkForUpdates.none") : updatesFound > 0 ? i18n.baseText("settings.context.skills.checkForUpdates.found", {
					interpolate: { count: updatesFound },
					adjustToNumber: updatesFound
				}) : "", newSkillsFound > 0 ? i18n.baseText("settings.context.skills.checkForUpdates.new", {
					interpolate: { count: newSkillsFound },
					adjustToNumber: newSkillsFound
				}) : ""].filter(Boolean).join(" "),
				type: "success"
			});
		}
		async function onSourceMoved(sourceId) {
			movingSource.value = null;
			showMessage({
				title: i18n.baseText("settings.context.skills.moveSource.success"),
				type: "success"
			});
			await onOpenSource(sourceId);
		}
		const { next: nextSourceFocus } = useLatestFetch();
		async function onOpenSource(sourceId) {
			const isLatest = nextSourceFocus();
			connectOpen.value = false;
			await onViewChange("installed");
			if (!isLatest()) return;
			search.value = "";
			filters.value = { ...NO_FILTERS };
			collapsedSourceIds.value = collapsedSourceIds.value.filter((id) => id !== sourceId);
			await Promise.all([load(sourceId), loadSources()]);
			if (!isLatest()) return;
			await nextTick();
			if (!isLatest()) return;
			const row = document.getElementById(`skill-source-${sourceId}`);
			if (!row) {
				focusedSourceId.value = null;
				return;
			}
			focusedSourceId.value = sourceId;
			row.scrollIntoView({ block: "center" });
			row.focus({ preventScroll: true });
		}
		async function goBack() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT });
		}
		watch([skillSyncEnabled, activeView], async ([enabled, view], [wasEnabled]) => {
			if (enabled !== wasEnabled) {
				if (!enabled) filters.value = {
					...filters.value,
					sourceIds: []
				};
				await Promise.all([load(), ...enabled ? [loadSources()] : []]);
			} else if (enabled && view === "discover") await loadSources();
		});
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.context.skills.title"));
			if (route.query.skillsFrom) router.replace({
				query: {
					...route.query,
					skillsFrom: void 0
				},
				hash: route.hash
			});
			await Promise.all([
				load(),
				loadSources(),
				projectsStore.getMyProjects().catch(() => void 0)
			]);
			initialLoadComplete.value = true;
			if (!loadFailed.value && showRecommendedSkills.value) skillTelemetry.track(TELEMETRY_EVENT.CONTEXT.USER_VIEWED_SKILLS, {
				...skillTelemetry.context,
				count: skillsStore.count,
				view: catalogDetailOpen.value ? "detail" : activeView.value === "discover" ? "discover" : "installed"
			});
			else if (!loadFailed.value) telemetry.track(TELEMETRY_EVENT.CONTEXT.USER_VIEWED_SKILLS, { count: skillsStore.count });
			if (route.query.catalogSkill || route.query.view === "discover") return;
			const { skillId, create, sourceId } = route.query;
			if (typeof skillId === "string") await openEditModal({ id: skillId });
			else if (typeof sourceId === "string" && validate(sourceId) && skillSyncEnabled.value) await onOpenSource(sourceId);
			else if (create === "true") openCreateModal({}, void 0, skillTelemetry.context.navigation_source === "assistant_menu" ? skillTelemetry.startAdding("assistant_menu") : void 0);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(unref($style).layout),
				"full-width": !catalogDetailOpen.value,
				"show-back": !catalogDetailOpen.value,
				"back-label": unref(i18n).baseText("settings.context.skills.back"),
				"data-test-id": "settings-skills-view",
				onBack: goBack
			}, {
				default: withCtx(() => [
					!catalogDetailOpen.value ? (openBlock(), createBlock(unref(SettingsPageHeader_default), {
						key: 0,
						title: unref(i18n).baseText("settings.context.skills.title"),
						description: unref(i18n).baseText("settings.context.skills.description"),
						"show-docs-link": false
					}, createSlots({ _: 2 }, [unref(settingsStore).isEnterprisePlan ? {
						name: "titleTrailing",
						fn: withCtx(() => [createVNode(unref(EnterpriseReadinessBadge_default), {
							size: "xsmall",
							"data-test-id": "skills-enterprise-readiness-badge"
						})]),
						key: "0"
					} : void 0]), 1032, ["title", "description"])) : createCommentVNode("", true),
					catalogEnabled.value && !catalogDetailOpen.value ? (openBlock(), createBlock(unref(Tabs_default), {
						key: 1,
						"model-value": activeView.value,
						"onUpdate:modelValue": onViewChange,
						class: normalizeClass(unref($style).tabs),
						options: viewTabs.value,
						"show-border": "",
						"data-test-id": "skills-view-tabs"
					}, null, 8, [
						"model-value",
						"class",
						"options"
					])) : createCommentVNode("", true),
					activeView.value === "installed" && (!showRecommendedEmptyState.value || canManageSkillSync.value) ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: normalizeClass(unref($style).toolbar)
					}, [
						!showRecommendedEmptyState.value ? (openBlock(), createBlock(unref(Input_default), {
							key: 0,
							modelValue: search.value,
							"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => search.value = $event), unref(onSearch)],
							class: normalizeClass(unref($style).search),
							placeholder: unref(i18n).baseText(unref(skillSyncEnabled) ? "settings.context.skills.search.withSourcesPlaceholder" : "settings.context.skills.search.placeholder"),
							clearable: "",
							"data-test-id": "skills-search"
						}, {
							prefix: withCtx(() => [createVNode(unref(N8nIcon_default), { icon: "search" })]),
							_: 1
						}, 8, [
							"modelValue",
							"class",
							"placeholder",
							"onUpdate:modelValue"
						])) : createCommentVNode("", true),
						!showRecommendedEmptyState.value ? (openBlock(), createBlock(ResourceFiltersDropdown_default, {
							key: 1,
							"model-value": filters.value,
							keys: FILTER_KEYS,
							reset: resetFilters,
							shareable: false,
							"just-icon": ""
						}, {
							default: withCtx(() => [
								createBaseVNode("div", { class: normalizeClass(unref($style).filter) }, [createVNode(unref(N8nInputLabel_default), {
									label: unref(i18n).baseText("settings.context.skills.filter.scope"),
									bold: false,
									size: "small",
									color: "text-base"
								}, null, 8, ["label"]), createVNode(unref(N8nSelect_default), {
									"model-value": filters.value.scope,
									size: "medium",
									filterable: "",
									clearable: "",
									placeholder: unref(i18n).baseText("settings.context.skills.filter.all"),
									"data-test-id": "skills-filter-scope",
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => setFilter("scope", $event))
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(scopeFilterOptions.value, (option) => {
										return openBlock(), createBlock(unref(N8nOption_default), {
											key: option.value,
											value: option.value,
											label: option.label
										}, null, 8, ["value", "label"]);
									}), 128))]),
									_: 1
								}, 8, ["model-value", "placeholder"])], 2),
								createBaseVNode("div", { class: normalizeClass(unref($style).filter) }, [createVNode(unref(N8nInputLabel_default), {
									label: unref(i18n).baseText("settings.context.skills.filter.agentLabel"),
									bold: false,
									size: "small",
									color: "text-base"
								}, null, 8, ["label"]), createVNode(unref(N8nSelect_default), {
									"model-value": filters.value.agentId,
									size: "medium",
									filterable: "",
									remote: "",
									"remote-method": unref(onAgentSearch),
									loading: agentsLoading.value,
									clearable: "",
									placeholder: unref(i18n).baseText("settings.context.skills.filter.anyAgent"),
									"data-test-id": "skills-filter-agent",
									"onUpdate:modelValue": onAgentFilter
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(agentFilterOptions.value, (agent) => {
										return openBlock(), createBlock(unref(N8nOption_default), {
											key: agent.id,
											value: agent.id,
											label: agent.name
										}, null, 8, ["value", "label"]);
									}), 128))]),
									_: 1
								}, 8, [
									"model-value",
									"remote-method",
									"loading",
									"placeholder"
								])], 2),
								createBaseVNode("div", { class: normalizeClass(unref($style).filter) }, [createVNode(unref(N8nInputLabel_default), {
									label: unref(i18n).baseText("settings.context.skills.filter.createdBy"),
									bold: false,
									size: "small",
									color: "text-base"
								}, null, 8, ["label"]), createVNode(unref(N8nSelect_default), {
									"model-value": filters.value.createdById,
									size: "medium",
									filterable: "",
									clearable: "",
									placeholder: unref(i18n).baseText("settings.context.skills.filter.anyone"),
									"data-test-id": "skills-filter-created-by",
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => setFilter("createdById", $event))
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(creators.value, (creator) => {
										return openBlock(), createBlock(unref(N8nOption_default), {
											key: creator.id,
											value: creator.id,
											label: creatorLabel(creator)
										}, null, 8, ["value", "label"]);
									}), 128))]),
									_: 1
								}, 8, ["model-value", "placeholder"])], 2),
								unref(skillSyncEnabled) ? (openBlock(), createElementBlock("div", {
									key: 0,
									class: normalizeClass(unref($style).filter)
								}, [createVNode(unref(N8nInputLabel_default), {
									label: unref(i18n).baseText("settings.context.skills.filter.source"),
									bold: false,
									size: "small",
									color: "text-base"
								}, null, 8, ["label"]), createVNode(unref(N8nSelect_default), {
									modelValue: filters.value.sourceIds,
									"onUpdate:modelValue": [_cache[3] || (_cache[3] = ($event) => filters.value.sourceIds = $event), resetPage],
									size: "medium",
									multiple: "",
									filterable: "",
									clearable: "",
									"collapse-tags": "",
									placeholder: unref(i18n).baseText("settings.context.skills.filter.allSources"),
									"data-test-id": "skills-filter-source"
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(sourceFilterOptions.value, (source) => {
										return openBlock(), createBlock(unref(N8nOption_default), {
											key: source.value,
											value: source.value,
											label: source.label
										}, null, 8, ["value", "label"]);
									}), 128))]),
									_: 1
								}, 8, ["modelValue", "placeholder"])], 2)) : createCommentVNode("", true)
							]),
							_: 1
						}, 8, ["model-value"])) : createCommentVNode("", true),
						createBaseVNode("span", { class: normalizeClass(unref($style).spacer) }, null, 2),
						canManageSkillSync.value ? (openBlock(), createBlock(unref(N8nPopover_default), {
							key: 2,
							align: "end",
							width: "calc(var(--spacing--5xl) + var(--spacing--3xl))"
						}, {
							trigger: withCtx(() => [createBaseVNode("span", null, [createVNode(unref(N8nTooltip_default), null, {
								content: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.settings")), 1)]),
								default: withCtx(() => [createVNode(unref(N8nButton_default), {
									variant: "outline",
									icon: "settings",
									"icon-only": "",
									size: "medium",
									"aria-label": unref(i18n).baseText("settings.context.skills.settings"),
									"data-test-id": "skill-sync-settings-button"
								}, null, 8, ["aria-label"])]),
								_: 1
							})])]),
							content: withCtx(() => [createBaseVNode("div", {
								class: normalizeClass(unref($style).skillSync),
								"data-test-id": "skill-sync-settings"
							}, [createBaseVNode("div", { class: normalizeClass(unref($style).skillSyncHeader) }, [createVNode(unref(N8nText_default), {
								bold: "",
								size: "medium",
								color: "text-dark"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.skillSync.label")), 1)]),
								_: 1
							}), createVNode(unref(N8nSwitch_default), {
								size: "small",
								"model-value": unref(skillSyncEnabled),
								disabled: skillSyncSaving.value || skillSyncManagedByEnv.value,
								"aria-label": unref(i18n).baseText("settings.context.skills.skillSync.label"),
								"data-test-id": "skill-sync-enable-toggle",
								"onUpdate:modelValue": onSkillSyncEnabledChange
							}, null, 8, [
								"model-value",
								"disabled",
								"aria-label"
							])], 2), createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(skillSyncManagedByEnv.value ? unref(i18n).baseText("settings.context.skills.skillSync.managedByEnv") : unref(i18n).baseText("settings.context.skills.skillSync.description")), 1)]),
								_: 1
							})], 2)]),
							_: 1
						})) : createCommentVNode("", true),
						!showRecommendedEmptyState.value && scopeOptions.value.length > 0 ? (openBlock(), createBlock(unref(N8nActionDropdown_default), {
							key: 3,
							items: createMenuItems.value,
							placement: "bottom-end",
							"data-test-id": "skills-create-menu",
							onSelect: onCreateMenuSelect
						}, {
							activator: withCtx(() => [createVNode(unref(N8nButton_default), { "data-test-id": "skills-create-menu-button" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.actions.createMenu")) + " ", 1), createVNode(unref(N8nIcon_default), {
									icon: "chevron-down",
									size: "small"
								})]),
								_: 1
							})]),
							_: 1
						}, 8, ["items"])) : createCommentVNode("", true)
					], 2)) : createCommentVNode("", true),
					showRecommendedEmptyState.value ? (openBlock(), createElementBlock("div", {
						key: 3,
						class: normalizeClass(unref($style).empty),
						"data-test-id": "skills-recommended-empty-state"
					}, [
						createVNode(unref(N8nText_default), {
							tag: "h2",
							step: "md",
							bold: ""
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("experiments.recommendedSkills.empty.title")), 1)]),
							_: 1
						}),
						createVNode(unref(N8nText_default), { color: "text-light" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("experiments.recommendedSkills.description")), 1)]),
							_: 1
						}),
						createVNode(RecommendedSkillCards_default, {
							class: normalizeClass(unref($style).recommended),
							"entry-point": "empty_state",
							onSelect: _cache[4] || (_cache[4] = ($event) => onRecommendedSkillSelect("empty_state", $event))
						}, null, 8, ["class"]),
						createVNode(unref(N8nActionDropdown_default), {
							items: emptyStateCreateMenuItems.value,
							placement: "bottom",
							"data-test-id": "skills-empty-create-menu",
							onSelect: onCreateMenuSelect
						}, {
							activator: withCtx(() => [createVNode(unref(N8nButton_default), { "data-test-id": "skills-empty-create-button" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.actions.createMenu")) + " ", 1), createVNode(unref(N8nIcon_default), {
									icon: "chevron-down",
									size: "small"
								})]),
								_: 1
							})]),
							_: 1
						}, 8, ["items"])
					], 2)) : createCommentVNode("", true),
					activeView.value === "installed" && !showRecommendedEmptyState.value ? (openBlock(), createBlock(SkillsTable_default, {
						key: 4,
						"table-options": unref(tableOptions),
						"onUpdate:tableOptions": _cache[5] || (_cache[5] = ($event) => isRef(tableOptions) ? tableOptions.value = $event : null),
						skills: unref(skillsStore).skills,
						"items-length": unref(skillsStore).count,
						"page-count": unref(skillsStore).pageCount,
						loading: showLoading.value,
						"show-empty": emptyState.value !== "none" && unref(skillsStore).collapsedSources.length === 0,
						"show-assistant-availability": assistantSkillsEnabled.value,
						"show-mcp-availability": mcpSkillsEnabled.value,
						sources: tableSources.value,
						"collapsed-source-ids": unref(collapsedSourceIds),
						"collapsed-sources": unref(skillsStore).collapsedSources,
						"source-ranges": unref(skillsStore).sourceRanges,
						"checking-source-ids": checkingSourceIds.value,
						"focused-source-id": focusedSourceId.value,
						onOpen: _cache[6] || (_cache[6] = ($event) => openEditModal($event)),
						onTimeline: _cache[7] || (_cache[7] = ($event) => openEditModal($event, "versions")),
						onDownload,
						onToggleSource,
						onCheckSource,
						onMoveSource: _cache[8] || (_cache[8] = ($event) => movingSource.value = $event),
						onReviewSource: _cache[9] || (_cache[9] = ($event) => reviewSource.value = $event),
						onImportNewSkills: _cache[10] || (_cache[10] = ($event) => importSource.value = $event),
						onDeleteSource: _cache[11] || (_cache[11] = ($event) => sourceToDelete.value = $event),
						onReplaceCredential: _cache[12] || (_cache[12] = ($event) => sourceToReplaceCredential.value = $event),
						onStopSyncing: _cache[13] || (_cache[13] = ($event) => onStopSyncing($event)),
						onDelete,
						onClearFocusedSource: _cache[14] || (_cache[14] = ($event) => focusedSourceId.value = null),
						"onUpdate:options": onOptionsUpdate
					}, {
						empty: withCtx(() => [emptyState.value === "noResults" ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(unref($style).empty),
							"data-test-id": "skills-no-results"
						}, [createVNode(unref(N8nText_default), { color: "text-light" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.search.noResults")), 1)]),
							_: 1
						})], 2)) : (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(unref($style).empty),
							"data-test-id": "skills-empty-state"
						}, [
							createVNode(unref(N8nText_default), {
								tag: "h2",
								step: "md",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.empty.title")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nText_default), { color: "text-light" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.empty.description")), 1)]),
								_: 1
							}),
							scopeOptions.value.length > 0 ? (openBlock(), createBlock(unref(N8nActionDropdown_default), {
								key: 0,
								items: createMenuItems.value,
								placement: "bottom",
								"data-test-id": "skills-empty-create-menu",
								onSelect: onCreateMenuSelect
							}, {
								activator: withCtx(() => [createVNode(unref(N8nButton_default), { "data-test-id": "skills-empty-create-button" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.actions.createMenu")) + " ", 1), createVNode(unref(N8nIcon_default), {
										icon: "chevron-down",
										size: "small"
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["items"])) : createCommentVNode("", true)
						], 2))]),
						_: 1
					}, 8, [
						"table-options",
						"skills",
						"items-length",
						"page-count",
						"loading",
						"show-empty",
						"show-assistant-availability",
						"show-mcp-availability",
						"sources",
						"collapsed-source-ids",
						"collapsed-sources",
						"source-ranges",
						"checking-source-ids",
						"focused-source-id"
					])) : createCommentVNode("", true),
					catalogEnabled.value && activeView.value === "discover" && catalogSourcesState.value === "error" ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 5,
						theme: "warning",
						role: "status"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.catalog.scopesError")) + " ", 1), createVNode(unref(N8nButton_default), {
							variant: "ghost",
							label: unref(i18n).baseText("generic.retry"),
							onClick: loadSources
						}, null, 8, ["label"])]),
						_: 1
					})) : createCommentVNode("", true),
					catalogEnabled.value && activeView.value === "discover" ? (openBlock(), createBlock(unref(SkillCatalog), {
						key: 6,
						loading: uploadBusy.value,
						"project-id": catalogTargets.value[0],
						"can-add": catalogScopeOptions.value.length > 0,
						sources: catalogSourcesState.value === "ready" ? unref(skillsStore).sources : void 0,
						"telemetry-context": unref(skillTelemetry).context,
						onSelect: onCatalogSelect,
						onOpenInstalled: _cache[15] || (_cache[15] = ($event) => openEditModal({ id: $event }))
					}, null, 8, [
						"loading",
						"project-id",
						"can-add",
						"sources",
						"telemetry-context"
					])) : createCommentVNode("", true),
					unref(skillSyncEnabled) && movingSource.value ? (openBlock(), createBlock(SkillSourceMoveDialog_default, {
						key: 7,
						open: true,
						source: movingSource.value,
						"scope-options": scopeOptions.value,
						"onUpdate:open": _cache[16] || (_cache[16] = ($event) => !$event && (movingSource.value = null)),
						onMoved: onSourceMoved
					}, null, 8, ["source", "scope-options"])) : createCommentVNode("", true),
					unref(skillSyncEnabled) && reviewSource.value ? (openBlock(), createBlock(SkillSourceUpdatesDialog_default, {
						key: 8,
						source: reviewSource.value,
						onClose: _cache[17] || (_cache[17] = ($event) => reviewSource.value = null),
						onChanged: onSourceUpdatesChanged
					}, null, 8, ["source"])) : createCommentVNode("", true),
					unref(skillSyncEnabled) && importSource.value ? (openBlock(), createBlock(SkillSourceUpdatesDialog_default, {
						key: 9,
						source: importSource.value,
						mode: "new",
						onClose: _cache[18] || (_cache[18] = ($event) => importSource.value = null),
						onChanged: onSourceUpdatesChanged
					}, null, 8, ["source"])) : createCommentVNode("", true),
					unref(showRecommendedSkills) ? (openBlock(), createBlock(RecommendedSkillsDialog_default, {
						key: 10,
						open: recommendedOpen.value,
						"onUpdate:open": _cache[19] || (_cache[19] = ($event) => recommendedOpen.value = $event),
						onSelect: _cache[20] || (_cache[20] = ($event) => onRecommendedSkillSelect("create_menu", $event))
					}, null, 8, ["open"])) : createCommentVNode("", true),
					unref(skillSyncEnabled) ? (openBlock(), createBlock(SkillSourceConnectDialog_default, {
						key: 11,
						open: connectOpen.value,
						"onUpdate:open": _cache[21] || (_cache[21] = ($event) => connectOpen.value = $event),
						"scope-options": catalogPreset.value ? catalogScopeOptions.value : scopeOptions.value,
						preset: catalogPreset.value,
						"telemetry-context": connectTelemetry.value,
						onConnected: onSourceConnected,
						onOpenSource,
						onReviewSource: onReviewConnectedSource
					}, null, 8, [
						"open",
						"scope-options",
						"preset",
						"telemetry-context"
					])) : createCommentVNode("", true),
					unref(skillSyncEnabled) && sourceToDelete.value ? (openBlock(), createBlock(SkillSourceDeleteDialog_default, {
						key: 12,
						source: sourceToDelete.value,
						onClose: _cache[22] || (_cache[22] = ($event) => sourceToDelete.value = void 0),
						onDeleted: onSourceDeleted
					}, null, 8, ["source"])) : createCommentVNode("", true),
					unref(skillSyncEnabled) && sourceToReplaceCredential.value ? (openBlock(), createBlock(SkillSourceCredentialDialog_default, {
						key: sourceToReplaceCredential.value.id,
						source: sourceToReplaceCredential.value,
						onClose: _cache[23] || (_cache[23] = ($event) => sourceToReplaceCredential.value = void 0),
						onReplaced: onSourceCredentialReplaced
					}, null, 8, ["source"])) : createCommentVNode("", true),
					createBaseVNode("input", {
						ref_key: "skillFolderInput",
						ref: skillFolderInput,
						type: "file",
						webkitdirectory: "",
						multiple: "",
						hidden: "",
						tabindex: "-1",
						"data-test-id": "skills-upload-folder-input",
						onChange: onSkillFilesPicked
					}, null, 544),
					createBaseVNode("input", {
						ref_key: "skillFileInput",
						ref: skillFileInput,
						type: "file",
						accept: ".md,text/markdown",
						hidden: "",
						tabindex: "-1",
						"data-test-id": "skills-upload-file-input",
						onChange: onSkillFilesPicked
					}, null, 544),
					createBaseVNode("input", {
						ref_key: "skillZipInput",
						ref: skillZipInput,
						type: "file",
						accept: ".zip,application/zip",
						hidden: "",
						tabindex: "-1",
						"data-test-id": "skills-upload-zip-input",
						onChange: onSkillZipPicked
					}, null, 544),
					zipImport.value ? (openBlock(), createBlock(SkillZipImportDialog_default, {
						key: 14,
						skills: zipImport.value.skills,
						"scope-options": scopeOptions.value,
						telemetry: zipImport.value.telemetry,
						onClose: _cache[24] || (_cache[24] = ($event) => zipImport.value = void 0),
						onImported: onZipSkillsImported
					}, null, 8, [
						"skills",
						"scope-options",
						"telemetry"
					])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, [
				"class",
				"full-width",
				"show-back",
				"back-label"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	confirmation: "_confirmation_ozcax_1",
	layout: "_layout_ozcax_8",
	tabs: "_tabs_ozcax_14",
	toolbar: "_toolbar_ozcax_18",
	spacer: "_spacer_ozcax_25",
	search: "_search_ozcax_29",
	skillSync: "_skillSync_ozcax_33",
	skillSyncHeader: "_skillSyncHeader_ozcax_40",
	filter: "_filter_ozcax_47",
	empty: "_empty_ozcax_56",
	recommended: "_recommended_ozcax_65"
} }]]);
export { SettingsSkillsView_default as default };
