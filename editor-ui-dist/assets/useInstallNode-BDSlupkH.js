import { a as isNodesApiVersionError, n as describeSelectedNodeRestriction, o as useCommunityNodesStore, t as describeInstallPolicyNote } from "./communityNodes.utils-DgLFTNbK.js";
import { AD as useUsersStore, CD as useToast, Dg as useTypeAvailabilityPoliciesStore, Jd as useCanvasOperations, MD as useSettingsStore, OD as useTelemetry, Oh as removePreviewToken, bz as i18n, dh as useNodeTypesStore, eh as injectWorkflowDocumentStore, s_ as useCredentialsStore, xh as getNodeItemRestriction } from "./app-B14ub3uy.js";
import { Qf as init_reactivity_esm_bundler, Sf as nextTick, _f as init_runtime_core_esm_bundler, op as ref } from "./vendor-DVQduz7e.js";
// src/features/settings/communityNodes/composables/useInstallNode.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
function useInstallNode() {
	const communityNodesStore = useCommunityNodesStore();
	const nodeTypesStore = useNodeTypesStore();
	const credentialsStore = useCredentialsStore();
	const workflowDocumentStore = injectWorkflowDocumentStore();
	const userStore = useUsersStore();
	const loading = ref(false);
	const toast = useToast();
	const canvasOperations = useCanvasOperations();
	const telemetry = useTelemetry();
	const settingsStore = useSettingsStore();
	const typeAvailabilityPoliciesStore = useTypeAvailabilityPoliciesStore();
	const getNpmVersion = async (key) => {
		const communityNodeAttributes = await nodeTypesStore.getCommunityNodeAttributes(key);
		if (communityNodeAttributes) return communityNodeAttributes.npmVersion;
	};
	/** `undefined` when no policy restricts the node in the current project. */
	const describeSelectedNode = (nodeTypeName) => {
		const restriction = getNodeItemRestriction(nodeTypeName);
		if (!restriction) return void 0;
		const displayName = nodeTypesStore.getNodeType(nodeTypeName)?.displayName ?? nodeTypeName;
		return describeSelectedNodeRestriction(displayName, restriction.scope);
	};
	const installNode = async (props) => {
		if (!userStore.isAdminOrOwner) {
			const error = /* @__PURE__ */ new Error("User is not an owner or admin");
			toast.showError(error, i18n.baseText("settings.communityNodes.messages.install.error"));
			return {
				success: false,
				error
			};
		}
		if (props.telemetry) telemetry.track("user started cnr package install", {
			input_string: props.packageName,
			has_quick_connect: props.telemetry.hasQuickConnect,
			source: props.telemetry.source
		});
		try {
			loading.value = true;
			const installedPackage = props.type === "verified" && !settingsStore.isUnverifiedPackagesEnabled ? await communityNodesStore.installPackage(props.packageName, await getNpmVersion(props.nodeType)) : await communityNodesStore.installPackage(props.packageName);
			await Promise.all([
				nodeTypesStore.getNodeTypes(),
				nodeTypesStore.fetchCommunityNodePreviews(),
				credentialsStore.fetchCredentialTypes(true),
				typeAvailabilityPoliciesStore.reload()
			]);
			await nextTick();
			const nodeType = props.nodeType;
			const allNodes = workflowDocumentStore.value.allNodes;
			if (nodeType && allNodes.length) {
				const nodesToUpdate = allNodes.filter((node) => node.type === removePreviewToken(nodeType));
				canvasOperations.initializeUnknownNodes(nodesToUpdate);
			}
			const selectedNote = props.selectedNodeType ? describeSelectedNode(removePreviewToken(props.selectedNodeType)) : void 0;
			const policyNote = selectedNote ?? describeInstallPolicyNote(installedPackage.policyRestrictions, installedPackage.installedNodes.length);
			toast.showMessage({
				title: i18n.baseText("settings.communityNodes.messages.install.success"),
				...policyNote ? {
					type: "warning",
					message: policyNote
				} : { type: "success" }
			});
			return {
				success: true,
				restricted: selectedNote !== void 0
			};
		} catch (error) {
			toast.showError(error, i18n.baseText(isNodesApiVersionError(error) ? "settings.communityNodes.messages.install.incompatible.title" : "settings.communityNodes.messages.install.error"));
			return {
				success: false,
				error
			};
		} finally {
			loading.value = false;
		}
	};
	return {
		installNode,
		loading
	};
}
export { useInstallNode as t };
