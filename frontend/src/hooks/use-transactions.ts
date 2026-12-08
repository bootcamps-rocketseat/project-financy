import { useApolloClient } from "@apollo/client/react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { CATEGORIES } from "@/lib/graphql/queries/categories";
import { TRANSACTIONS, type TransactionFilters } from "@/lib/graphql/queries/transactions";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

export function useTransactions(session: Session, filters: TransactionFilters, page: number) {
  const client = useApolloClient();
  const signOut = useSessionStore((state) => state.signOut);
  const headers = { Authorization: `Bearer ${session.token}` };

  const transactions = useQuery({
    queryKey: ["transactions", session.user.id, filters, page],
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await client.query({
        query: TRANSACTIONS,
        variables: { filters, pagination: { page, limit: 10 } },
        fetchPolicy: "no-cache",
        context: { headers, fetchOptions: { signal }, queryDeduplication: false },
      });
      if (!result.data) throw new Error("Missing transactions");
      return result.data.transactionsPaginated;
    },
  });

  const categories = useQuery({
    queryKey: ["transaction-categories", session.user.id],
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await client.query({
        query: CATEGORIES,
        fetchPolicy: "no-cache",
        context: { headers, fetchOptions: { signal }, queryDeduplication: false },
      });
      if (!result.data) throw new Error("Missing categories");
      return result.data.categories;
    },
  });

  const unauthorized = isAuthenticationError(transactions.error) || isAuthenticationError(categories.error);
  useEffect(() => {
    if (unauthorized) signOut();
  }, [unauthorized, signOut]);

  return { transactions, categories };
}
