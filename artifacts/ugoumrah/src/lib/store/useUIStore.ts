import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeName } from "@/lib/design-tokens";

interface UIState {
  theme: ThemeName;
  mobileNavOpen: boolean;
  setTheme: (theme: ThemeName) => void;
  toggleMobileNav: () => void;
  closeMobileNav: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: "light",
      mobileNavOpen: false,
      setTheme: (theme) => set({ theme }),
      toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
      closeMobileNav: () => set({ mobileNavOpen: false }),
    }),
    {
      name: "ugoumrah-ui",
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);
