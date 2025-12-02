import { create } from "zustand";
import { Design, ColorCustomization, GraphicLayer, TextElement, PatternLayer, ProductType } from "@/types";

interface DesignStore {
  design: Design | null;
  history: Design[];
  historyIndex: number;
  setDesign: (design: Design) => void;
  updateColors: (colors: ColorCustomization) => void;
  addGraphic: (graphic: GraphicLayer) => void;
  updateGraphic: (id: string, graphic: Partial<GraphicLayer>) => void;
  removeGraphic: (id: string) => void;
  reorderGraphics: (graphics: GraphicLayer[]) => void;
  addText: (text: TextElement) => void;
  updateText: (id: string, text: Partial<TextElement>) => void;
  removeText: (id: string) => void;
  addPattern: (pattern: PatternLayer) => void;
  updatePattern: (id: string, pattern: Partial<PatternLayer>) => void;
  removePattern: (id: string) => void;
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
  resetDesign: (productType: ProductType) => void;
}

const createDefaultDesign = (productType: ProductType): Design => ({
  id: Math.random().toString(36).substr(2, 9),
  userId: "",
  productId: "",
  productType,
  colors: {
    base: "#000000",
    accent: "#00e1ff",
    metallic: 0.3,
    glossy: 0.5,
  },
  graphics: [],
  text: [],
  patterns: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  name: "Untitled Design",
  isPublic: false,
});

export const useDesignStore = create<DesignStore>((set) => ({
  design: null,
  history: [],
  historyIndex: -1,

  setDesign: (design) =>
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      return {
        design,
        history: [...newHistory, design],
        historyIndex: newHistory.length,
      };
    }),

  updateColors: (colors) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        colors,
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  addGraphic: (graphic) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        graphics: [...state.design.graphics, graphic],
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  updateGraphic: (id, graphic) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        graphics: state.design.graphics.map((g) =>
          g.id === id ? { ...g, ...graphic } : g
        ),
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  removeGraphic: (id) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        graphics: state.design.graphics.filter((g) => g.id !== id),
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  reorderGraphics: (graphics) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        graphics,
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  addText: (text) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        text: [...state.design.text, text],
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  updateText: (id, text) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        text: state.design.text.map((t) =>
          t.id === id ? { ...t, ...text } : t
        ),
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  removeText: (id) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        text: state.design.text.filter((t) => t.id !== id),
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  addPattern: (pattern) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        patterns: [...state.design.patterns, pattern],
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  updatePattern: (id, pattern) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        patterns: state.design.patterns.map((p) =>
          p.id === id ? { ...p, ...pattern } : p
        ),
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  removePattern: (id) =>
    set((state) => {
      if (!state.design) return state;
      const updated = {
        ...state.design,
        patterns: state.design.patterns.filter((p) => p.id !== id),
        updatedAt: new Date(),
      };
      return { design: updated };
    }),

  saveToHistory: () =>
    set((state) => {
      if (!state.design) return state;
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      return {
        history: [...newHistory, state.design],
        historyIndex: newHistory.length,
      };
    }),

  undo: () =>
    set((state) => {
      if (state.historyIndex <= 0) return state;
      const newIndex = state.historyIndex - 1;
      return {
        design: state.history[newIndex],
        historyIndex: newIndex,
      };
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state;
      const newIndex = state.historyIndex + 1;
      return {
        design: state.history[newIndex],
        historyIndex: newIndex,
      };
    }),

  resetDesign: (productType) =>
    set(() => {
      const newDesign = createDefaultDesign(productType);
      return {
        design: newDesign,
        history: [newDesign],
        historyIndex: 0,
      };
    }),
}));
