import type { ApolloClient } from "@apollo/client";
import { useApolloClient } from "@apollo/client/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { CREATE_TRANSACTION } from "@/lib/graphql/mutations/create-transaction";
import { DELETE_TRANSACTION } from "@/lib/graphql/mutations/delete-transaction";
import { UPDATE_TRANSACTION } from "@/lib/graphql/mutations/update-transaction";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";
import type { NewTransaction } from "@/types/transaction";

type MutationOptions = {
  fetchPolicy: "no-cache";
  context: { headers: { Authorization: string } };
};

function useTransactionMutation<T>(
  session: Session,
  mutate: (client: ApolloClient, options: MutationOptions, input: T) => Promise<void>,
) {
  const client = useApolloClient();
  const queryClient = useQueryClient();
  const signOut = useSessionStore((state) => state.signOut);

  return useMutation({
    mutationFn: (input: T) => mutate(client, {
      fetchPolicy: "no-cache",
      context: { headers: { Authorization: `Bearer ${session.token}` } },
    }, input),
    onError: (error) => {
      if (isAuthenticationError(error)) signOut();
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["transactions", session.user.id] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard", session.user.id] }),
        queryClient.invalidateQueries({ queryKey: ["category-overview", session.user.id] }),
      ]);
    },
  });
}

type SaveTransaction =
  | { id?: undefined; data: NewTransaction }
  | { id: string; data: Partial<NewTransaction> };

export function useSaveTransaction(session: Session) {
  return useTransactionMutation(session, async (client, options, input: SaveTransaction) => {
    if (input.id !== undefined) {
      const result = await client.mutate({
        ...options,
        mutation: UPDATE_TRANSACTION,
        variables: { id: input.id, data: input.data },
      });
      if (!result.data?.updateTransaction) throw new Error("Missing updated transaction");
      return;
    }
    const result = await client.mutate({
      ...options,
      mutation: CREATE_TRANSACTION,
      variables: { data: input.data },
    });
    if (!result.data?.createTransaction) throw new Error("Missing created transaction");
  });
}

export function useDeleteTransaction(session: Session) {
  return useTransactionMutation(session, async (client, options, id: string) => {
    const result = await client.mutate({
      ...options,
      mutation: DELETE_TRANSACTION,
      variables: { id },
    });
    if (!result.data?.deleteTransaction.success) throw new Error("Transaction was not deleted");
  });
}
