import { Af as openBlock, _f as init_runtime_core_esm_bundler, ff as defineComponent, if as createBlock, nf as computed } from "./vendor-DVQduz7e.js";
import { t as TagsDropdown_default } from "./TagsDropdown-B4IdRFJd.js";
import { Bb as ANNOTATION_TAGS_MANAGER_MODAL_KEY, m_ as useAnnotationTagsStore, zb as useUIStore } from "./app-f9PnIkQ4.js";
import { t as useAnnotationTagPermissions } from "./useTagPermissions-pMEXqYKx.js";
// src/features/shared/tags/components/AnnotationTagsDropdown.ee.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/features/shared/tags/components/AnnotationTagsDropdown.ee.vue
var AnnotationTagsDropdown_ee_default = /* @__PURE__ */ defineComponent({
	__name: "AnnotationTagsDropdown.ee",
	props: {
		placeholder: { default: "" },
		modelValue: { default: () => [] },
		createEnabled: {
			type: Boolean,
			default: false
		},
		eventBus: { default: null }
	},
	emits: [
		"update:modelValue",
		"esc",
		"blur"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const tagsStore = useAnnotationTagsStore();
		const uiStore = useUIStore();
		const { canCreate: canCreateTag, canManage } = useAnnotationTagPermissions();
		const selectedTags = computed({
			get: () => props.modelValue,
			set: (value) => emit("update:modelValue", value)
		});
		const allTags = computed(() => tagsStore.allTags);
		const isLoading = computed(() => tagsStore.isLoading);
		const tagsById = computed(() => tagsStore.tagsById);
		const isCreateEnabled = computed(() => props.createEnabled && canCreateTag.value);
		const isManageEnabled = computed(() => canManage.value);
		async function createTag(name) {
			return await tagsStore.create(name);
		}
		function handleManageTags() {
			uiStore.openModal(ANNOTATION_TAGS_MANAGER_MODAL_KEY);
		}
		function handleEsc() {
			emit("esc");
		}
		function handleBlur() {
			emit("blur");
		}
		tagsStore.fetchAll();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TagsDropdown_default, {
				modelValue: selectedTags.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedTags.value = $event),
				placeholder: __props.placeholder,
				"create-enabled": isCreateEnabled.value,
				"manage-enabled": isManageEnabled.value,
				"event-bus": __props.eventBus,
				"all-tags": allTags.value,
				"is-loading": isLoading.value,
				"tags-by-id": tagsById.value,
				"create-tag": createTag,
				onManageTags: handleManageTags,
				onEsc: handleEsc,
				onBlur: handleBlur
			}, null, 8, [
				"modelValue",
				"placeholder",
				"create-enabled",
				"manage-enabled",
				"event-bus",
				"all-tags",
				"is-loading",
				"tags-by-id"
			]);
		};
	}
});
export { AnnotationTagsDropdown_ee_default as t };
