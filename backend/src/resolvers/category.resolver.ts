import { Arg, ID, Mutation, Query, Resolver, UseMiddleware } from "type-graphql";
import { CategoryInput } from "../dtos/input/category.input";
import { DeleteCategoryOutput } from "../dtos/output/category.output";
import type { User } from "../generated/prisma/client";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IsAuth } from "../middlewares/auth.middleware";
import { CategoryModel } from "../models/category.model";
import { CategoryService } from "../services/category.service";

@Resolver()
@UseMiddleware(IsAuth)
export class CategoryResolver {
  private readonly categoryService = new CategoryService();

  @Query(() => [CategoryModel])
  categories(@GqlUser() user: User) {
    return this.categoryService.findAll(user.id);
  }

  @Mutation(() => CategoryModel)
  createCategory(
    @Arg("data", () => CategoryInput) data: CategoryInput,
    @GqlUser() user: User,
  ) {
    return this.categoryService.create(user.id, data.name);
  }

  @Mutation(() => CategoryModel)
  updateCategory(
    @Arg("id", () => ID) id: string,
    @Arg("data", () => CategoryInput) data: CategoryInput,
    @GqlUser() user: User,
  ) {
    return this.categoryService.update(id, user.id, data.name);
  }

  @Mutation(() => DeleteCategoryOutput)
  async deleteCategory(
    @Arg("id", () => ID) id: string,
    @GqlUser() user: User,
  ): Promise<DeleteCategoryOutput> {
    await this.categoryService.delete(id, user.id);
    return { success: true };
  }
}
