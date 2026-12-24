const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/humanizer-BlrIFinH.js","assets/useAgentSkillImport-xCoFiz0O.js","assets/app-f9PnIkQ4.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-DVQduz7e.js","assets/vendor-CB64RKTG.css","assets/app-uqjmYx4Y.css","assets/coldEmail-BTdDpoDs.js","assets/research-B-H4QZFY.js"])))=>i.map(i=>d[i]);
import { Af as openBlock, Cp as init_shared_esm_bundler, Ip as normalizeClass, Kf as withCtx, Qf as init_reactivity_esm_bundler, Rd as I18nT, Vp as toDisplayString, _f as init_runtime_core_esm_bundler, af as createCommentVNode, ff as defineComponent, hp as unref, if as createBlock, lf as createTextVNode, nf as computed, of as createElementBlock, op as ref, rd as useLocalStorage, uf as createVNode } from "./vendor-DVQduz7e.js";
import { CD as useToast, LR as N8nBadge_default, MD as useSettingsStore, OC as TELEMETRY_EVENT, OD as useTelemetry, OI as isRecord, OT as LOCAL_STORAGE_ADDED_RECOMMENDED_SKILLS, SC as usePostHog, UE as RECOMMENDED_SKILLS_EXPERIMENT, Y_ as useProjectsStore, ZL as N8nLink_default, _z as __vitePreload, bA as getRecommendedSkillsTreatment, dz as N8nIcon_default, fz as _plugin_vue_export_helper_default, om as getExperimentTelemetryPayload, sz as N8nText_default, xz as useI18n } from "./app-f9PnIkQ4.js";
import { t as ProjectIcon_default } from "./ProjectIcon-BUnfcpZC.js";
import { o as useSkillScopeDisplay } from "./skills.utils-B0qJCo_w.js";
// src/features/settings/context/components/SkillScopeBadge.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var SkillScopeBadge_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillScopeBadge",
	props: {
		skill: {},
		projectIcon: {},
		label: {}
	},
	setup(__props) {
		const props = __props;
		const { scopeDisplay } = useSkillScopeDisplay();
		const projectsStore = useProjectsStore();
		const project = computed(() => {
			if (props.skill.projectId === projectsStore.personalProject?.id) return projectsStore.personalProject;
			if (props.skill.projectId === projectsStore.currentProject?.id) return projectsStore.currentProject;
			return projectsStore.myProjects.find((project) => project.id === props.skill.projectId) ?? projectsStore.projects.find((project) => project.id === props.skill.projectId);
		});
		const display = computed(() => scopeDisplay({
			...props.skill,
			projectType: props.skill.projectType ?? (project.value?.type === "personal" || project.value?.type === "team" ? project.value.type : null)
		}));
		const projectIcon = computed(() => props.projectIcon ?? props.skill.projectIcon ?? project.value?.icon);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(N8nBadge_default), {
				variant: "outline",
				class: normalizeClass(_ctx.$style.badge),
				"data-test-id": "skill-scope-badge"
			}, {
				leading: withCtx(() => [props.skill.scope === "project" && projectIcon.value ? (openBlock(), createBlock(ProjectIcon_default, {
					key: 0,
					class: normalizeClass(_ctx.$style.icon),
					icon: projectIcon.value,
					size: "mini",
					"border-less": ""
				}, null, 8, ["class", "icon"])) : (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 1,
					class: normalizeClass(_ctx.$style.icon),
					icon: display.value.icon,
					size: "small"
				}, null, 8, ["class", "icon"]))]),
				default: withCtx(() => [createTextVNode(" " + toDisplayString(__props.label ?? display.value.label), 1)]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": {
	badge: "_badge_rs0ww_1",
	icon: "_icon_rs0ww_9"
} }]]);
// src/features/settings/context/composables/useSkillSyncEnabled.ts
init_runtime_core_esm_bundler();
/**
* Whether Skill Sync is on for the instance: the source rows of the skills table and
* "Connect to GitHub".
*/
var useSkillSyncEnabled = () => {
	const settingsStore = useSettingsStore();
	return computed(() => settingsStore.moduleSettings.skills?.skillSyncEnabled === true);
};
// src/features/settings/context/skillSourceReview.utils.ts
/** The parent of a skill folder. A skill at the root, or in a top-level folder, is under `/`. */
function parentOf(location) {
	const segments = location.split("/").filter(Boolean);
	return segments.length > 1 ? segments.slice(0, -1).join("/") : "/";
}
/**
* The skills of a source by the folder that holds their skill folders, in the order of the
* source. The review shows one group for each folder, with a checkbox for the group.
*/
function groupByFolder(skills) {
	const groups = /* @__PURE__ */ new Map();
	for (const skill of skills) {
		const folder = parentOf(skill.location);
		const group = groups.get(folder) ?? {
			folder,
			skills: []
		};
		group.skills.push(skill);
		groups.set(folder, group);
	}
	return [...groups.values()];
}
/** A skill that the user can tick: n8n can read it, its name is free, and the check did not block it. */
function isSelectableSkill(skill) {
	return !skill.nameTaken && !skill.error && skill.check?.verdict !== "blocked";
}
/** The repository and branch of a source, such as `acme/skills · main`. */
function sourceLineOf(source) {
	return [source.label, source.ref].filter(Boolean).join(" · ");
}
/**
* Resolves whether a blocked duplicate overlaps a different folder, and returns the display line of
* the actual connected source when it is available to the user.
*/
function resolveBlockedDuplicate(duplicate, entered, knownSources) {
	const existing = duplicate.existingSource ?? (duplicate.sourceId ? knownSources.find((source) => source.id === duplicate.sourceId) : void 0);
	return {
		overlap: duplicate.overlap === true || existing !== void 0 && existing.path !== entered.path,
		existingLine: existing?.label ? sourceLineOf(existing) : null
	};
}
// src/experiments/recommendedSkills/recommendedSkills.ts
var RECOMMENDED_SKILLS = [
	{
		id: "humanizer",
		name: "humanizer",
		icon: "pen",
		cardTextKey: "experiments.recommendedSkills.humanizer.cardText",
		source: {
			label: "blader/humanizer",
			url: "https://github.com/blader/humanizer"
		},
		load: async () => (await __vitePreload(async () => {
			const { humanizerSkill } = await import("./humanizer-BlrIFinH.js");
			return { humanizerSkill };
		}, __vite__mapDeps([0,1,2,3,4,5,6]))).humanizerSkill
	},
	{
		id: "cold-email",
		name: "cold-email",
		icon: "mail",
		cardTextKey: "experiments.recommendedSkills.coldEmail.cardText",
		source: {
			label: "coreyhaines31/marketingskills",
			url: "https://github.com/coreyhaines31/marketingskills/tree/main/skills/cold-email"
		},
		load: async () => (await __vitePreload(async () => {
			const { coldEmailSkill } = await import("./coldEmail-BTdDpoDs.js");
			return { coldEmailSkill };
		}, __vite__mapDeps([7,1,2,3,4,5,6]))).coldEmailSkill
	},
	{
		id: "research",
		name: "research",
		icon: "search",
		cardTextKey: "experiments.recommendedSkills.research.cardText",
		source: {
			label: "mattpocock/skills",
			url: "https://github.com/mattpocock/skills/tree/main/skills/engineering/research"
		},
		load: async () => (await __vitePreload(async () => {
			const { researchSkill } = await import("./research-B-H4QZFY.js");
			return { researchSkill };
		}, __vite__mapDeps([8,1,2,3,4,5,6]))).researchSkill
	}
];
// src/experiments/recommendedSkills/useRecommendedSkillsExperiment.ts
init_runtime_core_esm_bundler();
function readAddedSkills(raw) {
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return {};
	}
	if (!isRecord(parsed)) return {};
	const added = {};
	for (const { id } of RECOMMENDED_SKILLS) {
		const skillIds = parsed[id];
		if (!Array.isArray(skillIds)) continue;
		const valid = skillIds.filter((skillId) => typeof skillId === "string");
		if (valid.length > 0) added[id] = valid;
	}
	return added;
}
function useRecommendedSkillsExperiment() {
	const posthogStore = usePostHog();
	const telemetry = useTelemetry();
	const addedSkills = useLocalStorage(LOCAL_STORAGE_ADDED_RECOMMENDED_SKILLS, {}, {
		flush: "sync",
		serializer: {
			read: readAddedSkills,
			write: (value) => JSON.stringify(value)
		}
	});
	const addedSkillIds = computed(() => RECOMMENDED_SKILLS.map(({ id }) => id).filter((id) => (addedSkills.value[id]?.length ?? 0) > 0));
	const currentVariant = computed(() => posthogStore.getVariant(RECOMMENDED_SKILLS_EXPERIMENT.name));
	const treatment = computed(() => getRecommendedSkillsTreatment(currentVariant.value));
	const showRecommendedSkills = computed(() => treatment.value !== void 0);
	const showDiscovery = computed(() => treatment.value === RECOMMENDED_SKILLS_EXPERIMENT.discovery);
	const hasVariant = computed(() => showRecommendedSkills.value || currentVariant.value === RECOMMENDED_SKILLS_EXPERIMENT.control);
	function trackExposure() {
		posthogStore.trackExposure(RECOMMENDED_SKILLS_EXPERIMENT.name);
	}
	function trackCardsShown(entryPoint) {
		if (!treatment.value) return;
		telemetry.track(TELEMETRY_EVENT.CONTEXT.USER_VIEWED_RECOMMENDED_SKILLS, getExperimentTelemetryPayload(RECOMMENDED_SKILLS_EXPERIMENT, treatment.value, { entry_point: entryPoint }));
	}
	function trackSkillAdded(recommendedSkillId, skillId, entryPoint) {
		const skillIds = addedSkills.value[recommendedSkillId] ?? [];
		if (skillId && !skillIds.includes(skillId)) addedSkills.value = {
			...addedSkills.value,
			[recommendedSkillId]: [...skillIds, skillId]
		};
		if (!treatment.value) return;
		telemetry.track(TELEMETRY_EVENT.CONTEXT.USER_ADDED_RECOMMENDED_SKILL, getExperimentTelemetryPayload(RECOMMENDED_SKILLS_EXPERIMENT, treatment.value, {
			recommended_skill_id: recommendedSkillId,
			...skillId ? { skill_id: skillId } : {},
			entry_point: entryPoint
		}));
	}
	/** Call after a skill is deleted, so its recommended skill no longer shows as added. */
	function forgetDeletedSkill(skillId) {
		const next = {};
		let changed = false;
		for (const { id } of RECOMMENDED_SKILLS) {
			const skillIds = addedSkills.value[id];
			if (!skillIds) continue;
			const remaining = skillIds.filter((item) => item !== skillId);
			if (remaining.length !== skillIds.length) changed = true;
			if (remaining.length > 0) next[id] = remaining;
		}
		if (changed) addedSkills.value = next;
	}
	return {
		showRecommendedSkills,
		showDiscovery,
		hasVariant,
		addedSkillIds,
		trackExposure,
		trackCardsShown,
		trackSkillAdded,
		forgetDeletedSkill
	};
}
// src/experiments/recommendedSkills/useRecommendedSkillLoader.ts
init_reactivity_esm_bundler();
function useRecommendedSkillLoader() {
	const i18n = useI18n();
	const { showError } = useToast();
	const loadingId = ref();
	async function loadRecommendedSkill(recommended) {
		if (loadingId.value) return void 0;
		loadingId.value = recommended.id;
		try {
			return await recommended.load();
		} catch (error) {
			showError(error, i18n.baseText("experiments.recommendedSkills.loadError"));
			return;
		} finally {
			loadingId.value = void 0;
		}
	}
	return {
		loadingId,
		loadRecommendedSkill
	};
}
// src/experiments/recommendedSkills/components/RecommendedSkillSource.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var RecommendedSkillSource_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "RecommendedSkillSource",
	props: { skill: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.skill ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				tag: "p",
				size: "small",
				color: "text-light",
				class: normalizeClass(_ctx.$style.source),
				"data-test-id": "recommended-skill-source"
			}, {
				default: withCtx(() => [createVNode(unref(I18nT), {
					keypath: "experiments.recommendedSkills.basedOn",
					scope: "global",
					tag: "span"
				}, {
					source: withCtx(() => [createVNode(unref(N8nLink_default), {
						to: __props.skill.source.url,
						"new-window": "",
						rel: "noopener noreferrer",
						theme: "text",
						size: "small",
						"data-test-id": "recommended-skill-source-link",
						"data-attr": `recommended-skill-source-${__props.skill.id}`
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.skill.source.label), 1)]),
						_: 1
					}, 8, ["to", "data-attr"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { source: "_source_1cpfk_1" } }]]);
// ../../@n8n/utils/src/diff-text.ts
/**
* The largest table the diff fills (about 16 MB). Two long texts with nothing in common
* would need far more, so above it the changed part shows as removed and then added.
*/
var MAX_TABLE_CELLS = 4e6;
function toLines(text) {
	return text === "" ? [] : text.split("\n");
}
/**
* The longest common subsequence of two lists, as pairs of indexes. The common head and
* tail are matched first, so a small edit in a long text stays cheap.
*/
function commonPairs(a, b) {
	let start = 0;
	while (start < a.length && start < b.length && a[start] === b[start]) start++;
	let endA = a.length;
	let endB = b.length;
	while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
		endA--;
		endB--;
	}
	const rows = endA - start;
	const cols = endB - start;
	const pairs = [];
	for (let i = 0; i < start; i++) pairs.push([i, i]);
	const tail = () => {
		for (let k = 0; endA + k < a.length; k++) pairs.push([endA + k, endB + k]);
		return pairs;
	};
	const stride = cols + 1;
	const cells = (rows + 1) * stride;
	if (rows === 0 || cols === 0 || cells > MAX_TABLE_CELLS) return tail();
	const table = new Uint32Array(cells);
	for (let i = rows - 1; i >= 0; i--) for (let j = cols - 1; j >= 0; j--) table[i * stride + j] = a[start + i] === b[start + j] ? table[(i + 1) * stride + j + 1] + 1 : Math.max(table[(i + 1) * stride + j], table[i * stride + j + 1]);
	let i = 0;
	let j = 0;
	while (i < rows && j < cols) if (a[start + i] === b[start + j]) {
		pairs.push([start + i, start + j]);
		i++;
		j++;
	} else if (table[(i + 1) * stride + j] >= table[i * stride + j + 1]) i++;
	else j++;
	return tail();
}
/** Marks the words of `from` and `to` that the other side does not have. */
function diffWords(from, to) {
	const a = from.split(/(\s+)/).filter(Boolean);
	const b = to.split(/(\s+)/).filter(Boolean);
	const pairs = commonPairs(a, b);
	const keptA = new Set(pairs.map(([i]) => i));
	const keptB = new Set(pairs.map(([, j]) => j));
	const segments = (tokens, kept) => tokens.map((text, index) => ({
		text,
		changed: !kept.has(index) && text.trim() !== ""
	}));
	return {
		from: segments(a, keptA),
		to: segments(b, keptB)
	};
}
function diffText(from, to) {
	const a = toLines(from);
	const b = toLines(to);
	const lines = [];
	const count = {
		added: 0,
		removed: 0
	};
	let i = 0;
	let j = 0;
	const flush = (untilA, untilB) => {
		const removed = a.slice(i, untilA);
		const added = b.slice(j, untilB);
		count.removed += removed.length;
		count.added += added.length;
		const words = removed.map((line, index) => index < added.length ? diffWords(line, added[index]) : void 0);
		removed.forEach((text, index) => lines.push({
			type: "removed",
			text,
			segments: words[index]?.from ?? [{
				text,
				changed: true
			}]
		}));
		added.forEach((text, index) => lines.push({
			type: "added",
			text,
			segments: words[index]?.to ?? [{
				text,
				changed: true
			}]
		}));
	};
	for (const [pairA, pairB] of commonPairs(a, b)) {
		flush(pairA, pairB);
		lines.push({
			type: "equal",
			text: a[pairA]
		});
		i = pairA + 1;
		j = pairB + 1;
	}
	flush(a.length, b.length);
	return {
		lines,
		...count
	};
}
// src/features/agents/components/skillVersions/SkillDiffCount.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var SkillDiffCount_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SkillDiffCount",
	props: {
		count: {},
		hideZero: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.count && (__props.count.added > 0 || __props.count.removed > 0) ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.counts),
				"data-testid": "skill-diff-count"
			}, [!__props.hideZero || __props.count.removed > 0 ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass(_ctx.$style.removed)
			}, "−" + toDisplayString(__props.count.removed), 3)) : createCommentVNode("", true), !__props.hideZero || __props.count.added > 0 ? (openBlock(), createElementBlock("span", {
				key: 1,
				class: normalizeClass(_ctx.$style.added)
			}, "+" + toDisplayString(__props.count.added), 3)) : createCommentVNode("", true)], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": {
	counts: "_counts_j6kng_1",
	removed: "_removed_j6kng_9",
	added: "_added_j6kng_13"
} }]]);
export { useRecommendedSkillsExperiment as a, isSelectableSkill as c, useSkillSyncEnabled as d, SkillScopeBadge_default as f, useRecommendedSkillLoader as i, resolveBlockedDuplicate as l, diffText as n, RECOMMENDED_SKILLS as o, RecommendedSkillSource_default as r, groupByFolder as s, SkillDiffCount_default as t, sourceLineOf as u };
