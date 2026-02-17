import axios from "axios";

/**
 * API instance
 * (istersen baseURL'i .env'den de alabilirsin)
 */
const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true, // session cookie için önemli
});

/* ============================
   TYPES
============================ */

export interface SessionResponse {
  authenticated: boolean;
  userId?: string;
}

/* ============================
   API FUNCTIONS
============================ */

/** Session var mı? */
export async function getSession(): Promise<SessionResponse> {
  const res = await api.get<SessionResponse>("/session");
  return res.data;
}

/** Session oluştur (login gibi düşün) */
export async function createSession(userId: string): Promise<void> {
  await api.post("/session", { userId });
}

/** Session sil (logout) */
export async function destroySession(): Promise<void> {
  await api.delete("/session");
}