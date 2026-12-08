import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { PageLoadError } from "@/components/ui/page-load-error";
import { TransactionDialog } from "@/components/transactions/transaction-dialog";
import { useDashboard } from "@/hooks/use-dashboard";
import type { Session } from "@/types/session";
import { CategoryList } from "./components/category-list";
import { SummaryCards } from "./components/summary-cards";
import { TransactionList } from "./components/transaction-list";
import { summarizeDashboard } from "./dashboard-data";

export function DashboardPage() {
  const session = useOutletContext<Session>();
  const { data, error, isPending, isFetching, refetch, needsLogin } = useDashboard(session);
  const [showCreate, setShowCreate] = useState(false);

  if (isPending || needsLogin) {
    return <p role="status" className="text-sm text-gray-600">Carregando suas finanças…</p>;
  }
  if (!data) {
    return error && (
      <PageLoadError message="Não foi possível carregar suas finanças." retry={() => void refetch()} isRetrying={isFetching} />
    );
  }

  const { categories, ...totals } = summarizeDashboard(data);

  return (
    <>
      <h1 className="sr-only">Dashboard</h1>
      <SummaryCards {...totals} />
      <div className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-3 lg:gap-6">
        <div className="min-w-0 lg:col-span-2">
          <TransactionList
            transactions={data.transactions.slice(0, 5)}
            onCreate={() => setShowCreate(true)}
          />
        </div>
        <CategoryList categories={categories.slice(0, 5)} />
      </div>
      {showCreate && (
        <TransactionDialog categories={data.categories} session={session} onClose={() => setShowCreate(false)} />
      )}
    </>
  );
}
