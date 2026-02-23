export const hasConflict = (startUtc, endUtc, existingBookings) => {
  const start = new Date(startUtc).getTime();
  const end = new Date(endUtc).getTime();

  return existingBookings.some((b) => {
    if (b.status === "CANCELLED") return false;

    const bStart = new Date(b.startUtc).getTime();
    const bEnd = new Date(b.endUtc).getTime();

    return start < bEnd && end > bStart;
  });
};
