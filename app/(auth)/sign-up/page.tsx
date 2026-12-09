import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { SignUpForm } from "@/components/auth/sign-up-form"
import { getSession } from "@/lib/core/server"
import { getDashboardPath } from "@/lib/routes"

export const metadata: Metadata = { title: "Sign Up" }

export default async function SignUpPage() {
    const session = await getSession()

    if (session) {
        redirect(getDashboardPath(session.user.role))
    }

    return <SignUpForm />
}
