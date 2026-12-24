import { Tg as useNodeTypeRestriction, Y_ as useProjectsStore, dh as useNodeTypesStore, pg as useTypeAvailability } from "./app-f9PnIkQ4.js";
import { Qf as init_reactivity_esm_bundler, _f as init_runtime_core_esm_bundler, nf as computed, pp as toValue } from "./vendor-DVQduz7e.js";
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
