import { Plus } from "lucide-react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { TransactionDialog } from "@/components/transactions/transaction-dialog";
import { Button } from "@/components/ui/button";
import { useTransactions } from "@/hooks/use-transactions";
import type { Session } from "@/types/session";
import type { Transaction } from "@/types/transaction";
import { DeleteTransactionDialog } from "./components/delete-transaction-dialog";
import { TransactionFilters, type FilterValues } from "./components/transaction-filters";
import { TransactionsTable } from "./components/transactions-table";

type Action =
  | { kind: "create" }
  | { kind: "edit" | "delete"; transaction: Transaction }
  | null;

export function TransactionsPage() {
  const session = useOutletContext<Session>();
  const [filters, setFilters] = useState<FilterValues>({
    description: "",
    type: "",
    categoryId: "",
    period: "",
  });
  const [page, setPage] = useState(1);
  const [action, setAction] = useState<Action>(null);
  const [year, month] = filters.period ? filters.period.split("-").map(Number) : [];
  const { transactions, categories } = useTransactions(session, {
    description: filters.description.trim() || undefined,
    type: filters.type || undefined,
    categoryId: filters.categoryId || undefined,
    year,
    month,
  }, page);

  function changeFilter<K extends keyof FilterValues>(key: K, value: FilterValues[K]) {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setPage(1);
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Transações</h1>
          <p className="mt-1 text-gray-600">Gerencie todas as suas transações financeiras</p>
        </div>
        <Button size="sm" disabled={!categories.isSuccess} onClick={() => setAction({ kind: "create" })}>
          <Plus aria-hidden="true" /> Nova transação
        </Button>
      </header>

      <TransactionFilters values={filters} categories={categories.data ?? []} onChange={changeFilter} />

      {categories.isError && (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-red-dark" role="alert">Não foi possível carregar as categorias.</p>
          <Button variant="outline" size="sm" disabled={categories.isFetching} onClick={() => void categories.refetch()}>
            Recarregar categorias
          </Button>
        </div>
      )}

      {transactions.isPending && (
        <p role="status" className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-600">Carregando transações…</p>
      )}
      {transactions.isError && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 bg-white p-6">
          <p role="alert" className="text-sm text-red-dark">Não foi possível carregar as transações.</p>
          <Button variant="outline" size="sm" disabled={transactions.isFetching} onClick={() => void transactions.refetch()}>
            Tentar novamente
          </Button>
        </div>
      )}
      {transactions.data && (
        <TransactionsTable
          result={transactions.data}
          canEdit={categories.isSuccess}
          onPage={setPage}
          onEdit={(transaction) => setAction({ kind: "edit", transaction })}
          onDelete={(transaction) => setAction({ kind: "delete", transaction })}
        />
      )}

      {(action?.kind === "create" || action?.kind === "edit") && (
        <TransactionDialog
          categories={categories.data ?? []}
          session={session}
          transaction={action.kind === "edit" ? action.transaction : undefined}
          onClose={() => setAction(null)}
        />
      )}
      {action?.kind === "delete" && (
        <DeleteTransactionDialog
          transaction={action.transaction}
          session={session}
          onClose={() => setAction(null)}
          onDeleted={() => {
            if (page > 1 && transactions.data?.transactions.length === 1) setPage(page - 1);
          }}
        />
      )}
    </div>
  );
}
