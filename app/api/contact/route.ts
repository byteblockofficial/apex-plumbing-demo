import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// ---------------------------------------------------------------------------
// In-memory rate limiter
// 5 submissions per IP per hour. Resets on cold start — acceptable for a
// low-traffic brochure site. Use Redis (Upstash free tier) if higher volume.
// ---------------------------------------------------------------------------
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true; // allowed
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false; // blocked
  }

  entry.count += 1;
  return true; // allowed
}

// ---------------------------------------------------------------------------
// Input sanitisation — strip HTML tags and control characters
// ---------------------------------------------------------------------------
function sanitise(input: string): string {
  return input
    .replace(/<[^>]*>/g, "") // strip HTML tags
    .replace(/[\x00-\x1F\x7F]/g, "") // strip control characters
    .trim();
}

function isValidPhone(phone: string): boolean {
  return /^[\d\s()+-]{7,20}$/.test(phone);
}

// ---------------------------------------------------------------------------
// POST /api/contact
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  // --- Rate limit ---
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  // --- Env vars ---
  const apiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !recipientEmail) {
    console.error("Missing RESEND_API_KEY or CONTACT_EMAIL env vars");
    return NextResponse.json(
      { error: "Service temporarily unavailable. Please call us directly." },
      { status: 500 }
    );
  }

  // --- Parse body ---
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // --- Validate required fields ---
  const rawName = typeof body.name === "string" ? body.name : "";
  const rawPhone = typeof body.phone === "string" ? body.phone : "";
  const rawEmail = typeof body.email === "string" ? body.email : "";
  const rawMessage = typeof body.message === "string" ? body.message : "";

  if (!rawName.trim()) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!rawPhone.trim()) {
    return NextResponse.json({ error: "Phone number is required." }, { status: 400 });
  }
  if (!isValidPhone(rawPhone.trim())) {
    return NextResponse.json({ error: "Invalid phone number." }, { status: 400 });
  }
  if (!rawMessage.trim()) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  // --- Sanitise ---
  const name = sanitise(rawName);
  const phone = sanitise(rawPhone);
  const email = rawEmail ? sanitise(rawEmail) : "Not provided";
  const message = sanitise(rawMessage);

  // --- Send via Resend ---
  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: "noreply@apex-plumbing.vercel.app",
      to: recipientEmail,
      replyTo: rawEmail || undefined,
      subject: `New enquiry from ${name}`,
      text: [
        `Name:    ${name}`,
        `Phone:   ${phone}`,
        `Email:   ${email}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please call us directly." },
      { status: 500 }
    );
  }
}
