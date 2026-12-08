import { Plus } from "lucide-react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageLoadError } from "@/components/ui/page-load-error";
import { useCategoryOverview } from "@/hooks/use-category-overview";
import type { Category } from "@/lib/graphql/queries/category-overview";
import type { Session } from "@/types/session";
import { CategoryCard } from "./components/category-card";
import { CategoryDialog } from "./components/category-dialog";
import { CategorySummary } from "./components/category-summary";
import { DeleteCategoryDialog } from "./components/delete-category-dialog";

type Action = { kind: "create" } | { kind: "edit" | "delete"; category: Category } | null;

export function CategoriesPage() {
  const session = useOutletContext<Session>();
  const { overview, needsLogin } = useCategoryOverview(session);
  const [action, setAction] = useState<Action>(null);

  if (overview.isPending || needsLogin) {
    return <p role="status" className="text-sm text-gray-600">Carregando categorias…</p>;
  }
  if (!overview.data) {
    return (
      <PageLoadError
        message="Não foi possível carregar suas categorias."
        retry={() => void overview.refetch()}
        isRetrying={overview.isFetching}
      />
    );
  }

  const { categories, transactionsPaginated } = overview.data;
  return (
    <div className="space-y-6 lg:space-y-8">
      <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Categorias</h1>
          <p className="mt-1 text-gray-600">Organize suas transações por categorias</p>
        </div>
        <Button size="sm" onClick={() => setAction({ kind: "create" })}>
          <Plus aria-hidden="true" /> Nova categoria
        </Button>
      </header>

      <CategorySummary categories={categories} totalTransactions={transactionsPaginated.total} />

      {categories.length > 0 ? (
        <ul aria-label="Categorias cadastradas" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onEdit={() => setAction({ kind: "edit", category })}
              onDelete={() => setAction({ kind: "delete", category })}
            />
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-600">
          Você ainda não tem categorias cadastradas.
        </p>
      )}

      {(action?.kind === "create" || action?.kind === "edit") && (
        <CategoryDialog session={session} category={action.kind === "edit" ? action.category : undefined} onClose={() => setAction(null)} />
      )}
      {action?.kind === "delete" && (
        <DeleteCategoryDialog session={session} category={action.category} onClose={() => setAction(null)} />
      )}
    </div>
  );
}
