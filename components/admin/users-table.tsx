"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Users } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { RoleBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { NativeSelect } from "@/components/ui/native-select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { updateUserRole } from "@/lib/api/admin"
import { formatDate } from "@/lib/formatters"
import { ROLE_META, USER_ROLES, type UserRole, type UserRow } from "@/lib/types/user"

export function UsersTable({ users, currentUserId }: { users: UserRow[]; currentUserId: string }) {
    const router = useRouter()
    const [busyId, setBusyId] = React.useState<string | null>(null)

    if (users.length === 0) {
        return (
            <EmptyState icon={Users} title="No users yet" description="Registered users will be listed here." />
        )
    }

    const handleRoleChange = async (user: UserRow, role: UserRole) => {
        if (role === user.role) return
        setBusyId(user._id)
        const result = await updateUserRole(user._id, role)
        setBusyId(null)

        if (!result.ok) {
            toast.add({ title: "Could not change role", description: result.message, type: "error" })
            return
        }
        toast.add({ title: `${user.name} is now ${ROLE_META[role].label}`, type: "success" })
        router.refresh()
    }

    return (
        <div className="surface-card overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent">
                        <TableHead>User</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead className="w-48">Change role</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => {
                        const isSelf = user._id === currentUserId
                        return (
                            <TableRow key={user._id}>
                                <TableCell>
                                    <div className="flex min-w-44 items-center gap-3">
                                        <UserAvatar src={user.image} name={user.name} className="size-10" />
                                        <span className="font-semibold text-foreground">{user.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-muted-foreground">{user.email}</TableCell>
                                <TableCell>
                                    <RoleBadge role={user.role} />
                                </TableCell>
                                <TableCell className="whitespace-nowrap">{formatDate(user.createdAt)}</TableCell>
                                <TableCell>
                                    <NativeSelect
                                        aria-label={`Change role for ${user.name}`}
                                        value={user.role}
                                        disabled={isSelf || busyId === user._id}
                                        onChange={(event) => handleRoleChange(user, event.target.value as UserRole)}
                                        className="h-9"
                                    >
                                        {USER_ROLES.map((role) => (
                                            <option key={role} value={role}>
                                                {ROLE_META[role].label}
                                            </option>
                                        ))}
                                    </NativeSelect>
                                    {isSelf ? (
                                        <p className="mt-1 text-xs text-muted-foreground">You cannot change your own role</p>
                                    ) : null}
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </div>
    )
}
