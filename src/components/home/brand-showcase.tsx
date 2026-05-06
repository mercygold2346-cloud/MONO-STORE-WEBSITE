import Link from "next/link";

const BRANDS = [
  { name: "MONO STUDIO", href: "/products?brand=mono-studio" },
  { name: "TINY FORM", href: "/products?brand=tiny-form" },
  { name: "STREET FRAME", href: "/products?brand=street-frame" },
  { name: "RAW BASICS", href: "/products?brand=raw-basics" },
];

export function BrandShowcase() {
  return (
    <section className="brand-showcase-section rounded-3xl border border-black/10 bg-white p-6">
      <p className="mb-5 text-xs tracking-[0.25em] text-black/60">BRAND SHOWCASE</p>
      <div className="grid gap-3 md:grid-cols-4">
        {BRANDS.map((brand) => (
          <Link
            key={brand.name}
            href={brand.href}
            className="brand-showcase-pill rounded-xl border border-black/10 bg-[#faf7f2] px-4 py-5 text-center text-sm tracking-wide transition hover:-translate-y-0.5 hover:border-black/25"
          >
            {brand.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
