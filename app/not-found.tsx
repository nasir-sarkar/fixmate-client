import Link from "next/link"

import { BrandLogo } from "@/components/shared/brand-logo"
import { Button } from "@/components/ui/button"

export default function NotFound() {
    return (
        <div className="flex min-h-svh flex-col">
            <header className="container-page flex h-16 items-center">
                <BrandLogo />
            </header>
            <main className="container-page flex flex-1 flex-col justify-center py-12">
                <p className="font-heading text-[7rem] leading-none font-extrabold text-primary sm:text-[11rem]">
                    404
                </p>
                <h1 className="mt-4 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
                    This page needs a repair
                </h1>
                <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
                    The page you are looking for does not exist, was moved or is no longer available.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Button size="lg" render={<Link href="/" />} nativeButton={false}>
                        Go to the home page
                    </Button>
                    <Button size="lg" variant="outline" render={<Link href="/services" />} nativeButton={false}>
                        Browse services
                    </Button>
                </div>
            </main>
        </div>
    )
}
