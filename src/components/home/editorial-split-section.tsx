import Image from "next/image";
import Link from "next/link";

export function EditorialSplitSection() {
  return (
    <section className="grid overflow-hidden rounded-3xl border border-black/10 bg-white md:grid-cols-2">
      <div className="relative min-h-[280px] bg-[#e8e3dc] md:min-h-[360px]">
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80"
          alt="Editorial fashion still life"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-transparent" />
      </div>
      <div className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-14">
        <p className="text-xs tracking-[0.3em] text-black/50">THE MONO EDIT</p>
        <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">
          Quiet silhouettes for cities that never slow down.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-black/60">
          We design around proportion, texture, and light — so every piece reads intentional on its own and stronger
          layered. Explore new arrivals shaped for workdays, evenings, and everything between.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full border border-black bg-black px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#2a2a2a]"
          >
            Shop the edit
          </Link>
          <Link
            href="/category/adults"
            className="rounded-full border border-black/20 px-6 py-2.5 text-sm font-medium text-black transition hover:border-black"
          >
            Adults
          </Link>
        </div>
      </div>
    </section>
  );
}
