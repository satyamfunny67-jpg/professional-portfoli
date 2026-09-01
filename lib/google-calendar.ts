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

/** Busy blocks on the host calendar between two instants. */
export async function getBusyIntervals(timeMin: Date, timeMax: Date): Promise<BusyInterval[]> {
  if (!isCalendarConfigured()) return [];

  const calendar = getCalendarClient();
  const res = await calendar.freebusy.query({
    requestBody: {
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      timeZone: bookingConfig.timeZone,
      items: [{ id: bookingConfig.calendarId }],
    },
  });

  const calendars = res.data.calendars || {};
  const entry = calendars[bookingConfig.calendarId] || Object.values(calendars)[0];
  const busy = entry?.busy || [];

  return busy
    .filter((b) => b.start && b.end)
    .map((b) => ({ start: new Date(b.start as string).getTime(), end: new Date(b.end as string).getTime() }));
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

  const attendees: calendar_v3.Schema$EventAttendee[] = [{ email: input.email, displayName: input.name }];
  if (bookingConfig.hostEmail) {
    attendees.push({ email: bookingConfig.hostEmail, organizer: true, responseStatus: 'accepted' });
  }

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
