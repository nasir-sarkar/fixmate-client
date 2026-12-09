import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "How It Works" }

const FLOW = [
    {
        title: "Find a service",
        text: "Browse approved repair services, then search, filter and sort by category, mode and price.",
    },
    {
        title: "Send a repair request",
        text: "Share your phone, address, preferred date and a short description of the problem.",
    },
    {
        title: "Technician fixes it",
        text: "The technician accepts, starts work and completes the job while you follow each status.",
    },
    {
        title: "Pay after completion",
        text: "A Pay Now button appears once the job is completed. Pay securely with Stripe.",
    },
]

const ROLES = [
    {
        title: "Customers",
        points: [
            "Browse and compare approved services",
            "Cancel a request while it is still requested",
            "Pay per job and view payment history",
        ],
    },
    {
        title: "Technicians",
        points: [
            "List services with photos and pricing",
            "Accept or reject incoming requests",
            "Update job status and set the final amount",
        ],
    },
    {
        title: "Admins",
        points: [
            "Approve or reject service listings",
            "Manage users and their roles",
            "Monitor every booking and transaction",
        ],
    },
]

export default function AboutPage() {
    return (
        <>
            <section className="border-b border-border">
                <div className="container-page grid gap-8 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:py-24">
                    <h1 className="font-heading text-4xl leading-[1.04] font-extrabold text-foreground sm:text-6xl">
                        Repairs with a clear status and a fair way to pay.
                    </h1>
                    <p className="max-w-md text-lg leading-8 text-muted-foreground">
                        Finding a trustworthy technician is hard, and many people pay before any work is done.
                        On FixMate every job has a trackable status and payment moves to the very end.
                    </p>
                </div>
            </section>

            <section className="container-page py-16 lg:py-24">
                <h2 className="section-title">How a job moves</h2>
                <ol className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {FLOW.map((step, index) => (
                        <li key={step.title} className="border-t-[3px] border-foreground pt-5">
                            <span className="font-heading text-sm font-bold text-primary">Step {index + 1}</span>
                            <h3 className="mt-2 font-heading text-xl font-bold text-foreground">{step.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="bg-secondary">
                <div className="container-page py-16 lg:py-24">
                    <h2 className="section-title">What each role can do</h2>
                    <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
                        {ROLES.map((role) => (
                            <div key={role.title} className="bg-card p-7">
                                <h3 className="font-heading text-xl font-bold text-foreground">{role.title}</h3>
                                <ul className="mt-5 flex flex-col gap-3">
                                    {role.points.map((point) => (
                                        <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground">
                                            <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="container-page py-16 lg:py-24">
                <div className="flex flex-col items-start justify-between gap-8 rounded-lg bg-brand-accent p-8 text-brand-accent-foreground sm:flex-row sm:items-center sm:p-12">
                    <h2 className="max-w-md font-heading text-3xl leading-tight font-extrabold">
                        Got something that needs fixing?
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <Button size="lg" render={<Link href="/services" />} nativeButton={false}>
                            Browse services
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-brand-accent-foreground/60 text-brand-accent-foreground hover:border-brand-accent-foreground hover:bg-transparent"
                            render={<Link href="/sign-up" />}
                            nativeButton={false}
                        >
                            Create an account
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}
