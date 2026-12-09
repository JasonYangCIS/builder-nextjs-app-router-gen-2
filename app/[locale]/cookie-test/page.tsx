import type { Metadata } from "next";
import { cookies } from "next/headers";
import CookieTestControls from "@/components/CookieTest/CookieTestControls";

export const metadata: Metadata = { title: "Cookie Test" };
export const dynamic = "force-dynamic";

const COOKIE_NAME = "builder_access_test";

export default async function CookieTestPage() {
  const jar = await cookies();
  const hasCookie = jar.get(COOKIE_NAME)?.value === "granted";

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Cookie access test</h1>
      <p className="text-sm text-muted-foreground">
        Server-side check for cookie <code>{COOKIE_NAME}</code>. Open this route inside a Builder
        preview to see whether the cookie is sent with the request.
      </p>
      <CookieTestControls cookieName={COOKIE_NAME} />
      <section className="rounded border p-4">
        {hasCookie ? (
          <p className="text-green-600">Cookie detected: protected content is visible.</p>
        ) : (
          <p className="text-red-600">Cookie not detected: access denied.</p>
        )}
      </section>
    </main>
  );
}
