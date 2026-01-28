import type { Room, Booking, BookingRequest, AllocationResult } from "./types.js"
import { datesOverlap } from "./overlap.js"

export function allocateRoom(
  rooms: Room[],
  bookings: Booking[],
  request: BookingRequest
): AllocationResult {
  const from = new Date(request.from)
  const to = new Date(request.to)

  const candidates = rooms.filter(
    r => r.type === request.roomType && r.status === "AVAILABLE"
  )

  for (const room of candidates) {
    const roomBookings = bookings.filter(b => b.roomId === room.id)

    const conflict = roomBookings.some(b =>
      datesOverlap(from, to, new Date(b.from), new Date(b.to))
    )

    if (!conflict) {
      return { success: true, roomId: room.id }
    }
  }

  return { success: false, reason: "No room available" }
}
