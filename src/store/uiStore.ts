import { create } from "zustand";
import type { ReactNode } from "react";

/* ======================
   TYPES
====================== */

export type ThemeType =
  | "light"
  | "dark"
  | "modern"
  | "minimal"
  | "creative"
  | "corporate"
  | "elegant";

export interface UIState {
  /** Genel yükleniyor durumu */
  loading: boolean;

  /** Global hata mesajı */
  error: string | null;

  /** Aktif CV adımı (step wizard) */
  currentStep: number;

  /** Seçilen CV teması */
  theme: ThemeType;

  /** Modal kontrolü */
  isModalOpen: boolean;
  modalContent: ReactNode | null;

  /** Önizleme açık mı */
  previewOpen: boolean;

  /* ===== ACTIONS ===== */

  setLoading: (value: boolean) => void;
  setError: (message: string | null) => void;

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;

  setTheme: (theme: ThemeType) => void;

  openModal: (content: ReactNode) => void;
  closeModal: () => void;

  openPreview: () => void;
  closePreview: () => void;

  resetUI: () => void;
}

/* ======================
   STORE
====================== */

export const useUIStore = create<UIState>((set) => ({
  /* ===== STATE ===== */

  loading: false,
  error: null,
  currentStep: 0,
  theme: "modern",

  isModalOpen: false,
  modalContent: null,

  previewOpen: false,

  /* ===== ACTIONS ===== */

  setLoading: (value) => set({ loading: value }),

  setError: (message) => set({ error: message }),

  setStep: (step) => set({ currentStep: step }),

  nextStep: () =>
    set((state) => ({ currentStep: state.currentStep + 1 })),

  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(0, state.currentStep - 1),
    })),

  setTheme: (theme) => set({ theme }),

  openModal: (content) =>
    set({
      isModalOpen: true,
      modalContent: content,
    }),

  closeModal: () =>
    set({
      isModalOpen: false,
      modalContent: null,
    }),

  openPreview: () => set({ previewOpen: true }),

  closePreview: () => set({ previewOpen: false }),

  resetUI: () =>
    set({
      loading: false,
      error: null,
      currentStep: 0,
      theme: "modern",
      isModalOpen: false,
      modalContent: null,
      previewOpen: false,
    }),
}));