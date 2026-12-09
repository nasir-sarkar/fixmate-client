import { Laptop, Refrigerator, Smartphone, Snowflake, Tv, Zap, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Device = {
    label: string
    icon: LucideIcon
    x: number
    y: number
    tone: string
}

const DEVICES: Device[] = [
    { label: "Phone", icon: Smartphone, x: 50, y: 14, tone: "text-primary" },
    { label: "Laptop", icon: Laptop, x: 81.2, y: 32, tone: "text-chart-4" },
    { label: "AC", icon: Snowflake, x: 81.2, y: 68, tone: "text-primary" },
    { label: "Fridge", icon: Refrigerator, x: 50, y: 86, tone: "text-chart-3" },
    { label: "TV", icon: Tv, x: 18.8, y: 68, tone: "text-chart-4" },
    { label: "Wiring", icon: Zap, x: 18.8, y: 32, tone: "text-chart-2" },
]

const RING_POINTS = DEVICES.map((device) => `${device.x},${device.y}`).join(" ")

export function HeroVisual() {
    return (
        <div className="ticket-enter mx-auto w-full max-w-md lg:ml-auto lg:mt-5">
            <div
                role="img"
                aria-label="Phone, laptop, AC, fridge, TV and wiring repairs, all handled by FixMate technicians"
                className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-brand-deep shadow-[0_32px_64px_-24px_rgba(19,21,58,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
                <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
                    <defs>
                        <pattern id="hero-grid" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
                            <path d="M12.5 0H0V12.5" fill="none" stroke="white" strokeOpacity="0.07" strokeWidth="0.3" />
                        </pattern>
                        <radialGradient id="hero-glow" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stopColor="var(--brand-accent)" stopOpacity="0.22" />
                            <stop offset="0.45" stopColor="var(--brand-accent)" stopOpacity="0.05" />
                            <stop offset="1" stopColor="var(--brand-accent)" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="hero-vignette" cx="50" cy="50" r="72" gradientUnits="userSpaceOnUse">
                            <stop offset="0.6" stopColor="black" stopOpacity="0" />
                            <stop offset="1" stopColor="black" stopOpacity="0.35" />
                        </radialGradient>
                        <linearGradient id="hero-hex" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0" stopColor="#ffd34d" />
                            <stop offset="1" stopColor="var(--brand-accent)" />
                        </linearGradient>
                        <filter id="hero-hex-shadow" x="-40%" y="-40%" width="180%" height="180%">
                            <feDropShadow dx="0" dy="1.2" stdDeviation="1.6" floodColor="#000000" floodOpacity="0.35" />
                        </filter>
                    </defs>
                    <rect width="100" height="100" fill="url(#hero-grid)" />
                    <rect width="100" height="100" fill="url(#hero-glow)" />
                    <circle cx="50" cy="50" r="22" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="0.3" />
                    <circle cx="50" cy="50" r="36" fill="none" stroke="white" strokeOpacity="0.07" strokeWidth="0.3" />
                    <polygon
                        points={RING_POINTS}
                        fill="white"
                        fillOpacity="0.025"
                        stroke="white"
                        strokeOpacity="0.32"
                        strokeWidth="0.4"
                        strokeDasharray="1.6 1.6"
                    />
                    {DEVICES.map((device) => (
                        <line
                            key={device.label}
                            x1="50"
                            y1="50"
                            x2={device.x}
                            y2={device.y}
                            stroke="white"
                            strokeOpacity="0.24"
                            strokeWidth="0.4"
                        />
                    ))}
                    {DEVICES.map((device) => (
                        <circle
                            key={`${device.label}-node`}
                            cx={device.x}
                            cy={device.y}
                            r="1.1"
                            fill="var(--brand-deep)"
                            stroke="var(--brand-accent)"
                            strokeWidth="0.5"
                        />
                    ))}
                    <polygon
                        points="50,36 62.1,43 62.1,57 50,64 37.9,57 37.9,43"
                        fill="none"
                        stroke="var(--brand-accent)"
                        strokeOpacity="0.4"
                        strokeWidth="0.4"
                    />
                    <g transform="translate(35 35) scale(0.9375)" filter="url(#hero-hex-shadow)">
                        <path d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25z" fill="url(#hero-hex)" />
                        <path
                            d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25z"
                            fill="none"
                            stroke="white"
                            strokeOpacity="0.45"
                            strokeWidth="0.5"
                        />
                        <polyline
                            points="10.5 16.5 14.5 20.5 21.5 12"
                            fill="none"
                            stroke="var(--brand-deep)"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </g>
                    <rect width="100" height="100" fill="url(#hero-vignette)" />
                </svg>

                {DEVICES.map((device) => (
                    <div
                        key={device.label}
                        aria-hidden
                        style={{ left: `${device.x}%`, top: `${device.y}%` }}
                        className="absolute flex size-[19%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-[6%] rounded-xl border border-white/30 bg-card shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.6)]"
                    >
                        <span
                            className={cn(
                                "flex size-[46%] items-center justify-center rounded-lg bg-current/10 ring-1 ring-current/15",
                                device.tone
                            )}
                        >
                            <device.icon className="size-[58%]" strokeWidth={2} />
                        </span>
                        <span className="text-[0.62rem] leading-none font-semibold text-muted-foreground sm:text-[0.7rem]">
                            {device.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}