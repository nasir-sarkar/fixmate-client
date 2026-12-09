"use client"

import * as React from "react"
import Link from "next/link"
import { CalendarDays, CheckCircle2, Loader2, Lock, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/toast"
import { createBooking } from "@/lib/api/bookings"
import { toDateInputValue } from "@/lib/formatters"

type Viewer = {
    role: string
    name: string
    email: string
} | null

type FormErrors = {
    customerPhone?: string
    address?: string
    preferredDate?: string
    problemDescription?: string
}

export function RequestRepair({
    serviceId,
    serviceTitle,
    viewer,
}: {
    serviceId: string
    serviceTitle: string
    viewer: Viewer
}) {
    const [open, setOpen] = React.useState(false)
    const [submitting, setSubmitting] = React.useState(false)
    const [done, setDone] = React.useState(false)
    const [errors, setErrors] = React.useState<FormErrors>({})
    const [values, setValues] = React.useState({
        customerPhone: "",
        address: "",
        preferredDate: "",
        problemDescription: "",
    })

    if (!viewer) {
        return (
            <Button
                size="lg"
                variant="accent"
                className="w-full"
                render={<Link href={`/sign-in?redirectTo=/services/${serviceId}`} />}
                nativeButton={false}
            >
                <Send aria-hidden />
                Request Repair
            </Button>
        )
    }

    if (viewer.role !== "customer") {
        return (
            <div className="flex flex-col gap-3">
                <Button size="lg" className="w-full" disabled>
                    <Lock aria-hidden />
                    Request Repair
                </Button>
                <p className="rounded-lg bg-muted px-3 py-2.5 text-center text-sm text-muted-foreground">
                    Only customers can request a repair.
                </p>
            </div>
        )
    }

    const today = toDateInputValue(new Date())

    const setField = (field: keyof typeof values, value: string) =>
        setValues((current) => ({ ...current, [field]: value }))

    const handleOpenChange = (next: boolean) => {
        setOpen(next)
        if (!next) {
            setDone(false)
            setErrors({})
        }
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const nextErrors: FormErrors = {}
        if (values.customerPhone.trim().length < 6) nextErrors.customerPhone = "Enter a valid phone number"
        if (values.address.trim().length < 5) nextErrors.address = "Address is required"
        if (!values.preferredDate) nextErrors.preferredDate = "Preferred date is required"
        else if (values.preferredDate < today) nextErrors.preferredDate = "Date must be today or later"
        if (values.problemDescription.trim().length < 20)
            nextErrors.problemDescription = "Describe the problem in at least 20 characters"
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        setSubmitting(true)
        const result = await createBooking({
            serviceId,
            customerPhone: values.customerPhone.trim(),
            address: values.address.trim(),
            preferredDate: values.preferredDate,
            problemDescription: values.problemDescription.trim(),
        })
        setSubmitting(false)

        if (!result.ok) {
            toast.add({ title: "Request not sent", description: result.message, type: "error" })
            return
        }

        toast.add({
            title: "Repair request sent",
            description: "Track it any time from My Bookings.",
            type: "success",
        })
        setDone(true)
        setValues({ customerPhone: "", address: "", preferredDate: "", problemDescription: "" })
    }

    return (
        <>
            <Button size="lg" variant="accent" className="w-full" onClick={() => setOpen(true)}>
                <Send aria-hidden />
                Request Repair
            </Button>

            <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogContent>
                    {done ? (
                        <div className="flex flex-col items-center gap-4 py-4 text-center">
                            <span className="flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                                <CheckCircle2 aria-hidden className="size-8" />
                            </span>
                            <DialogHeader className="items-center pr-0">
                                <DialogTitle>Request sent successfully</DialogTitle>
                                <DialogDescription>
                                    The technician will review your request. You can follow every update in My
                                    Bookings.
                                </DialogDescription>
                            </DialogHeader>
                            <Button
                                size="lg"
                                render={<Link href="/dashboard/customer/bookings" />}
                                nativeButton={false}
                            >
                                Go to My Bookings
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
                            <DialogHeader>
                                <DialogTitle>Request a repair</DialogTitle>
                                <DialogDescription>{serviceTitle}</DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="req-name" className="field-label">
                                        Name
                                    </label>
                                    <input
                                        id="req-name"
                                        value={viewer.name}
                                        readOnly
                                        className="field-input bg-muted"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="req-email" className="field-label">
                                        Email
                                    </label>
                                    <input
                                        id="req-email"
                                        value={viewer.email}
                                        readOnly
                                        className="field-input bg-muted"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="req-phone" className="field-label">
                                        Phone
                                    </label>
                                    <input
                                        id="req-phone"
                                        type="tel"
                                        value={values.customerPhone}
                                        onChange={(event) => setField("customerPhone", event.target.value)}
                                        placeholder="01XXXXXXXXX"
                                        aria-invalid={errors.customerPhone ? true : undefined}
                                        className="field-input"
                                    />
                                    {errors.customerPhone ? (
                                        <p className="field-error">{errors.customerPhone}</p>
                                    ) : null}
                                </div>
                                <div>
                                    <label htmlFor="req-date" className="field-label">
                                        Preferred date
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="req-date"
                                            type="date"
                                            min={today}
                                            value={values.preferredDate}
                                            onChange={(event) => setField("preferredDate", event.target.value)}
                                            aria-invalid={errors.preferredDate ? true : undefined}
                                            className="field-input"
                                        />
                                        <CalendarDays
                                            aria-hidden
                                            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                                        />
                                    </div>
                                    {errors.preferredDate ? (
                                        <p className="field-error">{errors.preferredDate}</p>
                                    ) : null}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="req-address" className="field-label">
                                    Address
                                </label>
                                <input
                                    id="req-address"
                                    value={values.address}
                                    onChange={(event) => setField("address", event.target.value)}
                                    placeholder="House, road, area, city"
                                    aria-invalid={errors.address ? true : undefined}
                                    className="field-input"
                                />
                                {errors.address ? <p className="field-error">{errors.address}</p> : null}
                            </div>

                            <div>
                                <label htmlFor="req-problem" className="field-label">
                                    Problem description
                                </label>
                                <textarea
                                    id="req-problem"
                                    rows={4}
                                    value={values.problemDescription}
                                    onChange={(event) => setField("problemDescription", event.target.value)}
                                    placeholder="Tell the technician what is wrong with the device (min 20 characters)"
                                    aria-invalid={errors.problemDescription ? true : undefined}
                                    className="field-input h-auto py-3"
                                />
                                {errors.problemDescription ? (
                                    <p className="field-error">{errors.problemDescription}</p>
                                ) : null}
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={submitting}>
                                    {submitting ? <Loader2 aria-hidden className="animate-spin" /> : null}
                                    {submitting ? "Sending..." : "Send Request"}
                                </Button>
                            </DialogFooter>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </>
    )
}
