import { Eye, EyeClosed, type LucideIcon } from "lucide-react";
import { useId, useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export function AuthField({
  label, icon: Icon, field, type = "text", placeholder, autoComplete, error, help,
}: {
  label: string;
  icon: LucideIcon;
  field: UseFormRegisterReturn;
  type?: "text" | "email" | "password";
  placeholder: string;
  autoComplete: string;
  error?: string;
  help?: string;
}) {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const password = type === "password";
  const VisibilityIcon = showPassword ? Eye : EyeClosed;

  return (
    <div className="group space-y-2">
      <label
        htmlFor={id}
        className={error ? "block text-sm font-medium text-red-dark" : "block text-sm font-medium text-gray-700 group-focus-within:text-brand-base"}
      >
        {label}
      </label>
      <div className={`flex h-12 items-center rounded-lg border bg-white focus-within:ring-1 ${error ? "border-danger focus-within:ring-danger" : "border-gray-300 focus-within:border-brand-base focus-within:ring-brand-base"}`}>
        <Icon aria-hidden="true" className={`ml-3 size-4 shrink-0 ${error ? "text-danger" : "text-gray-400 group-focus-within:text-brand-base"}`} />
        <input
          {...field}
          id={id}
          type={password && showPassword ? "text" : type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error || help ? `${id}-help` : undefined}
          className="min-w-0 flex-1 self-stretch bg-transparent px-3 text-base text-gray-800 outline-none placeholder:text-gray-400"
        />
        {password && (
          <button
            type="button"
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            onClick={() => setShowPassword((visible) => !visible)}
            className="grid h-full w-10 shrink-0 place-items-center rounded-r-lg text-gray-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-base"
          >
            <VisibilityIcon aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
      {(error || help) && (
        <p id={`${id}-help`} className={`text-xs ${error ? "text-red-dark" : "text-gray-500"}`}>
          {error || help}
        </p>
      )}
    </div>
  );
}
