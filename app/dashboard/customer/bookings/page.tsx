import type { Metadata } from "next"

import { CustomerBookings } from "@/components/customer/customer-bookings"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { getMyBookings } from "@/lib/api/bookings"

export const metadata: Metadata = { title: "My Bookings" }

export default async function CustomerBookingsPage() {
    const bookings = await getMyBookings()

    return (
        <PageContainer>
            <PageHeader
                title="My Bookings"
                subtitle="Track every repair request, cancel while it is still requested and pay once a job is completed."
            />
            <CustomerBookings bookings={bookings} />
        </PageContainer>
    )
}
