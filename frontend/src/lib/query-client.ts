import { QueryClient } from "@tanstack/react-query";
import { useSessionStore } from "@/stores/session";

export const queryClient = new QueryClient();

const unsubscribe = useSessionStore.subscribe((state, previous) => {
  if (
    state.session?.token !== previous.session?.token ||
    state.session?.user.id !== previous.session?.user.id
  ) {
    queryClient.clear();
  }
});

if (import.meta.hot) import.meta.hot.dispose(unsubscribe);
