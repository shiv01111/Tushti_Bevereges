/**
 * TUSHTI BEVERAGES — Google Sheets + Branded HTML Email Handler
 * ------------------------------------------------------------------
 * Receives form submissions from the Tushti website, appends them to
 * the correct Google Sheet tab, and emails an HTML notification to:
 * - Tushtibeverages26@gmail.com
 * - harshhindocha29@gmail.com
 * - shivambhayani04@gmail.com
 */

const NOTIFY_EMAIL = "Tushtibeverages26@gmail.com, harshhindocha29@gmail.com, shivambhayani04@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const type = String(data.type || "contact").toLowerCase();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const timestamp = new Date();
    const formattedDate = Utilities.formatDate(timestamp, "Asia/Kolkata", "dd MMM yyyy 'at' hh:mm a");

    let sheetName, headers, row, fields;

    if (type === "contact") {
      sheetName = "Contact Messages";
      headers = ["Timestamp", "Name", "Email", "Mobile", "Subject", "Message"];
      row = [timestamp, data.name, data.email, data.mobile, data.subject, data.message];
      fields = [
        { label: "Full Name", value: data.name },
        { label: "Email Address", value: data.email, isEmail: true },
        { label: "Mobile Number", value: data.mobile, isTel: true },
        { label: "Subject", value: data.subject },
        { label: "Message", value: data.message },
      ];
    } else {
      sheetName = type === "retailer" ? "Retailer Leads" : "Distributor Leads";
      headers = ["Timestamp", "Name", "Mobile", "City", "State", "Business Type", "Message"];
      row = [timestamp, data.name, data.mobile, data.city, data.state, data.businessType, data.message || ""];
      fields = [
        { label: "Full Name", value: data.name },
        { label: "Mobile Number", value: data.mobile, isTel: true },
        { label: "City", value: data.city },
        { label: "State", value: data.state },
        { label: "Business Type", value: data.businessType },
        { label: "Message / Note", value: data.message || "—" },
      ];
    }

    // Save row to Google Sheet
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

    // Email Subject
    const leadTitle = sheetName.replace(/s$/, "");
    const subject = "🍊 New " + leadTitle + ": " + (data.name || "Inquiry");

    // Plain text fallback
    const bodyLines = fields.map(function(f) { return f.label + ": " + (f.value || "—"); });
    const plainBody = "New Inquiry Received on Tushti Website\n\nSubmitted on: " + formattedDate + "\n\n" + bodyLines.join("\n");

    // HTML Email Template matching Tushti Beverages Business Card Branding
    let rowsHtml = "";
    fields.forEach(function(f) {
      let valHtml = f.value ? String(f.value) : "—";
      if (f.isEmail && f.value) {
        valHtml = '<a href="mailto:' + f.value + '" style="color:#FF6B00; text-decoration:none; font-weight:600;">' + f.value + '</a>';
      } else if (f.isTel && f.value) {
        valHtml = '<a href="tel:' + f.value + '" style="color:#FF6B00; text-decoration:none; font-weight:600;">' + f.value + '</a>';
      }

      rowsHtml += `
        <tr>
          <td style="padding: 12px 16px; border-bottom: 1px solid #E5E7EB; font-weight: 600; color: #4B5563; width: 140px; background-color: #F9FAFB; vertical-align: top;">
            ${f.label}
          </td>
          <td style="padding: 12px 16px; border-bottom: 1px solid #E5E7EB; color: #111827; font-size: 15px; vertical-align: top;">
            ${valHtml}
          </td>
        </tr>
      `;
    });

    let actionButtons = "";
    if (data.mobile) {
      actionButtons += `<a href="tel:${data.mobile}" style="display:inline-block; padding: 10px 20px; background-color: #FF6B00; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: bold; margin-right: 10px; font-size: 14px;">📞 Call ${data.name || 'Customer'}</a>`;
    }
    if (data.email) {
      actionButtons += `<a href="mailto:${data.email}" style="display:inline-block; padding: 10px 20px; background-color: #111827; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px;">✉️ Email ${data.name || 'Customer'}</a>`;
    }

    const htmlBody = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
      </head>
      <body style="margin: 0; padding: 0; background-color: #F3F4F6; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F3F4F6; padding: 30px 10px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #E5E7EB;">
                
                <!-- Header with Tushti Brand Card Styling -->
                <tr>
                  <td style="background: linear-gradient(135deg, #111827 0%, #1F2937 100%); padding: 30px 40px; text-align: center; border-bottom: 4px solid #C9A227;">
                    <div style="font-size: 28px; font-weight: 900; letter-spacing: 3px; color: #C9A227; text-transform: uppercase; margin-bottom: 2px;">
                      TUSHTÍ
                    </div>
                    <div style="font-size: 13px; font-weight: 700; letter-spacing: 4px; color: #FFFFFF; text-transform: uppercase; margin-bottom: 6px;">
                      BEVERAGES
                    </div>
                    <div style="font-size: 12px; font-style: italic; color: #E5E7EB; font-family: Georgia, serif;">
                      Natures Finest Purely Refreshing
                    </div>
                    <div style="margin-top: 18px; display: inline-block; padding: 6px 16px; background-color: rgba(255, 107, 0, 0.2); border: 1px solid #FF6B00; border-radius: 20px; color: #FF9E43; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                      ✨ New ${leadTitle}
                    </div>
                  </td>
                </tr>

                <!-- Content Body -->
                <tr>
                  <td style="padding: 30px 40px;">
                    <div style="font-size: 14px; color: #6B7280; margin-bottom: 20px; font-weight: 500;">
                      📅 Submitted on: <strong style="color: #111827;">${formattedDate}</strong>
                    </div>

                    <!-- Details Table -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border: 1px solid #E5E7EB; border-radius: 8px; overflow: hidden; margin-bottom: 25px;">
                      ${rowsHtml}
                    </table>

                    <!-- Quick Call / Email Action Buttons -->
                    ${actionButtons ? `<div style="margin-top: 25px; text-align: center;">${actionButtons}</div>` : ''}
                  </td>
                </tr>

                <!-- Footer with Contact Card Address -->
                <tr>
                  <td style="background-color: #F9FAFB; padding: 20px 40px; text-align: center; border-top: 1px solid #E5E7EB; color: #6B7280; font-size: 12px; line-height: 1.6;">
                    <strong style="color: #111827;">Tushit Beverages</strong><br>
                    Somnath 2, Street No 7, Raiya Road, Rajkot, Gujarat - 360007<br>
                    📞 Contact No. 63563 96104
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const mailOptions = {
      to: NOTIFY_EMAIL,
      name: "Tushti Beverages",
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
    };

    if (data.email) {
      mailOptions.replyTo = data.email;
    }

    MailApp.sendEmail(mailOptions);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: "Tushti lead endpoint is live" }))
    .setMimeType(ContentService.MimeType.JSON);
}
