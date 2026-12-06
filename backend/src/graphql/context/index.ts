import { ExpressContextFunctionArgument } from "@as-integrations/express5";
import { verifyJwt } from "../../utils/jwt";
import { JwtPayload } from "jsonwebtoken";

export type GraphQLContext = {
  user: string | null;
  token: string | null;
  req: ExpressContextFunctionArgument["req"];
  res: ExpressContextFunctionArgument["res"];
};

export const buildContext = async (
  args: ExpressContextFunctionArgument,
): Promise<GraphQLContext> => {
  const { req, res } = args;
  const authHeader = req.headers.authorization;
  let user: string | undefined;
  let token: string | undefined;

  if (authHeader?.startsWith("Bearer ")) {
    token = authHeader.substring("Bearer ".length);

    try {
      const payload = verifyJwt(token) as JwtPayload;
      user = payload.id;
    } catch (error) {}
  }

  return {
    user: user || null,
    token: token || null,
    req,
    res,
  };
};
