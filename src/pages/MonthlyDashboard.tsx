import { useState } from "react"
import { useMonthlyRenewals } from "@/features/renewals/hooks"
import { MonthlyTable } from "@/components/tables/MonthlyTable"
import { PageHeader } from "@/components/layout/PageHeader"
import { LoadingState } from "@/components/common/LoadingState"
import { ErrorState } from "@/components/common/ErrorState"
import { Button } from "@/components/ui/button"

export default function MonthlyDashboard() {
    const [fromDate, setFromDate] = useState("")
    const [toDate, setToDate] = useState("")
    const [subscriptionStatus, setSubscriptionStatus] = useState("")

    const { data, isLoading, error, refetch } = useMonthlyRenewals(
        fromDate,
        toDate,
        subscriptionStatus
    )

    // ✅ CORRECT handling of API response
    const records = data?.data ?? []
    const total = data?.count ?? 0

    const handleApply = () => {
        if (fromDate && toDate) {
            refetch()
        }
    }

    const handleReset = () => {
        setFromDate("")
        setToDate("")
        setSubscriptionStatus("")
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <PageHeader
                title="Monthly Renewal Data"
                description="View detailed renewal records by date range"
            />

            {/* ================= Filters ================= */}
            <div className="bg-white rounded-lg border p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Filters</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            From Date
                        </label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={e => setFromDate(e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            To Date
                        </label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={e => setToDate(e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Subscription Status
                        </label>
                        <select
                            value={subscriptionStatus}
                            onChange={e => setSubscriptionStatus(e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        >
                            <option value="">All Statuses</option>
                            <option value="ACTIVE">Active</option>
                            <option value="SUSPENDED">Suspended</option>
                            <option value="REJECT">Rejected</option>
                            <option value="CANCELLED">Cancelled</option>
                            <option value="EXPIRED">Expired</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        onClick={handleApply}
                        disabled={!fromDate || !toDate}
                        className="border-black text-black"
                    >
                        Apply
                    </Button>

                    <Button
                        variant="outline"
                        onClick={handleReset}
                    >
                        Reset
                    </Button>
                </div>
            </div>

            {/* ================= States ================= */}
            {isLoading && <LoadingState />}

            {error && (
                <ErrorState
                    message="Failed to load monthly data"
                    onRetry={handleApply}
                />
            )}

            {/* ================= Results ================= */}
            {records.length > 0 && (
                <div className="bg-white rounded-lg border p-6">
                    <p className="text-lg font-semibold mb-4">
                        Total Records:{" "}
                        <span className="text-primary">{total}</span>
                    </p>

                    {/* show first 100 rows for safety */}
                    <MonthlyTable data={records.slice(0, 100)} />
                </div>
            )}

            {!isLoading && !data && (
                <div className="bg-white rounded-lg border p-12 text-center text-muted-foreground">
                    Select date range and click Apply to view renewal records
                </div>
            )}
        </div>
    )
}
