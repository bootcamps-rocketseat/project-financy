import { prismaClient } from "../prisma";
import { LoginInput, RegisterInput } from "../dtos/input/auth.input";
import { UserModel } from "../models/user.model";
import { comparePassword, hashPassword } from "../utils/hash";
import { signJwt } from "../utils/jwt";

export class AuthService {
  async login(data: LoginInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!existingUser) throw new Error("Invalid credentials");

    const compare = await comparePassword(
      data.password,
      existingUser.password!,
    );

    if (!compare) throw new Error("Invalid password");

    return this.generateTokens({
      ...existingUser,
      password: existingUser.password!,
    });
  }

  async register(data: RegisterInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        email: data.email,
      },
    });
    if (existingUser) throw new Error("User already exists");

    const hash = await hashPassword(data.password);

    const user = await prismaClient.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hash,
      },
    });
    return this.generateTokens({
      ...user,
      password: user.password!,
    });
  }
  generateTokens(user: UserModel) {
    const token = signJwt(
      {
        id: user.id,
        email: user.email,
      },
      "59m",
    );
    const refreshToken = signJwt(
      {
        id: user.id,
        email: user.email,
      },
      "1d",
    );
    return { token, refreshToken, user };
  }
}
