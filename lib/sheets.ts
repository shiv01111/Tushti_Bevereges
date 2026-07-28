/**
 * Forwards a form submission to the Google Apps Script web app, which appends
 * the row to the connected Google Sheet and sends an email notification.
 *
 * Configure the deployed Apps Script URL in `.env.local`:
 *   GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/XXXX/exec"
 *
 * If the URL is not set, the submission is logged to the server console so the
 * form still "works" in development without any external setup.
 */
export type LeadType = "distributor" | "retailer" | "contact";

const DEFAULT_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzba7C9mrhRrQQvkgEBVXV2mF6psfQxUHOV4y2BCujE8v_u-8OWSHNH_7pfuLlGAtuJ_Q/exec";

export async function forwardToSheet(
  type: LeadType,
  data: Record<string, unknown>
): Promise<{ ok: boolean; reason?: string }> {
  const envUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const url =
    envUrl && !envUrl.includes("REPLACE_WITH_YOUR_DEPLOYMENT_ID")
      ? envUrl
      : DEFAULT_WEBHOOK_URL;

  if (!url) {
    console.warn(
      `[sheets] GOOGLE_SHEET_WEBHOOK_URL not configured in environment — logging ${type} submission only:`,
      data
    );
    return { ok: false, reason: "not-configured" };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...data, submittedAt: new Date().toISOString() }),
      // Apps Script responds with a redirect to googleusercontent.com; follow it.
      redirect: "follow",
    });

    if (!res.ok) {
      console.error(`[sheets] Apps script HTTP error ${res.status}:`, res.statusText);
      return { ok: false, reason: `http-${res.status}` };
    }

    const text = await res.text();
    try {
      const json = JSON.parse(text);
      if (!json.ok) {
        console.error("[sheets] Apps script returned error:", json.error);
        return { ok: false, reason: json.error || "apps-script-error" };
      }
    } catch {
      if (text.includes("<!DOCTYPE html>") || text.includes("<html")) {
        console.error(
          "[sheets] Received HTML instead of JSON from Apps Script. " +
          "Please verify that 'Who has access' is set to 'Anyone' in your Google Apps Script deployment settings."
        );
        return { ok: false, reason: "permission-denied-or-html-response" };
      }
    }

    return { ok: true };
  } catch (err) {
    console.error("[sheets] Failed to forward submission:", err);
    return { ok: false, reason: "request-failed" };
  }
}
