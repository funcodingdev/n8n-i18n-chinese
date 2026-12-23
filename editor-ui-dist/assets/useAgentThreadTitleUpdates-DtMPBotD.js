import { Qf as init_reactivity_esm_bundler, Zf as getCurrentScope, rp as onScopeDispose } from "./vendor-DVQduz7e.js";
import { Rd as usePushConnectionStore } from "./app-B14ub3uy.js";
// src/features/agents/composables/useAgentThreadTitleUpdates.ts
init_reactivity_esm_bundler();
/**
* Calls `onTitle` when the server stores a generated thread title. The server
* sends the title while the first turn still runs, so lists do not wait for the
* turn to end. Does not connect the push client: the chat that runs the turn
* already holds the connection.
*/
function useAgentThreadTitleUpdates(onTitle) {
	const removeListener = usePushConnectionStore().addEventListener((event) => {
		if (event.type === "agentThreadTitleUpdated") onTitle(event.data);
	});
	if (getCurrentScope()) onScopeDispose(() => removeListener?.());
}
export { useAgentThreadTitleUpdates as t };
