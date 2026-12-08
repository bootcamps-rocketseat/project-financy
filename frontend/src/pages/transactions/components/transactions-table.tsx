import { ArrowDownCircle, ArrowUpCircle, ChevronLeft, ChevronRight, SquarePen, Trash2 } from "lucide-react";
import { categoryStyle } from "@/components/transactions/category-style";
import { Button } from "@/components/ui/button";
import { formatAmount, transactionDate } from "@/lib/transaction-format";
import type { Transaction } from "@/types/transaction";

type TransactionPage = {
  transactions: Transaction[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

const headings = ["Descrição", "Data", "Categoria", "Tipo", "Valor", "Ações"];

export function TransactionsTable({ result, canEdit, onPage, onEdit, onDelete }: {
  result: TransactionPage;
  canEdit: boolean;
  onPage: (page: number) => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}) {
  const { transactions, page, limit, total, totalPages } = result;
  const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => firstPage + index);
  const range = transactions.length
    ? `${(page - 1) * limit + 1} a ${(page - 1) * limit + transactions.length} | `
    : "";

  return (
    <section aria-label="Resultados de transações" className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table role="table" aria-label="Transações" className="block w-full table-fixed md:table">
        <colgroup className="hidden md:table-column-group">
          <col className="w-[33%]" />
          <col className="w-[13%]" />
          <col className="w-[14%]" />
          <col className="w-[14%]" />
          <col className="w-[14%]" />
          <col className="w-[12%]" />
        </colgroup>
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr className="border-b border-gray-200">
            {headings.map((heading, index) => (
              <th
                scope="col"
                key={heading}
                className={`px-2 py-5 text-xs font-medium tracking-wide text-gray-500 uppercase ${index === 0 ? "pl-6 text-left" : index >= 4 ? "pr-6 text-right" : "text-center"}`}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-gray-200 md:table-row-group">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "INCOME";
            const { color, icon: Icon, style } = categoryStyle(transaction.category, isIncome);
            const Direction = isIncome ? ArrowUpCircle : ArrowDownCircle;

            return (
              <tr key={transaction.id} role="row" className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 p-4 md:table-row md:p-0">
                <td role="cell" className="col-span-2 md:py-4 md:pr-2 md:pl-6">
                  <div className="flex min-w-0 items-center gap-4">
                    <span style={style} className={`grid size-10 shrink-0 place-items-center rounded-lg ${color}`}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 break-words font-medium text-gray-800">{transaction.description}</span>
                  </div>
                </td>
                <td role="cell" className="text-sm text-gray-600 md:px-2 md:text-center">
                  <time dateTime={transaction.date}>{transactionDate.format(new Date(transaction.date))}</time>
                </td>
                <td role="cell" className="col-start-1 row-start-3 min-w-0 text-sm md:px-2 md:text-center">
                  <span style={style} title={transaction.category?.description ?? undefined} className={`inline-block max-w-full break-words rounded-full px-3 py-1 font-medium ${color}`}>
                    {transaction.category?.name ?? "Sem categoria"}
                  </span>
                </td>
                <td role="cell" className="text-right text-sm md:px-2 md:text-center">
                  <span className={`inline-flex items-center gap-2 ${isIncome ? "text-green-dark" : "text-red-dark"}`}>
                    <Direction aria-hidden="true" className="size-4 shrink-0" />
                    {isIncome ? "Entrada" : "Saída"}
                  </span>
                </td>
                <td role="cell" className="text-right text-sm font-semibold text-gray-800 tabular-nums md:pr-6">
                  {isIncome ? "+" : "−"} {formatAmount(transaction.amount)}
                </td>
                <td role="cell" className="col-span-2 md:pr-6">
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button" size="icon" variant="destructive"
                      className="size-10 md:size-8"
                      aria-label={`Excluir ${transaction.description}`}
                      onClick={() => onDelete(transaction)}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                    <Button
                      type="button" size="icon" variant="outline"
                      className="size-10 md:size-8"
                      aria-label={`Editar ${transaction.description}`}
                      disabled={!canEdit}
                      onClick={() => onEdit(transaction)}
                    >
                      <SquarePen aria-hidden="true" />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {transactions.length === 0 && (
        <p role="status" className="px-4 py-8 text-center text-sm text-gray-600 sm:px-6">
          {total ? "Esta página está vazia. Escolha outra página." : "Nenhuma transação encontrada."}
        </p>
      )}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-4 py-4 sm:px-6 sm:py-5">
        <p className="text-sm text-gray-700" aria-live="polite">
          {range}{total} {total === 1 ? "resultado" : "resultados"}
        </p>
        {totalPages > 0 && (
          <nav aria-label="Paginação de transações" className="flex flex-wrap items-center gap-2">
            <Button type="button" size="icon" variant="outline" disabled={page <= 1} aria-label="Página anterior" onClick={() => onPage(page - 1)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            {pages.map((number) => (
              <Button
                key={number} type="button" size="icon" variant={number === page ? "default" : "outline"}
                aria-label={`Página ${number}`} aria-current={number === page ? "page" : undefined}
                onClick={() => onPage(number)}
              >
                {number}
              </Button>
            ))}
            <Button type="button" size="icon" variant="outline" disabled={page >= totalPages} aria-label="Próxima página" onClick={() => onPage(page + 1)}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </nav>
        )}
      </footer>
    </section>
  );
}
