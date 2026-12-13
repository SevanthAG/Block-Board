import type { Section } from "types/client";
import { create } from "zustand";

type Store = {
  section: Section[];
  addSection: (section: Section) => void;
  setSection: (sections: Section[]) => void;
};

export const useSectionStore = create<Store>()((set, get) => ({
  section: [],
  addSection: (section) =>
    set((state) => ({ section: [...state.section, section] })),
  setSection: (section) => set({ section }),
}));
