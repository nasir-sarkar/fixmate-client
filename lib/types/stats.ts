import type { BookingStatus } from "@/lib/types/booking"

export type StatusCounts = Record<BookingStatus, number>

export type ChartPoint = {
    label: string
    value: number
}

export type CustomerStats = {
    totalRequests: number
    activeJobs: number
    completedJobs: number
    totalSpent: number
    byStatus: StatusCounts
}

export type TechnicianStats = {
    totalServices: number
    approvedServices: number
    pendingRequests: number
    totalEarnings: number
    byStatus: StatusCounts
    byCategory: ChartPoint[]
}

export type AdminStats = {
    totalUsers: number
    totalTechnicians: number
    pendingServices: number
    totalRevenue: number
    byStatus: StatusCounts
    usersByRole: ChartPoint[]
    revenueByMonth: ChartPoint[]
}
