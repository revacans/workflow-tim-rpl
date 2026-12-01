import { validateSchedule } from "./schedule-validation.js";
import { addNotification } from "./notification.js";

const KEY = "ruangkita-bookings";

export function getBookings() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function createBooking(data) {
  const bookings = getBookings();
  const validation = validateSchedule(data, bookings);
  if (!validation.valid) return validation;

  const booking = { id: Date.now(), ...data, status: "Menunggu" };
  bookings.unshift(booking);
  localStorage.setItem(KEY, JSON.stringify(bookings));
  addNotification(`Pengajuan ${booking.room} pada ${booking.date} berhasil disimpan.`);
  return { valid: true, message: "Pengajuan berhasil disimpan.", booking };
}
