import { Pv as AGENT_CONFIRMATION_MODAL_KEY, cT as MODAL_CLOSE, lT as MODAL_CONFIRM, sT as MODAL_CANCEL, zb as useUIStore } from "./app-f9PnIkQ4.js";
// src/features/agents/composables/useAgentConfirmationModal.ts
function useAgentConfirmationModal() {
	const uiStore = useUIStore();
	async function openAgentConfirmationModal(options) {
		return await new Promise((resolve) => {
			uiStore.openModalWithData({
				name: AGENT_CONFIRMATION_MODAL_KEY,
				data: {
					...options,
					onConfirm: () => {
						resolve(MODAL_CONFIRM);
					},
					onCancel: () => {
						resolve(MODAL_CANCEL);
					},
					onClose: () => {
						resolve(MODAL_CLOSE);
					}
				}
			});
		});
	}
	return { openAgentConfirmationModal };
}
export { useAgentConfirmationModal as t };
