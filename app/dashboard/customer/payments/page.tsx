import type { Metadata } from "next"
import Link from "next/link"
import { Receipt } from "lucide-react"

import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getMyPayments } from "@/lib/api/payments"
import { formatCurrency, formatDateTime } from "@/lib/formatters"

export const metadata: Metadata = { title: "Payment History" }

export default async function CustomerPaymentsPage() {
    const payments = await getMyPayments()

    return (
        <PageContainer>
            <PageHeader
                title="Payment History"
                subtitle="Every completed job you have paid for through Stripe."
            />

            {payments.length === 0 ? (
                <EmptyState
                    icon={Receipt}
                    title="No payments yet"
                    description="Payments appear here after you pay for a completed job."
                    action={
                        <Button render={<Link href="/dashboard/customer/bookings" />} nativeButton={false}>
                            Go to My Bookings
                        </Button>
                    }
                />
            ) : (
                <div className="surface-card overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead>Service</TableHead>
                                <TableHead>Technician</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Payment date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payments.map((payment) => (
                                <TableRow key={payment._id}>
                                    <TableCell className="font-medium">{payment.serviceTitle}</TableCell>
                                    <TableCell className="whitespace-nowrap">{payment.technicianName}</TableCell>
                                    <TableCell className="font-semibold whitespace-nowrap">
                                        {formatCurrency(payment.amount)}
                                    </TableCell>
                                    <TableCell>
                                        <code className="rounded bg-muted px-2 py-1 text-xs">{payment.transactionId}</code>
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">{formatDateTime(payment.paidAt)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </PageContainer>
    )
}
