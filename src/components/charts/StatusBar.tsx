import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle, PauseCircle } from "lucide-react"
import type { StatusMetrics } from "@/features/renewals/transformers"

interface StatusBarProps {
    metrics: StatusMetrics
}

export function StatusBar({ metrics }: StatusBarProps) {
    const stats = [
        {
            title: "Active",
            value: metrics.active,
            icon: CheckCircle2,
            color: "text-green-600",
            bgColor: "bg-green-50",
        },
        {
            title: "Rejected",
            value: metrics.rejected,
            icon: XCircle,
            color: "text-red-600",
            bgColor: "bg-red-50",
        },
        {
            title: "Suspended",
            value: metrics.suspended,
            icon: PauseCircle,
            color: "text-yellow-600",
            bgColor: "bg-yellow-50",
        },
    ]

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {stats.map((stat) => {
                const Icon = stat.icon
                const percentage = metrics.total > 0
                    ? ((stat.value / metrics.total) * 100).toFixed(1)
                    : "0.0"

                return (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <div className={`rounded-full p-2 ${stat.bgColor}`}>
                                <Icon className={`h-4 w-4 ${stat.color}`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                {percentage}% of total mandates
                            </p>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    )
}
