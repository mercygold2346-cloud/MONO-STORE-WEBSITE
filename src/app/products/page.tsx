import { Suspense } from "react";
import { ProductCarousel } from "@/components/home/product-carousel";
import { ProductsView } from "@/components/product/products-view";

function ProductsGridFallback() {
  return (
    <div
      className="grid grid-cols-2 gap-6 md:grid-cols-4"
      aria-hidden
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
        >
          <div className="h-48 bg-[#ece7df] md:h-64" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-2/3 rounded bg-[#ece7df]" />
            <div className="h-3 w-full rounded bg-[#f1ece4]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">All Products</h1>
      <ProductCarousel />
      <Suspense fallback={<ProductsGridFallback />}>
        <ProductsView />
      </Suspense>
    </div>
  );
}
