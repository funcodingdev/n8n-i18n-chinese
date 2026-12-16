import { $d as createElementBlock, $f as ref, Cf as openBlock, Gd as Fragment, Gf as init_reactivity_esm_bundler, Lf as watch, Nf as useModel, Pp as toDisplayString, Qd as createCommentVNode, Ro as useRouter, Tf as renderList, Xd as createBaseVNode, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, gp as init_shared_esm_bundler, kp as normalizeClass, nf as createTextVNode, pf as mergeModels, rf as createVNode, uf as init_runtime_core_esm_bundler, zf as withCtx } from "./vendor-CJkLxfgM.js";
import { Cg as PROJECT_POLICY_VIEW, GE as useRootStore, GI as N8nSelect_default, JI as N8nInputLabel_default, KI as N8nOption_default, PE as useToast, Qh as createProjectPolicy, SF as Dialog_default, bF as DialogBody_default, gR as useI18n, iO as ResponseError, iR as N8nButton_default, nR as N8nText_default, pL as N8nCallout_default, sR as _plugin_vue_export_helper_default, yF as DialogFooter_default } from "./app-CZfoQdN6.js";
import { t as ProjectPolicyIcon_default } from "./ProjectPolicyIcon-JjHuqSit.js";
// ../../modules/type-availability-policies/frontend/src/policies-landing/AddProjectPolicyDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AddProjectPolicyDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AddProjectPolicyDialog",
	props: /*@__PURE__*/ mergeModels({
		projects: {},
		initialProjectId: {}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["listChanged"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const open = useModel(__props, "open");
		const emit = __emit;
		const i18n = useI18n();
		const router = useRouter();
		const toast = useToast();
		const rootStore = useRootStore();
		const projectId = ref();
		const saving = ref(false);
		const error = ref();
		const picked = computed(() => __props.projects.find((project) => project.projectId === projectId.value));
		watch(open, (isOpen) => {
			if (!isOpen) return;
			projectId.value = __props.projects.some((project) => project.projectId === __props.initialProjectId) ? __props.initialProjectId : void 0;
			error.value = void 0;
		});
		async function onAdd() {
			const project = picked.value;
			if (!project) return;
			saving.value = true;
			error.value = void 0;
			try {
				await createProjectPolicy(rootStore.restApiContext, project.projectId);
			} catch (e) {
				error.value = e instanceof Error ? e.message : String(e);
				if (e instanceof ResponseError && e.httpStatusCode === 409) {
					projectId.value = void 0;
					emit("listChanged");
				}
				return;
			} finally {
				saving.value = false;
			}
			emit("listChanged");
			toast.showMessage({
				type: "success",
				title: i18n.baseText("typeAvailabilityPolicies.addProjectPolicy.success.title", { interpolate: { name: project.name } }),
				message: i18n.baseText("typeAvailabilityPolicies.addProjectPolicy.success.message")
			});
			if (!open.value) return;
			open.value = false;
			router.push({
				name: PROJECT_POLICY_VIEW,
				params: { teamProjectId: project.projectId }
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: open.value,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
				header: unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.title"),
				"aria-description": unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.ariaDescription"),
				size: "medium",
				"data-test-id": "add-project-policy-dialog"
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [
						createVNode(unref(N8nText_default), {
							tag: "p",
							size: "small",
							color: "text-base"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.description")), 1)]),
							_: 1
						}),
						createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.project"),
							bold: false,
							size: "small"
						}, {
							default: withCtx(() => [createVNode(unref(N8nSelect_default), {
								modelValue: projectId.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => projectId.value = $event),
								placeholder: unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.placeholder"),
								teleported: false,
								"data-test-id": "add-project-policy-select"
							}, {
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.projects, (project) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: project.projectId,
										value: project.projectId,
										label: project.name
									}, {
										default: withCtx(() => [createBaseVNode("span", { class: normalizeClass(_ctx.$style.option) }, [createVNode(ProjectPolicyIcon_default, {
											icon: project.icon,
											size: "small"
										}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(project.name), 1)], 2)]),
										_: 2
									}, 1032, ["value", "label"]);
								}), 128))]),
								_: 1
							}, 8, ["modelValue", "placeholder"])]),
							_: 1
						}, 8, ["label"]),
						createVNode(unref(N8nText_default), {
							tag: "p",
							size: "xsmall",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.teamOnly")), 1)]),
							_: 1
						}),
						error.value ? (openBlock(), createBlock(unref(N8nCallout_default), {
							key: 0,
							theme: "danger",
							"data-test-id": "add-project-policy-error"
						}, {
							default: withCtx(() => [createVNode(unref(N8nText_default), {
								bold: "",
								size: "small"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.error")), 1)]),
								_: 1
							}), createVNode(unref(N8nText_default), {
								tag: "p",
								size: "small"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(error.value), 1)]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "ghost",
						onClick: _cache[1] || (_cache[1] = ($event) => open.value = false)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.cancel")), 1)]),
						_: 1
					}), createVNode(unref(N8nButton_default), {
						variant: "solid",
						disabled: !picked.value,
						loading: saving.value,
						"data-test-id": "add-project-policy-submit",
						onClick: onAdd
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("typeAvailabilityPolicies.addProjectPolicy.submit")), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"open",
				"header",
				"aria-description"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	body: "_body_137fl_1",
	option: "_option_137fl_7"
} }]]);
export { AddProjectPolicyDialog_default as t };
