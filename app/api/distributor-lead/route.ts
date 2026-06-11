import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("[Distributor Lead]", new Date().toISOString(), body);
    // TODO: send to email/CRM
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to process lead" }, { status: 500 });
  }
}
