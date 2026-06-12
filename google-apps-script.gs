/**
 * TUSHTI BEVERAGES — Google Sheets + Email handler
 * ------------------------------------------------------------------
 * This script receives form submissions from the Tushti website,
 * saves them to the right tab in this Google Sheet (creating the tab
 * and bold header row automatically), and emails you a notification.
 *
 * SETUP (one time):
 *  1. Create a Google Sheet (sheets.new).
 *  2. Extensions → Apps Script. Delete any sample code and paste THIS file.
 *  3. Set NOTIFY_EMAIL below to the address that should receive leads.
 *  4. Click Deploy → New deployment → type "Web app".
 *       - Execute as: Me
 *       - Who has access: Anyone
 *     Copy the Web app URL it gives you (ends with /exec).
 *  5. In the website project, put that URL in .env.local:
 *       GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/XXXX/exec"
 *  6. Redeploy the website (or restart `npm run dev`).
 *
 * To test quickly: open the deployed /exec URL in a browser — it should
 * return {"ok":true,"status":"Tushti lead endpoint is live"}.
 */

const NOTIFY_EMAIL = "hello@tushti.in"; // <-- CHANGE to your email (e.g. tushtibeverages@gmail.com)

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const type = String(data.type || "contact").toLowerCase();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const timestamp = new Date();

    let sheetName, headers, row;

    if (type === "contact") {
      sheetName = "Contact Messages";
      headers = ["Timestamp", "Name", "Email", "Mobile", "Subject", "Message"];
      row = [timestamp, data.name, data.email, data.mobile, data.subject, data.message];
    } else {
      sheetName = type === "retailer" ? "Retailer Leads" : "Distributor Leads";
      headers = ["Timestamp", "Name", "Mobile", "City", "State", "Business Type", "Message"];
      row = [timestamp, data.name, data.mobile, data.city, data.state, data.businessType, data.message || ""];
    }

    // Get or create the tab, with a bold frozen header row
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#FF6B00").setFontColor("#ffffff");
      sheet.setFrozenRows(1);
      sheet.autoResizeColumns(1, headers.length);
    }

    sheet.appendRow(row);

    // Email notification
    const subject = "New " + sheetName.replace(/s$/, "") + ": " + (data.name || "Unknown");
    const bodyLines = headers.map(function (h, i) { return h + ": " + (row[i] || "—"); });
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: subject,
      body: "A new submission was received on the Tushti website:\n\n" + bodyLines.join("\n"),
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Lets you verify the deployment by opening the URL in a browser.
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: "Tushti lead endpoint is live" }))
    .setMimeType(ContentService.MimeType.JSON);
}
