import { cn } from "@/lib/utils";

export function AccountAvatar({ name, className }: { name: string; className?: string }) {
  const names = name.trim().split(/\s+/);
  const initials = [names[0], names.length > 1 ? names.at(-1) : undefined]
    .map((part) => part ? Array.from(part)[0].toLocaleUpperCase("pt-BR") : "")
    .join("");

  return (
    <span aria-hidden="true" className={cn("grid size-9 shrink-0 place-items-center rounded-full bg-gray-300 text-sm font-medium text-gray-800", className)}>
      {initials}
    </span>
  );
}
