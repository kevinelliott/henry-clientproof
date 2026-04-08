import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, plan } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // Offline mode if Supabase not configured or placeholder
    if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("placeholder")) {
      console.log(`[Waitlist] Offline mode — email: ${email}, plan: ${plan}`);
      return NextResponse.json({ message: "Saved (offline mode)" });
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/clientproof_waitlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": supabaseKey,
        "Authorization": `Bearer ${supabaseKey}`,
        "Prefer": "return=minimal",
      },
      body: JSON.stringify({
        email,
        plan: plan || "starter",
        created_at: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[Waitlist] Supabase error:", errorText);
      // Still return success — don't block signups due to infra issues
      return NextResponse.json({ message: "Saved (offline mode)" });
    }

    return NextResponse.json({ message: "Successfully joined waitlist!" });
  } catch (err) {
    console.error("[Waitlist] Unexpected error:", err);
    return NextResponse.json({ message: "Saved (offline mode)" });
  }
}
