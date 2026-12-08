import { useApolloClient } from "@apollo/client/react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { CATEGORY_OVERVIEW } from "@/lib/graphql/queries/category-overview";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

export function useCategoryOverview(session: Session) {
  const client = useApolloClient();
  const signOut = useSessionStore((state) => state.signOut);
  const overview = useQuery({
    queryKey: ["category-overview", session.user.id],
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await client.query({
        query: CATEGORY_OVERVIEW,
        fetchPolicy: "no-cache",
        context: {
          headers: { Authorization: `Bearer ${session.token}` },
          fetchOptions: { signal },
          queryDeduplication: false,
        },
      });
      if (!result.data) throw new Error("Missing category overview");
      return result.data;
    },
  });
  const needsLogin = isAuthenticationError(overview.error);
  useEffect(() => {
    if (needsLogin) signOut();
  }, [needsLogin, signOut]);

  return { overview, needsLogin };
}
