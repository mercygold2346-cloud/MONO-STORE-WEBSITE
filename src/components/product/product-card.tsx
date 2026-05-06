"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <article className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/products/${product._id}`} className="block">
        <div className="relative h-80 overflow-hidden bg-[#f3f0ea]">
          <Image
            src={product.images[activeImageIndex] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          {product.images.length > 1 ? (
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setActiveImageIndex((current) => (current + 1) % product.images.length);
              }}
              className="absolute bottom-3 right-3 rounded-full border border-white/80 bg-black/55 px-3 py-1 text-xs text-white backdrop-blur-sm"
            >
              Next Photo
            </button>
          ) : null}
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-medium text-black">{product.name}</h3>
            <p className="text-base font-semibold text-black">${product.price}</p>
          </div>
          <p className="line-clamp-2 text-sm text-black/60">{product.description}</p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          type="button"
          disabled={loading}
          onClick={async (event) => {
            event.preventDefault();
            event.stopPropagation();
            setError("");
            setLoading(true);
            try {
              await addToCart(product._id, 1);
            } catch {
              setError("Unable to add item right now.");
            } finally {
              setLoading(false);
            }
          }}
          className="w-full rounded-full border border-black bg-black px-4 py-2 text-sm text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add to Cart"}
        </button>
      </div>
      {error ? <p className="px-4 pb-4 text-xs text-red-600">{error}</p> : null}
    </article>
  );
}
