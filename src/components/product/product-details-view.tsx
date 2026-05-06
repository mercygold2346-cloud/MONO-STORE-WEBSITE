"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { Product } from "@/types";

export function ProductDetailsView({ productId }: { productId: string }) {
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`/api/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.product) {
          setMessage(data.message ?? "Product not found.");
          return;
        }
        setProduct(data.product);
        setMessage(data.message ?? "");
      })
      .catch(() => setMessage("Unable to load product right now."));
  }, [productId]);

  if (!product) {
    return (
      <section className="space-y-4 rounded-2xl border border-black/10 bg-white p-6">
        <p className="text-sm text-black/70">{message || "Loading product..."}</p>
        <Link href="/products" className="inline-block text-sm text-black/70 underline">
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-6 rounded-2xl border border-black/10 bg-white p-6 md:grid-cols-2">
      <div className="space-y-3">
        <div className="relative h-80 overflow-hidden rounded-2xl bg-[#f3f0ea] md:h-[460px]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {product.images.slice(0, 2).map((image, index) => (
            <div key={index} className="relative h-32 overflow-hidden rounded-xl bg-[#f3f0ea]">
              <Image
                src={image}
                alt={`${product.name} ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-black/60">{product.category}</p>
        <h1 className="text-3xl font-semibold">{product.name}</h1>
        <p className="text-base text-black/80">{product.description}</p>
        <p className="text-2xl font-semibold">${product.price}</p>
        {product.isFeatured ? (
          <p className="inline-flex rounded-full border border-black/15 bg-[#f6f3ed] px-3 py-1 text-xs uppercase tracking-[0.15em] text-black/65">
            Featured Item
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => addToCart(product._id, 1)}
          className="rounded-full border border-black bg-black px-5 py-2 text-sm text-white"
        >
          Add to Cart
        </button>
        {message ? (
          <p className="rounded-xl border border-black/10 bg-[#f2eee7] px-3 py-2 text-sm text-black/70">
            {message}
          </p>
        ) : null}
        <Link
          href="/products"
          className="inline-block rounded-full border border-black px-4 py-2 text-sm transition hover:bg-black hover:text-white"
        >
          Back to products
        </Link>
      </div>
    </section>
  );
}
