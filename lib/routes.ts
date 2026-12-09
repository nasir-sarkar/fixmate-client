export const getDashboardPath = (role?: string | null) => {
    if (role === "technician") return "/dashboard/technician"
    if (role === "admin") return "/dashboard/admin"
    return "/dashboard/customer"
}

export const getSafeRedirect = (target?: string | null) => {
    if (!target || !target.startsWith("/") || target.startsWith("//")) return null
    return target
}
