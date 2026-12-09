import Image from "next/image"

import { cn } from "@/lib/utils"

const getInitials = (name?: string | null) =>
    (name ?? "")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("") || "U"

export function UserAvatar({
    src,
    name,
    className,
}: {
    src?: string | null
    name?: string | null
    className?: string
}) {
    if (src) {
        return (
            <Image
                src={src}
                alt={name ? `${name}'s avatar` : "Profile picture"}
                width={96}
                height={96}
                unoptimized
                className={cn("size-9 shrink-0 rounded-full object-cover", className)}
            />
        )
    }

    return (
        <span
            aria-label={name ? `${name}'s avatar` : "Profile picture"}
            className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/12 text-sm font-semibold text-primary",
                className
            )}
        >
            {getInitials(name)}
        </span>
    )
}
