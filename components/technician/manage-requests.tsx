"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Check, ClipboardX, Loader2, Play, Flag, X } from "lucide-react"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ServiceThumb } from "@/components/shared/service-thumb"
import { PaymentBadge, StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { NativeSelect } from "@/components/ui/native-select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { updateBookingStatus } from "@/lib/api/bookings"
import { formatCurrency, formatDate } from "@/lib/formatters"
import type { BookingRow } from "@/lib/types/booking"

const FILTERS = [
    { value: "all", label: "All" },
    { value: "requested", label: "Requested" },
    { value: "accepted", label: "Accepted" },
    { value: "in-progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
]

export function ManageRequests({ bookings }: { bookings: BookingRow[] }) {
    const router = useRouter()
    const [filter, setFilter] = React.useState("all")
    const [busyId, setBusyId] = React.useState<string | null>(null)
    const [rejectTarget, setRejectTarget] = React.useState<BookingRow | null>(null)
    const [completeTarget, setCompleteTarget] = React.useState<BookingRow | null>(null)
    const [finalAmount, setFinalAmount] = React.useState("")
    const [amountError, setAmountError] = React.useState("")

    const visible = filter === "all" ? bookings : bookings.filter((booking) => booking.status === filter)

    const changeStatus = async (booking: BookingRow, status: string, amount?: number) => {
        setBusyId(booking._id)
        const result = await updateBookingStatus(booking._id, { status, finalAmount: amount })
        setBusyId(null)

        if (!result.ok) {
            toast.add({ title: "Status not updated", description: result.message, type: "error" })
            return false
        }
        toast.add({ title: `Job marked as ${status.replace("-", " ")}`, type: "success" })
        router.refresh()
        return true
    }

    const openComplete = (booking: BookingRow) => {
        setCompleteTarget(booking)
        setFinalAmount(String(booking.basePrice))
        setAmountError("")
    }

    const handleComplete = async () => {
        if (!completeTarget) return
        const amount = Number(finalAmount)
        if (!finalAmount || !Number.isFinite(amount) || amount <= 0) {
            setAmountError("Enter an amount greater than 0")
            return
        }
        const done = await changeStatus(completeTarget, "completed", amount)
        if (done) setCompleteTarget(null)
    }

    const handleReject = async () => {
        if (!rejectTarget) return
        const done = await changeStatus(rejectTarget, "rejected")
        if (done) setRejectTarget(null)
    }

    const renderActions = (booking: BookingRow) => {
        const busy = busyId === booking._id
        if (booking.status === "requested") {
            return (
                <div className="flex items-center gap-2">
                    <Button size="sm" disabled={busy} onClick={() => changeStatus(booking, "accepted")}>
                        {busy ? <Loader2 aria-hidden className="animate-spin" /> : <Check aria-hidden />}
                        Accept
                    </Button>
                    <Button size="sm" variant="destructive" disabled={busy} onClick={() => setRejectTarget(booking)}>
                        <X aria-hidden />
                        Reject
                    </Button>
                </div>
            )
        }
        if (booking.status === "accepted") {
            return (
                <Button size="sm" disabled={busy} onClick={() => changeStatus(booking, "in-progress")}>
                    {busy ? <Loader2 aria-hidden className="animate-spin" /> : <Play aria-hidden />}
                    Start Work
                </Button>
            )
        }
        if (booking.status === "in-progress") {
            return (
                <Button size="sm" variant="accent" disabled={busy} onClick={() => openComplete(booking)}>
                    <Flag aria-hidden />
                    Mark Completed
                </Button>
            )
        }
        if (booking.status === "completed") {
            return <PaymentBadge status={booking.paymentStatus} />
        }
        return <span className="text-xs text-muted-foreground">No action</span>
    }

    return (
        <>
            <div className="mb-5 max-w-xs">
                <label htmlFor="status-filter" className="field-label">
                    Filter by status
                </label>
                <NativeSelect id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
                    {FILTERS.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </NativeSelect>
            </div>

            {visible.length === 0 ? (
                <EmptyState
                    icon={ClipboardX}
                    title="No requests found"
                    description={
                        filter === "all"
                            ? "When customers request one of your services, the jobs will appear here."
                            : "No jobs match this status right now. Try another filter."
                    }
                    action={
                        filter === "all" ? undefined : (
                            <Button variant="outline" onClick={() => setFilter("all")}>
                                Show all requests
                            </Button>
                        )
                    }
                />
            ) : (
                <>
                    <div className="surface-card hidden overflow-hidden lg:block">
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead>Service</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Address</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Problem</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {visible.map((booking) => (
                                    <TableRow key={booking._id}>
                                        <TableCell>
                                            <ServiceThumb image={booking.serviceImage} title={booking.serviceTitle} />
                                        </TableCell>
                                        <TableCell>
                                            <p className="font-medium whitespace-nowrap">{booking.customerName}</p>
                                            <p className="text-xs text-muted-foreground">{booking.customerPhone}</p>
                                        </TableCell>
                                        <TableCell className="max-w-48 text-muted-foreground">{booking.address}</TableCell>
                                        <TableCell className="whitespace-nowrap">{formatDate(booking.preferredDate)}</TableCell>
                                        <TableCell className="max-w-64 text-muted-foreground">
                                            <p className="line-clamp-2" title={booking.problemDescription}>
                                                {booking.problemDescription}
                                            </p>
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge status={booking.status} />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end">{renderActions(booking)}</div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="grid gap-4 lg:hidden">
                        {visible.map((booking) => (
                            <article key={booking._id} className="surface-card flex flex-col gap-4 p-4">
                                <div className="flex items-start justify-between gap-3">
                                    <ServiceThumb image={booking.serviceImage} title={booking.serviceTitle} />
                                    <StatusBadge status={booking.status} />
                                </div>
                                <dl className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <dt className="text-xs text-muted-foreground">Customer</dt>
                                        <dd className="font-medium">{booking.customerName}</dd>
                                        <dd className="text-xs text-muted-foreground">{booking.customerPhone}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-muted-foreground">Preferred date</dt>
                                        <dd className="font-medium">{formatDate(booking.preferredDate)}</dd>
                                    </div>
                                    <div className="col-span-2">
                                        <dt className="text-xs text-muted-foreground">Address</dt>
                                        <dd>{booking.address}</dd>
                                    </div>
                                    <div className="col-span-2">
                                        <dt className="text-xs text-muted-foreground">Problem</dt>
                                        <dd>{booking.problemDescription}</dd>
                                    </div>
                                </dl>
                                <div className="flex justify-end">{renderActions(booking)}</div>
                            </article>
                        ))}
                    </div>
                </>
            )}

            <ConfirmDialog
                open={rejectTarget !== null}
                onOpenChange={(open) => {
                    if (!open) setRejectTarget(null)
                }}
                title="Reject this request?"
                description={`The request from ${rejectTarget?.customerName ?? "the customer"} will be rejected and cannot be changed afterwards.`}
                confirmLabel="Reject request"
                loading={busyId !== null}
                onConfirm={handleReject}
            />

            <Dialog
                open={completeTarget !== null}
                onOpenChange={(open) => {
                    if (!open) setCompleteTarget(null)
                }}
            >
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Mark job as completed</DialogTitle>
                        <DialogDescription>
                            Set the final amount. The customer will see a Pay Now button for this price.
                        </DialogDescription>
                    </DialogHeader>
                    <div>
                        <label htmlFor="final-amount" className="field-label">
                            Final amount (USD)
                        </label>
                        <input
                            id="final-amount"
                            type="number"
                            min="0"
                            step="0.01"
                            value={finalAmount}
                            onChange={(event) => {
                                setFinalAmount(event.target.value)
                                setAmountError("")
                            }}
                            aria-invalid={amountError ? true : undefined}
                            className="field-input"
                        />
                        {amountError ? <p className="field-error">{amountError}</p> : null}
                        {completeTarget ? (
                            <p className="mt-2 text-xs text-muted-foreground">
                                Base price was {formatCurrency(completeTarget.basePrice)}.
                            </p>
                        ) : null}
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setCompleteTarget(null)}>
                            Cancel
                        </Button>
                        <Button disabled={busyId !== null} onClick={handleComplete}>
                            {busyId !== null ? <Loader2 aria-hidden className="animate-spin" /> : null}
                            Complete Job
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
