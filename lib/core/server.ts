import { cache } from "react"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getDashboardPath } from "@/lib/routes"
import type { UserRole } from "@/lib/types/user"

// Retries once so a slow MongoDB connection on a serverless cold start does not crash the page.
const withRetry = async <T>(task: () => Promise<T>): Promise<T> => {
    try {
        return await task()
    } catch {
        await new Promise((resolve) => setTimeout(resolve, 300))
        return task()
    }
}

// cache() makes layout and page share one session lookup per request.
export const getSession = cache(async () => {
    const requestHeaders = await headers()
    return withRetry(() => auth.api.getSession({ headers: requestHeaders }))
})

export const getToken = cache(async () => {
    const session = await getSession()
    if (!session) {
        redirect("/sign-in")
    }
    const requestHeaders = await headers()
    const { token } = await withRetry(() => auth.api.getToken({ headers: requestHeaders }))
    return token
})

export const authFetch = async (api: string) => {
    const token = await getToken();
    const res = await fetch(api, {
        cache: "no-store",
        headers: {
            authorization: `Bearer ${token}`
        }
    })
    if (res.status === 401 || res.status === 403) {
        redirect("/unauthorized");
    }
    return res;
}

export const protectedMutation = async (api: string, method: string, data?: unknown) => {
    const token = await getToken();
    const res = await fetch(api, {
        method: method,
        cache: "no-store",
        headers: {
            'content-type': 'application/json',
            authorization: `Bearer ${token}`
        },
        body: data ? JSON.stringify(data) : null
    })
    if (res.status === 401 || res.status === 403) {
        redirect("/unauthorized");
    }
    return res;
}

export const requireRole = async (role: UserRole) => {
    const session = await getSession();
    if (!session) {
        redirect("/sign-in");
    }
    if (session.user.role !== role) {
        redirect(getDashboardPath(session.user.role));
    }
    return session;
}

export type ActionResult<T = unknown> = {
    ok: boolean
    message: string
    data?: T
}

export const toActionResult = async <T = unknown>(res: Response, fallback: string): Promise<ActionResult<T>> => {
    const body = await res.json().catch(() => ({}))
    if (!res.ok) {
        return { ok: false, message: body.message || fallback }
    }
    return { ok: true, message: body.message || "", data: body as T }
}