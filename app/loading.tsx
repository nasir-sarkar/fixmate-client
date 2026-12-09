import { Loader2 } from "lucide-react"

export default function RootLoading() {
    return (
        <div className="flex min-h-svh items-center justify-center" role="status" aria-label="Loading">
            <Loader2 aria-hidden className="size-10 animate-spin text-primary" />
        </div>
    )
}
