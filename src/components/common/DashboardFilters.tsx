import { useState } from "react"
import { Select } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Filter } from "lucide-react"

interface DashboardFiltersProps {
    onFilterChange: (filters: { month?: string; paymentType?: string }) => void
}

export function DashboardFilters({ onFilterChange }: DashboardFiltersProps) {
    const [month, setMonth] = useState<string>("")
    const [paymentType, setPaymentType] = useState<string>("")

    const handleApplyFilters = () => {
        onFilterChange({
            month: month || undefined,
            paymentType: paymentType || undefined,
        })
    }

    const handleReset = () => {
        setMonth("")
        setPaymentType("")
        onFilterChange({})
    }

    // Generate month options (last 12 months)
    const monthOptions = [
        { value: "", label: "All Months" },
        ...Array.from({ length: 12 }, (_, i) => {
            const date = new Date()
            date.setMonth(date.getMonth() - i)
            const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
            const label = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
            return { value, label }
        })
    ]

    const paymentTypeOptions = [
        { value: "", label: "All Types" },
        { value: "Mandate", label: "Mandate" },
        { value: "Subscription", label: "Subscription" },
    ]

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Month</label>
                        <Select
                            options={monthOptions}
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Payment Type</label>
                        <Select
                            options={paymentTypeOptions}
                            value={paymentType}
                            onChange={(e) => setPaymentType(e.target.value)}
                        />
                    </div>

                    <div className="flex items-end gap-2">
                        <Button onClick={handleApplyFilters} className="flex-1">
                            Apply
                        </Button>
                        <Button onClick={handleReset} variant="outline">
                            Reset
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
