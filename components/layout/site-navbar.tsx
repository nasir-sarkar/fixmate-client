"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, LogOut, Menu, UserCog, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLinkItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { BrandLogo } from "@/components/shared/brand-logo"
import { RoleBadge } from "@/components/shared/status-badge"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { UserAvatar } from "@/components/shared/user-avatar"
import { signOut, useSession } from "@/lib/auth-client"
import { getDashboardPath } from "@/lib/routes"
import { cn } from "@/lib/utils"
import type { UserRole } from "@/lib/types/user"

export type NavbarUser = {
    name: string
    email: string
    image?: string | null
    role: string
}

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/about" },
] as const

export function SiteNavbar({ initialUser }: { initialUser: NavbarUser | null }) {
    const pathname = usePathname()
    const router = useRouter()
    const [openPath, setOpenPath] = React.useState<string | null>(null)
    const { data: session, isPending } = useSession()

    const user: NavbarUser | null = session?.user ?? (isPending ? initialUser : null)

    const open = openPath === pathname

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

    const handleSignOut = async () => {
        await signOut()
        toast.add({ title: "Signed out successfully", type: "success" })
        router.push("/")
        router.refresh()
    }

    const dashboardPath = getDashboardPath(user?.role)

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background">
            <div className="container-page flex h-16 items-center justify-between gap-6">
                <BrandLogo />

                <nav aria-label="Main navigation" className="hidden h-full items-stretch gap-7 md:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={cn(
                                "relative flex items-center text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-brand-accent after:transition-transform after:duration-200",
                                isActive(link.href)
                                    ? "text-foreground after:scale-x-100"
                                    : "text-muted-foreground after:scale-x-0 hover:text-foreground hover:after:scale-x-100"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    <ThemeToggle />
                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                aria-label="Open account menu"
                                className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                            >
                                <UserAvatar
                                    src={user.image}
                                    name={user.name}
                                    className="size-9 ring-1 ring-border"
                                />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <div className="flex flex-col gap-1.5 px-2.5 py-2">
                                    <p className="truncate text-sm font-semibold text-foreground">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                                    <div>
                                        <RoleBadge role={user.role as UserRole} />
                                    </div>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuLinkItem render={<Link href={dashboardPath} />}>
                                    <LayoutDashboard aria-hidden />
                                    Dashboard
                                </DropdownMenuLinkItem>
                                <DropdownMenuLinkItem render={<Link href="/dashboard/profile" />}>
                                    <UserCog aria-hidden />
                                    Update Profile
                                </DropdownMenuLinkItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleSignOut}>
                                    <LogOut aria-hidden />
                                    Sign Out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <>
                            <Button variant="ghost" render={<Link href="/sign-in" />} nativeButton={false}>
                                Sign In
                            </Button>
                            <Button render={<Link href="/sign-up" />} nativeButton={false}>
                                Sign Up
                            </Button>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-1 md:hidden">
                    <ThemeToggle />
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-expanded={open}
                        aria-controls="site-navbar-mobile"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpenPath(open ? null : pathname)}
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </Button>
                </div>
            </div>

            {open ? (
                <div
                    id="site-navbar-mobile"
                    className="container-page flex flex-col border-t border-border bg-background pb-5 pt-2 md:hidden"
                >
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={cn(
                                "border-b border-border py-3.5 text-lg font-bold transition-colors",
                                isActive(link.href) ? "text-primary" : "text-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="h-2" />
                    {user ? (
                        <>
                            <div className="flex items-center gap-3 py-3">
                                <UserAvatar src={user.image} name={user.name} className="size-10" />
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">{user.name}</p>
                                    <RoleBadge role={user.role as UserRole} />
                                </div>
                            </div>
                            <Link
                                href={dashboardPath}
                                className="border-b border-border py-3.5 text-base font-semibold text-foreground"
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/dashboard/profile"
                                className="border-b border-border py-3.5 text-base font-semibold text-foreground"
                            >
                                Update Profile
                            </Link>
                            <Button variant="outline" className="mt-2" onClick={handleSignOut}>
                                <LogOut aria-hidden />
                                Sign Out
                            </Button>
                        </>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 pt-1">
                            <Button variant="outline" render={<Link href="/sign-in" />} nativeButton={false}>
                                Sign In
                            </Button>
                            <Button render={<Link href="/sign-up" />} nativeButton={false}>
                                Sign Up
                            </Button>
                        </div>
                    )}
                </div>
            ) : null}
        </header>
    )
}
