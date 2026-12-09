const STEPS = [
    {
        title: "Find a service",
        text: "Browse approved repair services and compare price, area and technician.",
    },
    {
        title: "Send a request",
        text: "Share your problem, address and preferred date in one short form.",
    },
    {
        title: "The technician fixes it",
        text: "Follow the job from accepted to in progress to completed.",
    },
    {
        title: "Pay when it is done",
        text: "Pay securely with Stripe once the technician marks the job complete.",
    },
]

export function HowItWorks() {
    return (
        <section className="bg-brand-deep text-white">
            <div className="container-page grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h2 className="font-heading text-3xl leading-[1.08] font-extrabold sm:text-[2.6rem]">
                        Four steps from broken to working
                    </h2>
                    <p className="mt-4 max-w-sm text-base leading-7 text-white/70">
                        No phone tag and no payment up front. Every step is visible to you and the technician.
                    </p>
                </div>
                <ol className="border-t border-white/15">
                    {STEPS.map((step, index) => (
                        <li
                            key={step.title}
                            className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-white/15 py-7 sm:grid-cols-[5rem_1fr]"
                        >
                            <span className="font-heading text-4xl leading-none font-extrabold text-brand-accent sm:text-5xl">
                                {index + 1}
                            </span>
                            <div>
                                <h3 className="font-heading text-xl font-bold">{step.title}</h3>
                                <p className="mt-1.5 max-w-md text-base leading-7 text-white/70">{step.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
