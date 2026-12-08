export type TransactionCategory = {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  createdAt: string;
  updatedAt: string;
};
export type TransactionType = "INCOME" | "EXPENSE";

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  date: string;
  createdAt: string;
  updatedAt: string;
  type: TransactionType;
  category: TransactionCategory | null;
};

export type NewTransaction = Pick<Transaction, "description" | "amount" | "date" | "type"> & {
  categoryId?: string | null;
};
