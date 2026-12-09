import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, XCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { verifyPayment } from "@/lib/api/payments"
import { requireRole } from "@/lib/core/server"
import { formatCurrency, formatDateTime } from "@/lib/formatters"

export const metadata: Metadata = { title: "Payment Successful" }

export default async function PaymentSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
    await requireRole("customer")
    const { session_id } = await searchParams

    const result = session_id ? await verifyPayment(session_id) : null
    const payment = result?.ok ? result.data?.payment : null

    if (!payment) {
        return (
            <div className="container-page flex min-h-[60vh] items-center justify-center py-16">
                <div className="surface-card w-full max-w-lg p-8">
                    <span className="flex size-14 items-center justify-center rounded-md bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-300">
                        <XCircle aria-hidden className="size-8" />
                    </span>
                    <h1 className="mt-5 font-heading text-2xl font-extrabold text-foreground">
                        We could not verify this payment
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {result?.message || "The payment session is missing or invalid."} If you were charged,
                        your booking will update shortly.
                    </p>
                    <Button
                        size="lg"
                        className="mt-6"
                        render={<Link href="/dashboard/customer/bookings" />}
                        nativeButton={false}
                    >
                        Back to My Bookings
                    </Button>
                </div>
            </div>
        )
    }

    const details = [
        { label: "Service", value: payment.serviceTitle },
        { label: "Technician", value: payment.technicianName },
        { label: "Amount paid", value: formatCurrency(payment.amount) },
        { label: "Transaction ID", value: payment.transactionId },
        { label: "Paid on", value: formatDateTime(payment.paidAt) },
    ]

    return (
        <div className="container-page flex min-h-[60vh] items-center justify-center py-16">
            <div className="surface-card w-full max-w-lg p-8">
                <span className="flex size-14 items-center justify-center rounded-md bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <CheckCircle2 aria-hidden className="size-8" />
                </span>
                <h1 className="mt-5 font-heading text-2xl font-extrabold text-foreground">Payment successful</h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Thank you! Your payment of {formatCurrency(payment.amount)} was received and the job is now
                    marked as paid.
                </p>
                <dl className="mt-6 divide-y divide-border rounded-md border border-border text-left">
                    {details.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-4 px-4 py-3">
                            <dt className="text-sm text-muted-foreground">{item.label}</dt>
                            <dd className="max-w-[60%] truncate text-sm font-semibold text-foreground" title={item.value}>
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>
                <Button
                    size="lg"
                    className="mt-6 w-full"
                    render={<Link href="/dashboard/customer/bookings" />}
                    nativeButton={false}
                >
                    Back to My Bookings
                </Button>
            </div>
        </div>
    )
}
