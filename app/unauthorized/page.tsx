import type { Metadata } from "next"
import Link from "next/link"

import { BrandLogo } from "@/components/shared/brand-logo"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Forbidden" }

export default function UnauthorizedPage() {
    return (
        <div className="flex min-h-svh flex-col">
            <header className="container-page flex h-16 items-center">
                <BrandLogo />
            </header>
            <main className="container-page flex flex-1 flex-col justify-center py-12">
                <p className="font-heading text-[7rem] leading-none font-extrabold text-brand-accent sm:text-[11rem]">
                    403
                </p>
                <h1 className="mt-4 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
                    You do not have access to this page
                </h1>
                <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
                    Sign in with an account that has the right role, or head back to the home page.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Button size="lg" render={<Link href="/sign-in" />} nativeButton={false}>
                        Sign in
                    </Button>
                    <Button size="lg" variant="outline" render={<Link href="/" />} nativeButton={false}>
                        Go to the home page
                    </Button>
                </div>
            </main>
        </div>
    )
}
