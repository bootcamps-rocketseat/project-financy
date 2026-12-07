import { prismaClient } from "../prisma";
import type { LoginInput, RegisterInput } from "../dtos/input/auth.input";
import type { UserModel } from "../models/user.model";
import { comparePassword } from "../utils/hash";
import { signJwt } from "../utils/jwt";
import { UserService } from "./user.service";

export class AuthService {
  private readonly userService = new UserService();

  async login(data: LoginInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!existingUser) throw new Error("Invalid credentials");
    const { password, ...user } = existingUser;
    if (!password || !(await comparePassword(data.password, password))) {
      throw new Error("Invalid password");
    }
    return this.generateTokens(user);
  }

  async register(data: RegisterInput) {
    const user = await this.userService.create(data);
    return this.generateTokens(user);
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
