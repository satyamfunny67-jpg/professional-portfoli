/** Shared webhook URL so sheet reads, writes, and admin actions use one endpoint. */
const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxHZWQXwKPdUdrEg_3-dkF1E6vxu7lVIHoFCSbo9i7fUboN7Lbz6MB7BJgJXc7f_I5XsQ/exec';

export function getGoogleSheetsWebhookUrl(): string {
  return process.env.GOOGLE_SHEETS_WEBHOOK_URL || DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;
}
