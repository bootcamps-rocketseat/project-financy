import { GraphQLError } from "graphql";
import { Prisma, type User } from "../generated/prisma/client";
import type { RegisterInput } from "../dtos/input/auth.input";
import type { UpdateUserInput } from "../dtos/input/user.input";
import { prismaClient } from "../prisma";
import { comparePassword, hashPassword } from "../utils/hash";

const userProfile = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

function invalidInput(message: string): GraphQLError {
  return new GraphQLError(message, { extensions: { code: "BAD_USER_INPUT" } });
}

function normalizeName(name: string): string {
  const normalized = name.trim();
  if (!normalized) throw invalidInput("Name is required");
  return normalized;
}

function normalizeEmail(email: string): string {
  const normalized = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw invalidInput("A valid email is required");
  }
  return normalized;
}

function hashNewPassword(password: string): Promise<string> {
  if (!password || Buffer.byteLength(password, "utf8") > 72) {
    throw invalidInput("Password must contain between 1 and 72 bytes");
  }
  return hashPassword(password);
}

function handleUserWriteError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      throw new GraphQLError("User already exists", {
        extensions: { code: "CONFLICT" },
      });
    }
    if (error.code === "P2025") {
      throw new GraphQLError("User could not be updated", {
        extensions: { code: "NOT_FOUND" },
      });
    }
  }
  throw error;
}

export class UserService {
  async create(data: RegisterInput) {
    const name = normalizeName(data.name);
    const email = normalizeEmail(data.email);
    const password = await hashNewPassword(data.password);

    try {
      return await prismaClient.user.create({
        data: { name, email, password },
        select: userProfile,
      });
    } catch (error) {
      handleUserWriteError(error);
    }
  }

  async update(user: Pick<User, "id" | "password">, data: UpdateUserInput) {
    const changes: Prisma.UserUpdateInput = {};
    const where: Prisma.UserWhereUniqueInput = { id: user.id };
    if (data.name != null) changes.name = normalizeName(data.name);
    if (data.email != null) changes.email = normalizeEmail(data.email);

    if (data.password != null) {
      if (
        !data.currentPassword ||
        !user.password ||
        !(await comparePassword(data.currentPassword, user.password))
      ) {
        throw invalidInput("Current password is incorrect");
      }
      changes.password = await hashNewPassword(data.password);
      where.password = user.password;
    }

    if (Object.keys(changes).length === 0) {
      throw invalidInput("Provide a name, email or password to update");
    }

    try {
      return await prismaClient.user.update({
        where,
        data: changes,
        select: userProfile,
      });
    } catch (error) {
      handleUserWriteError(error);
    }
  }
}
