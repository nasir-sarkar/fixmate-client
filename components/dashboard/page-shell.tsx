import { cn } from "@/lib/utils"

export function PageContainer({
    children,
    className,
}: {
    children: React.ReactNode
    className?: string
}) {
    return <div className={cn("w-full px-4 pb-12 sm:px-6 lg:px-8", className)}>{children}</div>
}

export function PageHeader({
    title,
    subtitle,
    action,
}: {
    title: string
    subtitle: string
    action?: React.ReactNode
}) {
    return (
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
            <div className="flex flex-col gap-1.5">
                <h1 className="page-title">{title}</h1>
                <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
            {action}
        </header>
    )
}
