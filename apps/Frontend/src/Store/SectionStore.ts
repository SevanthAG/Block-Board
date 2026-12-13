import type { Section } from "types/client";
import { create } from "zustand";

type Store = {
  section: Section[];
  addSection: (section: Section) => void;
  setSection: (sections: Section[]) => void;
  updateSection: (section: Section) => void;
  deleteSection: (sectionId: string) => void;
};

export const useSectionStore = create<Store>()((set, get) => ({
  section: [],
  addSection: (section) =>
    set((state) => ({ section: [...state.section, section] })),
  setSection: (section) => set({ section }),
  updateSection: (updatedSection) => {
    const { section } = get();
    const updatedSections = section.map((item) =>
      item.id === updatedSection.id
        ? {
            ...item,
            title: updatedSection.title,
          }
        : item,
    );
    set({ section: updatedSections });
  },
  deleteSection: (sectionId) =>
    set((state) => ({
      section: state.section.filter((section) => section.id !== sectionId),
    })),
}));
