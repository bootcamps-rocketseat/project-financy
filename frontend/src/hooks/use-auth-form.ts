import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { useApolloClient } from "@apollo/client/react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { LOGIN } from "@/lib/graphql/mutations/login";
import { REGISTER, type Registration } from "@/lib/graphql/mutations/register";
import { useSessionStore } from "@/stores/session";

type AuthFields = Registration & { remember: boolean };

export function useAuthForm(signup: boolean) {
  const signIn = useSessionStore((state) => state.signIn);
  const client = useApolloClient();
  const navigate = useNavigate();
  const { state } = useLocation();
  const registeredEmail =
    !signup && typeof state?.registeredEmail === "string"
      ? state.registeredEmail
      : "";
  const registrationSucceeded = Boolean(registeredEmail);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AuthFields>({
    defaultValues: {
      name: "",
      email: registeredEmail,
      password: "",
      remember: false,
    },
  });

  async function submit({ name, email, password, remember }: AuthFields) {
    try {
      const credentials = { email: email.trim(), password };
      if (signup) {
        const result = await client.mutate({
          mutation: REGISTER,
          variables: { data: { name: name.trim(), ...credentials } },
          fetchPolicy: "no-cache",
        });
        if (!result.data?.register.user.id)
          throw new Error("Missing registered user");
        navigate("/entrar", {
          replace: true,
          state: { registeredEmail: credentials.email },
        });
        return;
      }

      const result = await client.mutate({
        mutation: LOGIN,
        variables: { data: credentials },
        fetchPolicy: "no-cache",
      });
      const session = result.data?.login;

      if (!session) throw new Error("Missing session");
      signIn(session, remember);
      navigate("/", { replace: true });
    } catch (error) {
      const graphQLErrors = CombinedGraphQLErrors.is(error) ? error.errors : [];
      const conflict = graphQLErrors.some(
        ({ extensions }) => extensions?.code === "CONFLICT",
      );
      const invalidCredentials = graphQLErrors.some(
        ({ message }) =>
          message === "Invalid credentials" || message === "Invalid password",
      );
      setError("root", {
        message:
          conflict && signup
            ? "Já existe uma conta com este e-mail."
            : invalidCredentials && !signup
              ? "E-mail ou senha inválidos."
              : "Não foi possível continuar. Tente novamente.",
      });
    }
  }

  return {
    register,
    submit: handleSubmit(submit),
    errors,
    isSubmitting,
    registrationSucceeded,
  };
}
