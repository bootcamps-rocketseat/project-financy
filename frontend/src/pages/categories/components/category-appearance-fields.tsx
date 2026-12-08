import { Sparkles, type LucideIcon } from "lucide-react";
import {
  categoryColorOptions,
  categoryColors,
  categoryIconOptions,
  categoryIcons,
  categoryStyle,
} from "@/components/transactions/category-style";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/graphql/queries/category-overview";

const optionClass = "grid w-full cursor-pointer place-items-center rounded-lg border border-gray-300 bg-white hover:bg-gray-100 peer-checked:border-brand-base peer-checked:bg-gray-100 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-base peer-disabled:cursor-default";

type IconChoice = { value: string; label: string; icon: LucideIcon };
type ColorChoice = { value: string; label: string; swatch?: string; hex?: string };

export function CategoryAppearanceFields({ category }: { category?: Category }) {
  const selectedIcon = category ? category.icon ?? "" : "briefcase-business";
  const selectedColor = category ? category.color ?? "" : "green";
  const icons: IconChoice[] = categoryIconOptions.map(([value, option]) => ({ value, ...option }));
  const colors: ColorChoice[] = categoryColorOptions.map(([value, option]) => ({ value, ...option }));

  if (category) {
    icons.push({ value: "", label: "Ícone automático", icon: Sparkles });
    colors.push({ value: "", label: "Cor automática" });
    if (!icons.some(({ value }) => value === selectedIcon)) {
      const option = Object.hasOwn(categoryIcons, selectedIcon) ? categoryIcons[selectedIcon] : null;
      icons.push({
        value: selectedIcon,
        label: option?.label ?? "Ícone atual",
        icon: option?.icon ?? categoryStyle(category).icon,
      });
    }
    if (!colors.some(({ value }) => value === selectedColor)) {
      const option = Object.hasOwn(categoryColors, selectedColor) ? categoryColors[selectedColor] : null;
      colors.push({
        value: selectedColor,
        label: option?.label ?? "Cor atual",
        swatch: option?.swatch,
        hex: /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(selectedColor) ? selectedColor : undefined,
      });
    }
  }

  return (
    <>
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-medium text-gray-700">Ícone</legend>
        <div className="grid grid-cols-4 gap-2 min-[420px]:grid-cols-8">
          {icons.map(({ value, label, icon: Icon }) => (
            <label key={value} title={label}>
              <input type="radio" name="icon" value={value} defaultChecked={value === selectedIcon} className="peer sr-only" />
              <span className={cn(optionClass, "h-[42px] text-gray-500 peer-checked:text-gray-700")}>
                <Icon className="size-5" aria-hidden="true" />
                <span className="sr-only">{label}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-medium text-gray-700">Cor</legend>
        <div className="grid grid-cols-4 gap-2 min-[420px]:grid-cols-7">
          {colors.map(({ value, label, swatch, hex }) => (
            <label key={value} title={label}>
              <input type="radio" name="color" value={value} defaultChecked={value === selectedColor} className="peer sr-only" />
              <span className={cn(optionClass, "h-8 p-1 min-[420px]:h-[30px]")}>
                <span
                  className={cn("grid size-full place-items-center rounded text-gray-600", swatch ?? "bg-gray-200")}
                  style={hex ? { backgroundColor: hex } : undefined}
                  aria-hidden="true"
                >
                  {!value && <Sparkles className="size-3.5" />}
                </span>
                <span className="sr-only">{label}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </>
  );
}
