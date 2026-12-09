import type { Metadata } from "next"

import { UsersTable } from "@/components/admin/users-table"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { getAdminUsers } from "@/lib/api/admin"
import { requireRole } from "@/lib/core/server"

export const metadata: Metadata = { title: "Manage Users" }

export default async function AdminUsersPage() {
    const session = await requireRole("admin")
    const users = await getAdminUsers()

    return (
        <PageContainer>
            <PageHeader
                title="Manage Users"
                subtitle="Review every account and change user roles. You cannot change your own role."
            />
            <UsersTable users={users} currentUserId={session.user.id} />
        </PageContainer>
    )
}
