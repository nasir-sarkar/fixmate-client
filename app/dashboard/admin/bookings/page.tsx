import type { Metadata } from "next"

import { AdminBookingsTable } from "@/components/admin/admin-bookings-table"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { getAdminBookings } from "@/lib/api/admin"

export const metadata: Metadata = { title: "All Bookings" }

export default async function AdminBookingsPage() {
    const bookings = await getAdminBookings()

    return (
        <PageContainer>
            <PageHeader title="All Bookings" subtitle="A read-only view of every repair job on the platform." />
            <AdminBookingsTable bookings={bookings} />
        </PageContainer>
    )
}
