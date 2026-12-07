import type { Prisma } from "../generated/prisma/client";

export function dateRange(
  year?: number,
  month?: number,
): Prisma.StringFilter | undefined {
  if (year === undefined) return undefined;

  const start = new Date(0);
  start.setUTCFullYear(year, month === undefined ? 0 : month - 1, 1);
  const end = new Date(0);
  end.setUTCFullYear(year, month ?? 12, 0);
  end.setUTCHours(23, 59, 59, 999);

  // These bounds accept both date-only strings and UTC timestamps.
  return {
    gte: start.toISOString().slice(0, 10),
    lte: end.toISOString(),
  };
}
