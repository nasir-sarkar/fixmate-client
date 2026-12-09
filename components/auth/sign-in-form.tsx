"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, Lock, Mail } from "lucide-react"

import { AuthField } from "@/components/auth/auth-field"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { signIn } from "@/lib/auth-client"
import { getDashboardPath } from "@/lib/routes"
import { isValidEmail } from "@/lib/validators"

export function SignInForm({ redirectTo }: { redirectTo: string | null }) {
    const router = useRouter()
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({})
    const [submitting, setSubmitting] = React.useState(false)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const nextErrors: { email?: string; password?: string } = {}
        if (!email.trim()) nextErrors.email = "Email is required"
        else if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address"
        if (!password) nextErrors.password = "Password is required"
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        setSubmitting(true)
        const { data, error } = await signIn.email({
            email: email.trim(),
            password,
            rememberMe: true,
        })
        setSubmitting(false)

        if (error || !data) {
            toast.add({
                title: "Sign in failed",
                description: error?.message || "Invalid email or password",
                type: "error",
            })
            return
        }

        toast.add({ title: "Welcome back!", description: "You are now signed in.", type: "success" })
        router.push(redirectTo ?? getDashboardPath((data.user as { role?: string }).role))
        router.refresh()
    }

    return (
        <div className="w-full">
            <h1 className="font-heading text-3xl font-extrabold text-foreground">Welcome back</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Sign in to track your repair jobs or manage your services.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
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
                    placeholder="Your password"
                    autoComplete="current-password"
                    error={errors.password}
                />
                <Button type="submit" size="lg" disabled={submitting} className="mt-1 w-full">
                    {submitting ? <Loader2 aria-hidden className="animate-spin" /> : null}
                    {submitting ? "Signing in..." : "Sign In"}
                </Button>
            </form>

            <p className="mt-8 text-sm text-muted-foreground">
                New to FixMate?{" "}
                <Link href="/sign-up" className="font-semibold text-primary hover:underline">
                    Create an account
                </Link>
            </p>
        </div>
    )
}
