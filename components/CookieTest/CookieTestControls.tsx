"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button/Button";

type SameSite = "none" | "lax" | "strict";

export default function CookieTestControls({ cookieName }: { cookieName: string }) {
  const router = useRouter();
  const [sameSite, setSameSite] = useState<SameSite>("none");
  const [secure, setSecure] = useState(true);
  const [httpOnly, setHttpOnly] = useState(false);
  const [busy, setBusy] = useState(false);

  const header = [
    `${cookieName}=granted`,
    "Path=/",
    `SameSite=${sameSite[0].toUpperCase()}${sameSite.slice(1)}`,
    secure ? "Secure" : null,
    httpOnly ? "HttpOnly" : null,
    "Max-Age=86400",
  ]
    .filter(Boolean)
    .join("; ");

  async function call(method: "POST" | "DELETE") {
    setBusy(true);
    await fetch("/api/cookie-test", {
      method,
      headers: { "Content-Type": "application/json" },
      body: method === "POST" ? JSON.stringify({ sameSite, secure, httpOnly }) : undefined,
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          SameSite
          <select
            className="rounded border px-2 py-1"
            value={sameSite}
            onChange={(e) => setSameSite(e.target.value as SameSite)}
          >
            <option value="none">None</option>
            <option value="lax">Lax</option>
            <option value="strict">Strict</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={secure} onChange={(e) => setSecure(e.target.checked)} />
          Secure
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={httpOnly} onChange={(e) => setHttpOnly(e.target.checked)} />
          HttpOnly
        </label>
      </div>
      <pre className="overflow-x-auto rounded bg-muted p-3 text-xs">Set-Cookie: {header}</pre>
      <div className="flex gap-3">
        <Button disabled={busy} onClick={() => call("POST")}>Set cookie</Button>
        <Button variant="outline" disabled={busy} onClick={() => call("DELETE")}>Clear cookie</Button>
      </div>
    </div>
  );
}
