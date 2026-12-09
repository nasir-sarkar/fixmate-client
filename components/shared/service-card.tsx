import Image from "next/image"
import Link from "next/link"
import { MapPin, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/formatters"
import type { ServiceRow } from "@/lib/types/service"

export function ServiceCard({ service }: { service: ServiceRow }) {
    return (
        <article className="group relative flex h-full flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-muted">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-0 left-0 rounded-tr-md border-t border-r border-white/30 bg-foreground px-3 py-1.5 text-xs font-bold text-background">
                    {service.category}
                </span>
            </div>
            <div className="flex flex-1 flex-col pt-4">
                <h3 className="line-clamp-2 min-h-12 font-heading text-lg leading-6 font-bold text-foreground">
                    <Link
                        href={`/services/${service._id}`}
                        className="after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        {service.title}
                    </Link>
                </h3>
                <ul className="mt-2 mb-4 flex flex-col gap-1 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                        <UserRound aria-hidden className="size-4 shrink-0" />
                        <span className="truncate">{service.technicianName}</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <MapPin aria-hidden className="size-4 shrink-0" />
                        <span className="truncate">{service.serviceArea}</span>
                    </li>
                </ul>
                <div className="mt-auto flex items-baseline justify-between gap-3 border-t-2 border-dashed border-border pt-4">
                    <span className="text-sm text-muted-foreground">{service.serviceMode}</span>
                    <p className="text-sm text-muted-foreground">
                        from{" "}
                        <span className="font-heading text-xl font-extrabold text-foreground">
                            {formatCurrency(service.basePrice)}
                        </span>
                    </p>
                </div>
                <Button
                    variant="outline"
                    className="relative z-10 mt-4 w-full"
                    render={<Link href={`/services/${service._id}`} />}
                    nativeButton={false}
                >
                    View Details
                </Button>
            </div>
        </article>
    )
}