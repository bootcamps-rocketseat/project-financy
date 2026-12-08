import { GraphQLError } from "graphql";
import type { CategoryInput } from "../dtos/input/category.input";
import { Prisma } from "../generated/prisma/client";
import { prismaClient } from "../prisma";

const includeTransactionCount = {
  _count: { select: { transactions: true } },
} as const;

function withTransactionCount({
  _count,
  ...category
}: Prisma.CategoryGetPayload<{ include: typeof includeTransactionCount }>) {
  return { ...category, transactionCount: _count.transactions };
}

function categoryName(name: string): string {
  const normalized = name.trim();
  if (!normalized) {
    throw new GraphQLError("Category name is required", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }
  return normalized;
}

function categoryData({ name, description, icon, color }: CategoryInput) {
  return {
    name: categoryName(name),
    description: description?.trim() ?? description,
    icon: icon?.trim() ?? icon,
    color: color?.trim() ?? color,
  };
}

function handleCategoryError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      throw new GraphQLError("Category not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }
    if (error.code === "P2003") {
      throw new GraphQLError(
        "Remove the category from its transactions before deleting it",
        { extensions: { code: "CONFLICT" } },
      );
    }
  }
  throw error;
}

export class CategoryService {
  async findAll(userId: string) {
    const categories = await prismaClient.category.findMany({
      where: { userId },
      orderBy: [{ name: "asc" }, { id: "asc" }],
      include: includeTransactionCount,
    });
    return categories.map(withTransactionCount);
  }

  async create(userId: string, data: CategoryInput) {
    const category = await prismaClient.category.create({
      data: { userId, ...categoryData(data) },
      include: includeTransactionCount,
    });
    return withTransactionCount(category);
  }

  async update(id: string, userId: string, data: CategoryInput) {
    try {
      const category = await prismaClient.category.update({
        where: { id_userId: { id, userId } },
        data: categoryData(data),
        include: includeTransactionCount,
      });
      return withTransactionCount(category);
    } catch (error) {
      handleCategoryError(error);
    }
  }

  async delete(id: string, userId: string): Promise<void> {
    try {
      await prismaClient.category.delete({ where: { id_userId: { id, userId } } });
    } catch (error) {
      handleCategoryError(error);
    }
  }
}
