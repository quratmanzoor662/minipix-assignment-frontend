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
      acc.total += Number(item.total ?? item.total_mandates ?? 0);
      return acc;
    },
    { active: 0, rejected: 0, suspended: 0, total: 0 }
  )

  return totals
}

export function transformWeeklyData(data: PivotRenewal[]): WeeklyData[] {
  // Use the week field directly from API response, or fallback to legacy fields
  const weeklyData = data.map((item) => {
    const weekNumber = item.week ?? item.Mandate_Week_Of_Month ?? item.Mandate_Week_Of_Year ?? 0;
    const total = Number(item.total ?? item.total_mandates ?? 0);
    const summary = item.status_summary || {};
    const active = summary.ACTIVE?.count || 0;
    const rejected = summary.REJECT?.count || 0;
    const suspended = summary.SUSPENDED?.count || 0;

    // Successful mandates are those with ACTIVE status
    const successful = active;

    // Calculate conversion rate
    const conversionRate = total > 0 && successful > 0
      ? parseFloat(((successful / total) * 100).toFixed(2))
      : 0;

    return {
      week: `W${weekNumber}`,
      weekNumber,
      total,
      successful,
      active,
      rejected,
      suspended,
      conversionRate
    };
  });

  // Sort by week number and remove weekNumber from final output
  return weeklyData
    .filter(d => Number.isFinite(d.total) && d.weekNumber > 0)
    .sort((a, b) => a.weekNumber - b.weekNumber)
    .map(({ weekNumber, ...rest }) => rest);
}

export function groupByMonth(data: PivotRenewal[]): Record<string, PivotRenewal[]> {
  return data.reduce((acc, item) => {
    const month = item.Mandate_Month || 'Unknown'
    if (!acc[month]) {
      acc[month] = []
    }
    acc[month].push(item)
    return acc
  }, {} as Record<string, PivotRenewal[]>)
}
