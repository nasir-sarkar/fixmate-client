"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PackagePlus, Pencil, Trash2, Wrench } from "lucide-react"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ServiceThumb } from "@/components/shared/service-thumb"
import { ApprovalBadge, AvailabilityBadge } from "@/components/shared/status-badge"
import { ServiceForm, toFormValues } from "@/components/technician/service-form"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { deleteService, toggleServiceAvailability, updateService } from "@/lib/api/services"
import { formatCurrency } from "@/lib/formatters"
import type { ServiceFormData, ServiceRow } from "@/lib/types/service"

export function MyServicesTable({
    services,
    technician,
}: {
    services: ServiceRow[]
    technician: { name: string; email: string }
}) {
    const router = useRouter()
    const [editTarget, setEditTarget] = React.useState<ServiceRow | null>(null)
    const [deleteTarget, setDeleteTarget] = React.useState<ServiceRow | null>(null)
    const [saving, setSaving] = React.useState(false)
    const [deleting, setDeleting] = React.useState(false)
    const [togglingId, setTogglingId] = React.useState<string | null>(null)

    if (services.length === 0) {
        return (
            <EmptyState
                icon={Wrench}
                title="You have not added any services"
                description="Create your first repair service and customers will be able to find you after approval."
                action={
                    <Button render={<Link href="/dashboard/technician/add-service" />} nativeButton={false}>
                        <PackagePlus aria-hidden />
                        Add a Service
                    </Button>
                }
            />
        )
    }

    const handleUpdate = async (data: ServiceFormData) => {
        if (!editTarget) return
        setSaving(true)
        const result = await updateService(editTarget._id, data)
        setSaving(false)

        if (!result.ok) {
            toast.add({ title: "Could not update", description: result.message, type: "error" })
            return
        }
        toast.add({
            title: "Service updated",
            description: "It is pending admin approval again.",
            type: "success",
        })
        setEditTarget(null)
        router.refresh()
    }

    const handleDelete = async () => {
        if (!deleteTarget) return
        setDeleting(true)
        const result = await deleteService(deleteTarget._id)
        setDeleting(false)

        if (!result.ok) {
            toast.add({ title: "Could not delete", description: result.message, type: "error" })
            return
        }
        toast.add({ title: "Service deleted", type: "success" })
        setDeleteTarget(null)
        router.refresh()
    }

    const handleToggle = async (service: ServiceRow, next: boolean) => {
        setTogglingId(service._id)
        const result = await toggleServiceAvailability(service._id, next)
        setTogglingId(null)

        if (!result.ok) {
            toast.add({ title: "Could not change availability", description: result.message, type: "error" })
            return
        }
        toast.add({
            title: next ? "Service is now available" : "Service hidden from public pages",
            type: "success",
        })
        router.refresh()
    }

    return (
        <>
            <div className="surface-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead>Service</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Approval</TableHead>
                            <TableHead>Availability</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {services.map((service) => (
                            <TableRow key={service._id}>
                                <TableCell>
                                    <ServiceThumb image={service.image} title={service.title} subtitle={service.serviceMode} />
                                </TableCell>
                                <TableCell className="whitespace-nowrap">{service.category}</TableCell>
                                <TableCell className="font-semibold whitespace-nowrap">
                                    {formatCurrency(service.basePrice)}
                                </TableCell>
                                <TableCell>
                                    <ApprovalBadge status={service.approvalStatus} />
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Switch
                                            aria-label={`Toggle availability for ${service.title}`}
                                            checked={service.isAvailable}
                                            disabled={togglingId === service._id}
                                            onCheckedChange={(checked) => handleToggle(service, checked)}
                                        />
                                        <AvailabilityBadge available={service.isAvailable} />
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center justify-end gap-2">
                                        <Button variant="outline" size="sm" onClick={() => setEditTarget(service)}>
                                            <Pencil aria-hidden />
                                            Edit
                                        </Button>
                                        <Button variant="destructive" size="sm" onClick={() => setDeleteTarget(service)}>
                                            <Trash2 aria-hidden />
                                            Delete
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <Dialog
                open={editTarget !== null}
                onOpenChange={(open) => {
                    if (!open) setEditTarget(null)
                }}
            >
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Edit service</DialogTitle>
                        <DialogDescription>
                            Saving sends the service back to admin approval.
                        </DialogDescription>
                    </DialogHeader>
                    {editTarget ? (
                        <ServiceForm
                            key={editTarget._id}
                            initialValues={toFormValues(editTarget)}
                            technician={technician}
                            submitLabel="Save Changes"
                            submitting={saving}
                            onSubmit={handleUpdate}
                            onCancel={() => setEditTarget(null)}
                        />
                    ) : null}
                </DialogContent>
            </Dialog>

            <ConfirmDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) setDeleteTarget(null)
                }}
                title="Delete this service?"
                description={`"${deleteTarget?.title ?? ""}" will be removed permanently. Existing bookings keep their copied details.`}
                confirmLabel="Delete service"
                loading={deleting}
                onConfirm={handleDelete}
            />
        </>
    )
}
