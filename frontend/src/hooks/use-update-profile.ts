import { useApolloClient } from "@apollo/client/react";
import { useMutation } from "@tanstack/react-query";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { UPDATE_PROFILE } from "@/lib/graphql/mutations/update-profile";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

export function useUpdateProfile(session: Session) {
  const client = useApolloClient();
  const updateProfile = useSessionStore((state) => state.updateProfile);

  return useMutation({
    mutationFn: async (name: string) => {
      const result = await client.mutate({
        mutation: UPDATE_PROFILE,
        variables: { data: { name } },
        fetchPolicy: "no-cache",
        context: { headers: { Authorization: `Bearer ${session.token}` } },
      });
      if (!result.data?.updateUser) throw new Error("Missing updated user");
      return result.data.updateUser;
    },
    onSuccess: (user) => updateProfile(session.token, user),
    onError: (error) => {
      const state = useSessionStore.getState();
      if (state.session?.token === session.token && isAuthenticationError(error)) {
        state.signOut();
      }
    },
  });
}
