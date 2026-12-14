# Booking a Google Meet — setup guide

Your portfolio now has a **Book a Call** section (`#book`) where any visitor can pick a
free slot from your real Google Calendar. On confirm, the site creates a calendar event
with a **Google Meet link** and emails the invite to both of you. Before the booking is
created, the visitor must enter a one-time code sent to the email address they provided.

The section still renders and shows open slots if either integration is not configured.
Visitors need working SMTP settings to verify their email, and Google Calendar credentials
to complete the booking.

---

## What was added

| File | Purpose |
| --- | --- |
| `lib/booking-config.ts` | Availability rules + timezone maths (no date library needed) |
| `lib/google-calendar.ts` | Google auth, free/busy lookup, event + Meet creation |
| `lib/slots.ts` | Turns working hours + busy blocks into bookable slots |
| `app/api/booking/slots/route.ts` | `GET` bookable dates and per-day slots |
| `app/api/booking/route.ts` | `POST` creates the meeting |
| `app/api/booking/otp/route.ts` | Sends and verifies the email one-time code over SMTP |
| `app/api/booking/oauth/*` | One-time helper to mint your refresh token |
| `lib/booking-otp.ts` | Signs expiring verification tokens and protects OTP digests |
| `lib/google-sheets.ts` | `addBookingToSheet` / `getBookingsFromSheet` (new **Bookings** tab) |
| `public/portfolio.html` | `#book` section, styles, picker logic, nav link |
| `.env.example` | Every setting, documented |

---

## Step 1 — Create Google OAuth credentials (personal Gmail: recommended)

1. Open <https://console.cloud.google.com/> → create/select a project.
2. **APIs & Services → Library** → enable **Google Calendar API**.
3. **APIs & Services → OAuth consent screen** → External → fill the basics →
   add yourself under **Test users** (that is enough; you do not need verification).
4. **Credentials → Create credentials → OAuth client ID → Web application**.
   Authorized redirect URI:
   ```
   http://localhost:3000/api/booking/oauth/callback
   ```
   Add your production one too, e.g. `https://www.uttambhartiya.in/api/booking/oauth/callback`.
5. Copy the **Client ID** and **Client secret**.

## Step 2 — Fill `.env.local`

```bash
cp .env.example .env.local
```

```env
GOOGLE_OAUTH_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_OAUTH_CLIENT_SECRET=xxxxx
GOOGLE_OAUTH_REDIRECT_URI=http://localhost:3000/api/booking/oauth/callback
BOOKING_SETUP_SECRET=any-random-string
BOOKING_HOST_EMAIL=you@gmail.com
```

## Step 3 — Configure SMTP for email verification

Add the SMTP settings from your email provider to `.env.local`:

```env
SMTP_HOST=your-provider-smtp-host
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password-or-app-password
SMTP_FROM=you@yourdomain.com
SMTP_FROM_NAME=Uttam Bhartiya
BOOKING_OTP_SECRET=use-a-unique-random-secret-at-least-32-characters-long
```

Use the provider's SMTP credentials, which may be different from the password used
to sign in to the mailbox. Keep these values private and never commit `.env.local`.
Port `587` normally uses `SMTP_SECURE=false`; port `465` normally uses `true`.
`SMTP_FROM` should be an address your provider permits you to send from.

The code expires after 10 minutes. A visitor gets up to five code attempts, and
there is a resend cooldown and hourly sending limit. Verification is tied to the
normalized email address; editing that address invalidates the form's verified state.
Restart the dev server after changing environment variables.

## Step 4 — Mint the refresh token (once)

```bash
npm run dev
```

Visit **`http://localhost:3000/api/booking/oauth?secret=any-random-string`**, approve access,
and the callback page prints:

```env
GOOGLE_OAUTH_REFRESH_TOKEN=1//0g...
```

Paste it into `.env.local`, **delete `BOOKING_SETUP_SECRET`** (this disables the setup route),
and restart the dev server. Bookings are now live.

> If Google doesn't return a refresh token, revoke the app at
> <https://myaccount.google.com/permissions> and repeat.

### Alternative: Google Workspace service account

Only works on a Workspace domain with **domain-wide delegation** (scope
`https://www.googleapis.com/auth/calendar`), because a bare service account cannot create
Meet links:

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=bot@project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMII...\n-----END PRIVATE KEY-----\n"
GOOGLE_IMPERSONATE_EMAIL=you@yourdomain.com
```

---

## Step 5 — Tune your availability

All optional, all in `.env.local`:

| Variable | Default | Meaning |
| --- | --- | --- |
| `BOOKING_TIMEZONE` | `Asia/Kolkata` | Timezone your hours are written in |
| `BOOKING_SLOT_MINUTES` | `30` | Meeting length |
| `BOOKING_BUFFER_MINUTES` | `0` | Padding around existing events |
| `BOOKING_DAY_START` / `BOOKING_DAY_END` | `10:00` / `19:00` | Daily window |
| `BOOKING_WORKING_DAYS` | `1,2,3,4,5` | 0 = Sunday … 6 = Saturday |
| `BOOKING_DAYS_AHEAD` | `21` | How far ahead people can book |
| `BOOKING_MIN_NOTICE_MINUTES` | `120` | Earliest bookable slot from now |
| `GOOGLE_CALENDAR_ID` | `primary` | Use a dedicated calendar if you prefer |

Change the copy, perks or heading directly in the `#book` section of `public/portfolio.html`.

---

## How it protects you

- Slots already busy on your calendar are hidden (Free/Busy API — event details are never read).
- The chosen slot is **re-validated server-side** before the event is created, so a stale tab
  can't double-book you (returns `409 SLOT_TAKEN` and refreshes the grid).
- Email format, required fields and the minimum-notice rule are enforced on the server.
- A signed, short-lived verification cookie is required by the booking endpoint; the
  browser cannot confirm a booking for a different or unverified email address.
- Every confirmed booking is also appended to the **Bookings** tab of your Google Sheet via the
  existing Apps Script webhook, so you keep a record even if a calendar invite is deleted.

### Meetings in the admin panel

Confirmed bookings are mirrored into a separate **Bookings** tab and displayed in the new
**Meetings** section in `/admin`. Each qualification answer is stored in its own column,
along with attendee details, schedule, timezone, and Calendar/Meet links. The Google Apps
Script webhook creates the tab and adds any missing columns; install the updated code from
`GOOGLE_APPS_SCRIPT.md` for this layout.

---

## Deploying

Add the same environment variables in your host's dashboard (Vercel → Settings →
Environment Variables), including the SMTP and OTP settings, and add the production redirect URI to the Google OAuth client.
`BOOKING_SETUP_SECRET` should **not** exist in production.

## Quick test

```bash
curl http://localhost:3000/api/booking/slots            # dates + config
curl "http://localhost:3000/api/booking/slots?date=2026-09-04"
```
