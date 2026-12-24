export function calculatePeriodEnd(
  startDate: Date,
  interval: "MONTHLY" | "YEARLY"
): Date {
  const endDate = new Date(startDate);

  const originalDay = endDate.getUTCDate();

  endDate.setUTCDate(1);

  endDate.setUTCMonth(
    endDate.getUTCMonth() +
      (interval === "MONTHLY" ? 1 : 12)
  );

  const lastDayOfMonth = new Date(
    Date.UTC(
      endDate.getUTCFullYear(),
      endDate.getUTCMonth() + 1,
      0
    )
  ).getUTCDate();

  endDate.setUTCDate(
    Math.min(originalDay, lastDayOfMonth)
  );

  return endDate;
}