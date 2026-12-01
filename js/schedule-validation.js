export function validateSchedule(candidate, bookings) {
  if (candidate.startTime >= candidate.endTime) {
    return { valid: false, message: "Waktu selesai harus setelah waktu mulai." };
  }
  const conflict = bookings.some(item =>
    item.room === candidate.room &&
    item.date === candidate.date &&
    candidate.startTime < item.endTime &&
    candidate.endTime > item.startTime
  );
  return conflict
    ? { valid: false, message: "Jadwal bentrok. Ruangan sudah dipinjam pada waktu tersebut." }
    : { valid: true, message: "Jadwal tersedia." };
}
