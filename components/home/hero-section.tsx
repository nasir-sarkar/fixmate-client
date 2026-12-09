import Link from "next/link"
import { Search } from "lucide-react"

import { HeroVisual } from "@/components/home/hero-visual"
import { Button } from "@/components/ui/button"

const QUICK_PICKS = [
    { label: "Phone screen", query: "screen" },
    { label: "AC cleaning", query: "AC" },
    { label: "Laptop SSD", query: "SSD" },
    { label: "TV backlight", query: "backlight" },
    { label: "Fridge", query: "fridge" },
]

export function HeroSection() {
    return (
        <section className="relative border-b border-border">
            <div aria-hidden className="ruled absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
            <div className="container-page relative grid gap-14 pt-14 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10 lg:pt-20 lg:pb-24">
                <div>
                    <h1 className="max-w-[16ch] font-heading text-[2.6rem] leading-[1.02] font-extrabold text-foreground sm:text-6xl lg:text-[4.4rem]">
                        Repairs you can follow from request to payment.
                    </h1>
                    <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
                        Book a verified technician for your phone, laptop, AC, fridge, TV or wiring. See each
                        step of the job, and pay only when it is done.
                    </p>

                    <form action="/services" className="mt-9 flex max-w-xl flex-col gap-2 sm:flex-row">
                        <div className="relative flex-1">
                            <Search
                                aria-hidden
                                className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
                            />
                            <input
                                type="search"
                                name="search"
                                aria-label="Search repair services"
                                placeholder="What needs fixing?"
                                className="h-12 w-full rounded-md border border-foreground/30 bg-card pr-3 pl-12 text-base text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-[3px] focus:ring-ring/20"
                            />
                        </div>
                        <Button type="submit" size="lg" variant="accent">
                            Find a technician
                        </Button>
                    </form>

                    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
                        <span className="text-muted-foreground">Often booked:</span>
                        {QUICK_PICKS.map((pick) => (
                            <Link
                                key={pick.label}
                                href={`/services?search=${encodeURIComponent(pick.query)}`}
                                className="rounded-full border border-border bg-card px-3 py-1 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                            >
                                {pick.label}
                            </Link>
                        ))}
                    </div>

                    <p className="mt-10 text-sm text-muted-foreground">
                        Do you repair things for a living?{" "}
                        <Link
                            href="/sign-up"
                            className="font-semibold text-foreground underline decoration-brand-accent decoration-2 underline-offset-4 hover:text-primary"
                        >
                            List your services on FixMate
                        </Link>
                    </p>
                </div>

                <HeroVisual />
            </div>
        </section>
    )
}
