const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatAmount(amount: number): string {
  return currency.format(Math.abs(amount) < 0.005 ? 0 : amount);
}

export const transactionDate = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit", month: "2-digit", year: "2-digit", timeZone: "UTC",
});

export function localCalendarDate(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
