import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/products", label: "All products" },
      { href: "/category/adults", label: "Adults" },
      { href: "/category/kids", label: "Kids" },
      { href: "/category/teenagers", label: "Teenagers" },
      { href: "/category/youth", label: "Youth" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/profile", label: "Account" },
      { href: "/cart", label: "Cart" },
      { href: "/auth", label: "Sign in" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-black/10 bg-[#f5f2ec]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-semibold tracking-[0.28em]">MONO STORE</p>
            <p className="mt-3 text-sm leading-relaxed text-black/60">
              Minimal apparel with editorial discipline. Built as a modern commerce reference — fast, accessible, and
              calm by default.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/45">{col.title}</p>
                <ul className="mt-4 space-y-2 text-sm text-black/70">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="transition hover:text-black">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/45">Social</p>
              <ul className="mt-4 space-y-2 text-sm text-black/70">
                <li>
                  <a href="https://instagram.com" className="transition hover:text-black" target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://pinterest.com" className="transition hover:text-black" target="_blank" rel="noreferrer">
                    Pinterest
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-black/10 pt-8 text-xs text-black/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MONO Store. All rights reserved.</p>
          <p className="text-black/40">Crafted with Next.js · Designed for clarity</p>
        </div>
      </div>
    </footer>
  );
}
