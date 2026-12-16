import { Jb as FOLDER_NAME_ONLY_DOTS_REGEX, Yb as ILLEGAL_FOLDER_CHARACTERS, gR as useI18n, qb as FOLDER_NAME_ILLEGAL_CHARACTERS_REGEX, yu as useFoldersStore } from "./app-CZfoQdN6.js";
import { Yd as computed, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
// src/features/core/folders/composables/useFolders.ts
init_runtime_core_esm_bundler();
function isDropTarget(target) {
	return target.type === "folder" || target.type === "project";
}
function isValidResourceType(value) {
	return [
		"folder",
		"workflow",
		"project"
	].includes(value);
}
function useFolders() {
	const i18n = useI18n();
	const foldersStore = useFoldersStore();
	const isDragging = computed(() => {
		return foldersStore.draggedElement !== null;
	});
	function validateFolderName(folderName) {
		if (FOLDER_NAME_ILLEGAL_CHARACTERS_REGEX.test(folderName)) return i18n.baseText("folders.invalidName.invalidCharacters.message", { interpolate: { illegalChars: ILLEGAL_FOLDER_CHARACTERS.join(" ") } });
		if (FOLDER_NAME_ONLY_DOTS_REGEX.test(folderName)) return i18n.baseText("folders.invalidName.only.dots.message");
		if (folderName.startsWith(".")) return i18n.baseText("folders.invalidName.starts.with.dot..message");
		if (folderName.trim() === "") return i18n.baseText("folders.invalidName.empty.message");
		if (folderName.length > 128) return i18n.baseText("folders.invalidName.tooLong.message", { interpolate: { maxLength: 128 } });
		return true;
	}
	/**
	* Drag and drop methods
	*/
	function onDragStart(el) {
		const eventTarget = el.closest("[data-target]");
		if (!eventTarget) return;
		const dragTarget = getDragAndDropTarget(eventTarget);
		if (!dragTarget) return;
		if (dragTarget.type === "folder" || dragTarget.type === "workflow") {
			foldersStore.draggedElement = {
				type: dragTarget.type,
				id: dragTarget.id,
				name: dragTarget.name
			};
			document.body.classList.add("dragging-resource");
		}
	}
	function onDragEnd() {
		foldersStore.draggedElement = null;
		foldersStore.activeDropTarget = null;
		document.body.classList.remove("dragging-resource");
	}
	function onDragEnter(event) {
		const eventTarget = event.target;
		if (!eventTarget || !isDragging.value) return;
		event.preventDefault();
		event.stopPropagation();
		const dragTarget = getDragAndDropTarget(eventTarget);
		if (!dragTarget || dragTarget.type !== "folder") return;
		foldersStore.activeDropTarget = {
			type: dragTarget.type,
			id: dragTarget.id,
			name: dragTarget.name
		};
	}
	function resetDropTarget() {
		foldersStore.activeDropTarget = null;
	}
	/**
	* Get the drag or drop target element from the event target
	* @param el
	*/
	function getDragAndDropTarget(el) {
		const dragTarget = el.closest("[data-target]");
		if (!dragTarget) return null;
		const targetResource = dragTarget.dataset.target;
		const targetId = dragTarget.dataset.resourceid;
		const targetName = dragTarget.dataset.resourcename;
		if (!targetResource || !targetId || !targetName || !isValidResourceType(targetResource)) return null;
		return {
			type: targetResource,
			id: targetId,
			name: targetName
		};
	}
	/**
	* Handle the drop event by getting the dragged resource and drop target
	* @param event
	*/
	function handleDrop(event) {
		const eventTarget = event.target;
		if (!eventTarget || !isDragging.value) return {};
		event.preventDefault();
		const draggedResourceId = foldersStore.draggedElement?.id;
		const draggedResourceType = foldersStore.draggedElement?.type;
		const draggedResourceName = foldersStore.draggedElement?.name;
		if (!draggedResourceId || !draggedResourceType || !draggedResourceName) return {};
		onDragEnd();
		const dropTarget = getDragAndDropTarget(eventTarget);
		if (!dropTarget || !isDropTarget(dropTarget)) return {};
		if (dropTarget.id === draggedResourceId && dropTarget.type === draggedResourceType) return {};
		return {
			draggedResource: {
				type: draggedResourceType,
				id: draggedResourceId,
				name: draggedResourceName
			},
			dropTarget: {
				type: dropTarget.type,
				id: dropTarget.id,
				name: dropTarget.name
			}
		};
	}
	return {
		validateFolderName,
		onDragStart,
		onDragEnd,
		onDragEnter,
		resetDropTarget,
		handleDrop
	};
}
export { useFolders as t };
