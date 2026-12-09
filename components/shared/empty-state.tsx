import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function EmptyState({
    icon: Icon,
    title,
    description,
    action,
    className,
}: {
    icon: LucideIcon
    title: string
    description: string
    action?: React.ReactNode
    className?: string
}) {
    return (
        <div
            className={cn(
                "flex flex-col items-start justify-center rounded-lg border-2 border-dashed border-border bg-card px-8 py-12 sm:px-12",
                className
            )}
        >
            <Icon aria-hidden className="size-9 text-primary" strokeWidth={1.5} />
            <h3 className="mt-5 font-heading text-xl font-bold text-foreground">{title}</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
            {action ? <div className="mt-6">{action}</div> : null}
        </div>
    )
}
