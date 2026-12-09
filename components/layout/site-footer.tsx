import Link from "next/link"

import { BrandLogo } from "@/components/shared/brand-logo"
import {
    FacebookIcon,
    InstagramIcon,
    LinkedinIcon,
    XLogoIcon,
} from "@/components/shared/social-icons"

const QUICK_LINKS = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "How it works", href: "/about" },
    { label: "Sign in", href: "/sign-in" },
]

const POPULAR_CATEGORIES = ["Smartphone", "Laptop & PC", "AC", "Washing Machine"]

const SOCIAL_LINKS = [
    { label: "X", href: "https://x.com", icon: XLogoIcon },
    { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
    { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
    { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
]

const linkClass = "text-white/70 transition-colors hover:text-brand-accent"

export function SiteFooter() {
    return (
        <footer className="bg-brand-deep text-white">
            <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                <div className="flex flex-col gap-5">
                    <BrandLogo tone="light" />
                    <p className="max-w-xs text-[0.95rem] leading-7 text-white/70">
                        Verified technicians, a clear status on every job, and payment only after the work is
                        done.
                    </p>
                </div>

                <nav aria-label="Footer">
                    <h3 className="font-heading text-base font-bold">Explore</h3>
                    <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                        {QUICK_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className={linkClass}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h3 className="font-heading text-base font-bold">Popular repairs</h3>
                    <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                        {POPULAR_CATEGORIES.map((category) => (
                            <li key={category}>
                                <Link
                                    href={`/services?category=${encodeURIComponent(category)}`}
                                    className={linkClass}
                                >
                                    {category}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="font-heading text-base font-bold">Reach us</h3>
                    <address className="mt-4 flex flex-col gap-2.5 text-sm not-italic text-white/70">
                        <a href="mailto:support@fixmate.com" className={linkClass}>
                            support@fixmate.com
                        </a>
                        <a href="tel:+8801700000001" className={linkClass}>
                            +880 1700 000 001
                        </a>
                        <span>Level 5, Gulshan Avenue, Dhaka 1212</span>
                    </address>
                </div>
            </div>
            <div className="border-t border-white/12">
                <div className="container-page flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-white/60">
                    <p>&copy; {new Date().getFullYear()} FixMate. All rights reserved.</p>
                    <ul className="flex items-center gap-4">
                        {SOCIAL_LINKS.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="text-white/70 transition-colors hover:text-brand-accent"
                                >
                                    <social.icon className="size-5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    )
}
