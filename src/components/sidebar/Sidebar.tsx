import { NavLink } from "react-router-dom"
import { BarChart3, Calendar } from "lucide-react"

export default function Sidebar() {
    return (
        <aside className="w-64 border-r bg-white p-6 flex flex-col">
            <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900">Paytm Analytics</h2>
                <p className="text-sm text-gray-500 mt-1">Renewal Dashboard</p>
            </div>

            <nav className="space-y-1 flex-1">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                            ? "bg-primary text-black font-semibold"
                            : "text-gray-700 hover:bg-gray-100"
                        }`
                    }
                >
                    <BarChart3 size={20} />
                    <span>Weekly Basis</span>
                </NavLink>

                <NavLink
                    to="/monthly"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                            ? "bg-primary text-black font-semibold"
                            : "text-gray-700 hover:bg-gray-100"
                        }`
                    }
                >
                    <Calendar size={20} />
                    <span>Monthly Basis</span>
                </NavLink>
            </nav>
        </aside>
    )
}
