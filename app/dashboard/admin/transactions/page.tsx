import type { Metadata } from "next"
import { Receipt, Wallet } from "lucide-react"

import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatsCard } from "@/components/shared/stats-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getAdminPayments } from "@/lib/api/admin"
import { formatCurrency, formatDateTime } from "@/lib/formatters"

export const metadata: Metadata = { title: "Transactions" }

export default async function AdminTransactionsPage() {
    const { payments, totalRevenue } = await getAdminPayments()

    return (
        <PageContainer>
            <PageHeader title="Transactions" subtitle="Every Stripe payment received for completed jobs." />

            <div className="mb-6 max-w-sm">
                <StatsCard
                    label="Total Revenue"
                    value={formatCurrency(totalRevenue)}
                    icon={Wallet}
                    hint={`${payments.length} payments`}
                />
            </div>

            {payments.length === 0 ? (
                <EmptyState
                    icon={Receipt}
                    title="No transactions yet"
                    description="Payments will be listed here as customers pay for completed jobs."
                />
            ) : (
                <div className="surface-card overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead>Customer</TableHead>
                                <TableHead>Technician</TableHead>
                                <TableHead>Service</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Payment date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payments.map((payment) => (
                                <TableRow key={payment._id}>
                                    <TableCell>
                                        <p className="font-medium whitespace-nowrap">{payment.customerName}</p>
                                        <p className="text-xs text-muted-foreground">{payment.customerEmail}</p>
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">{payment.technicianName}</TableCell>
                                    <TableCell className="font-medium">{payment.serviceTitle}</TableCell>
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
