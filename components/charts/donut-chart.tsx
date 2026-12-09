import type { ChartPoint } from "@/lib/types/stats"

const COLORS = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
]

export function DonutChart({ data, centerLabel }: { data: ChartPoint[]; centerLabel: string }) {
    const total = data.reduce((sum, point) => sum + point.value, 0)
    const radius = 56
    const circumference = 2 * Math.PI * radius

    const lengths = data.map((point) => (total === 0 ? 0 : (point.value / total) * circumference))
    const segments = data.map((point, index) => ({
        ...point,
        length: lengths[index],
        offset: lengths.slice(0, index).reduce((sum, length) => sum + length, 0),
        color: COLORS[index % COLORS.length],
    }))

    return (
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <div className="relative size-40 shrink-0">
                <svg viewBox="0 0 140 140" className="size-full -rotate-90" role="img" aria-label="Donut chart">
                    <circle
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke="var(--muted)"
                        strokeWidth="18"
                    />
                    {segments.map((segment) =>
                        segment.length > 0 ? (
                            <circle
                                key={segment.label}
                                cx="70"
                                cy="70"
                                r={radius}
                                fill="none"
                                stroke={segment.color}
                                strokeWidth="18"
                                strokeDasharray={`${segment.length} ${circumference - segment.length}`}
                                strokeDashoffset={-segment.offset}
                            />
                        ) : null
                    )}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-2xl font-bold text-foreground">{total}</span>
                    <span className="text-xs text-muted-foreground">{centerLabel}</span>
                </div>
            </div>
            <ul className="flex w-full flex-1 flex-col gap-2.5">
                {segments.map((segment) => (
                    <li key={segment.label} className="flex items-center justify-between gap-3 text-sm">
                        <span className="flex min-w-0 items-center gap-2.5 text-muted-foreground">
                            <span
                                aria-hidden
                                className="size-3 shrink-0 rounded-sm"
                                style={{ backgroundColor: segment.color }}
                            />
                            <span className="truncate">{segment.label}</span>
                        </span>
                        <span className="font-semibold text-foreground">{segment.value}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
