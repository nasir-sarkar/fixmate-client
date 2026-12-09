'use server'
import type { AdminStats, CustomerStats, TechnicianStats } from "@/lib/types/stats"
import { authFetch } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getCustomerStats = async (): Promise<CustomerStats> => {
    const res = await authFetch(`${BASE_URL}/api/stats/customer`)
    return res.json()
}

export const getTechnicianStats = async (): Promise<TechnicianStats> => {
    const res = await authFetch(`${BASE_URL}/api/stats/technician`)
    return res.json()
}

export const getAdminStats = async (): Promise<AdminStats> => {
    const res = await authFetch(`${BASE_URL}/api/stats/admin`)
    return res.json()
}
