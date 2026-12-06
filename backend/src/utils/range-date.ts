import { Prisma } from "../generated/prisma/client";

export function dateRange(
  year?: number,
  month?: number,
): Prisma.StringFilter | undefined {
  if (!year) return undefined;

  const firstMonth = month ? month - 1 : 0;
  const nextMonth = month || 12;
  // Date-only bounds also include ISO timestamps on the final day.
  return {
    gte: new Date(Date.UTC(year, firstMonth, 1)).toISOString().slice(0, 10),
    lt: new Date(Date.UTC(year, nextMonth, 1)).toISOString().slice(0, 10),
  };
}
