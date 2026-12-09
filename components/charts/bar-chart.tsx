import type { ChartPoint } from "@/lib/types/stats"

export function BarChart({
    data,
    prefix = "",
}: {
    data: ChartPoint[]
    prefix?: string
}) {
    const max = Math.max(...data.map((point) => point.value), 1)

    return (
        <div className="flex h-56 items-end gap-3 sm:gap-5" role="img" aria-label="Bar chart">
            {data.map((point) => (
                <div key={point.label} className="flex h-full min-w-0 flex-1 flex-col justify-end">
                    <span className="mb-1.5 text-center text-xs font-semibold text-foreground">
                        {prefix}
                        {Math.round(point.value).toLocaleString("en-US")}
                    </span>
                    <div
                        className="w-full rounded-t-sm bg-primary transition-all"
                        style={{ height: `${Math.max((point.value / max) * 78, 3)}%` }}
                    />
                    <span className="mt-2 truncate text-center text-xs text-muted-foreground">
                        {point.label}
                    </span>
                </div>
            ))}
        </div>
    )
}
