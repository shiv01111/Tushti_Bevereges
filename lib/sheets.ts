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

export async function forwardToSheet(
  type: LeadType,
  data: Record<string, unknown>
): Promise<{ ok: boolean; reason?: string }> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!url) {
    console.warn(
      `[sheets] GOOGLE_SHEET_WEBHOOK_URL not configured — logging ${type} submission only:`,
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
    return { ok: res.ok };
  } catch (err) {
    console.error("[sheets] Failed to forward submission:", err);
    return { ok: false, reason: "request-failed" };
  }
}
