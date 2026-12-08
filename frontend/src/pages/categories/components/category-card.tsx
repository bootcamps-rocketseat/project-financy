import { SquarePen, Trash2 } from "lucide-react";
import { categoryStyle } from "@/components/transactions/category-style";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/graphql/queries/category-overview";

export function CategoryCard({ category, onEdit, onDelete }: {
  category: Category;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { color, icon: Icon, style } = categoryStyle(category);
  const count = category.transactionCount ?? 0;

  return (
    <li className="flex min-h-[226px] min-w-0 flex-col rounded-xl border border-gray-200 bg-white p-5 lg:p-6">
      <div className="flex items-start justify-between gap-3">
        <span style={style} className={`grid size-10 shrink-0 place-items-center rounded-lg ${color}`}>
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="destructive" size="icon" className="size-10 md:size-8" aria-label={`Excluir ${category.name}`} onClick={onDelete}>
            <Trash2 aria-hidden="true" />
          </Button>
          <Button type="button" variant="outline" size="icon" className="size-10 md:size-8" aria-label={`Editar ${category.name}`} onClick={onEdit}>
            <SquarePen aria-hidden="true" />
          </Button>
        </div>
      </div>
      <h2 className="mt-5 break-words font-semibold text-gray-800">{category.name}</h2>
      {category.description && <p className="mt-1 break-words text-sm text-gray-600">{category.description}</p>}
      <div className="mt-auto flex items-center justify-between gap-2 pt-5 text-sm">
        <span style={style} className={`min-w-0 break-words rounded-full px-3 py-1 font-medium ${color}`}>{category.name}</span>
        <span className="shrink-0 text-gray-600">{count} {count === 1 ? "item" : "itens"}</span>
      </div>
    </li>
  );
}
