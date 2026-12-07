export type MonthlyTotal = { month: string; total: number }

export function fillMonths(
  rows: MonthlyTotal[],
  count: number,
  now: Date = new Date()
): MonthlyTotal[] {
  const totals = new Map(rows.map(r => [r.month, Number(r.total)]))
  const result: MonthlyTotal[] = []
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1))
    const month = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`
    result.push({ month, total: totals.get(month) ?? 0 })
  }
  return result
}
