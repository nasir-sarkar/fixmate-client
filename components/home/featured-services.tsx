import Link from "next/link"
import { Wrench } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { ServiceCard } from "@/components/shared/service-card"
import { getServices } from "@/lib/api/services"

export async function FeaturedServices() {
    const { services } = await getServices({ sort: "newest", limit: 6 })

    return (
        <section className="container-page py-20 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="section-title">Newly listed services</h2>
                    <p className="section-subtitle">
                        Approved by our team and ready to take your job this week.
                    </p>
                </div>
                <Link
                    href="/services"
                    className="text-sm font-semibold text-foreground underline decoration-brand-accent decoration-2 underline-offset-4 hover:text-primary"
                >
                    View all services
                </Link>
            </div>

            <div className="mt-10">
                {services.length === 0 ? (
                    <EmptyState
                        icon={Wrench}
                        title="No services listed yet"
                        description="Approved services will appear here as soon as technicians publish them."
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <ServiceCard key={service._id} service={service} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
