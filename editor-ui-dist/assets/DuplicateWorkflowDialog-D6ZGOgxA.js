import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Id as init_runtime_dom_esm_bundler, Lf as watch, Ro as useRouter, Ud as withKeys, Xd as createBaseVNode, Yd as computed, Zd as createBlock, _f as onBeforeUnmount, af as defineComponent, bf as onMounted, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { $p as useWorkflowsStore, BE as useTelemetry, PE as useToast, Pg as useWorkflowHelpers, SF as Dialog_default, Ug as useWorkflowsListStore, Xp as useEmptyCanvasGroupsFlag, aL as createEventBus, bF as DialogBody_default, eb as useUIStore, gR as useI18n, iR as N8nButton_default, jg as useCredentialsStore, qL as Input_default, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default, yp as useWorkflowSaving } from "./app-CZfoQdN6.js";
import { t as WorkflowTagsDropdown_default } from "./WorkflowTagsDropdown-BGWX2moJ.js";
// src/features/workflows/components/DuplicateWorkflowDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler(), init_shared_esm_bundler();
var DuplicateWorkflowDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "DuplicateWorkflowDialog",
	props: {
		modalName: {},
		isActive: { type: Boolean },
		data: {}
	},
	setup(__props) {
		const props = __props;
		const router = useRouter();
		const workflowSaving = useWorkflowSaving({ router });
		const emptyCanvasGroupsEnabled = useEmptyCanvasGroupsFlag();
		const workflowHelpers = useWorkflowHelpers();
		const { showMessage, showError } = useToast();
		const i18n = useI18n();
		const telemetry = useTelemetry();
		const credentialsStore = useCredentialsStore();
		const uiStore = useUIStore();
		const workflowsStore = useWorkflowsStore();
		const workflowsListStore = useWorkflowsListStore();
		const name = ref("");
		const currentTagIds = ref(props.data.tags);
		const isSaving = ref(false);
		const prevTagIds = ref(currentTagIds.value);
		const dropdownBus = createEventBus();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const focusOnSelect = () => {
			dropdownBus.emit("focus");
		};
		const onTagsBlur = () => {
			prevTagIds.value = currentTagIds.value;
		};
		const onTagsEsc = () => {
			currentTagIds.value = prevTagIds.value;
		};
		let unmounted = false;
		onBeforeUnmount(() => {
			unmounted = true;
		});
		const closeDialog = () => {
			if (unmounted) return;
			if (uiStore.modalsById[props.modalName]?.open !== true) return;
			uiStore.closeModal(props.modalName);
		};
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const save = async () => {
			const workflowName = name.value.trim();
			if (!workflowName) {
				showMessage({
					title: i18n.baseText("duplicateWorkflowDialog.errors.missingName.title"),
					message: i18n.baseText("duplicateWorkflowDialog.errors.missingName.message"),
					type: "error"
				});
				return;
			}
			const parentFolderId = props.data.parentFolderId;
			const currentWorkflowId = props.data.id;
			isSaving.value = true;
			try {
				let workflowToCreate;
				if (workflowsStore.isWorkflowSaved[props.data.id]) {
					const { createdAt, updatedAt, usedCredentials, id, homeProject, sharedWithProjects, activeVersionId, activeVersion, active, parentFolder, ...workflow } = await workflowsListStore.fetchWorkflow(props.data.id);
					workflowToCreate = {
						...workflow,
						projectId: homeProject?.id
					};
					workflowHelpers.removeForeignCredentialsFromWorkflow(workflowToCreate, credentialsStore.allCredentials);
				}
				if (await workflowSaving.saveAsNewWorkflow({
					name: workflowName,
					data: workflowToCreate,
					tags: currentTagIds.value,
					resetWebhookUrls: true,
					openInNewWindow: true,
					resetNodeIds: true,
					requestNewId: true,
					parentFolderId,
					stripEmptyCanvasGroups: !emptyCanvasGroupsEnabled.value
				})) {
					closeDialog();
					telemetry.track("User duplicated workflow", {
						old_workflow_id: currentWorkflowId,
						workflow_id: props.data.id,
						sharing_role: workflowHelpers.getWorkflowProjectRole(props.data.id)
					});
					props.data.externalEventBus?.emit("workflow-duplicated", { id: props.data.id });
				}
			} catch (error) {
				if (error.httpStatusCode === 403) {
					error.message = i18n.baseText("duplicateWorkflowDialog.errors.forbidden.message");
					showError(error, i18n.baseText("duplicateWorkflowDialog.errors.forbidden.title"));
				} else showError(error, i18n.baseText("duplicateWorkflowDialog.errors.generic.title"));
			} finally {
				isSaving.value = false;
			}
		};
		watch(() => props.isActive, (active) => {
			if (active) focusOnSelect();
		});
		onMounted(async () => {
			name.value = await workflowsStore.getDuplicateCurrentWorkflowName(props.data.name);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: unref(i18n).baseText("duplicateWorkflowDialog.duplicateWorkflow"),
				"data-test-id": `${__props.modalName}-modal`,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.content),
						onKeydown: withKeys(save, ["enter"])
					}, [createVNode(unref(Input_default), {
						modelValue: name.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => name.value = $event),
						placeholder: unref(i18n).baseText("duplicateWorkflowDialog.enterWorkflowName"),
						maxlength: unref(128)
					}, null, 8, [
						"modelValue",
						"placeholder",
						"maxlength"
					]), createVNode(WorkflowTagsDropdown_default, {
						ref: "dropdown",
						modelValue: currentTagIds.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => currentTagIds.value = $event),
						"create-enabled": true,
						"event-bus": unref(dropdownBus),
						placeholder: unref(i18n).baseText("duplicateWorkflowDialog.chooseOrCreateATag"),
						onBlur: onTagsBlur,
						onEsc: onTagsEsc
					}, null, 8, [
						"modelValue",
						"event-bus",
						"placeholder"
					])], 34)]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), {
						variant: "outline",
						disabled: isSaving.value,
						label: unref(i18n).baseText("duplicateWorkflowDialog.cancel"),
						onClick: closeDialog
					}, null, 8, ["disabled", "label"]), createVNode(unref(N8nButton_default), {
						loading: isSaving.value,
						label: unref(i18n).baseText("duplicateWorkflowDialog.save"),
						onClick: save
					}, null, 8, ["loading", "label"])], 2)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"data-test-id"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_1hg8t_1",
	footer: "_footer_1hg8t_5"
} }]]);
export { DuplicateWorkflowDialog_default as default };
