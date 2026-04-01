/**
 * Returns an array of day objects to populate a monthly calendar grid.
 * The grid always starts on Sunday and spans complete weeks.
 *
 * Each object: { date: Date, inMonth: boolean }
 */
export function getCalendarDays(year, month) {
  // month is 0-indexed (JS Date convention)
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const days = [];

  // Pad with days from the previous month
  const startPad = firstDay.getDay(); // 0 = Sunday
  for (let i = startPad - 1; i >= 0; i--) {
    const d = new Date(year, month, -i);
    days.push({ date: d, inMonth: false });
  }

  // Days of the current month
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push({ date: new Date(year, month, d), inMonth: true });
  }

  // Pad with days from the next month to fill the last row
  const endPad = 6 - lastDay.getDay();
  for (let i = 1; i <= endPad; i++) {
    days.push({ date: new Date(year, month + 1, i), inMonth: false });
  }

  return days;
}

/** Format a Date as YYYY-MM-DD (local time) */
export function toDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Long month + year label, e.g. "April 2026" */
export function monthLabel(year, month) {
  return new Date(year, month, 1).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
}
