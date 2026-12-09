import { SiteFooter } from "@/components/layout/site-footer"
import { SiteNavbar } from "@/components/layout/site-navbar"
import { getSession } from "@/lib/core/server"

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
    const session = await getSession()
    const initialUser = session
        ? {
              name: session.user.name,
              email: session.user.email,
              image: session.user.image,
              role: session.user.role as string,
          }
        : null

    return (
        <div className="flex min-h-svh flex-col">
            <SiteNavbar initialUser={initialUser} />
            <main className="flex-1">{children}</main>
            <SiteFooter />
        </div>
    )
}
