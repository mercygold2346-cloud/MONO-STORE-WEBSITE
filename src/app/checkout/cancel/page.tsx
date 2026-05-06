import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <section className="mx-auto max-w-xl space-y-4 rounded-2xl border border-black/10 bg-white p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-black/50">Checkout</p>
      <h1 className="text-2xl font-semibold">Payment canceled</h1>
      <p className="text-sm text-black/70">
        Your cart is still saved. You can review items and try payment again anytime.
      </p>
      <div className="flex gap-4 text-sm">
        <Link href="/cart" className="underline">
          Return to cart
        </Link>
        <Link href="/products" className="underline">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
