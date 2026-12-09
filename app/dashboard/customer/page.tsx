import type { Metadata } from "next"
import Link from "next/link"
import { CalendarCheck, CheckCircle2, Hammer, Search, Wallet } from "lucide-react"

import { ChartCard } from "@/components/charts/chart-card"
import { DonutChart } from "@/components/charts/donut-chart"
import { StatusBreakdown } from "@/components/charts/status-breakdown"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { StatsCard } from "@/components/shared/stats-card"
import { Button } from "@/components/ui/button"
import { getCustomerStats } from "@/lib/api/stats"
import { requireRole } from "@/lib/core/server"
import { formatCurrency } from "@/lib/formatters"

export const metadata: Metadata = { title: "Customer Dashboard" }

export default async function CustomerOverviewPage() {
    const session = await requireRole("customer")
    const stats = await getCustomerStats()

    const outcome = [
        { label: "Completed", value: stats.byStatus.completed },
        { label: "Active", value: stats.activeJobs },
        { label: "Rejected", value: stats.byStatus.rejected },
        { label: "Cancelled", value: stats.byStatus.cancelled },
    ]

    return (
        <PageContainer>
            <PageHeader
                title={`Welcome back, ${session.user.name.split(" ")[0]}`}
                subtitle="A quick look at your repair requests and spending."
                action={
                    <Button variant="accent" render={<Link href="/services" />} nativeButton={false}>
                        <Search aria-hidden />
                        Find a Service
                    </Button>
                }
            />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatsCard label="Total Requests" value={stats.totalRequests} icon={CalendarCheck} hint="All repair requests" />
                <StatsCard
                    label="Active Jobs"
                    value={stats.activeJobs}
                    icon={Hammer}
                    hint="Requested, accepted or in progress"
                />
                <StatsCard
                    label="Completed Jobs"
                    value={stats.completedJobs}
                    icon={CheckCircle2}
                    hint="Finished by technicians"
                />
                <StatsCard
                    label="Total Spent"
                    value={formatCurrency(stats.totalSpent)}
                    icon={Wallet}
                    hint="Paid through Stripe"
                />
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <ChartCard title="Requests by status" subtitle="Where each of your jobs currently stands">
                    <StatusBreakdown counts={stats.byStatus} />
                </ChartCard>
                <ChartCard title="Job outcomes" subtitle="Share of completed, active and closed requests">
                    <DonutChart data={outcome} centerLabel="requests" />
                </ChartCard>
            </div>
        </PageContainer>
    )
}
