import { BOOKING_STATUS_META, BOOKING_STATUSES, type BookingStatus } from "@/lib/types/booking"
import type { StatusCounts } from "@/lib/types/stats"

const BAR_COLORS: Record<BookingStatus, string> = {
    requested: "bg-primary",
    accepted: "bg-violet-500",
    "in-progress": "bg-amber-500",
    completed: "bg-emerald-500",
    rejected: "bg-red-500",
    cancelled: "bg-slate-400",
}

export function StatusBreakdown({ counts }: { counts: StatusCounts }) {
    const max = Math.max(...BOOKING_STATUSES.map((status) => counts[status] ?? 0), 1)

    return (
        <ul className="flex flex-col gap-4">
            {BOOKING_STATUSES.map((status) => {
                const value = counts[status] ?? 0
                return (
                    <li key={status}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                            <span className="font-medium text-foreground">
                                {BOOKING_STATUS_META[status].label}
                            </span>
                            <span className="text-muted-foreground">{value}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-sm bg-muted">
                            <div
                                className={`h-full rounded-sm ${BAR_COLORS[status]}`}
                                style={{ width: `${(value / max) * 100}%` }}
                            />
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}
