import Image from "next/image"

export function ServiceThumb({
    image,
    title,
    subtitle,
}: {
    image: string
    title: string
    subtitle?: string
}) {
    return (
        <div className="flex min-w-48 items-center gap-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image src={image} alt={title} fill unoptimized sizes="48px" className="object-cover" />
            </div>
            <div className="min-w-0">
                <p className="line-clamp-2 text-sm font-semibold text-foreground">{title}</p>
                {subtitle ? <p className="truncate text-xs text-muted-foreground">{subtitle}</p> : null}
            </div>
        </div>
    )
}
