import type { Metadata } from "next"
import Link from "next/link"
import { Ban } from "lucide-react"

import { Button } from "@/components/ui/button"
import { requireRole } from "@/lib/core/server"

export const metadata: Metadata = { title: "Payment Cancelled" }

export default async function PaymentCancelPage() {
    await requireRole("customer")

    return (
        <div className="container-page flex min-h-[60vh] items-center justify-center py-16">
            <div className="surface-card w-full max-w-lg p-8">
                <span className="flex size-14 items-center justify-center rounded-md bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
                    <Ban aria-hidden className="size-8" />
                </span>
                <h1 className="mt-5 font-heading text-2xl font-extrabold text-foreground">Payment cancelled</h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    No money was taken and nothing changed on your booking. You can try again whenever you are
                    ready.
                </p>
                <Button
                    size="lg"
                    className="mt-6"
                    render={<Link href="/dashboard/customer/bookings" />}
                    nativeButton={false}
                >
                    Try Again
                </Button>
            </div>
        </div>
    )
}
