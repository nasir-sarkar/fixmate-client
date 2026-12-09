'use server'
import type { ServiceDetails, ServiceFormData, ServiceListResponse, ServiceQuery, ServiceRow } from "@/lib/types/service"
import { authFetch, protectedMutation, toActionResult } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getServices = async (query: ServiceQuery = {}): Promise<ServiceListResponse> => {
    const params = new URLSearchParams()
    Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
            params.set(key, String(value))
        }
    })
    const res = await fetch(`${BASE_URL}/api/services?${params.toString()}`, { cache: "no-store" })
    if (!res.ok) {
        return { services: [], total: 0, page: 1, limit: 12, totalPages: 1 }
    }
    return res.json()
}

export const getServiceById = async (serviceId: string): Promise<ServiceDetails | null> => {
    const res = await fetch(`${BASE_URL}/api/services/${serviceId}`, { cache: "no-store" })
    if (!res.ok) {
        return null
    }
    return res.json()
}

export const getMyServices = async (): Promise<ServiceRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/services/my`)
    return res.json()
}

export const createService = async (data: ServiceFormData) => {
    const res = await protectedMutation(`${BASE_URL}/api/services`, "POST", data)
    return toActionResult(res, "Could not add the service")
}

export const updateService = async (serviceId: string, data: ServiceFormData) => {
    const res = await protectedMutation(`${BASE_URL}/api/services/${serviceId}`, "PATCH", data)
    return toActionResult(res, "Could not update the service")
}

export const toggleServiceAvailability = async (serviceId: string, isAvailable: boolean) => {
    const res = await protectedMutation(`${BASE_URL}/api/services/${serviceId}`, "PATCH", { isAvailable })
    return toActionResult(res, "Could not change availability")
}

export const deleteService = async (serviceId: string) => {
    const res = await protectedMutation(`${BASE_URL}/api/services/${serviceId}`, "DELETE")
    return toActionResult(res, "Could not delete the service")
}
