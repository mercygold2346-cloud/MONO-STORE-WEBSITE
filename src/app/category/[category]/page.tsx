import { Suspense } from "react";
import { ProductGrid } from "@/components/product/product-grid";
import { Category } from "@/types";

const categoryMeta: Record<Category, { title: string; subtitle: string }> = {
  adults: {
    title: "Adults Collection",
    subtitle: "Timeless silhouettes with premium fabrics for elevated everyday wear.",
  },
  kids: {
    title: "Kids Collection",
    subtitle: "Comfort-first essentials made for movement, play, and personality.",
  },
  teenagers: {
    title: "Teenagers Collection",
    subtitle: "Modern cuts and confident basics for a clean street-inspired style.",
  },
  youth: {
    title: "Youth Collection",
    subtitle: "Minimal pieces with energetic proportions and effortless layering.",
  },
};

function isCategory(value: string): value is Category {
  return value in categoryMeta;
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const normalized = category === "teens" ? "teenagers" : category;
  const currentCategory: Category = isCategory(normalized) ? normalized : "adults";
  const info = categoryMeta[currentCategory];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-black/10 bg-white px-6 py-8 md:px-10">
        <p className="text-xs uppercase tracking-[0.28em] text-black/50">Category</p>
        <h1 className="mt-3 text-3xl font-semibold text-black md:text-4xl">{info.title}</h1>
        <p className="mt-3 max-w-2xl text-sm text-black/65 md:text-base">{info.subtitle}</p>
      </section>
      <Suspense
        fallback={
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4" aria-hidden>
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <div className="h-48 bg-[#ece7df] md:h-64" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-2/3 rounded bg-[#ece7df]" />
                  <div className="h-3 w-full rounded bg-[#f1ece4]" />
                </div>
              </div>
            ))}
          </div>
        }
      >
        <ProductGrid category={currentCategory} />
      </Suspense>
    </div>
  );
}
