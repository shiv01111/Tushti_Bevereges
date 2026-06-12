# Form submissions → Google Sheet + Email

The Distributor, Retailer, and Contact forms save every submission to a Google
Sheet and email you a notification. No paid service or API key is required —
it uses a Google Apps Script web app tied to your own Sheet.

## How it works

```
Website form  →  /api/{distributor-lead | retailer-lead | contact}  →  Apps Script  →  Google Sheet + Email
```

The browser only talks to your own site (`/api/...`). The server then forwards
the data to your Apps Script URL, so there are no CORS issues and no secrets in
the browser.

## One-time setup (~5 minutes)

1. Go to <https://sheets.new> and create a Google Sheet (name it e.g. "Tushti Leads").
2. In that sheet: **Extensions → Apps Script**.
3. Delete the sample code, then paste the entire contents of
   [`google-apps-script.gs`](./google-apps-script.gs).
4. Change `NOTIFY_EMAIL` at the top to the address that should receive leads
   (e.g. your Gmail). Save (💾).
5. **Deploy → New deployment → select type "Web app"**:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   - Click **Deploy**, authorize when prompted, and copy the **Web app URL**
     (it ends with `/exec`).
6. Quick test: open that `/exec` URL in a browser — you should see
   `{"ok":true,"status":"Tushti lead endpoint is live"}`.
7. In the website project, create a file named **`.env.local`** (copy
   `.env.example`) and set:
   ```
   GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/XXXX/exec"
   ```
8. Restart the dev server (`npm run dev`) or redeploy.

That's it. Submitting any form now:
- creates the tab + bold header row automatically (Distributor Leads /
  Retailer Leads / Contact Messages),
- appends the submission with a timestamp,
- emails `NOTIFY_EMAIL`.

## Sheet columns

| Tab | Columns |
|-----|---------|
| Distributor Leads | Timestamp, Name, Mobile, City, State, Business Type, Message |
| Retailer Leads | Timestamp, Name, Mobile, City, State, Business Type, Message |
| Contact Messages | Timestamp, Name, Email, Mobile, Subject, Message |

## Note

If `GOOGLE_SHEET_WEBHOOK_URL` is not set, forms still submit successfully and
the data is logged to the server console — so local development works with no
setup. Configure the URL when you're ready to capture real leads.
