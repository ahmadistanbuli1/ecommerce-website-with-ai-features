import { create } from "zustand";

interface BudgetSheetState {
  isOpen: boolean;
  openSheet: () => void;
  closeSheet: () => void;
}

export const useBudgetSheet = create<BudgetSheetState>((set) => ({
  isOpen: false,
  openSheet: () => set({ isOpen: true }),
  closeSheet: () => set({ isOpen: false }),
}));
