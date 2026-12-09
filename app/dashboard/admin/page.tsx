import type { Metadata } from "next"
import { ShieldCheck, Users, Wallet, Wrench } from "lucide-react"

import { BarChart } from "@/components/charts/bar-chart"
import { ChartCard } from "@/components/charts/chart-card"
import { DonutChart } from "@/components/charts/donut-chart"
import { StatusBreakdown } from "@/components/charts/status-breakdown"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { StatsCard } from "@/components/shared/stats-card"
import { getAdminStats } from "@/lib/api/stats"
import { formatCurrency } from "@/lib/formatters"

export const metadata: Metadata = { title: "Admin Dashboard" }

export default async function AdminOverviewPage() {
    const stats = await getAdminStats()

    return (
        <PageContainer>
            <PageHeader
                title="Admin Overview"
                subtitle="Platform health, moderation queue and revenue."
            />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatsCard label="Total Users" value={stats.totalUsers} icon={Users} hint="Across all roles" />
                <StatsCard
                    label="Total Technicians"
                    value={stats.totalTechnicians}
                    icon={Wrench}
                    hint="Registered repair experts"
                />
                <StatsCard
                    label="Pending Services"
                    value={stats.pendingServices}
                    icon={ShieldCheck}
                    hint="Waiting for approval"
                />
                <StatsCard
                    label="Total Revenue"
                    value={formatCurrency(stats.totalRevenue)}
                    icon={Wallet}
                    hint="Collected through Stripe"
                />
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <ChartCard title="Revenue by month" subtitle="Payments received over the last six months">
                    <BarChart data={stats.revenueByMonth} prefix="$" />
                </ChartCard>
                <ChartCard title="Users by role" subtitle="Who is on the platform">
                    <DonutChart data={stats.usersByRole} centerLabel="users" />
                </ChartCard>
            </div>
            <div className="mt-6">
                <ChartCard title="Bookings by status" subtitle="Every repair job on FixMate">
                    <StatusBreakdown counts={stats.byStatus} />
                </ChartCard>
            </div>
        </PageContainer>
    )
}
