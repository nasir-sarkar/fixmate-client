import type { Metadata } from "next"

import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { ManageRequests } from "@/components/technician/manage-requests"
import { getTechnicianBookings } from "@/lib/api/bookings"

export const metadata: Metadata = { title: "Manage Requests" }

export default async function TechnicianRequestsPage() {
    const bookings = await getTechnicianBookings()

    return (
        <PageContainer>
            <PageHeader
                title="Manage Requests"
                subtitle="Accept jobs, move them forward and set the final amount when you finish."
            />
            <ManageRequests bookings={bookings} />
        </PageContainer>
    )
}
