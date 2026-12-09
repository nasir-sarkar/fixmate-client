import { BrandLogo } from "@/components/shared/brand-logo"

const STAGES = [
    "Send a request",
    "Technician accepts",
    "Work in progress",
    "Job completed",
    "You pay",
]

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid min-h-svh lg:grid-cols-[0.9fr_1.1fr]">
            <aside className="hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
                <BrandLogo tone="light" />
                <div className="max-w-md">
                    <h2 className="font-heading text-4xl leading-[1.1] font-extrabold">
                        You will always know where your repair stands.
                    </h2>
                    <ol className="mt-10 border-t border-white/25">
                        {STAGES.map((stage, index) => (
                            <li
                                key={stage}
                                className="flex items-center gap-4 border-b border-white/25 py-3.5 text-[0.95rem]"
                            >
                                <span className="flex size-6 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-brand-accent-foreground">
                                    {index + 1}
                                </span>
                                {stage}
                            </li>
                        ))}
                    </ol>
                </div>
                <p className="text-sm text-white/70">
                    &copy; {new Date().getFullYear()} FixMate. All rights reserved.
                </p>
            </aside>

            <div className="flex flex-col px-5 py-8 sm:px-10">
                <div className="lg:hidden">
                    <BrandLogo />
                </div>
                <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
                    {children}
                </main>
            </div>
        </div>
    )
}
