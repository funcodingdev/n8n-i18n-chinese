import { CD as useToast, ND as useRootStore, PA as isPromotionGitHostType, ag as useMessage, qO as ResponseError, xz as useI18n } from "./app-f9PnIkQ4.js";
import { o as deletePromotionEnvironment, s as deleteProviderIfUnused } from "./promotionsSettings.api-CqaC4r-g.js";
// ../../modules/promotions/frontend/src/composables/usePromotionEnvironmentRemoval.ts
function usePromotionEnvironmentRemoval() {
	const i18n = useI18n();
	const toast = useToast();
	const message = useMessage();
	const rootStore = useRootStore();
	/** Asks first. Returns true when the environment is gone. */
	async function removeEnvironment(environment, onConfirmed) {
		const messageKey = environment.direction === "promote" && isPromotionGitHostType(environment.provider.type) ? "settings.promotions.environment.remove.confirm.message.gitHost" : "settings.promotions.environment.remove.confirm.message";
		if (await message.confirm(i18n.baseText(messageKey, { interpolate: { name: environment.name } }), i18n.baseText("settings.promotions.environment.remove.confirm.title"), {
			confirmButtonText: i18n.baseText("settings.promotions.environment.remove.confirm.button"),
			cancelButtonText: i18n.baseText("generic.cancel"),
			customClass: "el-message-box--destructive",
			showClose: true
		}) !== "confirm") return false;
		onConfirmed?.();
		const context = rootStore.publicApiContext;
		try {
			await deletePromotionEnvironment(context, environment.id);
		} catch (error) {
			if (!(error instanceof ResponseError && error.httpStatusCode === 404)) {
				toast.showError(error, i18n.baseText("settings.promotions.environment.toast.error.remove"));
				return false;
			}
		}
		try {
			await deleteProviderIfUnused(context, environment.provider.id);
		} catch (error) {
			toast.showError(error, i18n.baseText("settings.promotions.provider.toast.error.delete"));
		}
		return true;
	}
	return { removeEnvironment };
}
export { usePromotionEnvironmentRemoval as t };
