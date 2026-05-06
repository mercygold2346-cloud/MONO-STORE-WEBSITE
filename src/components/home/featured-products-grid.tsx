"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/product-card";
import { Product } from "@/types";

export function FeaturedProductsGrid() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        const featured = (data.products ?? []).filter((product: Product) => product.isFeatured);
        setItems(featured.slice(0, 8));
      })
      .catch(() => setItems([]));
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <p className="text-xs tracking-[0.3em] text-black/60">FEATURED PICKS</p>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {items.map((item) => (
          <ProductCard key={item._id} product={item} />
        ))}
      </div>
    </section>
  );
}
