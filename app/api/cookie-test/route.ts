import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "builder_access_test";
const SAME_SITE = ["none", "lax", "strict"] as const;

export async function POST(request: NextRequest) {
  const body = await request.json();
  const sameSite = SAME_SITE.includes(body.sameSite) ? body.sameSite : "none";
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "granted", {
    path: "/",
    sameSite,
    secure: Boolean(body.secure),
    httpOnly: Boolean(body.httpOnly),
    maxAge: 60 * 60 * 24,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0, sameSite: "none", secure: true });
  return res;
}
