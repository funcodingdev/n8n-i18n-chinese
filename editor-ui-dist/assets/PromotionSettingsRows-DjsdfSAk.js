import { Cf as withCtx, Fd as createBlock, Jd as init_runtime_core_esm_bundler, Kf as unref, Ld as createElementBlock, Lf as ref, Nd as computed, Ud as defineComponent, Vd as createVNode, if as onMounted, kd as Fragment, kf as init_reactivity_esm_bundler, lf as renderList, sf as openBlock } from "./vendor-BmMVt6si.js";
import { BP as SettingsRow_default, DF as Select_default, EO as UpdatePromotionSettingsDto, FI as useI18n, IP as SettingsRowGroup_default, IT as useRootStore, TT as useToast } from "./app-l3tm443v.js";
import { d as updatePromotionSettings, l as getPromotionSettings } from "./promotions.api-hI1Imskr.js";
// ../../modules/promotions/frontend/src/components/PromotionSettingsRows.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/promotions/frontend/src/components/PromotionSettingsRows.vue
var PromotionSettingsRows_default = /* @__PURE__ */ defineComponent({
	__name: "PromotionSettingsRows",
	props: { settings: {} },
	setup(__props) {
		const props = __props;
		const SETTING_TEXT = {
			whoCanPromote: {
				title: "settings.promotions.projectAccess.whoCanPromote.title",
				description: "settings.promotions.projectAccess.whoCanPromote.description"
			},
			whoCanApprove: {
				title: "settings.promotions.projectAccess.whoCanApprove.title",
				description: "settings.promotions.projectAccess.whoCanApprove.description"
			},
			whoCanApply: {
				title: "settings.promotions.projectAccess.whoCanApply.title",
				description: "settings.promotions.projectAccess.whoCanApply.description"
			},
			requireApproval: {
				title: "settings.promotions.reviews.requireApproval.title",
				description: "settings.promotions.reviews.requireApproval.description"
			}
		};
		const ACCESS_LABEL = {
			instanceAdmins: "settings.promotions.projectAccess.option.instanceAdmins",
			projectAdmins: "settings.promotions.projectAccess.option.projectAdmins",
			projectAdminsAndEditors: "settings.promotions.projectAccess.option.projectAdminsAndEditors"
		};
		const OPTION_LABEL = {
			whoCanPromote: ACCESS_LABEL,
			whoCanApprove: ACCESS_LABEL,
			whoCanApply: ACCESS_LABEL,
			requireApproval: {
				whenConfigured: "settings.promotions.reviews.requireApproval.option.whenConfigured",
				alwaysRequired: "settings.promotions.reviews.requireApproval.option.alwaysRequired"
			}
		};
		const i18n = useI18n();
		const toast = useToast();
		const rootStore = useRootStore();
		const values = ref();
		const saving = ref(false);
		const disabled = computed(() => !values.value || saving.value);
		const optionsOf = (setting) => Object.entries(OPTION_LABEL[setting]).map(([value, label]) => ({
			value,
			label: i18n.baseText(label)
		}));
		onMounted(async () => {
			try {
				values.value = await getPromotionSettings(rootStore.publicApiContext);
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.promotions.projectAccess.toast.error.load"), { message: i18n.baseText("settings.promotions.projectAccess.toast.error.description") });
			}
		});
		async function save(setting, selected) {
			if (!values.value || selected === void 0 || selected === values.value[setting]) return;
			const parsed = UpdatePromotionSettingsDto.safeParse({ [setting]: selected });
			if (!parsed.success) return;
			const change = parsed.data;
			const previous = values.value;
			values.value = {
				...previous,
				...change
			};
			saving.value = true;
			try {
				values.value = await updatePromotionSettings(rootStore.publicApiContext, change);
				toast.showMessage({
					title: i18n.baseText("settings.promotions.projectAccess.toast.saved"),
					type: "success"
				});
			} catch (error) {
				values.value = await getPromotionSettings(rootStore.publicApiContext).catch(() => previous);
				toast.showError(error, i18n.baseText("settings.promotions.projectAccess.toast.error.save"), { message: i18n.baseText("settings.promotions.projectAccess.toast.error.description") });
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsRowGroup_default), null, {
				default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(props.settings, (setting) => {
					return openBlock(), createBlock(unref(SettingsRow_default), {
						key: setting,
						title: unref(i18n).baseText(SETTING_TEXT[setting].title),
						description: unref(i18n).baseText(SETTING_TEXT[setting].description)
					}, {
						action: withCtx(() => [createVNode(unref(Select_default), {
							"model-value": values.value?.[setting],
							items: optionsOf(setting),
							size: "medium",
							disabled: disabled.value,
							"aria-label": unref(i18n).baseText(SETTING_TEXT[setting].title),
							"data-test-id": `promotion-setting-${setting}`,
							"onUpdate:modelValue": (selected) => save(setting, selected)
						}, null, 8, [
							"model-value",
							"items",
							"disabled",
							"aria-label",
							"data-test-id",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1032, ["title", "description"]);
				}), 128))]),
				_: 1
			});
		};
	}
});
export { PromotionSettingsRows_default as t };
