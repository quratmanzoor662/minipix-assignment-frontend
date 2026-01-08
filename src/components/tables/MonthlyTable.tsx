import type { MonthlyRenewal } from "@/api/types"

export interface MonthlyTableProps {
    data: MonthlyRenewal[]
}

export const MonthlyTable = ({ data }: MonthlyTableProps) => {
    if (data.length === 0) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                No records found
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="border-b bg-muted/50">
                        <th className="text-left p-3 font-semibold">Merchant Customer ID</th>
                        <th className="text-left p-3 font-semibold">Subscription Status</th>
                        <th className="text-left p-3 font-semibold">Updated Date</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((row, idx) => (
                        <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                            <td className="p-3 font-mono text-sm">{row.merchant_customer_id}</td>
                            <td className="p-3">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.subscription_status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                                    row.subscription_status === 'SUSPENDED' ? 'bg-yellow-100 text-yellow-800' :
                                        row.subscription_status === 'REJECT' ? 'bg-red-100 text-red-800' :
                                            row.subscription_status === 'CANCELLED' ? 'bg-gray-100 text-gray-800' :
                                                'bg-blue-100 text-blue-800'
                                    }`}>
                                    {row.subscription_status}
                                </span>
                            </td>
                            <td className="p-3 text-sm">{row.updated_date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
