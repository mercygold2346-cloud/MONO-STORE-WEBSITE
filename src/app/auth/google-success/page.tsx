"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function GoogleSuccessPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Completing Google sign-in...");

  useEffect(() => {
    let cancelled = false;

    const completeGoogleSignIn = async () => {
      // Session cookie may not be readable immediately after redirect; retry briefly.
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const res = await fetch("/api/auth/google-token", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });
        const data = (await res.json()) as { token?: string; user?: unknown; message?: string };

        if (res.ok && data.token) {
          if (cancelled) return;
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          window.dispatchEvent(new Event("auth-changed"));
          router.replace("/products");
          return;
        }

        // Retry only for transient unauthorized/session-init timing.
        if (res.status !== 401 || attempt === 4) {
          throw new Error(data.message ?? "Google authentication failed.");
        }

        await new Promise((resolve) => setTimeout(resolve, 450));
      }
    };

    completeGoogleSignIn().catch((error) => {
      if (cancelled) return;
      setMessage(error instanceof Error ? error.message : "Google authentication failed.");
    });

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 text-center">
      <p className="text-sm">{message}</p>
    </section>
  );
}
