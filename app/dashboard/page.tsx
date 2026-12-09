import { redirect } from "next/navigation"

import { getSession } from "@/lib/core/server"
import { getDashboardPath } from "@/lib/routes"

export default async function DashboardIndexPage() {
    const session = await getSession()
    if (!session) {
        redirect("/sign-in")
    }
    redirect(getDashboardPath(session.user.role))
}
