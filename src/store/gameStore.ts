import { create } from 'zustand';

interface GameState {
  currentGame: any | null;
  currentScene: any | null;
  elements: any[];
  selectedElement: any | null;
  setCurrentGame: (game: any) => void;
  setCurrentScene: (scene: any) => void;
  addElement: (element: any) => void;
  updateElement: (elementId: string, updates: any) => void;
  removeElement: (elementId: string) => void;
  selectElement: (element: any) => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentGame: null,
  currentScene: null,
  elements: [],
  selectedElement: null,
  setCurrentGame: (game) => set({ currentGame: game }),
  setCurrentScene: (scene) => set({ currentScene: scene, elements: scene?.elements || [] }),
  addElement: (element) =>
    set((state) => ({
      elements: [...state.elements, { ...element, id: Date.now().toString() }]
    })),
  updateElement: (elementId, updates) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === elementId ? { ...el, ...updates } : el
      )
    })),
  removeElement: (elementId) =>
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== elementId)
    })),
  selectElement: (element) => set({ selectedElement: element })
}));
