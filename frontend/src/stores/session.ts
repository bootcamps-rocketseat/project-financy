import { create } from "zustand";
import type { Session } from "@/types/session";
import { expiresAt, readStoredSession, storeSession } from "./session-storage";

type SessionState = {
  session: Session | null;
  remember: boolean;
  signIn: (session: Session, remember: boolean) => void;
  signOut: () => void;
  updateProfile: (token: string, user: Session["user"]) => void;
};

export const useSessionStore = create<SessionState>()((set, get) => {
  const stored = readStoredSession();
  return {
    session: stored?.session ?? null,
    remember: stored?.remember ?? false,
    signIn(session, remember) {
      storeSession(session, remember);
      set({ session, remember });
    },
    signOut() {
      storeSession(null);
      set({ session: null, remember: false });
    },
    updateProfile(token, user) {
      const { session, remember } = get();
      if (!session || session.token !== token || session.user.id !== user.id) return;

      const updatedSession = { ...session, user };
      storeSession(updatedSession, remember);
      set({ session: updatedSession });
    },
  };
});

let expirationTimer: number | undefined;

function scheduleExpiration(session: Session | null) {
  if (typeof window === "undefined") return;
  window.clearTimeout(expirationTimer);
  if (session) {
    const remaining = expiresAt(session.token) - Date.now();
    expirationTimer = window.setTimeout(useSessionStore.getState().signOut, Math.max(0, remaining));
  }
}

scheduleExpiration(useSessionStore.getState().session);
const unsubscribe = useSessionStore.subscribe((state, previous) => {
  if (state.session?.token !== previous.session?.token) scheduleExpiration(state.session);
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    unsubscribe();
    window.clearTimeout(expirationTimer);
  });
}
