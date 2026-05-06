"use client";

import { useEffect, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ProductCard } from "@/components/product/product-card";
import { Product } from "@/types";
import "swiper/css";
import "swiper/css/navigation";

export function ProductCarousel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [info, setInfo] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        const featured = (data.products ?? []).filter(
          (product: Product) => product.isFeatured,
        );
        const source = featured.length > 0 ? featured : data.products ?? [];
        setProducts(source.slice(0, 8));
        setInfo(data.message ?? "");
      })
      .catch(() => {
        setProducts([]);
        setInfo("Unable to load products right now.");
      });
  }, []);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs tracking-[0.3em] text-black/70">FEATURED PRODUCTS</p>
        <div className="flex items-center gap-2">
          <button
            className="carousel-prev rounded-full border border-black/20 bg-white px-3 py-1 text-sm text-black transition hover:bg-black hover:text-white"
            type="button"
            aria-label="Previous products"
          >
            ←
          </button>
          <button
            className="carousel-next rounded-full border border-black/20 bg-white px-3 py-1 text-sm text-black transition hover:bg-black hover:text-white"
            type="button"
            aria-label="Next products"
          >
            →
          </button>
        </div>
      </div>
      {info ? (
        <p className="rounded-xl border border-black/10 bg-[#f2eee7] px-4 py-2 text-sm text-black/70">
          {info}
        </p>
      ) : null}
      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: ".carousel-prev", nextEl: ".carousel-next" }}
        spaceBetween={20}
        slidesPerView={1.1}
        breakpoints={{ 768: { slidesPerView: 2.2 }, 1200: { slidesPerView: 3.1 } }}
      >
        {products.map((product) => (
          <SwiperSlide key={product._id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
