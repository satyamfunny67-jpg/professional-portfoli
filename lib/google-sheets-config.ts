/** Shared webhook URL so sheet reads, writes, and admin actions use one endpoint. */
const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzKlQuLJ4K9agPWldqeOpHeeq9J-H1CxCCpNP6rUGWyDZTeMYkOS9J-6laOo6KeGl6bhA/exec';

export function getGoogleSheetsWebhookUrl(): string {
  return process.env.GOOGLE_SHEETS_WEBHOOK_URL || DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;
}
