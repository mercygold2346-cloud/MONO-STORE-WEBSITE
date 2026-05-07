"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { apiRequest } from "@/lib/api";

export default function CheckoutSuccessClient() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [message, setMessage] = useState("");
  const [isConfirming, setIsConfirming] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  async function confirmPayment() {
    if (!sessionId) {
      setMessage("Missing checkout session. Please contact support.");
      return;
    }
    setIsConfirming(true);
    setMessage("");
    try {
      const result = await apiRequest<{ message?: string }>(
        "/checkout/confirm",
        {
          method: "POST",
          body: JSON.stringify({ sessionId }),
        },
        true,
      );
      setIsConfirmed(true);
      setMessage(result.message ?? "Payment confirmed.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to verify payment.");
    } finally {
      setIsConfirming(false);
    }
  }

  return (
    <section className="mx-auto max-w-xl space-y-4 rounded-2xl border border-black/10 bg-white p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-black/50">Checkout</p>
      <h1 className="text-2xl font-semibold">Payment successful</h1>
      <p className="text-sm text-black/70">
        Finalize this order to clear your cart and complete the purchase in your account.
      </p>

      {!isConfirmed ? (
        <button
          type="button"
          onClick={() => {
            confirmPayment().catch(() => {
              setMessage("Unable to verify payment.");
            });
          }}
          disabled={isConfirming}
          className="rounded-full border border-black bg-black px-5 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isConfirming ? "Confirming..." : "Finalize Order"}
        </button>
      ) : null}

      {message ? <p className="text-sm text-black/70">{message}</p> : null}

      <div className="flex gap-4 text-sm">
        <Link href="/cart" className="underline">
          Back to cart
        </Link>
        <Link href="/products" className="underline">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
