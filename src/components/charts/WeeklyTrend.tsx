import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { WeeklyData } from "@/features/renewals/transformers"

interface WeeklyTrendProps {
    data: WeeklyData[]
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload as WeeklyData
        return (
            <div className="bg-white dark:bg-zinc-950 border border-border p-3 rounded-lg shadow-lg outline-none">
                <div className="mb-2 font-semibold text-slate-900 dark:text-slate-50">{label} Overview</div>
                <div className="space-y-1.5 min-w-[180px]">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Total Mandates:</span>
                        <span className="font-medium text-slate-900 dark:text-slate-50">{data?.total ?? 0}</span>
                    </div>
                    <div className="h-px bg-border my-2" />
                    <div className="flex justify-between items-center text-sm">
                        <span className="flex items-center gap-2 text-emerald-500">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Successful
                        </span>
                        <span className="font-medium text-slate-900 dark:text-slate-50">{data?.successful ?? 0} ({data?.conversionRate ?? 0}%)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 dark:text-slate-400 pl-4">Active:</span>
                        <span className="font-medium text-slate-900 dark:text-slate-50">{data?.active ?? 0}</span>
                    </div>
                    <div className="h-px bg-border my-2" />
                    <div className="flex justify-between items-center text-sm">
                        <span className="flex items-center gap-2 text-red-500">
                            <span className="h-2 w-2 rounded-full bg-red-500" />
                            Failed
                        </span>
                        <span className="font-medium text-slate-900 dark:text-slate-50">{(data?.rejected ?? 0) + (data?.suspended ?? 0)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 dark:text-slate-400 pl-4">Rejected:</span>
                        <span className="font-medium text-slate-900 dark:text-slate-50">{data?.rejected ?? 0}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 dark:text-slate-400 pl-4">Suspended:</span>
                        <span className="font-medium text-slate-900 dark:text-slate-50">{data?.suspended ?? 0}</span>
                    </div>
                </div>
            </div>
        )
    }
    return null
}

export function WeeklyTrend({ data }: WeeklyTrendProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Weekly Mandate Trends</CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis
                            dataKey="week"
                            className="text-xs"
                            tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <YAxis
                            className="text-xs"
                            tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                        <Legend />
                        <Bar
                            dataKey="total"
                            fill="hsl(var(--chart-1))"
                            name="Total Mandates"
                            radius={[4, 4, 0, 0]}
                        />
                        <Bar
                            dataKey="successful"
                            fill="hsl(var(--chart-2))"
                            name="Successful"
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
