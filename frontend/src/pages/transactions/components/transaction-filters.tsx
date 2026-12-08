import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import type { TransactionCategory, TransactionType } from "@/types/transaction";

export type FilterValues = {
  description: string;
  type: TransactionType | "";
  categoryId: string;
  period: string;
};

const control = "h-12 w-full min-w-0 rounded-lg border border-gray-300 bg-white text-base text-gray-800 outline-none focus:border-brand-base focus:ring-1 focus:ring-brand-base";
const select = `${control} appearance-none px-3 pr-9`;
const chevron = "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-700";
const monthFormat = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });

function labelForPeriod(period: string): string {
  const [year, month] = period.split("-").map(Number);
  const parts = monthFormat.formatToParts(new Date(year, month - 1, 1));
  const name = parts.find(({ type }) => type === "month")?.value ?? "";
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} / ${year}`;
}

function recentPeriods() {
  const today = new Date();
  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - index, 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  });
}

export function TransactionFilters({ values, categories, onChange }: {
  values: FilterValues;
  categories: TransactionCategory[];
  onChange: <K extends keyof FilterValues>(key: K, value: FilterValues[K]) => void;
}) {
  const [periods] = useState(recentPeriods);
  const [customPeriod, setCustomPeriod] = useState(false);
  const extraPeriod = values.period && !periods.includes(values.period) ? values.period : null;

  return (
    <section aria-label="Filtros de transações" className="grid min-w-0 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
      <label className="grid min-w-0 gap-2 text-sm font-medium text-gray-700">
        Buscar
        <span className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Buscar por descrição"
            value={values.description}
            onChange={(event) => onChange("description", event.currentTarget.value)}
            className={`${control} pr-3 pl-10 font-normal placeholder:text-gray-400`}
          />
        </span>
      </label>
      <label className="grid min-w-0 gap-2 text-sm font-medium text-gray-700">
        Tipo
        <span className="relative">
          <select aria-label="Tipo" value={values.type} onChange={(event) => onChange("type", event.currentTarget.value as FilterValues["type"])} className={`${select} font-normal`}>
            <option value="">Todos</option>
            <option value="INCOME">Entrada</option>
            <option value="EXPENSE">Saída</option>
          </select>
          <ChevronDown aria-hidden="true" className={chevron} />
        </span>
      </label>
      <label className="grid min-w-0 gap-2 text-sm font-medium text-gray-700">
        Categoria
        <span className="relative">
          <select aria-label="Categoria" value={values.categoryId} onChange={(event) => onChange("categoryId", event.currentTarget.value)} className={`${select} font-normal`}>
            <option value="">Todas</option>
            {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
          <ChevronDown aria-hidden="true" className={chevron} />
        </span>
      </label>
      <div className="grid min-w-0 gap-2 text-sm font-medium text-gray-700">
        {customPeriod ? (
          <>
            <label className="grid min-w-0 gap-2">
              Período
              <input
                type="month"
                min="0001-01"
                max="9999-12"
                value={values.period}
                onChange={(event) => {
                  const input = event.currentTarget;
                  if (input.validity.valid) onChange("period", input.value);
                }}
                className={`${control} px-3 font-normal`}
              />
            </label>
            <button type="button" className="w-fit text-xs text-brand-base underline" onClick={() => setCustomPeriod(false)}>
              Voltar aos períodos
            </button>
          </>
        ) : (
          <label className="grid min-w-0 gap-2">
            Período
            <span className="relative">
              <select aria-label="Período" value={values.period} onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === "custom") setCustomPeriod(true);
                else onChange("period", value);
              }} className={`${select} font-normal`}>
                <option value="">Todos os períodos</option>
                {extraPeriod && <option value={extraPeriod}>{labelForPeriod(extraPeriod)}</option>}
                {periods.map((period) => <option key={period} value={period}>{labelForPeriod(period)}</option>)}
                <option value="custom">Outro mês…</option>
              </select>
              <ChevronDown aria-hidden="true" className={chevron} />
            </span>
          </label>
        )}
      </div>
    </section>
  );
}
