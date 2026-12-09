import type { Metadata } from "next"

import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { AddServiceForm } from "@/components/technician/add-service-form"
import { requireRole } from "@/lib/core/server"

export const metadata: Metadata = { title: "Add a Service" }

export default async function AddServicePage() {
    const session = await requireRole("technician")

    return (
        <PageContainer>
            <PageHeader
                title="Add a Service"
                subtitle="New services stay pending until an admin approves them."
            />
            <AddServiceForm technician={{ name: session.user.name, email: session.user.email }} />
        </PageContainer>
    )
}
