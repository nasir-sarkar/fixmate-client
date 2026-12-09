import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { CATEGORY_META } from "@/lib/constants/categories"

const STATS = [
    { value: "350+", label: "verified technicians" },
    { value: "12,400+", label: "jobs completed" },
    { value: "100%", label: "paid after service" },
]

const TRUST_POINTS = [
    {
        title: "Approved before they list",
        text: "Every technician is reviewed by our team before a service can appear on the marketplace.",
    },
    {
        title: "A status at every step",
        text: "From request to payment, each job shows exactly where it stands and when it changed.",
    },
    {
        title: "You set the final price together",
        text: "The technician confirms the amount when the work is done, and you pay securely with Stripe.",
    },
]

const TESTIMONIALS = [
    {
        name: "Nusrat Jahan",
        role: "Banani",
        text: "My TV backlight was fixed in a day and I could see every status update. I paid only after it was done.",
    },
    {
        name: "Arif Chowdhury",
        role: "Mohammadpur",
        text: "Booking an AC cleaning took two minutes. The technician arrived on the chosen date with no surprises.",
    },
]

export function CategoryIndex() {
    return (
        <section aria-labelledby="category-heading" className="border-b border-border bg-card">
            <div className="container-page py-14">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2 id="category-heading" className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                        What are you repairing?
                    </h2>
                    <Link href="/services" className="text-sm font-semibold text-primary hover:underline">
                        See every service
                    </Link>
                </div>

                <ul className="mt-8 grid grid-cols-2 border-t border-l border-border sm:grid-cols-4">
                    {CATEGORY_META.map((category) => (
                        <li key={category.name} className="border-r border-b border-border">
                            <Link
                                href={`/services?category=${encodeURIComponent(category.name)}`}
                                className="group flex h-full min-h-36 flex-col justify-between gap-6 p-5 transition-colors hover:bg-brand-deep hover:text-white"
                            >
                                <div className="flex items-start justify-between">
                                    <category.icon aria-hidden className="size-8 text-primary group-hover:text-brand-accent" strokeWidth={1.6} />
                                    <ArrowUpRight
                                        aria-hidden
                                        className="size-5 text-muted-foreground opacity-0 transition-opacity group-hover:text-white group-hover:opacity-100"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-heading text-base font-bold">{category.name}</h3>
                                    <p className="mt-0.5 text-sm text-muted-foreground group-hover:text-white/70">
                                        {category.blurb}
                                    </p>
                                </div>
                            </Link>
                        </li>
                    ))}
                    <li className="hidden border-r border-b border-border bg-brand-accent sm:block">
                        <Link
                            href="/services"
                            className="flex h-full min-h-36 flex-col justify-between p-5 text-brand-accent-foreground"
                        >
                            <ArrowUpRight aria-hidden className="size-8" strokeWidth={1.8} />
                            <span className="font-heading text-base font-bold">Browse all categories</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export function WhyUs() {
    return (
        <section className="container-page py-20 lg:py-24">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                    <h2 className="section-title max-w-[14ch]">Why people book through FixMate</h2>
                    <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-t border-border pt-8">
                        {STATS.map((stat) => (
                            <div key={stat.label}>
                                <dd className="font-heading text-4xl font-extrabold text-primary">{stat.value}</dd>
                                <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
                            </div>
                        ))}
                    </dl>
                    <ul className="mt-10 flex flex-col gap-6">
                        {TRUST_POINTS.map((point) => (
                            <li key={point.title} className="border-l-[3px] border-brand-accent pl-5">
                                <h3 className="font-heading text-lg font-bold text-foreground">{point.title}</h3>
                                <p className="mt-1 max-w-md text-base leading-7 text-muted-foreground">{point.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-6 lg:pt-14">
                    {TESTIMONIALS.map((item, index) => (
                        <figure
                            key={item.name}
                            className={
                                index === 0
                                    ? "rounded-lg bg-brand-deep p-8 text-white"
                                    : "rounded-lg border border-border bg-card p-8"
                            }
                        >
                            <blockquote className="font-heading text-xl leading-snug font-semibold">
                                &ldquo;{item.text}&rdquo;
                            </blockquote>
                            <figcaption
                                className={
                                    index === 0 ? "mt-6 text-sm text-white/70" : "mt-6 text-sm text-muted-foreground"
                                }
                            >
                                <span className="font-semibold">{item.name}</span>, {item.role}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}
