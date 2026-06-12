import { NextRequest, NextResponse } from "next/server";
import { forwardToSheet } from "@/lib/sheets";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await forwardToSheet("distributor", body);
    console.log("[Distributor Lead]", new Date().toISOString(), { saved: result.ok });
    return NextResponse.json({ success: true, saved: result.ok });
  } catch {
    return NextResponse.json({ error: "Failed to process lead" }, { status: 500 });
  }
}
