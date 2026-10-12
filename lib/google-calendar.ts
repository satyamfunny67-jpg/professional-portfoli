import { google } from 'googleapis';
import type { calendar_v3 } from 'googleapis';
import { bookingConfig, isCalendarConfigured } from './booking-config';

const SCOPES = ['https://www.googleapis.com/auth/calendar'];

/**
 * Builds an authenticated Google Calendar client.
 *
 * Two credential styles are supported:
 *  1. OAuth refresh token  — works with a normal @gmail.com account (recommended for personal use).
 *  2. Service account      — works with Google Workspace, using domain-wide delegation to
 *                            impersonate GOOGLE_IMPERSONATE_EMAIL. A plain service account
 *                            cannot create Google Meet links on a personal calendar.
 */
function getCalendarClient(): calendar_v3.Calendar {
  if (
    process.env.GOOGLE_OAUTH_CLIENT_ID &&
    process.env.GOOGLE_OAUTH_CLIENT_SECRET &&
    process.env.GOOGLE_OAUTH_REFRESH_TOKEN
  ) {
    const oauth2 = new google.auth.OAuth2(
      process.env.GOOGLE_OAUTH_CLIENT_ID,
      process.env.GOOGLE_OAUTH_CLIENT_SECRET,
      process.env.GOOGLE_OAUTH_REDIRECT_URI || 'http://localhost:3000/api/booking/oauth/callback'
    );
    oauth2.setCredentials({ refresh_token: process.env.GOOGLE_OAUTH_REFRESH_TOKEN });
    return google.calendar({ version: 'v3', auth: oauth2 });
  }

  if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY) {
    const jwt = new google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      // Private keys pasted into .env keep their literal "\n" sequences.
      key: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY.replace(/\\n/g, '\n'),
      scopes: SCOPES,
      subject: process.env.GOOGLE_IMPERSONATE_EMAIL || undefined,
    });
    return google.calendar({ version: 'v3', auth: jwt });
  }

  throw new Error('Google Calendar credentials are not configured.');
}

export interface BusyInterval {
  start: number; // epoch ms
  end: number; // epoch ms
}

interface CachedFreeBusy {
  timestamp: number;
  timeMin: number;
  timeMax: number;
  busy: BusyInterval[];
}

let freeBusyCache: CachedFreeBusy | null = null;
const FREEBUSY_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes (auto-cleared on booking)
let inFlightFreeBusyPromise: Promise<BusyInterval[]> | null = null;

export function clearFreeBusyCache() {
  freeBusyCache = null;
  inFlightFreeBusyPromise = null;
}

/** Busy blocks on the host calendar between two instants. */
export async function getBusyIntervals(timeMin: Date, timeMax: Date): Promise<BusyInterval[]> {
  if (!isCalendarConfigured()) return [];

  const reqMinMs = timeMin.getTime();
  const reqMaxMs = timeMax.getTime();

  // Fast path: return immediately from memory if within cache window
  if (
    freeBusyCache &&
    Date.now() - freeBusyCache.timestamp < FREEBUSY_CACHE_TTL_MS &&
    freeBusyCache.timeMin <= reqMinMs &&
    freeBusyCache.timeMax >= reqMaxMs
  ) {
    return freeBusyCache.busy.filter((b) => b.start < reqMaxMs && b.end > reqMinMs);
  }

  // Deduplication: if another query for the calendar horizon is already in progress, await it
  if (inFlightFreeBusyPromise) {
    try {
      const allBusy = await inFlightFreeBusyPromise;
      return allBusy.filter((b) => b.start < reqMaxMs && b.end > reqMinMs);
    } catch (_) {
      // If the in-flight query fails, continue to execute a fresh one below
    }
  }

  // Google Calendar's freebusy endpoint strictly enforces a maximum time range
  // of ~3 months (approx 90 days). If timeMax - timeMin exceeds this, Google returns:
  // "400 Bad Request: The requested time range is too long."
  // To support any booking horizon (even 100+ days) reliably and fast,
  // we split the requested window into parallel chunks of max 45 days.
  const now = Date.now();
  const horizonDays = Math.max(bookingConfig.daysAhead || 21, 21);
  const queryMinMs = Math.min(reqMinMs, now - 12 * 60 * 60 * 1000);
  const queryMaxMs = Math.max(reqMaxMs, now + (horizonDays + 2) * 24 * 60 * 60 * 1000);

  const executeFetch = async (): Promise<BusyInterval[]> => {
    const MAX_CHUNK_MS = 45 * 24 * 60 * 60 * 1000; // 45 days per request
    const chunks: { min: Date; max: Date }[] = [];
    let curStart = queryMinMs;
    while (curStart < queryMaxMs) {
      const curEnd = Math.min(curStart + MAX_CHUNK_MS, queryMaxMs);
      chunks.push({ min: new Date(curStart), max: new Date(curEnd) });
      curStart = curEnd;
    }

    const calendar = getCalendarClient();
    const chunkResponses = await Promise.all(
      chunks.map(async ({ min, max }) => {
        const res = await calendar.freebusy.query({
          requestBody: {
            timeMin: min.toISOString(),
            timeMax: max.toISOString(),
            timeZone: bookingConfig.timeZone,
            items: [{ id: bookingConfig.calendarId }],
          },
        });
        const calendars = res.data.calendars || {};
        const entry = calendars[bookingConfig.calendarId] || Object.values(calendars)[0];
        return entry?.busy || [];
      })
    );

    const allBusy: BusyInterval[] = chunkResponses
      .flat()
      .filter((b) => b.start && b.end)
      .map((b) => ({
        start: new Date(b.start as string).getTime(),
        end: new Date(b.end as string).getTime(),
      }));

    freeBusyCache = {
      timestamp: Date.now(),
      timeMin: queryMinMs,
      timeMax: queryMaxMs,
      busy: allBusy,
    };

    return allBusy;
  };

  inFlightFreeBusyPromise = executeFetch();
  try {
    const allBusy = await inFlightFreeBusyPromise;
    return allBusy.filter((b) => b.start < reqMaxMs && b.end > reqMinMs);
  } finally {
    inFlightFreeBusyPromise = null;
  }
}

export interface CreateMeetingInput {
  name: string;
  email: string;
  topic?: string;
  notes?: string;
  start: Date;
  end: Date;
}

export interface CreateMeetingResult {
  eventId: string;
  meetLink: string;
  htmlLink: string;
  start: string;
  end: string;
}

/** Creates the calendar event and attaches a Google Meet conference to it. */
export async function createMeeting(input: CreateMeetingInput): Promise<CreateMeetingResult> {
  const calendar = getCalendarClient();

  const summary = input.topic
    ? `${input.topic} — ${input.name} × ${bookingConfig.hostName}`
    : `Intro call — ${input.name} × ${bookingConfig.hostName}`;

  const descriptionLines = [
    `Booked from uttambhartiya.in`,
    ``,
    `Name: ${input.name}`,
    `Email: ${input.email}`,
  ];
  if (input.topic) descriptionLines.push(`Topic: ${input.topic}`);
  if (input.notes) descriptionLines.push('', 'Notes:', input.notes);

  // Only add the guest as an attendee — the host is already the calendar owner/organizer.
  // Adding the host as an explicit attendee with organizer:true causes Google Calendar to
  // send a confusing "invitation from unknown sender" email to the guest because the
  // invite appears to come from an API-created event rather than a real person.
  const attendees: calendar_v3.Schema$EventAttendee[] = [
    { email: input.email, displayName: input.name, responseStatus: 'needsAction' },
  ];

  const res = await calendar.events.insert({
    calendarId: bookingConfig.calendarId,
    conferenceDataVersion: 1,
    sendUpdates: 'all', // emails the invite (with the Meet link) to both sides
    requestBody: {
      summary,
      description: descriptionLines.join('\n'),
      start: { dateTime: input.start.toISOString(), timeZone: bookingConfig.timeZone },
      end: { dateTime: input.end.toISOString(), timeZone: bookingConfig.timeZone },
      attendees,
      guestsCanModify: false,
      guestsCanSeeOtherGuests: true,
      transparency: 'opaque',
      visibility: 'default',
      status: 'confirmed',
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 60 },
          { method: 'popup', minutes: 10 },
        ],
      },
      conferenceData: {
        createRequest: {
          requestId: `book-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
    },
  });

  clearFreeBusyCache();

  const event = res.data;
  const meetLink =
    event.hangoutLink ||
    event.conferenceData?.entryPoints?.find((e) => e.entryPointType === 'video')?.uri ||
    '';

  return {
    eventId: event.id || '',
    meetLink,
    htmlLink: event.htmlLink || '',
    start: event.start?.dateTime || input.start.toISOString(),
    end: event.end?.dateTime || input.end.toISOString(),
  };
}
