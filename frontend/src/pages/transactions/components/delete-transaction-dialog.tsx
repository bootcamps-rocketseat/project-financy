import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useDeleteTransaction } from "@/hooks/use-transaction-actions";
import type { Session } from "@/types/session";
import type { Transaction } from "@/types/transaction";

export function DeleteTransactionDialog({ session, transaction, onClose, onDeleted }: {
  session: Session;
  transaction: Transaction;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const mutation = useDeleteTransaction(session);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  async function remove() {
    try {
      await mutation.mutateAsync(transaction.id);
      onDeleted();
      dialog.current?.close();
    } catch {
      // Keep the dialog open so the user can retry.
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onCancel={(event) => { if (mutation.isPending) event.preventDefault(); }}
      aria-labelledby="delete-transaction-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border border-gray-200 bg-white p-5 shadow-xl backdrop:bg-gray-800/50 sm:p-6"
    >
      <h2 id="delete-transaction-title" className="text-lg font-semibold">Excluir transação?</h2>
      <p className="mt-2 break-words text-sm text-gray-600">
        Confirme a exclusão de “{transaction.description}”.
      </p>
      {mutation.isError && (
        <p role="alert" className="mt-3 text-sm text-red-dark">Não foi possível excluir a transação. Tente novamente.</p>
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
          onClick={() => void remove()}
        >
          {mutation.isPending ? "Excluindo…" : "Excluir"}
        </Button>
      </div>
    </dialog>
  );
}
