import { useApolloClient } from "@apollo/client/react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { isAuthenticationError } from "@/lib/graphql/auth-error";
import { SESSION_CHECK } from "@/lib/graphql/queries/session-check";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";
import { Header } from "./header";
import { LogOut } from "lucide-react";

function VerifiedLayout({ session }: { session: Session }) {
  const client = useApolloClient();
  const signOut = useSessionStore((state) => state.signOut);
  const verification = useQuery({
    queryKey: ["session-check", session.user.id],
    retry: false,
    staleTime: Infinity,
    queryFn: async ({ signal }) => {
      await client.query({
        query: SESSION_CHECK,
        fetchPolicy: "no-cache",
        context: {
          headers: { Authorization: `Bearer ${session.token}` },
          fetchOptions: { signal },
          queryDeduplication: false,
        },
      });
      return true;
    },
  });
  const unauthorized = isAuthenticationError(verification.error);

  useEffect(() => {
    if (unauthorized) signOut();
  }, [unauthorized, signOut]);

  if (verification.isPending || unauthorized) {
    return (
      <main className="grid min-h-svh place-items-center bg-gray-100 p-4">
        <p role="status" className="text-sm text-gray-600">
          Verificando sua sessão…
        </p>
      </main>
    );
  }
  if (verification.isError) {
    return (
      <main className="grid min-h-svh place-items-center bg-gray-100 p-4">
        <div className="space-y-3 text-center">
          <p role="alert">Não foi possível verificar sua sessão.</p>
          <Button
            variant="outline"
            size="sm"
            disabled={verification.isFetching}
            onClick={() => void verification.refetch()}
          >
            Tentar novamente
          </Button>
          <p>
            <Button type="button" variant="outline" size="sm" onClick={signOut}>
              <LogOut aria-hidden="true" className="text-danger" /> Sair da
              conta
            </Button>
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-svh flex-col bg-gray-100">
      <Header user={session.user} />
      <main className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col px-4 py-6 sm:px-6 lg:px-12 lg:py-12">
        <Outlet context={session} />
      </main>
    </div>
  );
}

export function AuthenticatedLayout() {
  const session = useSessionStore((state) => state.session);
  return session ? (
    <VerifiedLayout key={session.user.id} session={session} />
  ) : (
    <Navigate to="/entrar" replace />
  );
}
