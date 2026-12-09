"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Check, ShieldX, X } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { ServiceThumb } from "@/components/shared/service-thumb"
import { ApprovalBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { NativeSelect } from "@/components/ui/native-select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { updateServiceApproval } from "@/lib/api/admin"
import { formatCurrency, formatDate } from "@/lib/formatters"
import { APPROVAL_STATUSES, type ServiceRow } from "@/lib/types/service"

const PRIORITY = { pending: 0, approved: 1, rejected: 2 }

export function AdminServicesTable({ services }: { services: ServiceRow[] }) {
    const router = useRouter()
    const [filter, setFilter] = React.useState("all")
    const [busyId, setBusyId] = React.useState<string | null>(null)

    const visible = services
        .filter((service) => filter === "all" || service.approvalStatus === filter)
        .sort((a, b) => PRIORITY[a.approvalStatus] - PRIORITY[b.approvalStatus])

    const pendingCount = services.filter((service) => service.approvalStatus === "pending").length

    const decide = async (service: ServiceRow, status: "approved" | "rejected") => {
        setBusyId(service._id)
        const result = await updateServiceApproval(service._id, status)
        setBusyId(null)

        if (!result.ok) {
            toast.add({ title: "Could not update", description: result.message, type: "error" })
            return
        }
        toast.add({ title: `Service ${status}`, type: "success" })
        router.refresh()
    }

    return (
        <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div className="w-full max-w-xs">
                    <label htmlFor="approval-filter" className="field-label">
                        Filter by approval
                    </label>
                    <NativeSelect id="approval-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
                        <option value="all">All services</option>
                        {APPROVAL_STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </option>
                        ))}
                    </NativeSelect>
                </div>
                <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{pendingCount}</span> services waiting for review
                </p>
            </div>

            {visible.length === 0 ? (
                <EmptyState
                    icon={ShieldX}
                    title="No services found"
                    description="There are no services with this approval status right now."
                />
            ) : (
                <div className="surface-card overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead>Service</TableHead>
                                <TableHead>Technician</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Created</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {visible.map((service) => (
                                <TableRow key={service._id}>
                                    <TableCell>
                                        <ServiceThumb image={service.image} title={service.title} subtitle={service.serviceMode} />
                                    </TableCell>
                                    <TableCell>
                                        <p className="font-medium whitespace-nowrap">{service.technicianName}</p>
                                        <p className="text-xs text-muted-foreground">{service.technicianEmail}</p>
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">{service.category}</TableCell>
                                    <TableCell className="font-semibold whitespace-nowrap">
                                        {formatCurrency(service.basePrice)}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">{formatDate(service.createdAt)}</TableCell>
                                    <TableCell>
                                        <ApprovalBadge status={service.approvalStatus} />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-2">
                                            <Button
                                                size="sm"
                                                disabled={busyId === service._id || service.approvalStatus === "approved"}
                                                onClick={() => decide(service, "approved")}
                                            >
                                                <Check aria-hidden />
                                                Approve
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                disabled={busyId === service._id || service.approvalStatus === "rejected"}
                                                onClick={() => decide(service, "rejected")}
                                            >
                                                <X aria-hidden />
                                                Reject
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </>
    )
}
