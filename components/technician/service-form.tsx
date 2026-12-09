"use client"

import * as React from "react"
import { Loader2 } from "lucide-react"

import { ImageUploadField } from "@/components/shared/image-upload-field"
import { Button } from "@/components/ui/button"
import { NativeSelect } from "@/components/ui/native-select"
import {
    SERVICE_CATEGORIES,
    SERVICE_MODES,
    type ServiceCategory,
    type ServiceFormData,
    type ServiceMode,
} from "@/lib/types/service"

type FormValues = {
    title: string
    category: ServiceCategory | ""
    description: string
    image: string
    basePrice: string
    estimatedDuration: string
    serviceMode: ServiceMode | ""
    serviceArea: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

export const emptyServiceValues: FormValues = {
    title: "",
    category: "",
    description: "",
    image: "",
    basePrice: "",
    estimatedDuration: "",
    serviceMode: "",
    serviceArea: "",
}

export const toFormValues = (service: ServiceFormData): FormValues => ({
    title: service.title,
    category: service.category,
    description: service.description,
    image: service.image,
    basePrice: String(service.basePrice),
    estimatedDuration: service.estimatedDuration,
    serviceMode: service.serviceMode,
    serviceArea: service.serviceArea,
})

export function ServiceForm({
    initialValues,
    technician,
    submitLabel,
    submitting,
    onSubmit,
    onCancel,
}: {
    initialValues: FormValues
    technician: { name: string; email: string }
    submitLabel: string
    submitting: boolean
    onSubmit: (data: ServiceFormData) => void
    onCancel?: () => void
}) {
    const [values, setValues] = React.useState<FormValues>(initialValues)
    const [errors, setErrors] = React.useState<FormErrors>({})

    const setField = <K extends keyof FormValues>(field: K, value: FormValues[K]) =>
        setValues((current) => ({ ...current, [field]: value }))

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const nextErrors: FormErrors = {}
        const price = Number(values.basePrice)
        if (values.title.trim().length < 3) nextErrors.title = "Title must be at least 3 characters"
        if (!values.category) nextErrors.category = "Choose a category"
        if (values.description.trim().length < 10)
            nextErrors.description = "Description must be at least 10 characters"
        if (!values.image) nextErrors.image = "Upload a service image"
        if (!values.basePrice || !Number.isFinite(price) || price <= 0)
            nextErrors.basePrice = "Enter a positive price"
        if (!values.estimatedDuration.trim()) nextErrors.estimatedDuration = "Estimated duration is required"
        if (!values.serviceMode) nextErrors.serviceMode = "Choose a service mode"
        if (!values.serviceArea.trim()) nextErrors.serviceArea = "Service area is required"
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        onSubmit({
            title: values.title.trim(),
            category: values.category as ServiceCategory,
            description: values.description.trim(),
            image: values.image,
            basePrice: price,
            estimatedDuration: values.estimatedDuration.trim(),
            serviceMode: values.serviceMode as ServiceMode,
            serviceArea: values.serviceArea.trim(),
        })
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="svc-technician" className="field-label">
                        Technician name
                    </label>
                    <input id="svc-technician" value={technician.name} readOnly className="field-input bg-muted" />
                </div>
                <div>
                    <label htmlFor="svc-email" className="field-label">
                        Technician email
                    </label>
                    <input id="svc-email" value={technician.email} readOnly className="field-input bg-muted" />
                </div>
            </div>

            <div>
                <label htmlFor="svc-title" className="field-label">
                    Title
                </label>
                <input
                    id="svc-title"
                    value={values.title}
                    onChange={(event) => setField("title", event.target.value)}
                    placeholder="e.g. iPhone Screen Replacement"
                    aria-invalid={errors.title ? true : undefined}
                    className="field-input"
                />
                {errors.title ? <p className="field-error">{errors.title}</p> : null}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="svc-category" className="field-label">
                        Category
                    </label>
                    <NativeSelect
                        id="svc-category"
                        value={values.category}
                        onChange={(event) => setField("category", event.target.value as ServiceCategory)}
                        aria-invalid={errors.category ? true : undefined}
                    >
                        <option value="">Select a category</option>
                        {SERVICE_CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </NativeSelect>
                    {errors.category ? <p className="field-error">{errors.category}</p> : null}
                </div>
                <div>
                    <label htmlFor="svc-mode" className="field-label">
                        Service mode
                    </label>
                    <NativeSelect
                        id="svc-mode"
                        value={values.serviceMode}
                        onChange={(event) => setField("serviceMode", event.target.value as ServiceMode)}
                        aria-invalid={errors.serviceMode ? true : undefined}
                    >
                        <option value="">Select a mode</option>
                        {SERVICE_MODES.map((mode) => (
                            <option key={mode} value={mode}>
                                {mode}
                            </option>
                        ))}
                    </NativeSelect>
                    {errors.serviceMode ? <p className="field-error">{errors.serviceMode}</p> : null}
                </div>
            </div>

            <div>
                <label htmlFor="svc-description" className="field-label">
                    Description
                </label>
                <textarea
                    id="svc-description"
                    rows={4}
                    value={values.description}
                    onChange={(event) => setField("description", event.target.value)}
                    placeholder="What does this service include?"
                    aria-invalid={errors.description ? true : undefined}
                    className="field-input h-auto py-3"
                />
                {errors.description ? <p className="field-error">{errors.description}</p> : null}
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
                <div>
                    <label htmlFor="svc-price" className="field-label">
                        Base price (USD)
                    </label>
                    <input
                        id="svc-price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={values.basePrice}
                        onChange={(event) => setField("basePrice", event.target.value)}
                        placeholder="50"
                        aria-invalid={errors.basePrice ? true : undefined}
                        className="field-input"
                    />
                    {errors.basePrice ? <p className="field-error">{errors.basePrice}</p> : null}
                </div>
                <div>
                    <label htmlFor="svc-duration" className="field-label">
                        Estimated duration
                    </label>
                    <input
                        id="svc-duration"
                        value={values.estimatedDuration}
                        onChange={(event) => setField("estimatedDuration", event.target.value)}
                        placeholder="2-3 hours"
                        aria-invalid={errors.estimatedDuration ? true : undefined}
                        className="field-input"
                    />
                    {errors.estimatedDuration ? <p className="field-error">{errors.estimatedDuration}</p> : null}
                </div>
                <div>
                    <label htmlFor="svc-area" className="field-label">
                        Service area
                    </label>
                    <input
                        id="svc-area"
                        value={values.serviceArea}
                        onChange={(event) => setField("serviceArea", event.target.value)}
                        placeholder="Dhanmondi, Dhaka"
                        aria-invalid={errors.serviceArea ? true : undefined}
                        className="field-input"
                    />
                    {errors.serviceArea ? <p className="field-error">{errors.serviceArea}</p> : null}
                </div>
            </div>

            <ImageUploadField
                label="Service image"
                value={values.image}
                onChange={(url) => setField("image", url)}
                error={errors.image}
            />

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                {onCancel ? (
                    <Button type="button" variant="outline" onClick={onCancel}>
                        Cancel
                    </Button>
                ) : null}
                <Button type="submit" size="lg" disabled={submitting}>
                    {submitting ? <Loader2 aria-hidden className="animate-spin" /> : null}
                    {submitting ? "Saving..." : submitLabel}
                </Button>
            </div>
        </form>
    )
}
