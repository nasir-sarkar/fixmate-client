"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

import { ImageUploadField } from "@/components/shared/image-upload-field"
import { RoleBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { updateProfile } from "@/lib/api/user"
import { authClient } from "@/lib/auth-client"
import type { UserRole } from "@/lib/types/user"

type ProfileValues = {
    name: string
    email: string
    role: UserRole
    phone: string
    area: string
    bio: string
    image: string
}

export function ProfileForm({ initial }: { initial: ProfileValues }) {
    const router = useRouter()
    const [values, setValues] = React.useState(initial)
    const [nameError, setNameError] = React.useState("")
    const [saving, setSaving] = React.useState(false)

    const setField = (field: "name" | "phone" | "area" | "bio" | "image", value: string) =>
        setValues((current) => ({ ...current, [field]: value }))

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (values.name.trim().length < 2) {
            setNameError("Name must be at least 2 characters")
            return
        }
        setNameError("")

        setSaving(true)
        const result = await updateProfile({
            name: values.name.trim(),
            phone: values.phone.trim(),
            area: values.area.trim(),
            bio: values.bio.trim(),
            image: values.image,
        })

        if (!result.ok) {
            setSaving(false)
            toast.add({ title: "Profile not updated", description: result.message, type: "error" })
            return
        }

        await authClient.getSession({ query: { disableCookieCache: true } })
        authClient.$store.notify("$sessionSignal")
        setSaving(false)
        toast.add({ title: "Profile updated", description: "Your changes are live.", type: "success" })
        router.refresh()
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-card grid w-full gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
        >
            <div className="grid content-start gap-5 lg:border-r lg:border-border lg:pr-12">
                <ImageUploadField
                    label="Profile photo"
                    shape="avatar"
                    value={values.image}
                    onChange={(url) => setField("image", url)}
                />

                <div>
                    <label htmlFor="profile-email" className="field-label">
                        Email
                    </label>
                    <input id="profile-email" value={values.email} readOnly className="field-input bg-muted" />
                </div>

                <div>
                    <span className="field-label">Role</span>
                    <div className="flex h-11 items-center">
                        <RoleBadge role={values.role} />
                    </div>
                </div>
            </div>

            <div className="grid content-start gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label htmlFor="profile-name" className="field-label">
                            Name
                        </label>
                        <input
                            id="profile-name"
                            value={values.name}
                            onChange={(event) => setField("name", event.target.value)}
                            aria-invalid={nameError ? true : undefined}
                            className="field-input"
                        />
                        {nameError ? <p className="field-error">{nameError}</p> : null}
                    </div>
                    <div>
                        <label htmlFor="profile-phone" className="field-label">
                            Phone
                        </label>
                        <input
                            id="profile-phone"
                            type="tel"
                            value={values.phone}
                            onChange={(event) => setField("phone", event.target.value)}
                            placeholder="01XXXXXXXXX"
                            className="field-input"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="profile-area" className="field-label">
                        Area
                    </label>
                    <input
                        id="profile-area"
                        value={values.area}
                        onChange={(event) => setField("area", event.target.value)}
                        placeholder="Mirpur, Dhaka"
                        className="field-input"
                    />
                </div>

                <div>
                    <label htmlFor="profile-bio" className="field-label">
                        Bio
                    </label>
                    <textarea
                        id="profile-bio"
                        rows={7}
                        value={values.bio}
                        onChange={(event) => setField("bio", event.target.value)}
                        placeholder="Skills and experience (useful for technicians)"
                        className="field-input h-auto py-3"
                    />
                </div>

                <div className="flex justify-end">
                    <Button type="submit" size="lg" disabled={saving}>
                        {saving ? <Loader2 aria-hidden className="animate-spin" /> : null}
                        {saving ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </div>
        </form>
    )
}
