import { create } from "zustand";
import {
  Niche,
  DesignIdea,
  generateNiches,
  generateStoreNames,
  generateStoreBio,
  generateEmails,
  generateDesignIdeas,
} from "../lib/generators";

export type StudioState = {
  niches: Niche[];
  selectedNicheIndex: number | null;
  storeNames: string[];
  bio: string;
  emails: string[];
  designs: DesignIdea[];
  regenerateFlow: () => void;
  regenerateNiches: () => void;
  selectNiche: (index: number) => void;
  regenerateStoreNames: () => void;
  regenerateBio: () => void;
  regenerateEmails: () => void;
  regenerateDesigns: () => void;
  generateAgain: () => void;
};

export const useStudioStore = create<StudioState>((set, get) => ({
  niches: [],
  selectedNicheIndex: null,
  storeNames: [],
  bio: "",
  emails: [],
  designs: [],

  regenerateFlow: () => {
    const niches = generateNiches(5);
    set({ niches, selectedNicheIndex: null, storeNames: [], bio: "", emails: [], designs: [] });
  },

  regenerateNiches: () => {
    const niches = generateNiches(5);
    set({ niches });
  },

  selectNiche: (index: number) => {
    const niches = get().niches;
    const niche = niches[index];
    if (!niche) return;
    const storeNames = generateStoreNames(niche.title);
    const bio = generateStoreBio(niche.title);
    const emails = generateEmails(storeNames[0] || niche.title, niche.title);
    const designs = generateDesignIdeas(niche.title, 4);
    set({ selectedNicheIndex: index, storeNames, bio, emails, designs });
  },

  regenerateStoreNames: () => {
    const niche = get().selectedNicheIndex != null ? get().niches[get().selectedNicheIndex] : null;
    if (!niche) return;
    set({ storeNames: generateStoreNames(niche.title) });
  },

  regenerateBio: () => {
    const niche = get().selectedNicheIndex != null ? get().niches[get().selectedNicheIndex] : null;
    if (!niche) return;
    set({ bio: generateStoreBio(niche.title) });
  },

  regenerateEmails: () => {
    const niche = get().selectedNicheIndex != null ? get().niches[get().selectedNicheIndex] : null;
    if (!niche) return;
    const storeName = get().storeNames[0] || niche.title;
    set({ emails: generateEmails(storeName, niche.title) });
  },

  regenerateDesigns: () => {
    const niche = get().selectedNicheIndex != null ? get().niches[get().selectedNicheIndex] : null;
    if (!niche) return;
    set({ designs: generateDesignIdeas(niche.title, 4) });
  },

  generateAgain: () => {
    const niche = get().selectedNicheIndex != null ? get().niches[get().selectedNicheIndex] : null;
    if (!niche) return;
    set({ designs: generateDesignIdeas(niche.title, 4) });
  },
}));
