import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
    return (
        <div className="w-full px-4 pb-10 sm:px-6 lg:px-8" role="status" aria-label="Loading">
            <Skeleton className="h-9 w-64" />
            <Skeleton className="mt-3 h-4 w-96 max-w-full" />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-32 rounded-lg" />
                ))}
            </div>
            <Skeleton className="mt-8 h-80 rounded-lg" />
        </div>
    )
}
