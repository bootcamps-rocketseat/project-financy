import {
  Arg,
  FieldResolver,
  GraphQLISODateTime,
  Mutation,
  Query,
  Resolver,
  Root,
  UseMiddleware,
} from "type-graphql";
import {
  CreateTransactionInput,
  UpdateTransactionInput,
  TransactionFilterInput,
  TransactionPaginationInput,
} from "../dtos/input/transaction.input";
import {
  DeleteTransactionOutput,
  PaginatedTransactionsOutput,
} from "../dtos/output/transaction.output";
import { TransactionModel } from "../models/transaction.model";
import { TransactionService } from "../services/transaction.service";
import { IsAuth } from "../middlewares/auth.middleware";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { Category, TransactionType, User } from "../generated/prisma/client";
import type {
  PaginatedTransactions,
  TransactionWithCategory,
} from "../types/transaction.type";

@Resolver(() => TransactionModel)
export class TransactionResolver {
  private transactionService = new TransactionService();

  @FieldResolver(() => GraphQLISODateTime)
  date(@Root() transaction: { date: Date | string }): Date {
    return typeof transaction.date === "string"
      ? new Date(transaction.date)
      : transaction.date;
  }

  @Query(() => [TransactionModel])
  @UseMiddleware(IsAuth)
  async transactions(@GqlUser() user: User): Promise<
    Array<{
      id: string;
      description: string;
      amountCents: number;
      type: TransactionType;
      date: string;
      userId: string;
      categoryId: string | null;
      category: Category | null;
    }>
  > {
    const transactions = await this.transactionService.findAll(user.id);
    return transactions;
  }

  @Query(() => PaginatedTransactionsOutput)
  @UseMiddleware(IsAuth)
  async transactionsPaginated(
    @GqlUser() user: User,
    @Arg("filters", () => TransactionFilterInput, { nullable: true })
    filters?: TransactionFilterInput,
    @Arg("pagination", () => TransactionPaginationInput, { nullable: true })
    pagination?: TransactionPaginationInput,
  ): Promise<PaginatedTransactions> {
    return this.transactionService.findAllFilters(user.id, filters, pagination);
  }

  @Query(() => TransactionModel, { nullable: true })
  @UseMiddleware(IsAuth)
  async transaction(
    @Arg("id", () => String) id: string,
    @GqlUser() user: User,
  ): Promise<TransactionWithCategory | null> {
    const transaction = await this.transactionService.findById(id, user.id);

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    return transaction;
  }

  @Mutation(() => TransactionModel)
  @UseMiddleware(IsAuth)
  async createTransaction(
    @Arg("data", () => CreateTransactionInput) data: CreateTransactionInput,
    @GqlUser() user: User,
  ) {
    const transaction = await this.transactionService.create(user.id, data);
    return transaction;
  }

  @Mutation(() => TransactionModel)
  @UseMiddleware(IsAuth)
  async updateTransaction(
    @Arg("id", () => String) id: string,
    @Arg("data", () => UpdateTransactionInput) data: UpdateTransactionInput,
    @GqlUser() user: User,
  ): Promise<TransactionWithCategory> {
    const transaction = await this.transactionService.update(id, user.id, data);
    return transaction;
  }

  @Mutation(() => DeleteTransactionOutput)
  @UseMiddleware(IsAuth)
  async deleteTransaction(
    @Arg("id", () => String) id: string,
    @GqlUser() user: User,
  ): Promise<DeleteTransactionOutput> {
    await this.transactionService.delete(id, user.id);
    return {
      success: true,
    };
  }
}
