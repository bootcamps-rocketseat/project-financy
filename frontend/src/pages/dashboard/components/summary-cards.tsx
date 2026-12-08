import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";
import { formatAmount } from "@/lib/transaction-format";

export function SummaryCards({
  balance,
  income,
  expenses,
}: {
  balance: number;
  income: number;
  expenses: number;
}) {
  const items = [
    {
      title: "Saldo total",
      amount: balance,
      icon: Wallet,
      color: "text-purple-base",
    },
    {
      title: "Receitas do mês",
      amount: income,
      icon: ArrowUpCircle,
      color: "text-brand-base",
    },
    {
      title: "Despesas do mês",
      amount: expenses,
      icon: ArrowDownCircle,
      color: "text-danger",
    },
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
      {items.map(({ title, amount, icon: Icon, color }) => (
        <div
          key={title}
          className="rounded-xl border border-gray-200 bg-white p-4 lg:p-6"
        >
          <dt className="flex items-center gap-3 text-xs font-medium tracking-wide text-gray-500 uppercase">
            <Icon aria-hidden="true" className={`size-5 shrink-0 ${color}`} />{" "}
            {title}
          </dt>
          <dd className="mt-4 break-words text-2xl font-bold text-gray-800 tabular-nums lg:text-[28px] lg:leading-8">
            {formatAmount(amount)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
