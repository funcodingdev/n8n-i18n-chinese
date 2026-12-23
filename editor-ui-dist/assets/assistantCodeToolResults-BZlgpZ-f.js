const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantToolResultCode-BxoJGwf1.js","assets/vendor-DVQduz7e.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-B14ub3uy.js","assets/app-uqjmYx4Y.css","assets/ToolDataBlock-LvykmvN6.js","assets/ToolDataBlock-BAl44PHS.css","assets/ToolDataViews-BW18EaQY.js","assets/ToolDataViews-ahqXVLHm.css","assets/AssistantToolResultCode-DJM_jZFu.css"])))=>i.map(i=>d[i]);
import { OI as isRecord, _z as __vitePreload, gM as unwrapToolCatalogCall } from "./app-B14ub3uy.js";
import { _f as init_runtime_core_esm_bundler, df as defineAsyncComponent } from "./vendor-DVQduz7e.js";
import "./ToolDataBlock-LvykmvN6.js";
import { t as extractToolCallCode } from "./toolResultCode-DxnGODkB.js";
// src/features/ai/instanceAi/assistantAgent/assistantCodeToolResults.ts
init_runtime_core_esm_bundler();
/**
* The code in the output of an Assistant code tool call, or `undefined` for
* another call, an output without code, or code too long to highlight. The
* default output block shortens long values, so it shows those.
*/
function getAssistantToolCallCode(toolCall) {
	const { toolName, args } = unwrapToolCatalogCall(toolCall.tool, isRecord(toolCall.input) ? toolCall.input : {});
	const code = extractToolCallCode(toolName, args, toolCall.output);
	return code && code.length <= 1e5 ? code : void 0;
}
/** Shows the workflow code and node type definitions of the Assistant tools as highlighted code. */
var assistantCodeToolResultExtension = {
	key: "assistant_tool_result_code",
	matchToolOutput: (toolCall) => getAssistantToolCallCode(toolCall) !== void 0,
	toolOutputComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantToolResultCode-BxoJGwf1.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])))
};
export { getAssistantToolCallCode as n, assistantCodeToolResultExtension as t };
