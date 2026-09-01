import {
  bookingConfig,
  formatTimeLabel,
  parseHhMm,
  weekdayOf,
  zonedTimeToUtc,
  formatDateKey,
} from './booking-config';
import { getBusyIntervals, type BusyInterval } from './google-calendar';

export interface Slot {
  /** ISO instant the meeting starts. */
  start: string;
  /** ISO instant the meeting ends. */
  end: string;
  /** "2:30 PM" in the host timezone. */
  label: string;
  available: boolean;
}

function overlaps(startMs: number, endMs: number, busy: BusyInterval[], bufferMs: number): boolean {
  return busy.some((b) => startMs < b.end + bufferMs && endMs + bufferMs > b.start);
}

/** Every slot for one calendar day, marked available or not. */
export async function getSlotsForDate(dateKey: string): Promise<{
  date: string;
  timeZone: string;
  slotMinutes: number;
  slots: Slot[];
  isWorkingDay: boolean;
}> {
  const { timeZone, slotMinutes, bufferMinutes, minNoticeMinutes, workingDays } = bookingConfig;
  const [year, month, day] = dateKey.split('-').map(Number);

  const isWorkingDay = workingDays.includes(weekdayOf(dateKey));
  if (!isWorkingDay) {
    return { date: dateKey, timeZone, slotMinutes, slots: [], isWorkingDay: false };
  }

  const from = parseHhMm(bookingConfig.dayStart);
  const to = parseHhMm(bookingConfig.dayEnd);

  const windowStart = zonedTimeToUtc(year, month, day, from.hour, from.minute, timeZone);
  const windowEnd = zonedTimeToUtc(year, month, day, to.hour, to.minute, timeZone);

  let busy: BusyInterval[] = [];
  try {
    busy = await getBusyIntervals(windowStart, windowEnd);
  } catch (error) {
    // A calendar hiccup should never blank out the picker; fall back to the raw grid.
    console.error('freebusy lookup failed:', error);
  }

  const slotMs = slotMinutes * 60_000;
  const bufferMs = bufferMinutes * 60_000;
  const earliest = Date.now() + minNoticeMinutes * 60_000;

  const slots: Slot[] = [];
  for (let t = windowStart.getTime(); t + slotMs <= windowEnd.getTime(); t += slotMs) {
    const end = t + slotMs;
    const available = t >= earliest && !overlaps(t, end, busy, bufferMs);
    slots.push({
      start: new Date(t).toISOString(),
      end: new Date(end).toISOString(),
      label: formatTimeLabel(new Date(t), timeZone),
      available,
    });
  }

  return { date: dateKey, timeZone, slotMinutes, slots, isWorkingDay: true };
}

/** The list of dates the picker should offer, starting today in the host timezone. */
export function getBookableDates(): { date: string; isWorkingDay: boolean }[] {
  const { timeZone, daysAhead, workingDays } = bookingConfig;
  const todayKey = formatDateKey(new Date(), timeZone);
  const [y, m, d] = todayKey.split('-').map(Number);

  const dates: { date: string; isWorkingDay: boolean }[] = [];
  for (let i = 0; i < daysAhead; i++) {
    const cursor = new Date(Date.UTC(y, m - 1, d + i));
    const key = cursor.toISOString().slice(0, 10);
    dates.push({ date: key, isWorkingDay: workingDays.includes(weekdayOf(key)) });
  }
  return dates;
}

/** Guards against someone POSTing a start time that isn't on the grid. */
export async function isSlotBookable(startIso: string): Promise<boolean> {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) return false;

  const dateKey = formatDateKey(start, bookingConfig.timeZone);
  const { slots } = await getSlotsForDate(dateKey);
  return slots.some((s) => s.start === start.toISOString() && s.available);
}
