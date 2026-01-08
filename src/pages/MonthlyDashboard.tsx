import { useState, useEffect } from "react"
import { useMonthlyRenewals } from "@/features/renewals/hooks"
import { MonthlyTable } from "@/components/tables/MonthlyTable"
import { PageHeader } from "@/components/layout/PageHeader"
import { LoadingState } from "@/components/common/LoadingState"
import { ErrorState } from "@/components/common/ErrorState"
import { Button } from "@/components/ui/button"

const RECORDS_PER_PAGE = 100

export default function MonthlyDashboard() {
    const [fromDate, setFromDate] = useState("")
    const [toDate, setToDate] = useState("")
    const [subscriptionStatus, setSubscriptionStatus] = useState("")
    const [currentPage, setCurrentPage] = useState(1)

    const { data, isLoading, error, refetch } = useMonthlyRenewals(
        fromDate,
        toDate,
        subscriptionStatus
    )

    // ✅ CORRECT handling of API response
    const records = data?.data ?? []
    const total = data?.count ?? 0

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1)
    }, [fromDate, toDate, subscriptionStatus])

    // Calculate pagination
    const totalPages = Math.ceil(records.length / RECORDS_PER_PAGE)
    const startIndex = (currentPage - 1) * RECORDS_PER_PAGE
    const endIndex = startIndex + RECORDS_PER_PAGE
    const paginatedRecords = records.slice(startIndex, endIndex)

    const handleApply = () => {
        if (fromDate && toDate) {
            refetch()
        }
    }

    const handleReset = () => {
        setFromDate("")
        setToDate("")
        setSubscriptionStatus("")
        setCurrentPage(1)
    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
        // Scroll to top of table when page changes
        window.scrollTo({ top: 0, behavior: "smooth" })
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
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-lg font-semibold">
                            Total Records:{" "}
                            <span className="text-primary">{total}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Showing {startIndex + 1} - {Math.min(endIndex, records.length)} of {records.length}
                        </p>
                    </div>

                    <MonthlyTable data={paginatedRecords} />

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="mt-6 flex items-center justify-center gap-2">
                            <Button
                                variant="outline"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                size="sm"
                            >
                                Previous
                            </Button>

                            <div className="flex items-center gap-1">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                                    // Show first page, last page, current page, and pages around current
                                    if (
                                        page === 1 ||
                                        page === totalPages ||
                                        (page >= currentPage - 1 && page <= currentPage + 1)
                                    ) {
                                        return (
                                            <Button
                                                key={page}
                                                variant={currentPage === page ? "default" : "outline"}
                                                onClick={() => handlePageChange(page)}
                                                size="sm"
                                                className="min-w-[40px]"
                                            >
                                                {page}
                                            </Button>
                                        )
                                    } else if (
                                        page === currentPage - 2 ||
                                        page === currentPage + 2
                                    ) {
                                        return (
                                            <span key={page} className="px-2 text-muted-foreground">
                                                ...
                                            </span>
                                        )
                                    }
                                    return null
                                })}
                            </div>

                            <Button
                                variant="outline"
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                size="sm"
                            >
                                Next
                            </Button>
                        </div>
                    )}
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
