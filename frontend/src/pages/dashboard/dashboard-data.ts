import type { DashboardData } from "@/lib/graphql/queries/dashboard";
import { localCalendarDate } from "@/lib/transaction-format";
import type { TransactionCategory } from "@/types/transaction";

export type CategorySummary = TransactionCategory & { count: number; amount: number };

export function summarizeDashboard(data: DashboardData, month = localCalendarDate().slice(0, 7)) {
  let balance = 0;
  let income = 0;
  let expenses = 0;
  const categoryTotals = new Map<string, CategorySummary>();
  for (const category of data.categories) {
    categoryTotals.set(category.id, { ...category, count: 0, amount: 0 });
  }
  for (const transaction of data.transactions) {
    const isIncome = transaction.type === "INCOME";
    balance += isIncome ? transaction.amount : -transaction.amount;
    if (transaction.date.startsWith(month)) {
      if (isIncome) income += transaction.amount;
      else expenses += transaction.amount;
    }
    const category = transaction.category && categoryTotals.get(transaction.category.id);
    if (category) {
      category.count += 1;
      category.amount += transaction.amount;
    }
  }

  const categories = [...categoryTotals.values()].sort((left, right) =>
    right.amount - left.amount || left.name.localeCompare(right.name, "pt-BR"),
  );
  return { balance, income, expenses, categories };
}
