import { z } from "zod";
import type { Session } from "@/types/session";

const storageKey = "financy.session";
const sessionSchema = z.object({
  token: z.string(),
  user: z.object({ id: z.string(), name: z.string(), email: z.string() }),
});

export function expiresAt(token: string): number {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload));
    return typeof exp === "number" && Number.isFinite(exp) ? exp * 1000 : 0;
  } catch {
    return 0;
  }
}

export function readStoredSession(): { session: Session; remember: boolean } | null {
  for (const type of ["sessionStorage", "localStorage"] as const) {
    try {
      const value = window[type].getItem(storageKey);
      if (!value) continue;
      const result = sessionSchema.safeParse(JSON.parse(value));
      if (result.success && expiresAt(result.data.token) > Date.now()) {
        return { session: result.data, remember: type === "localStorage" };
      }
    } catch {
      continue;
    }
  }
  return null;
}

export function storeSession(session: Session | null, remember = false) {
  for (const type of ["sessionStorage", "localStorage"] as const) {
    try {
      const storage = window[type];
      if (session && (type === "localStorage") === remember) {
        storage.setItem(storageKey, JSON.stringify(session));
      } else {
        storage.removeItem(storageKey);
      }
    } catch {
      // Keep the active session in memory when browser storage is unavailable.
    }
  }
}
