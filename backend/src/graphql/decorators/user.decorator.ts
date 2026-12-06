import { createParameterDecorator, ResolverData } from "type-graphql";
import { GraphQLContext } from "../context";
import { User } from "../../generated/prisma/client";
import { prismaClient } from "../../prisma";

export const GqlUser = () => {
  return createParameterDecorator(
    async ({ context }: ResolverData<GraphQLContext>): Promise<User> => {
      if (!context?.user) {
        throw new Error("Unauthorized: User not authenticated");
      }

      const user = await prismaClient.user.findUnique({
        where: {
          id: context.user,
        },
      });

      if (!user) {
        throw new Error("User not found");
      }

      return user;
    },
  );
};
