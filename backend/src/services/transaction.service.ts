import { prismaClient } from "../prisma";
import type {
  CreateTransactionInput,
  UpdateTransactionInput,
  TransactionFilterInput,
  TransactionPaginationInput,
} from "../dtos/input/transaction.input";
import type { Category, Transaction } from "../generated/prisma/client";
import type { TransactionType } from "../generated/prisma/enums";
import type {
  PaginatedTransactions,
  TransactionWithCategory,
} from "../types/transaction.type";
import { dateRange } from "../utils/range-date";

export class TransactionService {
  async create(userId: string, data: CreateTransactionInput) {
    if (data.categoryId) {
      const category = await prismaClient.category.findFirst({
        where: {
          id: data.categoryId,
          userId,
        },
      });

      if (!category) {
        throw new Error("Category not found or does not belong to user");
      }
    }

    const transaction = await prismaClient.transaction.create({
      data: {
        description: data.description,
        amountCents: data.amountCents,
        type: data.type as TransactionType,
        date: (data.date || new Date()).toISOString(),
        userId,
        categoryId: data.categoryId,
      },
      include: {
        category: true,
      },
    });

    return {
      ...transaction,
      date: new Date(transaction.date),
      type: transaction.type as TransactionType,
    };
  }

  async findAll(
    userId: string,
  ): Promise<Array<Transaction & { category: Category | null }>> {
    const transactions = await prismaClient.transaction.findMany({
      where: {
        userId,
      },
      include: {
        category: true,
      },
      orderBy: {
        date: "desc",
      },
    });

    return transactions.map(
      (t: Transaction & { category: Category | null }) => ({
        ...t,
        type: t.type as TransactionType,
      }),
    );
  }

  async findAllFilters(
    userId: string,
    filters?: TransactionFilterInput,
    pagination?: TransactionPaginationInput,
  ): Promise<PaginatedTransactions> {
    const page = pagination?.page || 1;
    const limit = pagination?.limit || 10;
    const skip = (page - 1) * limit;

    const allTransactions = await prismaClient.transaction.findMany({
      where: {
        userId,
        type: filters?.type || undefined,
        categoryId: filters?.categoryId || undefined,
        date: dateRange(filters?.year, filters?.month),
      },
      include: { category: true },
      orderBy: [{ date: "desc" }, { id: "desc" }],
    });

    const searchTerm = filters?.description?.toLowerCase();
    const filtered = searchTerm
      ? allTransactions.filter((transaction) =>
          transaction.description.toLowerCase().includes(searchTerm),
        )
      : allTransactions;
    const total = filtered.length;

    return {
      transactions: filtered.slice(skip, skip + limit),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(
    id: string,
    userId: string,
  ): Promise<TransactionWithCategory | null> {
    const transaction = await prismaClient.transaction.findFirst({
      where: {
        id,
        userId,
      },
      include: {
        category: true,
      },
    });

    if (!transaction) return null;

    return {
      ...transaction,
      type: transaction.type as TransactionType,
    };
  }

  async update(
    id: string,
    userId: string,
    data: UpdateTransactionInput,
  ): Promise<TransactionWithCategory> {
    const transaction = await this.findById(id, userId);

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    if (data.categoryId) {
      const category = await prismaClient.category.findFirst({
        where: {
          id: data.categoryId,
          userId,
        },
      });

      if (!category) {
        throw new Error("Category not found or does not to user");
      }
    }

    const { date, ...fields } = data;
    const updatedTransaction = await prismaClient.transaction.update({
      where: {
        id,
      },
      data: {
        ...fields,
        date: date === undefined ? undefined : date.toISOString(),
      },
      include: {
        category: true,
      },
    });

    return {
      ...updatedTransaction,
      type: updatedTransaction.type as TransactionType,
    };
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const transaction = await this.findById(id, userId);

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    await prismaClient.transaction.delete({
      where: {
        id,
      },
    });

    return true;
  }
}
