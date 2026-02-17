import { create } from "zustand";

type SessionState = {
  sessionId: string | null;
  setSession: (id: string) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  sessionId: null,
  setSession: (sessionId) => set({ sessionId }),
}));