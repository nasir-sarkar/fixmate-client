export function ChartCard({
    title,
    subtitle,
    children,
}: {
    title: string
    subtitle: string
    children: React.ReactNode
}) {
    return (
        <section className="surface-card p-5 sm:p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">{title}</h2>
            <p className="mt-1 mb-5 text-sm text-muted-foreground">{subtitle}</p>
            {children}
        </section>
    )
}
