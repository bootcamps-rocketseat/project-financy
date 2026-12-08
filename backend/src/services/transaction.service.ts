import { GraphQLError } from "graphql";
import type {
  CreateTransactionInput,
  UpdateTransactionInput,
  TransactionFilterInput,
  TransactionPaginationInput,
} from "../dtos/input/transaction.input";
import { Prisma } from "../generated/prisma/client";
import { TransactionType } from "../generated/prisma/enums";
import { prismaClient } from "../prisma";
import type {
  PaginatedTransactions,
  TransactionWithCategory,
} from "../types/transaction.type";
import { dateRange } from "../utils/range-date";

function invalidInput(message: string): GraphQLError {
  return new GraphQLError(message, { extensions: { code: "BAD_USER_INPUT" } });
}

function requiredText(value: string | null | undefined, field: string): string {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) throw invalidInput(`${field} is required`);
  return text;
}

function positiveInt(value: number | null | undefined, field: string): number {
  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < 1 ||
    value > 2_147_483_647
  ) {
    throw invalidInput(`${field} must be a positive 32-bit integer`);
  }
  return value;
}

function transactionAmount(value: number | null | undefined): Prisma.Decimal {
  const message = "Amount must be positive, at most 21474836.47, with up to two decimal places";
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0 || value > 21_474_836.47) {
    throw invalidInput(message);
  }
  const amount = new Prisma.Decimal(value);
  if (amount.decimalPlaces() > 2) throw invalidInput(message);
  return amount;
}

function transactionType(value: string | null | undefined): TransactionType {
  if (value !== TransactionType.INCOME && value !== TransactionType.EXPENSE) {
    throw invalidInput("Type must be INCOME or EXPENSE");
  }
  return value;
}

function transactionDate(value: Date | null): string {
  if (
    !(value instanceof Date) ||
    !Number.isFinite(value.getTime()) ||
    value.getUTCFullYear() < 1 ||
    value.getUTCFullYear() > 9999
  ) {
    throw invalidInput("Date must be valid and within years 1 to 9999");
  }
  return value.toISOString();
}

function handleTransactionWriteError(
  error: unknown,
  categoryId?: string | null,
): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      throw new GraphQLError("Transaction not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }
    if (error.code === "P2003") {
      throw new GraphQLError(categoryId ? "Category not found" : "User not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }
  }
  throw error;
}

export class TransactionService {
  async create(userId: string, data: CreateTransactionInput) {
    const ownerId = requiredText(userId, "User ID");
    const categoryId =
      data.categoryId == null ? data.categoryId : requiredText(data.categoryId, "Category ID");

    try {
      const transaction = await prismaClient.transaction.create({
        data: {
          description: requiredText(data.description, "Description"),
          amount: transactionAmount(data.amount),
          type: transactionType(data.type),
          date: transactionDate(data.date === undefined ? new Date() : data.date),
          userId: ownerId,
          categoryId,
        },
        include: { category: true },
      });
      return { ...transaction, date: new Date(transaction.date) };
    } catch (error) {
      handleTransactionWriteError(error, categoryId);
    }
  }

  async findAll(userId: string): Promise<TransactionWithCategory[]> {
    return prismaClient.transaction.findMany({
      where: { userId: requiredText(userId, "User ID") },
      include: { category: true },
      orderBy: { date: "desc" },
    });
  }

  async findAllFilters(
    userId: string,
    filters?: TransactionFilterInput,
    pagination?: TransactionPaginationInput,
  ): Promise<PaginatedTransactions> {
    const ownerId = requiredText(userId, "User ID");
    const page = positiveInt(pagination?.page ?? 1, "Page");
    const limit = positiveInt(pagination?.limit ?? 10, "Limit");
    const skip = (page - 1) * limit;
    const { month, year, type, categoryId, description } = filters ?? {};
    if (year != null && (!Number.isInteger(year) || year < 1 || year > 9999)) {
      throw invalidInput("Year must be an integer from 1 to 9999");
    }
    if (month != null && (!Number.isInteger(month) || month < 1 || month > 12)) {
      throw invalidInput("Month must be an integer from 1 to 12");
    }
    if (month != null && year == null) {
      throw invalidInput("Year is required when filtering by month");
    }
    if (description != null && typeof description !== "string") {
      throw invalidInput("Description filter must be text");
    }
    const searchTerm = description?.toLowerCase();

    const allTransactions = await prismaClient.transaction.findMany({
      where: {
        userId: ownerId,
        type: type == null ? undefined : transactionType(type),
        categoryId: categoryId == null ? undefined : requiredText(categoryId, "Category ID"),
        date: dateRange(year ?? undefined, month ?? undefined),
      },
      include: { category: true },
      orderBy: [{ date: "desc" }, { id: "desc" }],
    });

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
    return prismaClient.transaction.findUnique({
      where: {
        id: requiredText(id, "Transaction ID"),
        userId: requiredText(userId, "User ID"),
      },
      include: { category: true },
    });
  }

  async update(
    id: string,
    userId: string,
    data: UpdateTransactionInput,
  ): Promise<TransactionWithCategory> {
    const where = {
      id: requiredText(id, "Transaction ID"),
      userId: requiredText(userId, "User ID"),
    };
    const changes: Prisma.TransactionUncheckedUpdateInput = {};
    if (data.description !== undefined) {
      changes.description = requiredText(data.description, "Description");
    }
    if (data.amount !== undefined) {
      changes.amount = transactionAmount(data.amount);
    }
    if (data.type !== undefined) changes.type = transactionType(data.type);
    if (data.date !== undefined) changes.date = transactionDate(data.date);
    const categoryId =
      data.categoryId == null ? data.categoryId : requiredText(data.categoryId, "Category ID");
    if (categoryId !== undefined) changes.categoryId = categoryId;
    if (Object.keys(changes).length === 0) {
      throw invalidInput("Provide at least one field to update");
    }

    try {
      return await prismaClient.transaction.update({
        where,
        data: changes,
        include: { category: true },
      });
    } catch (error) {
      handleTransactionWriteError(error, categoryId);
    }
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const where = {
      id: requiredText(id, "Transaction ID"),
      userId: requiredText(userId, "User ID"),
    };
    try {
      await prismaClient.transaction.delete({ where });
      return true;
    } catch (error) {
      handleTransactionWriteError(error);
    }
  }
}
