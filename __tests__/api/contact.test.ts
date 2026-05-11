/**
 * Unit tests for POST /api/contact
 *
 * Mocks:
 * - `resend` package → avoids real email sends
 * - process.env → injects required env vars
 *
 * All tests use NextRequest from "next/server" (node test environment).
 */

import { NextRequest } from "next/server";

// --- Mock Resend before importing the route ---
const mockSend = jest.fn().mockResolvedValue({ id: "mock-id" });
jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: { send: mockSend },
  })),
}));

// Set required env vars before importing the route module
process.env.RESEND_API_KEY = "re_test_key";
process.env.CONTACT_EMAIL = "test@example.com";

// Import AFTER mocks are in place
import { POST } from "../../app/api/contact/route";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function makeRequest(
  body: Record<string, unknown>,
  ip = "127.0.0.1"
): NextRequest {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

const validBody = {
  name: "Jane Smith",
  phone: "07700 900000",
  message: "Please fix my boiler.",
};

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("POST /api/contact — input validation", () => {
  test("returns 400 when name is missing", async () => {
    const req = makeRequest({ phone: "07700 900000", message: "Hello" });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/name/i);
  });

  test("returns 400 when phone is missing", async () => {
    const req = makeRequest({ name: "Jane Smith", message: "Hello" });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/phone/i);
  });

  test("returns 400 when phone is invalid format", async () => {
    const req = makeRequest({ name: "Jane Smith", phone: "not-valid!", message: "Hello" });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/invalid phone/i);
  });

  test("returns 400 when message is missing", async () => {
    const req = makeRequest({ name: "Jane Smith", phone: "07700 900000" });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/message/i);
  });

  test("returns 400 when body is not valid JSON", async () => {
    const req = new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "127.0.0.2",
      },
      body: "not-json{{",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});

describe("POST /api/contact — successful submission", () => {
  beforeEach(() => {
    mockSend.mockClear();
  });

  test("returns 200 and calls Resend with valid body", async () => {
    const req = makeRequest(validBody, "10.0.0.1");
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(mockSend).toHaveBeenCalledTimes(1);
  });

  test("email field is optional — succeeds without it", async () => {
    const req = makeRequest(
      { name: "Jane Smith", phone: "07700 900000", message: "Help needed" },
      "10.0.0.2"
    );
    const res = await POST(req);
    expect(res.status).toBe(200);
  });

  test("sanitises HTML tags from input before sending", async () => {
    const req = makeRequest(
      {
        name: "<script>alert(1)</script>Jane",
        phone: "07700 900000",
        message: "Normal message",
      },
      "10.0.0.3"
    );
    const res = await POST(req);
    expect(res.status).toBe(200);
    // Check the sanitised name was used in the email text
    const callArgs = mockSend.mock.calls[0][0];
    expect(callArgs.text).toContain("Jane");
    expect(callArgs.text).not.toContain("<script>");
  });
});

describe("POST /api/contact — rate limiting", () => {
  // Use a unique IP per test file run to avoid state bleed from other tests
  const rateLimitIp = "192.168.99.99";

  beforeEach(() => {
    mockSend.mockResolvedValue({ id: "mock-id" });
  });

  test("allows first 5 requests from same IP", async () => {
    for (let i = 0; i < 5; i++) {
      const req = makeRequest(validBody, rateLimitIp);
      const res = await POST(req);
      expect(res.status).toBe(200);
    }
  });

  test("blocks 6th request from same IP with 429", async () => {
    // 5 requests from prior test already consumed the limit for rateLimitIp
    const req = makeRequest(validBody, rateLimitIp);
    const res = await POST(req);
    expect(res.status).toBe(429);
    const body = await res.json();
    expect(body.error).toMatch(/too many requests/i);
  });
});

describe("POST /api/contact — Resend error handling", () => {
  test("returns 500 and does not expose internal error when Resend throws", async () => {
    // Suppress expected console.error — the route logs the error internally (correct behaviour)
    const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    mockSend.mockRejectedValueOnce(new Error("Resend internal error — DO NOT EXPOSE"));
    const req = makeRequest(validBody, "172.16.0.1");
    const res = await POST(req);
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error).not.toMatch(/Resend/i);
    expect(body.error).not.toMatch(/internal error/i);
    consoleSpy.mockRestore();
  });
});
