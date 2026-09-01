/**
 * Central configuration for the "Book a Google Meet" feature.
 * Everything here can be overridden with environment variables,
 * so you never have to touch code to change your availability.
 */

export const bookingConfig = {
  /** IANA timezone your working hours are expressed in. */
  timeZone: process.env.BOOKING_TIMEZONE || 'Asia/Kolkata',

  /** Length of one meeting, in minutes. */
  slotMinutes: Number(process.env.BOOKING_SLOT_MINUTES || 30),

  /** Gap enforced between the end of one meeting and the start of the next. */
  bufferMinutes: Number(process.env.BOOKING_BUFFER_MINUTES || 0),

  /** Working window, 24h clock, in the timezone above. "09:30" is valid. */
  dayStart: process.env.BOOKING_DAY_START || '10:00',
  dayEnd: process.env.BOOKING_DAY_END || '19:00',

  /** Days of the week open for bookings. 0 = Sunday ... 6 = Saturday. */
  workingDays: (process.env.BOOKING_WORKING_DAYS || '1,2,3,4,5')
    .split(',')
    .map((d) => Number(d.trim()))
    .filter((d) => !Number.isNaN(d)),

  /** How far ahead visitors may book. */
  daysAhead: Number(process.env.BOOKING_DAYS_AHEAD || 21),

  /** Minimum notice, in minutes, before the earliest bookable slot. */
  minNoticeMinutes: Number(process.env.BOOKING_MIN_NOTICE_MINUTES || 120),

  /** Calendar to read busy times from and write the event to. */
  calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',

  /** Shown in the invite. */
  hostName: process.env.BOOKING_HOST_NAME || 'Uttam Kumar Bhartiya',
  hostEmail: process.env.BOOKING_HOST_EMAIL || '',
} as const;

export type BookingConfig = typeof bookingConfig;

/** True when Google credentials are present and real bookings can be created. */
export function isCalendarConfigured(): boolean {
  const hasOAuth = Boolean(
    process.env.GOOGLE_OAUTH_CLIENT_ID &&
      process.env.GOOGLE_OAUTH_CLIENT_SECRET &&
      process.env.GOOGLE_OAUTH_REFRESH_TOKEN
  );
  const hasServiceAccount = Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );
  return hasOAuth || hasServiceAccount;
}

/* ------------------------------------------------------------------ */
/* Timezone helpers (no external date library needed)                  */
/* ------------------------------------------------------------------ */

/** Offset, in ms, of `timeZone` from UTC at the given instant. */
function offsetMs(instant: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const parts = dtf.formatToParts(instant);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour') % 24,
    get('minute'),
    get('second')
  );
  return asUtc - instant.getTime();
}

/** Convert a wall-clock time in `timeZone` into a real UTC instant. */
export function zonedTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string
): Date {
  const guess = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
  let result = guess - offsetMs(new Date(guess), timeZone);
  // Second pass settles DST boundaries.
  result = guess - offsetMs(new Date(result), timeZone);
  return new Date(result);
}

/** "YYYY-MM-DD" for an instant, as seen in `timeZone`. */
export function formatDateKey(instant: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
  return parts; // en-CA already yields YYYY-MM-DD
}

/** Weekday index (0 = Sunday) of a YYYY-MM-DD date string. */
export function weekdayOf(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function parseHhMm(value: string): { hour: number; minute: number } {
  const [h, m] = value.split(':').map((n) => Number(n));
  return { hour: h || 0, minute: m || 0 };
}

/** Human label like "2:30 PM" for an instant in `timeZone`. */
export function formatTimeLabel(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(instant);
}
