import Link from "next/link";

const categories = [
  {
    key: "adults",
    label: "Adults",
    note: "Tailored essentials",
    image:
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
  },
  {
    key: "kids",
    label: "Kids",
    note: "Comfort-first pieces",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
  },
  {
    key: "teenagers",
    label: "Teenagers",
    note: "Modern street minimalism",
    image:
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
  },
  {
    key: "youth",
    label: "Youth",
    note: "Contemporary layering",
    image:
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
  },
];

export function CategorySection() {
  return (
    <section className="space-y-4 rounded-3xl border border-black/10 bg-white p-6">
      <p className="text-xs tracking-[0.3em] text-black/60">SHOP BY CATEGORY</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.key}
            href={`/category/${category.key}`}
            className="group relative h-64 overflow-hidden rounded-2xl border border-black/10 transition hover:-translate-y-0.5 hover:shadow-md"
            style={{
              backgroundImage: `url(${category.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/25 transition group-hover:bg-black/40" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-xl font-semibold">{category.label}</h3>
              <p className="mt-1 text-sm text-white/85">{category.note}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
