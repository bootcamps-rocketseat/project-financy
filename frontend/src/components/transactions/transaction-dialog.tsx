import { ArrowDownCircle, ArrowUpCircle, ChevronDown } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { FormDialog } from "@/components/ui/form-dialog";
import { useSaveTransaction } from "@/hooks/use-transaction-actions";
import { cn } from "@/lib/utils";
import type { Session } from "@/types/session";
import type { Transaction, TransactionCategory } from "@/types/transaction";

const transactionTypes = [
  { value: "EXPENSE", title: "Despesa", icon: ArrowDownCircle, border: "peer-checked:border-danger", iconColor: "peer-checked:[&_svg]:text-danger" },
  { value: "INCOME", title: "Receita", icon: ArrowUpCircle, border: "peer-checked:border-brand-base", iconColor: "peer-checked:[&_svg]:text-brand-base" },
] as const;

export function TransactionDialog({ categories, onClose, session, transaction }: {
  categories: TransactionCategory[];
  onClose: () => void;
  session: Session;
  transaction?: Transaction;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const mutation = useSaveTransaction(session);
  const originalDate = transaction?.date.slice(0, 10) ?? "";
  const [date, setDate] = useState(originalDate);
  const [category, setCategory] = useState(transaction?.category?.id ?? "");
  const [validationError, setValidationError] = useState("");

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const amountText = String(fields.get("amount")).trim().replace(",", ".");
    const amount = Number(amountText);
    const description = String(fields.get("description")).trim();
    const isoDate = `${date}T00:00:00.000Z`;
    const type = fields.get("type") === "INCOME" ? "INCOME" : "EXPENSE";

    if (!description) {
      setValidationError("Informe uma descrição.");
      return;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(amountText) || amount <= 0 || amount > 21_474_836.47) {
      setValidationError("Informe um valor positivo com até duas casas decimais e de até R$ 21.474.836,47.");
      return;
    }

    setValidationError("");
    const values = { description, amount, categoryId: category || null, type } as const;
    try {
      if (transaction) {
        await mutation.mutateAsync({
          id: transaction.id,
          data: { ...values, date: date === originalDate ? undefined : isoDate },
        });
      } else {
        await mutation.mutateAsync({ data: { ...values, date: isoDate } });
      }
      dialog.current?.close();
    } catch {
      // The mutation exposes the error below the fields.
    }
  }

  return (
    <FormDialog
      dialog={dialog}
      title={transaction ? "Editar transação" : "Nova transação"}
      description={transaction ? "Atualize sua despesa ou receita" : "Registre sua despesa ou receita"}
      onClose={onClose}
      onSubmit={submit}
      isSaving={mutation.isPending}
    >
      <fieldset disabled={mutation.isPending} className="grid min-w-0 gap-4">
        <fieldset className="mb-2 grid min-w-0 grid-cols-2 gap-2 rounded-xl border border-gray-200 p-2">
          <legend className="sr-only">Tipo de transação</legend>
          {transactionTypes.map(({ value, title, icon: Icon, border, iconColor }) => (
            <label key={value} className="min-w-0">
              <input
                name="type"
                type="radio"
                value={value}
                defaultChecked={value === (transaction?.type ?? "EXPENSE")}
                className="peer sr-only"
              />
              <span className={cn(
                "flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent px-1 text-sm text-gray-600 hover:bg-gray-100 peer-checked:bg-gray-100 peer-checked:font-medium peer-checked:text-gray-800 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-base peer-disabled:cursor-default min-[420px]:gap-3 min-[420px]:text-base",
                border,
                iconColor,
              )}>
                <Icon aria-hidden="true" className="size-4 shrink-0 text-gray-400" />
                {title}
              </span>
            </label>
          ))}
        </fieldset>

        <label className="grid gap-2 text-sm font-medium text-gray-700">
          Descrição
          <input name="description" required placeholder="Ex. Almoço no restaurante" defaultValue={transaction?.description} className="form-control" />
        </label>

        <div className="grid min-w-0 gap-4 min-[360px]:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium text-gray-700">
            Data
            <span className="relative">
              <input
                name="date"
                type="date"
                aria-label="Data"
                required
                value={date}
                onChange={(event) => setDate(event.currentTarget.value)}
                className={cn("form-control [&::-webkit-calendar-picker-indicator]:cursor-pointer", !date && "text-transparent [&::-webkit-datetime-edit]:opacity-0")}
              />
              {!date && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 grid items-center text-base font-normal text-gray-400">Selecione</span>}
            </span>
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-medium text-gray-700">
            Valor
            <span className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 grid items-center font-normal text-gray-800">R$</span>
              <input
                name="amount"
                aria-label="Valor"
                required
                inputMode="decimal"
                placeholder="0,00"
                defaultValue={transaction?.amount.toFixed(2).replace(".", ",")}
                className="form-control pl-10 placeholder:text-gray-800"
              />
            </span>
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-gray-700">
          Categoria
          <span className="relative">
            <select
              name="category"
              aria-label="Categoria"
              value={category}
              onChange={(event) => setCategory(event.currentTarget.value)}
              className={cn("form-control appearance-none pr-9", !category && "text-gray-400")}
            >
              <option value="">Selecione</option>
              {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
          </span>
        </label>
      </fieldset>

      {(validationError || mutation.isError) && (
        <p role="alert" className="mt-3 text-sm text-red-dark">
          {validationError || "Não foi possível salvar a transação. Tente novamente."}
        </p>
      )}
    </FormDialog>
  );
}
