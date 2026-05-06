"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { apiRequest, getToken } from "@/lib/api";

export function CartView() {
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  async function handleCheckout() {
    if (!getToken()) {
      setCheckoutMessage("Please sign in to complete checkout.");
      return;
    }

    setIsCheckingOut(true);
    setCheckoutMessage("");
    try {
      const result = await apiRequest<{ url?: string; message?: string }>("/checkout", { method: "POST" }, true);
      if (!result.url) {
        throw new Error(result.message ?? "Unable to start checkout.");
      }
      window.location.assign(result.url);
    } catch (error) {
      setCheckoutMessage(error instanceof Error ? error.message : "Checkout failed. Please try again.");
      setIsCheckingOut(false);
      return;
    }
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white px-6 py-12 text-center text-black/60">
        Your cart is empty.
      </div>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.product._id}
            className="grid items-center gap-4 rounded-2xl border border-black/10 bg-white p-4 md:grid-cols-[120px_1fr_auto]"
          >
            <div className="relative h-28 w-full overflow-hidden rounded-xl bg-[#f1ece4] md:w-[120px]">
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-base font-medium">{item.product.name}</h3>
              <p className="mt-1 text-sm text-black/60">${item.product.price}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center rounded-full border border-black/20">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.product._id, Math.max(1, item.quantity - 1))}
                  className="px-3 py-1 text-lg"
                >
                  -
                </button>
                <span className="px-2 text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                  className="px-3 py-1 text-lg"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item.product._id)}
                className="text-xs text-red-600"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <aside className="h-fit rounded-2xl border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Items</span>
          <span>{items.length}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span>Total</span>
          <span className="font-semibold">${totalPrice.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            handleCheckout().catch(() => {
              setCheckoutMessage("Checkout failed. Please try again.");
            });
          }}
          disabled={isCheckingOut}
          className="mt-5 w-full rounded-full border border-black bg-black px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isCheckingOut ? "Processing..." : "Checkout"}
        </button>
        <button
          type="button"
          onClick={clearCart}
          className="mt-3 w-full rounded-full border border-black/20 px-4 py-2 text-sm"
        >
          Clear Cart
        </button>
        {checkoutMessage ? <p className="mt-3 text-xs text-black/70">{checkoutMessage}</p> : null}
      </aside>
    </section>
  );
}
