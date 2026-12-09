"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { ServiceForm, emptyServiceValues } from "@/components/technician/service-form"
import { toast } from "@/components/ui/toast"
import { createService } from "@/lib/api/services"
import type { ServiceFormData } from "@/lib/types/service"

export function AddServiceForm({ technician }: { technician: { name: string; email: string } }) {
    const router = useRouter()
    const [submitting, setSubmitting] = React.useState(false)
    const [formKey, setFormKey] = React.useState(0)

    const handleSubmit = async (data: ServiceFormData) => {
        setSubmitting(true)
        const result = await createService(data)
        setSubmitting(false)

        if (!result.ok) {
            toast.add({ title: "Could not add service", description: result.message, type: "error" })
            return
        }

        toast.add({
            title: "Service added",
            description: "Your service is waiting for admin approval.",
            type: "success",
        })
        setFormKey((key) => key + 1)
        router.push("/dashboard/technician/my-services")
        router.refresh()
    }

    return (
        <div className="surface-card max-w-3xl p-5 sm:p-8">
            <ServiceForm
                key={formKey}
                initialValues={emptyServiceValues}
                technician={technician}
                submitLabel="Add Service"
                submitting={submitting}
                onSubmit={handleSubmit}
            />
        </div>
    )
}
