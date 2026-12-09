import type { Metadata } from "next"
import Link from "next/link"
import { SearchX } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { ServiceCard } from "@/components/shared/service-card"
import { Pagination } from "@/components/services/pagination"
import { ServiceFilters } from "@/components/services/service-filters"
import { Button } from "@/components/ui/button"
import { getServices } from "@/lib/api/services"

export const metadata: Metadata = { title: "Browse Services" }

type SearchParams = {
    search?: string
    category?: string
    serviceMode?: string
    sort?: string
    page?: string
}

export default async function ServicesPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>
}) {
    const query = await searchParams
    const page = Math.max(parseInt(query.page ?? "1", 10) || 1, 1)

    const { services, total, totalPages } = await getServices({
        search: query.search,
        category: query.category,
        serviceMode: query.serviceMode,
        sort: query.sort,
        page,
        limit: 8,
    })

    const activeParams: Record<string, string> = {}
    if (query.search) activeParams.search = query.search
    if (query.category) activeParams.category = query.category
    if (query.serviceMode) activeParams.serviceMode = query.serviceMode
    if (query.sort) activeParams.sort = query.sort

    return (
        <>
            <section className="border-b border-border">
                <div className="container-page py-12 lg:py-16">
                    <h1 className="section-title max-w-[18ch]">Find the right repair service</h1>
                    <p className="section-subtitle">
                        Search, filter and compare approved services from verified technicians.
                    </p>
                </div>
            </section>

            <div className="container-page py-10">
                <ServiceFilters
                    key={`${query.category ?? ""}|${query.serviceMode ?? ""}|${query.sort ?? ""}`}
                    initial={{
                        search: query.search ?? "",
                        category: query.category ?? "",
                        serviceMode: query.serviceMode ?? "",
                        sort: query.sort ?? "newest",
                    }}
                />

                <p className="mt-10 mb-6 text-sm text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{services.length}</span> of{" "}
                    <span className="font-semibold text-foreground">{total}</span> services
                </p>

                {services.length === 0 ? (
                    <EmptyState
                        icon={SearchX}
                        title="No services match your search"
                        description="Try a different keyword, change the category or clear the filters to see every available service."
                        action={
                            <Button render={<Link href="/services" />} nativeButton={false}>
                                Clear all filters
                            </Button>
                        }
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {services.map((service) => (
                            <ServiceCard key={service._id} service={service} />
                        ))}
                    </div>
                )}

                <Pagination page={page} totalPages={totalPages} params={activeParams} />
            </div>
        </>
    )
}
