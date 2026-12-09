import { Skeleton } from "@/components/ui/skeleton"

export default function PublicLoading() {
    return (
        <div className="container-page py-12" role="status" aria-label="Loading">
            <Skeleton className="h-10 w-72" />
            <Skeleton className="mt-4 h-5 w-full max-w-lg" />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="surface-card overflow-hidden">
                        <Skeleton className="aspect-[16/10] w-full rounded-none" />
                        <div className="flex flex-col gap-3 p-5">
                            <Skeleton className="h-5 w-4/5" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="mt-3 h-10 w-full" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
