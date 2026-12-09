"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CalendarX2, ChevronDown, CreditCard, Loader2, Search, XCircle } from "lucide-react"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { BookingTracker } from "@/components/shared/booking-tracker"
import { ServiceThumb } from "@/components/shared/service-thumb"
import { PaymentBadge, StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { cancelBooking } from "@/lib/api/bookings"
import { createCheckoutSession } from "@/lib/api/payments"
import { formatCurrency, formatDate } from "@/lib/formatters"
import type { BookingRow } from "@/lib/types/booking"

export function CustomerBookings({ bookings }: { bookings: BookingRow[] }) {
    const router = useRouter()
    const [cancelTarget, setCancelTarget] = React.useState<BookingRow | null>(null)
    const [cancelling, setCancelling] = React.useState(false)
    const [payingId, setPayingId] = React.useState<string | null>(null)
    const [expandedId, setExpandedId] = React.useState<string | null>(null)

    if (bookings.length === 0) {
        return (
            <EmptyState
                icon={CalendarX2}
                title="No bookings yet"
                description="Once you send a repair request it will show up here with live status updates."
                action={
                    <Button render={<Link href="/services" />} nativeButton={false}>
                        <Search aria-hidden />
                        Browse Services
                    </Button>
                }
            />
        )
    }

    const handleCancel = async () => {
        if (!cancelTarget) return
        setCancelling(true)
        const result = await cancelBooking(cancelTarget._id)
        setCancelling(false)

        if (!result.ok) {
            toast.add({ title: "Could not cancel", description: result.message, type: "error" })
            return
        }
        toast.add({ title: "Booking cancelled", type: "success" })
        setCancelTarget(null)
        router.refresh()
    }

    const handlePay = async (bookingId: string) => {
        setPayingId(bookingId)
        const result = await createCheckoutSession(bookingId)
        if (!result.ok || !result.data?.url) {
            setPayingId(null)
            toast.add({ title: "Payment could not start", description: result.message, type: "error" })
            return
        }
        window.location.assign(result.data.url)
    }

    const renderAction = (booking: BookingRow) => {
        if (booking.status === "requested") {
            return (
                <Button variant="destructive" size="sm" onClick={() => setCancelTarget(booking)}>
                    <XCircle aria-hidden />
                    Cancel
                </Button>
            )
        }
        if (booking.status === "completed" && booking.paymentStatus === "unpaid") {
            return (
                <Button size="sm" variant="accent" disabled={payingId === booking._id} onClick={() => handlePay(booking._id)}>
                    {payingId === booking._id ? (
                        <Loader2 aria-hidden className="animate-spin" />
                    ) : (
                        <CreditCard aria-hidden />
                    )}
                    Pay Now
                </Button>
            )
        }
        if (booking.paymentStatus === "paid") {
            return <PaymentBadge status="paid" />
        }
        return <span className="text-xs text-muted-foreground">No action</span>
    }

    return (
        <>
            <div className="surface-card hidden overflow-hidden md:block">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead>Service</TableHead>
                            <TableHead>Technician</TableHead>
                            <TableHead>Preferred date</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Payment</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {bookings.map((booking) => (
                            <React.Fragment key={booking._id}>
                                <TableRow>
                                    <TableCell>
                                        <ServiceThumb
                                            image={booking.serviceImage}
                                            title={booking.serviceTitle}
                                            subtitle={booking.category}
                                        />
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">{booking.technicianName}</TableCell>
                                    <TableCell className="whitespace-nowrap">{formatDate(booking.preferredDate)}</TableCell>
                                    <TableCell className="whitespace-nowrap font-semibold">
                                        {booking.status === "completed"
                                            ? formatCurrency(booking.finalAmount)
                                            : formatCurrency(booking.basePrice)}
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge status={booking.status} />
                                    </TableCell>
                                    <TableCell>
                                        <PaymentBadge status={booking.paymentStatus} />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-2">
                                            {renderAction(booking)}
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                aria-label="Show job timeline"
                                                aria-expanded={expandedId === booking._id}
                                                onClick={() =>
                                                    setExpandedId(expandedId === booking._id ? null : booking._id)
                                                }
                                            >
                                                <ChevronDown
                                                    aria-hidden
                                                    className={expandedId === booking._id ? "rotate-180" : ""}
                                                />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                                {expandedId === booking._id ? (
                                    <TableRow className="bg-muted/30 hover:bg-muted/30">
                                        <TableCell colSpan={7} className="px-8 py-5">
                                            <BookingTracker booking={booking} />
                                        </TableCell>
                                    </TableRow>
                                ) : null}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <div className="grid gap-4 md:hidden">
                {bookings.map((booking) => (
                    <article key={booking._id} className="surface-card flex flex-col gap-4 p-4">
                        <ServiceThumb
                            image={booking.serviceImage}
                            title={booking.serviceTitle}
                            subtitle={booking.category}
                        />
                        <dl className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <dt className="text-xs text-muted-foreground">Technician</dt>
                                <dd className="font-medium">{booking.technicianName}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-muted-foreground">Preferred date</dt>
                                <dd className="font-medium">{formatDate(booking.preferredDate)}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-muted-foreground">
                                    {booking.status === "completed" ? "Final amount" : "Base price"}
                                </dt>
                                <dd className="font-semibold">
                                    {formatCurrency(booking.status === "completed" ? booking.finalAmount : booking.basePrice)}
                                </dd>
                            </div>
                            <div className="flex flex-wrap items-start gap-2">
                                <StatusBadge status={booking.status} />
                                <PaymentBadge status={booking.paymentStatus} />
                            </div>
                        </dl>
                        <BookingTracker booking={booking} />
                        <div className="flex justify-end">{renderAction(booking)}</div>
                    </article>
                ))}
            </div>

            <ConfirmDialog
                open={cancelTarget !== null}
                onOpenChange={(open) => {
                    if (!open) setCancelTarget(null)
                }}
                title="Cancel this booking?"
                description={`Your request for "${cancelTarget?.serviceTitle ?? ""}" will be cancelled and cannot be reopened.`}
                confirmLabel="Yes, cancel it"
                loading={cancelling}
                onConfirm={handleCancel}
            />
        </>
    )
}
