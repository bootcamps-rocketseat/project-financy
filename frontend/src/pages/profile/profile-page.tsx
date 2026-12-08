import { LogOut, Mail, UserRound } from "lucide-react";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { useOutletContext } from "react-router-dom";
import { AccountAvatar } from "@/components/ui/account-avatar";
import { Button } from "@/components/ui/button";
import { useUpdateProfile } from "@/hooks/use-update-profile";
import { cn } from "@/lib/utils";
import { useSessionStore } from "@/stores/session";
import type { Session } from "@/types/session";

export function ProfilePage() {
  const session = useOutletContext<Session>();
  const { user } = session;
  const signOut = useSessionStore((state) => state.signOut);
  const update = useUpdateProfile(session);
  const fieldId = useId();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { name: user.name },
  });

  async function submit({ name }: { name: string }) {
    try {
      const updated = await update.mutateAsync(name.trim());
      reset({ name: updated.name });
    } catch {
      // The mutation state displays the error below the form fields.
    }
  }

  return (
    <section aria-labelledby={`${fieldId}-title`} className="mx-auto w-full max-w-md rounded-xl border border-gray-200 bg-white p-5 sm:p-8">
      <header className="border-b border-gray-200 pb-8 text-center">
        <AccountAvatar name={user.name} className="mx-auto size-16 text-2xl" />
        <h1 id={`${fieldId}-title`} className="mt-6 break-words text-xl font-semibold text-gray-800">{user.name}</h1>
        <p className="mt-0.5 break-words text-base text-gray-500">{user.email}</p>
      </header>

      <form onSubmit={handleSubmit(submit)} className="mt-8" noValidate>
        <fieldset disabled={update.isPending} className="grid min-w-0 gap-4">
          <div className="grid min-w-0 gap-2">
            <label htmlFor={`${fieldId}-name`} className="text-sm font-medium text-gray-700">Nome completo</label>
            <div className="relative">
              <UserRound aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-gray-800" />
              <input
                id={`${fieldId}-name`}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${fieldId}-name-error` : undefined}
                className={cn("form-control pl-10", errors.name && "border-danger focus:border-danger focus:ring-danger")}
                {...register("name", {
                  validate: (name) => Boolean(name.trim()) || "Informe seu nome completo.",
                  onChange: () => { if (!update.isIdle) update.reset(); },
                })}
              />
            </div>
            {errors.name && <p id={`${fieldId}-name-error`} role="alert" className="text-xs text-red-dark">{errors.name.message}</p>}
          </div>

          <div className="grid min-w-0 gap-2">
            <label htmlFor={`${fieldId}-email`} className="text-sm font-medium text-gray-700">E-mail</label>
            <div className="relative">
              <Mail aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-gray-500" />
              <input
                id={`${fieldId}-email`}
                type="email"
                autoComplete="email"
                value={user.email}
                readOnly
                aria-describedby={`${fieldId}-email-help`}
                className="form-control border-gray-200 pl-10 text-gray-500"
              />
            </div>
            <p id={`${fieldId}-email-help`} className="text-xs text-gray-500">O e-mail não pode ser alterado</p>
          </div>
        </fieldset>

        {update.isSuccess && <p role="status" className="mt-4 text-sm text-green-dark">Alterações salvas.</p>}
        {update.isError && <p role="alert" className="mt-4 text-sm text-red-dark">Não foi possível salvar as alterações. Tente novamente.</p>}

        <div className="mt-8 grid gap-4">
          <Button type="submit" disabled={update.isPending} className="w-full bg-clip-border">
            {update.isPending ? "Salvando…" : "Salvar alterações"}
          </Button>
          <Button type="button" variant="outline" className="w-full" onClick={signOut}>
            <LogOut aria-hidden="true" className="text-danger" /> Sair da conta
          </Button>
        </div>
      </form>
    </section>
  );
}
