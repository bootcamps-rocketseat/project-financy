import { X } from "lucide-react";
import { useEffect, useId, type ReactNode, type RefObject, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";

export function FormDialog({
  dialog,
  title,
  description,
  onClose,
  onSubmit,
  isSaving,
  children,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  title: string;
  description: string;
  onClose: () => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  isSaving: boolean;
  children: ReactNode;
}) {
  const id = useId();

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, [dialog]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onCancel={(event) => { if (isSaving) event.preventDefault(); }}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      className="m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-xl border border-gray-200 bg-white p-4 shadow-xl backdrop:bg-gray-800/50 min-[420px]:p-6"
    >
      <header className="mb-6 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="text-base font-semibold text-gray-800">{title}</h2>
          <p id={`${id}-description`} className="mt-0.5 text-sm text-gray-600">{description}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Fechar"
          disabled={isSaving}
          onClick={() => dialog.current?.close()}
        >
          <X aria-hidden="true" />
        </Button>
      </header>

      <form onSubmit={onSubmit}>
        {children}
        <Button type="submit" disabled={isSaving} className="mt-6 w-full bg-clip-border">
          {isSaving ? "Salvando…" : "Salvar"}
        </Button>
      </form>
    </dialog>
  );
}
