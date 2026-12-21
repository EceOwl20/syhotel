const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const HOTEL_TIME_ZONE = "Europe/Istanbul";

export function getReservationDate(value: string | null) {
  if (!value || !DATE_PATTERN.test(value)) return null;

  const parsedDate = new Date(`${value}T00:00:00Z`);

  return Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== value
    ? null
    : value;
}

export function getHotelToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: HOTEL_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );

  return `${values.year}-${values.month}-${values.day}`;
}

export function getFollowingDate(date: string) {
  const nextDate = new Date(`${date}T00:00:00Z`);

  nextDate.setUTCDate(nextDate.getUTCDate() + 1);

  return nextDate.toISOString().slice(0, 10);
}

export function isBookableStay(
  checkIn: string,
  checkOut: string,
  today = getHotelToday(),
) {
  return checkIn >= today && checkOut > checkIn;
}
