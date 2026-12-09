"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { Loader2, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NativeSelect } from "@/components/ui/native-select"
import { SERVICE_CATEGORIES, SERVICE_MODES, SORT_OPTIONS } from "@/lib/types/service"

type Filters = {
    search: string
    category: string
    serviceMode: string
    sort: string
}

export function ServiceFilters({ initial }: { initial: Filters }) {
    const router = useRouter()
    const pathname = usePathname()
    const [filters, setFilters] = React.useState<Filters>(initial)
    const [isPending, startTransition] = React.useTransition()
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

    const apply = (next: Filters) => {
        const params = new URLSearchParams()
        if (next.search.trim()) params.set("search", next.search.trim())
        if (next.category) params.set("category", next.category)
        if (next.serviceMode) params.set("serviceMode", next.serviceMode)
        if (next.sort && next.sort !== "newest") params.set("sort", next.sort)
        const query = params.toString()
        startTransition(() => {
            router.replace(query ? `${pathname}?${query}` : pathname)
        })
    }

    const update = (field: keyof Filters, value: string) => {
        const next = { ...filters, [field]: value }
        setFilters(next)
        if (field === "search") {
            if (timer.current) clearTimeout(timer.current)
            timer.current = setTimeout(() => apply(next), 450)
            return
        }
        apply(next)
    }

    const clearAll = () => {
        const cleared = { search: "", category: "", serviceMode: "", sort: "newest" }
        setFilters(cleared)
        apply(cleared)
    }

    const hasFilters = Boolean(filters.search || filters.category || filters.serviceMode || filters.sort !== "newest")

    return (
        <div className="rounded-lg bg-secondary p-4 sm:p-5">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">
                <div>
                    <label htmlFor="service-search" className="field-label">
                        Search
                    </label>
                    <div className="relative">
                        <Search
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
                        />
                        <input
                            id="service-search"
                            type="search"
                            value={filters.search}
                            onChange={(event) => update("search", event.target.value)}
                            placeholder="Try &quot;AC cleaning&quot; or &quot;iPhone&quot;"
                            className="field-input pl-11"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="service-category" className="field-label">
                        Category
                    </label>
                    <NativeSelect
                        id="service-category"
                        value={filters.category}
                        onChange={(event) => update("category", event.target.value)}
                    >
                        <option value="">All categories</option>
                        {SERVICE_CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </NativeSelect>
                </div>
                <div>
                    <label htmlFor="service-mode" className="field-label">
                        Service mode
                    </label>
                    <NativeSelect
                        id="service-mode"
                        value={filters.serviceMode}
                        onChange={(event) => update("serviceMode", event.target.value)}
                    >
                        <option value="">Any mode</option>
                        {SERVICE_MODES.map((mode) => (
                            <option key={mode} value={mode}>
                                {mode}
                            </option>
                        ))}
                    </NativeSelect>
                </div>
                <div>
                    <label htmlFor="service-sort" className="field-label">
                        Sort by
                    </label>
                    <NativeSelect
                        id="service-sort"
                        value={filters.sort}
                        onChange={(event) => update("sort", event.target.value)}
                    >
                        {SORT_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </NativeSelect>
                </div>
            </div>
            <div className="mt-4 flex h-8 items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    {isPending ? (
                        <>
                            <Loader2 aria-hidden className="size-4 animate-spin text-primary" />
                            Updating results...
                        </>
                    ) : null}
                </span>
                {hasFilters ? (
                    <Button type="button" variant="ghost" size="sm" onClick={clearAll}>
                        <X aria-hidden />
                        Clear filters
                    </Button>
                ) : null}
            </div>
        </div>
    )
}
