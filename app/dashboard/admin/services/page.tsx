import type { Metadata } from "next"

import { AdminServicesTable } from "@/components/admin/admin-services-table"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { getAdminServices } from "@/lib/api/admin"

export const metadata: Metadata = { title: "Service Approval" }

export default async function AdminServicesPage() {
    const services = await getAdminServices()

    return (
        <PageContainer>
            <PageHeader
                title="Service Approval"
                subtitle="Pending listings are shown first. Only approved services appear on public pages."
            />
            <AdminServicesTable services={services} />
        </PageContainer>
    )
}
