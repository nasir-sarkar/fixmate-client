export type UserRole = "customer" | "technician" | "admin"

export const ROLE_META: Record<UserRole, { label: string; className: string }> = {
    customer: {
        label: "Customer",
        className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300",
    },
    technician: {
        label: "Technician",
        className: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    },
    admin: {
        label: "Admin",
        className: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-500/15 dark:text-fuchsia-300",
    },
}

export const USER_ROLES = Object.keys(ROLE_META) as UserRole[]

export type UserRow = {
    _id: string
    name: string
    email: string
    image?: string | null
    role: UserRole
    phone?: string
    area?: string
    bio?: string
    createdAt: string
}

export type ProfileFormData = {
    name: string
    phone: string
    area: string
    bio: string
    image?: string
}
