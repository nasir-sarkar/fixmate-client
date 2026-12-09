"use client"

import Link from "next/link"

import { BrandLogo } from "@/components/shared/brand-logo"
import { Button } from "@/components/ui/button"

export default function ErrorPage({
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <div className="flex min-h-svh flex-col">
            <header className="container-page flex h-16 items-center">
                <BrandLogo />
            </header>
            <main className="container-page flex flex-1 flex-col justify-center py-12">
                <h1 className="max-w-xl font-heading text-4xl leading-[1.05] font-extrabold text-foreground sm:text-6xl">
                    Something broke on our side.
                </h1>
                <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
                    The page could not load. Try again, and if it keeps happening, go back to the home page.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Button size="lg" onClick={reset}>
                        Try again
                    </Button>
                    <Button size="lg" variant="outline" render={<Link href="/" />} nativeButton={false}>
                        Go to the home page
                    </Button>
                </div>
            </main>
        </div>
    )
}
