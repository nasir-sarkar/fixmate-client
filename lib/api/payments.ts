'use server'
import type { PaymentRow } from "@/lib/types/payment"
import { authFetch, protectedMutation, toActionResult } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const createCheckoutSession = async (bookingId: string) => {
    const res = await protectedMutation(`${BASE_URL}/api/payments/create-checkout-session`, "POST", { bookingId })
    return toActionResult<{ url: string }>(res, "Could not start the payment")
}

export const verifyPayment = async (sessionId: string) => {
    const res = await authFetch(`${BASE_URL}/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`)
    return toActionResult<{ success: boolean; payment: PaymentRow }>(res, "Payment verification failed")
}

export const getMyPayments = async (): Promise<PaymentRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/payments/my`)
    return res.json()
}
