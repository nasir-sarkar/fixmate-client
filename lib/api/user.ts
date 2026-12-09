'use server'
import type { ProfileFormData } from "@/lib/types/user"
import { protectedMutation, toActionResult } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const updateProfile = async (data: ProfileFormData) => {
    const res = await protectedMutation(`${BASE_URL}/api/users/profile`, "PATCH", data)
    return toActionResult(res, "Could not update your profile")
}
