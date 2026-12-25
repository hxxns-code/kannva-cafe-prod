import { DAYS, type Day, type SiteSettings } from "./types";

export interface OpenStatus {
  open: boolean;
  closedToday: boolean;
  opens: string | null;
  closes: string | null;
}

export type OpenStatusSource = Pick<SiteSettings, "openingHours" | "exceptions">;

/** Current open/closed state in Berlin time, based on the café's hours and exceptions. */
export function openStatus(settings: OpenStatusSource, now = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((x) => x.type === type)?.value ?? "";
  const date = `${get("year")}-${get("month")}-${get("day")}`;
  const hhmm = `${get("hour")}:${get("minute")}`;
  const weekday = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  const day = DAYS[weekday] as Day;
  const exc = settings.exceptions.find((e) => e.date === date);
  const h = exc ?? settings.openingHours[day];

  if (!h || h.closed || !h.open || !h.close) {
    return { open: false, closedToday: true, opens: null, closes: null };
  }
  if (hhmm < h.open) return { open: false, closedToday: false, opens: h.open, closes: null };
  if (hhmm >= h.close) return { open: false, closedToday: false, opens: null, closes: null };
  return { open: true, closedToday: false, opens: null, closes: h.close };
}
