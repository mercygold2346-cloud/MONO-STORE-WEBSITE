import Link from "next/link";
import { CartView } from "@/components/cart/cart-view";

export default function CartPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Your Cart</h1>
        <Link href="/products" className="text-sm text-black/70 underline">
          Continue shopping
        </Link>
      </div>
      <CartView />
    </div>
  );
}
