import { create } from "zustand";

export const useWizardStore = create((set, get) => ({
  currentPhase: 1, // 1: Idea, 2: Models, 3: Routes, 4: Frontend, 5: Generate
  isPhaseLocked: false,
  
  // Phase 1 Data
  idea: {
    name: "",
    tagline: "",
    userTypes: [],
    coreAction: "",
    useRealTime: false,
    useUploads: false,
  },
  
  // Phase 2 Data (Determined parameters)
  parameters: {
    models: [],
    routes: [],
    pages: [],
    components: [],
    stores: [],
  },

  setPhase: (phase) => {
    // Invalidate next phases if navigating backward
    if (phase < get().currentPhase) {
      // Potentially clear or warn
      console.log(`Cascading invalidation for phase < ${get().currentPhase}`);
    }
    set({ currentPhase: phase });
  },

  updateIdea: (newData) => {
    set((state) => ({
      idea: { ...state.idea, ...newData },
    }));
  },

  setParameters: (newParams) => {
    set((state) => ({
      parameters: { ...state.parameters, ...newParams },
    }));
  },

  lockPhase: () => set({ isPhaseLocked: true }),
  unlockPhase: () => set({ isPhaseLocked: false }),
}));
