import { redirect } from "next/navigation"

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { getSession } from "@/lib/core/server"
import type { UserRole } from "@/lib/types/user"

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    const session = await getSession()
    if (!session) {
        redirect("/sign-in")
    }

    const role = session.user.role as UserRole

    return (
        <SidebarProvider>
            <DashboardSidebar initialRole={role} />
            <SidebarInset className="min-w-0 bg-background">
                <DashboardTopbar
                    initialUser={{ name: session.user.name, image: session.user.image, role }}
                />
                {children}
            </SidebarInset>
        </SidebarProvider>
    )
}

export default DashboardLayout
