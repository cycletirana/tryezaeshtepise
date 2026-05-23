export interface DayHours {
  open: string | null;
  close: string | null;
}

// Opening hours for each day (0=Sunday, 1=Monday, ..., 6=Saturday)
export const weeklyHours: DayHours[] = [
  { open: null, close: null },       // Sunday — closed
  { open: "08:00", close: "16:00" }, // Monday
  { open: "08:00", close: "16:00" }, // Tuesday
  { open: "08:00", close: "16:00" }, // Wednesday
  { open: "08:00", close: "16:00" }, // Thursday
  { open: "08:00", close: "16:00" }, // Friday
  { open: "08:00", close: "14:00" }, // Saturday
];

export function isOpenNow(): boolean {
  const now = new Date();
  // Get time in Europe/Tirane timezone
  const tiranTime = new Date(
    now.toLocaleString("en-US", { timeZone: "Europe/Tirane" })
  );
  const day = tiranTime.getDay();
  const hours = tiranTime.getHours();
  const minutes = tiranTime.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  const todayHours = weeklyHours[day];
  if (!todayHours.open || !todayHours.close) return false;

  const [openH, openM] = todayHours.open.split(":").map(Number);
  const [closeH, closeM] = todayHours.close.split(":").map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}
