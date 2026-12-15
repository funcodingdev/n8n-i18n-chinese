import { Km as useTypeAvailability, Yp as useNodeTypesStore, hg as useProjectsStore, ih as useNodeTypeRestriction } from "./app-l3tm443v.js";
import { Jd as init_runtime_core_esm_bundler, Nd as computed, Wf as toValue, kf as init_reactivity_esm_bundler } from "./vendor-BmMVt6si.js";
// src/features/ai/chatHub/composables/useChatToolRestriction.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** Loads the policy that applies to chat tools. */
function useChatToolPolicy() {
	const projectsStore = useProjectsStore();
	return useTypeAvailability(() => projectsStore.personalProject?.id);
}
/** Loads the policy that applies to chat tools and reports whether `nodeType` is restricted. */
function useChatToolRestriction(nodeType) {
	const nodeTypesStore = useNodeTypesStore();
	useChatToolPolicy();
	const { isRestricted, restriction } = useNodeTypeRestriction(nodeType);
	return {
		isRestricted,
		restriction,
		typeName: computed(() => {
			const name = toValue(nodeType);
			if (!name) return "";
			return nodeTypesStore.getNodeType(name)?.displayName ?? name;
		})
	};
}
export { useChatToolRestriction as n, useChatToolPolicy as t };
