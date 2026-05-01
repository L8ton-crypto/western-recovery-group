import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Minimum validation
    const required = ["name", "phone"];
    for (const f of required) {
      if (!data?.[f] || typeof data[f] !== "string") {
        return NextResponse.json({ ok: false, error: `Missing ${f}` }, { status: 400 });
      }
    }

    // For now: log + return ok. Wire to email provider (Resend, Postmark) in prod.
    console.log("[quote-request]", JSON.stringify(data));

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[quote-request:error]", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
