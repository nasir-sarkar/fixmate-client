import type { LucideIcon } from "lucide-react"

/** `tone` is accepted for backwards compatibility; the layout no longer uses colour tiles. */
export function StatsCard({
    label,
    value,
    hint,
    icon: Icon,
}: {
    label: string
    value: string | number
    hint?: string
    icon: LucideIcon
    tone?: string
}) {
    return (
        <div className="surface-card relative overflow-hidden p-5 pt-6">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-muted-foreground">{label}</p>
                <Icon aria-hidden className="size-5 text-muted-foreground" strokeWidth={1.8} />
            </div>
            <p className="mt-3 font-heading text-4xl leading-none font-extrabold text-foreground">{value}</p>
            {hint ? <p className="mt-2.5 text-xs text-muted-foreground">{hint}</p> : null}
        </div>
    )
}
