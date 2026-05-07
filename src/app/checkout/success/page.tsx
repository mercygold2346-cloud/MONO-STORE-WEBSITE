import { Suspense } from "react";
import CheckoutSuccessClient from "./success-client";

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<p className="text-sm text-black/70">Loading checkout details...</p>}>
      <CheckoutSuccessClient />
    </Suspense>
  );
}
