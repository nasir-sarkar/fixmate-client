import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { SignInForm } from "@/components/auth/sign-in-form"
import { getSession } from "@/lib/core/server"
import { getDashboardPath, getSafeRedirect } from "@/lib/routes"

export const metadata: Metadata = { title: "Sign In" }

export default async function SignInPage({
    searchParams,
}: {
    searchParams: Promise<{ redirectTo?: string }>
}) {
    const { redirectTo } = await searchParams
    const target = getSafeRedirect(redirectTo)
    const session = await getSession()

    if (session) {
        redirect(target ?? getDashboardPath(session.user.role))
    }

    return <SignInForm redirectTo={target} />
}
