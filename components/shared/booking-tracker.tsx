import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { formatDate } from "@/lib/formatters"
import { TRACKER_STEPS, type BookingRow } from "@/lib/types/booking"

const STEP_LABELS: Record<(typeof TRACKER_STEPS)[number], string> = {
    requested: "Requested",
    accepted: "Accepted",
    "in-progress": "In Progress",
    completed: "Completed",
    paid: "Paid",
}

export function BookingTracker({ booking }: { booking: BookingRow }) {
    if (booking.status === "rejected" || booking.status === "cancelled") {
        return (
            <p className="rounded-lg bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                This job was {booking.status}. No further steps are available.
            </p>
        )
    }

    const reached = new Set<string>(booking.statusHistory?.map((item) => item.status) ?? [])
    const currentIndex = TRACKER_STEPS.indexOf(
        booking.paymentStatus === "paid" ? "paid" : (booking.status as (typeof TRACKER_STEPS)[number])
    )
    TRACKER_STEPS.forEach((step, index) => {
        if (index <= currentIndex) reached.add(step)
    })

    return (
        <ol className="flex w-full items-start">
            {TRACKER_STEPS.map((step, index) => {
                const done = reached.has(step)
                const stamp = booking.statusHistory?.find((item) => item.status === step)
                return (
                    <li key={step} className="relative flex flex-1 flex-col items-center text-center">
                        {index > 0 ? (
                            <span
                                aria-hidden
                                className={cn(
                                    "absolute top-3 right-1/2 h-0.5 w-full",
                                    done ? "bg-primary" : "bg-border"
                                )}
                            />
                        ) : null}
                        <span
                            className={cn(
                                "relative z-10 flex size-6 items-center justify-center rounded-full border-2 text-[10px] font-bold",
                                done
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-muted-foreground"
                            )}
                        >
                            {done ? <Check aria-hidden className="size-3.5" /> : index + 1}
                        </span>
                        <span
                            className={cn(
                                "mt-1.5 text-[11px] leading-tight font-semibold",
                                done ? "text-foreground" : "text-muted-foreground"
                            )}
                        >
                            {STEP_LABELS[step]}
                        </span>
                        {stamp ? (
                            <span className="text-[10px] text-muted-foreground">
                                {formatDate(stamp.changedAt)}
                            </span>
                        ) : null}
                    </li>
                )
            })}
        </ol>
    )
}
