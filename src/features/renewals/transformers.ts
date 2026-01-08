import type { PivotRenewal } from "@/api/types"

export interface StatusMetrics {
  active: number
  rejected: number
  suspended: number
  total: number
}

export interface WeeklyData {
  week: string
  total: number
  successful: number
  active: number
  rejected: number
  suspended: number
  conversionRate: number
}

export function extractStatusMetrics(data: PivotRenewal[]): StatusMetrics {
  const totals = data.reduce(
    (acc, item) => {
      const summary = item.status_summary || {};
      acc.active += summary.ACTIVE?.count || 0;
      acc.rejected += summary.REJECT?.count || 0;
      acc.suspended += summary.SUSPENDED?.count || 0;
      acc.total += Number(item.total_mandates ?? 0);
      return acc;
    },
    { active: 0, rejected: 0, suspended: 0, total: 0 }
  )

  return totals
}

export function transformWeeklyData(data: PivotRenewal[]): WeeklyData[] {
  // Check if all data points belong to the same month
  const uniqueMonths = new Set(data.map(item => item.Mandate_Month))
  const isSingleMonth = uniqueMonths.size === 1

  // Map to intermediate format with determined label
  const labeledData = data.map((item) => ({
    label: isSingleMonth && item.Mandate_Week_Of_Month != null
      ? `W${item.Mandate_Week_Of_Month}`
      : item.Mandate_Week_Of_Year != null
        ? `W${item.Mandate_Week_Of_Year}`
        : "W0",

    weekNumber: isSingleMonth ? item.Mandate_Week_Of_Month : item.Mandate_Week_Of_Year,
    item
  }))

  // Group by label and aggregate
  const aggregated = labeledData.reduce((acc, { label, weekNumber, item }) => {
    if (!acc[label]) {
      acc[label] = {
        week: label,
        weekNumber, // Keep for sorting
        total: 0,
        successful: 0,
        active: 0,
        rejected: 0,
        suspended: 0,
        conversionRate: 0
      }
    }

    acc[label].total += Number(item.total_mandates ?? 0)
    acc[label].successful += Number(item.successful ?? 0)
    acc[label].active += item.status_summary.ACTIVE?.count || 0
    acc[label].rejected += item.status_summary.REJECT?.count || 0
    acc[label].suspended += item.status_summary.SUSPENDED?.count || 0

    return acc
  }, {} as Record<string, WeeklyData & { weekNumber: number }>)

  // Convert back to array, recalculate rates, and sort
  return Object.values(aggregated)
    .filter(d => Number.isFinite(d.total))
    .map(data => ({
      ...data,
      conversionRate: data.total && data.successful
        ? parseFloat(((data.successful / data.total) * 100).toFixed(2))
        : 0
    }))
    .sort((a, b) => a.weekNumber - b.weekNumber)
}

export function groupByMonth(data: PivotRenewal[]): Record<string, PivotRenewal[]> {
  return data.reduce((acc, item) => {
    const month = item.Mandate_Month
    if (!acc[month]) {
      acc[month] = []
    }
    acc[month].push(item)
    return acc
  }, {} as Record<string, PivotRenewal[]>)
}
