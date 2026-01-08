import { Outlet } from "react-router-dom"
import Sidebar from "@/components/sidebar/Sidebar"

export const DashboardLayout = () => {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <main className="flex-1 overflow-auto bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
