import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { getGoogleSheetsWebhookUrl } from './google-sheets-config';

export interface BookingsMeta {
  deletedIds: string[];
  statusOverrides: Record<string, 'pending' | 'completed'>;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const META_FILE = path.join(DATA_DIR, 'bookings-meta.json');

function ensureMetaFile(): BookingsMeta {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(META_FILE)) {
      const defaultMeta: BookingsMeta = { deletedIds: [], statusOverrides: {} };
      fs.writeFileSync(META_FILE, JSON.stringify(defaultMeta, null, 2), 'utf8');
      return defaultMeta;
    }
    const raw = fs.readFileSync(META_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
      statusOverrides: parsed.statusOverrides && typeof parsed.statusOverrides === 'object' ? parsed.statusOverrides : {},
    };
  } catch (err) {
    console.error('Error reading bookings-meta.json:', err);
    return { deletedIds: [], statusOverrides: {} };
  }
}

function writeMetaFile(meta: BookingsMeta) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(META_FILE, JSON.stringify(meta, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing bookings-meta.json:', err);
  }
}

export async function getBookingsMeta(): Promise<BookingsMeta> {
  return ensureMetaFile();
}

/**
 * Generates a consistent, deterministic ID for a booking row.
 */
export function getBookingId(row: any, index: number): string {
  if (row.id && String(row.id).trim()) {
    return String(row.id).trim();
  }
  const email = String(row.email || '').trim().toLowerCase();
  const start = String(row.start || row.scheduledStart || '').trim();
  const bookedAt = String(row.bookedAt || row.createdAt || '').trim();
  const name = String(row.name || '').trim();

  if (email || start || bookedAt || name) {
    const raw = `${email}|${start}|${bookedAt}|${name}`;
    const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 16);
    return `bk_${hash}`;
  }
  return `bk_row_${index}`;
}

/**
 * Updates status of a booking in metadata store and syncs to Google Sheets.
 */
export async function markBookingStatusServer(
  id: string,
  status: 'pending' | 'completed',
  identifier?: { start?: string; email?: string; bookedAt?: string }
): Promise<boolean> {
  const meta = ensureMetaFile();
  meta.statusOverrides[id] = status;
  writeMetaFile(meta);

  // Sync to Google Sheets webhook
  try {
    await syncBookingWebhook({
      action: 'updateBookingStatus',
      sheetName: 'Bookings',
      id,
      status,
      identifier,
    });
  } catch (error) {
    console.warn('Could not sync booking status to Google Sheets immediately:', error);
  }

  return true;
}

/**
 * Updates multiple bookings status in bulk.
 */
export async function markMultipleBookingsStatusServer(
  ids: string[],
  status: 'pending' | 'completed'
): Promise<boolean> {
  if (!ids || ids.length === 0) return true;

  const meta = ensureMetaFile();
  ids.forEach((id) => {
    meta.statusOverrides[id] = status;
  });
  writeMetaFile(meta);

  try {
    await syncBookingWebhook({
      action: 'bulkUpdateBookingStatus',
      sheetName: 'Bookings',
      ids,
      status,
    });
  } catch (error) {
    console.warn('Could not sync bulk booking statuses to Google Sheets:', error);
  }

  return true;
}

/**
 * Deletes one or more bookings from metadata store and Google Sheets.
 */
export async function deleteBookingsServer(
  ids: string[],
  identifier?: { start?: string; email?: string; bookedAt?: string }
): Promise<boolean> {
  const uniqueIds = Array.from(new Set((ids || []).map(String).filter(Boolean)));
  if (uniqueIds.length === 0 && !identifier) return true;

  // Sync to Google Sheets
  try {
    await syncBookingWebhook({
      action: 'deleteBooking',
      sheetName: 'Bookings',
      id: uniqueIds[0] || '',
      ids: uniqueIds,
      identifier,
    });
  } catch (error) {
    console.warn('Google Sheets deletion request error (persisting locally):', error);
  }

  // Update local metadata tombstones so meeting is permanently hidden in admin panel
  const meta = ensureMetaFile();
  const deletedSet = new Set(meta.deletedIds);

  uniqueIds.forEach((id) => {
    deletedSet.add(id);
    delete meta.statusOverrides[id];
  });

  meta.deletedIds = Array.from(deletedSet);
  writeMetaFile(meta);

  return true;
}

/**
 * Replays deletion tombstones to Google Sheet if needed.
 */
export async function syncPreviouslyDeletedBookingsServer(): Promise<void> {
  const ids = Array.from(new Set(ensureMetaFile().deletedIds.filter(Boolean)));
  if (ids.length === 0) return;

  try {
    await syncBookingWebhook({
      action: 'deleteBookings',
      sheetName: 'Bookings',
      ids,
      allowMissing: true,
    });
  } catch (error) {
    console.warn('Could not sync previously deleted bookings to Google Sheets:', error);
  }
}

/** Helper to call the Google Sheets Webhook for bookings */
async function syncBookingWebhook(payload: Record<string, any>): Promise<Record<string, any>> {
  let response: Response;
  try {
    response = await fetch(getGoogleSheetsWebhookUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error('Could not reach Google Sheets. Check webhook URL and try again.');
  }

  const responseText = await response.text();
  if (!response.ok) {
    throw new Error(`Google Sheets webhook returned HTTP ${response.status}.`);
  }

  let result: Record<string, any>;
  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error('Google Sheets returned an unreadable response.');
  }

  return result;
}
