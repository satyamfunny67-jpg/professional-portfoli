# Google Apps Script Setup & Webhook

Use the copy-ready script at [`google-apps-script/Code.gs`](google-apps-script/Code.gs) as the code for your portfolio's Google Sheets webhook.

---

## 📑 Tabs Managed Automatically

The Google Apps Script manages 4 dedicated tabs in your Google Spreadsheet:

1. **`Sheet1`** (or your custom contact tab): Contact form transmissions with `submittedAt`, `name`, `email`, `mobile`, `subject`, `message`, `source`, and `status`.
2. **`Visitors`**: Live visitor analytics (`timestamp`, `ip`, `city`, `region`, `country`, `browser`, `os`, `device`, `page`, `referrer`).
3. **`Bookings`**: Meeting consultation bookings with attendee details, business goals, budget, time, Google Meet links, payment IDs, and status.
4. **`Coupons`**: Promotional codes, 100% free waivers, discount types (`percent` / `flat`), values, usage limits, redemptions (`usedCount`), and active status.

---

## 🚀 How to Install or Update the Apps Script

1. Open your Google Sheet connected to the portfolio.
2. In the top menu, click **Extensions → Apps Script**.
3. Replace all code in the script editor (`Code.gs`) with the complete code from [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and click **Save** (💾 icon).
4. Click **Deploy → Manage deployments**.
5. Click the **Pencil (Edit)** icon on your active Web App deployment.
6. In the **Version** dropdown, select **New version**, then click **Deploy**.
7. Ensure settings:
   - **Execute as**: *Me (your Google account)*
   - **Who has access**: *Anyone* (required for server-to-server webhooks from your website).
8. In your Admin Panel (**Mission Control**), click **Sync Sheets** to initialize and synchronize all coupons, contacts, and meetings!
