import type { Metadata } from "next"

import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { MyServicesTable } from "@/components/technician/my-services-table"
import { getMyServices } from "@/lib/api/services"
import { requireRole } from "@/lib/core/server"

export const metadata: Metadata = { title: "My Services" }

export default async function MyServicesPage() {
    const session = await requireRole("technician")
    const services = await getMyServices()

    return (
        <PageContainer>
            <PageHeader
                title="My Services"
                subtitle="Edit, hide or delete the services you offer."
            />
            <MyServicesTable
                services={services}
                technician={{ name: session.user.name, email: session.user.email }}
            />
        </PageContainer>
    )
}
