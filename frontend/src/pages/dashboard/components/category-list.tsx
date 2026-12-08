import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categoryStyle } from "@/components/transactions/category-style";
import { formatAmount } from "@/lib/transaction-format";
import type { CategorySummary } from "../dashboard-data";

export function CategoryList({
  categories,
}: {
  categories: CategorySummary[];
}) {
  return (
    <section
      aria-labelledby="categories-title"
      className="self-start rounded-xl border border-gray-200 bg-white"
    >
      <header className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-5 lg:px-6">
        <h2
          id="categories-title"
          className="text-xs font-medium tracking-wide text-gray-500 uppercase"
        >
          Categorias
        </h2>
        <Link
          to="/categorias"
          className="inline-flex items-center gap-2 rounded text-sm text-brand-base hover:underline focus-visible:outline-2 focus-visible:outline-brand-base"
        >
          Gerenciar <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </header>
      {categories.length ? (
        <ul className="space-y-4 p-4 lg:space-y-5 lg:p-6">
          {categories.map((category) => {
            const { color, style } = categoryStyle(category);
            return (
              <li
                key={category.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 text-sm min-[380px]:grid-cols-[minmax(0,1fr)_auto_auto]"
              >
                <span
                  style={style}
                  title={category.description ?? undefined}
                  className={`w-fit max-w-full break-words rounded-full px-3 py-1 font-medium ${color}`}
                >
                  {category.name}
                </span>
                <span className="col-start-1 row-start-2 text-gray-600 min-[380px]:col-auto min-[380px]:row-auto">
                  {category.count} {category.count === 1 ? "item" : "itens"}
                </span>
                <span className="col-start-2 row-start-1 text-right font-semibold text-gray-800 tabular-nums min-[380px]:col-auto min-[380px]:row-auto">
                  {formatAmount(category.amount)}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="p-4 text-sm text-gray-600 lg:p-6">
          Você ainda não tem categorias cadastradas.
        </p>
      )}
    </section>
  );
}
