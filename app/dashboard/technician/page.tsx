import type { Metadata } from "next"
import Link from "next/link"
import { BadgeCheck, ClipboardList, PackagePlus, Wallet, Wrench } from "lucide-react"

import { BarChart } from "@/components/charts/bar-chart"
import { ChartCard } from "@/components/charts/chart-card"
import { DonutChart } from "@/components/charts/donut-chart"
import { StatusBreakdown } from "@/components/charts/status-breakdown"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { StatsCard } from "@/components/shared/stats-card"
import { Button } from "@/components/ui/button"
import { getTechnicianStats } from "@/lib/api/stats"
import { requireRole } from "@/lib/core/server"
import { formatCurrency } from "@/lib/formatters"

export const metadata: Metadata = { title: "Technician Dashboard" }

export default async function TechnicianOverviewPage() {
    const session = await requireRole("technician")
    const stats = await getTechnicianStats()

    const jobData = [
        { label: "Requested", value: stats.byStatus.requested },
        { label: "Accepted", value: stats.byStatus.accepted },
        { label: "In Progress", value: stats.byStatus["in-progress"] },
        { label: "Completed", value: stats.byStatus.completed },
    ]

    return (
        <PageContainer>
            <PageHeader
                title={`Hello, ${session.user.name.split(" ")[0]}`}
                subtitle="Your services, incoming requests and earnings at a glance."
                action={
                    <Button
                        variant="accent"
                        render={<Link href="/dashboard/technician/add-service" />}
                        nativeButton={false}
                    >
                        <PackagePlus aria-hidden />
                        Add a Service
                    </Button>
                }
            />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatsCard label="Total Services" value={stats.totalServices} icon={Wrench} hint="Everything you have listed" />
                <StatsCard
                    label="Approved Services"
                    value={stats.approvedServices}
                    icon={BadgeCheck}
                    hint="Visible to customers"
                />
                <StatsCard
                    label="Pending Requests"
                    value={stats.pendingRequests}
                    icon={ClipboardList}
                    hint="Waiting for your reply"
                />
                <StatsCard
                    label="Total Earnings"
                    value={formatCurrency(stats.totalEarnings)}
                    icon={Wallet}
                    hint="From paid jobs"
                />
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <ChartCard title="Jobs by status" subtitle="Your full job pipeline">
                    <StatusBreakdown counts={stats.byStatus} />
                </ChartCard>
                <ChartCard title="Active pipeline" subtitle="Requested to completed jobs">
                    <BarChart data={jobData} />
                </ChartCard>
            </div>
            <div className="mt-6">
                <ChartCard title="Services by category" subtitle="How your listings are spread">
                    {stats.byCategory.length > 0 ? (
                        <DonutChart data={stats.byCategory} centerLabel="services" />
                    ) : (
                        <p className="text-sm text-muted-foreground">Add a service to see this chart.</p>
                    )}
                </ChartCard>
            </div>
        </PageContainer>
    )
}
