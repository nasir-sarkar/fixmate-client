export const SERVICE_CATEGORIES = [
    "Smartphone",
    "Laptop & PC",
    "AC",
    "Refrigerator",
    "TV",
    "Washing Machine",
    "Electrical",
] as const

export const SERVICE_MODES = ["Home Visit", "Shop Drop-off"] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]
export type ServiceMode = (typeof SERVICE_MODES)[number]
export type ApprovalStatus = "pending" | "approved" | "rejected"

export const APPROVAL_STATUSES: ApprovalStatus[] = ["pending", "approved", "rejected"]

export const APPROVAL_META: Record<ApprovalStatus, { label: string; className: string }> = {
    pending: {
        label: "Pending",
        className: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    },
    approved: {
        label: "Approved",
        className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    rejected: {
        label: "Rejected",
        className: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
    },
}

export type ServiceFormData = {
    title: string
    category: ServiceCategory
    description: string
    image: string
    basePrice: number
    estimatedDuration: string
    serviceMode: ServiceMode
    serviceArea: string
}

export type ServiceRow = ServiceFormData & {
    _id: string
    technicianName: string
    technicianEmail: string
    approvalStatus: ApprovalStatus
    isAvailable: boolean
    createdAt: string
}

export type ServiceDetails = ServiceRow & {
    technician: {
        name: string
        email: string
        image?: string | null
        area?: string
        bio?: string
    } | null
}

export type ServiceSort = "newest" | "price-asc" | "price-desc"

export type ServiceQuery = {
    search?: string
    category?: string
    serviceMode?: string
    sort?: string
    page?: number
    limit?: number
}

export type ServiceListResponse = {
    services: ServiceRow[]
    total: number
    page: number
    limit: number
    totalPages: number
}

export const SORT_OPTIONS: { value: ServiceSort; label: string }[] = [
    { value: "newest", label: "Newest" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
]
