import type { ApolloClient } from "@apollo/client";
import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { useApolloClient } from "@apollo/client/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { CREATE_CATEGORY, type CategoryInput } from "@/lib/graphql/mutations/create-category";
import { DELETE_CATEGORY } from "@/lib/graphql/mutations/delete-category";
import { UPDATE_CATEGORY } from "@/lib/graphql/mutations/update-category";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

type MutationOptions = {
  fetchPolicy: "no-cache";
  context: { headers: { Authorization: string } };
};

function useCategoryMutation<Input>(
  session: Session,
  mutate: (client: ApolloClient, options: MutationOptions, input: Input) => Promise<void>,
) {
  const client = useApolloClient();
  const queryClient = useQueryClient();
  const signOut = useSessionStore((state) => state.signOut);

  return useMutation({
    mutationFn: (input: Input) => mutate(client, {
      fetchPolicy: "no-cache",
      context: { headers: { Authorization: `Bearer ${session.token}` } },
    }, input),
    onError: (error) => {
      if (isAuthenticationError(error)) signOut();
    },
    onSuccess: async () => {
      const keys = ["category-overview", "transaction-categories", "dashboard", "transactions"];
      await Promise.all(keys.map((key) => queryClient.invalidateQueries({ queryKey: [key, session.user.id] })));
    },
  });
}

export function useSaveCategory(session: Session) {
  return useCategoryMutation(session, async (client, options, input: { id?: string; data: CategoryInput }) => {
    if (input.id) {
      const result = await client.mutate({
        ...options,
        mutation: UPDATE_CATEGORY,
        variables: { id: input.id, data: input.data },
      });
      if (!result.data?.updateCategory) throw new Error("Missing updated category");
      return;
    }

    const result = await client.mutate({
      ...options,
      mutation: CREATE_CATEGORY,
      variables: { data: input.data },
    });
    if (!result.data?.createCategory) throw new Error("Missing created category");
  });
}

export function useDeleteCategory(session: Session) {
  return useCategoryMutation(session, async (client, options, id: string) => {
    const result = await client.mutate({
      ...options,
      mutation: DELETE_CATEGORY,
      variables: { id },
    });
    if (!result.data?.deleteCategory.success) throw new Error("Category was not deleted");
  });
}

export function categoryDeletionError(error: unknown): string {
  if (CombinedGraphQLErrors.is(error)) {
    const codes = error.errors.map(({ extensions }) => extensions?.code);
    if (codes.includes("CONFLICT")) return "Desvincule a categoria das transações antes de excluí-la.";
    if (codes.includes("NOT_FOUND")) return "A categoria não está mais disponível.";
  }
  return "Não foi possível excluir a categoria. Tente novamente.";
}
