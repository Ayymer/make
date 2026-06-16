import type { Booking, RegisteredDesign } from "../types";

const BOOKINGS_KEY = "make-bookings";
const DESIGNS_KEY = "make-registered-designs";

export function getBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function getRegisteredDesigns(): RegisteredDesign[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DESIGNS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function registerDesign(entry: RegisteredDesign): void {
  const designs = getRegisteredDesigns();
  designs.push(entry);
  localStorage.setItem(DESIGNS_KEY, JSON.stringify(designs));
}

export function createBooking(
  designId: string,
  workshopId: string,
  date: string,
  time: string
): Booking {
  const booking: Booking = {
    designId,
    workshopId,
    date,
    time,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  saveBooking(booking);
  registerDesign({
    designId,
    workshopId,
    bookingId: `${designId}-${workshopId}-${date}-${time}`,
    registeredAt: booking.createdAt,
  });
  return booking;
}
