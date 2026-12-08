import { useApolloClient } from "@apollo/client/react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { DASHBOARD } from "@/lib/graphql/queries/dashboard";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

export function useDashboard(session: Session) {
  const signOut = useSessionStore((state) => state.signOut);
  const client = useApolloClient();
  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["dashboard", session.user.id],
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await client.query({
        query: DASHBOARD,
        fetchPolicy: "no-cache",
        context: {
          headers: { Authorization: `Bearer ${session.token}` },
          fetchOptions: { signal },
          queryDeduplication: false,
        },
      });
      if (!result.data) throw new Error("Missing dashboard data");
      return result.data;
    },
  });

  const needsLogin = isAuthenticationError(error);

  useEffect(() => {
    if (needsLogin) signOut();
  }, [needsLogin, signOut]);

  return { data, error, isPending, isFetching, refetch, needsLogin };
}
