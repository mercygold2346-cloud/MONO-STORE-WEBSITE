import { NextResponse } from "next/server";

function hasValue(value: string | undefined) {
  return Boolean(value && value.trim().length > 0);
}

export async function GET() {
  const nextAuthUrl = process.env.NEXTAUTH_URL;
  const nextAuthSecret = process.env.NEXTAUTH_SECRET;
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

  const checks = {
    NEXTAUTH_URL: hasValue(nextAuthUrl),
    NEXTAUTH_SECRET: hasValue(nextAuthSecret),
    GOOGLE_CLIENT_ID: hasValue(googleClientId),
    GOOGLE_CLIENT_SECRET: hasValue(googleClientSecret),
  };

  const missing = Object.entries(checks)
    .filter(([, ok]) => !ok)
    .map(([name]) => name);

  const nextAuthUrlValue = (nextAuthUrl ?? "").trim();
  const expectedGoogleCallback = nextAuthUrlValue
    ? `${nextAuthUrlValue.replace(/\/$/, "")}/api/auth/callback/google`
    : null;

  return NextResponse.json({
    ok: missing.length === 0,
    checks,
    missing,
    nextAuthUrl: nextAuthUrlValue || null,
    expectedGoogleCallback,
    // Never expose secrets; return only length metadata.
    googleClientIdLength: (googleClientId ?? "").trim().length,
    googleClientSecretLength: (googleClientSecret ?? "").trim().length,
    nextAuthSecretLength: (nextAuthSecret ?? "").trim().length,
  });
}
