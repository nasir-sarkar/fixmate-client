import Link from "next/link"

import { cn } from "@/lib/utils"

/** Hex-nut mark: a nut is the one part every repair bench has. */
function NutMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden className={className}>
            <path d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25z" fill="currentColor" />
            <circle cx="16" cy="16" r="5.2" fill="var(--nut-hole, #fff)" />
        </svg>
    )
}

export function BrandLogo({
    tone = "default",
    className,
}: {
    tone?: "default" | "light"
    className?: string
}) {
    return (
        <Link
            href="/"
            aria-label="FixMate home"
            className={cn("flex shrink-0 items-center gap-2", className)}
        >
            <NutMark
                className={cn(
                    "size-8",
                    tone === "light"
                        ? "text-brand-accent [--nut-hole:var(--brand-deep)]"
                        : "text-primary [--nut-hole:var(--background)]"
                )}
            />
            <span
                className={cn(
                    "font-heading text-[1.4rem] leading-none font-extrabold",
                    tone === "light" ? "text-white" : "text-foreground"
                )}
            >
                fixmate
            </span>
        </Link>
    )
}
