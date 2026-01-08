import { createBrowserRouter } from "react-router-dom"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import WeeklyDashboard from "@/pages/WeeklyDashboard"
import MonthlyDashboard from "@/pages/MonthlyDashboard"

export const router = createBrowserRouter([
    {
        element: <DashboardLayout />,
        children: [
            { path: "/", element: <WeeklyDashboard /> },
            { path: "/monthly", element: <MonthlyDashboard /> },
        ],
    },
])
