import { cn } from "@/lib/utils"
import {
    BOOKING_STATUS_META,
    PAYMENT_META,
    type BookingStatus,
    type PaymentStatus,
} from "@/lib/types/booking"
import { APPROVAL_META, type ApprovalStatus } from "@/lib/types/service"
import { ROLE_META, type UserRole } from "@/lib/types/user"

const baseClass =
    "inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-bold whitespace-nowrap"

export function StatusBadge({ status }: { status: BookingStatus }) {
    const meta = BOOKING_STATUS_META[status]
    return (
        <span className={cn(baseClass, meta.className)}>
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {meta.label}
        </span>
    )
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
    const meta = PAYMENT_META[status]
    return <span className={cn(baseClass, meta.className)}>{meta.label}</span>
}

export function ApprovalBadge({ status }: { status: ApprovalStatus }) {
    const meta = APPROVAL_META[status]
    return (
        <span className={cn(baseClass, meta.className)}>
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {meta.label}
        </span>
    )
}

export function RoleBadge({ role }: { role: UserRole }) {
    const meta = ROLE_META[role]
    return <span className={cn(baseClass, meta.className)}>{meta.label}</span>
}

export function AvailabilityBadge({ available }: { available: boolean }) {
    return (
        <span
            className={cn(
                baseClass,
                available
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300"
            )}
        >
            {available ? "Available" : "Unavailable"}
        </span>
    )
}
