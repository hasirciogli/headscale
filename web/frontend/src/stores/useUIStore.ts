import { create } from 'zustand';

interface UIStore {
  selectedNodes: number[];
  selectedUsers: number[];
  setSelectedNodes: (nodes: number[]) => void;
  setSelectedUsers: (users: number[]) => void;
  toggleNodeSelection: (nodeId: number) => void;
  toggleUserSelection: (userId: number) => void;
  clearSelections: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  selectedNodes: [],
  selectedUsers: [],
  setSelectedNodes: (nodes) => set({ selectedNodes: nodes }),
  setSelectedUsers: (users) => set({ selectedUsers: users }),
  toggleNodeSelection: (nodeId) =>
    set((state) => ({
      selectedNodes: state.selectedNodes.includes(nodeId)
        ? state.selectedNodes.filter((id) => id !== nodeId)
        : [...state.selectedNodes, nodeId],
    })),
  toggleUserSelection: (userId) =>
    set((state) => ({
      selectedUsers: state.selectedUsers.includes(userId)
        ? state.selectedUsers.filter((id) => id !== userId)
        : [...state.selectedUsers, userId],
    })),
  clearSelections: () => set({ selectedNodes: [], selectedUsers: [] }),
}));
