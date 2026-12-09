"use client"

import * as React from "react"
import { CalendarX2 } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { ServiceThumb } from "@/components/shared/service-thumb"
import { PaymentBadge, StatusBadge } from "@/components/shared/status-badge"
import { NativeSelect } from "@/components/ui/native-select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatCurrency, formatDate } from "@/lib/formatters"
import { BOOKING_STATUS_META, BOOKING_STATUSES, type BookingRow } from "@/lib/types/booking"

export function AdminBookingsTable({ bookings }: { bookings: BookingRow[] }) {
    const [filter, setFilter] = React.useState("all")
    const visible = filter === "all" ? bookings : bookings.filter((booking) => booking.status === filter)

    return (
        <>
            <div className="mb-5 max-w-xs">
                <label htmlFor="booking-filter" className="field-label">
                    Filter by status
                </label>
                <NativeSelect id="booking-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
                    <option value="all">All statuses</option>
                    {BOOKING_STATUSES.map((status) => (
                        <option key={status} value={status}>
                            {BOOKING_STATUS_META[status].label}
                        </option>
                    ))}
                </NativeSelect>
            </div>

            {visible.length === 0 ? (
                <EmptyState
                    icon={CalendarX2}
                    title="No bookings found"
                    description="No repair jobs match this status yet."
                />
            ) : (
                <div className="surface-card overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead>Service</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Technician</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead>Amount</TableHead>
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
                                        <p className="text-xs text-muted-foreground">{booking.customerEmail}</p>
                                    </TableCell>
                                    <TableCell>
                                        <p className="font-medium whitespace-nowrap">{booking.technicianName}</p>
                                        <p className="text-xs text-muted-foreground">{booking.technicianEmail}</p>
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">{formatDate(booking.preferredDate)}</TableCell>
                                    <TableCell>
                                        <StatusBadge status={booking.status} />
                                    </TableCell>
                                    <TableCell>
                                        <PaymentBadge status={booking.paymentStatus} />
                                    </TableCell>
                                    <TableCell className="font-semibold whitespace-nowrap">
                                        {formatCurrency(booking.status === "completed" ? booking.finalAmount : booking.basePrice)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </>
    )
}
