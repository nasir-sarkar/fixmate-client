export type BookingStatus =
    | "requested"
    | "accepted"
    | "in-progress"
    | "completed"
    | "rejected"
    | "cancelled"

export type PaymentStatus = "unpaid" | "paid"

export const BOOKING_STATUS_META: Record<BookingStatus, { label: string; className: string }> = {
    requested: {
        label: "Requested",
        className: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    },
    accepted: {
        label: "Accepted",
        className: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
    },
    "in-progress": {
        label: "In Progress",
        className: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    },
    completed: {
        label: "Completed",
        className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    rejected: {
        label: "Rejected",
        className: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
    },
    cancelled: {
        label: "Cancelled",
        className: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300",
    },
}

export const BOOKING_STATUSES = Object.keys(BOOKING_STATUS_META) as BookingStatus[]

export const PAYMENT_META: Record<PaymentStatus, { label: string; className: string }> = {
    unpaid: {
        label: "Unpaid",
        className: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    },
    paid: {
        label: "Paid",
        className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
}

export const TRACKER_STEPS = ["requested", "accepted", "in-progress", "completed", "paid"] as const

export type BookingFormData = {
    serviceId: string
    customerPhone: string
    address: string
    preferredDate: string
    problemDescription: string
}

export type StatusHistoryItem = {
    status: string
    changedAt: string
}

export type BookingRow = {
    _id: string
    serviceId: string
    serviceTitle: string
    serviceImage: string
    category: string
    basePrice: number
    technicianName: string
    technicianEmail: string
    customerName: string
    customerEmail: string
    customerPhone: string
    address: string
    preferredDate: string
    problemDescription: string
    status: BookingStatus
    finalAmount: number
    paymentStatus: PaymentStatus
    statusHistory?: StatusHistoryItem[]
    createdAt: string
}
