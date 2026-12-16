import { $f as ref, Cf as openBlock, Gf as init_reactivity_esm_bundler, Lf as watch, Yd as computed, Zd as createBlock, af as defineComponent, cp as unref, np as shallowRef, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { $I as N8nEmptyState_default, GE as useRootStore, gR as useI18n, jL as N8nLoading_default } from "./app-CZfoQdN6.js";
import { n as getLoadedReviewChanges } from "./promotionReviewChanges-CC5XsQGR.js";
import { s as getPromotionReviewChanges } from "./promotions.api-3oQfYwj9.js";
import { t as PromotionBlockers_default } from "./PromotionBlockers-BHL_maF5.js";
// ../../modules/promotions/frontend/src/components/review/PromotionReviewIssues.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/promotions/frontend/src/components/review/PromotionReviewIssues.vue
var PromotionReviewIssues_default = /* @__PURE__ */ defineComponent({
	__name: "PromotionReviewIssues",
	props: { reviewId: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const state = ref("loading");
		const missingDependencies = shallowRef([]);
		const listed = computed(() => missingDependencies.value.map(({ project, ...entry }) => entry));
		let generation = 0;
		watch(() => props.reviewId, async (reviewId) => {
			const current = ++generation;
			const loaded = getLoadedReviewChanges(reviewId);
			if (loaded) {
				missingDependencies.value = loaded.missingDependencies;
				state.value = "ready";
				return;
			}
			state.value = "loading";
			try {
				const changes = await getPromotionReviewChanges(rootStore.restApiContext, reviewId);
				if (current !== generation) return;
				missingDependencies.value = changes.missingDependencies;
				state.value = "ready";
			} catch {
				if (current === generation) state.value = "error";
			}
		}, { immediate: true });
		return (_ctx, _cache) => {
			return state.value === "loading" ? (openBlock(), createBlock(unref(N8nLoading_default), {
				key: 0,
				rows: 6,
				"data-test-id": "promotion-review-issues-loading"
			})) : state.value === "error" ? (openBlock(), createBlock(unref(N8nEmptyState_default), {
				key: 1,
				icon: {
					type: "icon",
					value: "circle-alert"
				},
				heading: unref(i18n).baseText("promotions.review.issues.error"),
				"data-test-id": "promotion-review-issues-error"
			}, null, 8, ["heading"])) : (openBlock(), createBlock(PromotionBlockers_default, {
				key: 2,
				check: null,
				"missing-dependencies": listed.value,
				busy: false,
				intro: unref(i18n).baseText("promotions.review.issues.intro"),
				"outside-description": unref(i18n).baseText("promotions.review.issues.outsideDescription"),
				"plain-workflow-names": "",
				"data-test-id": "promotion-review-issues"
			}, null, 8, [
				"missing-dependencies",
				"intro",
				"outside-description"
			]));
		};
	}
});
export { PromotionReviewIssues_default as default };
