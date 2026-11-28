import { create } from "zustand";

interface CartSheetState {
  isOpen: boolean;
  openSheet: () => void;
  closeSheet: () => void;
}

export const useCartSheet = create<CartSheetState>((set) => ({
  isOpen: false,
  openSheet: () => set({ isOpen: true }),
  closeSheet: () => set({ isOpen: false }),
}));
