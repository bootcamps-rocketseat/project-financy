import { ArrowDownUp, Tag } from "lucide-react";
import { categoryStyle } from "@/components/transactions/category-style";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/graphql/queries/category-overview";

export function CategorySummary({ categories, totalTransactions }: {
  categories: Category[];
  totalTransactions: number;
}) {
  const mostUsed = categories.reduce<Category | null>((leader, category) => {
    const count = category.transactionCount ?? 0;
    return count > (leader?.transactionCount ?? 0) ? category : leader;
  }, null);
  const appearance = categoryStyle(mostUsed);
  const metrics = [
    { label: "Total de categorias", value: categories.length, icon: Tag, color: "text-gray-700" },
    { label: "Total de transações", value: totalTransactions, icon: ArrowDownUp, color: "text-purple-base" },
    {
      label: "Categoria mais utilizada",
      value: mostUsed?.name ?? "—",
      icon: appearance.icon,
      color: appearance.color,
      style: appearance.style?.color ? { color: appearance.style.color } : undefined,
    },
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
      {metrics.map(({ label, value, icon: Icon, color, style }) => (
        <div key={label} className="flex items-start gap-5 rounded-xl border border-gray-200 bg-white p-5 lg:p-6">
          <Icon aria-hidden="true" style={style} className={cn("mt-1 size-6 shrink-0", color, "bg-transparent")} />
          <div className="flex min-w-0 flex-col-reverse gap-2">
            <dt className="text-xs font-medium tracking-wide text-gray-500 uppercase">{label}</dt>
            <dd className="break-words text-2xl font-bold leading-8 text-gray-800 lg:text-[28px]">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
