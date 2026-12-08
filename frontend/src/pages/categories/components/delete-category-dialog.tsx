import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { categoryDeletionError, useDeleteCategory } from "@/hooks/use-category-actions";
import type { Category } from "@/lib/graphql/queries/category-overview";
import type { Session } from "@/types/session";

export function DeleteCategoryDialog({ session, category, onClose }: {
  session: Session;
  category: Category;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const mutation = useDeleteCategory(session);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onCancel={(event) => { if (mutation.isPending) event.preventDefault(); }}
      aria-labelledby="delete-category-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border border-gray-200 bg-white p-5 shadow-xl backdrop:bg-gray-800/50 sm:p-6"
    >
      <h2 id="delete-category-title" className="text-lg font-semibold">Excluir categoria?</h2>
      <p className="mt-2 break-words text-sm text-gray-600">Confirme a exclusão de “{category.name}”.</p>
      {mutation.isError && (
        <p role="alert" className="mt-3 text-sm text-red-dark">{categoryDeletionError(mutation.error)}</p>
      )}
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <Button type="button" variant="outline" size="sm" disabled={mutation.isPending} onClick={() => dialog.current?.close()}>
          Cancelar
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={mutation.isPending}
          className="border-red-dark bg-red-dark text-white hover:bg-red-base disabled:bg-red-dark/50"
          onClick={() => mutation.mutate(category.id, { onSuccess: () => dialog.current?.close() })}
        >
          {mutation.isPending ? "Excluindo…" : "Excluir"}
        </Button>
      </div>
    </dialog>
  );
}
