"use client"

import * as React from "react"
import { Eye, EyeOff, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function AuthField({
    id,
    label,
    icon: Icon,
    type = "text",
    value,
    onChange,
    placeholder,
    autoComplete,
    error,
}: {
    id: string
    label: string
    icon: LucideIcon
    type?: "text" | "email" | "password"
    value: string
    onChange: (value: string) => void
    placeholder: string
    autoComplete?: string
    error?: string
}) {
    const [visible, setVisible] = React.useState(false)
    const isPassword = type === "password"

    return (
        <div>
            <label htmlFor={id} className="field-label">
                {label}
            </label>
            <div className="relative">
                <Icon
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground/80"
                />
                <input
                    id={id}
                    name={id}
                    type={isPassword && visible ? "text" : type}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={error ? true : undefined}
                    className={cn("field-input pl-11", isPassword && "pr-11")}
                />
                {isPassword ? (
                    <button
                        type="button"
                        onClick={() => setVisible((current) => !current)}
                        aria-label={visible ? "Hide password" : "Show password"}
                        className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {visible ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
                    </button>
                ) : null}
            </div>
            {error ? <p className="field-error">{error}</p> : null}
        </div>
    )
}
