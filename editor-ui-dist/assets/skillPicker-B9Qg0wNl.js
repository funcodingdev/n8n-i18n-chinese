import { CD as useToast, ND as useRootStore, av as useRBACStore, pc as getNewSkillName, qv as AGENT_SKILL_MODAL_KEY, xz as useI18n, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { _f as init_runtime_core_esm_bundler, nf as computed } from "./vendor-DVQduz7e.js";
import { t as useAgentProjectBreadcrumb } from "./useAgentProjectBreadcrumb-CzHmITQK.js";
import { n as isSkillNameTakenError, r as normalizeAgentSkillForSave } from "./agentSkill-XIAdn8zh.js";
import { i as createSkill } from "./skills.api-CWAKxGyJ.js";
// src/features/agents/skillPicker.ts
init_runtime_core_esm_bundler();
/**
* Opens the "Add skill" modal of the agent builder for a target that is not an agent. A skill
* that the user creates in the modal goes to the target in the same flow.
*/
function openSkillPicker(options) {
	const i18n = useI18n();
	const toast = useToast();
	const rootStore = useRootStore();
	const scopeOf = (availableTo) => availableTo === "instance" ? { scope: "instance" } : {
		scope: "project",
		projectId: options.projectId
	};
	const data = {
		projectId: options.projectId,
		projectLabel: useAgentProjectBreadcrumb(computed(() => options.projectId)).projectName.value ?? void 0,
		pickerTarget: options.target,
		skillRefsEnabled: true,
		canCreateInstanceSkills: useRBACStore().hasScope("skill:create"),
		listSkills: options.listSkills,
		getAttachedSkills: options.getAttachedSkills,
		getDefaultName: async (availableTo) => await getNewSkillName(rootStore.restApiContext, {
			...scopeOf(availableTo),
			name: i18n.baseText("agents.builder.skills.defaultName")
		}),
		onAttach: async (skill) => await options.onAttach(skill.id),
		onConfirm: async ({ skill, availableTo, method, telemetry }) => {
			let skillId;
			try {
				skillId = (await createSkill(rootStore.restApiContext, {
					...scopeOf(availableTo),
					skill: normalizeAgentSkillForSave(skill),
					...method ? { method } : {},
					...telemetry ? { telemetry } : {}
				})).id;
			} catch (error) {
				return createFailed(error);
			}
			await options.onAttach(skillId);
			return {
				saved: true,
				skillId
			};
		}
	};
	function createFailed(error) {
		if (isSkillNameTakenError(error)) return {
			saved: false,
			nameError: i18n.baseText("settings.context.skills.error.nameTaken")
		};
		toast.showError(error, i18n.baseText("agents.builder.skills.create.error"));
		return { saved: false };
	}
	useUIStore().openModalWithData({
		name: AGENT_SKILL_MODAL_KEY,
		data
	});
}
export { openSkillPicker };
