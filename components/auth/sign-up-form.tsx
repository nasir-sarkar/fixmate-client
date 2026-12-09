"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, Lock, Mail, ShieldCheck, User, UserRound, Wrench } from "lucide-react"

import { AuthField } from "@/components/auth/auth-field"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { signUp } from "@/lib/auth-client"
import { getDashboardPath } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { getPasswordError, isValidEmail } from "@/lib/validators"

type SignUpRole = "customer" | "technician"

type FieldErrors = { name?: string; email?: string; password?: string }

const ROLE_OPTIONS: {
    value: SignUpRole
    label: string
    description: string
    icon: React.ComponentType<{ className?: string }>
}[] = [
    {
        value: "customer",
        label: "Customer",
        description: "Book repairs and pay after the job is done",
        icon: UserRound,
    },
    {
        value: "technician",
        label: "Technician",
        description: "List repair services and manage incoming jobs",
        icon: Wrench,
    },
]

export function SignUpForm() {
    const router = useRouter()
    const [name, setName] = React.useState("")
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [role, setRole] = React.useState<SignUpRole>("customer")
    const [errors, setErrors] = React.useState<FieldErrors>({})
    const [submitting, setSubmitting] = React.useState(false)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const nextErrors: FieldErrors = {}
        if (name.trim().length < 2) nextErrors.name = "Full name must be at least 2 characters"
        if (!email.trim()) nextErrors.email = "Email is required"
        else if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address"
        const passwordError = getPasswordError(password)
        if (passwordError) nextErrors.password = passwordError
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        setSubmitting(true)
        const { error } = await signUp.email({
            name: name.trim(),
            email: email.trim(),
            password,
            role,
        })
        setSubmitting(false)

        if (error) {
            toast.add({
                title: "Sign up failed",
                description: error.message || "Something went wrong. Please try again.",
                type: "error",
            })
            return
        }

        toast.add({
            title: "Account created",
            description: "Welcome to FixMate!",
            type: "success",
        })
        router.push(getDashboardPath(role))
        router.refresh()
    }

    return (
        <div className="w-full">
            <h1 className="font-heading text-3xl font-extrabold text-foreground">
                Create your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Join FixMate in a minute and get your first repair moving.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
                <fieldset>
                    <legend className="field-label">I want to join as</legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup">
                        {ROLE_OPTIONS.map((option) => {
                            const selected = role === option.value
                            return (
                                <label
                                    key={option.value}
                                    className={cn(
                                        "relative flex cursor-pointer flex-col gap-1.5 rounded-md border-2 p-4 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/40",
                                        selected
                                            ? "border-primary bg-brand-soft"
                                            : "border-border bg-card hover:border-foreground/50"
                                    )}
                                >
                                    <input
                                        type="radio"
                                        name="role"
                                        value={option.value}
                                        checked={selected}
                                        onChange={() => setRole(option.value)}
                                        className="sr-only"
                                    />
                                    <span
                                        className={cn(
                                            "flex size-6 items-center justify-center",
                                            selected ? "text-primary" : "text-muted-foreground"
                                        )}
                                    >
                                        <option.icon className="size-5" />
                                    </span>
                                    <span className="text-sm font-semibold text-foreground">{option.label}</span>
                                    <span className="text-xs leading-5 text-muted-foreground">
                                        {option.description}
                                    </span>
                                </label>
                            )
                        })}
                    </div>
                </fieldset>

                <AuthField
                    id="name"
                    label="Full name"
                    icon={User}
                    value={name}
                    onChange={setName}
                    placeholder="Your full name"
                    autoComplete="name"
                    error={errors.name}
                />
                <AuthField
                    id="email"
                    label="Email address"
                    icon={Mail}
                    type="email"
                    value={email}
                    onChange={setEmail}
                    placeholder="you@example.com"
                    autoComplete="email"
                    error={errors.email}
                />
                <AuthField
                    id="password"
                    label="Password"
                    icon={Lock}
                    type="password"
                    value={password}
                    onChange={setPassword}
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    error={errors.password}
                />
                <p className="-mt-2 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                    <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    Use 6 or more characters with at least one uppercase and one lowercase letter.
                </p>

                <Button type="submit" size="lg" disabled={submitting} className="w-full">
                    {submitting ? <Loader2 aria-hidden className="animate-spin" /> : null}
                    {submitting ? "Creating account..." : "Sign Up"}
                </Button>
            </form>

            <p className="mt-8 text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/sign-in" className="font-semibold text-primary hover:underline">
                    Sign in
                </Link>
            </p>
        </div>
    )
}
