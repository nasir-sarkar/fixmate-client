import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { ProfileForm } from "@/components/profile/profile-form"
import { getSession } from "@/lib/core/server"
import type { UserRole } from "@/lib/types/user"

export const metadata: Metadata = { title: "Update Profile" }

export default async function ProfilePage() {
    const session = await getSession()
    if (!session) {
        redirect("/sign-in")
    }

    const user = session.user as typeof session.user & {
        phone?: string
        area?: string
        bio?: string
    }

    return (
        <PageContainer>
            <PageHeader
                title="Update Profile"
                subtitle="Keep your details current. Your name and photo update everywhere instantly."
            />
            <ProfileForm
                initial={{
                    name: user.name,
                    email: user.email,
                    role: user.role as UserRole,
                    phone: user.phone ?? "",
                    area: user.area ?? "",
                    bio: user.bio ?? "",
                    image: user.image ?? "",
                }}
            />
        </PageContainer>
    )
}
