import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { getGoogleSheetsWebhookUrl } from './google-sheets-config';

export interface ContactsMeta {
  deletedIds: string[];
  repliedIds: string[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const META_FILE = path.join(DATA_DIR, 'contacts-meta.json');

// Ensure directory and meta file exist
function ensureMetaFile(): ContactsMeta {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(META_FILE)) {
      const defaultMeta: ContactsMeta = { deletedIds: [], repliedIds: [] };
      fs.writeFileSync(META_FILE, JSON.stringify(defaultMeta, null, 2), 'utf8');
      return defaultMeta;
    }
    const raw = fs.readFileSync(META_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
      repliedIds: Array.isArray(parsed.repliedIds) ? parsed.repliedIds : [],
    };
  } catch (err) {
    console.error('Error reading contacts-meta.json:', err);
    return { deletedIds: [], repliedIds: [] };
  }
}

function writeMetaFile(meta: ContactsMeta) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(META_FILE, JSON.stringify(meta, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing contacts-meta.json:', err);
  }
}

export async function getContactsMeta(): Promise<ContactsMeta> {
  return ensureMetaFile();
}

/**
 * Deterministically generates an ID for a contact row based on submission timestamp, email, and name.
 */
export function getContactId(row: any, index: number): string {
  if (row.id) return String(row.id);
  const time = row.submittedAt || row.createdAt || '';
  const email = (row.email || '').trim().toLowerCase();
  const name = (row.name || row.firstName || '').trim();
  const msg = (row.message || row.subject || '').trim().slice(0, 40);

  if (time || email || name || msg) {
    const raw = `${time}|${email}|${name}|${msg}`;
    const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 16);
    return `c_${hash}`;
  }
  return `c_row_${index}`;
}

/**
 * Marks or unmarks a single contact as replied.
 */
export async function markContactRepliedServer(id: string, replied: boolean): Promise<boolean> {
  const meta = ensureMetaFile();
  const set = new Set(meta.repliedIds);

  if (replied) {
    set.add(id);
  } else {
    set.delete(id);
  }

  meta.repliedIds = Array.from(set);
  writeMetaFile(meta);

  // Only notify webhook if Apps Script is configured with action handlers
  if (process.env.GOOGLE_SHEETS_SYNC_ACTIONS === 'true') {
    await syncWebhook({
      action: 'updateStatus',
      sheetName: 'Sheet1',
      id,
      status: replied ? 'replied' : 'pending',
    }).catch((error) => console.error('Could not sync contact status to Google Sheets:', error));
  }

  return true;
}

/**
 * Marks or unmarks multiple contacts as replied in bulk.
 */
export async function markMultipleContactsRepliedServer(ids: string[], replied: boolean): Promise<boolean> {
  if (!ids || ids.length === 0) return true;

  const meta = ensureMetaFile();
  const set = new Set(meta.repliedIds);

  ids.forEach((id) => {
    if (replied) {
      set.add(id);
    } else {
      set.delete(id);
    }
  });

  meta.repliedIds = Array.from(set);
  writeMetaFile(meta);

  if (process.env.GOOGLE_SHEETS_SYNC_ACTIONS === 'true') {
    await syncWebhook({
      action: 'bulkUpdateStatus',
      sheetName: 'Sheet1',
      ids,
      status: replied ? 'replied' : 'pending',
    }).catch((error) => console.error('Could not sync contact statuses to Google Sheets:', error));
  }

  return true;
}

/**
 * Deletes one or more contacts by ID.
 */
export async function deleteContactsServer(ids: string[]): Promise<boolean> {
  const uniqueIds = Array.from(new Set((ids || []).map(String).filter(Boolean)));
  if (uniqueIds.length === 0) return true;

  // Delete from the source of truth first. Do not leave a local-only tombstone
  // when Apps Script could not confirm the corresponding sheet deletion.
  const result = await syncWebhook({
    action: 'deleteContacts',
    sheetName: 'Sheet1',
    ids: uniqueIds,
  });

  const deletedCount = Number(result.deletedCount);
  if (deletedCount !== uniqueIds.length) {
    throw new Error(
      `Google Sheets confirmed deletion of ${Number.isFinite(deletedCount) ? deletedCount : 0} of ${uniqueIds.length} contact messages. Update the deployed Apps Script and try again.`
    );
  }

  const meta = ensureMetaFile();
  const deletedSet = new Set(meta.deletedIds);
  const repliedSet = new Set(meta.repliedIds);

  uniqueIds.forEach((id) => {
    deletedSet.add(id);
    repliedSet.delete(id);
  });

  meta.deletedIds = Array.from(deletedSet);
  meta.repliedIds = Array.from(repliedSet);
  writeMetaFile(meta);

  return true;
}

/**
 * Replays local deletion tombstones to the sheet. This repairs deletions made
 * before remote syncing was enabled; already-absent rows are safe to ignore.
 */
export async function syncPreviouslyDeletedContactsServer(): Promise<void> {
  const ids = Array.from(new Set(ensureMetaFile().deletedIds.filter(Boolean)));
  if (ids.length === 0) return;

  await syncWebhook({
    action: 'deleteContacts',
    sheetName: 'Sheet1',
    ids,
    allowMissing: true,
  });
}

/** Send an action and validate both the HTTP response and Apps Script JSON. */
async function syncWebhook(payload: Record<string, any>): Promise<Record<string, any>> {
  let response: Response;
  try {
    response = await fetch(getGoogleSheetsWebhookUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {
      throw new Error('Could not reach Google Sheets. Check the webhook URL and try again.');
    });
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error('Could not reach Google Sheets. Check the webhook URL and try again.');
  }

  const responseText = await response.text();
  if (!response.ok) {
    throw new Error(`Google Sheets webhook returned HTTP ${response.status}.`);
  }

  let result: Record<string, any>;
  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error('Google Sheets returned an unreadable response. Update the deployed Apps Script and try again.');
  }

  if (!result || result.status !== 'success') {
    throw new Error(result?.message || 'Google Sheets did not confirm the requested change.');
  }

  return result;
}
