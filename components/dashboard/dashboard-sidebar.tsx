"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
    CalendarCheck,
    ClipboardList,
    CreditCard,
    Home,
    LayoutDashboard,
    LogOut,
    PackagePlus,
    ShieldCheck,
    UserCog,
    Users,
    Wallet,
    Wrench,
    type LucideIcon,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar"
import { toast } from "@/components/ui/toast"
import { BrandLogo } from "@/components/shared/brand-logo"
import { signOut, useSession } from "@/lib/auth-client"
import type { UserRole } from "@/lib/types/user"

type MenuItem = {
    id: string
    name: string
    url: string
    icon: LucideIcon
}

const menuItemsByRole: Record<UserRole, MenuItem[]> = {
    customer: [
        { id: "overview", name: "Overview", url: "/dashboard/customer", icon: LayoutDashboard },
        { id: "bookings", name: "My Bookings", url: "/dashboard/customer/bookings", icon: CalendarCheck },
        { id: "payments", name: "Payment History", url: "/dashboard/customer/payments", icon: CreditCard },
        { id: "profile", name: "Update Profile", url: "/dashboard/profile", icon: UserCog },
    ],
    technician: [
        { id: "overview", name: "Overview", url: "/dashboard/technician", icon: LayoutDashboard },
        { id: "add-service", name: "Add Service", url: "/dashboard/technician/add-service", icon: PackagePlus },
        { id: "my-services", name: "My Services", url: "/dashboard/technician/my-services", icon: Wrench },
        { id: "requests", name: "Manage Requests", url: "/dashboard/technician/requests", icon: ClipboardList },
        { id: "profile", name: "Update Profile", url: "/dashboard/profile", icon: UserCog },
    ],
    admin: [
        { id: "overview", name: "Overview", url: "/dashboard/admin", icon: LayoutDashboard },
        { id: "users", name: "Manage Users", url: "/dashboard/admin/users", icon: Users },
        { id: "services", name: "Service Approval", url: "/dashboard/admin/services", icon: ShieldCheck },
        { id: "bookings", name: "All Bookings", url: "/dashboard/admin/bookings", icon: CalendarCheck },
        { id: "transactions", name: "Transactions", url: "/dashboard/admin/transactions", icon: Wallet },
        { id: "profile", name: "Update Profile", url: "/dashboard/profile", icon: UserCog },
    ],
}

const ROOT_URLS = ["/dashboard/customer", "/dashboard/technician", "/dashboard/admin"]

export function DashboardSidebar({ initialRole }: { initialRole: UserRole }) {
    const pathname = usePathname()
    const router = useRouter()
    const { setOpenMobile } = useSidebar()
    const { data: session } = useSession()
    const role = (session?.user?.role as UserRole | undefined) ?? initialRole

    const isActive = (url: string) =>
        ROOT_URLS.includes(url) ? pathname === url : pathname === url || pathname.startsWith(`${url}/`)

    const handleSignOut = async () => {
        await signOut()
        toast.add({ title: "Signed out successfully", type: "success" })
        router.push("/")
        router.refresh()
    }

    return (
        <Sidebar>
            <SidebarHeader className="px-4 py-5">
                <BrandLogo tone="light" />
            </SidebarHeader>
            <SidebarContent className="px-2">
                <SidebarGroup>
                    <SidebarGroupLabel className="text-sidebar-foreground/60">Workspace</SidebarGroupLabel>
                    <SidebarMenu>
                        {menuItemsByRole[role].map((item) => (
                            <SidebarMenuItem key={item.id}>
                                <SidebarMenuButton
                                    isActive={isActive(item.url)}
                                    className="h-10 rounded-md text-sm data-active:bg-sidebar-accent data-active:shadow-[inset_3px_0_0_var(--sidebar-primary)]"
                                    render={<Link href={item.url} onClick={() => setOpenMobile(false)} />}
                                >
                                    <item.icon />
                                    <span>{item.name}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="px-2 pb-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton className="h-10" render={<Link href="/" />}>
                            <Home />
                            <span>Back to Home</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton className="h-10" onClick={handleSignOut}>
                            <LogOut />
                            <span>Sign Out</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
