'use server'
import type { BookingFormData, BookingRow } from "@/lib/types/booking"
import { authFetch, protectedMutation, toActionResult } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getMyBookings = async (): Promise<BookingRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/bookings/my`)
    return res.json()
}

export const getTechnicianBookings = async (): Promise<BookingRow[]> => {
    const res = await authFetch(`${BASE_URL}/api/bookings/technician`)
    return res.json()
}

export const createBooking = async (data: BookingFormData) => {
    const res = await protectedMutation(`${BASE_URL}/api/bookings`, "POST", data)
    return toActionResult(res, "Could not send the repair request")
}

export const cancelBooking = async (bookingId: string) => {
    const res = await protectedMutation(`${BASE_URL}/api/bookings/${bookingId}/cancel`, "PATCH")
    return toActionResult(res, "Could not cancel the booking")
}

export const updateBookingStatus = async (
    bookingId: string,
    data: { status: string; finalAmount?: number }
) => {
    const res = await protectedMutation(`${BASE_URL}/api/bookings/${bookingId}/status`, "PATCH", data)
    return toActionResult(res, "Could not update the job status")
}
