"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product/product-card";
import { Category, Product } from "@/types";

type ProductGridProps = {
  category?: Category;
};

export function ProductGrid({ category }: ProductGridProps) {
  const searchParams = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(500);
  const brand = (searchParams.get("brand") ?? "").toLowerCase();
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const limit = 12;

  const loadPage = useCallback(
    async (nextPage: number, replace: boolean) => {
      if (replace) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const params = new URLSearchParams();
      if (category) {
        params.set("category", category);
      }
      if (brand) {
        params.set("brand", brand);
      }
      params.set("sortBy", sortBy);
      params.set("maxPrice", String(maxPrice));
      params.set("page", String(nextPage));
      params.set("limit", String(limit));

      const url = `/api/products?${params.toString()}`;
      const res = await fetch(url);
      const data = (await res.json()) as {
        products?: Product[];
        message?: string;
        pagination?: { hasMore?: boolean };
      };

      const incoming = data.products ?? [];
      setAllProducts((current) => (replace ? incoming : [...current, ...incoming]));
      setMessage(data.message ?? "");
      setHasMore(Boolean(data.pagination?.hasMore));
      setPage(nextPage);
      setLoading(false);
      setLoadingMore(false);
    },
    [brand, category, maxPrice, sortBy],
  );

  useEffect(() => {
    setAllProducts([]);
    setHasMore(true);
    setPage(1);
    setMessage("");

    loadPage(1, true).catch(() => {
      setAllProducts([]);
      setMessage("Unable to load products right now.");
      setHasMore(false);
      setLoading(false);
      setLoadingMore(false);
    });
  }, [loadPage]);

  useEffect(() => {
    if (!sentinelRef.current || loading || loadingMore || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (!target?.isIntersecting) return;
        loadPage(page + 1, false).catch(() => {
          setMessage("Unable to load more products right now.");
          setHasMore(false);
          setLoadingMore(false);
        });
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, loadPage, loading, loadingMore, page]);

  const loadMoreManually = () => {
    if (!hasMore || loadingMore) return;
    loadPage(page + 1, false).catch(() => {
      setMessage("Unable to load more products right now.");
      setHasMore(false);
      setLoadingMore(false);
    });
  };

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
          >
            <div className="h-80 bg-[#ece7df]" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-2/3 rounded bg-[#ece7df]" />
              <div className="h-3 w-full rounded bg-[#f1ece4]" />
              <div className="h-3 w-3/4 rounded bg-[#f1ece4]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (allProducts.length === 0) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white px-6 py-10 text-center text-black/65">
        No products available yet
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 rounded-2xl border border-black/10 bg-white p-4 md:grid-cols-3">
        <label className="space-y-1 text-xs uppercase tracking-[0.15em] text-black/55">
          Sort
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm normal-case tracking-normal text-black"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>
        <label className="space-y-1 text-xs uppercase tracking-[0.15em] text-black/55">
          Max Price: ${maxPrice}
          <input
            type="range"
            min={20}
            max={500}
            step={5}
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            className="w-full"
          />
        </label>
      </section>
      {message ? (
        <p className="rounded-xl border border-black/10 bg-[#f2eee7] px-4 py-2 text-sm text-black/70">
          {message}
        </p>
      ) : null}
      {brand ? (
        <p className="rounded-xl border border-black/10 bg-[#f2eee7] px-4 py-2 text-sm text-black/70">
          Showing brand: {brand.replace(/-/g, " ")}
        </p>
      ) : null}
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {allProducts.map((product) => (
          <div key={product._id} className="space-y-2">
            <ProductCard product={product} />
            <Link
              href={`/products/${product._id}`}
              className="w-full rounded-full border border-black/15 bg-white px-4 py-2 text-xs tracking-[0.12em] text-black/70"
            >
              QUICK VIEW
            </Link>
          </div>
        ))}
      </div>
      {loadingMore ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
            >
              <div className="h-80 bg-[#ece7df]" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-2/3 rounded bg-[#ece7df]" />
                <div className="h-3 w-full rounded bg-[#f1ece4]" />
              </div>
            </div>
          ))}
        </div>
      ) : null}
      <div ref={sentinelRef} className="h-4 w-full" />
      {!hasMore && allProducts.length > 0 ? (
        <p className="rounded-xl border border-black/10 bg-[#f2eee7] px-4 py-2 text-center text-sm text-black/70">
          You&apos;ve reached the end.
        </p>
      ) : null}
      {hasMore ? (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={loadMoreManually}
            disabled={loadingMore}
            className="rounded-full border border-black/20 bg-white px-5 py-2 text-sm text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loadingMore ? "Loading..." : "Load More"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
