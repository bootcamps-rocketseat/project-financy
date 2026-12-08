import { CombinedGraphQLErrors, ServerError } from "@apollo/client/errors";

export function isAuthenticationError(error: unknown): boolean {
  if (ServerError.is(error)) return error.statusCode === 401;

  return CombinedGraphQLErrors.is(error) && error.errors.some(
    ({ message, extensions }) =>
      extensions?.code === "UNAUTHENTICATED" ||
      message === "Not authenticated" ||
      message === "User not found",
  );
}
