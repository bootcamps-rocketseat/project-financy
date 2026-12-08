import {
  ArrowDownCircle,
  ArrowUpCircle,
  ChevronRight,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Transaction } from "@/types/transaction";
import { categoryStyle } from "@/components/transactions/category-style";
import { formatAmount, transactionDate } from "@/lib/transaction-format";

export function TransactionList({
  transactions,
  onCreate,
}: {
  transactions: Transaction[];
  onCreate: () => void;
}) {
  return (
    <section
      aria-labelledby="transactions-title"
      className="min-w-0 self-start rounded-xl border border-gray-200 bg-white"
    >
      <header className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-5 lg:px-6">
        <h2
          id="transactions-title"
          className="text-xs font-medium tracking-wide text-gray-500 uppercase"
        >
          Transações recentes
        </h2>
        <Link
          to="/transacoes"
          className="inline-flex shrink-0 items-center gap-2 rounded text-sm text-brand-base hover:underline focus-visible:outline-2 focus-visible:outline-brand-base"
        >
          Ver todas <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </header>
      {transactions.length ? (
        <ul className="divide-y divide-gray-200">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "INCOME";
            const { icon: Icon, color, style } = categoryStyle(
              transaction.category,
              isIncome,
            );
            const Direction = isIncome ? ArrowUpCircle : ArrowDownCircle;

            return (
              <li
                key={transaction.id}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 px-4 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_minmax(6rem,auto)_8.5rem] lg:gap-x-4 lg:px-6 lg:py-[18px]"
              >
                <span
                  style={style}
                  className={`grid size-10 place-items-center rounded-lg ${color}`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="break-words font-medium leading-5 text-gray-800">
                    {transaction.description}
                  </p>
                  <time
                    dateTime={transaction.date}
                    className="mt-1 block text-sm text-gray-600"
                  >
                    {transactionDate.format(new Date(transaction.date))}
                  </time>
                </div>
                <span
                  style={style}
                  title={transaction.category?.description ?? undefined}
                  className={`col-start-2 w-fit max-w-full break-words rounded-full px-3 py-1 text-sm font-medium sm:col-auto sm:justify-self-center ${color}`}
                >
                  {transaction.category?.name ??
                    (isIncome ? "Receita" : "Sem categoria")}
                </span>
                <span className="col-start-2 inline-flex items-center gap-2 text-sm font-semibold text-gray-800 tabular-nums sm:col-auto sm:justify-self-end">
                  {isIncome ? "+" : "−"}{" "}
                  {formatAmount(transaction.amount)}
                  <Direction
                    aria-hidden="true"
                    className={`size-4 shrink-0 ${isIncome ? "text-brand-base" : "text-danger"}`}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="px-4 py-6 text-sm text-gray-600 lg:px-6">
          Você ainda não tem transações cadastradas.
        </p>
      )}
      <footer className="border-t border-gray-200 p-3 text-center">
        <button
          type="button"
          onClick={onCreate}
          className="inline-flex min-h-8 items-center gap-2 rounded px-2 text-sm font-medium text-brand-base hover:underline focus-visible:outline-2 focus-visible:outline-brand-base"
        >
          <Plus className="size-4" aria-hidden="true" /> Nova transação
        </button>
      </footer>
    </section>
  );
}
