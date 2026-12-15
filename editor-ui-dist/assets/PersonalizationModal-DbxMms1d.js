import { Bd as createTextVNode, Cf as withCtx, Fd as createBlock, Ho as useRouter, Jd as init_runtime_core_esm_bundler, Kf as unref, Lf as ref, Nd as computed, Pd as createBaseVNode, Ud as defineComponent, Vd as createVNode, Vo as useRoute, ep as init_shared_esm_bundler, kf as init_reactivity_esm_bundler, pp as normalizeClass, sf as openBlock, vp as toDisplayString } from "./vendor-BmMVt6si.js";
import { $b as ROLE_CUSTOMER_SUPPORT, $y as COMPANY_SIZE_500_999, Ab as MARKETING_AUTOMATION_OTHER, Bb as PHYSICAL_RETAIL_OR_SERVICES, CI as N8nButton_default, Cb as MANUFACTURING_INDUSTRY, DT as VIEWS, Db as MARKETING_AUTOMATION_DATA_SYNCHING, Dy as COMMUNITY_PLUS_ENROLLMENT_MODAL, EI as _plugin_vue_export_helper_default, Eb as MARKETING_AUTOMATION_CUSTOMER_COMMUNICATION, FI as useI18n, FT as useSettingsStore, Fb as OTHER_COMPANY_INDUSTRY_EXTENDED_KEY, GN as DialogBody_default, Gb as REPORTED_SOURCE_KEY, Gy as AUTOMATION_BENEFICIARY_KEY, Hb as REPORTED_SOURCE_EVENT, IT as useRootStore, Ib as OTHER_COMPANY_TYPE, Jb as REPORTED_SOURCE_OTHER_KEY, Jy as AUTOMATION_BENEFICIARY_SELF, KN as DialogDescription_default, Kb as REPORTED_SOURCE_LINKEDIN, Ky as AUTOMATION_BENEFICIARY_MY_TEAM, Lb as OTHER_INDUSTRY_OPTION, Mb as MARKETING_INDUSTRY, NT as useUsersStore, Nb as MEDIA_INDUSTRY, Ob as MARKETING_AUTOMATION_GOAL_KEY, PT as PERSONALIZATION_MODAL_KEY, Pb as OTHER_AUTOMATION_GOAL, Qb as ROLE_BUSINESS_OWNER, Qy as COMPANY_SIZE_20_99, Rb as OTHER_MARKETING_AUTOMATION_GOAL_KEY, Sb as LEGAL_INDUSTRY, TT as useToast, Tb as MARKETING_AUTOMATION_AD_CAMPAIGN, Ub as REPORTED_SOURCE_FRIEND, Vb as REAL_ESTATE_OR_CONSTRUCTION, WN as DialogFooter_default, Wb as REPORTED_SOURCE_GOOGLE, Xb as REPORTED_SOURCE_TWITTER, Xy as COMPANY_SIZE_1000_OR_MORE, Yb as REPORTED_SOURCE_PODCAST, Yv as useUIStore, Yy as COMPANY_INDUSTRY_EXTENDED_KEY, Zb as REPORTED_SOURCE_YOUTUBE, Zy as COMPANY_SIZE_100_499, _b as FINANCE_INSURANCE_INDUSTRY, ab as DEVOPS_AUTOMATION_CLOUD_INFRASTRUCTURE_ORCHESTRATION_GOAL, ax as ROLE_OTHER_KEY, cb as DEVOPS_AUTOMATION_GOAL_OTHER_KEY, cu as isInstanceAiChatRoute, cx as SAAS_COMPANY_TYPE, db as DEVOPS_MONITORING_AND_ALERTING_GOAL, dx as TELECOMS_INDUSTRY, eb as COMPANY_SIZE_KEY, ex as ROLE_DATA_SCIENCE, fb as DEVOPS_REPORTING_GOAL, gb as EDUCATION_TYPE, hb as ECOMMERCE_COMPANY_TYPE, iN as getResourcePermissions, ib as DEVOPS_AUTOMATION_CI_CD_GOAL, ix as ROLE_OTHER, jF as createFormEventBus, jb as MARKETING_AUTOMATION_REPORTING, kb as MARKETING_AUTOMATION_LEAD_GENERATION_GOAL, kx as usePostHog, lx as SECURITY_INDUSTRY, mb as DIGITAL_AGENCY_COMPANY_TYPE, nb as COMPANY_TYPE_KEY, nx as ROLE_ENGINEERING, ob as DEVOPS_AUTOMATION_DATA_SYNCING_GOAL, ox as ROLE_SALES_AND_MARKETING, pb as DEVOPS_TICKETING_SYSTEMS_INTEGRATIONS_GOAL, qN as Dialog_default, qb as REPORTED_SOURCE_OTHER, qy as AUTOMATION_BENEFICIARY_OTHER_TEAMS, rp as useExternalHooks, rx as ROLE_KEY, sb as DEVOPS_AUTOMATION_GOAL_KEY, sx as ROLE_SECURITY, tb as COMPANY_SIZE_PERSONAL_USE, tx as ROLE_DEVOPS, uF as N8nFormInputs_default, ub as DEVOPS_INCIDENT_RESPONSE_GOAL, ux as SYSTEMS_INTEGRATOR_COMPANY_TYPE, vb as GOVERNMENT_INDUSTRY, wb as MARKETING_AUTOMATION_ACTIONS, xb as IT_INDUSTRY, yb as HEALTHCARE_INDUSTRY, zb as PERSONAL_COMPANY_TYPE } from "./app-l3tm443v.js";
// src/features/settings/users/components/PersonalizationModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SURVEY_VERSION = "v4";
var PersonalizationModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "PersonalizationModal",
	setup(__props) {
		const externalHooks = useExternalHooks();
		const formBus = createFormEventBus();
		const { showError } = useToast();
		const i18n = useI18n();
		const rootStore = useRootStore();
		const usersStore = useUsersStore();
		const settingsStore = useSettingsStore();
		const posthogStore = usePostHog();
		const route = useRoute();
		const router = useRouter();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[PERSONALIZATION_MODAL_KEY]?.open === true);
		const formValues = ref({});
		const isSaving = ref(false);
		const userPermissions = computed(() => getResourcePermissions(usersStore.currentUser?.globalScopes));
		const survey = computed(() => [
			{
				name: COMPANY_TYPE_KEY,
				properties: {
					label: i18n.baseText("personalizationModal.whatBestDescribesYourCompany"),
					type: "select",
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							label: i18n.baseText("personalizationModal.saas"),
							value: SAAS_COMPANY_TYPE
						},
						{
							label: i18n.baseText("personalizationModal.eCommerce"),
							value: ECOMMERCE_COMPANY_TYPE
						},
						{
							label: i18n.baseText("personalizationModal.digitalAgencyOrConsultant"),
							value: DIGITAL_AGENCY_COMPANY_TYPE
						},
						{
							label: i18n.baseText("personalizationModal.systemsIntegrator"),
							value: SYSTEMS_INTEGRATOR_COMPANY_TYPE
						},
						{
							value: EDUCATION_TYPE,
							label: i18n.baseText("personalizationModal.education")
						},
						{
							label: i18n.baseText("personalizationModal.other"),
							value: OTHER_COMPANY_TYPE
						},
						{
							label: i18n.baseText("personalizationModal.imNotUsingN8nForWork"),
							value: PERSONAL_COMPANY_TYPE
						}
					]
				}
			},
			{
				name: COMPANY_INDUSTRY_EXTENDED_KEY,
				properties: {
					type: "multi-select",
					label: i18n.baseText("personalizationModal.whichIndustriesIsYourCompanyIn"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							value: FINANCE_INSURANCE_INDUSTRY,
							label: i18n.baseText("personalizationModal.financeOrInsurance")
						},
						{
							value: GOVERNMENT_INDUSTRY,
							label: i18n.baseText("personalizationModal.government")
						},
						{
							value: HEALTHCARE_INDUSTRY,
							label: i18n.baseText("personalizationModal.healthcare")
						},
						{
							value: IT_INDUSTRY,
							label: i18n.baseText("personalizationModal.it")
						},
						{
							value: LEGAL_INDUSTRY,
							label: i18n.baseText("personalizationModal.legal")
						},
						{
							value: "msp",
							label: i18n.baseText("personalizationModal.managedServiceProvider")
						},
						{
							value: MARKETING_INDUSTRY,
							label: i18n.baseText("personalizationModal.marketing")
						},
						{
							value: MEDIA_INDUSTRY,
							label: i18n.baseText("personalizationModal.media")
						},
						{
							value: MANUFACTURING_INDUSTRY,
							label: i18n.baseText("personalizationModal.manufacturing")
						},
						{
							value: PHYSICAL_RETAIL_OR_SERVICES,
							label: i18n.baseText("personalizationModal.physicalRetailOrServices")
						},
						{
							value: REAL_ESTATE_OR_CONSTRUCTION,
							label: i18n.baseText("personalizationModal.realEstateOrConstruction")
						},
						{
							value: SECURITY_INDUSTRY,
							label: i18n.baseText("personalizationModal.security")
						},
						{
							value: TELECOMS_INDUSTRY,
							label: i18n.baseText("personalizationModal.telecoms")
						},
						{
							value: OTHER_INDUSTRY_OPTION,
							label: i18n.baseText("personalizationModal.otherPleaseSpecify")
						}
					]
				},
				shouldDisplay(values) {
					return values[COMPANY_TYPE_KEY] === OTHER_COMPANY_TYPE;
				}
			},
			{
				name: OTHER_COMPANY_INDUSTRY_EXTENDED_KEY,
				properties: { placeholder: i18n.baseText("personalizationModal.specifyYourCompanysIndustry") },
				shouldDisplay(values) {
					const companyType = values[COMPANY_TYPE_KEY];
					const companyIndustry = values[COMPANY_INDUSTRY_EXTENDED_KEY];
					return companyType === "other" && !!companyIndustry && companyIndustry.includes("other");
				}
			},
			{
				name: ROLE_KEY,
				properties: {
					type: "select",
					label: i18n.baseText("personalizationModal.whichRoleBestDescribesYou"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							value: ROLE_BUSINESS_OWNER,
							label: i18n.baseText("personalizationModal.businessOwner")
						},
						{
							value: ROLE_CUSTOMER_SUPPORT,
							label: i18n.baseText("personalizationModal.customerSupport")
						},
						{
							value: ROLE_DATA_SCIENCE,
							label: i18n.baseText("personalizationModal.dataScience")
						},
						{
							value: ROLE_DEVOPS,
							label: i18n.baseText("personalizationModal.devops")
						},
						{
							value: "it",
							label: i18n.baseText("personalizationModal.it")
						},
						{
							value: ROLE_ENGINEERING,
							label: i18n.baseText("personalizationModal.engineering")
						},
						{
							value: ROLE_SALES_AND_MARKETING,
							label: i18n.baseText("personalizationModal.salesAndMarketing")
						},
						{
							value: ROLE_SECURITY,
							label: i18n.baseText("personalizationModal.security")
						},
						{
							value: ROLE_OTHER,
							label: i18n.baseText("personalizationModal.otherPleaseSpecify")
						}
					]
				},
				shouldDisplay(values) {
					return values[COMPANY_TYPE_KEY] !== PERSONAL_COMPANY_TYPE;
				}
			},
			{
				name: ROLE_OTHER_KEY,
				properties: { placeholder: i18n.baseText("personalizationModal.specifyYourRole") },
				shouldDisplay(values) {
					const companyType = values[COMPANY_TYPE_KEY];
					const role = values[ROLE_KEY];
					return companyType !== "personal" && role === "other";
				}
			},
			{
				name: DEVOPS_AUTOMATION_GOAL_KEY,
				properties: {
					type: "multi-select",
					label: i18n.baseText("personalizationModal.whatAreYouLookingToAutomate"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							value: DEVOPS_AUTOMATION_CI_CD_GOAL,
							label: i18n.baseText("personalizationModal.cicd")
						},
						{
							value: DEVOPS_AUTOMATION_CLOUD_INFRASTRUCTURE_ORCHESTRATION_GOAL,
							label: i18n.baseText("personalizationModal.cloudInfrastructureOrchestration")
						},
						{
							value: DEVOPS_AUTOMATION_DATA_SYNCING_GOAL,
							label: i18n.baseText("personalizationModal.dataSynching")
						},
						{
							value: DEVOPS_INCIDENT_RESPONSE_GOAL,
							label: i18n.baseText("personalizationModal.incidentResponse")
						},
						{
							value: DEVOPS_MONITORING_AND_ALERTING_GOAL,
							label: i18n.baseText("personalizationModal.monitoringAndAlerting")
						},
						{
							value: DEVOPS_REPORTING_GOAL,
							label: i18n.baseText("personalizationModal.reporting")
						},
						{
							value: DEVOPS_TICKETING_SYSTEMS_INTEGRATIONS_GOAL,
							label: i18n.baseText("personalizationModal.ticketingSystemsIntegrations")
						},
						{
							value: OTHER_AUTOMATION_GOAL,
							label: i18n.baseText("personalizationModal.other")
						}
					]
				},
				shouldDisplay(values) {
					const companyType = values[COMPANY_TYPE_KEY];
					const role = values[ROLE_KEY];
					return companyType !== "personal" && [
						"devops",
						"engineering",
						"it"
					].includes(role);
				}
			},
			{
				name: DEVOPS_AUTOMATION_GOAL_OTHER_KEY,
				properties: { placeholder: i18n.baseText("personalizationModal.specifyYourAutomationGoal") },
				shouldDisplay(values) {
					const companyType = values[COMPANY_TYPE_KEY];
					const goals = values[DEVOPS_AUTOMATION_GOAL_KEY];
					const role = values[ROLE_KEY];
					return companyType !== "personal" && [
						"devops",
						"engineering",
						"it"
					].includes(role) && !!goals && goals.includes("other");
				}
			},
			{
				name: MARKETING_AUTOMATION_GOAL_KEY,
				properties: {
					type: "multi-select",
					label: i18n.baseText("personalizationModal.specifySalesMarketingGoal"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							label: i18n.baseText("personalizationModal.leadGeneration"),
							value: MARKETING_AUTOMATION_LEAD_GENERATION_GOAL
						},
						{
							label: i18n.baseText("personalizationModal.customerCommunication"),
							value: MARKETING_AUTOMATION_CUSTOMER_COMMUNICATION
						},
						{
							label: i18n.baseText("personalizationModal.customerActions"),
							value: MARKETING_AUTOMATION_ACTIONS
						},
						{
							label: i18n.baseText("personalizationModal.adCampaign"),
							value: MARKETING_AUTOMATION_AD_CAMPAIGN
						},
						{
							label: i18n.baseText("personalizationModal.reporting"),
							value: MARKETING_AUTOMATION_REPORTING
						},
						{
							label: i18n.baseText("personalizationModal.dataSynching"),
							value: MARKETING_AUTOMATION_DATA_SYNCHING
						},
						{
							label: i18n.baseText("personalizationModal.other"),
							value: MARKETING_AUTOMATION_OTHER
						}
					]
				},
				shouldDisplay(values) {
					const companyType = values[COMPANY_TYPE_KEY];
					const role = values[ROLE_KEY];
					return companyType !== "personal" && role === "sales-and-marketing";
				}
			},
			{
				name: OTHER_MARKETING_AUTOMATION_GOAL_KEY,
				properties: { placeholder: i18n.baseText("personalizationModal.specifyOtherSalesAndMarketingGoal") },
				shouldDisplay(values) {
					const companyType = values[COMPANY_TYPE_KEY];
					const goals = values[MARKETING_AUTOMATION_GOAL_KEY];
					const role = values[ROLE_KEY];
					return companyType !== "personal" && role === "sales-and-marketing" && !!goals && goals.includes("other");
				}
			},
			{
				name: AUTOMATION_BENEFICIARY_KEY,
				properties: {
					type: "select",
					label: i18n.baseText("personalizationModal.specifyAutomationBeneficiary"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							label: i18n.baseText("personalizationModal.myself"),
							value: AUTOMATION_BENEFICIARY_SELF
						},
						{
							label: i18n.baseText("personalizationModal.myTeam"),
							value: AUTOMATION_BENEFICIARY_MY_TEAM
						},
						{
							label: i18n.baseText("personalizationModal.otherTeams"),
							value: AUTOMATION_BENEFICIARY_OTHER_TEAMS
						}
					]
				},
				shouldDisplay(values) {
					return values[COMPANY_TYPE_KEY] !== PERSONAL_COMPANY_TYPE;
				}
			},
			{
				name: COMPANY_SIZE_KEY,
				properties: {
					type: "select",
					label: i18n.baseText("personalizationModal.howBigIsYourCompany"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							label: i18n.baseText("personalizationModal.lessThan20People"),
							value: "<20"
						},
						{
							label: `20-99 ${i18n.baseText("personalizationModal.people")}`,
							value: COMPANY_SIZE_20_99
						},
						{
							label: `100-499 ${i18n.baseText("personalizationModal.people")}`,
							value: COMPANY_SIZE_100_499
						},
						{
							label: `500-999 ${i18n.baseText("personalizationModal.people")}`,
							value: COMPANY_SIZE_500_999
						},
						{
							label: `1000+ ${i18n.baseText("personalizationModal.people")}`,
							value: COMPANY_SIZE_1000_OR_MORE
						},
						{
							label: i18n.baseText("personalizationModal.imNotUsingN8nForWork"),
							value: COMPANY_SIZE_PERSONAL_USE
						}
					]
				},
				shouldDisplay(values) {
					return values[COMPANY_TYPE_KEY] !== PERSONAL_COMPANY_TYPE;
				}
			},
			{
				name: REPORTED_SOURCE_KEY,
				properties: {
					type: "select",
					label: i18n.baseText("personalizationModal.howDidYouHearAboutN8n"),
					placeholder: i18n.baseText("personalizationModal.select"),
					options: [
						{
							label: "Google",
							value: REPORTED_SOURCE_GOOGLE
						},
						{
							label: "Twitter",
							value: REPORTED_SOURCE_TWITTER
						},
						{
							label: "LinkedIn",
							value: REPORTED_SOURCE_LINKEDIN
						},
						{
							label: "YouTube",
							value: REPORTED_SOURCE_YOUTUBE
						},
						{
							label: "ChatGPT / LLM",
							value: "llm"
						},
						{
							label: i18n.baseText("personalizationModal.friendWordOfMouth"),
							value: REPORTED_SOURCE_FRIEND
						},
						{
							label: i18n.baseText("personalizationModal.podcast"),
							value: REPORTED_SOURCE_PODCAST
						},
						{
							label: i18n.baseText("personalizationModal.event"),
							value: REPORTED_SOURCE_EVENT
						},
						{
							label: i18n.baseText("personalizationModal.otherPleaseSpecify"),
							value: REPORTED_SOURCE_OTHER
						}
					]
				}
			},
			{
				name: REPORTED_SOURCE_OTHER_KEY,
				properties: { placeholder: i18n.baseText("personalizationModal.specifyReportedSource") },
				shouldDisplay(values) {
					return values[REPORTED_SOURCE_KEY] === REPORTED_SOURCE_OTHER;
				}
			}
		]);
		const onSave = () => {
			formBus.emit("submit");
		};
		const closeCallback = () => {
			if (route.name !== VIEWS.HOMEPAGE && !isInstanceAiChatRoute(route.name)) router.replace({ name: VIEWS.HOMEPAGE });
		};
		const closeDialog = () => {
			if (uiStore.modalsById["personalization"]?.open !== true) return;
			uiStore.closeModal(PERSONALIZATION_MODAL_KEY);
			if (settingsStore.deploymentType === "default" && userPermissions.value.community.register) uiStore.openModalWithData({
				name: COMMUNITY_PLUS_ENROLLMENT_MODAL,
				data: {
					closeCallback,
					customHeading: void 0
				}
			});
			else closeCallback();
		};
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		const onSubmit = async (values) => {
			isSaving.value = true;
			try {
				const completedSurvey = {
					...values,
					version: SURVEY_VERSION,
					personalization_survey_submitted_at: (/* @__PURE__ */ new Date()).toISOString(),
					personalization_survey_n8n_version: rootStore.versionCli
				};
				await externalHooks.run("personalizationModal.onSubmit", completedSurvey);
				await usersStore.submitPersonalizationSurvey(completedSurvey);
				posthogStore.setMetadata(completedSurvey, "user");
			} catch (e) {
				showError(e, "Error while submitting results");
			} finally {
				isSaving.value = false;
				closeDialog();
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "medium",
				header: unref(i18n).baseText("personalizationModal.customizeN8n"),
				"show-close-button": false,
				"close-on-overlay-click": false,
				"close-on-escape": false,
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { "data-test-id": `${unref(PERSONALIZATION_MODAL_KEY)}-modal` }, {
					default: withCtx(() => [createVNode(unref(DialogDescription_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("personalizationModal.theseQuestionsHelpUs")), 1)]),
						_: 1
					}), createBaseVNode("div", {
						class: normalizeClass(_ctx.$style.container),
						"data-test-id": "personalization-form"
					}, [createVNode(unref(N8nFormInputs_default), {
						modelValue: formValues.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formValues.value = $event),
						inputs: survey.value,
						"column-view": true,
						"event-bus": unref(formBus),
						teleported: false,
						"tag-size": "small",
						onSubmit
					}, null, 8, [
						"modelValue",
						"inputs",
						"event-bus"
					])], 2)]),
					_: 1
				}, 8, ["data-test-id"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						loading: isSaving.value,
						label: unref(i18n).baseText("personalizationModal.getStarted"),
						float: "right",
						onClick: onSave
					}, null, 8, ["loading", "label"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { container: "_container_2zzx1_1" } }]]);
export { PersonalizationModal_default as default };
