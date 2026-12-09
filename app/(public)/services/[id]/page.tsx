import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, MapPin, Timer, Wrench } from "lucide-react"

import { RequestRepair } from "@/components/services/request-repair"
import { UserAvatar } from "@/components/shared/user-avatar"
import { getServiceById } from "@/lib/api/services"
import { getSession } from "@/lib/core/server"
import { formatCurrency } from "@/lib/formatters"

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>
}): Promise<Metadata> {
    const { id } = await params
    const service = await getServiceById(id)
    return { title: service ? service.title : "Service not found" }
}

export default async function ServiceDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const service = await getServiceById(id)

    if (!service) notFound()

    const session = await getSession()
    const viewer = session
        ? {
              role: session.user.role as string,
              name: session.user.name,
              email: session.user.email,
          }
        : null

    const facts = [
        { icon: Clock, label: "Estimated duration", value: service.estimatedDuration },
        { icon: Wrench, label: "Service mode", value: service.serviceMode },
        { icon: MapPin, label: "Service area", value: service.serviceArea },
    ]

    return (
        <div className="container-page py-8 lg:py-12">
            <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
                <ArrowLeft aria-hidden className="size-4" />
                All services
            </Link>

            <header className="mt-6 max-w-3xl">
                <p className="inline-block rounded bg-brand-accent px-2.5 py-1 text-xs font-bold text-brand-accent-foreground">
                    {service.category}
                </p>
                <h1 className="mt-4 font-heading text-3xl leading-[1.08] font-extrabold text-foreground sm:text-5xl">
                    {service.title}
                </h1>
            </header>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
                <div className="flex flex-col gap-10">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-muted">
                        <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            priority
                            unoptimized
                            sizes="(min-width: 1024px) 60vw, 100vw"
                            className="object-cover"
                        />
                    </div>

                    <section>
                        <h2 className="font-heading text-xl font-bold text-foreground">What is included</h2>
                        <p className="mt-3 max-w-2xl text-base leading-8 text-muted-foreground">
                            {service.description}
                        </p>
                    </section>

                    <section className="border-t border-border pt-8">
                        <h2 className="font-heading text-xl font-bold text-foreground">Your technician</h2>
                        <div className="mt-5 flex items-start gap-4">
                            <UserAvatar
                                src={service.technician?.image}
                                name={service.technicianName}
                                className="size-16"
                            />
                            <div className="min-w-0">
                                <p className="text-base font-bold text-foreground">{service.technicianName}</p>
                                {service.technician?.area ? (
                                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                                        <MapPin aria-hidden className="size-4" />
                                        {service.technician.area}
                                    </p>
                                ) : null}
                                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                                    {service.technician?.bio || "This technician has not added a bio yet."}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <div className="overflow-hidden rounded-lg border border-foreground/80 bg-card">
                        <div className="bg-brand-deep px-6 py-5 text-white">
                            <p className="text-sm text-white/65">Starting price</p>
                            <p className="mt-1 font-heading text-4xl font-extrabold">
                                {formatCurrency(service.basePrice)}
                            </p>
                        </div>
                        <div className="p-6">
                            <p className="text-sm leading-6 text-muted-foreground">
                                The technician confirms the final amount when the job is completed.
                            </p>

                            <dl className="my-6 flex flex-col gap-4 border-t-2 border-dashed border-border pt-6">
                                {facts.map((fact) => (
                                    <div key={fact.label} className="flex items-start gap-3">
                                        <fact.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                                        <div>
                                            <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                                            <dd className="text-sm font-semibold text-foreground">{fact.value}</dd>
                                        </div>
                                    </div>
                                ))}
                            </dl>

                            <RequestRepair
                                serviceId={service._id}
                                serviceTitle={service.title}
                                viewer={viewer}
                            />
                            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                                <Timer aria-hidden className="size-4" />
                                Pay only after the job is completed
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}
