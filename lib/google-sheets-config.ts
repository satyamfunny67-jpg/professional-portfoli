/** Shared webhook URL so sheet reads, writes, and admin actions use one endpoint. */
const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyuvPXocx-pwFGpwpNRw3EIWNDewhb1XC8pV5opWYqEHLM0zP1ViG6G8OBdmhwgGxsc/exec';

export function getGoogleSheetsWebhookUrl(): string {
  return process.env.GOOGLE_SHEETS_WEBHOOK_URL || DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;
}
