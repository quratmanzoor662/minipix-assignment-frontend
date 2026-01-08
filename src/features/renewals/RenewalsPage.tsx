import { useState } from "react"
import { usePivotRenewals } from "./hooks"
import { extractStatusMetrics, transformWeeklyData } from "./transformers"
import { StatusBar } from "@/components/charts/StatusBar"
import { WeeklyTrend } from "@/components/charts/WeeklyTrend"
import { ConversionLine } from "@/components/charts/ConversionLine"
import { PageHeader } from "@/components/layout/PageHeader"
import { DashboardGrid } from "@/components/layout/DashboardGrid"
import { LoadingState } from "@/components/common/LoadingState"
import { ErrorState } from "@/components/common/ErrorState"
import { DashboardFilters } from "@/components/common/DashboardFilters"

export function RenewalsPage() {
    const [filters, setFilters] = useState<{
        month?: string
        paymentType?: string
    }>({})

    const { data, isLoading, error, refetch } = usePivotRenewals(
        filters.month,
        filters.paymentType
    )

    const statusMetrics = data ? extractStatusMetrics(data) : undefined
    const weeklyData = data ? transformWeeklyData(data) : undefined

    return (
        <div className="container mx-auto p-6">
            <PageHeader
                title="Paytm Renewal Analytics"
                description="Monitor mandate renewal performance and trends"
            />

            <DashboardGrid>
                <DashboardFilters onFilterChange={setFilters} />

                {isLoading || !data ? (
                    <LoadingState />
                ) : error ? (
                    <ErrorState
                        message={error instanceof Error ? error.message : "Failed to load renewal data"}
                        onRetry={() => refetch()}
                    />
                ) : data.length === 0 ? (
                    <ErrorState
                        message="No renewal data available for the selected filters"
                    />
                ) : (
                    <>
                        <StatusBar metrics={statusMetrics!} />

                        <div className="grid gap-4 md:grid-cols-2">
                            <WeeklyTrend data={weeklyData!} />
                            <ConversionLine data={weeklyData!} />
                        </div>
                    </>
                )}
            </DashboardGrid>
        </div>
    )
}
