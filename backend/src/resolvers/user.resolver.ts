import { Arg, Mutation, Resolver, UseMiddleware } from "type-graphql";
import { UpdateUserInput } from "../dtos/input/user.input";
import type { User } from "../generated/prisma/client";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IsAuth } from "../middlewares/auth.middleware";
import { UserModel } from "../models/user.model";
import { UserService } from "../services/user.service";

@Resolver()
export class UserResolver {
  private readonly userService = new UserService();

  @Mutation(() => UserModel)
  @UseMiddleware(IsAuth)
  updateUser(
    @Arg("data", () => UpdateUserInput) data: UpdateUserInput,
    @GqlUser() user: User,
  ): Promise<UserModel> {
    return this.userService.update(user, data);
  }
}
