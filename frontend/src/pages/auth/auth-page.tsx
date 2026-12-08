import {
  LockKeyhole,
  LogIn,
  Mail,
  UserRound,
  UserRoundPlus,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuthForm } from "@/hooks/use-auth-form";
import { cn } from "@/lib/utils";
import { AuthField } from "./components/auth-field";

export function AuthPage({ mode }: { mode: "entrar" | "criar-conta" }) {
  const signup = mode === "criar-conta";
  const title = signup ? "Criar conta" : "Fazer login";
  const [showRecovery, setShowRecovery] = useState(false);
  const { register, submit, errors, isSubmitting, registrationSucceeded } =
    useAuthForm(signup);

  const AlternativeIcon = signup ? LogIn : UserRoundPlus;

  return (
    <main className="min-h-svh bg-gray-100 px-4 py-8 sm:py-12">
      <img
        src="/logo.svg"
        alt="Financy"
        width={134}
        height={32}
        className="mx-auto mb-6 sm:mb-8"
      />
      <section
        aria-labelledby="auth-title"
        className="mx-auto w-full max-w-md rounded-xl border border-gray-200 bg-white p-5 sm:p-8"
      >
        <header className="mb-8 text-center">
          <h1
            id="auth-title"
            className="text-xl font-bold leading-7 text-gray-800"
          >
            {title}
          </h1>
          <p className="mt-1 text-base text-gray-600">
            {signup
              ? "Comece a controlar suas finanças ainda hoje"
              : "Entre na sua conta para continuar"}
          </p>
        </header>

        {registrationSucceeded && (
          <p
            role="status"
            className="mb-4 rounded-lg bg-green-light px-3 py-2 text-sm text-green-dark"
          >
            Conta criada. Faça login para continuar.
          </p>
        )}
        <form onSubmit={submit} noValidate>
          <fieldset
            className="grid min-w-0 grid-cols-1 gap-4"
            disabled={isSubmitting}
          >
            {signup && (
              <AuthField
                label="Nome completo"
                icon={UserRound}
                field={register("name", {
                  validate: (value) =>
                    Boolean(value.trim()) || "Informe seu nome.",
                })}
                autoComplete="name"
                placeholder="Seu nome completo"
                error={errors.name?.message}
              />
            )}
            <AuthField
              label="E-mail"
              icon={Mail}
              field={register("email", {
                validate: (value) =>
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
                  "Informe um e-mail válido.",
              })}
              type="email"
              autoComplete="email"
              placeholder="mail@exemplo.com"
              error={errors.email?.message}
            />
            <AuthField
              label="Senha"
              icon={LockKeyhole}
              field={register("password", {
                required: "Informe sua senha.",
                validate: signup
                  ? (value) =>
                      (Array.from(value).length >= 8 &&
                        new TextEncoder().encode(value).length <= 72) ||
                      "Use pelo menos 8 caracteres e no máximo 72 bytes."
                  : undefined,
              })}
              type="password"
              autoComplete={signup ? "new-password" : "current-password"}
              placeholder="Digite sua senha"
              help={
                signup ? "A senha deve ter no mínimo 8 caracteres" : undefined
              }
              error={errors.password?.message}
            />

            {!signup && (
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm">
                <label className="inline-flex items-center gap-2 text-gray-700">
                  <input
                    type="checkbox"
                    {...register("remember")}
                    className="size-4 appearance-none rounded-sm border border-gray-300 bg-white align-middle checked:appearance-auto checked:accent-brand-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-base"
                  />
                  Lembrar-me
                </label>
                <button
                  type="button"
                  aria-expanded={showRecovery}
                  aria-controls="password-recovery"
                  onClick={() => setShowRecovery((visible) => !visible)}
                  className="font-medium text-brand-base underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand-base"
                >
                  Recuperar senha
                </button>
                <p
                  id="password-recovery"
                  hidden={!showRecovery}
                  className="w-full text-gray-600"
                >
                  A recuperação de senha está indisponível no momento.
                </p>
              </div>
            )}
          </fieldset>

          {errors.root?.message && (
            <p role="alert" className="mt-4 text-sm text-red-dark">
              {errors.root.message}
            </p>
          )}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full bg-clip-border"
          >
            {isSubmitting
              ? signup
                ? "Cadastrando…"
                : "Entrando…"
              : signup
                ? "Cadastrar"
                : "Entrar"}
          </Button>
        </form>

        <div
          aria-hidden="true"
          className="my-6 flex items-center gap-3 text-sm text-gray-500"
        >
          <span className="h-px flex-1 bg-gray-200" />
          ou
          <span className="h-px flex-1 bg-gray-200" />
        </div>
        <div className="text-center">
          <p className="mb-4 text-sm text-gray-600">
            {signup ? "Já tem uma conta?" : "Ainda não tem uma conta?"}
          </p>
          <Link
            to={signup ? "/entrar" : "/criar-conta"}
            className={cn(buttonVariants({ variant: "outline" }), "w-full")}
          >
            <AlternativeIcon aria-hidden="true" />
            {signup ? "Fazer login" : "Criar conta"}
          </Link>
        </div>
      </section>
    </main>
  );
}
