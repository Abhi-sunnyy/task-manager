/**
 * Small formatting helpers so task due dates read like "Tue, Jul 15 · 6:30 PM"
 * instead of a raw ISO string.
 */

export function formatDueAt(isoString) {
  if (!isoString) return null;
  const d = new Date(isoString);
  const datePart = d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const timePart = d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${datePart} \u00b7 ${timePart}`;
}

export function isOverdue(isoString, isCompleted) {
  if (!isoString || isCompleted) return false;
  return new Date(isoString).getTime() < Date.now();
}

/** Converts an ISO datetime into the value <input type="datetime-local"> expects. */
export function toDatetimeLocalValue(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
