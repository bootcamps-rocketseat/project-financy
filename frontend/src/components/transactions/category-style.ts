import {
  BookOpen, BriefcaseBusiness, CarFront, Dumbbell, Gamepad2, Gift, HeartPulse,
  House, Luggage, Mailbox, PackageOpen, PawPrint, PiggyBank, ReceiptText,
  ShoppingCart, Tag, Ticket, Utensils, Zap, type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import type { TransactionCategory } from "@/types/transaction";

const neutral = { color: "bg-gray-200 text-gray-700", icon: Tag };
const income = { color: "bg-green-light text-green-dark", icon: BriefcaseBusiness };
const knownCategories = {
  alimentacao: { color: "bg-blue-light text-blue-dark", icon: Utensils },
  transporte: { color: "bg-purple-light text-purple-dark", icon: CarFront },
  mercado: { color: "bg-orange-light text-orange-dark", icon: ShoppingCart },
  entretenimento: { color: "bg-pink-light text-pink-dark", icon: Ticket },
  utilidades: { color: "bg-yellow-light text-yellow-dark", icon: Zap },
  investimento: { color: "bg-green-light text-green-dark", icon: PiggyBank },
  saude: { color: "bg-red-light text-red-dark", icon: HeartPulse },
  receita: income,
  salario: income,
};

const fallbackColors = [
  "bg-blue-light text-blue-dark", "bg-purple-light text-purple-dark",
  "bg-pink-light text-pink-dark", "bg-orange-light text-orange-dark",
  "bg-yellow-light text-yellow-dark", "bg-green-light text-green-dark",
];

export const categoryColors: Record<string, { label: string; className: string; swatch: string }> = {
  green: { label: "Verde", className: "bg-green-light text-green-dark", swatch: "bg-green-base" },
  blue: { label: "Azul", className: "bg-blue-light text-blue-dark", swatch: "bg-blue-base" },
  purple: { label: "Roxo", className: "bg-purple-light text-purple-dark", swatch: "bg-purple-base" },
  pink: { label: "Rosa", className: "bg-pink-light text-pink-dark", swatch: "bg-pink-base" },
  red: { label: "Vermelho", className: "bg-red-light text-red-dark", swatch: "bg-red-base" },
  orange: { label: "Laranja", className: "bg-orange-light text-orange-dark", swatch: "bg-orange-base" },
  yellow: { label: "Amarelo", className: "bg-yellow-light text-yellow-dark", swatch: "bg-yellow-base" },
  gray: { label: "Cinza", className: neutral.color, swatch: "bg-gray-500" },
};

const standardIcons = {
  "briefcase-business": { label: "Maleta", icon: BriefcaseBusiness },
  "car-front": { label: "Carro", icon: CarFront },
  "heart-pulse": { label: "Coração", icon: HeartPulse },
  "piggy-bank": { label: "Cofrinho", icon: PiggyBank },
  "shopping-cart": { label: "Carrinho de compras", icon: ShoppingCart },
  ticket: { label: "Ingresso", icon: Ticket },
  "package-open": { label: "Caixa", icon: PackageOpen },
  utensils: { label: "Talheres", icon: Utensils },
  "paw-print": { label: "Pata", icon: PawPrint },
  house: { label: "Casa", icon: House },
  gift: { label: "Presente", icon: Gift },
  dumbbell: { label: "Haltere", icon: Dumbbell },
  "book-open": { label: "Livro", icon: BookOpen },
  luggage: { label: "Bagagem", icon: Luggage },
  mailbox: { label: "Caixa de correio", icon: Mailbox },
  "receipt-text": { label: "Recibo", icon: ReceiptText },
};

export const categoryIconOptions = Object.entries(standardIcons);
export const categoryColorOptions = Object.entries(categoryColors).filter(([value]) => value !== "gray");

export const categoryIcons: Record<string, { label: string; icon: LucideIcon }> = {
  ...standardIcons,
  "gamepad-2": { label: "Controle de jogo", icon: Gamepad2 },
  tag: { label: "Etiqueta", icon: Tag },
  zap: { label: "Raio", icon: Zap },
};

export function categoryStyle(category: TransactionCategory | null, isIncome = false): {
  color: string;
  icon: LucideIcon;
  style?: CSSProperties;
} {
  if (!category) return isIncome ? income : neutral;

  const name = category.name.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const index = Array.from(category.id).reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % fallbackColors.length, 0);
  const fallback = Object.hasOwn(knownCategories, name)
    ? knownCategories[name as keyof typeof knownCategories]
    : { color: fallbackColors[index], icon: isIncome ? income.icon : Tag };
  const color = category.color?.trim().toLowerCase() ?? "";
  const icon = category.icon?.trim().replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase() ?? "";

  return {
    color: Object.hasOwn(categoryColors, color) ? categoryColors[color].className : fallback.color,
    icon: Object.hasOwn(categoryIcons, icon) ? categoryIcons[icon].icon : fallback.icon,
    style: /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/.test(color)
      ? {
          backgroundColor: `color-mix(in srgb, ${color} 14%, white)`,
          color: `color-mix(in srgb, ${color} 58%, black)`,
        }
      : undefined,
  };
}
