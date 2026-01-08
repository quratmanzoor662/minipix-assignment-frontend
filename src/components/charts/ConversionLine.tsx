import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { WeeklyData } from "@/features/renewals/transformers"

interface ConversionLineProps {
    data: WeeklyData[]
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload as WeeklyData
        return (
            <div className="bg-white dark:bg-zinc-950 border border-border p-3 rounded-lg shadow-lg outline-none">
                <div className="mb-2 font-semibold text-slate-900 dark:text-slate-50">{label} Performance</div>
                <div className="space-y-2 min-w-[150px]">
                    <div className="flex flex-col">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Conversion Rate</span>
                        <span className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                            {data?.conversionRate ?? 0}%
                        </span>
                    </div>
                    <div className="h-px bg-border my-2" />
                    <div className="space-y-1">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 dark:text-slate-400">Successful:</span>
                            <span className="font-medium text-emerald-600 dark:text-emerald-400">{data?.successful ?? 0}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 dark:text-slate-400">Total:</span>
                            <span className="font-medium text-slate-900 dark:text-slate-50">{data?.total ?? 0}</span>
                        </div>
                    </div>
                    <div className="text-xs text-slate-400 italic mt-2">
                        {data?.successful ?? 0} out of {data?.total ?? 0} mandates
                    </div>
                </div>
            </div>
        )
    }
    return null
}

export function ConversionLine({ data }: ConversionLineProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Conversion Rate Trend</CardTitle>
                <CardDescription>Percentage of successfully renewed mandates</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis
                            dataKey="week"
                            className="text-xs"
                            tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <YAxis
                            className="text-xs"
                            tick={{ fill: 'hsl(var(--muted-foreground))' }}
                            tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1, strokeDasharray: '3 3' }} />
                        <Line
                            type="monotone"
                            dataKey="conversionRate"
                            stroke="hsl(var(--chart-3))"
                            strokeWidth={2}
                            dot={{ fill: 'hsl(var(--chart-3))', r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
