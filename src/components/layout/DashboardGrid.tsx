import { cn } from "@/lib/utils"

interface DashboardGridProps {
    children: React.ReactNode
    className?: string
}

export function DashboardGrid({ children, className }: DashboardGridProps) {
    return (
        <div className={cn("space-y-6", className)}>
            {children}
        </div>
    )
}
