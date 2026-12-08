import { useId, useRef, useState, type SubmitEvent } from "react";
import { FormDialog } from "@/components/ui/form-dialog";
import { useSaveCategory } from "@/hooks/use-category-actions";
import type { Category } from "@/lib/graphql/queries/category-overview";
import type { Session } from "@/types/session";
import { CategoryAppearanceFields } from "./category-appearance-fields";

export function CategoryDialog({ session, category, onClose }: {
  session: Session;
  category?: Category;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const descriptionHelpId = useId();
  const mutation = useSaveCategory(session);
  const [validationError, setValidationError] = useState("");

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name")).trim();
    if (!name) {
      setValidationError("Informe um título para a categoria.");
      return;
    }
    setValidationError("");

    const data = {
      name,
      description: String(fields.get("description")).trim() || null,
      icon: String(fields.get("icon")) || null,
      color: String(fields.get("color")) || null,
    };

    try {
      await mutation.mutateAsync({ id: category?.id, data });
      dialog.current?.close();
    } catch {
      // The mutation state displays the error and keeps the form available.
    }
  }

  return (
    <FormDialog
      dialog={dialog}
      title={category ? "Editar categoria" : "Nova categoria"}
      description={category ? "Atualize os dados da categoria" : "Organize suas transações com categorias"}
      onClose={onClose}
      onSubmit={submit}
      isSaving={mutation.isPending}
    >
      <fieldset disabled={mutation.isPending} className="grid min-w-0 gap-4">
        <label className="grid gap-2 text-sm font-medium text-gray-700">
          Título
          <input name="name" required placeholder="Ex. Alimentação" defaultValue={category?.name} className="form-control" />
        </label>

        <div>
          <label className="grid gap-2 text-sm font-medium text-gray-700">
            Descrição
            <textarea
              name="description"
              rows={1}
              placeholder="Descrição da categoria"
              defaultValue={category?.description ?? ""}
              aria-describedby={descriptionHelpId}
              className="form-control resize-none py-3"
            />
          </label>
          <p id={descriptionHelpId} className="mt-2 text-xs text-gray-500">Opcional</p>
        </div>

        <CategoryAppearanceFields category={category} />
      </fieldset>

      {(validationError || mutation.isError) && (
        <p role="alert" className="mt-3 text-sm text-red-dark">
          {validationError || "Não foi possível salvar a categoria. Tente novamente."}
        </p>
      )}
    </FormDialog>
  );
}
