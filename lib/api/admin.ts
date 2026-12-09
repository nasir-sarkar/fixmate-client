'use server'
import type { UserRole, UserRow } from "@/lib/types/user"
import type { ApprovalStatus, ServiceRow } from "@/lib/types/service"
import type { BookingRow } from "@/lib/types/booking"
import type { AdminPayments } from "@/lib/types/payment"
import { authFetch, protectedMutation, toActionResult } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getAdminUsers = async (): Promise<UserRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/admin/users`)
    return res.json()
}

export const updateUserRole = async (userId: string, role: UserRole) => {
    const res = await protectedMutation(`${BASE_URL}/api/admin/users/${userId}/role`, "PATCH", { role })
    return toActionResult(res, "Could not change the role")
}

export const getAdminServices = async (): Promise<ServiceRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/admin/services`)
    return res.json()
}

export const updateServiceApproval = async (serviceId: string, approvalStatus: Exclude<ApprovalStatus, "pending">) => {
    const res = await protectedMutation(`${BASE_URL}/api/admin/services/${serviceId}/approval`, "PATCH", {
        approvalStatus,
    })
    return toActionResult(res, "Could not update the approval")
}

export const getAdminBookings = async (): Promise<BookingRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/admin/bookings`)
    return res.json()
}

export const getAdminPayments = async (): Promise<AdminPayments> => {
    const res = await authFetch(`${BASE_URL}/api/admin/payments`)
    return res.json()
}
