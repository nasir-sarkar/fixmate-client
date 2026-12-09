"use client"

import Link from "next/link"
import { ExternalLink } from "lucide-react"

import { RoleBadge } from "@/components/shared/status-badge"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { UserAvatar } from "@/components/shared/user-avatar"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"
import type { UserRole } from "@/lib/types/user"

type TopbarUser = {
    name: string
    image?: string | null
    role: UserRole
}

export function DashboardTopbar({ initialUser }: { initialUser: TopbarUser }) {
    const { data: session } = useSession()
    const user = session?.user
        ? {
              name: session.user.name,
              image: session.user.image,
              role: session.user.role as UserRole,
          }
        : initialUser

    return (
        <header className="sticky top-0 z-20 mb-8 flex h-14 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
                <SidebarTrigger aria-label="Toggle sidebar" variant="ghost" className="size-9" />
                <Link
                    href="/"
                    className="hidden items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:flex"
                >
                    View public site
                    <ExternalLink aria-hidden className="size-3.5" />
                </Link>
            </div>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                <div className="ml-1 flex items-center gap-3 border-l border-border pl-4">
                    <div className="hidden min-w-0 flex-col items-end gap-1 sm:flex">
                        <span className="max-w-40 truncate text-sm leading-none font-bold text-foreground">
                            {user.name}
                        </span>
                        <RoleBadge role={user.role} />
                    </div>
                    <UserAvatar src={user.image} name={user.name} className="size-9" />
                </div>
            </div>
        </header>
    )
}
