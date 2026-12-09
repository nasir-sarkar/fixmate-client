import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function Pagination({
    page,
    totalPages,
    params,
}: {
    page: number
    totalPages: number
    params: Record<string, string>
}) {
    if (totalPages <= 1) return null

    const buildHref = (target: number) => {
        const query = new URLSearchParams(params)
        if (target > 1) query.set("page", String(target))
        else query.delete("page")
        const text = query.toString()
        return text ? `/services?${text}` : "/services"
    }

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1)
    const itemClass =
        "flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-semibold transition-colors"

    return (
        <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {page > 1 ? (
                <Link
                    href={buildHref(page - 1)}
                    className={cn(itemClass, "gap-1 border-border bg-card hover:border-foreground")}
                >
                    <ChevronLeft aria-hidden className="size-4" />
                    Previous
                </Link>
            ) : (
                <span className={cn(itemClass, "gap-1 border-border bg-card opacity-50")}>
                    <ChevronLeft aria-hidden className="size-4" />
                    Previous
                </span>
            )}
            {pages.map((item) => (
                <Link
                    key={item}
                    href={buildHref(item)}
                    aria-current={item === page ? "page" : undefined}
                    className={cn(
                        itemClass,
                        item === page
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-card hover:border-foreground"
                    )}
                >
                    {item}
                </Link>
            ))}
            {page < totalPages ? (
                <Link
                    href={buildHref(page + 1)}
                    className={cn(itemClass, "gap-1 border-border bg-card hover:border-foreground")}
                >
                    Next
                    <ChevronRight aria-hidden className="size-4" />
                </Link>
            ) : (
                <span className={cn(itemClass, "gap-1 border-border bg-card opacity-50")}>
                    Next
                    <ChevronRight aria-hidden className="size-4" />
                </span>
            )}
        </nav>
    )
}
